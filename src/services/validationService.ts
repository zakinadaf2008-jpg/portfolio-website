/**
 * Validation service.
 *
 * All form validation lives here — not inside React components.
 * Components call validate() and render the returned errors; they never
 * contain validation logic themselves.
 */

import type { ContactFormState, ContactFormErrors, ValidationResult } from '../types';

// ─── Constants ────────────────────────────────────────────────────────────────

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const LIMITS = {
  NAME_MIN:    2,
  NAME_MAX:    100,
  MESSAGE_MIN: 10,
  MESSAGE_MAX: 2000,
} as const;

// ─── Individual field validators ──────────────────────────────────────────────

function validateName(raw: string): string | undefined {
  const v = raw.trim();
  if (!v)                    return 'Name is required.';
  if (v.length < LIMITS.NAME_MIN) return `Name must be at least ${LIMITS.NAME_MIN} characters.`;
  if (v.length > LIMITS.NAME_MAX) return `Name must be ${LIMITS.NAME_MAX} characters or fewer.`;
  return undefined;
}

function validateEmail(raw: string): string | undefined {
  const v = raw.trim();
  if (!v)                   return 'Email address is required.';
  if (!EMAIL_REGEX.test(v)) return 'Please enter a valid email address.';
  return undefined;
}

function validateMessage(raw: string): string | undefined {
  const v = raw.trim();
  if (!v)                        return 'Message is required.';
  if (v.length < LIMITS.MESSAGE_MIN) return `Message must be at least ${LIMITS.MESSAGE_MIN} characters.`;
  if (v.length > LIMITS.MESSAGE_MAX) return `Message must be ${LIMITS.MESSAGE_MAX} characters or fewer.`;
  return undefined;
}

// ─── Public API ───────────────────────────────────────────────────────────────

/**
 * Validates the full contact form.
 * Returns `{ valid: true, errors: {} }` on success, or
 * `{ valid: false, errors: { ... } }` with one message per failing field.
 */
export function validateContactForm(form: ContactFormState): ValidationResult {
  const errors: ContactFormErrors = {};

  const nameErr    = validateName(form.name);
  const emailErr   = validateEmail(form.email);
  const messageErr = validateMessage(form.message);

  if (nameErr)    errors.name    = nameErr;
  if (emailErr)   errors.email   = emailErr;
  if (messageErr) errors.message = messageErr;

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Validates a single field on blur/change for real-time feedback.
 * Returns the error string, or undefined when the field is valid.
 */
export function validateField(
  field: keyof ContactFormState,
  value: string
): string | undefined {
  switch (field) {
    case 'name':    return validateName(value);
    case 'email':   return validateEmail(value);
    case 'message': return validateMessage(value);
  }
}

/** Returns the remaining character count hint for a textarea field. */
export function charCount(value: string, max: number): { count: number; near: boolean; over: boolean } {
  const count = value.length;
  return {
    count,
    near: count >= max * 0.85,
    over: count > max,
  };
}

export const MESSAGE_MAX_CHARS = LIMITS.MESSAGE_MAX;
