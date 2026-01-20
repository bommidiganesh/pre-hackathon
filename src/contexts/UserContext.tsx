'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type UserProfile = {
  fullName: string;
  fieldOfStudy: string;
  educationLevel: string;
  interests: string[];
  experienceYears: number;
  currentRole: string;
  skills: string[];
};

type UserContextType = {
  user: UserProfile | null;
  setUserProfile: (profile: UserProfile) => void;
  isLoading: boolean;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

const USER_PROFILE_STORAGE_KEY = 'stemforward_user_profile';

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem(USER_PROFILE_STORAGE_KEY);
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Failed to parse user from localStorage', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const setUserProfile = (profile: UserProfile) => {
    setUser(profile);
    try {
      localStorage.setItem(USER_PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch (error) {
      console.error('Failed to save user to localStorage', error);
    }
  };
  
  return (
    <UserContext.Provider value={{ user, setUserProfile, isLoading }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
