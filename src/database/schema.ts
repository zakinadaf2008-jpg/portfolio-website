/**
 * Database schema definitions.
 *
 * This file is the single source of truth for:
 *  - Table names used in queries
 *  - Column names for each table
 *  - The Supabase Database type definition (for typed client usage)
 *
 * To swap the underlying database:
 *  1. Update `Database` to match the new provider's generated types.
 *  2. Update the client in src/lib/supabase.ts.
 *  3. No other file needs to change.
 */

// ─── Table & column constants ─────────────────────────────────────────────────

export const TABLES = {
  MESSAGES: 'messages',
} as const;

export const MESSAGE_COLUMNS = {
  ID:         'id',
  NAME:       'name',
  EMAIL:      'email',
  MESSAGE:    'message',
  CREATED_AT: 'created_at',
} as const;

// ─── Supabase Database type ───────────────────────────────────────────────────

/**
 * Typed definition of every table used in this project.
 * Pass this as the generic parameter to `createClient<Database>()` so that
 * every `.from()` call is fully type-checked.
 *
 * Schema:
 *
 *   messages
 *   ├── id          uuid          PRIMARY KEY  DEFAULT gen_random_uuid()
 *   ├── name        text          NOT NULL
 *   ├── email       text          NOT NULL
 *   ├── message     text          NOT NULL
 *   └── created_at  timestamptz   DEFAULT now()
 *
 * RLS:
 *   - anon / authenticated can INSERT (public contact form)
 *   - authenticated only can SELECT, UPDATE, DELETE
 */
export interface Database {
  public: {
    Tables: {
      messages: {
        Row: {
          id: string;
          name: string;
          email: string;
          message: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          message: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          message?: string;
          created_at?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
