/**
 * Message service.
 *
 * All database operations for the `messages` table live here.
 * Components never import `supabase` directly — they call this service
 * and receive typed `ServiceResult<T>` responses.
 *
 * To swap the database later:
 *   - Replace the supabase calls below with any other client.
 *   - The rest of the app is unaffected.
 */

import { supabase } from '../lib/supabase';
import { logger }   from './logger';
import { validateContactForm } from './validationService';
import { TABLES }   from '../database/schema';
import type { Database } from '../database/schema';
import type { Message, MessageInsert, ServiceResult } from '../types';

type MessageRow    = Database['public']['Tables']['messages']['Row'];
type MessageInsertRow = Database['public']['Tables']['messages']['Insert'];

const CTX = 'messageService';

// ─── Insert ───────────────────────────────────────────────────────────────────

/**
 * Validates then inserts a new contact message.
 *
 * @returns ServiceResult<Message> — the persisted row on success,
 *          or a user-facing error string with an error code on failure.
 */
export async function submitMessage(
  payload: MessageInsert
): Promise<ServiceResult<Message>> {
  logger.info(CTX, 'submitMessage called', { name: payload.name, email: payload.email });

  // 1. Validate before hitting the database
  const { valid, errors } = validateContactForm(payload);
  if (!valid) {
    const summary = Object.values(errors).join(' ');
    logger.warn(CTX, 'Validation failed', errors);
    return { success: false, error: summary, code: 'VALIDATION_ERROR' };
  }

  // 2. Sanitise (trim whitespace)
  const clean: MessageInsertRow = {
    name:    payload.name.trim(),
    email:   payload.email.trim().toLowerCase(),
    message: payload.message.trim(),
  };

  // 3. Persist
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from(TABLES.MESSAGES)
      .insert([clean])
      .select()
      .single();

    if (error) {
      logger.error(CTX, 'Supabase insert error', { code: error.code, message: error.message });
      return {
        success: false,
        error: 'Failed to send your message. Please try again.',
        code: 'DB_INSERT_ERROR',
      };
    }

    const row = data as MessageRow;
    logger.info(CTX, 'Message inserted successfully', { id: row.id });
    return { success: true, data: row as Message };

  } catch (err) {
    // Network-level failure or unexpected exception
    const isNetworkErr = err instanceof TypeError && err.message.includes('fetch');
    logger.error(CTX, 'Unexpected error in submitMessage', err);
    return {
      success: false,
      error: isNetworkErr
        ? 'Network error. Please check your connection and try again.'
        : 'An unexpected error occurred. Please try again later.',
      code: isNetworkErr ? 'NETWORK_ERROR' : 'UNKNOWN_ERROR',
    };
  }
}

// ─── Fetch (admin / future use) ───────────────────────────────────────────────

/**
 * Fetches all messages ordered newest-first.
 * Only accessible to authenticated users (enforced by RLS).
 */
export async function fetchMessages(): Promise<ServiceResult<Message[]>> {
  logger.info(CTX, 'fetchMessages called');

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data, error } = await (supabase as any)
      .from(TABLES.MESSAGES)
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      logger.error(CTX, 'Supabase fetch error', { code: error.code, message: error.message });
      return {
        success: false,
        error: 'Failed to load messages.',
        code: 'DB_FETCH_ERROR',
      };
    }

    logger.info(CTX, `Fetched ${(data as MessageRow[]).length} messages`);
    return { success: true, data: (data as MessageRow[]) as Message[] };

  } catch (err) {
    logger.error(CTX, 'Unexpected error in fetchMessages', err);
    return {
      success: false,
      error: 'An unexpected error occurred while fetching messages.',
      code: 'UNKNOWN_ERROR',
    };
  }
}

// ─── Delete (admin / future use) ─────────────────────────────────────────────

/**
 * Deletes a single message by id.
 * Only accessible to authenticated users (enforced by RLS).
 */
export async function deleteMessage(id: string): Promise<ServiceResult<null>> {
  logger.info(CTX, 'deleteMessage called', { id });

  if (!id) {
    logger.warn(CTX, 'deleteMessage called with empty id');
    return { success: false, error: 'Message ID is required.', code: 'VALIDATION_ERROR' };
  }

  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (supabase as any)
      .from(TABLES.MESSAGES)
      .delete()
      .eq('id', id);

    if (error) {
      logger.error(CTX, 'Supabase delete error', { code: error.code, message: error.message });
      return {
        success: false,
        error: 'Failed to delete the message.',
        code: 'DB_INSERT_ERROR',
      };
    }

    logger.info(CTX, 'Message deleted', { id });
    return { success: true, data: null };

  } catch (err) {
    logger.error(CTX, 'Unexpected error in deleteMessage', err);
    return {
      success: false,
      error: 'An unexpected error occurred.',
      code: 'UNKNOWN_ERROR',
    };
  }
}
