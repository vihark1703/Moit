# Practice Page - Comprehensive Documentation

## Overview
The Practice page is the core learning component of the MOIT Exam Genius application, providing both quiz-based and flashcard-based learning experiences with comprehensive state management, timer functionality, and mobile-responsive design.

## File Location
`src/pages/Practice.tsx` (1043 lines of code)

## Architecture & Design Patterns

### Component Structure
- **Main Component**: Practice (React functional component)
- **State Management**: Multiple useState hooks for complex state management
- **Side Effects**: useEffect for timer management and cleanup
- **Navigation**: React Router for page transitions
- **UI Framework**: shadcn/ui components with Tailwind CSS

### Mobile-First Design
- Hidden sidebar on mobile devices (lg:hidden)
- Mobile header with navigation for small screens
- Responsive breakpoints: sm (640px+), lg (1024px+)
- Touch-friendly interface with proper spacing
- Mobile-optimized layouts and navigation

## Core Interfaces & Types

### Question Interface
```typescript
interface Question {
  id: number;
  question: string;
  options: string[];           // Array of 4 multiple choice options
  correctAnswer: number;       // Index of correct option (0-3)
  explanation: string;         // Detailed explanation for learning
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;              // Subject category
}
```

### FlashCard Interface
```typescript
interface FlashCard {
  id: number;
  front: string;              // Question/prompt side
  back: string;               // Answer/explanation side
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
  explanation?: string;       // Optional additional context
}
```

### TestSession Interface
```typescript
interface TestSession {
  currentQuestion: number;    // Current question index (0-based)
  answers: (number | null)[]; // User answers array
  timeRemaining: number;      // Countdown timer in seconds
  isActive: boolean;          // Session state flag
  startTime: Date | null;     // Session start timestamp
}
```

### FlashCardSession Interface
```typescript
interface FlashCardSession {
  currentCard: number;        // Current card index
  knownCards: boolean[];      // Cards marked as known
  timeRemaining: number;      // Timer in seconds
  isActive: boolean;          // Session active state
  startTime: Date | null;     // Start timestamp
}
```

## State Management

### Primary State Variables

#### Study Mode & Navigation
- `studyMode`: 'quiz' | 'flashcards' - Core learning mode selection
- `testMode`: 'select' | 'practice' | 'review' - Current page state
- `isCardFlipped`: boolean - Flashcard flip state

#### Configuration State
- `selectedDifficulty`: 'easy' | 'medium' | 'hard' | 'mixed'
- `questionCount`: number (5, 10, 15, 20)
- `timeLimit`: number (15, 30, 45, 60 minutes)

#### Session State
- `session`: TestSession object for quiz mode
- `flashCardSession`: FlashCardSession object for flashcard mode

#### Mock Data
- `questions`: Question[] - Array of 3 sample programming questions
- `flashCards`: FlashCard[] - Array of 5 sample flashcards

## Core Functionality

### Timer System
```typescript
useEffect(() => {
  let interval: NodeJS.Timeout;
  
  // Quiz timer
  if (studyMode === 'quiz' && session.isActive && session.timeRemaining > 0) {
    interval = setInterval(() => {
      setSession(prev => ({ ...prev, timeRemaining: prev.timeRemaining - 1 }));
    }, 1000);
  }
  
  // Flashcard timer
  else if (studyMode === 'flashcards' && flashCardSession.isActive && flashCardSession.timeRemaining > 0) {
    interval = setInterval(() => {
      setFlashCardSession(prev => ({ ...prev, timeRemaining: prev.timeRemaining - 1 }));
    }, 1000);
  }
  
  // Auto-finish on timeout
  else if (session.timeRemaining === 0 && session.isActive) {
    finishTest();
  }

  return () => clearInterval(interval);
}, [studyMode, session.isActive, session.timeRemaining, flashCardSession.isActive, flashCardSession.timeRemaining]);
```

### Quiz Functions

#### Starting & Managing Quiz
- `startTest()`: Initializes quiz session with selected settings
- `selectAnswer(optionIndex: number)`: Records user answer selection
- `nextQuestion()` / `previousQuestion()`: Navigation between questions
- `finishTest()`: Ends quiz session and moves to review

#### Navigation & Progress
- Question grid navigation (clickable question numbers)
- Progress bar visualization
- Answer state tracking (answered/unanswered visual indicators)

### Flashcard Functions

#### Flashcard Management
- `flipCard()`: Toggles card front/back display
- `markCardKnown(known: boolean)`: Records card mastery status
- `nextCard()` / `previousCard()`: Card navigation
- `finishFlashCards()`: Ends flashcard session

#### Interactive Features
- Click-to-flip card interface
- Know It / Don't Know buttons
- Card progress tracking

### Utility Functions

#### Time & Scoring
```typescript
const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

const getScore = () => {
  const correct = session.answers.filter((answer, index) => 
    answer === questions[index].correctAnswer
  ).length;
  return Math.round((correct / questions.length) * 100);
};

const getCorrectCount = () => {
  return session.answers.filter((answer, index) => 
    answer === questions[index].correctAnswer
  ).length;
};
```

## Three Primary View States

### 1. Selection Mode (`testMode === 'select'`)

#### Features
- Study mode selection (Quiz vs Flashcards)
- Configuration panel with:
  - Difficulty level selection (easy, medium, hard, mixed)
  - Question/card count selection (5, 10, 15, 20)
  - Time limit selection (15, 30, 45, 60 minutes)
