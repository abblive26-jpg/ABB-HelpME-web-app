import * as fs from 'fs';
import * as path from 'path';
import { ALLOWED_DOMAINS, isAllowedEmail } from '@/lib/emailPolicy';

describe('who may register', () => {
  it('accepts Gmail and Outlook-family personal mail', () => {
    for (const d of ALLOWED_DOMAINS) expect(isAllowedEmail(`demo1@${d}`)).toBe(true);
    expect(isAllowedEmail('  Demo1@Gmail.COM ')).toBe(true);
  });

  it('rejects abb.com, subdomains, and look-alikes', () => {
    expect(isAllowedEmail('user@abb.com')).toBe(false);
    expect(isAllowedEmail('user@in.abb.com')).toBe(false);
    expect(isAllowedEmail('user@notabb.com')).toBe(false);
    expect(isAllowedEmail('user@gmail.com.evil.io')).toBe(false);
    expect(isAllowedEmail('user@outlook.co')).toBe(false);
    expect(isAllowedEmail('user@outlook')).toBe(false);
    expect(isAllowedEmail('not an email')).toBe(false);
  });

  it('matches the server rule in supabase/setup.sql', () => {
    const sql = fs.readFileSync(path.resolve(__dirname, '..', '..', 'supabase', 'setup.sql'), 'utf8');
    for (const d of ALLOWED_DOMAINS) expect(sql).toContain(d.replace(/\./g, '\\.'));
    expect(sql).not.toContain('abb\\.com');
  });
});
