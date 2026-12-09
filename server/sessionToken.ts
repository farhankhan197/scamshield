import crypto from 'node:crypto';
import type { LiveLang } from './types.ts';

export interface SessionTokenPayload {
  sid: string;
  scenarioId: string;
  language: LiveLang;
  exp: number;
}

function toBase64Url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function fromBase64Url(input: string): Buffer {
  const pad = input.length % 4 === 0 ? '' : '='.repeat(4 - (input.length % 4));
  const b64 = input.replace(/-/g, '+').replace(/_/g, '/') + pad;
  return Buffer.from(b64, 'base64');
}

export function signSessionToken(payload: SessionTokenPayload, secret: string): string {
  const body = toBase64Url(JSON.stringify(payload));
  const sig = toBase64Url(crypto.createHmac('sha256', secret).update(body).digest());
  return `${body}.${sig}`;
}

export function verifySessionToken(
  token: string,
  secret: string,
  nowMs: number = Date.now()
): { valid: true; payload: SessionTokenPayload } | { valid: false; reason: string } {
  if (!secret || typeof token !== 'string' || !token.includes('.')) {
    return { valid: false, reason: 'invalid_token' };
  }
  const parts = token.split('.');
  if (parts.length !== 2) {
    return { valid: false, reason: 'invalid_token' };
  }
  const [body, sig] = parts;
  const expectedSig = toBase64Url(crypto.createHmac('sha256', secret).update(body).digest());
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return { valid: false, reason: 'bad_signature' };
  }
  try {
    const parsed = JSON.parse(fromBase64Url(body).toString('utf8')) as SessionTokenPayload;
    if (!parsed.sid || !parsed.scenarioId || !parsed.exp || parsed.exp < nowMs) {
      return { valid: false, reason: 'expired_token' };
    }
    return { valid: true, payload: parsed };
  } catch {
    return { valid: false, reason: 'malformed_payload' };
  }
}

export function isOriginAllowed(originHeader: string | undefined, allowedOriginsEnv: string | undefined): boolean {
  // Native mobile apps do not send an Origin header.
  if (!originHeader) return true;
  if (!allowedOriginsEnv) return false;
  const allowed = allowedOriginsEnv
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  return allowed.includes(originHeader.trim());
}
