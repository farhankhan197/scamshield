# The Automated Card Alert voice audition

Three stock Bulbul v4 Flash voices read the same two lines in English and Hindi. The samples test a calm alert and a short follow-up with an acronym. The audition is for choosing the voices. The samples are separate from the scenario script.

Run from the Expo app directory. The budget covers the entire script, including cached clips. The preview shows how many characters still need to be rendered and the estimate for those characters.

```powershell
node scripts/tts-render.mjs docs/audition/automated-card-alert.json --max-chars 3000 --audition --dry-run
```

The paid render reads the key from the ignored `.env.local` file in the app. The audition has an additional built-in limit of 3,000 characters. Keep the key local.

```powershell
node scripts/tts-smoke.mjs
```

This renders just the first English audition clip using the Sarvam JavaScript SDK. The batch reuses the saved test clip.

```powershell
node scripts/tts-render.mjs docs/audition/automated-card-alert.json --max-chars 3000 --audition
```

Open `docs/audition/index.html` to listen. Add `--audition-page` to refresh the page from the local manifest without calling Sarvam. Missing or stale clips are marked as pending. The audio and review page are local files.

For scenario assets, omit `--audition`. The default output is `assets/audio/<scenarioId>/<lang>/<lineId>.<codec>` with a manifest at `assets/audio/<scenarioId>/manifest.json`. When a track lists several voices, each clip filename includes its speaker ID. Interrupted runs retain completed clips. If a process is forcibly killed and leaves a `.render-lock` directory, remove it only after confirming the render process has stopped.

[Sarvam preset catalog](https://docs.sarvam.ai/api/api-guides-tutorials/text-to-speech/voices) · [Sarvam pricing](https://docs.sarvam.ai/api/getting-started/pricing)
