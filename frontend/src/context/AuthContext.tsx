"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/services/api';

import { BackendUser } from '@/types/api';

interface User extends BackendUser {
  id: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (token: string, userData: BackendUser) => void;
  logout: () => void;
  refreshProfile: () => Promise<void>;
  updateUserBalance: (newBalance: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const refreshProfile = async () => {
    try {
      const response = await api.get('/auth/profile');
      const userData = response.data.data;
      // Normalize _id to id if needed
      setUser({ ...userData, id: userData._id });
    } catch (error) {
      console.error('Failed to refresh profile:', error);
      const token = localStorage.getItem('token');
      if (token) {
         logout();
      }
    }
  };

  const login = (token: string, userData: BackendUser) => {
    if (!token || token === 'undefined') {
      console.error('Attempted to login with invalid token');
      return;
    }
    localStorage.setItem('token', token);
    setUser({ ...userData, id: userData._id });
    router.push('/dashboard');
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    router.push('/login');
  };

  const updateUserBalance = (newBalance: number) => {
    if (user) {
      setUser({ ...user, balance: newBalance });
    }
  };

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        await refreshProfile();
      }
      setLoading(false);
    };
    initAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refreshProfile, updateUserBalance }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
