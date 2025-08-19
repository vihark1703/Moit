// Analytics API Controller Example
// backend/src/controllers/analytics.controller.js

const { AnalyticsService } = require('../services/analytics.service');
const { asyncHandler } = require('../middleware/async-handler');

class AnalyticsController {
  constructor() {
    this.analyticsService = new AnalyticsService();
  }

  // GET /api/analytics/overview
  getOverview = asyncHandler(async (req, res) => {
    const { userId } = req.user;
    const { timeRange = 'month' } = req.query;

    const overview = await this.analyticsService.getOverviewStats(userId, timeRange);

    res.json({
      success: true,
      data: overview
    });
  });

  // GET /api/analytics/performance
  getPerformanceTrends = asyncHandler(async (req, res) => {
    const { userId } = req.user;
    const { timeRange = 'month', subject } = req.query;

    const trends = await this.analyticsService.getPerformanceTrends(userId, {
      timeRange,
      subject
    });

    res.json({
      success: true,
      data: trends
    });
  });

  // GET /api/analytics/subjects
  getSubjectAnalytics = asyncHandler(async (req, res) => {
    const { userId } = req.user;

    const subjectStats = await this.analyticsService.getSubjectAnalytics(userId);

    res.json({
      success: true,
      data: subjectStats
    });
  });

  // GET /api/analytics/weak-areas
  getWeakAreas = asyncHandler(async (req, res) => {
    const { userId } = req.user;
    const { limit = 10 } = req.query;

    const weakAreas = await this.analyticsService.getWeakAreas(userId, parseInt(limit));

    res.json({
      success: true,
      data: weakAreas
    });
  });

  // GET /api/analytics/recommendations
  getRecommendations = asyncHandler(async (req, res) => {
    const { userId } = req.user;

    const recommendations = await this.analyticsService.generateRecommendations(userId);

    res.json({
      success: true,
      data: recommendations
    });
  });

  // POST /api/analytics/events
  trackEvent = asyncHandler(async (req, res) => {
    const { userId } = req.user;
    const { eventType, eventData, sessionId } = req.body;

    await this.analyticsService.trackEvent(userId, {
      eventType,
      eventData,
      sessionId
    });

    res.json({
      success: true,
      message: 'Event tracked successfully'
    });
  });
}

module.exports = { AnalyticsController };
