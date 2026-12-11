import { createHash, randomUUID } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, rmdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs, parseEnv } from 'node:util';
import { setTimeout as sleep } from 'node:timers/promises';
import { SarvamAIClient } from 'sarvamai';

const APP_ROOT = fileURLToPath(new URL('../', import.meta.url));
const ENDPOINT = 'https://api.sarvam.ai/text-to-speech';
const AUDITION_LIMIT = 3000;
const RATES = { 'bulbul:v4-flash': 2, 'bulbul:v3': 3 };
const LANGUAGE_CODES = {
  en: 'en-IN', hi: 'hi-IN', ta: 'ta-IN', bn: 'bn-IN', gu: 'gu-IN', kn: 'kn-IN',
  ml: 'ml-IN', mr: 'mr-IN', od: 'od-IN', pa: 'pa-IN', te: 'te-IN',
};
const SAMPLE_RATES = [8000, 16000, 22050, 24000, 32000, 44100, 48000];
const CODECS = ['wav', 'mp3', 'aac', 'flac', 'linear16', 'mulaw', 'alaw', 'opus'];

function fail(message) {
  const error = new Error(message);
  error.name = 'TtsRenderError';
  throw error;
}

function id(value) {
  if (typeof value !== 'string' || !/^[a-z0-9][a-z0-9_-]{0,79}$/.test(value)) {
    fail('Invalid scenario, voice, or line ID.');
  }
  return value;
}

function hash(data) {
  return createHash('sha256').update(data).digest('hex');
}

function ranged(value, min, max) {
  return typeof value === 'number' && value >= min && value <= max;
}

export function compileScript(script) {
  const scenarioId = id(script.scenarioId);
  const model = script.model;
  if (!Object.hasOwn(RATES, model)) fail('Unsupported TTS model.');
  const supplied = script.params ?? {};
  const params = {
    pace: supplied.pace ?? 1,
    pitch: supplied.pitch ?? 0,
    loudness: supplied.loudness ?? 1,
    temperature: supplied.temperature ?? 0.6,
    speech_sample_rate: supplied.speech_sample_rate ?? 22050,
    output_audio_codec: supplied.output_audio_codec ?? 'mp3',
    enable_preprocessing: supplied.enable_preprocessing ?? false,
  };
  if (supplied.dict_id !== undefined) params.dict_id = supplied.dict_id;
  if (Object.keys(supplied).some(key => !Object.hasOwn(params, key))
    || !ranged(params.pace, 0.5, 2) || !ranged(params.pitch, -0.5, 0.5)
    || !ranged(params.loudness, 0.1, 2.5) || !ranged(params.temperature, 0.01, 1)
    || !SAMPLE_RATES.includes(params.speech_sample_rate)
    || !CODECS.includes(params.output_audio_codec)
    || typeof params.enable_preprocessing !== 'boolean'
    || (params.dict_id !== undefined && !/^p_[a-f0-9]{8}$/i.test(params.dict_id))
    || (params.output_audio_codec === 'opus' && ![8000, 16000, 24000, 48000].includes(params.speech_sample_rate))) {
    fail('Invalid or unsupported REST synthesis parameter.');
  }
  if (!Array.isArray(script.tracks) || script.tracks.length === 0) fail('The script needs a track.');
  const paths = new Set();
  const clips = script.tracks.flatMap(({ lang, voices, lines }) => {
    if (!Object.hasOwn(LANGUAGE_CODES, lang) || !Array.isArray(voices) || voices.length === 0
      || !Array.isArray(lines) || lines.length === 0) fail('A track needs a language, voices, and lines.');
    return voices.flatMap(voice => lines.map(({ id: scriptLineId, text }) => {
      const lineId = id(scriptLineId);
      const speaker = id(voice);
      if (typeof text !== 'string' || !text.trim()) fail('A spoken line must contain text.');
      const characters = Array.from(text).length;
      if (characters > 2500) fail('A spoken line exceeds the REST limit of 2,500 characters.');
      const clipId = voices.length === 1 ? lineId : `${speaker}--${lineId}`;
      const file = `${lang}/${clipId}.${params.output_audio_codec}`;
      if (paths.has(file)) fail('Two lines have the same output path.');
      paths.add(file);
      const request = { text, language_code: LANGUAGE_CODES[lang], model, speaker, ...params };
      return { lang, lineId, voice: speaker, file, characters, request, hash: hash(JSON.stringify(request)) };
    }));
  });
  return { scenarioId, model, clips };
}

