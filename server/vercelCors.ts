import { isOriginAllowed } from './sessionToken.ts';

const PRODUCTION_ORIGIN = 'https://scamshield.farhankhan.site';

export function getVercelAllowedOrigins(): string {
  return process.env.ALLOWED_ORIGINS?.trim() || PRODUCTION_ORIGIN;
}

export function getVercelCorsHeaders(
  origin: string | undefined,
  allowedOrigins: string,
  method: 'GET' | 'POST',
): Record<string, string> {
  return {
    ...(origin && isOriginAllowed(origin, allowedOrigins) ? { 'Access-Control-Allow-Origin': origin } : {}),
    'Access-Control-Allow-Methods': `${method}, OPTIONS`,
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    Vary: 'Origin',
  };
}
