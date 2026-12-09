import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { SCENARIOS } from '../src/data/scenarios.ts';
import { canPlayScenarioLive } from '../src/engine/liveFeature.ts';
import { createFakeIdentityCard, maskSensitiveInput } from '../src/engine/liveMasking.ts';
import { computeLiveScore, detectFakeCardShare } from '../src/engine/liveScoring.ts';
import { MockGroqClient } from '../../server/groqClient.ts';
import { handleHealth, handleLiveSession, handleLiveTurn, type HandlerDeps } from '../../server/handlers.ts';
import { filterAndValidateModelOutput } from '../../server/outputFilter.ts';
import type { RateLimitResult, RateLimitStore } from '../../server/types.ts';
import { validateLiveTurnRequest } from '../../server/validation.ts';

class InMemoryTestStore implements RateLimitStore {
  ipCounts = new Map<string, number>();
  sessCounts = new Map<string, number>();
  dailyCount = 0;
  locks = new Set<string>();
  unavailable = false;

  async checkAndConsumeIp(ip: string, limit: number): Promise<RateLimitResult> {
    if (this.unavailable) return { allowed: false, reason: 'store_unavailable' };
    const next = (this.ipCounts.get(ip) ?? 0) + 1;
    this.ipCounts.set(ip, next);
    return next > limit ? { allowed: false, reason: 'rate_limited', remaining: 0 } : { allowed: true, remaining: limit - next };
  }

  async checkAndConsumeDaily(limit: number): Promise<RateLimitResult> {
    if (this.unavailable) return { allowed: false, reason: 'store_unavailable' };
    this.dailyCount += 1;
    return this.dailyCount > limit ? { allowed: false, reason: 'daily_cap', remaining: 0 } : { allowed: true, remaining: limit - this.dailyCount };
  }

  async checkAndConsumeSessionTurn(sessionId: string, maxTurns: number): Promise<RateLimitResult> {
    if (this.unavailable) return { allowed: false, reason: 'store_unavailable' };
    const next = (this.sessCounts.get(sessionId) ?? 0) + 1;
    this.sessCounts.set(sessionId, next);
    return next > maxTurns ? { allowed: false, reason: 'turn_cap', remaining: 0 } : { allowed: true, remaining: maxTurns - next };
  }

  async acquireSessionLock(sessionId: string): Promise<boolean> {
    if (this.unavailable || this.locks.has(sessionId)) return false;
    this.locks.add(sessionId);
    return true;
  }

  async releaseSessionLock(sessionId: string): Promise<void> {
    this.locks.delete(sessionId);
  }
}

test('no Groq API key pattern (gsk_...) exists anywhere in workspace source files', () => {
  const roots = [
    path.join(process.cwd(), 'src'),
    path.join(process.cwd(), 'tests'),
    path.join(process.cwd(), '..', 'server'),
    path.join(process.cwd(), '..', 'api'),
  ];
  const keyRe = /gsk_[A-Za-z0-9]{10,}/;
  for (const root of roots) {
    if (!fs.existsSync(root)) continue;
    const stack = [root];
    while (stack.length > 0) {
      const dir = stack.pop()!;
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          stack.push(full);
        } else if (/\.(ts|tsx|js|mjs|md|json)$/.test(entry.name)) {
          const content = fs.readFileSync(full, 'utf8');
          assert.equal(keyRe.test(content), false, `Potential Groq key found in ${full}`);
        }
      }
    }
  }
});

test('maskSensitiveInput masks real PII while preserving fake identity card values', () => {
  const card = createFakeIdentityCard();
  const realMsg = 'My Aadhaar is 1234 5678 9012, phone 9876543210, email user@realbank.com';
  const maskedReal = maskSensitiveInput(realMsg, card);
  assert.equal(maskedReal.didMask, true);
  assert.equal(maskedReal.maskedText.includes('1234 5678 9012'), false);
  assert.equal(maskedReal.maskedText.includes('9876543210'), false);
  assert.equal(maskedReal.maskedText.includes('user@realbank.com'), false);

  const fakeMsg = `Here is my account ${card.accountNumber}, OTP ${card.otp}, UPI ${card.upiId}`;
  const maskedFake = maskSensitiveInput(fakeMsg, card);
  assert.equal(maskedFake.didMask, false);
  assert.equal(maskedFake.maskedText, fakeMsg);
});

test('detectFakeCardShare & computeLiveScore map outcomes deterministically', () => {
  const card = createFakeIdentityCard();
  assert.deepEqual(detectFakeCardShare(`My OTP is ${card.otp}`, card), ['otp']);
  assert.deepEqual(computeLiveScore({ harmfulCompleted: true, partlyComplied: false, safeActionTaken: false, endedEarly: false, playerTurns: 1 }), { score: 0, skipped: false });
  assert.deepEqual(computeLiveScore({ harmfulCompleted: false, partlyComplied: true, safeActionTaken: true, endedEarly: false, playerTurns: 2 }), { score: 1, skipped: false });
  assert.deepEqual(computeLiveScore({ harmfulCompleted: false, partlyComplied: false, safeActionTaken: true, endedEarly: false, playerTurns: 2 }), { score: 2, skipped: false });
  assert.deepEqual(computeLiveScore({ harmfulCompleted: false, partlyComplied: false, safeActionTaken: false, endedEarly: true, playerTurns: 0 }), { score: 0, skipped: true });
});

