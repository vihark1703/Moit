import { useUser, useClerk } from '@clerk/clerk-react';
import { useNavigate } from 'react-router-dom';
import { Settings, User, Mail, Globe, CreditCard, LogOut, Edit3, Bell, Shield, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { useState } from 'react';

const UserProfilePage = () => {
  const { user } = useUser();
  const { signOut } = useClerk();
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await signOut();
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
      setIsLoggingOut(false);
    }
  };

  const handleBillingPortal = () => {
    // This would integrate with your billing system (Stripe, etc.)
    console.log('Opening billing portal...');
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  const userInitials = user.firstName && user.lastName 
    ? `${user.firstName[0]}${user.lastName[0]}`
    : user.emailAddresses[0]?.emailAddress[0].toUpperCase() || 'U';

  const fullName = user.firstName && user.lastName 
    ? `${user.firstName} ${user.lastName}`
    : 'User';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 max-w-4xl">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Settings className="h-6 w-6 sm:h-8 sm:w-8 text-purple-600" />
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">My Account</h1>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
            Manage your account settings and preferences
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6">
          {/* Profile Overview Card */}
          <Card className="border-0 shadow-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
            <CardHeader className="pb-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0">
                <CardTitle className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white">
                  Profile Information
                </CardTitle>
                <Button variant="ghost" size="sm" className="self-start sm:self-auto text-purple-600 hover:text-purple-700">
                  <Edit3 className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 sm:space-y-6">
              {/* Profile Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <Avatar className="h-16 w-16 sm:h-20 sm:w-20 border-4 border-purple-100 dark:border-purple-900 self-center sm:self-auto">
                  <AvatarImage src={user.imageUrl} alt={fullName} />
                  <AvatarFallback className="bg-purple-600 text-white text-base sm:text-lg font-semibold">
                    {userInitials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 text-center sm:text-left w-full">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-1">
                    {fullName}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mb-2 break-all sm:break-normal">
                    {user.emailAddresses[0]?.emailAddress}
                  </p>
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300">
                    Pro Account
                  </Badge>
                </div>
              </div>

              <Separator />

              {/* Account Details */}
              <div className="grid gap-3 sm:gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 py-3 px-4 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-slate-500 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-slate-900 dark:text-white text-sm sm:text-base">Full Name</p>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Your display name</p>
                    </div>
                  </div>
                  <span className="text-slate-900 dark:text-white font-medium text-sm sm:text-base truncate sm:text-right">
                    {fullName}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 py-3 px-4 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-slate-500 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-slate-900 dark:text-white text-sm sm:text-base">Email</p>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Your email address</p>
                    </div>
                  </div>
                  <span className="text-slate-900 dark:text-white font-medium text-sm sm:text-base break-all sm:break-normal sm:text-right">
                    {user.emailAddresses[0]?.emailAddress}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 py-3 px-4 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                  <div className="flex items-center gap-3">
                    <Globe className="h-5 w-5 text-slate-500 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-slate-900 dark:text-white text-sm sm:text-base">Language</p>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Content generation language</p>
                    </div>
                  </div>
                  <span className="text-slate-900 dark:text-white font-medium text-sm sm:text-base">English</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 py-3 px-4 rounded-lg bg-slate-50 dark:bg-slate-800/50">
                  <div className="flex items-center gap-3">
                    <CreditCard className="h-5 w-5 text-slate-500 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-slate-900 dark:text-white text-sm sm:text-base">Current Plan</p>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Your subscription plan</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-purple-600 text-white text-xs sm:text-sm">Pro Plan</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Account Actions */}
          <div className="grid gap-4 sm:gap-4 lg:grid-cols-2">
            {/* Preferences Card */}
            <Card className="border-0 shadow-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white">
                  Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 sm:space-y-3">
                <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Bell className="h-4 w-4 sm:h-5 sm:w-5 text-slate-500 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-slate-900 dark:text-white">Notifications</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400 flex-shrink-0" />
                </button>

                <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-slate-500 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-slate-900 dark:text-white">Privacy</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400 flex-shrink-0" />
                </button>

                <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <Settings className="h-4 w-4 sm:h-5 sm:w-5 text-slate-500 flex-shrink-0" />
                    <span className="text-sm sm:text-base text-slate-900 dark:text-white">General</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400 flex-shrink-0" />
                </button>
              </CardContent>
            </Card>

            {/* Account Management Card */}
            <Card className="border-0 shadow-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white">
                  Account Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 sm:space-y-3">
                <Button
                  onClick={handleBillingPortal}
                  variant="outline"
                  className="w-full justify-start h-auto p-3 bg-purple-50 border-purple-200 hover:bg-purple-100 dark:bg-purple-950 dark:border-purple-800 dark:hover:bg-purple-900"
                >
                  <CreditCard className="h-4 w-4 sm:h-5 sm:w-5 mr-3 text-purple-600 flex-shrink-0" />
                  <div className="text-left">
                    <p className="font-medium text-purple-700 dark:text-purple-300 text-sm sm:text-base">Billing Portal</p>
                    <p className="text-xs sm:text-sm text-purple-600 dark:text-purple-400">Manage subscription</p>
                  </div>
                </Button>

                <Button
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  variant="outline"
                  className="w-full justify-start h-auto p-3 bg-red-50 border-red-200 hover:bg-red-100 dark:bg-red-950 dark:border-red-800 dark:hover:bg-red-900"
                >
                  {isLoggingOut ? (
                    <div className="h-4 w-4 sm:h-5 sm:w-5 mr-3 animate-spin rounded-full border-2 border-red-600 border-b-transparent flex-shrink-0" />
                  ) : (
                    <LogOut className="h-4 w-4 sm:h-5 sm:w-5 mr-3 text-red-600 flex-shrink-0" />
                  )}
                  <div className="text-left">
                    <p className="font-medium text-red-700 dark:text-red-300 text-sm sm:text-base">
                      {isLoggingOut ? 'Signing out...' : 'Logout'}
                    </p>
                    <p className="text-xs sm:text-sm text-red-600 dark:text-red-400">
                      {isLoggingOut ? 'Please wait...' : 'Sign out of your account'}
                    </p>
                  </div>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Account Stats */}
          <Card className="border-0 shadow-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white">
                Account Statistics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                <div className="text-center p-3 sm:p-4 rounded-lg bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-950 dark:to-indigo-950">
                  <div className="text-xl sm:text-2xl font-bold text-purple-600 dark:text-purple-400">42</div>
                  <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Documents</div>
                </div>
                <div className="text-center p-3 sm:p-4 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950">
                  <div className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-400">1,247</div>
                  <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Questions</div>
                </div>
                <div className="text-center p-3 sm:p-4 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950">
                  <div className="text-xl sm:text-2xl font-bold text-green-600 dark:text-green-400">156</div>
                  <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Sessions</div>
                </div>
                <div className="text-center p-3 sm:p-4 rounded-lg bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-950 dark:to-red-950">
                  <div className="text-xl sm:text-2xl font-bold text-orange-600 dark:text-orange-400">89%</div>
                  <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Avg Score</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;