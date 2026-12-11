# Scam Shield Release Checklist

## Not ready to publish
- **Draft translations:** Hindi (`hi`) and Tamil (`ta`) text in the 15 track scenarios and live-mode specs/strings requires native speaker review.
- **Open `verify[]` items:** Unverified scenario claims remain across `scn_p1_ai_liveness`, `scn_p2_dating_cafe`, `scn_p3_discord_qr`, `scn_p4_bgmi_ncrp`, `scn_p5_dev_repo`, `scn_p6_predatory_journal`, `mule-account-rental`, `fake-customer-care-remote-access`, `whatsapp-ghost-pairing`, and `overseas-job-offer` (details in Section 1 below).
- **Tele-MANAS `14416` unverified:** Acute-distress helpline `14416`, `112` wording, and HI/TA distress keywords are not yet verified.
- **Live mode Phase 3 incomplete:** `fake-customer-care-remote-access` and `whatsapp-ghost-pairing` live flows are not yet tested end-to-end against the real API, `scripts/live-eval.ts` is not created, and `docs/live-eval-report.md` is not generated.
- **Live-mode screenshots missing:** EN (`1280x800` & `360x800` live chat, privacy notice, fallback) and HI (`360x800` live chat) screenshots were blocked by browser tool quota (`429`).
- **Tamil live mode hidden:** Intentionally hidden (`liveLanguages: ['en', 'hi']`) until native review of real transcripts.
- **Real Android phone test not done:** Physical device testing via Expo Go / development build is still pending.
- **Groq Zero Data Retention (ZDR):** Must be switched on in Groq Console Data Controls before any live trial.

## 1. Open `verify[]` & Source Verification Items by Scenario

### Live Mode (Distress Support)
- **Live chat acute-distress screen:** Verify Tele-MANAS national mental-health helpline `14416` and emergency number `112` wording, plus HI/TA distress keywords before public release.

### Automated Card Alert (`ai-caller-card-alert`)

