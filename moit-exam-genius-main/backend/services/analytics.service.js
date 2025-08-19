// Analytics Service Example
// backend/src/services/analytics.service.js

const { Pool } = require('pg');
const Redis = require('redis');

class AnalyticsService {
  constructor() {
    this.db = new Pool({ connectionString: process.env.DATABASE_URL });
    this.redis = Redis.createClient({ url: process.env.REDIS_URL });
  }

  async getOverviewStats(userId, timeRange) {
    const cacheKey = `analytics:overview:${userId}:${timeRange}`;
    
    // Check cache first
    const cached = await this.redis.get(cacheKey);
    if (cached) {
      return JSON.parse(cached);
    }

    const timeFilter = this.getTimeFilter(timeRange);
    
    const query = `
      SELECT 
        COUNT(DISTINCT ts.id) as total_tests,
        COUNT(ua.id) as total_questions_answered,
        AVG(CASE WHEN ua.is_correct THEN 100 ELSE 0 END) as average_score,
        SUM(ua.time_taken) / 60 as total_study_time_minutes,
        COUNT(DISTINCT DATE(ua.answered_at)) as study_days
      FROM test_sessions ts
      LEFT JOIN user_answers ua ON ts.id = ua.session_id
      WHERE ts.user_id = $1 AND ts.created_at >= $2
    `;

    const result = await this.db.query(query, [userId, timeFilter]);
    const stats = result.rows[0];

    // Calculate streak
    const streak = await this.calculateStudyStreak(userId);

    const overview = {
      totalTests: parseInt(stats.total_tests) || 0,
      totalQuestionsAnswered: parseInt(stats.total_questions_answered) || 0,
      averageScore: Math.round(parseFloat(stats.average_score) || 0),
      totalStudyTime: Math.round(parseFloat(stats.total_study_time_minutes) || 0),
      studyStreak: streak,
      weeklyImprovement: await this.calculateWeeklyImprovement(userId)
    };

    // Cache for 5 minutes
    await this.redis.setex(cacheKey, 300, JSON.stringify(overview));

    return overview;
  }

  async getPerformanceTrends(userId, options) {
    const { timeRange, subject } = options;
    const timeFilter = this.getTimeFilter(timeRange);
    
    let query = `
      SELECT 
        DATE(ua.answered_at) as date,
        AVG(CASE WHEN ua.is_correct THEN 100 ELSE 0 END) as score,
        COUNT(ua.id) as questions_answered,
        SUM(ua.time_taken) / 60 as time_spent,
        q.subject
      FROM user_answers ua
      JOIN questions q ON ua.question_id = q.id
      JOIN test_sessions ts ON ua.session_id = ts.id
      WHERE ts.user_id = $1 AND ua.answered_at >= $2
    `;

    const params = [userId, timeFilter];

    if (subject && subject !== 'all') {
      query += ` AND q.subject = $3`;
      params.push(subject);
    }

    query += ` GROUP BY DATE(ua.answered_at), q.subject ORDER BY date DESC`;

    const result = await this.db.query(query, params);

    return result.rows.map(row => ({
      date: row.date,
      score: Math.round(parseFloat(row.score)),
      questionsAnswered: parseInt(row.questions_answered),
      timeSpent: Math.round(parseFloat(row.time_spent)),
      subject: row.subject
    }));
  }

  async getSubjectAnalytics(userId) {
    const query = `
      SELECT 
        q.subject,
        COUNT(ua.id) as total_questions,
        SUM(CASE WHEN ua.is_correct THEN 1 ELSE 0 END) as correct_answers,
        AVG(CASE WHEN ua.is_correct THEN 100 ELSE 0 END) as average_score,
        SUM(ua.time_taken) / 60 as time_spent,
        AVG(CASE WHEN q.difficulty = 'easy' THEN 1 
                 WHEN q.difficulty = 'medium' THEN 2 
                 ELSE 3 END) as avg_difficulty
      FROM user_answers ua
      JOIN questions q ON ua.question_id = q.id
      JOIN test_sessions ts ON ua.session_id = ts.id
      WHERE ts.user_id = $1
      GROUP BY q.subject
      ORDER BY average_score DESC
    `;

    const result = await this.db.query(query, [userId]);

    const subjectAnalytics = [];
    for (const row of result.rows) {
      const improvement = await this.calculateSubjectImprovement(userId, row.subject);
      
      subjectAnalytics.push({
        subject: row.subject,
        totalQuestions: parseInt(row.total_questions),
        correctAnswers: parseInt(row.correct_answers),
        averageScore: Math.round(parseFloat(row.average_score)),
        timeSpent: Math.round(parseFloat(row.time_spent)),
        difficulty: row.avg_difficulty < 1.5 ? 'easy' : row.avg_difficulty < 2.5 ? 'medium' : 'hard',
        improvement: improvement
      });
    }

    return subjectAnalytics;
  }

