# Sarvam Bulbul research and caller proposal

Checked 11 December 2026. The supplied [v4 guide](https://docs.sarvam.ai/api/api-guides-tutorials/text-to-speech/best-practice-guide-for-bulbul-v-4-flash) and [REST guide](https://docs.sarvam.ai/api-reference-docs/api-guides-tutorials/text-to-speech/rest-api) load via redirects. The [model index](https://docs.sarvam.ai/api/api-guides-tutorials/models.md), [pricing](https://docs.sarvam.ai/api/getting-started/pricing), and [Terms of Service](https://www.sarvam.ai/terms-of-service) loaded. The linked [v3 guide](https://docs.sarvam.ai/api/api-guides-tutorials/text-to-speech/bulbul-v3-best-practices) loaded as HTML after its Markdown URL failed.

## Model choice

| | Bulbul v4 Flash | Bulbul v3 |
| --- | --- | --- |
| Model ID | `bulbul:v4-flash` | `bulbul:v3` (API default) |
| Voices | 200+ language and style personas (224 IDs in the v4 guide) | 37 named speakers |
| Languages | 11, with dedicated personas for 9, including English, Hindi, and Tamil. Malayalam and Odia use other personas. | Same 11 language codes. Audition a suitable named speaker. |
| Pay as you go | ₹2 per 1,000 characters | ₹3 per 1,000 characters |
| Limits | 2,500 characters per REST request, 3,500 for HTTP streaming, 2,500 per WebSocket message | Same |

Sources: [Bulbul model details](https://docs.sarvam.ai/api/api-guides-tutorials/models/bulbul), [voice catalog](https://docs.sarvam.ai/api/api-guides-tutorials/text-to-speech/voices), [pricing and rate limits](https://docs.sarvam.ai/api/getting-started/pricing).

Use v4 Flash over REST for the audition because it has more style choices and lower per-character pricing. Audition neutral `customer` and `banking` presets. Pick the final voice after listening in each language.

## REST contract

Send JSON in `POST https://api.sarvam.ai/text-to-speech` with the `api-subscription-key` header. Decode `audios[0]` from base64 and save it with the matching file extension. The response also provides `request_id`. [REST guide](https://docs.sarvam.ai/api/api-guides-tutorials/text-to-speech/rest-api) · [Endpoint reference](https://docs.sarvam.ai/api-reference/text-to-speech/convert)

| Parameter | REST values and defaults |
| --- | --- |
| `text` | Required, 1 to 2,500 characters. Render one complete utterance per request. |
| `language_code` | Required. Use `en-IN`, `hi-IN`, or `ta-IN`. Also accepts `bn-IN`, `gu-IN`, `kn-IN`, `ml-IN`, `mr-IN`, `od-IN`, `pa-IN`, `te-IN`. |
| `model`, `speaker` | Set both explicitly. v4 Flash expects a persona ID such as `simran_en_customer` (default `shubh_enhi_ads`). v3 expects a short name (default `shubh`). |
| `pace`, `temperature` | Pace 0.5–2.0, default 1.0. Temperature 0.01–1.0, default 0.6. |
| `pitch`, `loudness` | Pitch −0.5 to 0.5, default 0.0. Loudness 0.1–2.5, default 1.0. |
| `speech_sample_rate` | 8,000, 16,000, 22,050 (default), 24,000, 32,000, 44,100, or 48,000 Hz. |
| `output_audio_codec` | `wav` (default), `mp3`, `aac`, `flac`, `linear16`, `mulaw`, `alaw`, or `opus`. Opus requires 8, 16, 24, or 48 kHz. |
| `enable_preprocessing`, `dict_id` | Preprocessing defaults to false. Turn it on for currency, dates, and other numeric entities. Optional dictionary ID controls specific pronunciations. |

The current pricing table lists 150 / 200 / 1,000 / 4,000 requests per minute on Pay as you go / Pro / Growth / Business respectively for both models over REST and HTTP streaming. Check the account's Dashboard → Rate Limits before a batch. A `429` calls for bounded backoff. A `402` means insufficient credits and should stop the render. [Pricing and rate limits](https://docs.sarvam.ai/api/getting-started/pricing)

## Preparing the lines

- English uses Latin script, Hindi uses Devanagari, and Tamil uses Tamil script. Keep naturally mixed English words in Latin script. For Hinglish try an `enhi` persona with `hi-IN` so normalization has the intended language context.
- Sarvam recommends preprocessing for amounts such as `₹5,00,000`, dates, and numbers. Keep all variant amounts and masked numbers on screen for this scenario. If a fixed digit sequence ever needs to be read one digit at a time, write out its intended reading and audition it.
- Keep OTP, UPI, and KYC recognizable in captions. Test how the chosen persona pronounces them. Use the pronunciation dictionary for consistent letter-by-letter readings if needed. Keep domains on screen only. If a future `.example` domain must be spoken, script its intended reading, including “dot”, and verify by ear.
- Use short sentences, commas for brief pauses, and a period or Indic danda for a full stop. Split clips at sentence boundaries. The v4 guide does not support SSML.
- Start around normal pace (1.0), neutral pitch (0), standard loudness (1), and default temperature (0.6). The guide suggests 1.1–1.2 for professional IVR, but compare for clarity before using a faster read. Use clean audio and check captions and playback on phone speakers before adding any effects.

Sources: [v4 writing and tuning guide](https://docs.sarvam.ai/api/api-guides-tutorials/text-to-speech/best-practices), [pronunciation dictionaries](https://docs.sarvam.ai/api/api-guides-tutorials/text-to-speech/pronunciation-dictionary).

## Output rights and credits

Sarvam's [licensing guide](https://docs.sarvam.ai/api/getting-started/commercial-licensing) describes in-product use of exported TTS generated on the account while credits are consumed, including verified signup credits (₹100). It describes no separate production purchase. The [EULA](https://www.sarvam.ai/eula) assigns output rights subject to its terms. For institutional or commercial shipment, document the generating account and applicable terms. The licensing examples name v3, so confirm v4 Flash and the intended distribution before shipping.

The [Terms of Service](https://www.sarvam.ai/terms-of-service) restrict standalone audio distribution and deceptive presentation, and prohibit removing Sarvam provenance markers. Put “Training simulation · AI-generated voice” on the practice screen. Use stock synthetic presets and fictional actors. No mandatory “Powered by Sarvam” credit was found in the pages reviewed. Check applicable product terms before release and confirm how bundled web assets and raw audio in a public repository are treated. Keep audition files local for review.

## Proposed scenario: The automated card alert

Track: **Bills & fines** (`bills`). The premise is a suspicious card payment rather than an unpaid bill. It fits alongside the track's other payment-related impersonation scenarios, so no new track is needed. Scenario ID: `ai-caller-card-alert`.

1. A calm automated caller claims there is a card payment to review. The simulated caller ID includes a fictional bank label and masked number. Choices: hang up and open the bank app to verify, hang up without checking, or press the simulated key to continue.
2. The same voice asks for the OTP. Choices: hang up and use the number on the card or in the official app, hang up without verifying, or choose the simulated share-code option. No real keypad action, typed code, app install, or outgoing call is needed.

Inspectable clues: caller ID does not authenticate the caller, the call tries to keep the player inside its own menu, and the incoming caller asks for a private code. The reveal explains that a natural voice can be generated and caller IDs can be falsified. Use independent contact and keep OTP, PIN, and CVV private. Put 1930 and cybercrime.gov.in only in the real-world help after play.

| Existing call scenario checked | What distinguishes the proposal |
| --- | --- |
| `scn_3_kyc_otp` (L2) | Closest overlap: a fake bank desk seeks an OTP after KYC bait. This starts with a polished automated transaction alert and apparently trustworthy caller ID. |
| `scn_7_voice_clone` (L3) | Family voice imitation and a money request. This uses a stock synthetic voice in a generic service role. |
| `scn_8_digital_arrest` (L3) | Police-style video and isolation. The card alert uses no legal threats or real official. |
| `scn_11_seo_custcare` (L4) | Player calls a number found by search and is asked to screen-share. This is an incoming call. |
| `scn_18_trai_ivr_block` (L6) | Telecom suspension IVR and handoff to an impersonator. This keeps the same calm automated voice and focuses on independently checking the payment. |
| `scn_27_deepfake_director_meet` (L9) | Deepfake executive video meeting. This voice represents a fictional service, with no identifiable person. |
| `fake-customer-care-remote-access` (Bills & fines) | Utility cutoff and remote app installation. A courier or telecom option would also overlap with the existing parcel and IVR stories. The careers track already has AI screening bait. |

Evidence: [RBI Be(A)ware, vishing calls](https://www.rbi.org.in/commonman/Upload/english/Content/PDFs/English%20BEAWARE.pdf#page=7) documents impersonation and transaction-blocking pretexts used to request confidential information. [CERT-In's awareness booklet](https://www.csk.gov.in/documents/CERT-In%20NCSAM%20Book_20231002_182603_0000.pdf#page=5) recommends using official contact details. [DoT on spoofed caller IDs](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2087644&lang=2&reg=48) and [CERT-In's AI threat advisory](https://www.cert-in.org.in/s2cMainServlet?VLCODE=CIAD-2026-0020&pageid=PUBVLNOTES02) support the voice and identity lessons. [I4C reporting information](https://mrm-ncrp.mha.gov.in/restoration/) lists the real help routes. The two-step call is a fictional combination of these patterns.

## Draft clips and budget

| Step | English | Hindi draft | Tamil draft, captions only |
| --- | --- | --- | --- |
| `alert` | This is an automated card security alert. We noticed a payment you may not recognize. Press one to review it. | यह एक automated card security alert है। हमें एक ऐसा payment दिखा जिसे शायद आप न पहचानें। इसे देखने के लिए एक दबाएँ। | இது தானியங்கி அட்டைப் பாதுகாப்பு அறிவிப்பு. உங்களுக்குத் தெரியாத ஒரு பணப்பரிவர்த்தனை இருக்கலாம். அதைச் சரிபார்க்க ஒன்றை அழுத்துங்கள். |
| `verify` | Please read the one-time code from the message you just received. | अभी आए message में दिया गया OTP पढ़कर बताइए। | இப்போது வந்த செய்தியில் உள்ள ஒருமுறை குறியீட்டைப் படித்துச் சொல்லுங்கள். |
| Characters | 109 + 65 = **174** | 115 + 44 = **159** | 133 + 72 = **205** |

Count Unicode code points in the exact draft lines, including punctuation and spaces. English and Hindi total **333 characters**. At the 11 December 2026 pay-as-you-go rate of ₹2/1,000, estimated v4 Flash generation is **₹0.666 (about ₹0.67)** for one pass, before any applicable taxes. v3 would be ₹0.999 at ₹3/1,000. The audition is a separate budget. Phase 0 spend is ₹0.

Replay changes the fictional bank shown, masked caller ID, and on-screen payment amount. Both steps reuse the same captions and audio IDs. Extra variant characters: **0**.

## Later file and asset plan

- Phase 1: `scripts/tts-render.mjs`, a JSON audition script, local `docs/audition/index.html` and clips, and tests for cache, budget, dry run, and secret scanning. Extend the existing scan in `tests/live.test.ts` only as test coverage and include the render script path. Report any match by file, never by value.
- Phase 2: `src/data/scenarios.ts`, `scenarios.schema.ts`, and `tracks.ts`. Reuse the dark call view from `src/components/FakeScreenRenderer.tsx` with a data-driven caption and inspectable regions. Add a small `CallerAudioPlayer.tsx` using the installed `expo-audio`, a static clip map, locale labels in `src/i18n/strings.ts`, validation tests, and `docs/release-checklist.md`.
- Within the Expo app, store source lines and the hash manifest in `assets/audio/ai-caller-card-alert/`, with `en/{alert,verify}.mp3` and `hi/{alert,verify}.mp3` alongside them. Use 24 kHz MP3. Target under 3 MB total and cap each of the four launch clips at 500 KiB. Tamil captions ship first. Playback is opt-in, respects mute, and stops when leaving the screen.

## Not stated in the docs / open questions

- Sarvam's REST pages do not specify Unicode counting semantics for combining marks, a REST MP3 bitrate setting, or guaranteed pronunciation of OTP/UPI/KYC or URLs. Compare provider billing with the local count. Check file sizes and listen before release.
- Confirm account/product terms for v4 Flash embedded institutional use and redistribution of raw files. Check any applicable credit or tool-specific provenance requirements. Keep unconfirmed claims out of learner-facing text.
- The sources establish vishing, caller ID spoofing, and convincing AI speech separately. They do not establish that this exact two-stage prompt was observed or how common it is. Treat it as a fictional exercise.
- Phase 0 stops for scenario approval. Voice selection and native Tamil review are separate. The requested Phase 1 Tamil audition and final Tamil hold need explicit coordination before generating any Tamil sample.
