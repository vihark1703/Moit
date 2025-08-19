import { useUser } from '@clerk/clerk-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Upload, 
  Play, 
  BarChart3, 
  User, 
  Settings,
  Brain,
  Target,
  TrendingUp,
  Clock,
  Award,
  BookOpen,
  Zap,
  Plus,
  FolderPlus
} from 'lucide-react';

const Dashboard = () => {
  const { user } = useUser();
  const navigate = useNavigate();

  const featureCards = [
    {
      id: 'upload',
      title: 'Document upload',
      description: 'Any PDF, DOC, PPT, etc!',
      icon: FileText,
      color: 'bg-blue-50 border-blue-200',
      iconColor: 'text-blue-600',
      action: () => navigate('/upload')
    },
    {
      id: 'practice',
      title: 'Practice Mode',
      description: 'Test your knowledge',
      icon: Target,
      color: 'bg-green-50 border-green-200',
      iconColor: 'text-green-600',
      action: () => navigate('/practice')
    },
    {
      id: 'analytics',
      title: 'Analytics',
      description: 'Track your progress',
      icon: BarChart3,
      color: 'bg-purple-50 border-purple-200',
      iconColor: 'text-purple-600',
      action: () => navigate('/analytics')
    }
  ];

  const quickActions = [
    {
      title: 'Generate MCQs',
      description: 'Create questions from uploaded content',
      icon: Brain,
      action: () => navigate('/upload')
    },
    {
      title: 'Take Practice Test',
      description: 'Start an adaptive learning session',
      icon: Play,
      action: () => navigate('/practice')
    },
    {
      title: 'View Progress',
      description: 'Check your learning analytics',
      icon: TrendingUp,
      action: () => navigate('/analytics')
    }
  ];

  const recentActivity = [
    {
      title: 'Physics Chapter 5 - Thermodynamics',
      type: 'Document uploaded',
      time: '2 hours ago',
      score: null
    },
    {
      title: 'Mathematics Practice Test',
      type: 'Test completed',
      time: '1 day ago',
      score: 85
    },
    {
      title: 'Biology MCQs Generated',
      type: 'Questions created',
      time: '2 days ago',
      score: null
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <div className="lg:hidden bg-card border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-md flex items-center justify-center">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-foreground">Dashboard</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate('/profile')}>
            <User className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Sidebar - Hidden on mobile */}
      <div className="hidden lg:block fixed inset-y-0 left-0 w-64 bg-sidebar-background border-r border-sidebar-border">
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
            <BarChart3 className="w-4 h-4" />
            Dashboard
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={() => navigate('/upload')}
          >
            <Upload className="w-4 h-4" />
            Upload
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={() => navigate('/practice')}
          >
            <Play className="w-4 h-4" />
            Practice
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={() => navigate('/analytics')}
          >
            <TrendingUp className="w-4 h-4" />
            Analytics
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent"
            onClick={() => navigate('/profile')}
          >
            <User className="w-4 h-4" />
            Profile
          </Button>
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <Button variant="outline" className="w-full gap-2">
            <Zap className="w-4 h-4" />
            Upgrade to Premium
          </Button>
        </div>

        {/* User Profile at bottom */}
        <button 
          onClick={() => navigate('/profile')}
          className="absolute bottom-16 left-4 right-4 p-3 bg-sidebar-accent rounded-lg hover:bg-sidebar-accent/80 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-medium">
              {user?.firstName?.charAt(0) || 'U'}
            </div>
            <div className="flex-1 min-w-0 text-left">
              <p className="text-sm font-medium text-sidebar-foreground truncate">
                {user?.firstName || 'User'}
              </p>
              <p className="text-xs text-sidebar-foreground/60 truncate">
                {user?.primaryEmailAddress?.emailAddress}
              </p>
            </div>
          </div>
        </button>
      </div>

      {/* Main Content */}
      <div className="lg:ml-64 p-4 sm:p-6 lg:p-8 mobile-page-content">
        {/* Header */}
        <div className="mb-6 lg:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Dashboard</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Create new notes</p>
        </div>

        {/* Feature Cards - Main Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 lg:mb-8">
          {featureCards.map((card) => (
            <Card 
              key={card.id}
              className={`${card.color} hover:shadow-lg transition-all duration-200 cursor-pointer border-2`}
              onClick={card.action}
            >
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className={`p-2 sm:p-3 rounded-lg bg-white/50`}>
                    <card.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${card.iconColor}`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-base sm:text-lg mb-1">{card.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground">{card.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 lg:mb-8">
          <Card>
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm text-muted-foreground">Documents</p>
                  <p className="text-lg sm:text-2xl font-bold">12</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <Target className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm text-muted-foreground">Tests Taken</p>
                  <p className="text-lg sm:text-2xl font-bold">8</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <Award className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-600 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm text-muted-foreground">Avg Score</p>
                  <p className="text-lg sm:text-2xl font-bold">87%</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="col-span-2 lg:col-span-1">
            <CardContent className="p-3 sm:p-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm text-muted-foreground">Study Hours</p>
                  <p className="text-lg sm:text-2xl font-bold">24h</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
          {/* Quick Actions */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl">Quick Actions</CardTitle>
              <FolderPlus className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
            </CardHeader>
            <CardContent className="space-y-3 sm:space-y-4">
              {quickActions.map((action, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-3 sm:gap-4 p-3 rounded-lg hover:bg-accent cursor-pointer transition-colors"
                  onClick={action.action}
                >
                  <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                    <action.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm sm:text-base">{action.title}</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">{action.description}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader className="pb-3 sm:pb-4">
              <CardTitle className="text-lg sm:text-xl">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 sm:space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-2 sm:py-3 border-b last:border-0">
                  <div className="flex-1 min-w-0 pr-2">
                    <h4 className="font-medium text-xs sm:text-sm truncate">{activity.title}</h4>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mt-1">
                      <Badge variant="secondary" className="text-xs self-start">
                        {activity.type}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                  </div>
                  {activity.score && (
                    <Badge variant="outline" className="ml-2 flex-shrink-0 text-xs">
                      {activity.score}%
                    </Badge>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Mobile Bottom Navigation - For better mobile UX */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4">
          <div className="flex justify-around">
            <Button variant="ghost" size="sm" onClick={() => navigate('/upload')} className="flex flex-col items-center gap-1">
              <Upload className="w-4 h-4" />
              <span className="text-xs">Upload</span>
            </Button>
            <Button variant="ghost" size="sm" onClick={() => navigate('/practice')} className="flex flex-col items-center gap-1">
              <Play className="w-4 h-4" />
              <span className="text-xs">Practice</span>
            </Button>
            <Button variant="ghost" size="sm" onClick={() => navigate('/analytics')} className="flex flex-col items-center gap-1">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs">Analytics</span>
            </Button>
            <Button variant="ghost" size="sm" onClick={() => navigate('/profile')} className="flex flex-col items-center gap-1">
              <User className="w-4 h-4" />
              <span className="text-xs">Profile</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
