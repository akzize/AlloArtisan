import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchProfile = useCallback(async (userId) => {
    const { data: userProfile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    if (error && error.code !== 'PGRST116') { // PGRST116 = no rows found
        console.error("Error fetching profile:", error);
    }
    return userProfile;
  }, []);

  const refreshProfile = useCallback(async () => {
    if (user) {
      const updatedProfile = await fetchProfile(user.id);
      setProfile(updatedProfile);
    }
  }, [user, fetchProfile]);

  useEffect(() => {
    setLoading(true);
    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      
      let userProfile = null;
      if (currentUser) {
        userProfile = await fetchProfile(currentUser.id);
        setProfile(userProfile);
        
        if (event === 'SIGNED_IN') {
           // Redirect only if email is confirmed.
          if (currentUser.email_confirmed_at) {
              if (userProfile?.onboarding_completed) {
                navigate('/dashboard', { replace: true });
              } else {
                const userType = userProfile?.user_type || currentUser.user_metadata.user_type;
                if (userType === 'artisan') {
                  navigate('/onboarding', { replace: true });
                } else {
                  navigate('/dashboard', { replace: true });
                }
              }
          }
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [fetchProfile, navigate]);

  const value = {
    signUp: (email, password, options) => supabase.auth.signUp({ 
        email, 
        password, 
        options: {
            ...options,
            emailRedirectTo: `${window.location.origin}/auth/confirm` 
        }
    }),
    signIn: (email, password) => supabase.auth.signInWithPassword({ email, password }),
    signInWithGoogle: () => supabase.auth.signInWithOAuth({ 
      provider: 'google', 
      options: { redirectTo: `${window.location.origin}/auth-redirect` }
    }),
    signOut: () => supabase.auth.signOut(),
    user,
    profile,
    loading,
    fetchProfile,
    refreshProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};