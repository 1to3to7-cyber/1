'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AuthContextType {
  isAdmin: boolean;
  login: (password: string) => boolean;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  isAdmin: false,
  login: () => false,
  logout: () => {},
  loading: true,
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('bizimana_admin');
    if (stored === 'authenticated') {
      setIsAdmin(true);
    }
    setLoading(false);
  }, []);

  const login = (password: string): boolean => {
    const adminPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || '*#B4r*#12@@';
    if (password === adminPassword) {
      setIsAdmin(true);
      localStorage.setItem('bizimana_admin', 'authenticated');
      document.cookie = 'bizimana_admin=authenticated; path=/; max-age=' + 60 * 60 * 24 * 7;
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    localStorage.removeItem('bizimana_admin');
    document.cookie = 'bizimana_admin=; path=/; max-age=0';
  };

  return (
    <AuthContext.Provider value={{ isAdmin, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
