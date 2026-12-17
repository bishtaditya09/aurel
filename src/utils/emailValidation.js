const LOCAL_PART_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/;
const DOMAIN_LABEL_REGEX = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;
const TLD_REGEX = /^(?:[a-zA-Z]{2,}|xn--[a-zA-Z0-9-]{2,})$/;

const COMMON_DOMAIN_TYPOS = {
  'gmail.cpm': 'gmail.com',
  'gmail.con': 'gmail.com',
  'gmail.co': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gmial.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmail.om': 'gmail.com',
  'gmail.cm': 'gmail.com',
  'yahoo.con': 'yahoo.com',
  'yahoo.cpm': 'yahoo.com',
  'yaho.com': 'yahoo.com',
  'yhoo.com': 'yahoo.com',
  'outlook.con': 'outlook.com',
  'outlook.cpm': 'outlook.com',
  'outlok.com': 'outlook.com',
  'hotmail.cpm': 'hotmail.com',
  'hotmail.con': 'hotmail.com',
  'hotmal.com': 'hotmail.com',
  'hotmial.com': 'hotmail.com',
  'icloud.con': 'icloud.com',
  'icloud.cpm': 'icloud.com',
};

/**
 * Validates email structure (whitespace, local part, consecutive dots, domain labels, and TLD)
 * and detects common webmail domain typos without restricting custom or international domains.
 */
export function validateEmailAddress(rawEmail) {
  const email = typeof rawEmail === 'string' ? rawEmail.trim() : '';

  if (!email) {
    return { valid: false, email, error: 'Please enter a valid email address.', suggestion: null };
  }

  if (email.length > 254 || /\s/.test(email)) {
    return { valid: false, email, error: 'Please enter a valid email address.', suggestion: null };
  }

  const atIndex = email.indexOf('@');
  if (atIndex <= 0 || atIndex !== email.lastIndexOf('@')) {
    return { valid: false, email, error: 'Please enter a valid email address.', suggestion: null };
  }

  const localPart = email.slice(0, atIndex);
  const domainPart = email.slice(atIndex + 1);

  if (
    localPart.length > 64 ||
    localPart.startsWith('.') ||
    localPart.endsWith('.') ||
    localPart.includes('..') ||
    !LOCAL_PART_REGEX.test(localPart)
  ) {
    return { valid: false, email, error: 'Please enter a valid email address.', suggestion: null };
  }

  if (
    domainPart.length > 253 ||
    domainPart.startsWith('.') ||
    domainPart.endsWith('.') ||
    domainPart.includes('..')
  ) {
    return { valid: false, email, error: 'Please enter a valid email address.', suggestion: null };
  }

  const labels = domainPart.split('.');
  if (labels.length < 2) {
    return { valid: false, email, error: 'Please include a valid domain extension.', suggestion: null };
  }

  const allLabelsValid = labels.every((label) => DOMAIN_LABEL_REGEX.test(label));
  const tld = labels[labels.length - 1];
  if (!allLabelsValid || !TLD_REGEX.test(tld)) {
    return { valid: false, email, error: 'Please enter a valid email domain.', suggestion: null };
  }

  const lowerDomain = domainPart.toLowerCase();
  const correctedDomain = COMMON_DOMAIN_TYPOS[lowerDomain];
  const suggestion = correctedDomain ? `${localPart}@${correctedDomain}` : null;

  return {
    valid: true,
    email,
    error: '',
    suggestion,
  };
}
