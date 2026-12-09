import { RealGroqClient } from '../server/groqClient.ts';
import { handleHealth, type HandlerDeps } from '../server/handlers.ts';
import { UpstashRateLimitStore } from '../server/store.ts';

function getCorsHeaders(origin: string | undefined): Record<string, string> {
  const allowed = (process.env.ALLOWED_ORIGINS ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  const allowOrigin = origin && allowed.includes(origin) ? origin : allowed[0] ?? '';
  return {
    ...(allowOrigin ? { 'Access-Control-Allow-Origin': allowOrigin } : {}),
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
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
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  const deps: HandlerDeps = {
    store: new UpstashRateLimitStore(process.env.UPSTASH_REDIS_REST_URL, process.env.UPSTASH_REDIS_REST_TOKEN),
    groqClient: new RealGroqClient(process.env.GROQ_API_KEY ?? ''),
    env: process.env,
  };
  const out = await handleHealth(deps);
  return res.status(out.status).json(out.body);
}
