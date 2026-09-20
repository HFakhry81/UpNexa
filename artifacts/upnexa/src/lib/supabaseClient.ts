import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/**
 * The marketing pages are static and should remain browsable before the
 * contact form's Supabase project is configured. The form handles the null
 * client and gives the user an actionable error instead of crashing the app.
 */
export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey, {
        auth: {
          persistSession: false,
        },
      })
    : null;

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  message: string;
  created_at: string;
};