  async getWeakAreas(userId, limit = 10) {
    const query = `
      SELECT 
        q.topic,
        q.subject,
        COUNT(ua.id) as questions_attempted,
        AVG(CASE WHEN ua.is_correct THEN 100 ELSE 0 END) as accuracy,
        q.difficulty,
        AVG(ua.time_taken) as avg_time_taken
      FROM user_answers ua
      JOIN questions q ON ua.question_id = q.id
      JOIN test_sessions ts ON ua.session_id = ts.id
      WHERE ts.user_id = $1
      GROUP BY q.topic, q.subject, q.difficulty
      HAVING COUNT(ua.id) >= 3 AND AVG(CASE WHEN ua.is_correct THEN 100 ELSE 0 END) < 80
      ORDER BY accuracy ASC, questions_attempted DESC
      LIMIT $2
    `;

    const result = await this.db.query(query, [userId, limit]);

    return result.rows.map(row => ({
      topic: row.topic,
      subject: row.subject,
      questionsAttempted: parseInt(row.questions_attempted),
      accuracy: Math.round(parseFloat(row.accuracy)),
      difficulty: row.difficulty,
      avgTimePerQuestion: Math.round(parseFloat(row.avg_time_taken)),
      suggestedStudyTime: this.calculateSuggestedStudyTime(row.accuracy, row.questions_attempted)
    }));
  }

  async generateRecommendations(userId) {
    const weakAreas = await this.getWeakAreas(userId, 3);
    const subjectStats = await this.getSubjectAnalytics(userId);
    const recentPerformance = await this.getRecentPerformance(userId);

    const recommendations = [];

    // Focus area recommendations
    weakAreas.forEach(area => {
      if (area.accuracy < 70) {
        recommendations.push({
          type: 'Focus Area',
          title: `Improve ${area.topic} Performance`,
          description: `Your accuracy in ${area.topic} is ${area.accuracy}%. Focus on practice problems.`,
          action: 'Start Practice',
          priority: area.accuracy < 50 ? 'high' : 'medium',
          estimatedTime: `${Math.ceil(area.suggestedStudyTime / 60)} hours`,
          metadata: { subject: area.subject, topic: area.topic }
        });
      }
    });

    // Study schedule recommendations
    const lowActivitySubjects = subjectStats.filter(s => s.timeSpent < 60); // Less than 1 hour
    lowActivitySubjects.forEach(subject => {
      recommendations.push({
        type: 'Study Schedule',
        title: `Daily ${subject.subject} Practice`,
        description: `Maintain momentum with 30-min daily ${subject.subject} sessions.`,
        action: 'Set Reminder',
        priority: 'medium',
        estimatedTime: '30 min/day',
        metadata: { subject: subject.subject }
      });
    });

    // Achievement recommendations
    const strongSubjects = subjectStats.filter(s => s.averageScore > 90);
    strongSubjects.forEach(subject => {
      recommendations.push({
        type: 'Achievement',
        title: `${subject.subject} Mastery`,
        description: `You're excelling in ${subject.subject}! Consider advanced topics.`,
        action: 'View Advanced',
        priority: 'low',
        estimatedTime: '1 hour',
        metadata: { subject: subject.subject }
      });
    });

    return recommendations.slice(0, 5); // Return top 5 recommendations
  }

