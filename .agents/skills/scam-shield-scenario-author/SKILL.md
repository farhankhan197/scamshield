---
name: scam-shield-scenario-author
description: >-
  Use this skill whenever creating, editing, translating, or reviewing cyber-safety
  training scenarios or levels for Scam Shield (both scam-shield-expo and
  scam-shield.html). Enforces the project schema, no-blame tone, trilingual
  en/hi/ta rules, fictional-brand policy, red-flag spotlight contracts, and
  automated validation checks.
---

# Scam Shield Scenario & Level Authoring

Use this skill to author new scenarios or levels for **Scam Shield: Everyday Cyber Safety Simulator** (`AcSIR | Grassroot Innovations Societal Program | December 2026`). Every scenario teaches non-technical Indian lab employees real-time instinct—never blame, never store typed inputs, and always run 100% offline.

Before writing code or data, inspect the schema in [scenarios.schema.ts](../../../scam-shield-expo/src/data/scenarios.schema.ts) and the detailed reference docs in this skill:

- Schema, `uiType` screen templates, tokens, and `regionKey` anchors: [references/schema-and-ui-catalog.md](./references/schema-and-ui-catalog.md)
- Theme, tone, Indian context, fictional brands, and `en`/`hi`/`ta` rules: [references/theme-and-copy-guide.md](./references/theme-and-copy-guide.md)
- Copy-ready TypeScript template: [examples/sample-scenario.ts](./examples/sample-scenario.ts)

---

## Step 1: Choose the Scope (Data-Only vs. Structural)

### Option A — Add a Scenario to an Existing Level (1 to 9)
If the scenario uses an existing `level` (`1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9`), an existing `courseModule` (`1.1`–`8.3`), and an existing `ScreenUIType` (`uiType`), **do NOT modify engine or renderer code**. Add the scenario directly to:
1. `scam-shield-expo/src/data/scenarios.ts` (`SCENARIOS` array)
2. `scam-shield.html` (`SCENARIOS` array), if keeping the standalone HTML prototype in sync with the Expo app.

### Option B — Add a New Level (10+), New Module ID, or New Fake Screen (`uiType`)
If adding a new level, module, or custom fake UI screen:
1. **Schema** (`scam-shield-expo/src/data/scenarios.schema.ts`): update `LevelNumber`, `validModules` inside `validateScenarios()`, and/or `ScreenUIType`.
2. **Strings** (`scam-shield-expo/src/i18n/strings.ts`): add level `title` & `desc` under `levels` in **all three** languages (`en`, `hi`, `ta`).
3. **Level Map & Scoring**: update `LEVEL_NUMS` in `scam-shield-expo/src/app/index.tsx` and review badge thresholds (`getBadgeKey`) in `scam-shield-expo/src/engine/scoring.ts` so badge tiers still fit the new maximum possible score (`scenarios.length * 2`).
4. **Fake Screen Renderer**: implement the new `uiType` layout (with device-responsive variants and `regionKey` inspectable hotspots) in the active renderer (`FakeScreenRenderer` once built in `scam-shield-expo`, and `renderFakeScreenContent` in `scam-shield.html` if syncing).

---

## Step 2: Authoring Checklist (Non-Negotiable Rules)

Every scenario submitted MUST satisfy **all** of these checks:

1. **Multi-step branching**: Minimum 2 steps (`startStep` -> follow-up/near-miss step). Single-click scenarios violate the core loop.
2. **Choices (3–4 per step)**: Every step MUST have 3 or 4 choices:
   - Include at least one `safe` terminal choice (`score: 2`, verified via trusted route or reported),
   - Include a `cautious` near-miss (`score: 1`, avoided harm without verifying/reporting),
   - Include a `risky` progression (`nextStep: '...'`) or `trap` terminal (`score: 0`).
   - Do **not** position the safe answer first every time—keep copy balanced; the engine shuffles choices automatically.
3. **Tokenized `base` + `variant` packs**:
   - Use `{{brand}}`, `{{offer}}`, `{{url}}`, `{{amount}}`, `{{sender}}`, `{{person}}` in prompts, clues, and choices so failed (`score: 0`) scenarios replay automatically later in a fresh disguise without memorizing exact nouns.
   - Ensure both `base` and `variant` look realistic for India (`₹` currency, believable Indian senders/handles) and use **strictly fictional lookalike brands** (e.g., `Amazen`, `StateBank`, `IndiPost`), never real trademarks or real people.
