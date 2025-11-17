import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { supabase, debug } from '../lib/supabase';

interface User {
  id: string;
  email: string;
  created_at: string;
}

export const AdminPanel: React.FC = () => {
  const { theme } = useTheme();
  const { isAdmin, emulateUser, stopEmulation, actingAsUserId } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (isAdmin) {
      loadUsers();
    }
  }, [isAdmin]);

  const loadUsers = async () => {
    try {
      // Note: This requires admin access. In a real app, you'd use a server-side function
      // For now, we'll show only users who have created projects
      const { data } = await supabase
        .from('projects')
        .select('user_id')
        .limit(100);

      if (data) {
        const uniqueUserIds = [...new Set(data.map(p => p.user_id))];
        const usersData: User[] = uniqueUserIds.map(id => ({
          id,
          email: `user_${id.slice(0, 8)}`,
          created_at: new Date().toISOString(),
        }));
        setUsers(usersData);
      }

      debug.log('AdminPanel', { action: 'loadUsers', count: users.length });
    } catch (error) {
      debug.error('AdminPanel', error);
    }
  };

  const handleEmulateUser = (userId: string) => {
    emulateUser(userId);
    debug.log('AdminPanel', { action: 'emulateUser', userId });
  };

  const filteredUsers = users.filter(user =>
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!isAdmin) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.8)' }}
    >
      <div 
        className="w-full max-w-2xl max-h-[80vh] rounded-lg shadow-2xl overflow-hidden flex flex-col"
        style={{ 
          background: theme.colors.panel,
          borderColor: theme.colors.border,
        }}
      >
        <div 
          className="p-6 border-b"
          style={{ borderColor: theme.colors.border }}
        >
          <h2 className="text-2xl font-bold mb-4" style={{ color: theme.colors.text }}>
            Admin Panel
          </h2>

          {actingAsUserId && (
            <div 
              className="mb-4 p-3 rounded"
              style={{ 
                background: theme.colors.accent + '20',
                borderLeft: `4px solid ${theme.colors.accent}`,
              }}
            >
              <p className="text-sm" style={{ color: theme.colors.text }}>
                Currently emulating user: <strong>{actingAsUserId.slice(0, 8)}...</strong>
              </p>
              <button
                onClick={stopEmulation}
                className="mt-2 px-3 py-1 rounded text-sm font-semibold"
                style={{
                  background: theme.colors.button,
                  color: theme.colors.text,
                }}
              >
                Stop Emulation
              </button>
            </div>
          )}

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search users..."
            className="w-full px-4 py-2 rounded border"
            style={{
              background: theme.colors.background,
              borderColor: theme.colors.border,
              color: theme.colors.text,
            }}
          />
        </div>

        <div className="flex-1 overflow-auto p-6">
          <div className="space-y-2">
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                className="p-4 rounded border flex items-center justify-between"
                style={{
                  background: theme.colors.background,
                  borderColor: theme.colors.border,
                }}
              >
                <div>
                  <p className="font-semibold" style={{ color: theme.colors.text }}>
                    {user.email}
                  </p>
                  <p className="text-xs" style={{ color: theme.colors.textMuted }}>
                    ID: {user.id}
                  </p>
                </div>

                <button
                  onClick={() => handleEmulateUser(user.id)}
                  className="px-4 py-2 rounded font-semibold transition-opacity hover:opacity-80"
                  style={{
                    background: theme.colors.accent,
                    color: theme.colors.text,
                  }}
                  disabled={actingAsUserId === user.id}
                >
                  {actingAsUserId === user.id ? 'Active' : 'Emulate'}
                </button>
              </div>
            ))}

            {filteredUsers.length === 0 && (
              <p 
                className="text-center py-8"
                style={{ color: theme.colors.textMuted }}
              >
                No users found
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
