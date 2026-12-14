import { RealGroqClient } from '../server/groqClient.ts';
import { handleHealth, type HandlerDeps } from '../server/handlers.ts';
import { UpstashRateLimitStore } from '../server/store.ts';
import { getVercelAllowedOrigins, getVercelCorsHeaders } from '../server/vercelCors.ts';

export default async function handler(req: any, res: any) {
  const origin = req.headers?.origin as string | undefined;
  const allowedOrigins = getVercelAllowedOrigins();
  const cors = getVercelCorsHeaders(origin, allowedOrigins, 'GET');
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
    env: { ...process.env, ALLOWED_ORIGINS: allowedOrigins },
  };
  const out = await handleHealth(deps);
  return res.status(out.status).json(out.body);
}
