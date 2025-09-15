
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';

interface AuthContextType {
  currentUser: User | null;
  isLoading: boolean;
  login: (email: string, phone: string, role?: UserRole) => Promise<void>;
  signup: (name: string, email: string, phone: string, role: UserRole) => Promise<void>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Mock login function - in a real app, this would connect to Supabase
  const login = async (email: string, phone: string, role: UserRole = 'poster') => {
    setIsLoading(true);
    try {
      // This is a mock implementation
      console.log("Login with", email, phone, role);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data - in a real app, this would come from authentication
      const user: User = {
        uid: '123456',
        name: 'Demo User',
        email: email,
        phone: phone,
        city: 'Belagavi',
        role: role,
        rating: 4.5,
        walletBalance: 1000,
        profilePic: undefined,
        createdAt: new Date().toISOString(),
      };
      
      setCurrentUser(user);
      localStorage.setItem('jobzone_user', JSON.stringify(user));
    } catch (error) {
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Mock signup function
  const signup = async (name: string, email: string, phone: string, role: UserRole) => {
    setIsLoading(true);
    try {
      console.log("Signup with", name, email, phone, role);
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data
      const user: User = {
        uid: '123456',
        name: name,
        email: email,
        phone: phone,
        city: 'Belagavi',
        role: role,
        rating: 0, // New users start with no rating
        walletBalance: 0,
        createdAt: new Date().toISOString(),
      };
      
      setCurrentUser(user);
      localStorage.setItem('jobzone_user', JSON.stringify(user));
    } catch (error) {
      console.error("Signup error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('jobzone_user');
  };

  const updateUser = (userData: Partial<User>) => {
    if (currentUser) {
      const updatedUser = { ...currentUser, ...userData };
      setCurrentUser(updatedUser);
      localStorage.setItem('jobzone_user', JSON.stringify(updatedUser));
    }
  };

  // Check for existing user on load
  useEffect(() => {
    const storedUser = localStorage.getItem('jobzone_user');
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const value = {
    currentUser,
    isLoading,
    login,
    signup,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
