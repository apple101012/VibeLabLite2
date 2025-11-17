import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase, ADMIN_EMAIL, debug } from '../lib/supabase';

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  isAdmin: boolean;
  actingAsUserId: string | null;
  emulateUser: (userId: string) => void;
  stopEmulation: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [actingAsUserId, setActingAsUserId] = useState<string | null>(null);

  const isAdmin = user?.email === ADMIN_EMAIL;

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
      
      // Check for stored emulation
      const stored = localStorage.getItem('acting_as_user_id');
      if (stored && session?.user?.email === ADMIN_EMAIL) {
        setActingAsUserId(stored);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    debug.log('Auth', { action: 'signIn', email });
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      debug.error('Auth', error);
      throw error;
    }
  };

  const signUp = async (email: string, password: string) => {
    debug.log('Auth', { action: 'signUp', email });
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) {
      debug.error('Auth', error);
      throw error;
    }
  };

  const signOut = async () => {
    debug.log('Auth', { action: 'signOut' });
    setActingAsUserId(null);
    localStorage.removeItem('acting_as_user_id');
    const { error } = await supabase.auth.signOut();
    if (error) {
      debug.error('Auth', error);
      throw error;
    }
  };

  const emulateUser = (userId: string) => {
    if (!isAdmin) {
      throw new Error('Only admin can emulate users');
    }
    debug.log('Auth', { action: 'emulateUser', userId });
    setActingAsUserId(userId);
    localStorage.setItem('acting_as_user_id', userId);
  };

  const stopEmulation = () => {
    debug.log('Auth', { action: 'stopEmulation' });
    setActingAsUserId(null);
    localStorage.removeItem('acting_as_user_id');
  };

  return (
    <AuthContext.Provider value={{
      user,
      session,
      loading,
      signIn,
      signUp,
      signOut,
      isAdmin,
      actingAsUserId,
      emulateUser,
      stopEmulation,
    }}>
      {children}
    </AuthContext.Provider>
  );
};
