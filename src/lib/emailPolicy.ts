import { isValidEmail } from './verification';

/**
 * Who may register or receive shout-outs. Mirrors public.is_member() in the database setup SQL,
 * which enforces the same rule on the server; keep the two in sync.
 */
export const ALLOWED_DOMAINS = [
  'gmail.com',
  'outlook.com',
  'outlook.in',
  'hotmail.com',
  'hotmail.co.uk',
  'live.com',
  'live.in',
  'msn.com',
] as const;

export const emailDomain = (email: string) => email.trim().toLowerCase().split('@')[1] ?? '';

/** Gmail, Outlook, Hotmail, Live, or MSN email addresses. */
export function isAllowedEmail(email: string): boolean {
  if (!isValidEmail(email)) return false;
  const d = emailDomain(email);
  return (ALLOWED_DOMAINS as readonly string[]).includes(d);
}

export const ALLOWED_EMAIL_HINT = 'Gmail, Outlook, Hotmail, or Live email.';
