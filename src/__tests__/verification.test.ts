import { isValidEmail } from '@/lib/verification';

describe('email shape', () => {
  it('validates before a code is requested', () => {
    expect(isValidEmail('demo1@gmail.com')).toBe(true);
    expect(isValidEmail(' demo1@gmail.com ')).toBe(true);
    expect(isValidEmail('demo1@gmail')).toBe(false);
    expect(isValidEmail('not an email')).toBe(false);
  });
});
