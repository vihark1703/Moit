import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Play, 
  Brain,
  Clock,
  CheckCircle,
  XCircle,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Target,
  Award,
  Settings,
  Upload,
  FlipHorizontal,
  BookOpen,
  Timer,
  TrendingUp,
  Youtube,
  Loader2,
  AlertCircle,
  ExternalLink
} from 'lucide-react';
import { 
  getYouTubeTranscript, 
  generateQuestionsWithGemini, 
  generateFlashcardsWithGemini,
  getVideoInfo,
  getTranscript,
  YouTubeQuestion,
  YouTubeFlashCard
} from '@/services/youtubeService';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
}

interface FlashCard {
  id: number;
  front: string;
  back: string;
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
  explanation?: string;
}

interface TestSession {
  currentQuestion: number;
  answers: (number | null)[];
  timeRemaining: number;
  isActive: boolean;
  startTime: Date | null;
}

interface FlashCardSession {
  currentCard: number;
  knownCards: boolean[];
  timeRemaining: number;
  isActive: boolean;
  startTime: Date | null;
}

const Practice = () => {
  const navigate = useNavigate();
  const [studyMode, setStudyMode] = useState<'quiz' | 'flashcards'>('quiz');
  const [practiceSource, setPracticeSource] = useState<'sample' | 'youtube' | 'file'>('sample');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [fileContent, setFileContent] = useState<string>('');
  const [testMode, setTestMode] = useState<'select' | 'practice' | 'review'>('select');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'easy' | 'medium' | 'hard' | 'mixed'>('mixed');
  const [questionCount, setQuestionCount] = useState(10);
  const [timeLimit, setTimeLimit] = useState(30); // minutes
  
  // YouTube-specific state
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState('');
  const [videoInfo, setVideoInfo] = useState<{ title: string; videoId: string } | null>(null);
  const [transcript, setTranscript] = useState<string>(''); // Store transcript separately
  
  // Dynamic questions and flashcards (can be from sample data or YouTube)
  const [currentQuestions, setCurrentQuestions] = useState<(Question | YouTubeQuestion)[]>([]);
  const [currentFlashCards, setCurrentFlashCards] = useState<(FlashCard | YouTubeFlashCard)[]>([]);
  
  const [questions] = useState<Question[]>([
    {
      id: 1,
      question: "What is the fundamental principle behind object-oriented programming?",
      options: [
        "Linear execution of code",
        "Encapsulation, Inheritance, and Polymorphism",
        "Sequential data processing",
        "Memory optimization techniques"
      ],
      correctAnswer: 1,
      explanation: "Object-oriented programming is based on three main principles: Encapsulation (hiding internal details), Inheritance (creating new classes based on existing ones), and Polymorphism (objects taking multiple forms).",
      difficulty: 'medium',
      topic: 'Programming Fundamentals'
    },
    {
      id: 2,
      question: "Which data structure follows the Last-In-First-Out (LIFO) principle?",
      options: [
        "Queue",
        "Array",
        "Stack",
        "Linked List"
      ],
      correctAnswer: 2,
      explanation: "A stack follows the LIFO principle where the last element added is the first one to be removed, like a stack of plates.",
      difficulty: 'easy',
      topic: 'Data Structures'
    },
    {
      id: 3,
      question: "What is the time complexity of binary search algorithm?",
      options: [
        "O(n)",
        "O(log n)",
        "O(n²)",
        "O(1)"
      ],
      correctAnswer: 1,
      explanation: "Binary search has O(log n) time complexity because it eliminates half of the search space in each iteration.",
      difficulty: 'hard',
      topic: 'Algorithms'
    }
  ]);

  const [flashCards] = useState<FlashCard[]>([
    {
      id: 1,
      front: "What is Encapsulation in OOP?",
      back: "Encapsulation is the bundling of data and methods that operate on that data within a single unit (class), while restricting direct access to internal components from outside the class.",
      difficulty: 'medium',
      topic: 'Programming Fundamentals',
      explanation: "Encapsulation provides data security and helps maintain code organization by hiding implementation details."
    },
    {
      id: 2,
      front: "Define Stack Data Structure",
      back: "A Stack is a linear data structure that follows the Last-In-First-Out (LIFO) principle. Elements are added and removed from the same end called the 'top' of the stack.",
      difficulty: 'easy',
      topic: 'Data Structures',
      explanation: "Common operations include push (add element), pop (remove element), peek/top (view top element), and isEmpty."
    },
    {
      id: 3,
      front: "Binary Search Time Complexity",
      back: "O(log n) - Binary search eliminates half of the remaining elements in each iteration, resulting in logarithmic time complexity.",
      difficulty: 'hard',
      topic: 'Algorithms',
      explanation: "This efficiency makes binary search ideal for large sorted datasets, but requires the data to be pre-sorted."
    },
    {
      id: 4,
      front: "What is Polymorphism?",
      back: "Polymorphism allows objects of different types to be treated as objects of a common base type, enabling a single interface to represent different underlying forms (data types).",
      difficulty: 'medium',
      topic: 'Programming Fundamentals',
      explanation: "Examples include method overriding and method overloading in object-oriented programming."
    },
    {
      id: 5,
      front: "Queue vs Stack",
      back: "Queue follows FIFO (First-In-First-Out) principle - elements added at rear, removed from front. Stack follows LIFO (Last-In-First-Out) - elements added and removed from the same end (top).",
      difficulty: 'easy',
      topic: 'Data Structures',
      explanation: "Queue mimics a real-world queue/line, while Stack mimics a pile of plates."
    }
  ]);

  const [session, setSession] = useState<TestSession>({
    currentQuestion: 0,
    answers: new Array(currentQuestions.length).fill(null),
    timeRemaining: 30 * 60, // 30 minutes in seconds
    isActive: false,
    startTime: null
  });

  const [flashCardSession, setFlashCardSession] = useState<FlashCardSession>({
    currentCard: 0,
    knownCards: new Array(currentFlashCards.length).fill(false),
    timeRemaining: 30 * 60,
    isActive: false,
    startTime: null
  });

  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // Initialize with sample data
  useEffect(() => {
    if (practiceSource === 'sample') {
      setCurrentQuestions(questions);
      setCurrentFlashCards(flashCards);
    }
  }, [practiceSource]);

  // Update session arrays when questions/flashcards change
  useEffect(() => {
    setSession(prev => ({
      ...prev,
      answers: new Array(currentQuestions.length).fill(null)
    }));
  }, [currentQuestions]);

  useEffect(() => {
    setFlashCardSession(prev => ({
      ...prev,
      knownCards: new Array(currentFlashCards.length).fill(false)
    }));
  }, [currentFlashCards]);

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (studyMode === 'quiz' && session.isActive && session.timeRemaining > 0) {
      interval = setInterval(() => {
        setSession(prev => ({
          ...prev,
          timeRemaining: prev.timeRemaining - 1
        }));
      }, 1000);
    } else if (studyMode === 'flashcards' && flashCardSession.isActive && flashCardSession.timeRemaining > 0) {
      interval = setInterval(() => {
        setFlashCardSession(prev => ({
          ...prev,
          timeRemaining: prev.timeRemaining - 1
        }));
      }, 1000);
    } else if (studyMode === 'quiz' && session.timeRemaining === 0 && session.isActive) {
      finishTest();
    } else if (studyMode === 'flashcards' && flashCardSession.timeRemaining === 0 && flashCardSession.isActive) {
      finishFlashCards();
    }

    return () => clearInterval(interval);
  }, [studyMode, session.isActive, session.timeRemaining, flashCardSession.isActive, flashCardSession.timeRemaining]);

  // Reset content when YouTube URL changes
  useEffect(() => {
    if (practiceSource === 'youtube') {
      setCurrentQuestions([]);
      setCurrentFlashCards([]);
      setTranscript('');
      setVideoInfo(null);
      setGenerationError('');
    }
  }, [youtubeUrl, practiceSource]);

  // YouTube URL validation and transcript extraction
  const validateYouTubeUrl = async () => {
    if (!youtubeUrl.trim()) {
      setGenerationError('Please enter a YouTube URL');
      return;
    }

    setIsGenerating(true);
    setGenerationError('');

    try {
      // Step 1: Get transcript and video info in one call
      const result = await getTranscript(youtubeUrl);
      setVideoInfo(result.videoInfo);
      setTranscript(result.transcript);

      setPracticeSource('youtube');
      setGenerationError('✅ Video validated! Transcript ready. Configure your settings and click Start.');
    } catch (error) {
      // Handle specific error types
      let errorMessage = 'Failed to validate YouTube video';
      
      if (error instanceof Error) {
        if (error.message.includes('Cannot connect') || error.message.includes('Backend')) {
          errorMessage = 'Service temporarily unavailable. Please try again later.';
        } else if (error.message.includes('API key')) {
          errorMessage = 'Service configuration issue. Please try again later.';
        } else if (error.message.includes('quota') || error.message.includes('rate limit')) {
          errorMessage = 'Service temporarily busy. Please try again in a few minutes.';
        } else if (error.message.includes('transcript') || error.message.includes('captions')) {
          errorMessage = 'This video does not have captions/subtitles available. Please try a different video.';
        } else if (error.message.includes('Invalid YouTube URL')) {
          errorMessage = 'Invalid YouTube URL format. Please provide a valid YouTube video URL.';
        } else {
          errorMessage = error.message;
        }
      }
      
      setGenerationError(errorMessage);
      setVideoInfo(null);
      setTranscript('');
    } finally {
      setIsGenerating(false);
    }
  };

  // Generate content when starting the practice session
  const generateContentForPractice = async () => {
    if (!transcript) {
      setGenerationError('No transcript available. Please validate a YouTube URL first.');
      return null;
    }

    setIsGenerating(true);
    setGenerationError('');

    try {
      if (studyMode === 'quiz') {
        // Generate questions from stored transcript
        const generatedQuestions = await generateQuestionsWithGemini(
          youtubeUrl, 
          questionCount, 
          selectedDifficulty
        );
        setCurrentQuestions(generatedQuestions);
        return { questions: generatedQuestions, flashcards: currentFlashCards };
      } else {
        // Generate flashcards from stored transcript
        const generatedFlashcards = await generateFlashcardsWithGemini(
          youtubeUrl, 
          questionCount, 
          selectedDifficulty
        );
        setCurrentFlashCards(generatedFlashcards);
        return { questions: currentQuestions, flashcards: generatedFlashcards };
      }
    } catch (error) {
      let errorMessage = 'Failed to generate content';
      
      if (error instanceof Error) {
        if (error.message.includes('quota') || error.message.includes('rate limit')) {
          errorMessage = 'Service temporarily busy. Please try again in a few minutes.';
        } else {
          errorMessage = error.message;
        }
      }
      
      setGenerationError(errorMessage);
      return null;
    } finally {
      setIsGenerating(false);
    }
  };  const startTest = async () => {
    let contentToUse = { questions: currentQuestions, flashcards: currentFlashCards };

    // If using YouTube and no content generated yet, generate it now
    if (practiceSource === 'youtube' && transcript) {
      if ((studyMode === 'quiz' && currentQuestions.length === 0) || 
          (studyMode === 'flashcards' && currentFlashCards.length === 0)) {
        const generatedContent = await generateContentForPractice();
        if (!generatedContent) {
          return; // Content generation failed, don't start
        }
        // Use the freshly generated content
        contentToUse = generatedContent;
      }
    }

    // If using file upload, send file to backend and get questions/flashcards
    if (practiceSource === 'file' && uploadedFile) {
      setIsGenerating(true);
      setGenerationError('');
      try {
        const formData = new FormData();
        formData.append('file', uploadedFile);
        formData.append('difficulty', selectedDifficulty);
        formData.append('mode', studyMode);
        formData.append('count', questionCount.toString());

        // Use correct backend API endpoint (adjust if needed)
  const response = await fetch('http://localhost:5000/api/upload-file', {
          method: 'POST',
          body: formData,
        });
        if (!response.ok) throw new Error('Failed to generate questions from file');
        const data = await response.json();
        if (studyMode === 'quiz') {
          setCurrentQuestions(data.questions || []);
          contentToUse.questions = data.questions || [];
        } else {
          setCurrentFlashCards(data.flashCards || []);
          contentToUse.flashcards = data.flashCards || [];
        }
      } catch (err) {
        setGenerationError('Error generating questions from file.');
        setIsGenerating(false);
        return;
      }
      setIsGenerating(false);
    }

    // Check if we have content to start with
    if (contentToUse.questions.length === 0 && studyMode === 'quiz') {
      setGenerationError('No questions available. Please validate a YouTube video, upload a file, or use sample content.');
      return;
    }
    if (contentToUse.flashcards.length === 0 && studyMode === 'flashcards') {
      setGenerationError('No flashcards available. Please validate a YouTube video, upload a file, or use sample content.');
      return;
    }

    if (studyMode === 'quiz') {
      setSession({
        currentQuestion: 0,
        answers: new Array(contentToUse.questions.length).fill(null),
        timeRemaining: timeLimit * 60,
        isActive: true,
        startTime: new Date()
      });
    } else {
      setFlashCardSession({
        currentCard: 0,
        knownCards: new Array(contentToUse.flashcards.length).fill(false),
        timeRemaining: timeLimit * 60,
        isActive: true,
        startTime: new Date()
      });
      setIsCardFlipped(false);
    }

    // Give React a moment to process state updates before switching modes
    setTimeout(() => {
      setTestMode('practice');
    }, 10);
  };

  const selectAnswer = (optionIndex: number) => {
    if (!session.isActive) return;
    
    setSession(prev => {
      const newAnswers = [...prev.answers];
      newAnswers[prev.currentQuestion] = optionIndex;
      return { ...prev, answers: newAnswers };
    });
  };

  const nextQuestion = () => {
    if (session.currentQuestion < currentQuestions.length - 1) {
      setSession(prev => ({
        ...prev,
        currentQuestion: prev.currentQuestion + 1
      }));
    }
  };

  const previousQuestion = () => {
    if (session.currentQuestion > 0) {
      setSession(prev => ({
        ...prev,
        currentQuestion: prev.currentQuestion - 1
      }));
    }
  };

  const finishTest = () => {
    if (studyMode === 'quiz') {
      setSession(prev => ({ ...prev, isActive: false }));
    } else {
      setFlashCardSession(prev => ({ ...prev, isActive: false }));
    }
    setTestMode('review');
  };

  const finishFlashCards = () => {
    setFlashCardSession(prev => ({ ...prev, isActive: false }));
    setTestMode('review');
  };

  const resetTest = () => {
    if (studyMode === 'quiz') {
      setSession({
        currentQuestion: 0,
        answers: new Array(currentQuestions.length).fill(null),
        timeRemaining: timeLimit * 60,
        isActive: false,
        startTime: null
      });
    } else {
      setFlashCardSession({
        currentCard: 0,
        knownCards: new Array(currentFlashCards.length).fill(false),
        timeRemaining: timeLimit * 60,
        isActive: false,
        startTime: null
      });
      setIsCardFlipped(false);
    }
    setTestMode('select');
  };

  const resetFlashCards = () => {
    setFlashCardSession({
      currentCard: 0,
      knownCards: new Array(currentFlashCards.length).fill(false),
      timeRemaining: 30 * 60,
      isActive: false,
      startTime: null
    });
    setIsCardFlipped(false);
    setTestMode('select');
  };

  // Flashcard specific functions
  const flipCard = () => {
    setIsCardFlipped(!isCardFlipped);
  };

  const markCardKnown = (known: boolean) => {
    setFlashCardSession(prev => {
      const newKnownCards = [...prev.knownCards];
      newKnownCards[prev.currentCard] = known;
      return { ...prev, knownCards: newKnownCards };
    });
    nextCard();
  };

  const nextCard = () => {
    if (flashCardSession.currentCard < currentFlashCards.length - 1) {
      setFlashCardSession(prev => ({
        ...prev,
        currentCard: prev.currentCard + 1
      }));
      setIsCardFlipped(false);
    } else {
      finishFlashCards();
    }
  };

  const previousCard = () => {
    if (flashCardSession.currentCard > 0) {
      setFlashCardSession(prev => ({
        ...prev,
        currentCard: prev.currentCard - 1
      }));
      setIsCardFlipped(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getScore = () => {
    const correct = session.answers.filter((answer, index) => 
      answer === currentQuestions[index].correctAnswer
    ).length;
    return Math.round((correct / currentQuestions.length) * 100);
  };

  const getCorrectCount = () => {
    return session.answers.filter((answer, index) => 
      answer === currentQuestions[index].correctAnswer
    ).length;
  };

  const getFlashCardStats = () => {
    const knownCount = flashCardSession.knownCards.filter(known => known).length;
    const totalCards = currentFlashCards.length;
    const percentage = Math.round((knownCount / totalCards) * 100);
    return { knownCount, totalCards, percentage };
  };

  if (testMode === 'select') {
    return (
      <div className="min-h-screen bg-background">
        {/* Mobile Header */}
        <div className="lg:hidden bg-card border-b border-border p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-md flex items-center justify-center">
                  <Brain className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-foreground">Practice</span>
              </div>
            </div>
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
              <ArrowLeft className="w-4 h-4" />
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
              variant="default" 
              className="w-full justify-start gap-3"
            >
              <Play className="w-4 h-4" />
              Practice
            </Button>
          </nav>
        </div>

        {/* Main Content */}
        <div className="lg:ml-64 p-4 sm:p-6 lg:p-8">
          <div className="mb-6 lg:mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Practice Mode</h1>
            <p className="text-sm sm:text-base text-muted-foreground">Configure your practice session</p>
          </div>

          <div className="max-w-2xl mx-auto space-y-4 sm:space-y-6">
            {/* Practice Source Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                  <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
                  Content Source
                </CardTitle>
                <CardDescription className="text-sm">
                  Choose where to generate practice content from
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  <Button
                    variant={practiceSource === 'sample' ? 'default' : 'outline'}
                    onClick={() => {
                      setPracticeSource('sample');
                      setCurrentQuestions(questions);
                      setCurrentFlashCards(flashCards);
                      setGenerationError('');
                      setVideoInfo(null);
                    }}
                    className="h-auto p-4 flex flex-col items-center gap-2"
                  >
                    <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
                    <div className="text-center">
                      <div className="font-medium text-sm sm:text-base">Sample Content</div>
                      <div className="text-xs text-muted-foreground">Pre-made questions</div>
                    </div>
                  </Button>
                  <Button
                    variant={practiceSource === 'youtube' ? 'default' : 'outline'}
                    onClick={() => setPracticeSource('youtube')}
                    className="h-auto p-4 flex flex-col items-center gap-2"
                  >
                    <Youtube className="w-5 h-5 sm:w-6 sm:h-6" />
                    <div className="text-center">
                      <div className="font-medium text-sm sm:text-base">YouTube Video</div>
                      <div className="text-xs text-muted-foreground">AI-generated from transcript</div>
                    </div>
                  </Button>
                  <Button
                    variant={practiceSource === 'file' ? 'default' : 'outline'}
                    onClick={() => setPracticeSource('file')}
                    className="h-auto p-4 flex flex-col items-center gap-2"
                  >
                    <Upload className="w-5 h-5 sm:w-6 sm:h-6" />
                    <div className="text-center">
                      <div className="font-medium text-sm sm:text-base">File Upload</div>
                      <div className="text-xs text-muted-foreground">Generate from uploaded file</div>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* YouTube URL Input */}
            {practiceSource === 'youtube' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                    <Youtube className="w-4 h-4 sm:w-5 sm:h-5" />
                    YouTube Video
                  </CardTitle>
                  <CardDescription className="text-sm">
                    Enter a YouTube URL to generate practice content from the video transcript
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Note:</strong> YouTube videos must have captions/subtitles enabled for content generation to work.
                    </AlertDescription>
                  </Alert>
                  <div className="space-y-2">
                    <Label htmlFor="youtube-url">YouTube URL</Label>
                    <Input
                      id="youtube-url"
                      type="url"
                      placeholder="https://www.youtube.com/watch?v=..."
                      value={youtubeUrl}
                      onChange={(e) => {
                        setYoutubeUrl(e.target.value);
                        setGenerationError('');
                      }}
                      className="w-full"
                      disabled={isGenerating}
                    />
                  </div>
                  {generationError && (
                    <Alert variant={generationError.includes('✅') ? 'default' : 'destructive'}>
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{generationError}</AlertDescription>
                    </Alert>
                  )}
                  {videoInfo && (
                    <Alert>
                      <Youtube className="h-4 w-4" />
                      <AlertDescription>
                        <div className="flex items-center justify-between">
                          <span>Video loaded: {videoInfo.title}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => window.open(youtubeUrl, '_blank')}
                          >
                            <ExternalLink className="w-3 h-3" />
                          </Button>
                        </div>
                      </AlertDescription>
                    </Alert>
                  )}
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Button
                      onClick={validateYouTubeUrl}
                      disabled={!youtubeUrl.trim() || isGenerating}
                      className="flex-1"
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Validating Video...
                        </>
                      ) : (
                        <>
                          <Brain className="w-4 h-4 mr-2" />
                          Validate Video
                        </>
                      )}
                    </Button>
                  </div>
                  {isGenerating && (
                    <div className="text-sm text-muted-foreground space-y-2">
                      <div className="flex items-center">
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Processing your video...
                      </div>
                      <div className="text-xs">This may take 30-60 seconds</div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* File Upload Input */}
            {practiceSource === 'file' && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                    <Upload className="w-4 h-4 sm:w-5 sm:h-5" />
                    Upload File
                  </CardTitle>
                  <CardDescription className="text-sm">
                    Upload a document to generate practice questions using AI
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    type="file"
                    accept=".pdf,.txt,.doc,.docx"
                    onChange={e => {
                      const file = e.target.files?.[0] || null;
                      setUploadedFile(file);
                      setFileContent('');
                      // TODO: Read file and send to backend for Gemini API processing
                    }}
                  />
                  {/* Add UI for status, errors, and start button as needed */}
                </CardContent>
              </Card>
            )}

            {/* Study Mode Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                  <Brain className="w-4 h-4 sm:w-5 sm:h-5" />
                  Study Mode
                </CardTitle>
                <CardDescription className="text-sm">
                  Choose your preferred learning method
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <Button
                    variant={studyMode === 'quiz' ? 'default' : 'outline'}
                    onClick={() => setStudyMode('quiz')}
                    className="h-auto p-4 flex flex-col items-center gap-2"
                  >
                    <Target className="w-5 h-5 sm:w-6 sm:h-6" />
                    <div className="text-center">
                      <div className="font-medium text-sm sm:text-base">Quiz Mode</div>
                      <div className="text-xs text-muted-foreground">Multiple choice questions</div>
                    </div>
                  </Button>
                  <Button
                    variant={studyMode === 'flashcards' ? 'default' : 'outline'}
                    onClick={() => setStudyMode('flashcards')}
                    className="h-auto p-4 flex flex-col items-center gap-2"
                  >
                    <FlipHorizontal className="w-5 h-5 sm:w-6 sm:h-6" />
                    <div className="text-center">
                      <div className="font-medium text-sm sm:text-base">Flashcards</div>
                      <div className="text-xs text-muted-foreground">Interactive cards to flip</div>
                    </div>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Practice Settings */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                  <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
                  Practice Settings
                </CardTitle>
                <CardDescription className="text-sm">
                  Customize your learning session
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 sm:space-y-6">
                <div>
                  <label className="text-sm font-medium mb-3 block">Difficulty Level</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(['easy', 'medium', 'hard', 'mixed'] as const).map((level) => (
                      <Button
                        key={level}
                        variant={selectedDifficulty === level ? 'default' : 'outline'}
                        onClick={() => setSelectedDifficulty(level)}
                        className="capitalize text-sm"
                        size="sm"
                      >
                        {level}
                      </Button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-3 block">
                    {studyMode === 'quiz' ? 'Number of Questions' : 'Number of Cards'}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[5, 10, 15, 20].map((count) => (
                      <Button
                        key={count}
                        variant={questionCount === count ? 'default' : 'outline'}
                        onClick={() => setQuestionCount(count)}
                        className="text-sm"
                      >
                        {count} {studyMode === 'quiz' ? 'questions' : 'cards'}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Start Practice */}
            <Card>
              <CardContent className="p-4 sm:p-6">
                <div className="text-center">
                  <Target className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-4 text-primary" />
                  <h3 className="text-lg sm:text-xl font-semibold mb-2">Ready to Start?</h3>
                  {practiceSource === 'youtube' ? (
                    transcript ? (
                      <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
                        ✅ Video validated! Ready to generate {studyMode === 'quiz' ? 'questions' : 'flashcards'} with your settings.
                        <br />
                        {timeLimit} minutes • {selectedDifficulty} difficulty • {questionCount} {studyMode === 'quiz' ? 'questions' : 'flashcards'}
                        {videoInfo && (
                          <span className="text-xs"><br />From: {videoInfo.title}</span>
                        )}
                      </p>
                    ) : (
                      <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
                        Please validate a YouTube video first
                      </p>
                    )
                  ) : (
                    <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
                      {studyMode === 'quiz' 
                        ? `${currentQuestions.length} questions available • ${timeLimit} minutes • ${selectedDifficulty} difficulty`
                        : `${currentFlashCards.length} flashcards available • ${timeLimit} minutes • ${selectedDifficulty} difficulty`
                      }
                    </p>
                  )}
                  <Button 
                    onClick={startTest} 
                    size="lg" 
                    className="w-full"
                    disabled={
                      (practiceSource === 'youtube' && !transcript) ||
                      (practiceSource === 'sample' && studyMode === 'quiz' && currentQuestions.length === 0) ||
                      (practiceSource === 'sample' && studyMode === 'flashcards' && currentFlashCards.length === 0) ||
                      isGenerating
                    }
                  >
                    {isGenerating ? (
                      <span><Loader2 className="w-4 h-4 sm:w-5 sm:h-5 mr-2 animate-spin" />Generating Content...</span>
                    ) : (
                      <span><Play className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />{studyMode === 'quiz' ? 'Start Quiz' : 'Start Flashcards'}</span>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  if (testMode === 'practice' && studyMode === 'flashcards') {
    // Show loading state if content is being generated
    if (isGenerating) {
      return (
        <div className="min-h-screen bg-background flex items-center justify-center">
          <Card className="max-w-md">
            <CardContent className="p-8 text-center">
              <div className="relative mb-6">
                <div className="w-16 h-16 mx-auto">
                  <Loader2 className="w-16 h-16 animate-spin text-primary" />
                </div>
                <div className="absolute inset-0 w-16 h-16 mx-auto">
                  <FlipHorizontal className="w-6 h-6 text-primary/60 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">Generating Flashcards</h3>
              <p className="text-muted-foreground mb-4">
                AI is creating interactive flashcards from your video content...
              </p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                  <span>Analyzing transcript</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                  <span>Creating flashcards</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                  <span>Preparing your study session</span>
                </div>
              </div>
              <div className="mt-6 text-xs text-muted-foreground">
                This usually takes 30-60 seconds
              </div>
            </CardContent>
          </Card>
        </div>
      );
    }

    const currentCard = currentFlashCards[flashCardSession.currentCard];
    const progress = ((flashCardSession.currentCard + 1) / currentFlashCards.length) * 100;

    if (!currentCard) {
      return (
        <div className="min-h-screen bg-background flex items-center justify-center">
          <Card className="max-w-md">
            <CardContent className="p-6 text-center">
              <AlertCircle className="w-12 h-12 mx-auto mb-4 text-orange-500" />
              <h3 className="text-lg font-semibold mb-2">No flashcards available</h3>
              <p className="text-muted-foreground mb-4">Please generate flashcards first</p>
              <Button onClick={() => setTestMode('select')}>Back to Setup</Button>
            </CardContent>
          </Card>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-background">
        {/* Header with timer and progress */}
        <div className="bg-card border-b border-border p-4">
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => setTestMode('select')}>
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div>
                <h2 className="font-semibold text-base sm:text-lg">Flashcard Study</h2>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Card {flashCardSession.currentCard + 1} of {currentFlashCards.length}
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className={`font-mono text-sm sm:text-base ${flashCardSession.timeRemaining < 300 ? 'text-red-500' : ''}`}>
                  {formatTime(flashCardSession.timeRemaining)}
                </span>
              </div>
              <Button onClick={finishFlashCards} variant="outline" size="sm">
                Finish Study
              </Button>
            </div>
          </div>
          
          {/* Progress bar */}
          <div className="max-w-4xl mx-auto mt-4">
            <div className="w-full bg-secondary rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Flashcard content */}
        <div className="max-w-2xl mx-auto p-4 sm:p-6 lg:p-8">
          <Card className="mb-4 sm:mb-6">
            <CardHeader className="pb-3 sm:pb-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 mb-4">
                <Badge variant="outline" className="self-start">{currentCard.topic}</Badge>
                <Badge variant={
                  currentCard.difficulty === 'easy' ? 'default' : 
                  currentCard.difficulty === 'medium' ? 'secondary' : 'destructive'
                } className="self-start">
                  {currentCard.difficulty}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              {/* Flashcard */}
              <div 
                className="relative min-h-[250px] sm:min-h-[300px] cursor-pointer"
                onClick={flipCard}
              >
                <div className={`w-full h-full bg-gradient-to-br ${
                  isCardFlipped 
                    ? 'from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950' 
                    : 'from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950'
                } rounded-lg p-6 sm:p-8 flex items-center justify-center text-center border-2 ${
                  isCardFlipped ? 'border-green-200 dark:border-green-800' : 'border-blue-200 dark:border-blue-800'
                } transition-all duration-300 hover:shadow-lg`}>
                  <div className="w-full">
                    <div className="text-xs sm:text-sm font-medium text-muted-foreground mb-3 sm:mb-4">
                      {isCardFlipped ? 'Answer' : 'Question'}
                    </div>
                    <div className="text-base sm:text-lg leading-relaxed px-2">
                      {isCardFlipped ? currentCard.back : currentCard.front}
                    </div>
                    <div className="mt-4 sm:mt-6 text-xs sm:text-sm text-muted-foreground">
                      <FlipHorizontal className="w-4 h-4 inline mr-2" />
                      Tap to flip
                    </div>
                  </div>
                </div>
              </div>

              {/* Action buttons - only show when card is flipped */}
              {isCardFlipped && (
                <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                  <Button 
                    variant="outline" 
                    className="bg-red-50 border-red-200 text-red-700 hover:bg-red-100 dark:bg-red-950 dark:border-red-800 dark:text-red-300 w-full sm:w-auto"
                    onClick={() => markCardKnown(false)}
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Don't Know
                  </Button>
                  <Button 
                    className="bg-green-600 hover:bg-green-700 text-white w-full sm:w-auto"
                    onClick={() => markCardKnown(true)}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Know It
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <Button 
              variant="outline" 
              onClick={previousCard}
              disabled={flashCardSession.currentCard === 0}
              className="w-full sm:w-auto order-2 sm:order-1"
              size="sm"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            
            <div className="flex flex-wrap gap-2 justify-center order-1 sm:order-2">
              {currentFlashCards.map((_, index) => (
                <Button
                  key={index}
                  variant={
                    index === flashCardSession.currentCard ? 'default' :
                    flashCardSession.knownCards[index] ? 'secondary' : 'outline'
                  }
                  size="sm"
                  className="w-8 h-8 p-0 text-xs"
                  onClick={() => {
                    setFlashCardSession(prev => ({ ...prev, currentCard: index }));
                    setIsCardFlipped(false);
                  }}
                >
                  {index + 1}
                </Button>
              ))}
            </div>

            <Button 
              variant="outline" 
              onClick={nextCard}
              disabled={flashCardSession.currentCard === currentFlashCards.length - 1}
              className="w-full sm:w-auto order-3"
              size="sm"
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (testMode === 'practice') {
    // Show loading state if content is being generated
    if (isGenerating) {
      return (
        <div className="min-h-screen bg-background flex items-center justify-center">
          <Card className="max-w-md">
            <CardContent className="p-8 text-center">
              <div className="relative mb-6">
                <div className="w-16 h-16 mx-auto">
                  <Loader2 className="w-16 h-16 animate-spin text-primary" />
                </div>
                <div className="absolute inset-0 w-16 h-16 mx-auto">
                  <Brain className="w-6 h-6 text-primary/60 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">Generating Quiz Questions</h3>
              <p className="text-muted-foreground mb-4">
                AI is creating quiz questions from your video content...
              </p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse"></div>
                  <span>Analyzing transcript</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                  <span>Generating questions</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
                  <span>Preparing your quiz</span>
                </div>
              </div>
              <div className="mt-6 text-xs text-muted-foreground">
                This usually takes 30-60 seconds
              </div>
            </CardContent>
          </Card>
        </div>
      );
    }

    const currentQ = currentQuestions[session.currentQuestion];
    const progress = ((session.currentQuestion + 1) / currentQuestions.length) * 100;

    if (!currentQ) {
      return (
        <div className="min-h-screen bg-background flex items-center justify-center">
          <Card className="max-w-md">
            <CardContent className="p-6 text-center">
              <AlertCircle className="w-12 h-12 mx-auto mb-4 text-orange-500" />
              <h3 className="text-lg font-semibold mb-2">No questions available</h3>
              <p className="text-muted-foreground mb-4">Please generate questions first</p>
              <Button onClick={() => setTestMode('select')}>Back to Setup</Button>
            </CardContent>
          </Card>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-background">
        {/* Header with timer and progress */}
        <div className="bg-card border-b border-border p-4">
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" onClick={() => setTestMode('select')}>
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div>
                <h2 className="font-semibold text-base sm:text-lg">Practice Test</h2>
                <p className="text-xs sm:text-sm text-muted-foreground">
                  Question {session.currentQuestion + 1} of {currentQuestions.length}
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className={`font-mono text-sm sm:text-base ${session.timeRemaining < 300 ? 'text-red-500' : ''}`}>
                  {formatTime(session.timeRemaining)}
                </span>
              </div>
              <Button onClick={finishTest} variant="outline" size="sm">
                Finish Test
              </Button>
            </div>
          </div>
          
          {/* Progress bar */}
          <div className="max-w-4xl mx-auto mt-4">
            <div className="w-full bg-secondary rounded-full h-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Question content */}
        <div className="max-w-3xl mx-auto p-4 sm:p-6 lg:p-8">
          <Card className="mb-4 sm:mb-6">
            <CardHeader className="pb-3 sm:pb-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 mb-4">
                <Badge variant="outline" className="self-start">{currentQ.topic}</Badge>
                <Badge variant={
                  currentQ.difficulty === 'easy' ? 'default' : 
                  currentQ.difficulty === 'medium' ? 'secondary' : 'destructive'
                } className="self-start">
                  {currentQ.difficulty}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <h3 className="text-lg sm:text-xl font-medium mb-4 sm:mb-6 leading-relaxed">
                {currentQ.question}
              </h3>
              
              <div className="space-y-3">
                {currentQ.options.map((option, index) => (
                  <Button
                    key={index}
                    variant={session.answers[session.currentQuestion] === index ? 'default' : 'outline'}
                    onClick={() => selectAnswer(index)}
                    className="w-full justify-start text-left h-auto p-4 whitespace-normal"
                  >
                    <span className="font-mono mr-3 text-sm sm:text-base flex-shrink-0">
                      {String.fromCharCode(65 + index)}.
                    </span>
                    <span className="text-sm sm:text-base">{option}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <Button 
              variant="outline" 
              onClick={previousQuestion}
              disabled={session.currentQuestion === 0}
              className="w-full sm:w-auto order-2 sm:order-1"
              size="sm"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            
            <div className="flex flex-wrap gap-2 justify-center order-1 sm:order-2">
              {currentQuestions.map((_, index) => (
                <Button
                  key={index}
                  variant={
                    index === session.currentQuestion ? 'default' :
                    session.answers[index] !== null ? 'secondary' : 'outline'
                  }
                  size="sm"
                  className="w-8 h-8 p-0 text-xs"
                  onClick={() => setSession(prev => ({ ...prev, currentQuestion: index }))}
                >
                  {index + 1}
                </Button>
              ))}
            </div>

            <Button 
              variant="outline" 
              onClick={nextQuestion}
              disabled={session.currentQuestion === currentQuestions.length - 1}
              className="w-full sm:w-auto order-3"
              size="sm"
            >
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Review mode
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-8">
        {/* Results Header */}
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="text-center">
              <Award className="w-16 h-16 mx-auto mb-4 text-primary" />
              <h1 className="text-3xl font-bold mb-2">
                {studyMode === 'quiz' ? 'Test Completed!' : 'Study Session Completed!'}
              </h1>
              <p className="text-muted-foreground mb-6">Here are your results</p>
              
              {studyMode === 'quiz' ? (
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-background rounded-lg p-4">
                    <h3 className="text-2xl font-bold text-primary">{getScore()}%</h3>
                    <p className="text-sm text-muted-foreground">Final Score</p>
                  </div>
                  <div className="bg-background rounded-lg p-4">
                    <h3 className="text-2xl font-bold">{getCorrectCount()}/{currentQuestions.length}</h3>
                    <p className="text-sm text-muted-foreground">Correct Answers</p>
                  </div>
                  <div className="bg-background rounded-lg p-4">
                    <h3 className="text-2xl font-bold">{formatTime((timeLimit * 60) - session.timeRemaining)}</h3>
                    <p className="text-sm text-muted-foreground">Time Taken</p>
                  </div>
                </div>
              ) : (
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-background rounded-lg p-4">
                    <h3 className="text-2xl font-bold text-green-600">
                      {flashCardSession.knownCards.filter(known => known).length}
                    </h3>
                    <p className="text-sm text-muted-foreground">Cards Mastered</p>
                  </div>
                  <div className="bg-background rounded-lg p-4">
                    <h3 className="text-2xl font-bold">
                      {flashCardSession.knownCards.filter(known => known).length}/{currentFlashCards.length}
                    </h3>
                    <p className="text-sm text-muted-foreground">Success Rate</p>
                  </div>
                  <div className="bg-background rounded-lg p-4">
                    <h3 className="text-2xl font-bold">{formatTime((30 * 60) - flashCardSession.timeRemaining)}</h3>
                    <p className="text-sm text-muted-foreground">Study Time</p>
                  </div>
                </div>
              )}

              <div className="flex gap-4 justify-center mt-6">
                <Button onClick={studyMode === 'quiz' ? resetTest : resetFlashCards}>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  {studyMode === 'quiz' ? 'Try Again' : 'Study Again'}
                </Button>
                <Button variant="outline" onClick={() => navigate('/analytics')}>
                  <TrendingUp className="w-4 h-4 mr-2" />
                  View Analytics
                </Button>
                <Button variant="outline" onClick={() => navigate('/dashboard')}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Dashboard
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Review Content */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">
            {studyMode === 'quiz' ? 'Question Review' : 'Flashcard Review'}
          </h2>
          
          {studyMode === 'quiz' ? (
            // Quiz Review
            currentQuestions.map((question, index) => {
              const userAnswer = session.answers[index];
              const isCorrect = userAnswer === question.correctAnswer;
              
              return (
                <Card key={question.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium">Question {index + 1}</span>
                        {isCorrect ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <XCircle className="w-5 h-5 text-red-500" />
                        )}
                        <Badge variant="outline">{question.topic}</Badge>
                      </div>
                    </div>
                    <CardTitle className="text-lg">{question.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 mb-4">
                      {question.options.map((option, optionIndex) => (
                        <div
                          key={optionIndex}
                          className={`p-3 rounded-lg border ${
                            optionIndex === question.correctAnswer
                              ? 'bg-green-50 border-green-200 text-green-700'
                              : optionIndex === userAnswer && userAnswer !== question.correctAnswer
                              ? 'bg-red-50 border-red-200 text-red-700'
                              : 'bg-background'
                          }`}
                        >
                          <span className="font-mono mr-2">
                            {String.fromCharCode(65 + optionIndex)}.
                          </span>
                          {option}
                          {optionIndex === question.correctAnswer && (
                            <Badge variant="outline" className="ml-2 text-green-600">Correct</Badge>
                          )}
                          {optionIndex === userAnswer && userAnswer !== question.correctAnswer && (
                            <Badge variant="outline" className="ml-2 text-red-600">Your Answer</Badge>
                          )}
                        </div>
                      ))}
                    </div>
                    
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-medium mb-2">Explanation:</h4>
                      <p className="text-sm text-muted-foreground">{question.explanation}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          ) : (
            // Flashcard Review
            currentFlashCards.map((card, index) => {
              const wasKnown = flashCardSession.knownCards[index];
              
              return (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium">Card {index + 1}</span>
                        {wasKnown ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <XCircle className="w-5 h-5 text-orange-500" />
                        )}
                        <Badge variant="outline">{card.topic}</Badge>
                        <Badge variant={
                          card.difficulty === 'easy' ? 'default' : 
                          card.difficulty === 'medium' ? 'secondary' : 'destructive'
                        }>
                          {card.difficulty}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-blue-50 p-4 rounded-lg">
                        <h4 className="font-medium mb-2 text-blue-700">Question:</h4>
                        <p className="text-sm">{card.front}</p>
                      </div>
                      <div className="bg-green-50 p-4 rounded-lg">
                        <h4 className="font-medium mb-2 text-green-700">Answer:</h4>
                        <p className="text-sm">{card.back}</p>
                      </div>
                    </div>
                    
                    <div className="mt-4 p-4 rounded-lg bg-background border">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">Status:</span>
                        {wasKnown ? (
                          <Badge className="bg-green-100 text-green-700 border-green-200">
                            Mastered ✓
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="bg-orange-50 text-orange-700 border-orange-200">
                            Needs Review
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Practice;
