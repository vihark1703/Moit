import { SignUp } from '@clerk/clerk-react';
import { Link } from 'react-router-dom';
import { Brain, ArrowLeft, CheckCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const SignUpPage = () => {
  const benefits = [
    "Generate unlimited practice questions",
    "AI-powered adaptive learning",
    "Performance analytics and insights",
    "Multi-format content support",
    "Progress tracking and study streaks",
    "Personalized study recommendations"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="relative z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-white">MOIT Exam</span>
                <span className="text-xs text-white/60">Genius</span>
              </div>
            </Link>
            
            <Button variant="ghost" className="text-white hover:bg-white/10" asChild>
              <Link to="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4 py-12">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
          {/* Sign Up Form */}
          <div className="order-2 lg:order-1">
            <div className="text-center mb-8">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Sparkles className="w-6 h-6 text-blue-400" />
                <span className="text-blue-400 font-medium">Join thousands of learners</span>
              </div>
              <h1 className="text-3xl font-bold text-white mb-2">Create Your Account</h1>
              <p className="text-gray-300">Start your personalized learning journey today</p>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
              <SignUp 
                afterSignUpUrl="/dashboard"
                appearance={{
                  elements: {
                    rootBox: "w-full",
                    card: "bg-transparent shadow-none border-0",
                    headerTitle: "text-white",
                    headerSubtitle: "text-gray-300",
                    socialButtonsBlockButton: "bg-white/10 border-white/20 text-white hover:bg-white/20",
                    socialButtonsBlockButtonText: "text-white",
                    dividerLine: "bg-white/20",
                    dividerText: "text-gray-300",
                    formFieldLabel: "text-white",
                    formFieldInput: "bg-white/10 border-white/20 text-white placeholder:text-gray-400",
                    footerActionLink: "text-blue-400 hover:text-blue-300",
                    identityPreviewText: "text-white",
                    identityPreviewEditButton: "text-blue-400",
                    formButtonPrimary: "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white border-0",
                    footerActionText: "text-gray-300"
                  }
                }}
              />
            </div>
            
            <div className="text-center mt-6">
              <p className="text-gray-300">
                Already have an account?{' '}
                <Link to="/signin" className="text-blue-400 hover:text-blue-300 font-medium">
                  Sign in here
                </Link>
              </p>
            </div>
          </div>

          {/* Benefits Section */}
          <div className="order-1 lg:order-2">
            <Card className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm border-white/20">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Brain className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">Why Choose MOIT Exam Genius?</h2>
                  <p className="text-gray-300">Everything you need to accelerate your learning</p>
                </div>
                
                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0" />
                      <span className="text-gray-300">{benefit}</span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-8 p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl border border-white/10">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white mb-1">Free Forever Plan</div>
                    <div className="text-gray-300 text-sm">No credit card required • Upgrade anytime</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;