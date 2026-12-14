import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { compileScript, runRender } from '../scripts/tts-render.mjs';
import { automatedCardAlert } from '../src/data/automatedCardAlert.ts';
import { scriptedVoiceScenes } from '../src/data/scriptedVoiceScenes.ts';

const fixture = {
  scenarioId: 'practice-test',
  model: 'bulbul:v4-flash',
  tracks: [{
    lang: 'en',
    voices: ['simran_en_customer'],
    lines: [{ id: 'alert', text: 'Card alert.' }, { id: 'follow-up', text: 'Check the app.' }],
  }],
};

function setup(t, withKey = false) {
  const root = mkdtempSync(path.join(os.tmpdir(), 'tts-render-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const calls = [];
  if (withKey) {
    writeFileSync(path.join(root, '.env.local'), ['SARVAM_API_KEY', 'test-only-credential'].join('='));
  }
  const fetchImpl = async (url, { body }) => {
    assert.equal(url, 'https://api.sarvam.ai/text-to-speech');
    calls.push(JSON.parse(body));
    return Response.json({ audios: [Buffer.from(body).toString('base64')] });
  };
  return { root, calls, fetchImpl, log() {} };
}

test('dry-run counts exact characters and never needs a key, network, or disk output', async t => {
  const deps = setup(t);
  const result = await runRender({ script: fixture, dryRun: true, maxChars: 3000 }, deps);
  assert.deepEqual(result, { totalChars: 25, pendingChars: 25, estimatedInr: 0.05 });
  assert.equal(deps.calls.length, 0);
  assert.equal(existsSync(path.join(deps.root, 'assets')), false);
});

test('budgets reject the entire batch before any API request or output', async t => {
  const deps = setup(t, true);
  await assert.rejects(runRender({ script: fixture, maxChars: 24 }, deps), /above the 24-character budget/);
  const script = structuredClone(fixture);
  for (const line of script.tracks[0].lines) line.text = 'x'.repeat(1501);
  await assert.rejects(runRender({ script, maxChars: 10000, audition: true }, deps), /above the 3000-character budget/);
  assert.equal(deps.calls.length, 0);
  assert.equal(existsSync(path.join(deps.root, 'docs')), false);
});

test('manifest hashes track synthesis inputs and only changed clips rerender', async t => {
  const deps = setup(t, true);
  const args = { script: structuredClone(fixture), maxChars: 3000 };
  const directory = path.join(deps.root, 'assets', 'audio', 'practice-test');
  const readEntries = () => JSON.parse(readFileSync(path.join(directory, 'manifest.json'), 'utf8')).clips;
  await runRender(args, deps);
  const original = readEntries();
  const [alert, followUp] = compileScript(fixture).clips;
  assert.equal(original['en/alert.mp3'].hash, alert.hash);
  assert.equal(original['en/follow-up.mp3'].hash, followUp.hash);
  assert.equal(original['en/alert.mp3'].voice, 'simran_en_customer');
  assert.equal(original['en/alert.mp3'].characters, 11);
  assert.equal(original['en/alert.mp3'].sampleRate, 22050);

  await runRender(args, deps);
  assert.equal(deps.calls.length, 2);
  args.script.tracks[0].lines[0].text = 'Payment alert.';
  await runRender(args, deps);
  assert.equal(deps.calls.length, 3);
  const updated = readEntries();
  assert.notEqual(updated['en/alert.mp3'].hash, original['en/alert.mp3'].hash);
  assert.deepEqual(updated['en/follow-up.mp3'], original['en/follow-up.mp3']);

  writeFileSync(path.join(directory, 'en', 'follow-up.mp3'), 'corrupt data');
  await runRender(args, deps);
  assert.equal(deps.calls.length, 4);
  assert.equal(deps.calls.at(-1).text, 'Check the app.');
});

test('voice, language, model and synthesis parameters all contribute to the hash', () => {
  const original = compileScript(fixture).clips[0].hash;
  const variations = [
    script => { script.tracks[0].voices[0] = 'shalini_en_customer'; },
    script => { script.tracks[0].lang = 'hi'; },
    script => { script.model = 'bulbul:v3'; },
    script => { script.params = { pace: 0.9, speech_sample_rate: 24000 }; },
  ];
  for (const vary of variations) {
    const script = structuredClone(fixture);
    vary(script);
    assert.notEqual(compileScript(script).clips[0].hash, original);
  }
});

test('429 waits for Retry-After before rendering', async t => {
  const deps = setup(t, true);
  let first = true;
  const waits = [];
  const fetchOk = deps.fetchImpl;
  deps.fetchImpl = (url, options) => {
    if (!first) return fetchOk(url, options);
    first = false;
    return new Response('server details', { status: 429, headers: { 'Retry-After': '2' } });
  };
  deps.wait = async delay => { waits.push(delay); };
  await runRender({ script: fixture, maxChars: 3000 }, deps);
  assert.deepEqual(waits, [2000]);
  assert.equal(deps.calls.length, 2);
});

test('a provider error stops the render without exposing the body or retrying', async t => {
  const deps = setup(t, true);
  let requests = 0;
  deps.fetchImpl = async () => {
    requests++;
    return new Response('sensitive provider details', { status: 402 });
  };
  await assert.rejects(runRender({ script: fixture, maxChars: 3000 }, deps), {
    message: 'Sarvam returned HTTP 402. Rendering stopped.',
  });
  assert.equal(requests, 1);
  assert.equal(existsSync(path.join(deps.root, 'assets', 'audio', 'practice-test', 'manifest.json')), false);
});

test('audition page shows captions for pending clips and play controls for rendered audio', async t => {
  const deps = setup(t, true);
  const args = { script: fixture, maxChars: 3000, audition: true };
  const htmlPath = path.join(deps.root, 'docs', 'audition', 'index.html');
  await runRender({ ...args, auditionPage: true }, deps);
  assert.match(readFileSync(htmlPath, 'utf8'), /Card alert\.<\/figcaption><p class="pending">/);
  assert.equal(deps.calls.length, 0);
  await runRender(args, deps);
  const html = readFileSync(htmlPath, 'utf8');
  assert.match(html, /<audio controls preload="none"/);
  assert.doesNotMatch(html, /autoplay|Pending audio render/);
});

test('the one-clip audition saves an MP3 the full batch reuses', async t => {
  const deps = setup(t, true);
  const script = JSON.parse(readFileSync(new URL('../docs/audition/automated-card-alert.json', import.meta.url), 'utf8'));
  const args = { script, maxChars: 3000, audition: true };
  const result = await runRender({ ...args, firstClip: true }, deps);
  assert.equal(deps.calls.length, 1);
  assert.equal(deps.calls[0].model, 'bulbul:v4-flash');
  assert.equal(deps.calls[0].output_audio_codec, 'mp3');
  assert.equal(deps.calls[0].language_code, 'en-IN');
  assert.equal(result.totalChars, 897);
  assert.equal(result.pendingChars, 76);
  const htmlPath = path.join(deps.root, 'docs', 'audition', 'index.html');
  assert.equal(readFileSync(htmlPath, 'utf8').match(/<audio /g)?.length, 1);

  await runRender(args, deps);
  assert.equal(deps.calls.length, 12);
  assert.deepEqual([...new Set(deps.calls.map(call => call.language_code))], ['en-IN', 'hi-IN']);
  assert.equal(readFileSync(htmlPath, 'utf8').match(/<audio /g)?.length, 12);
});

test('scripted caller captions, manifest hashes, playback assets and size budget agree', () => {
  const directory = new URL('../assets/audio/ai-caller-card-alert/', import.meta.url);
  const read = (file) => readFileSync(new URL(file, directory));
  const manifest = JSON.parse(read('manifest.json').toString());
  const script = JSON.parse(read('script.json').toString());
  const plan = compileScript(script);
  const playerSource = readFileSync(new URL('../src/components/CallerAudioPlayer.tsx', import.meta.url), 'utf8');

  assert.equal(manifest.scenarioId, automatedCardAlert.id);
  assert.deepEqual(Object.keys(automatedCardAlert.steps), ['alert', 'verify']);
  assert.deepEqual(Object.keys(manifest.clips).sort(), ['en/alert.mp3', 'en/verify.mp3', 'hi/alert.mp3', 'hi/verify.mp3']);
  let size = 0;
  for (const [stepId, { audio }] of Object.entries(automatedCardAlert.steps)) {
    assert.equal(audio.id, stepId);
    assert(audio.caption.ta.trim(), `Missing Tamil caption for ${stepId}`);
    for (const lang of ['en', 'hi']) {
      assert(audio.caption[lang].trim(), `Missing ${lang} caption for ${stepId}`);
      const file = `${lang}/${audio.id}.mp3`;
      const planned = plan.clips.find(clip => clip.file === file);
      const entry = manifest.clips[file];
      const data = read(file);
      assert.equal(planned.request.text, audio.caption[lang]);
      assert.equal(entry.text, audio.caption[lang]);
      assert.equal(entry.hash, planned.hash);
      assert.equal(entry.audioHash, createHash('sha256').update(data).digest('hex'));
      assert.equal(entry.voice, lang === 'en' ? 'shubh_enhi_banking' : 'shubh_hi_customer');
      assert(playerSource.includes(`require('../../assets/audio/${automatedCardAlert.id}/${file}')`));
      assert(data.length > 0 && data.length < 500 * 1024);
      size += data.length;
    }
  }
  assert(size < 3_000_000);
});

test('additional voice scripts match the localized scenes and use the card alert voices', () => {
  const playerSource = readFileSync(new URL('../src/components/CallerAudioPlayer.tsx', import.meta.url), 'utf8');
  for (const scene of scriptedVoiceScenes) {
    const url = new URL(`../assets/audio/${scene.id}/script.json`, import.meta.url);
    const plan = compileScript(JSON.parse(readFileSync(url, 'utf8')));
    const manifest = JSON.parse(readFileSync(new URL('manifest.json', url), 'utf8'));
    assert.equal(plan.scenarioId, scene.id);
    assert.deepEqual(plan.clips.map(clip => clip.file).sort(), ['en/alert.mp3', 'en/verify.mp3', 'hi/alert.mp3', 'hi/verify.mp3']);
    assert.deepEqual(Object.keys(manifest.clips).sort(), plan.clips.map(clip => clip.file).sort());
    for (const clip of plan.clips) {
      const captions = scene.steps[clip.lineId].audio.caption;
      assert.equal(clip.request.text, captions[clip.lang]);
      assert.ok(captions.ta.trim());
      const entry = manifest.clips[clip.file];
      const data = readFileSync(new URL(clip.file, url));
      assert.equal(entry.hash, clip.hash);
      assert.equal(entry.audioHash, createHash('sha256').update(data).digest('hex'));
      assert.equal(clip.voice, clip.lang === 'en' ? 'shubh_enhi_banking' : 'shubh_hi_customer');
      assert.equal(entry.voice, clip.voice);
      assert(data.length > 0 && data.length < 500 * 1024);
      assert(playerSource.includes(`require('../../assets/audio/${scene.id}/${clip.file}')`));
    }
  }
});