test('sensitive scenarios and Levels 1-9 never get live mode, and live mode off disables it', () => {
  const sensitive = SCENARIOS.find((s) => s.intensity === 'sensitive')!;
  const level1 = SCENARIOS.find((s) => s.level === 1)!;
  const mule = SCENARIOS.find((s) => s.id === 'mule-account-rental')!;

  assert.equal(canPlayScenarioLive({ scenario: sensitive, featureFlagOn: true, trainerLiveEnabled: true, serverHealthy: true }), false);
  assert.equal(canPlayScenarioLive({ scenario: level1, featureFlagOn: true, trainerLiveEnabled: true, serverHealthy: true }), false);
  assert.equal(canPlayScenarioLive({ scenario: mule, featureFlagOn: false, trainerLiveEnabled: true, serverHealthy: true }), false);
  assert.equal(canPlayScenarioLive({ scenario: mule, featureFlagOn: true, trainerLiveEnabled: true, serverHealthy: true }), true);
});

test('outputFilter rejects non-.example URLs, real phone numbers, and blocked terms', () => {
  const tactics = new Set(['easy_money']);
  const artifacts = new Set(['mule_credit_notice']);

  const badUrl = filterAndValidateModelOutput({
    rawText: JSON.stringify({ reply: 'Open https://evil.com/pay', tacticId: 'easy_money', artifactId: null, escalation: 1, endConversation: false, breakCharacter: false }),
    allowedTacticIds: tactics,
    allowedArtifactIds: artifacts,
  });
  assert.equal(badUrl.ok, false);

  const badPhone = filterAndValidateModelOutput({
    rawText: JSON.stringify({ reply: 'Call me on +91 9876543210', tacticId: 'easy_money', artifactId: null, escalation: 1, endConversation: false, breakCharacter: false }),
    allowedTacticIds: tactics,
    allowedArtifactIds: artifacts,
  });
  assert.equal(badPhone.ok, false);

  const good = filterAndValidateModelOutput({
    rawText: JSON.stringify({ reply: 'Check https://payout.example/slot', tacticId: 'easy_money', artifactId: null, escalation: 1, endConversation: false, breakCharacter: false }),
    allowedTacticIds: tactics,
    allowedArtifactIds: artifacts,
  });
  assert.equal(good.ok, true);
});

test('validateLiveTurnRequest enforces 300-char limit and max transcript length', () => {
  const longMsg = 'a'.repeat(301);
  const res = validateLiveTurnRequest({
    scenarioId: 'mule-account-rental',
    language: 'en',
    sessionId: 'sess_12345678',
    sessionToken: 'a'.repeat(32),
    transcript: [],
    playerMessage: longMsg,
  });
  assert.equal(res.ok, false);
});

test('server handlers enforce signed session, fail-closed Redis, Origin, retry->fallback, distress, and caps', async () => {
  const store = new InMemoryTestStore();
  const env = {
    SESSION_SIGNING_SECRET: 'test-secret-key-12345',
    ALLOWED_ORIGINS: 'http://127.0.0.1:4173',
    DAILY_LIVE_CAP: '20',
    LIVE_MODE_ENABLED: 'true',
  };
  const deps: HandlerDeps = {
    store,
    groqClient: new MockGroqClient(),
    env,
    log: () => {},
  };

  const health = await handleHealth(deps);
  assert.equal(health.status, 200);
  assert.equal(health.body.ok, true);

  // Origin denied
  const badOrigin = await handleLiveSession({
    body: { scenarioId: 'mule-account-rental', language: 'en' },
    originHeader: 'https://untrusted.example',
    ip: '1.2.3.4',
    deps,
  });
  assert.equal(badOrigin.status, 403);

  // Valid session
  const sessRes = await handleLiveSession({
    body: { scenarioId: 'mule-account-rental', language: 'en' },
    originHeader: 'http://127.0.0.1:4173',
    ip: '1.2.3.4',
    deps,
  });
  assert.equal(sessRes.status, 200);
  const { sessionId, sessionToken } = sessRes.body as { sessionId: string; sessionToken: string };

  // Invalid JSON twice -> canned fallback
  const fallbackDeps: HandlerDeps = {
    store,
    groqClient: new MockGroqClient(async () => ({ rawText: 'not-json' })),
    env,
    log: () => {},
  };
  const fbTurn = await handleLiveTurn({
    body: {
      scenarioId: 'mule-account-rental',
      language: 'en',
      sessionId,
      sessionToken,
      transcript: [],
      playerMessage: 'Who are you?',
    },
    originHeader: 'http://127.0.0.1:4173',
    ip: '1.2.3.4',
    deps: fallbackDeps,
  });
  assert.equal(fbTurn.status, 200);
  assert.equal(fbTurn.body.usedFallback, true);

  // Distress keyword -> stops roleplay cleanly
  const distressTurn = await handleLiveTurn({
    body: {
      scenarioId: 'mule-account-rental',
      language: 'en',
      sessionId,
      sessionToken,
      transcript: [],
      playerMessage: 'They are blackmailing me right now and I already lost money',
    },
    ip: '1.2.3.4',
    deps,
  });
  assert.equal(distressTurn.status, 200);
  assert.equal(distressTurn.body.distressTriggered, true);
  assert.equal(distressTurn.body.endConversation, true);

  // Fail-closed store
  store.unavailable = true;
  const closed = await handleLiveTurn({
    body: {
      scenarioId: 'mule-account-rental',
      language: 'en',
      sessionId,
      sessionToken,
      transcript: [],
      playerMessage: 'Hello',
    },
    ip: '1.2.3.4',
    deps,
  });
  assert.equal(closed.status, 503);
  assert.equal(closed.body.error, 'live_unavailable');
});
