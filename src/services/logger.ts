/**
 * Structured logger.
 *
 * Wraps console methods so that:
 *  - Every log line carries a timestamp and a severity tag.
 *  - Production builds suppress debug/info logs automatically.
 *  - All log calls go through a single choke-point, making it trivial
 *    to swap in a remote logging service (Sentry, Datadog, etc.) later.
 *
 * Usage:
 *   import { logger } from '@/services/logger';
 *   logger.info('messageService', 'Inserting message', { name });
 *   logger.error('messageService', 'DB insert failed', error);
 */

type Level = 'debug' | 'info' | 'warn' | 'error';

const IS_PROD = import.meta.env.PROD;

function timestamp(): string {
  return new Date().toISOString();
}

function format(level: Level, context: string, msg: string): string {
  return `[${timestamp()}] [${level.toUpperCase()}] [${context}] ${msg}`;
}

function log(level: Level, context: string, msg: string, meta?: unknown): void {
  // Suppress debug + info in production
  if (IS_PROD && (level === 'debug' || level === 'info')) return;

  const line = format(level, context, msg);

  switch (level) {
    case 'debug': console.debug(line, meta ?? ''); break;
    case 'info':  console.info(line, meta ?? '');  break;
    case 'warn':  console.warn(line, meta ?? '');  break;
    case 'error': console.error(line, meta ?? ''); break;
  }
}

export const logger = {
  debug: (ctx: string, msg: string, meta?: unknown) => log('debug', ctx, msg, meta),
  info:  (ctx: string, msg: string, meta?: unknown) => log('info',  ctx, msg, meta),
  warn:  (ctx: string, msg: string, meta?: unknown) => log('warn',  ctx, msg, meta),
  error: (ctx: string, msg: string, meta?: unknown) => log('error', ctx, msg, meta),
};
