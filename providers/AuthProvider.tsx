'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole, SubscriptionTier } from '@/types';

interface AuthContextType {
  currentUser: User | null;
  login: (role: UserRole, sub: SubscriptionTier) => void;
  logout: () => void;
  isPremiumOrVip: boolean;
  isVerified: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Define AuthProvider using React.FC to fix children property issues in some environments
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Persistence simulation
  useEffect(() => {
    const saved = localStorage.getItem('shadi_gold_auth');
    if (saved) {
      setCurrentUser(JSON.parse(saved));
    }
  }, []);

  const login = (role: UserRole, sub: SubscriptionTier) => {
    const isAdmin = [UserRole.SYSTEM_MASTER, UserRole.MASTER_MANAGER].includes(role);
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: role === UserRole.SYSTEM_MASTER ? 'System Master' : 'Verified User',
      email: 'user@shadigold.com',
      role: role,
      subscription: sub,
      joinedAt: new Date().toISOString(),
      isVerified: true,
      emailVerified: true,
      isAuthorizedByAdmin: isAdmin
    };
    setCurrentUser(user);
    localStorage.setItem('shadi_gold_auth', JSON.stringify(user));
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('shadi_gold_auth');
  };

  const isPremiumOrVip = currentUser?.subscription === SubscriptionTier.PREMIUM || 
                         currentUser?.subscription === SubscriptionTier.VIP;
  
  const isVerified = currentUser?.emailVerified || false;

  return (
    <AuthContext.Provider value={{ currentUser, login, logout, isPremiumOrVip, isVerified }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