- Start button with session preview

#### Mobile Enhancements
- Mobile header with back navigation
- Hidden sidebar on mobile (lg:hidden)
- Responsive grid layouts for options
- Touch-friendly selection buttons

#### UI Components
- Card-based configuration interface
- Icon-driven study mode selection
- Preview text showing selected settings
- Large "Start" button for session initiation

### 2. Practice Mode (`testMode === 'practice'`)

#### Quiz Practice Features
- Question display with topic and difficulty badges
- Multiple choice options (A, B, C, D format)
- Real-time timer with color warnings (red < 5 minutes)
- Progress bar showing completion percentage
- Question navigation grid (numbered buttons)
- Previous/Next navigation
- "Finish Test" option

#### Flashcard Practice Features
- Card flip animation with visual feedback
- Front/back content display
- "Know It" / "Don't Know" action buttons
- Card progress tracking
- Visual flip indicator
- Card navigation with progress grid

#### Mobile Optimizations
- Responsive header with timer and progress
- Touch-optimized card interface
- Mobile-friendly navigation buttons
- Flexible layouts for different screen sizes

### 3. Review Mode (`testMode === 'review'`)

#### Quiz Review Features
- Final score calculation and display
- Correct/incorrect answer breakdown
- Time taken summary
- Question-by-question review with:
  - Correct answer highlighting (green)
  - User's incorrect answers (red)
  - Detailed explanations
  - Topic badges

#### Flashcard Review Features
- Cards mastered count
- Success rate calculation
- Study time summary
- Card-by-card review showing:
  - Front/back content
  - Mastery status (✓ Mastered / Needs Review)
  - Difficulty and topic badges

#### Action Buttons
- "Try Again" - Reset and restart session
- "View Analytics" - Navigate to analytics page
- "Dashboard" - Return to main dashboard

## Sample Data Structure

### Questions Array (3 Programming Questions)
1. **Object-Oriented Programming** (Medium)
   - 4 multiple choice options
   - Detailed explanation of OOP principles
   - Topic: "Programming Fundamentals"

2. **Stack Data Structure** (Easy)
   - LIFO principle question
   - Clear explanation with analogy
   - Topic: "Data Structures"

3. **Binary Search Complexity** (Hard)
   - Time complexity analysis
   - Algorithmic explanation
   - Topic: "Algorithms"

### FlashCards Array (5 Programming Concepts)
1. **Encapsulation in OOP** (Medium) - Programming Fundamentals
2. **Stack Data Structure** (Easy) - Data Structures
3. **Binary Search Time Complexity** (Hard) - Algorithms
4. **Polymorphism** (Medium) - Programming Fundamentals
5. **Queue vs Stack** (Easy) - Data Structures

## Mobile Responsiveness Features

### Layout Adaptations
- Hidden sidebar on mobile (lg:hidden class)
- Mobile header with branding and navigation
- Responsive grid systems (grid-cols-1 sm:grid-cols-2)
- Touch-friendly button sizing and spacing

### Interactive Elements
- Mobile-optimized card flipping interface
- Touch-responsive navigation buttons
- Flexible text sizing (text-sm sm:text-base)
- Mobile-first progress indicators

### Navigation Patterns
- Back button navigation for mobile
- Responsive action button layouts
- Mobile-friendly question/card grids
- Bottom-aligned navigation on small screens

## Integration Points

### Navigation Integration
- React Router for page transitions
- Dashboard navigation (navigate('/dashboard'))
- Upload page navigation (navigate('/upload'))
- Analytics page navigation (navigate('/analytics'))

### State Persistence
- Session state management during practice
- Answer tracking and storage
- Timer state maintenance
- Card mastery tracking

### Component Dependencies
- shadcn/ui component library
- Lucide React icons
- Tailwind CSS for styling
- React hooks for state management

## Performance Considerations

### Timer Optimization
- Proper cleanup of intervals in useEffect
- Conditional timer activation based on session state
- Memory leak prevention with cleanup functions

### State Updates
- Immutable state updates using spread operators
- Efficient array operations for answers/cards
- Minimal re-renders through proper dependency arrays

### Mobile Performance
- Touch-optimized interactions
- Responsive image and icon loading
- Efficient CSS classes for mobile layouts

## Future Enhancement Opportunities

### Functionality Extensions
- Question filtering by topic/difficulty
- Custom question sets
- Performance analytics integration
- Offline mode support
- Progress saving/resuming

### UI/UX Improvements
- Card flip animations
- Sound effects for feedback
- Dark mode optimization
- Accessibility enhancements
- Keyboard navigation support

### Data Integration
- Backend API integration
- User progress tracking
- Question bank expansion
- AI-powered question generation
- Spaced repetition algorithms

## Usage Patterns

### Typical User Flow
1. **Selection**: Choose study mode and configure settings
2. **Practice**: Engage with questions/flashcards
3. **Review**: Analyze performance and learn from mistakes
4. **Navigation**: Return to dashboard or start new session

### Study Mode Recommendations
- **Quiz Mode**: Ideal for assessment and testing knowledge
- **Flashcard Mode**: Best for memorization and quick review
- **Mixed Difficulty**: Provides comprehensive learning experience
- **Timed Sessions**: Simulates real exam conditions

This comprehensive documentation provides complete details about the Practice page implementation, state management, UI components, mobile responsiveness, and integration patterns for use in future development and prompting operations.
