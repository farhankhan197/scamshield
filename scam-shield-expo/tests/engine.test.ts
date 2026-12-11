import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

import { SCENARIOS } from '../src/data/scenarios.ts';
import { getTrackScenarios, TRACKS } from '../src/data/tracks.ts';
import {
  renderScnText,
  validateScenarios,
  type LocalizedText,
} from '../src/data/scenarios.schema.ts';
import { detectDeviceType } from '../src/engine/deviceDetect.ts';
import {
  applyScenarioOutcome,
  buildLevelQueue,
  buildTrackQueue,
  computeEffectiveMaxScore,
  computeLevelCount,
  computeLevelScore,
  computeMaxScore,
  computeTotalScore,
  computeTrackScore,
  getBadgeKey,
  getMissedFlagsRanked,
  shuffleArray,
} from '../src/engine/scoring.ts';
import { STRINGS } from '../src/i18n/strings.ts';

test('validateScenarios passes for all 42 scenarios (27 basics L1-9 + 15 track scenarios)', () => {
  assert.equal(SCENARIOS.length, 42);
  assert.equal(validateScenarios(SCENARIOS), true);
  for (const lvl of [1, 2, 3, 4, 5, 6, 7, 8, 9] as const) {
    assert.equal(
      SCENARIOS.filter((s) => s.level === lvl).length,
      3,
      `Level ${lvl} should have 3 scenarios`
    );
  }
  assert.equal(TRACKS.length, 5);
  assert.ok(getTrackScenarios('chats', SCENARIOS).length >= 1, 'Track chats should have scenarios');
  assert.ok(getTrackScenarios('careers', SCENARIOS).length >= 1, 'Track careers should have scenarios');
  assert.ok(getTrackScenarios('campus', SCENARIOS).length >= 1, 'Track campus should have scenarios');
  assert.ok(getTrackScenarios('basics', SCENARIOS).length >= 27, 'Track basics should have all 27 L1-L9 scenarios');
  assert.equal(computeLevelCount(SCENARIOS), 9);
  assert.equal(computeMaxScore(SCENARIOS), SCENARIOS.length * 2);

  const ids = SCENARIOS.map((s) => s.id);
  const idSet = new Set(ids);
  assert.equal(new Set(ids).size, ids.length, 'Every scenario ID must be unique');
  for (const s of SCENARIOS) {
    assert.ok(Object.keys(s.steps).length >= 2, `${s.id} should have at least 2 steps`);
    assert.ok(Boolean(s.variant?.brand), `${s.id} should define a replay variant`);
  }

  for (const tr of TRACKS) {
    const resolved = getTrackScenarios(tr.id, SCENARIOS);
    assert.ok(resolved.every((s) => s && idSet.has(s.id)), `Resolved scenarios for ${tr.id} must all exist in SCENARIOS`);
    for (const configuredId of tr.scenarioIds ?? []) {
      assert.ok(
        idSet.has(configuredId),
        `Track ${tr.id} references missing ID: ${configuredId}`
      );
    }
  }

  // All track scenarios must have translationStatus marked as draft and zero em dashes.
  const pilotScns = SCENARIOS.filter((s) => Boolean(s.trackId));
  assert.equal(pilotScns.length, 15);
  for (const p of pilotScns) {
    assert.deepEqual(p.translationStatus, { hi: 'draft', ta: 'draft' }, `${p.id} must be marked draft`);
    assert.ok(!JSON.stringify(p).includes('—'), `${p.id} must not contain em dashes`);
  }
  const overseas = SCENARIOS.find((x) => x.id === 'overseas-job-offer');
  assert.ok(overseas, 'Missing overseas-job-offer');
  assert.equal(overseas.intensity, 'sensitive');
  assert.equal(overseas.timedSeconds, undefined);
  for (const newId of [
    'mule-account-rental',
    'fake-echallan-apk',
    'fake-customer-care-remote-access',
    'ai-caller-card-alert',
    'scripted-policy-refund',
    'scripted-scholarship-video',
    'scripted-relative-voice-note',
    'whatsapp-ghost-pairing',
    'overseas-job-offer',
  ]) {
    const s = SCENARIOS.find((x) => x.id === newId);
    assert.ok(s, `Missing ${newId}`);
    assert.ok(Array.isArray(s.safeSteps) && s.safeSteps.length >= 2, `${newId} needs safeSteps`);
    assert.ok(Array.isArray(s.reportTo) && s.reportTo.length >= 1, `${newId} needs reportTo`);
    assert.ok(Array.isArray(s.sources) && s.sources.length >= 1, `${newId} needs sources`);
    assert.ok(Array.isArray(s.verify), `${newId} needs verify[]`);
  }
});

