
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { Loader2 } from 'lucide-react';

const AuthRedirect = () => {
  const { user, profile, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading) {
      if (user && profile) {
        if (profile.onboarding_completed) {
          navigate('/dashboard', { replace: true });
        } else if (profile.user_type === 'artisan') {
          navigate('/onboarding', { replace: true });
        } else {
          navigate('/dashboard', { replace: true });
        }
      } else if (!user) {
        // If auth fails for some reason, redirect to login
        navigate('/login', { replace: true });
      }
    }
  }, [user, profile, loading, navigate]);

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-gray-50">
      <Loader2 className="w-12 h-12 animate-spin text-blue-600 mb-4" />
      <p className="text-lg text-gray-700">Authentification en cours...</p>
    </div>
  );
};

export default AuthRedirect;