- **Open `verify[]` item:** RBI, DoT, and CERT-In document the component risks separately. A primary source for the exact automated payment-alert and OTP sequence has not been confirmed. The exercise presents the sequence as fictional.
- **Tamil audio pending:** Keep Tamil captions only. A native reviewer must approve the script and voice before Tamil audio is generated. Review Hindi captions and clip pronunciation as well.
- **Audio licence and credit:** Locally rendered with Sarvam Bulbul v4 Flash on the project account. The screen identifies a fictional training simulation with an AI-generated voice. Preserve any provenance markers. Confirm the v4 Flash institutional and distribution terms, raw-file repository and web delivery, and applicable credits or notices before release. See [Bulbul notes](./bulbul-notes.md#output-rights-and-credits).
- **Physical Android audio QA pending:** Check tap to play, replay, the mute toggle during playback, leaving or backgrounding the call, and captions when audio cannot load.

### Additional scripted calls and messages

- **Policy refund call:** RBI warns about vishing for card details. The refund sequence is fictional.
- **Scholarship video call:** UGC warns about fake scholarships. The video and fee sequence is fictional.
- **Relative’s voice note:** DoT and Delhi Police warn about impersonation of relatives or friends for money. The family contribution is fictional.
- Apply the same audio licence and Android QA checks as for the Automated Card Alert. Tamil remains captions only.

### Original 6 Pilot Scenarios (`reveal.source.verificationNote`)
- **`scn_p1_ai_liveness`** (`careers`): Cite exact I4C / CyberDost bulletin date/number prior to public release.
- **`scn_p2_dating_cafe`** (`chats`): Reference specific Delhi/Mumbai/Bengaluru police press note & bill range figures before shipping.
- **`scn_p3_discord_qr`** (`chats`): Link local Indian Cyber Cell gaming/Discord bulletin if cited in workshops.
- **`scn_p4_bgmi_ncrp`** (`chats`): Confirm specific CFCFRMS Layer 1→2→3 lien circulars & high-court unfreeze guidelines prior to public release.
- **`scn_p5_dev_repo`** (`careers`): Reference CERT-In / NVD advisories for malicious VS Code tasks / npm postinstall lures if citing technical bulletins.
- **`scn_p6_predatory_journal`** (`campus`): Attach current UGC/AICTE circular links if shown in institutional workshops.

### 5 New Scenarios (`verify[]`)
- **`mule-account-rental`** (`campus`):
  1. Confirm exact threshold and local applicability of Pimpri-Chinchwad auto-FIR rule before citing numbers in workshops.
  2. Confirm typical commission amounts (e.g. ₹1,500–₹2,000 per transfer) against primary cybercrime advisories.
  3. Confirm phrasing and legal nuance of `"the account holder is usually the first person traced"` with legal/cyber-cell review.
- **`fake-echallan-apk`** (`bills`):
  - **Cleared (0 open items)**: Portal address `echallan.parivahan.gov.in` verified on 9 Dec 2026 against PIB Fact Check July 2026 advisory.
- **`fake-customer-care-remote-access`** (`bills`):
  1. Confirm sample electricity disconnection SMS wording and remote-support app examples against DISCOM / CyberDost advisories.
  2. Confirm no real electricity company name or phone number appears anywhere.
- **`whatsapp-ghost-pairing`** (`chats`):
  1. Confirm exact Maharashtra Cyber Police advisory wording for WhatsApp Ghost Pairing and photo-link lure examples.
  2. Confirm exact 8-character code format shown during WhatsApp phone-number Ghost Pairing.
- **`overseas-job-offer`** (`careers`, `sensitive`):
  1. Confirm the 2023 MEA recruiting agent service charge cap (Rs 30,000 + GST) before referencing any fee cap figure.

---

## 2. Draft Translations (`translationStatus: { hi: 'draft', ta: 'draft' }`)

All 15 track scenarios below remain marked `draft` for Hindi (`hi`) and Tamil (`ta`) pending native speaker review (see [translation-review.md](./translation-review.md)):
- `scn_p1_ai_liveness` (`careers`)
- `scn_p2_dating_cafe` (`chats`)
- `scn_p3_discord_qr` (`chats`)
- `scn_p4_bgmi_ncrp` (`chats`)
- `scn_p5_dev_repo` (`careers`)
- `scn_p6_predatory_journal` (`campus`)
- `mule-account-rental` (`campus`)
- `fake-echallan-apk` (`bills`)
- `fake-customer-care-remote-access` (`bills`)
- `ai-caller-card-alert` (`bills`)
- `scripted-policy-refund` (`bills`)
- `scripted-scholarship-video` (`campus`)
- `scripted-relative-voice-note` (`chats`)
- `whatsapp-ghost-pairing` (`chats`)
- `overseas-job-offer` (`careers`, `sensitive`)

---

## 3. Manual QA Steps (Web & Android, EN / हिन्दी / தமிழ்)
1. **Home**: Verify 5 tracks (`Chats, games & dating`, `Jobs & careers`, `Study & campus`, `Bills & fines`, `Everyday basics`) at desktop (`1280x800`) and narrow mobile (`360px`) in EN, HI, and TA — zero truncation, zero horizontal overflow, single Hero eyebrow, soft card shadows, `"Start here"` on first row only.
2. **Play & Replay**: Complete at least one scenario in each track and confirm 2 steps + replay variant randomization on retry (`score === 0`).
3. **Sensitive Guards (`overseas-job-offer`)**: Confirm no timer renders, `1930 (cybercrime.gov.in)` banner is visible on every step, and tapping `Skip / Exit` marks the scenario `"Skipped"` on `level-summary` and `summary` without counting as a fail or `0` against score.
4. **Trainer View (`ModalsHost`)**: Confirm every scenario's `sources[]` and `verify[]` render accurately inside Trainer view.
5. **Android Physical Device (Expo Go & Development Build)**:
   - Run `npx expo start` inside `scam-shield-expo/` and scan the QR code on a physical Android phone using **Expo Go** to verify Noto Sans Devanagari/Tamil font rendering, native shadow elevation, `ScrollView` ergonomics, and sensitive `Skip / Exit` flow on device.
   - Note: A **development build** (`npx expo run:android` or EAS dev client) is needed if Expo Go is not sufficient (for example, when custom native modules outside the Expo Go runtime are added).
