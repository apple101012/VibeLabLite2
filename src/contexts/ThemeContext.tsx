import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Theme, ThemeName } from '../types';
import { themes } from '../lib/themes';
import { supabase } from '../lib/supabase';
import { User } from '@supabase/supabase-js';

interface ThemeContextValue {
  theme: Theme;
  themeName: ThemeName;
  setTheme: (name: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [themeName, setThemeName] = useState<ThemeName>('vibrant-modern');
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Get current user
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });

    // Subscribe to auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      // Load user theme preference
      supabase
        .from('user_preferences')
        .select('theme')
        .eq('user_id', user.id)
        .single()
        .then(({ data }) => {
          if (data?.theme) {
            setThemeName(data.theme as ThemeName);
          }
        });
    }
  }, [user]);

  const setTheme = async (name: ThemeName) => {
    setThemeName(name);
    
    if (user) {
      // Save to database
      await supabase
        .from('user_preferences')
        .upsert({
          user_id: user.id,
          theme: name,
          updated_at: new Date().toISOString(),
        });
    }
  };

  const theme = themes[themeName];

  return (
    <ThemeContext.Provider value={{ theme, themeName, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