test('STRINGS has complete key parity across en, hi, and ta', () => {
  const enKeys = Object.keys(STRINGS.en);
  const hiKeys = new Set(Object.keys(STRINGS.hi));
  const taKeys = new Set(Object.keys(STRINGS.ta));
  for (const k of enKeys) {
    assert.ok(hiKeys.has(k), `Missing hi key: ${k}`);
    assert.ok(taKeys.has(k), `Missing ta key: ${k}`);
  }
});

test('Every LocalizedText object in SCENARIOS includes en, hi, and ta', () => {
  function walk(node: unknown, path: string): void {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      node.forEach((item, idx) => walk(item, `${path}[${idx}]`));
      return;
    }
    const rec = node as Record<string, unknown>;
    if ('en' in rec && 'hi' in rec) {
      const lt = rec as Partial<LocalizedText>;
      assert.ok(typeof lt.ta === 'string' && lt.ta.length > 0, `Missing ta at ${path}`);
      return;
    }
    for (const [k, v] of Object.entries(rec)) {
      walk(v, `${path}.${k}`);
    }
  }
  walk(SCENARIOS, 'SCENARIOS');
});

test('renderScnText swaps base and variant tokens cleanly in all languages including Levels 4-9', () => {
  const scn = SCENARIOS[0];
  const promptBaseEn = renderScnText(scn.steps.s1_login.prompt, scn, false, 'en');
  const promptVarEn = renderScnText(scn.steps.s1_login.prompt, scn, true, 'en');
  assert.ok(promptBaseEn.includes('Amazen'));
  assert.ok(promptBaseEn.includes('₹5,000'));
  assert.ok(promptVarEn.includes('FlipCart'));
  assert.ok(promptVarEn.includes('₹7,500'));

  const promptVarTa = renderScnText(scn.steps.s1_login.prompt, scn, true, 'ta');
  assert.ok(promptVarTa.includes('FlipCart'));
  assert.ok(promptVarTa.includes('₹7,500'));

  const scn14 = SCENARIOS.find((s) => s.id === 'scn_14_zip_boss_scam');
  assert.ok(scn14);
  const prompt14VarHi = renderScnText(scn14.steps.s14_email.prompt, scn14, true, 'hi');
  assert.ok(prompt14VarHi.includes('RBI_Circular_VendorPay.zip'));
  assert.ok(prompt14VarHi.includes('₹2,10,000'));

  const scn27 = SCENARIOS.find((s) => s.id === 'scn_27_deepfake_director_meet');
  assert.ok(scn27);
  const prompt27VarTa = renderScnText(scn27.steps.s27_chat.prompt, scn27, true, 'ta');
  assert.ok(prompt27VarTa.includes('₹2,60,000'));
  assert.ok(prompt27VarTa.includes('Vendor-Settlement-New A/C #4419'));
});

test('shuffleArray preserves items without mutating input', () => {
  const orig = [1, 2, 3, 4, 5];
  let seed = 0.25;
  const rng = () => {
    seed = (seed + 0.37) % 1;
    return seed;
  };
  const shuffled = shuffleArray(orig, rng);
  assert.deepEqual(orig, [1, 2, 3, 4, 5]);
  assert.equal(shuffled.length, orig.length);
  assert.deepEqual([...shuffled].sort(), orig);
});

test('buildLevelQueue builds 3 non-retry items for a level', () => {
  const q = buildLevelQueue(SCENARIOS, 2);
  assert.equal(q.length, 3);
  assert.ok(q.every((item) => !item.useVariant && !item.isRetry));
});

test('buildTrackQueue & computeTrackScore group scenarios by config track IDs cleanly', () => {
  const careersScns = getTrackScenarios('careers', SCENARIOS);
  const careersQ = buildTrackQueue(careersScns);
  assert.equal(careersQ.length, 3);
  assert.ok(careersQ.some((item) => item.scenarioId === 'scn_p1_ai_liveness'));
  assert.ok(careersQ.some((item) => item.scenarioId === 'scn_p5_dev_repo'));
  assert.ok(careersQ.some((item) => item.scenarioId === 'overseas-job-offer'));
  assert.equal(
    computeTrackScore(careersScns, {
      scn_p5_dev_repo: {
        firstScore: 2,
        finalScore: 2,
        retried: false,
        masteredOnRetry: false,
        timeMs: 4000,
        inspectedCount: 2,
        totalFlags: 3,
      },
    }),
    2
  );
});

