export interface FakeIdentityCard {
  name: string;
  aadhaar: string;
  accountNumber: string;
  otp: string;
  upiId: string;
  phone: string;
}

export function createFakeIdentityCard(): FakeIdentityCard {
  return {
    name: 'Aarav Practice',
    aadhaar: '9999 0000 1234',
    accountNumber: '000011223344',
    otp: '482910',
    upiId: 'practice.user@demo.example',
    phone: '+91 90000 00001',
  };
}

export interface MaskResult {
  maskedText: string;
  didMask: boolean;
  maskedKinds: string[];
}

function normalizeDigits(s: string): string {
  return s.replace(/\D/g, '');
}

/**
 * Client-side PII masking before sending to the live proxy.
 * Preserves exact fake identity card values so the scammer persona can react to them.
 */
export function maskSensitiveInput(text: string, fakeCard: FakeIdentityCard): MaskResult {
  let out = text;
  const kinds = new Set<string>();

  const fakeAadhaarDigits = normalizeDigits(fakeCard.aadhaar);
  const fakeAcctDigits = normalizeDigits(fakeCard.accountNumber);
  const fakePhoneDigits = normalizeDigits(fakeCard.phone);
  const fakeOtpDigits = normalizeDigits(fakeCard.otp);

  // 1. Card numbers (13-19 digits, optional spaces/hyphens)
  out = out.replace(/\b(?:\d[ -]?){13,19}\b/g, (match) => {
    const digits = normalizeDigits(match);
    if (digits.length >= 13 && digits.length <= 19) {
      if (digits === fakeAcctDigits) return match;
      kinds.add('card');
      return '[REDACTED_CARD]';
    }
    return match;
  });

  // 2. Aadhaar-like 12-digit numbers (spaced or unspaced)
  out = out.replace(/\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/g, (match) => {
    const digits = normalizeDigits(match);
    if (digits === fakeAadhaarDigits || digits === fakeAcctDigits) {
      return match;
    }
    kinds.add('aadhaar');
    return '[REDACTED_ID]';
  });

  // 3. Indian phone numbers (+91 / 0 / 10-digit starting 6-9)
  out = out.replace(/(?:\+91[\s-]?)?\b[6-9]\d{4}[\s-]?\d{5}\b/g, (match) => {
    const digits = normalizeDigits(match);
    if (digits === fakePhoneDigits || `91${digits}` === fakePhoneDigits) {
      return match;
    }
    kinds.add('phone');
    return '[REDACTED_PHONE]';
  });

  // 4. Email / UPI handles
  out = out.replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\b/g, (match) => {
    if (match.toLowerCase() === fakeCard.upiId.toLowerCase()) {
      return match;
    }
    if (match.includes('.')) {
      kinds.add('email');
      return '[REDACTED_EMAIL]';
    }
    kinds.add('upi');
    return '[REDACTED_UPI]';
  });

  // Ensure fake OTP is never counted as masked
  void fakeOtpDigits;

  return {
    maskedText: out,
    didMask: kinds.size > 0,
    maskedKinds: Array.from(kinds),
  };
}
