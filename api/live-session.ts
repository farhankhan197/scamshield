import { RealGroqClient } from '../server/groqClient.ts';
import { handleLiveSession, type HandlerDeps } from '../server/handlers.ts';
import { UpstashRateLimitStore } from '../server/store.ts';

function getCorsHeaders(origin: string | undefined): Record<string, string> {
  const allowed = (process.env.ALLOWED_ORIGINS ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const allowOrigin = origin && allowed.includes(origin) ? origin : allowed[0] ?? '';
  return {
    ...(allowOrigin ? { 'Access-Control-Allow-Origin': allowOrigin } : {}),
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };
}

export default async function handler(req: any, res: any) {
  const origin = req.headers?.origin as string | undefined;
  const cors = getCorsHeaders(origin);
  Object.entries(cors).forEach(([k, v]) => res.setHeader(k, v));

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  const ip =
    (req.headers?.['x-forwarded-for'] as string | undefined)?.split(',')[0]?.trim() ||
    req.socket?.remoteAddress ||
    'unknown';

  const deps: HandlerDeps = {
    store: new UpstashRateLimitStore(process.env.UPSTASH_REDIS_REST_URL, process.env.UPSTASH_REDIS_REST_TOKEN),
    groqClient: new RealGroqClient(process.env.GROQ_API_KEY ?? ''),
    env: process.env,
  };
  const out = await handleLiveSession({ body: req.body, originHeader: origin, ip, deps });
  return res.status(out.status).json(out.body);
}
