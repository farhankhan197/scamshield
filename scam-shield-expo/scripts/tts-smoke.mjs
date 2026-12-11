import { readFileSync } from 'node:fs';
import { runRender } from './tts-render.mjs';

const script = JSON.parse(readFileSync(new URL('../docs/audition/automated-card-alert.json', import.meta.url), 'utf8'));

try {
  await runRender({ script, maxChars: 3000, audition: true, firstClip: true });
} catch (error) {
  console.error(error.name === 'TtsRenderError' ? error.message : 'Could not save the Sarvam test clip.');
  process.exitCode = 1;
}
