
"use client";

import React, { createContext, useState, useEffect, ReactNode, useContext } from 'react';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { useRouter, usePathname } from 'next/navigation';

interface AuthContextState {
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextState>({
  user: null,
  loading: true,
  signOut: async () => {},
});

const publicRoutes = ['/auth'];

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
       if (!user && !publicRoutes.includes(pathname)) {
        router.push('/auth');
      }
    });

    return () => unsubscribe();
  }, [router, pathname]);
  
  const signOut = async () => {
    await auth.signOut();
    setUser(null);
  }

  const value = { user, loading, signOut };
  
  if (loading) {
    return (
        <div className="flex items-center justify-center h-screen">
            <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
        </div>
    )
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
