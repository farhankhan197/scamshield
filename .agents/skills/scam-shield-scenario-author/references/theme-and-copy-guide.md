# Theme, Tone, Brand & Localization Guide

Every scenario authored for **Scam Shield** must look and sound like part of one cohesive AcSIR cyber-safety simulator.

---

## 1. Visual & UX Philosophy

- **Aesthetic**: Vibrant Cyber-Arcade training (`#0B1026` cyber-indigo arena, `#141D3D` beveled HUD panels, blazing orange `#EA580C` / `#FF8A3D` + cyan `#22D3EE` + gold `#FACC15` accents), while keeping simulated fake phone/browser screens inside `DeviceFrame` realistic and crisp (`#1C1917` on light SMS/web screens, `#0F172A` dark calls).
- **Scannable Copy ("Less Clutter, Higher Signal")**:
  - Prompts: **1–2 short sentences max** (<= 25 words in English).
  - Choices: **Short, action-first labels** starting with a verb (*"Close the tab and..."*, *"Call her saved number..."*, *"Share the OTP..."*). Keep choices balanced in length so the safe choice does not stick out visually.
  - Outcomes: **2 sentences max** — explain *why* in warm human terms, then hint at the stronger/safer habit.
  - `reveal.giveaways`: **2–3 bullet points**, each focused on one concrete clue (`Sender ID`, `HTTP link`, `PIN-to-receive paradox`).
  - `reveal.nextTime`: **1 crisp takeaway line**, referencing official Indian channels (`1930`, `cybercrime.gov.in`, `cybercrime.gov.in/suspect-search`, `sancharsaathi.gov.in` / Chakshu, official bank app/helpline) when applicable.

---

## 2. Tone & Pedagogical Rules

1. **Zero Blame, High Psychological Safety**:
   - Even when `score === 0` (`actionType: 'trap'`), never scold, mock, or shame the player. Scams are engineered to trick smart people under stress.
   - Frame traps as valuable practice: *"Uh oh — that link..."*, *"Easy trap to fall into when rushed — here is what gave it away..."*.
2. **Teach Behaviour Over Memorization**:
   - `score: 2` (`safe`) = Verified independently via trusted contact/official app/helpline, **or** avoided and reported.
   - `score: 1` (`cautious`) = Closed/ignored safely without sharing data/money, **but** did not verify or report.
   - `score: 0` (`trap`) = Submitted credentials, shared OTP/PIN, installed APK, paid a fee, or stayed isolated.
3. **Near-Miss Branching**:
   - Include intermediate `risky` choices (`nextStep !== null`) so tapping a link or answering a call lets the player see how scams escalate, while still letting them recover (`score: 1` or `2`) on step 2 before entering sensitive info.

---

## 3. Fictional Brands & Privacy Guardrails

- **NEVER use real brand names or logos** for scam pretexts:
  - Use clear fictional Indian-style stand-ins: `Amazen`, `FlipCart`, `StateBank`, `IndiPost`, `BlueDrat`, `BharatChallan`, `PayKar`, `VahanE-Fine`, `QuickParcel`.
- **NEVER use real employee names, real phone numbers, real Aadhaar/PAN numbers, or real emails**:
  - Use clearly fictional numbers like `+91 98XXX XXXXX` or `AX-610293`, and generic roles like `Institute Director`, `Project Coordinator`, `Admin Officer`.
- **No Persistent Form Capture**:
  - Fake login/payment prompts are props only; copy should remind learners it is a simulation when showing credential fields (e.g., `(simulation)`).
- **Stress & Audio Accessibility**:
  - Any call/video-call scenario must supply complete **on-screen text/captions**—never rely on sound effects alone.
  - Keep Level 3 grounded and realistic without graphic threats, personal trauma, or real PII.

---

## 4. Trilingual Authoring (`en`, `hi`, `ta`)

Every `LocalizedText` object **must** define all three keys:

```ts
{
  en: 'Check the official {{brand}} app instead of tapping the link.',
  hi: 'लिंक पर टैप करने के बजाय आधिकारिक {{brand}} ऐप में जाँच करें।', /* [TRANSLATOR_CHECK] */
  ta: 'இணைப்பைத் தட்டுவதற்குப் பதிலாக அதிகாரப்பூர்வ {{brand}} செயலியில் சரிபார்க்கவும்.' /* [TRANSLATOR_CHECK] */
}
```

- **Keep placeholders intact**: Never translate `{{brand}}`, `{{offer}}`, `{{url}}`, `{{amount}}`, `{{sender}}`, `{{person}}` inside `hi` or `ta` strings. Keep the exact English variable names inside `{{...}}`.
- **Mark machine-drafted translations**: Add `/* [TRANSLATOR_CHECK] */` inline after `hi` and `ta` strings drafted by an AI agent unless a human native translator verified them.
- **Keep standard Indian cybersecurity terms recognizable**: Words like `OTP`, `UPI`, `PIN`, `KYC`, `APK`, `URL`, `SMS`, `WhatsApp`, `1930`, and `cybercrime.gov.in` may remain in Latin script inside Hindi/Tamil copy so non-technical staff recognize what appears on their phones.
- **Currency**: Always use `₹` with Indian comma grouping where helpful (e.g., `₹5,000`, `₹1,50,000`).