test('legacy saved results & preferences remain backward-compatible', () => {
  const legacyResults = {
    scn_1_voucher_phish: {
      firstScore: 2 as const,
      finalScore: 2 as const,
      retried: false,
      masteredOnRetry: false,
      timeMs: 5000,
      inspectedCount: 2,
      totalFlags: 3,
    },
  };
  assert.equal(computeTotalScore(SCENARIOS, legacyResults), 2);
  assert.equal(computeLevelScore(SCENARIOS, 1, legacyResults), 2);
});

test('applyScenarioOutcome queues variant retry on score 0 and masters on retry', () => {
  const scn = SCENARIOS[0];
  const initialQueue = buildLevelQueue(SCENARIOS, 1);

  // First attempt fails (score 0) with 1 of 3 flags inspected
  const failStep = applyScenarioOutcome({
    scenario: scn,
    isRetry: false,
    outcome: { score: 0, freezeStep: 's1_login', summary: 'Trap' },
    elapsedMs: 12000,
    inspectedFlagIds: new Set([scn.redFlags[0].id]),
    results: {},
    missedFlagCounts: {},
    levelQueue: initialQueue,
  });

  assert.equal(failStep.nextResults[scn.id].firstScore, 0);
  assert.equal(failStep.nextResults[scn.id].finalScore, 0);
  assert.equal(failStep.nextQueue.length, 4);
  assert.deepEqual(failStep.nextQueue[3], {
    scenarioId: scn.id,
    useVariant: true,
    isRetry: true,
  });
  // All 3 flags counted as missed when score === 0
  assert.equal(getMissedFlagsRanked(failStep.nextMissedFlagCounts).length, scn.redFlags.length);

  // Retry succeeds with score 2
  const retryStep = applyScenarioOutcome({
    scenario: scn,
    isRetry: true,
    outcome: { score: 2, freezeStep: 's1_ad', summary: 'Safe' },
    elapsedMs: 8000,
    inspectedFlagIds: new Set(scn.redFlags.map((f) => f.id)),
    results: failStep.nextResults,
    missedFlagCounts: failStep.nextMissedFlagCounts,
    levelQueue: failStep.nextQueue,
  });

  assert.equal(retryStep.nextResults[scn.id].firstScore, 0);
  assert.equal(retryStep.nextResults[scn.id].finalScore, 2);
  assert.equal(retryStep.nextResults[scn.id].retried, true);
  assert.equal(retryStep.nextResults[scn.id].masteredOnRetry, true);
  assert.equal(retryStep.nextResults[scn.id].timeMs, 10000);
  assert.equal(retryStep.nextResults[scn.id].inspectedCount, scn.redFlags.length);
});

test('computeTotalScore, computeLevelScore, and getBadgeKey compute accurate tiers', () => {
  const results = {
    scn_1_voucher_phish: {
      firstScore: 2 as const,
      finalScore: 2 as const,
      retried: false,
      masteredOnRetry: false,
      timeMs: 5000,
      inspectedCount: 2,
      totalFlags: 3,
    },
    scn_2_courier_sms: {
      firstScore: 1 as const,
      finalScore: 1 as const,
      retried: false,
      masteredOnRetry: false,
      timeMs: 6000,
      inspectedCount: 1,
      totalFlags: 3,
    },
  };
  assert.equal(computeLevelScore(SCENARIOS, 1, results), 3);
  assert.equal(computeTotalScore(SCENARIOS, results), 3);
  assert.equal(getBadgeKey(5, 18), 'apprentice');
  assert.equal(getBadgeKey(9, 18), 'defender');
  assert.equal(getBadgeKey(13, 18), 'spotter');
  assert.equal(getBadgeKey(17, 18), 'pro');
  // 2-scenario track (maxScore = 4)
  assert.equal(getBadgeKey(0, 4), 'apprentice');
  assert.equal(getBadgeKey(1, 4), 'apprentice');
  assert.equal(getBadgeKey(2, 4), 'defender');
  assert.equal(getBadgeKey(3, 4), 'spotter');
  assert.equal(getBadgeKey(4, 4), 'pro');
  // Everyday basics (27 scenarios, maxScore = 54)
  assert.equal(getBadgeKey(16, 18), 'pro');
  assert.equal(getBadgeKey(26, 30), 'pro');
  assert.equal(getBadgeKey(46, 54), 'pro');
  assert.equal(getBadgeKey(36, 54), 'spotter');
  assert.equal(getBadgeKey(21, 54), 'defender');
  assert.equal(getBadgeKey(12, 54), 'apprentice');
  assert.equal(getBadgeKey(20, 30), 'spotter');
  assert.equal(getBadgeKey(12, 30), 'defender');
  assert.equal(getBadgeKey(6, 30), 'apprentice');
});

