import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

export const AuthScreen: React.FC = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { signIn, signUp } = useAuth();
  const { theme } = useTheme();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      if (isSignUp) {
        await signUp(email, password);
      } else {
        await signIn(email, password);
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    }
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center p-4"
      style={{ background: theme.colors.background }}
    >
      <div 
        className="w-full max-w-md p-8 rounded-lg shadow-xl"
        style={{ 
          background: theme.colors.panel,
          borderColor: theme.colors.border,
        }}
      >
        <h1 
          className="text-3xl font-bold mb-6 text-center"
          style={{ color: theme.colors.text }}
        >
          VibeLab Studio
        </h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label 
              className="block mb-2 text-sm font-medium"
              style={{ color: theme.colors.textMuted }}
            >
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 rounded border"
              style={{
                background: theme.colors.background,
                borderColor: theme.colors.border,
                color: theme.colors.text,
              }}
              required
            />
          </div>

          <div>
            <label 
              className="block mb-2 text-sm font-medium"
              style={{ color: theme.colors.textMuted }}
            >
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 rounded border"
              style={{
                background: theme.colors.background,
                borderColor: theme.colors.border,
                color: theme.colors.text,
              }}
              required
            />
          </div>

          {error && (
            <div 
              className="p-3 rounded text-sm"
              style={{ 
                background: '#FEE2E2',
                color: '#991B1B',
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded font-semibold transition-opacity hover:opacity-80"
            style={{
              background: theme.colors.button,
              color: theme.colors.text,
            }}
          >
            {isSignUp ? 'Sign Up' : 'Sign In'}
          </button>
        </form>

        <p 
          className="mt-6 text-center text-sm"
          style={{ color: theme.colors.textMuted }}
        >
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="font-semibold underline"
            style={{ color: theme.colors.accent }}
          >
            {isSignUp ? 'Sign In' : 'Sign Up'}
          </button>
        </p>
      </div>
    </div>
  );
};
