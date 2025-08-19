import { useUser } from '@clerk/clerk-react';
import UserProfilePage from '../components/auth/UserProfile';
import { Navigate } from 'react-router-dom';

const Profile = () => {
  const { isSignedIn, isLoaded } = useUser();

  // Show loading while Clerk is initializing
  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  // Redirect to login if not signed in
  if (!isSignedIn) {
    return <Navigate to="/signin" replace />;
  }

  return <UserProfilePage />;
};

export default Profile;