function readManifest(dir, scenarioId) {
  const file = path.join(dir, 'manifest.json');
  if (!existsSync(file)) return { version: 1, scenarioId, clips: {} };
  const manifest = JSON.parse(readFileSync(file, 'utf8'));
  if (manifest.version !== 1 || manifest.scenarioId !== scenarioId || !manifest.clips) {
    fail('Unsupported or mismatched audio manifest.');
  }
  return manifest;
}

function isCurrent(dir, manifest, clip) {
  const entry = manifest.clips[clip.file];
  const file = path.join(dir, clip.file);
  return entry?.hash === clip.hash && existsSync(file)
    && entry.audioHash === hash(readFileSync(file));
}

function atomicWrite(file, data) {
  mkdirSync(path.dirname(file), { recursive: true });
  const temp = `${file}.${randomUUID()}.tmp`;
  try {
    writeFileSync(temp, data, { flag: 'wx' });
    renameSync(temp, file);
  } finally {
    rmSync(temp, { force: true });
  }
}

function retryDelay(retryAfter, attempt) {
  if (retryAfter === null) return 1000 * 2 ** attempt;
  const delay = /^\d+(?:\.\d+)?$/.test(retryAfter)
    ? Number(retryAfter) * 1000
    : Date.parse(retryAfter) - Date.now();
  return Number.isFinite(delay) ? Math.max(1000 * 2 ** attempt, delay) : 1000 * 2 ** attempt;
}

