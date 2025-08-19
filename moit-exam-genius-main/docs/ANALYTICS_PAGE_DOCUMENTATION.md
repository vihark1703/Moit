# Analytics Page - Comprehensive Documentation

## Overview
The Analytics page provides comprehensive learning insights and performance tracking for the MOIT Exam Genius application. It features advanced data visualization, personalized recommendations, and detailed performance analysis with full mobile optimization and responsive design.

## File Location
`src/pages/Analytics.tsx` (513 lines of code)

## Architecture & Design Patterns

### Component Structure
- **Main Component**: Analytics (React functional component)
- **State Management**: Multiple useState hooks for filters and selections
- **Navigation**: React Router with `useNavigate()` hook
- **UI Framework**: shadcn/ui components with custom chart implementations
- **Data Processing**: TypeScript interfaces for type-safe data handling
- **Mobile-First**: Responsive design with hidden sidebar and mobile header

### Mobile-Optimized Architecture
- **Hidden Sidebar**: Desktop sidebar completely hidden on mobile (`lg:hidden`)
- **Mobile Header**: Dedicated mobile navigation with back button
- **Responsive Grids**: Adaptive layouts from single column to multi-column
- **Touch-Friendly**: Optimized time selectors and interactive elements
- **Responsive Charts**: Custom chart implementations for mobile viewing

## Core Data Interfaces

### Performance Data Interface
```typescript
interface PerformanceData {
  date: string;                         // ISO date string (e.g., '2025-07-20')
  score: number;                        // Score percentage (0-100)
  subject: string;                      // Subject name
  questionsAnswered: number;            // Number of questions in session
  timeSpent: number;                    // Time in minutes
}
```

### Subject Progress Interface
```typescript
interface SubjectProgress {
  subject: string;                      // Subject name
  totalQuestions: number;               // Total questions attempted
  correctAnswers: number;               // Correct answers count
  averageScore: number;                 // Average score percentage
  timeSpent: number;                    // Total time spent in minutes
  improvement: number;                  // Improvement percentage (can be negative)
  difficulty: 'easy' | 'medium' | 'hard'; // Difficulty level
  color: string;                        // Color class for visualization
}
```

### Weak Areas Interface
```typescript
interface WeakArea {
  topic: string;                        // Specific topic name
  subject: string;                      // Parent subject
  accuracy: number;                     // Accuracy percentage
  questionsAttempted: number;           // Questions attempted in this topic
  suggestedStudyTime: number;           // Recommended study time in minutes
  difficulty: 'easy' | 'medium' | 'hard'; // Topic difficulty
}
```

### Study Recommendations Interface
```typescript
interface StudyRecommendation {
  type: string;                         // Recommendation type
  title: string;                        // Recommendation title
  description: string;                  // Detailed description
  action: string;                       // Action button text
  priority: 'high' | 'medium' | 'low'; // Priority level
  estimatedTime: string;                // Time estimate
}
```

## Mobile Header & Navigation

### Mobile Header Implementation
```tsx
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
```

### Desktop Sidebar (Hidden on Mobile)
```tsx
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
    <Button variant="ghost" className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent" onClick={() => navigate('/dashboard')}>
      <ArrowLeft className="w-4 h-4" />
      Dashboard
    </Button>
    <Button variant="default" className="w-full justify-start gap-3">
      <BarChart3 className="w-4 h-4" />
      Analytics
    </Button>
    <Button variant="ghost" className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent" onClick={() => navigate('/practice')}>
      <Target className="w-4 h-4" />
      Practice
    </Button>
  </nav>
</div>
```

## Data Management & State

### State Variables
```typescript
const [timeRange, setTimeRange] = useState<'week' | 'month' | 'quarter' | 'year'>('month');
const [selectedSubject, setSelectedSubject] = useState<string>('all');
```

### Mock Data Structure
```typescript
const recentPerformance: PerformanceData[] = [
  { date: '2025-07-20', score: 85, subject: 'Mathematics', questionsAnswered: 20, timeSpent: 30 },
  { date: '2025-07-21', score: 78, subject: 'Physics', questionsAnswered: 15, timeSpent: 25 },
  { date: '2025-07-22', score: 92, subject: 'Programming', questionsAnswered: 18, timeSpent: 35 },
  // ... additional performance data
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
  // ... additional subject data
];
```

## Page Header & Controls

### Responsive Header
```tsx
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
```

### Time Range Selector
```tsx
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
```

## Overview Statistics Grid

### Stats Cards Layout
```tsx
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
  {/* Additional stat cards... */}
</div>
```

### Overall Statistics Calculation
```typescript
const overallStats = {
  totalQuestionsAnswered: recentPerformance.reduce((sum, p) => sum + p.questionsAnswered, 0),
  averageScore: Math.round(recentPerformance.reduce((sum, p) => sum + p.score, 0) / recentPerformance.length),
  totalStudyTime: recentPerformance.reduce((sum, p) => sum + p.timeSpent, 0),
  streak: 7,
  weeklyImprovement: 8.5
};
```

## Data Visualization Components

### Performance Trends Chart
```tsx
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
```

### Subject Progress Visualization
```tsx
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
```

## Weak Areas Analysis

### Weak Areas Component
```tsx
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
```

### Weak Areas Data
```typescript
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
  }
];
```

## Study Recommendations System

### Recommendations Component
```tsx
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
```

### Priority Color System
```typescript
const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high': return 'text-red-600 bg-red-50 border-red-200';
    case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
    case 'low': return 'text-green-600 bg-green-50 border-green-200';
    default: return 'text-gray-600 bg-gray-50 border-gray-200';
  }
};
```

