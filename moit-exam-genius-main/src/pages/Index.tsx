import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  FileText, 
  Video, 
  Target, 
  BarChart3, 
  Zap, 
  CheckCircle, 
  ArrowRight,
  Play,
  Upload,
  Users,
  Star,
  Sparkles,
  BookOpen,
  Award,
  Clock,
  TrendingUp
} from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: FileText,
      title: "Document Upload",
      description: "Upload any PDF, DOC, PPT, or text file and instantly generate practice questions",
      color: "text-blue-600"
    },
    {
      icon: Video,
      title: "YouTube Integration", 
      description: "Paste YouTube links to extract content and create quizzes from educational videos",
      color: "text-red-600"
    },
    {
      icon: Brain,
      title: "AI-Powered MCQs",
      description: "Advanced AI generates contextual multiple-choice questions with explanations",
      color: "text-purple-600"
    },
    {
      icon: Target,
      title: "Adaptive Learning",
      description: "Smart algorithm adapts difficulty based on your performance and learning progress",
      color: "text-green-600"
    },
    {
      icon: BarChart3,
      title: "Performance Analytics",
      description: "Detailed insights into your learning patterns, weak areas, and improvement trends",
      color: "text-orange-600"
    },
    {
      icon: Award,
      title: "Progress Tracking",
      description: "Track your study streaks, scores, and mastery levels across different subjects",
      color: "text-yellow-600"
    }
  ];

  const benefits = [
    "Instant question generation from any content",
    "Personalized learning experience",
    "Real-time performance tracking",
    "Smart study recommendations",
    "Multi-format content support",
    "Progress analytics and insights"
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Medical Student",
      content: "MOIT Exam Genius helped me ace my medical boards. The AI-generated questions were spot on!",
      rating: 5
    },
    {
      name: "Michael Chen", 
      role: "Engineering Student",
      content: "The YouTube integration is amazing. I can turn any lecture into practice questions instantly.",
      rating: 5
    },
    {
      name: "Emily Davis",
      role: "Business Student", 
      content: "Best study tool I've ever used. The analytics helped me identify my weak areas perfectly.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="relative z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white">MOIT Exam</span>
                <span className="text-xs text-white/60">Genius</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Button variant="ghost" className="text-white hover:bg-white/10" asChild>
                <Link to="/signin">Sign In</Link>
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700" asChild>
                <Link to="/dashboard">Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <Badge className="mb-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
                <Sparkles className="w-4 h-4 mr-2" />
                AI-Powered Learning Platform
              </Badge>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Learn faster...
                <br />
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  like, a lot faster.
                </span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Any audio, video, or PDF → Instant notes, flashcards, quizzes, and chatbot.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8 py-3"
                  onClick={() => navigate('/signup')}
                >
                  <Play className="w-5 h-5 mr-2" />
                  Get Started - It's Free
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white/20 text-white hover:bg-white/10 text-lg px-8 py-3"
                  onClick={() => navigate('/dashboard')}
                >
                  View Demo
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
              
              <div className="flex items-center gap-6 mt-8 justify-center lg:justify-start text-gray-300">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span>Free forever plan</span>
                </div>
              </div>
            </div>
            
            {/* Demo Preview */}
            <div className="relative">
              <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 border border-white/10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-white/60 text-sm ml-2">MOIT Exam Genius</span>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                      <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                        <Video className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <div className="text-white font-medium">Record Lecture</div>
                        <div className="text-white/60 text-sm">Upload audio file or YouTube video</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                      <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                        <FileText className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <div className="text-white font-medium">Generate Questions</div>
                        <div className="text-white/60 text-sm">AI creates practice MCQs</div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/10">
                      <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                        <Target className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <div className="text-white font-medium">Practice & Learn</div>
                        <div className="text-white/60 text-sm">Adaptive testing with analytics</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center animate-pulse">
                <Brain className="w-10 h-10 text-white" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-xl flex items-center justify-center animate-bounce">
                <Zap className="w-8 h-8 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-300">Everything you need to accelerate your learning</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-white/5 border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all">
                <CardContent className="p-6">
                  <feature.icon className={`w-12 h-12 ${feature.color} mb-4`} />
                  <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                  <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">Why Choose MOIT Exam Genius?</h2>
              <p className="text-xl text-gray-300 mb-8">
                Transform any content into an interactive learning experience with AI-powered question generation and personalized study plans.
              </p>
              
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                    <span className="text-gray-300">{benefit}</span>
                  </div>
                ))}
              </div>
              
              <Button 
                size="lg" 
                className="mt-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                onClick={() => navigate('/signup')}
              >
                Start Learning Now
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <Card className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-white/10 backdrop-blur-sm">
                  <CardContent className="p-6 text-center">
                    <BookOpen className="w-12 h-12 text-blue-400 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">1000+</div>
                    <div className="text-gray-300">Questions Generated</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-gradient-to-br from-green-500/20 to-blue-500/20 border-white/10 backdrop-blur-sm mt-8">
                  <CardContent className="p-6 text-center">
                    <Users className="w-12 h-12 text-green-400 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">500+</div>
                    <div className="text-gray-300">Active Students</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-white/10 backdrop-blur-sm -mt-4">
                  <CardContent className="p-6 text-center">
                    <TrendingUp className="w-12 h-12 text-purple-400 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">89%</div>
                    <div className="text-gray-300">Improvement Rate</div>
                  </CardContent>
                </Card>
                
                <Card className="bg-gradient-to-br from-orange-500/20 to-red-500/20 border-white/10 backdrop-blur-sm mt-4">
                  <CardContent className="p-6 text-center">
                    <Clock className="w-12 h-12 text-orange-400 mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">50%</div>
                    <div className="text-gray-300">Time Saved</div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">What Students Say</h2>
            <p className="text-xl text-gray-300">Join thousands of successful learners</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-white/5 border-white/10 backdrop-blur-sm">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-300 mb-4 italic">"{testimonial.content}"</p>
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-gray-400 text-sm">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your Learning?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of students who are already learning faster and smarter with MOIT Exam Genius
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-lg px-8 py-3"
              onClick={() => navigate('/signup')}
            >
              <Play className="w-5 h-5 mr-2" />
              Get Started Free
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/20 text-white hover:bg-white/10 text-lg px-8 py-3"
              onClick={() => navigate('/dashboard')}
            >
              <Upload className="w-5 h-5 mr-2" />
              Try Demo
            </Button>
          </div>
          
          <p className="text-gray-400 mt-6">No credit card required • Free forever plan available</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-3 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white">MOIT Exam Genius</span>
                <span className="text-xs text-white/60">AI-Powered Learning Platform</span>
              </div>
            </div>
            
            <div className="text-gray-400 text-sm">
              © 2025 MOIT Exam Genius. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
