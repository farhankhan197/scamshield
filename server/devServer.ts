import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { RealGroqClient } from './groqClient.ts';
import { handleHealth, handleLiveSession, handleLiveTurn, type HandlerDeps } from './handlers.ts';
import { UpstashRateLimitStore } from './store.ts';
import type { RateLimitResult, RateLimitStore } from './types.ts';

/**
 * Dev-only in-memory store. Must NEVER be used in Vercel or production.
 */
export class DevInMemoryStore implements RateLimitStore {
  private ipCounts = new Map<string, number>();
  private sessCounts = new Map<string, number>();
  private dailyCount = 0;
  private locks = new Set<string>();

  constructor(env: Record<string, string | undefined> = process.env) {
    if (env.VERCEL || env.NODE_ENV === 'production') {
      throw new Error('DevInMemoryStore refuses to start when VERCEL or NODE_ENV=production is set');
    }
  }

  async checkAndConsumeIp(ip: string, limit: number): Promise<RateLimitResult> {
    const next = (this.ipCounts.get(ip) ?? 0) + 1;
    this.ipCounts.set(ip, next);
    return next > limit ? { allowed: false, reason: 'rate_limited', remaining: 0 } : { allowed: true, remaining: limit - next };
  }

  async checkAndConsumeDaily(limit: number): Promise<RateLimitResult> {
    this.dailyCount += 1;
    return this.dailyCount > limit ? { allowed: false, reason: 'daily_cap', remaining: 0 } : { allowed: true, remaining: limit - this.dailyCount };
  }

  async checkAndConsumeSessionTurn(sessionId: string, maxTurns: number): Promise<RateLimitResult> {
    const next = (this.sessCounts.get(sessionId) ?? 0) + 1;
    this.sessCounts.set(sessionId, next);
    return next > maxTurns ? { allowed: false, reason: 'turn_cap', remaining: 0 } : { allowed: true, remaining: maxTurns - next };
  }

  async acquireSessionLock(sessionId: string): Promise<boolean> {
    if (this.locks.has(sessionId)) return false;
    this.locks.add(sessionId);
    return true;
  }

  async releaseSessionLock(sessionId: string): Promise<void> {
    this.locks.delete(sessionId);
  }
}

export function loadEnvLocal(envPath: string): Record<string, string> {
  const loaded: Record<string, string> = {};
  if (!fs.existsSync(envPath)) return loaded;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    loaded[key] = val;
  }
  return loaded;
}

export function resolveGroqKeyFromEnv(env: Record<string, string | undefined>): string {
  return env.GROQ_API_KEY || env.GROQ_QPI_KEY || '';
}

export function createDevDeps(env: Record<string, string | undefined>): HandlerDeps {
  const useMemoryStore = env.LIVE_DEV_MEMORY_STORE === '1';
  const store: RateLimitStore = useMemoryStore
    ? new DevInMemoryStore(env)
    : new UpstashRateLimitStore(env.UPSTASH_REDIS_REST_URL, env.UPSTASH_REDIS_REST_TOKEN);

  return {
    store,
    groqClient: new RealGroqClient(resolveGroqKeyFromEnv(env)),
    env: {
      ...env,
      SESSION_SIGNING_SECRET: env.SESSION_SIGNING_SECRET || 'dev-local-signing-secret-only',
      ALLOWED_ORIGINS: env.ALLOWED_ORIGINS || 'http://127.0.0.1:4173,http://localhost:8081,http://localhost:4173',
    },
  };
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isDirectRun) {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const envLocalPath = path.resolve(__dirname, '../scam-shield-expo/.env.local');
  const fileEnv = loadEnvLocal(envLocalPath);
  const mergedEnv: Record<string, string | undefined> = { ...fileEnv, ...process.env };
  const deps = createDevDeps(mergedEnv);
  const port = Number(mergedEnv.LIVE_DEV_PORT ?? '4174') || 4174;

  const server = http.createServer(async (req, res) => {
    const origin = req.headers.origin;
    res.setHeader('Access-Control-Allow-Origin', origin || '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    const url = (req.url || '/').split('?')[0];
    const ip = req.socket.remoteAddress || '127.0.0.1';

    let body: unknown = {};
    if (req.method === 'POST') {
      const chunks: Buffer[] = [];
      for await (const chunk of req) chunks.push(Buffer.from(chunk));
      try {
        body = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
      } catch {
        body = {};
      }
    }

    let out;
    if (url === '/api/health' && req.method === 'GET') {
      out = await handleHealth(deps);
    } else if (url === '/api/live-session' && req.method === 'POST') {
      out = await handleLiveSession({ body, originHeader: origin, ip, deps });
    } else if (url === '/api/live-turn' && req.method === 'POST') {
      out = await handleLiveTurn({ body, originHeader: origin, ip, deps });
    } else {
      out = { status: 404, body: { error: 'not_found' } };
    }

    res.writeHead(out.status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(out.body));
  });

  server.listen(port, '127.0.0.1', () => {
    console.log(`Live dev server listening on http://127.0.0.1:${port}`);
  });
}
