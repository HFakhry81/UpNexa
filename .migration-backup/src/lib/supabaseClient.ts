import { createClient } from '@supabase/supabase-js';

declare module '@supabase/supabase-js' {
  type SupabaseClient = any;

  interface SupabaseClientOptions {
    auth?: {
      persistSession?: boolean;
    };
  }

  export function createClient(
    supabaseUrl: string,
    supabaseAnonKey: string,
    options?: SupabaseClientOptions,
  ): SupabaseClient;
}

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  // The project is provisioned with these values; this guard exists for safety.
  throw new Error('Supabase environment variables are missing');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false,
  },
});

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  message: string;
  created_at: string;
};