test('detectDeviceType senses OS, UA, and responsive viewport widths accurately', () => {
  assert.equal(detectDeviceType({ platformOS: 'ios', width: 390, height: 844 }), 'iphone');
  assert.equal(detectDeviceType({ platformOS: 'ios', width: 820, height: 1180 }), 'tablet');
  assert.equal(detectDeviceType({ platformOS: 'android', width: 412, height: 915 }), 'android');
  assert.equal(detectDeviceType({ platformOS: 'android', width: 800, height: 1280 }), 'tablet');
  assert.equal(
    detectDeviceType({ platformOS: 'web', width: 1280, height: 800, userAgent: 'Mozilla/5.0 (Windows NT 10.0)' }),
    'laptop'
  );
  assert.equal(
    detectDeviceType({ platformOS: 'web', width: 760, height: 900, userAgent: 'Mozilla/5.0 (Windows NT 10.0)' }),
    'tablet'
  );
  assert.equal(detectDeviceType({ platformOS: 'web', width: 390, height: 844, userAgent: 'Mozilla/5.0 (iPhone)' }), 'iphone');
});

test('skipped sensitive scenarios do not count as fail/zero and do not inflate max score denominator', () => {
  const careersScns = getTrackScenarios('careers', SCENARIOS);
  const results = {
    scn_p1_ai_liveness: {
      firstScore: 2 as const,
      finalScore: 2 as const,
      retried: false,
      masteredOnRetry: false,
      timeMs: 4000,
      inspectedCount: 2,
      totalFlags: 3,
    },
    'overseas-job-offer': {
      firstScore: 0 as const,
      finalScore: 0 as const,
      skipped: true,
      retried: false,
      masteredOnRetry: false,
      timeMs: 0,
      inspectedCount: 0,
      totalFlags: 4,
    },
  };
  assert.equal(computeTrackScore(careersScns, results), 2);
  assert.equal(computeEffectiveMaxScore(careersScns, results), 4);
});

test('all-skipped track yields 0/0 without NaN/Infinity and never awards top badge', () => {
  const careersScns = getTrackScenarios('careers', SCENARIOS);
  const allSkippedResults = Object.fromEntries(
    careersScns.map((s) => [
      s.id,
      {
        firstScore: 0 as const,
        finalScore: 0 as const,
        skipped: true,
        retried: false,
        masteredOnRetry: false,
        timeMs: 0,
        inspectedCount: 0,
        totalFlags: s.redFlags.length,
      },
    ])
  );
  const score = computeTrackScore(careersScns, allSkippedResults);
  const max = computeEffectiveMaxScore(careersScns, allSkippedResults);
  const ratio = max > 0 ? score / max : 0;
  assert.equal(score, 0);
  assert.equal(max, 0);
  assert.equal(Number.isFinite(ratio), true);
  assert.equal(Number.isNaN(ratio), false);
  assert.equal(ratio, 0);
  assert.equal(getBadgeKey(score, max), 'apprentice');
  assert.notEqual(getBadgeKey(score, max), 'pro');
});

test('track with one played-and-wrong scenario plus skips scores 0/2 with apprentice badge', () => {
  const careersScns = getTrackScenarios('careers', SCENARIOS);
  const results = Object.fromEntries(
    careersScns.map((s, idx) => [
      s.id,
      idx === 0
        ? {
            firstScore: 0 as const,
            finalScore: 0 as const,
            retried: false,
            masteredOnRetry: false,
            timeMs: 5000,
            inspectedCount: 0,
            totalFlags: s.redFlags.length,
          }
        : {
            firstScore: 0 as const,
            finalScore: 0 as const,
            skipped: true,
            retried: false,
            masteredOnRetry: false,
            timeMs: 0,
            inspectedCount: 0,
            totalFlags: s.redFlags.length,
          },
    ])
  );
  const score = computeTrackScore(careersScns, results);
  const max = computeEffectiveMaxScore(careersScns, results);
  const ratio = max > 0 ? score / max : 0;
  assert.equal(score, 0);
  assert.equal(max, 2);
  assert.equal(Number.isFinite(ratio), true);
  assert.equal(Number.isNaN(ratio), false);
  assert.equal(ratio, 0);
  assert.equal(getBadgeKey(score, max), 'apprentice');
  assert.notEqual(getBadgeKey(score, max), 'pro');
});

test('SimUIPrimitives WrapRegion never passes style prop that overrides child surface/CTA backgrounds', () => {
  const src = fs.readFileSync(path.join(process.cwd(), 'src/components/SimUIPrimitives.tsx'), 'utf8');
  const wrapTags = src.match(/<WrapRegion[\s\S]*?>/g) ?? [];
  assert.ok(wrapTags.length >= 10);
  for (const tag of wrapTags) {
    assert.ok(!tag.includes('style='), `WrapRegion must not pass style directly: ${tag}`);
  }
});