async function synthesize(request, client, wait) {
  for (let attempt = 0; attempt < 4; attempt++) {
    let encoded;
    try {
      const response = await client.textToSpeech.convert(request);
      encoded = response?.audios?.[0];
    } catch (error) {
      if (error.statusCode === 429) {
        const retryAfter = error.rawResponse?.headers?.get('Retry-After') ?? null;
        const delay = retryDelay(retryAfter, attempt);
        if (attempt === 3 || delay > 30000) fail('Sarvam is rate limiting requests. Try again later.');
        await wait(delay);
        continue;
      }
      if (Number.isInteger(error.statusCode)) {
        fail(`Sarvam returned HTTP ${error.statusCode}. Rendering stopped.`);
      }
      fail('Sarvam request failed. Check the billing dashboard before retrying.');
    }
    if (typeof encoded !== 'string' || !/^[A-Za-z0-9+/]+={0,2}$/.test(encoded)) {
      fail('Sarvam returned no usable audio.');
    }
    const audio = Buffer.from(encoded, 'base64');
    if (!audio.length) fail('Sarvam returned empty audio.');
    return audio;
  }
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

function writeAuditionPage(directory, plan, manifest) {
  const languages = { en: 'English', hi: 'Hindi', ta: 'Tamil' };
  const sections = [...new Set(plan.clips.map(clip => clip.lang))].map(lang => {
    const clips = plan.clips.filter(clip => clip.lang === lang);
    const cards = [...new Set(clips.map(clip => clip.voice))].map(voice => {
      const rows = clips.filter(clip => clip.voice === voice).map(clip => {
        const caption = escapeHtml(clip.request.text);
        const player = isCurrent(directory, manifest, clip)
          ? `<audio controls preload="none" aria-label="${voice}, ${clip.lineId}" src="${plan.scenarioId}/${clip.file}"></audio>`
          : '<p class="pending">Pending audio render</p>';
        return `<figure><figcaption lang="${lang}">${caption}</figcaption>${player}</figure>`;
      });
      return `<article><h3><code>${voice}</code></h3>${rows.join('\n')}</article>`;
    });
    return `<section><h2>${languages[lang] ?? lang}</h2>${cards.join('\n')}</section>`;
  });
  atomicWrite(path.join(path.dirname(directory), 'index.html'), `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Scam Shield | Caller voice audition</title>
  <style>
    body { max-width: 850px; margin: 3rem auto; padding: 0 1rem; font: 1rem/1.55 system-ui, sans-serif; color: #121110; background: #faf8f4; }
    article { background: white; border: 1px solid #dcd7cd; border-radius: 8px; margin-block: 1rem; padding: 1rem; }
    article h3, figure { margin: 0; } figure + figure { margin-top: 1rem; }
    audio { display: block; width: min(100%, 22rem); margin-top: .4rem; } .pending { color: #57534c; margin: .25rem 0 0; }
  </style>
</head>
<body>
  <main>
    <h1>The Automated Card Alert</h1>
    <p>Compare three Bulbul v4 Flash options in each language. These are AI-generated voices for a training simulation.</p>
    ${sections.join('\n')}
  </main>
</body>
</html>
`);
}

export async function runRender({ script, maxChars, dryRun = false, audition = false, auditionPage = false, firstClip = false }, {
  root = APP_ROOT, fetchImpl = globalThis.fetch, wait = sleep, log = console.log,
} = {}) {
  const plan = compileScript(script);
  if (!Number.isSafeInteger(maxChars) || maxChars < 1) fail('Supply a positive integer with --max-chars.');
  const totalChars = plan.clips.reduce((sum, clip) => sum + clip.characters, 0);
  const budget = audition ? Math.min(maxChars, AUDITION_LIMIT) : maxChars;
  if (totalChars > budget) fail(`The script has ${totalChars} characters, above the ${budget}-character budget.`);
  const dir = path.join(root, ...(audition ? ['docs', 'audition'] : ['assets', 'audio']), plan.scenarioId);
  const manifest = readManifest(dir, plan.scenarioId);
  const selected = firstClip ? plan.clips.slice(0, 1) : plan.clips;
  const pending = selected.filter(clip => !isCurrent(dir, manifest, clip));
  const pendingChars = pending.reduce((sum, clip) => sum + clip.characters, 0);
  const result = { totalChars, pendingChars, estimatedInr: pendingChars * RATES[plan.model] / 1000 };
  log(`${selected.length} clip(s) selected. ${pending.length} pending (${pendingChars} characters, estimated ₹${result.estimatedInr.toFixed(3)}). Full script: ${totalChars} characters.`);
  if (dryRun) return result;
  if (auditionPage || pending.length === 0) {
    if (audition) writeAuditionPage(dir, plan, manifest);
    return result;
  }

  const envPath = path.join(root, '.env.local');
  const key = existsSync(envPath) ? parseEnv(readFileSync(envPath, 'utf8')).SARVAM_API_KEY?.trim() : undefined;
  if (!key) fail('SARVAM_API_KEY is missing from the app’s .env.local file.');
  const client = new SarvamAIClient({
    apiSubscriptionKey: key,
    maxRetries: 0,
    timeoutInSeconds: 30,
    logging: { silent: true },
    fetch: (url, options) => {
      if (String(url) !== ENDPOINT) fail('Unexpected Sarvam endpoint.');
      return fetchImpl(ENDPOINT, { ...options, redirect: 'error' });
    },
  });
  mkdirSync(dir, { recursive: true });
  const lock = path.join(dir, '.render-lock');
  try {
    mkdirSync(lock);
  } catch {
    fail('Could not lock the output directory. Check for another render in progress.');
  }
  try {
    // Recheck the cache after taking the lock, in case another process rendered it.
    const latest = readManifest(dir, plan.scenarioId);
    for (const clip of selected) {
      if (isCurrent(dir, latest, clip)) continue;
      const audio = await synthesize(clip.request, client, wait);
      atomicWrite(path.join(dir, clip.file), audio);
      latest.clips[clip.file] = {
        text: clip.request.text, hash: clip.hash, audioHash: hash(audio), voice: clip.voice,
        model: plan.model, characters: clip.characters, date: new Date().toISOString(),
        sampleRate: clip.request.speech_sample_rate, language: clip.request.language_code,
        lineId: clip.lineId, file: clip.file,
      };
      atomicWrite(path.join(dir, 'manifest.json'), JSON.stringify(latest, null, 2) + '\n');
      log(`Saved ${path.relative(root, path.join(dir, clip.file))} (${audio.length} bytes).`);
    }
    if (audition) writeAuditionPage(dir, plan, latest);
  } finally {
    rmdirSync(lock);
  }
  return result;
}

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      'max-chars': { type: 'string' }, 'dry-run': { type: 'boolean' },
      audition: { type: 'boolean' }, 'audition-page': { type: 'boolean' },
    },
  });
  if (positionals.length !== 1 || (values['audition-page'] && !values.audition)) {
    fail('Usage: node scripts/tts-render.mjs <script.json> --max-chars N [--dry-run | --audition [--audition-page]]');
  }
  await runRender({
    script: JSON.parse(readFileSync(positionals[0], 'utf8')),
    maxChars: Number(values['max-chars']),
    dryRun: values['dry-run'],
    audition: values.audition,
    auditionPage: values['audition-page'],
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch(error => {
    console.error(error.name === 'TtsRenderError' ? error.message : 'Unable to read the script or write the render output.');
    process.exitCode = 1;
  });
}
