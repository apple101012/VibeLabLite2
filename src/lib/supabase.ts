import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Admin credentials
export const ADMIN_EMAIL = import.meta.env.VITE_ADMIN_EMAIL || 'zaber101012@gmail.com';
export const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'Supa@101012';

// Debug logging helper
export const debug = {
  log: (category: string, data: any) => {
    console.log(`[DEBUG][${category}]:`, data);
  },
  error: (category: string, error: any) => {
    console.error(`[ERROR][${category}]:`, error);
  }
};
