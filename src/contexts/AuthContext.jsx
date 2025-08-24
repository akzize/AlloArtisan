import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing user session
    const savedUser = localStorage.getItem('alloartisan-user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('alloartisan-user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Mock login - replace with actual authentication
    const mockUser = {
      id: '1',
      email,
      firstName: 'Jean',
      lastName: 'Dupont',
      userType: 'client',
      city: 'Montréal',
      phone: '514-555-0123',
      avatar: null,
      isVerified: true,
      subscription: 'basic'
    };
    
    setUser(mockUser);
    localStorage.setItem('alloartisan-user', JSON.stringify(mockUser));
    return mockUser;
  };

  const register = async (userData) => {
    // Mock registration - replace with actual registration
    const newUser = {
      id: Date.now().toString(),
      ...userData,
      isVerified: false,
      subscription: 'basic',
      avatar: null
    };
    
    setUser(newUser);
    localStorage.setItem('alloartisan-user', JSON.stringify(newUser));
    return newUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('alloartisan-user');
  };

  const updateProfile = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('alloartisan-user', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      register,
      logout,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
};