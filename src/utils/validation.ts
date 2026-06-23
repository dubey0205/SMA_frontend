/** Shared validation helpers. */

export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 128;

export interface PasswordRule {
  label: string;
  test: (value: string) => boolean;
}

/** Password policy: 8–128 chars, upper, lower, number, special. */
export const passwordRules: PasswordRule[] = [
  { label: `Between ${PASSWORD_MIN} and ${PASSWORD_MAX} characters`, test: (v) => v.length >= PASSWORD_MIN && v.length <= PASSWORD_MAX },
  { label: 'At least one uppercase letter (A–Z)', test: (v) => /[A-Z]/.test(v) },
  { label: 'At least one lowercase letter (a–z)', test: (v) => /[a-z]/.test(v) },
  { label: 'At least one number (0–9)', test: (v) => /[0-9]/.test(v) },
  { label: 'At least one special character (!@#$…)', test: (v) => /[^A-Za-z0-9]/.test(v) },
];

export const isPasswordValid = (value: string): boolean =>
  passwordRules.every((rule) => rule.test(value));

/** Coarse strength score 0–4 for the meter (number of satisfied “quality” rules beyond length). */
export const passwordStrength = (value: string): number =>
  passwordRules.filter((rule) => rule.test(value)).length;

export const isValidEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