4. **Inspectable Clues & Red Flags (2–4 per scenario)**:
   - Each `ScenarioRedFlag` must reference a real `stepId` in `steps` and a valid `regionKey` (plus percentage `fallbackRegion`).
   - Link `step.inspectables[].flagId` directly to `redFlags[].id` so inspected clues count toward session analytics and facilitator reports.
5. **No-Blame Replay & Reveal**:
   - Outcome `summary` (`0`, `1`, `2`): warm, encouraging, zero-blame ("Catching this in training builds real instinct", never "You failed" or "That was obvious").
   - `reveal.giveaways`: 2–3 crisp, plain-language bullet points (under ~18 words each).
   - `reveal.nextTime`: 1 actionable line; include **1930**, **cybercrime.gov.in**, and **cybercrime.gov.in/suspect-search** (noting "not found" ≠ guaranteed safe) whenever financial fraud, impersonation, or unknown handles/links apply.
   - `reveal.source`: cite a real Indian advisory pattern (e.g., CERT-In, RBI Sachet / "RBI Kehta Hai", I4C / MHA, TRAI Chakshu, NPCI).
6. **Trilingual Completeness (`en`, `hi`, `ta`)**:
   - Populate `en`, `hi`, and `ta` on every `LocalizedText` object.
   - Append `/* [TRANSLATOR_CHECK] */` on machine-translated Hindi and Tamil lines until reviewed by a native speaker.
   - Keep text concise and scannable so cards fit cleanly on narrow phones as well as laptops.
7. **Level Pacing & Timed Safety**:
   - Level 1 (*Easy Bait*): obvious red flags, no timer.
   - Level 2 (*Getting Personal*): social engineering / fake authority / APK / job lures, no timer.
   - Level 3 (*The AI Era*): polished wording, realistic Indian authority/family/UPI framing, set `timedSeconds` (`45`–`60`), include on-screen captions for call/video-call steps.
   - Level 4 (*Workplace & Search Traps*): shared PC sessions, SEO-poisoned customer care numbers, fake official booking portals & Suspect Search nuance, no timer.
   - Level 5 (*Modern Financial & Account Frauds*): fake stock mentors / Pig-Butchering, malicious `.zip`/`.apk` "Boss Scam" attachments, and money-mule account renting, set `timedSeconds` (`45`–`60`).
   - Level 6 (*Telecom & Pairing Hijacks*): WhatsApp GhostPairing codes, USSD `*21*` / `*401#` forwarding, and fake TRAI/DoT IVR "Press 9" SIM-block threats.
   - Level 7 (*SIM Swaps, Refunds & Mandates*): sudden eSIM swap `"No Service"` alerts, fake "Wrong UPI Transfer" refund traps, and fine-print UPI Autopay mandates.
   - Level 8 (*QR Posters, Utility & Event APKs*): tampered public QR stickers (quishing), `.apk` wedding/event invitations, and electricity disconnection `Smart_Meter.apk` lures.
   - Level 9 (*Grants, Card Phish & Deepfakes*): timed (`45`–`50s`) high-stakes traps covering midnight reward/FASTag phishing, forged IIT/ministry grant deposits, and AI deepfake executive video calls.

---

## Step 3: Mandatory Verification

After adding or editing scenarios in `scam-shield-expo`, run these checks from `scam-shield-expo/` (on Windows PowerShell use `.cmd` shims):

```powershell
Set-Location "scam-shield-expo"
npm.cmd test
npx.cmd tsc --noEmit
$env:EXPO_NO_TELEMETRY='1'; npx.cmd expo lint
```

Verify that [tests/engine.test.ts](../../../scam-shield-expo/tests/engine.test.ts) passes **100%** (confirming `validateScenarios()`, `en`/`hi`/`ta` `LocalizedText` parity, and `renderScnText()` token interpolation). Fix any missing fields, broken `nextStep`/`stepId` references, or missing translations before finishing.
