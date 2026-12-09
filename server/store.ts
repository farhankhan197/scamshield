import type { RateLimitResult, RateLimitStore } from './types.ts';

/**
 * Shared Upstash Redis REST store for serverless rate limits, session turn caps,
 * in-flight locks, and global daily caps. Fails closed if unconfigured or unreachable.
 */
export class UpstashRateLimitStore implements RateLimitStore {
  private readonly url: string;
  private readonly token: string;

  constructor(url: string | undefined, token: string | undefined) {
    this.url = (url ?? '').replace(/\/+$/, '');
    this.token = token ?? '';
  }

  private isConfigured(): boolean {
    return Boolean(this.url && this.token);
  }

  private async cmd(args: (string | number)[]): Promise<unknown> {
    if (!this.isConfigured()) {
      throw new Error('store_unavailable');
    }
    const res = await fetch(this.url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(args),
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) {
      throw new Error(`upstash_http_${res.status}`);
    }
    const data = (await res.json()) as { result?: unknown; error?: string };
    if (data.error) {
      throw new Error(data.error);
    }
    return data.result;
  }

  private async incrWithTtl(key: string, limit: number, ttlSec: number, capReason: RateLimitResult['reason']): Promise<RateLimitResult> {
    try {
      const count = Number(await this.cmd(['INCR', key]));
      if (!Number.isFinite(count)) {
        return { allowed: false, reason: 'store_unavailable' };
      }
      if (count === 1) {
        await this.cmd(['EXPIRE', key, ttlSec]);
      }
      if (count > limit) {
        return { allowed: false, reason: capReason, remaining: 0 };
      }
      return { allowed: true, remaining: Math.max(0, limit - count) };
    } catch {
      return { allowed: false, reason: 'store_unavailable' };
    }
  }

  async checkAndConsumeIp(ip: string, limit: number, windowSec: number): Promise<RateLimitResult> {
    const bucket = Math.floor(Date.now() / (windowSec * 1000));
    const safeIp = ip.replace(/[^a-zA-Z0-9.:_-]/g, '_');
    return this.incrWithTtl(`rl:ip:${safeIp}:${bucket}`, limit, windowSec, 'rate_limited');
  }

  async checkAndConsumeDaily(limit: number): Promise<RateLimitResult> {
    const day = new Date().toISOString().slice(0, 10);
    return this.incrWithTtl(`rl:day:${day}`, limit, 86400, 'daily_cap');
  }

  async checkAndConsumeSessionTurn(sessionId: string, maxTurns: number, ttlSec: number): Promise<RateLimitResult> {
    const safeSid = sessionId.replace(/[^a-zA-Z0-9_-]/g, '_');
    return this.incrWithTtl(`rl:sess:${safeSid}`, maxTurns, ttlSec, 'turn_cap');
  }

  async acquireSessionLock(sessionId: string, ttlSec: number): Promise<boolean> {
    try {
      const safeSid = sessionId.replace(/[^a-zA-Z0-9_-]/g, '_');
      const res = await this.cmd(['SET', `rl:lock:${safeSid}`, '1', 'NX', 'EX', ttlSec]);
      return res === 'OK';
    } catch {
      return false;
    }
  }

  async releaseSessionLock(sessionId: string): Promise<void> {
    try {
      const safeSid = sessionId.replace(/[^a-zA-Z0-9_-]/g, '_');
      await this.cmd(['DEL', `rl:lock:${safeSid}`]);
    } catch {
      // Best-effort release; TTL expires automatically
    }
  }
}
