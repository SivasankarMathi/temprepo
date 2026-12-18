import { createContext, ReactNode, useContext, useState } from 'react';
import { User } from '../data/mockData';
import * as authService from './authService';

interface AuthValue {
  user: User | null;
  signIn: (username: string, password: string) => boolean;
  signOut: () => void;
}

const AuthContext = createContext<AuthValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => authService.loadSession());

  const signIn = (username: string, password: string) => {
    const found = authService.login(username, password);
    if (!found) return false;
    authService.saveSession(found);
    setUser(found);
    return true;
  };

  const signOut = () => {
    authService.clearSession();
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, signIn, signOut }}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