  async trackEvent(userId, event) {
    // Store in database for permanent analytics
    const query = `
      INSERT INTO analytics_events (user_id, event_type, event_data, session_id)
      VALUES ($1, $2, $3, $4)
    `;

    await this.db.query(query, [
      userId,
      event.eventType,
      JSON.stringify(event.eventData),
      event.sessionId
    ]);

    // Store in Redis for real-time analytics
    const redisKey = `events:${userId}:${new Date().toISOString().split('T')[0]}`;
    await this.redis.lpush(redisKey, JSON.stringify({
      ...event,
      timestamp: new Date().toISOString()
    }));

    // Set expiry for Redis data (30 days)
    await this.redis.expire(redisKey, 30 * 24 * 60 * 60);
  }

  // Helper methods
  getTimeFilter(timeRange) {
    const now = new Date();
    switch (timeRange) {
      case 'week':
        return new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      case 'month':
        return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      case 'quarter':
        return new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);
      case 'year':
        return new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
      default:
        return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    }
  }

  async calculateStudyStreak(userId) {
    const query = `
      SELECT DISTINCT DATE(answered_at) as study_date
      FROM user_answers ua
      JOIN test_sessions ts ON ua.session_id = ts.id
      WHERE ts.user_id = $1
      ORDER BY study_date DESC
      LIMIT 30
    `;

    const result = await this.db.query(query, [userId]);
    const dates = result.rows.map(row => new Date(row.study_date));

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i < dates.length; i++) {
      const expectedDate = new Date(today.getTime() - i * 24 * 60 * 60 * 1000);
      const studyDate = new Date(dates[i]);
      studyDate.setHours(0, 0, 0, 0);

      if (studyDate.getTime() === expectedDate.getTime()) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  }

  async calculateWeeklyImprovement(userId) {
    const thisWeek = await this.getWeeklyAverage(userId, 0);
    const lastWeek = await this.getWeeklyAverage(userId, 1);

    if (lastWeek === 0) return 0;

    return Math.round(((thisWeek - lastWeek) / lastWeek) * 100);
  }

  async getWeeklyAverage(userId, weeksAgo) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - (weeksAgo + 1) * 7);
    const endDate = new Date();
    endDate.setDate(endDate.getDate() - weeksAgo * 7);

    const query = `
      SELECT AVG(CASE WHEN ua.is_correct THEN 100 ELSE 0 END) as avg_score
      FROM user_answers ua
      JOIN test_sessions ts ON ua.session_id = ts.id
      WHERE ts.user_id = $1 AND ua.answered_at BETWEEN $2 AND $3
    `;

    const result = await this.db.query(query, [userId, startDate, endDate]);
    return parseFloat(result.rows[0]?.avg_score) || 0;
  }

  calculateSuggestedStudyTime(accuracy, questionsAttempted) {
    // Base study time calculation
    const baseTime = 60; // 1 hour base
    const accuracyMultiplier = (100 - accuracy) / 100;
    const volumeMultiplier = Math.min(questionsAttempted / 10, 2);

    return Math.round(baseTime * accuracyMultiplier * volumeMultiplier);
  }

  async calculateSubjectImprovement(userId, subject) {
    const query = `
      SELECT 
        DATE_TRUNC('week', ua.answered_at) as week,
        AVG(CASE WHEN ua.is_correct THEN 100 ELSE 0 END) as avg_score
      FROM user_answers ua
      JOIN questions q ON ua.question_id = q.id
      JOIN test_sessions ts ON ua.session_id = ts.id
      WHERE ts.user_id = $1 AND q.subject = $2
      GROUP BY DATE_TRUNC('week', ua.answered_at)
      ORDER BY week DESC
      LIMIT 2
    `;

    const result = await this.db.query(query, [userId, subject]);
    
    if (result.rows.length < 2) return 0;

    const thisWeek = parseFloat(result.rows[0].avg_score) || 0;
    const lastWeek = parseFloat(result.rows[1].avg_score) || 0;

    if (lastWeek === 0) return 0;

    return Math.round(((thisWeek - lastWeek) / lastWeek) * 100);
  }
}

module.exports = { AnalyticsService };
