/**
 * Supabase client — single instance for the entire app.
 *
 * Typed with the Database interface from src/database/schema.ts so that
 * every .from() call gets full TypeScript autocomplete and type-checking.
 *
 * Never call supabase directly from React components — import the
 * relevant service from src/services/ instead.
 */

import { createClient } from '@supabase/supabase-js';
import type { Database } from '../database/schema';

const supabaseUrl     = import.meta.env.VITE_SUPABASE_URL     as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  // Warn loudly in development; the app will still render, just DB calls will fail.
  console.warn(
    '[supabase] VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY is not set. ' +
    'Database operations will not work until these are configured in .env'
  );
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);
