import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  BarChart3, 
  Brain,
  TrendingUp,
  TrendingDown,
  Target,
  Clock,
  Award,
  AlertTriangle,
  CheckCircle,
  ArrowLeft,
  Calendar,
  BookOpen,
  Zap,
  Filter,
  Download,
  RefreshCw,
  LineChart,
  PieChart,
  Activity
} from 'lucide-react';

interface PerformanceData {
  date: string;
  score: number;
  subject: string;
  questionsAnswered: number;
  timeSpent: number;
}

interface SubjectProgress {
  subject: string;
  totalQuestions: number;
  correctAnswers: number;
  averageScore: number;
  timeSpent: number;
  improvement: number;
  difficulty: 'easy' | 'medium' | 'hard';
  color: string;
}

interface WeakArea {
  topic: string;
  subject: string;
  accuracy: number;
  questionsAttempted: number;
  suggestedStudyTime: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

const Analytics = () => {
  const navigate = useNavigate();
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'quarter' | 'year'>('month');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');

  // Mock data - in real app, this would come from your backend
  const recentPerformance: PerformanceData[] = [
    { date: '2025-07-20', score: 85, subject: 'Mathematics', questionsAnswered: 20, timeSpent: 30 },
    { date: '2025-07-21', score: 78, subject: 'Physics', questionsAnswered: 15, timeSpent: 25 },
    { date: '2025-07-22', score: 92, subject: 'Programming', questionsAnswered: 18, timeSpent: 35 },
    { date: '2025-07-23', score: 88, subject: 'Mathematics', questionsAnswered: 22, timeSpent: 28 },
    { date: '2025-07-24', score: 82, subject: 'Physics', questionsAnswered: 20, timeSpent: 32 },
    { date: '2025-07-25', score: 95, subject: 'Programming', questionsAnswered: 25, timeSpent: 40 },
    { date: '2025-07-26', score: 87, subject: 'Mathematics', questionsAnswered: 19, timeSpent: 27 },
  ];

  const subjectProgress: SubjectProgress[] = [
    {
      subject: 'Mathematics',
      totalQuestions: 150,
      correctAnswers: 128,
      averageScore: 85.3,
      timeSpent: 480,
      improvement: 12,
      difficulty: 'medium',
      color: 'bg-blue-500'
    },
    {
      subject: 'Physics',
      totalQuestions: 120,
      correctAnswers: 96,
      averageScore: 80.0,
      timeSpent: 420,
      improvement: 8,
      difficulty: 'hard',
      color: 'bg-green-500'
    },
    {
      subject: 'Programming',
      totalQuestions: 200,
      correctAnswers: 182,
      averageScore: 91.0,
      timeSpent: 600,
      improvement: 15,
      difficulty: 'medium',
      color: 'bg-purple-500'
    },
    {
      subject: 'Chemistry',
      totalQuestions: 80,
      correctAnswers: 60,
      averageScore: 75.0,
      timeSpent: 320,
      improvement: -3,
      difficulty: 'hard',
      color: 'bg-orange-500'
    }
  ];

  const weakAreas: WeakArea[] = [
    {
      topic: 'Calculus - Integration',
      subject: 'Mathematics',
      accuracy: 65,
      questionsAttempted: 25,
      suggestedStudyTime: 120,
      difficulty: 'hard'
    },
    {
      topic: 'Thermodynamics',
      subject: 'Physics',
      accuracy: 58,
      questionsAttempted: 18,
      suggestedStudyTime: 90,
      difficulty: 'hard'
    },
    {
      topic: 'Object Oriented Programming',
      subject: 'Programming',
      accuracy: 72,
      questionsAttempted: 30,
      suggestedStudyTime: 60,
      difficulty: 'medium'
    },
    {
      topic: 'Organic Chemistry Reactions',
      subject: 'Chemistry',
      accuracy: 55,
      questionsAttempted: 20,
      suggestedStudyTime: 150,
      difficulty: 'hard'
    }
  ];

  const studyRecommendations = [
    {
      type: 'Focus Area',
      title: 'Improve Calculus Performance',
      description: 'Your integration accuracy is below 70%. Focus on practice problems.',
      action: 'Start Practice',
      priority: 'high',
      estimatedTime: '2 hours'
    },
    {
      type: 'Study Schedule',
      title: 'Daily Physics Practice',
      description: 'Maintain momentum with 30-min daily thermodynamics sessions.',
      action: 'Set Reminder',
      priority: 'medium',
      estimatedTime: '30 min/day'
    },
    {
      type: 'Achievement',
      title: 'Programming Mastery',
      description: 'You\'re excelling in programming! Consider advanced topics.',
      action: 'View Advanced',
      priority: 'low',
      estimatedTime: '1 hour'
    }
  ];

  const overallStats = {
    totalQuestionsAnswered: recentPerformance.reduce((sum, p) => sum + p.questionsAnswered, 0),
    averageScore: Math.round(recentPerformance.reduce((sum, p) => sum + p.score, 0) / recentPerformance.length),
    totalStudyTime: recentPerformance.reduce((sum, p) => sum + p.timeSpent, 0),
    streak: 7,
    weeklyImprovement: 8.5
  };

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar - Hidden on Mobile */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 bg-sidebar-background border-r border-sidebar-border">
        <div className="flex items-center gap-3 p-6 border-b border-sidebar-border">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sidebar-foreground">MOIT Exam</span>
            <span className="text-xs text-sidebar-foreground/60">Genius</span>
          </div>
        </div>
        
        <nav className="p-4 space-y-2">
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={() => navigate('/dashboard')}
          >
            <ArrowLeft className="w-4 h-4" />
            Dashboard
          </Button>
          
          <Button 
            variant="default" 
            className="w-full justify-start gap-3"
          >
            <BarChart3 className="w-4 h-4" />
            Analytics
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={() => navigate('/practice')}
          >
            <Target className="w-4 h-4" />
            Practice
          </Button>
        </nav>
      </div>

      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="flex items-center justify-between p-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/dashboard')}
            className="p-2"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-md flex items-center justify-center">
              <Brain className="w-3 h-3 text-white" />
            </div>
            <span className="font-bold text-foreground">Analytics</span>
          </div>
          
          <div className="w-9 h-9" /> {/* Spacer for center alignment */}
        </div>
      </div>

      {/* Main Content */}
      <div className="lg:ml-64 p-4 sm:p-6 lg:p-8 mobile-page-content">{/* Header */}
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-6 lg:mb-8">
          <div className="mb-4 lg:mb-0">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Analytics Dashboard</h1>
            <p className="text-sm sm:text-base text-muted-foreground">Track your learning progress and performance insights</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
              <Filter className="w-4 h-4 mr-2" />
              <span className="lg:inline">Filters</span>
            </Button>
            <Button variant="outline" size="sm" className="w-full sm:w-auto">
              <Download className="w-4 h-4 mr-2" />
              <span className="lg:inline">Export</span>
            </Button>
            <Button variant="outline" size="sm" className="w-full sm:w-auto lg:inline-flex">
              <RefreshCw className="w-4 h-4 mr-2" />
              <span className="lg:inline">Refresh</span>
            </Button>
          </div>
        </div>

        {/* Time Range Selector */}
        <div className="flex flex-wrap gap-2 mb-6">
          {(['week', 'month', 'quarter', 'year'] as const).map((range) => (
            <Button
              key={range}
              variant={timeRange === range ? 'default' : 'outline'}
              size="sm"
              onClick={() => setTimeRange(range)}
              className="capitalize flex-1 sm:flex-none min-w-0"
            >
              {range}
            </Button>
          ))}
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-6 lg:mb-8">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Target className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Questions Answered</p>
                  <p className="text-2xl font-bold">{overallStats.totalQuestionsAnswered}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-green-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Average Score</p>
                  <p className="text-2xl font-bold">{overallStats.averageScore}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Study Time</p>
                  <p className="text-2xl font-bold">{formatTime(overallStats.totalStudyTime)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Activity className="w-5 h-5 text-orange-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Study Streak</p>
                  <p className="text-2xl font-bold">{overallStats.streak} days</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-emerald-600" />
                <div>
                  <p className="text-sm text-muted-foreground">Weekly Growth</p>
                  <p className="text-2xl font-bold">+{overallStats.weeklyImprovement}%</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-6 lg:mb-8">
          {/* Performance Chart */}
          <Card className="lg:col-span-2">
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                <LineChart className="w-4 h-4 sm:w-5 sm:h-5" />
                Performance Trends
              </CardTitle>
              <CardDescription className="text-sm">Your daily performance over time</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-48 sm:h-64 flex items-end justify-between gap-1 sm:gap-2 p-3 sm:p-4 bg-gray-50 rounded-lg overflow-x-auto">
                {recentPerformance.map((data, index) => (
                  <div key={index} className="flex flex-col items-center gap-1 sm:gap-2 flex-1 min-w-0">
                    <div 
                      className="bg-blue-500 rounded-t-sm w-full transition-all hover:bg-blue-600"
                      style={{ height: `${Math.max((data.score / 100) * 160, 8)}px` }}
                      title={`${data.score}% on ${data.date}`}
                    />
                    <span className="text-xs text-muted-foreground truncate w-full text-center">
                      {new Date(data.date).getDate()}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-4 text-sm text-muted-foreground">
                <span>Past 7 days</span>
                <span>Score range: 78% - 95%</span>
              </div>
            </CardContent>
          </Card>

          {/* Subject Distribution */}
          <Card>
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                <PieChart className="w-4 h-4 sm:w-5 sm:h-5" />
                Subject Progress
              </CardTitle>
              <CardDescription className="text-sm">Performance by subject area</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 sm:space-y-4">
              {subjectProgress.map((subject) => (
                <div key={subject.subject} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium truncate flex-1">{subject.subject}</span>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-sm font-bold">{subject.averageScore}%</span>
                      {subject.improvement > 0 ? (
                        <TrendingUp className="w-4 h-4 text-green-500" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-red-500" />
                      )}
                    </div>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${subject.color}`}
                      style={{ width: `${subject.averageScore}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{subject.correctAnswers}/{subject.totalQuestions} correct</span>
                    <span>{formatTime(subject.timeSpent)} studied</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Weak Areas */}
          <Card>
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500" />
                Areas for Improvement
              </CardTitle>
              <CardDescription className="text-sm">Topics that need more attention</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 sm:space-y-4">
              {weakAreas.map((area, index) => (
                <div key={index} className="p-3 sm:p-4 border rounded-lg">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                    <h4 className="font-medium text-sm sm:text-base">{area.topic}</h4>
                    <Badge variant="outline" className="self-start sm:self-auto">{area.subject}</Badge>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-muted-foreground mb-3">
                    <span>{area.accuracy}% accuracy</span>
                    <span>{area.questionsAttempted} questions</span>
                    <Badge variant={area.difficulty === 'hard' ? 'destructive' : 'secondary'} className="self-start sm:self-auto">
                      {area.difficulty}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Suggested study time: {formatTime(area.suggestedStudyTime)}</span>
                    <Button size="sm" variant="outline">
                      Practice Now
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Study Recommendations */}
          <Card>
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500" />
                Study Recommendations
              </CardTitle>
              <CardDescription className="text-sm">Personalized suggestions for improvement</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 sm:space-y-4">
              {studyRecommendations.map((rec, index) => (
                <div key={index} className={`p-3 sm:p-4 border rounded-lg ${getPriorityColor(rec.priority)}`}>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                    <div className="flex-1">
                      <Badge variant="outline" className="mb-2">{rec.type}</Badge>
                      <h4 className="font-medium text-sm sm:text-base">{rec.title}</h4>
                    </div>
                    <Badge variant={rec.priority === 'high' ? 'destructive' : rec.priority === 'medium' ? 'default' : 'secondary'} className="self-start sm:self-auto">
                      {rec.priority}
                    </Badge>
                  </div>
                  <p className="text-sm mb-3">{rec.description}</p>
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
                    <span className="text-xs">Est. time: {rec.estimatedTime}</span>
                    <Button size="sm" variant="outline" className="w-full sm:w-auto">
                      {rec.action}
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
