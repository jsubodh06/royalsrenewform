export const ALLOWED_OTP_EMAIL_DOMAINS = new Set<string>([
  // Google
  'gmail.com',
  'googlemail.com',
  // Yahoo
  'yahoo.com',
  'yahoo.co.in',
  'yahoo.in',
  'ymail.com',
  'rocketmail.com',
  // Microsoft
  'outlook.com',
  'outlook.in',
  'hotmail.com',
  'hotmail.co.in',
  'hotmail.in',
  'live.com',
  'live.in',
  'msn.com',
  // Apple
  'icloud.com',
  'me.com',
  'mac.com',
  // Popular Indian & trusted personal providers
  'rediffmail.com',
  'rediff.com',
  'zoho.com',
  'zohomail.in',
  'proton.me',
  'protonmail.com',
]);

const COMMON_DOMAIN_TYPOS: Record<string, string> = {
  'gmail.co': 'gmail.com',
  'gmail.con': 'gmail.com',
  'gmail.cm': 'gmail.com',
  'gmail.om': 'gmail.com',
  'gmail.in': 'gmail.com',
  'gmail.co.in': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gmial.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmaill.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gmailc.om': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahoo.co': 'yahoo.com',
  'yahoo.con': 'yahoo.com',
  'yahoo.cm': 'yahoo.com',
  'yahho.com': 'yahoo.com',
  'yhoo.com': 'yahoo.com',
  'yahooo.com': 'yahoo.com',
  'outlok.com': 'outlook.com',
  'outlook.co': 'outlook.com',
  'outlook.con': 'outlook.com',
  'hotmal.com': 'hotmail.com',
  'hotmial.com': 'hotmail.com',
  'hotmail.co': 'hotmail.com',
  'hotmail.con': 'hotmail.com',
  'icloud.co': 'icloud.com',
  'icloud.con': 'icloud.com',
  'redifmail.com': 'rediffmail.com',
  'rediffmal.com': 'rediffmail.com',
  'rediffmail.co': 'rediffmail.com',
};

const BASIC_EMAIL_REGEX = /^[a-z0-9](?:[a-z0-9._%+-]{0,62}[a-z0-9])?@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/i;

export const ALLOWED_PROVIDERS_SUMMARY =
  'Gmail, Yahoo, Outlook, Hotmail, iCloud, or Rediffmail';

export interface EmailValidationResult {
  valid: boolean;
  email: string;
  domain: string;
  error?: string;
}

export function validateTrustedOtpEmail(rawEmail: unknown): EmailValidationResult {
  const email = String(rawEmail ?? '').trim().toLowerCase();
  if (!email || email.length > 254 || email.includes('..') || !BASIC_EMAIL_REGEX.test(email)) {
    return {
      valid: false,
      email,
      domain: '',
      error: 'Please enter a valid email address.',
    };
  }

  const atIdx = email.lastIndexOf('@');
  const localPart = email.slice(0, atIdx);
  const domain = email.slice(atIdx + 1);

  if (COMMON_DOMAIN_TYPOS[domain]) {
    return {
      valid: false,
      email,
      domain,
      error: `Did you mean "${localPart}@${COMMON_DOMAIN_TYPOS[domain]}"? Please correct the email domain and try again.`,
    };
  }

  if (!ALLOWED_OTP_EMAIL_DOMAINS.has(domain)) {
    return {
      valid: false,
      email,
      domain,
      error: `OTP verification is only available for genuine email providers (${ALLOWED_PROVIDERS_SUMMARY}). Disposable or custom dummy email domains are not accepted.`,
    };
  }

  return { valid: true, email, domain };
}

export function checkEmailFormatAndTypos(rawEmail: unknown): EmailValidationResult {
  const email = String(rawEmail ?? '').trim().toLowerCase();
  if (!email || email.length > 254 || email.includes('..') || !BASIC_EMAIL_REGEX.test(email)) {
    return {
      valid: false,
      email,
      domain: '',
      error: 'Please enter a valid email address.',
    };
  }

  const atIdx = email.lastIndexOf('@');
  const localPart = email.slice(0, atIdx);
  const domain = email.slice(atIdx + 1);

  if (COMMON_DOMAIN_TYPOS[domain]) {
    return {
      valid: false,
      email,
      domain,
      error: `Did you mean "${localPart}@${COMMON_DOMAIN_TYPOS[domain]}"? Please check the spelling.`,
    };
  }

  return { valid: true, email, domain };
}