## Utility Functions

### Time Formatting
```typescript
const formatTime = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
};
```

## Responsive Layout System

### Mobile Layout Grid
```tsx
<div className="lg:ml-64 p-4 sm:p-6 lg:p-8 mobile-page-content">
  {/* Main content with responsive padding and mobile bottom spacing */}
</div>
```

### Chart Grid Layout
```tsx
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-6 lg:mb-8">
  {/* Performance Chart - spans 2 columns on lg+ */}
  <Card className="lg:col-span-2">
    {/* Performance trends chart */}
  </Card>

  {/* Subject Distribution - single column */}
  <Card>
    {/* Subject progress visualization */}
  </Card>
</div>
```

### Bottom Section Grid
```tsx
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
  {/* Weak Areas */}
  <Card>
    {/* Areas for improvement */}
  </Card>

  {/* Study Recommendations */}
  <Card>
    {/* Personalized suggestions */}
  </Card>
</div>
```

## Icon System & Visual Hierarchy

### Icon Usage Patterns
- **Performance**: `LineChart`, `BarChart3` for data visualization
- **Navigation**: `ArrowLeft` for back navigation
- **Stats**: `Target`, `Award`, `Clock`, `Activity`, `TrendingUp`
- **Warnings**: `AlertTriangle` for areas needing attention
- **Actions**: `Zap` for recommendations, `Filter`, `Download`, `RefreshCw`
- **Trends**: `TrendingUp`/`TrendingDown` for improvement indicators

### Color Coding System
- **Blue**: Primary data and statistics (`text-blue-600`)
- **Green**: Positive trends and achievements (`text-green-500`, `text-green-600`)
- **Orange**: Warnings and areas for improvement (`text-orange-500`, `text-orange-600`)
- **Purple**: Time and analytics (`text-purple-600`)
- **Yellow**: Recommendations and highlights (`text-yellow-500`)
- **Red**: High priority and negative trends (`text-red-600`)

## Mobile Responsiveness Features

### Mobile-Specific Classes
- **Page Content**: `mobile-page-content` for bottom navigation spacing
- **Responsive Grids**: Progressive enhancement from single to multi-column
- **Touch Targets**: Minimum 44px touch targets for mobile interaction
- **Text Scaling**: `text-sm sm:text-base` responsive typography
- **Spacing**: `p-3 sm:p-4` progressive spacing for different screen sizes

### Mobile Chart Optimization
- **Horizontal Scrolling**: `overflow-x-auto` for chart areas
- **Touch-Friendly**: Proper touch targets and hover states
- **Responsive Heights**: `h-48 sm:h-64` for better mobile viewing
- **Flexible Layouts**: Charts adapt to screen width

## Data Analysis Features

### Performance Metrics
- **Questions Answered**: Total count across all sessions
- **Average Score**: Calculated performance percentage
- **Study Time**: Formatted time display with hours and minutes
- **Study Streak**: Consecutive days of activity
- **Weekly Growth**: Performance improvement percentage

### Subject Analysis
- **Progress Tracking**: Individual subject performance
- **Improvement Indicators**: Visual trend indicators
- **Time Investment**: Study time per subject
- **Accuracy Rates**: Correct answer percentages
- **Difficulty Assessment**: Easy/medium/hard categorization

### Predictive Features
- **Weak Area Detection**: Automatic identification of problem areas
- **Study Time Recommendations**: Personalized time allocation
- **Priority Recommendations**: High/medium/low priority assignments
- **Action Suggestions**: Specific next steps for improvement

## Integration Points

### Data Sources
- **Performance Data**: Historical test and practice session data
- **User Progress**: Individual learning journey tracking
- **Subject Mastery**: Competency levels across different topics
- **Study Patterns**: Learning behavior analysis

### Navigation Integration
- **Dashboard**: Return to main overview
- **Practice**: Direct access to practice sessions
- **Subject-Specific**: Deep links to specific practice areas
- **Profile**: User account and settings access

## Future Enhancement Opportunities

### Advanced Analytics
- **Real-time Updates**: Live data refresh and notifications
- **Predictive Modeling**: AI-powered performance predictions
- **Comparative Analysis**: Peer comparison and benchmarking
- **Learning Path Optimization**: Personalized study sequences

### Data Visualization
- **Interactive Charts**: Clickable and zoomable charts
- **Advanced Metrics**: Statistical analysis and correlations
- **Export Capabilities**: PDF and CSV data export
- **Custom Date Ranges**: Flexible time period selection

### Mobile Features
- **Offline Analytics**: Cached data for offline viewing
- **Push Notifications**: Progress alerts and reminders
- **Voice Analysis**: Spoken performance summaries
- **Gesture Navigation**: Swipe between analytics sections

## Performance Considerations

### Optimization Strategies
- **Data Caching**: Efficient data storage and retrieval
- **Lazy Loading**: Progressive chart rendering
- **Memoization**: Optimized re-rendering for large datasets
- **Bundle Optimization**: Code splitting for analytics features

### Mobile Performance
- **Touch Optimization**: Smooth scrolling and interactions
- **Battery Efficiency**: Optimized rendering and animations
- **Network Awareness**: Efficient data loading strategies
- **Memory Management**: Proper cleanup and garbage collection

This comprehensive documentation provides complete details about the Analytics page implementation, mobile responsiveness, data visualization, performance tracking, and integration patterns for use in future development and prompting operations.
