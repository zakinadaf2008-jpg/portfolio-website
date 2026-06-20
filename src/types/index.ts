// ─── Domain models ────────────────────────────────────────────────────────────

export interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}

/** The subset of fields the user fills in; id and created_at come from the DB. */
export type MessageInsert = Omit<Message, 'id' | 'created_at'>;

// ─── Validation ───────────────────────────────────────────────────────────────

/** Per-field validation errors for the contact form. */
export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

/** Full validated shape returned by the validation service. */
export interface ValidationResult {
  valid: boolean;
  errors: ContactFormErrors;
}

// ─── Service responses ────────────────────────────────────────────────────────

/**
 * Generic discriminated union returned by every service call.
 * Callers switch on `success` to get typed data or a user-facing message.
 */
export type ServiceResult<T> =
  | { success: true; data: T }
  | { success: false; error: string; code?: ServiceErrorCode };

export type ServiceErrorCode =
  | 'VALIDATION_ERROR'
  | 'DB_INSERT_ERROR'
  | 'DB_FETCH_ERROR'
  | 'NETWORK_ERROR'
  | 'UNKNOWN_ERROR';

// ─── Contact form UI state ────────────────────────────────────────────────────

export type FormSubmitState = 'idle' | 'loading' | 'success' | 'error';

export interface ContactFormState {
  name: string;
  email: string;
  message: string;
}

export const EMPTY_FORM: ContactFormState = {
  name: '',
  email: '',
  message: '',
};
