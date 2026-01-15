
'use client';

import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';

type AuthContextType = {
  isAuthenticated: boolean;
  login: (pass: string) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    try {
      const authStatus = localStorage.getItem('isAdminAuthenticated');
      if (authStatus === 'true') {
        setIsAuthenticated(true);
      }
    } catch (e) {
      console.error('Could not access localStorage.');
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      if (!isAuthenticated && pathname !== '/admin/login') {
        router.push('/admin/login');
      }
      if (isAuthenticated && pathname === '/admin/login') {
        router.push('/admin');
      }
    }
  }, [isAuthenticated, isLoading, pathname, router]);

  const login = (pass: string) => {
    // In a real app, this would be a secure check against a backend.
    if (pass === 'mdesa1111') {
      try {
        localStorage.setItem('isAdminAuthenticated', 'true');
      } catch (e) {
         console.error('Could not access localStorage.');
      }
      setIsAuthenticated(true);
      router.push('/admin');
      return true;
    }
    return false;
  };

  const logout = () => {
    try {
        localStorage.removeItem('isAdminAuthenticated');
    } catch (e) {
        console.error('Could not access localStorage.');
    }
    setIsAuthenticated(false);
    router.push('/admin/login');
  };

  if (isLoading) {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <p>Loading...</p>
        </div>
    );
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
