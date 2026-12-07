export interface EmailValidationResult {
  valid: boolean;
  reason: string;
  suggestion?: string;
}

const DOMAIN_TYPO_MAP: Record<string, string> = {
  'gmial.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmail.con': 'gmail.com',
  'gmail.co': 'gmail.com',
  'yahooo.com': 'yahoo.com',
  'yaho.com': 'yahoo.com',
  'yahoo.con': 'yahoo.com',
  'outlok.com': 'outlook.com',
  'outllok.com': 'outlook.com',
  'hotmial.com': 'hotmail.com',
  'hotmail.con': 'hotmail.com',
  'icloud.con': 'icloud.com',
};

const DISPOSABLE_DOMAINS = new Set([
  'mailinator.com',
  'tempmail.com',
  'temp-mail.org',
  '10minutemail.com',
  'guerrillamail.com',
  'yopmail.com',
  'throwawaymail.com',
  'sharklasers.com',
  'trashmail.com',
  'getnada.com',
  'dispostable.com',
  'maildrop.cc',
]);

const EMAIL_SYNTAX_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export function validateEmailClient(rawEmail: string): EmailValidationResult {
  const trimmed = rawEmail.trim();
  if (!trimmed) {
    return { valid: false, reason: 'Please enter an email address.' };
  }
  if (!EMAIL_SYNTAX_REGEX.test(trimmed)) {
    return { valid: false, reason: 'Invalid email syntax.' };
  }

  const [localPart, rawDomain] = trimmed.split('@');
  const domain = (rawDomain || '').toLowerCase();

  if (DOMAIN_TYPO_MAP[domain]) {
    const fixed = `${localPart}@${DOMAIN_TYPO_MAP[domain]}`;
    return {
      valid: false,
      reason: `Possible domain typo (${domain}). Did you mean ${fixed}?`,
      suggestion: fixed,
    };
  }

  if (DISPOSABLE_DOMAINS.has(domain)) {
    return {
      valid: false,
      reason: 'Disposable or temporary email domains are not accepted.',
    };
  }

  return {
    valid: true,
    reason: 'Valid email syntax (mail server verified on submit).',
  };
}
