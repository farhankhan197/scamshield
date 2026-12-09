const DEVANAGARI_ZERO = 0x0966;
const TAMIL_ZERO = 0x0be6;

/**
 * Normalizes Devanagari (०-९) and Tamil (௦-௯) digits to ASCII 0-9.
 */
export function normalizeIndicDigits(input: string): string {
  let out = '';
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    if (code >= DEVANAGARI_ZERO && code <= DEVANAGARI_ZERO + 9) {
      out += String(code - DEVANAGARI_ZERO);
    } else if (code >= TAMIL_ZERO && code <= TAMIL_ZERO + 9) {
      out += String(code - TAMIL_ZERO);
    } else {
      out += input[i];
    }
  }
  return out;
}
