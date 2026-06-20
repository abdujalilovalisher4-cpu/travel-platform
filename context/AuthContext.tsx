'use client';

import { createContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import { api, setApiToken, getApiToken } from '@/lib/api';
import type { User } from '@/types';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      const saved = getApiToken();
      if (!saved) {
        setHydrated(true);
        return;
      }
      setApiToken(saved);
      const stored = localStorage.getItem('travelbee_user');
      if (stored) {
        try {
          const userData = JSON.parse(stored);
          setUser(userData);
          setToken(saved);
        } catch {
          localStorage.removeItem('travelbee_token');
          localStorage.removeItem('travelbee_user');
          setApiToken(null);
        }
      }
      setHydrated(true);
    });
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const res = await api.login(email, password);
    const { token: newToken, userId, name } = res.data;
    const userData: User = { userId, email, name };

    localStorage.setItem('travelbee_token', newToken);
    localStorage.setItem('travelbee_user', JSON.stringify(userData));
    setApiToken(newToken);
    setToken(newToken);
    setUser(userData);
  }, []);

  const register = useCallback(async (email: string, password: string, name: string) => {
    const res = await api.register(email, password, name);
    const { token: newToken, userId } = res.data;
    const userData: User = { userId, email, name };

    localStorage.setItem('travelbee_token', newToken);
    localStorage.setItem('travelbee_user', JSON.stringify(userData));
    setApiToken(newToken);
    setToken(newToken);
    setUser(userData);
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.logout();
    } catch {
      // ignore logout errors
    }
    localStorage.removeItem('travelbee_token');
    localStorage.removeItem('travelbee_user');
    setApiToken(null);
    setToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: hydrated && !!user && !!token,
        isLoading: !hydrated,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
