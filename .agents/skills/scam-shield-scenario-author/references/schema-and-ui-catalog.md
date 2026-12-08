# Scenario Schema, Tokens & Fake Screen Catalog

Reference for `scam-shield-expo/src/data/scenarios.schema.ts` and `FakeScreen` UI templates.

---

## 1. Required `Scenario` Fields

Every object in `SCENARIOS` must satisfy `Scenario` and pass `validateScenarios()`:

| Field | Type / Rule | Notes |
| :--- | :--- | :--- |
| `id` | `string` | Unique snake_case ID, e.g., `scn_10_tax_refund` |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6 \| 7 \| 8 \| 9` (or updated `LevelNumber`) | Controls level assignment |
| `learningObjective` | `LocalizedText` | 1 short sentence describing the instinct taught |
| `courseModule` | `'1.1'..'1.3' \| '2.1'..'2.6' \| '3.1'..'8.3'` | Validated against `validModules` in `scenarios.schema.ts` |
| `channel` | `'browser' \| 'sms' \| 'whatsapp' \| 'email' \| 'call' \| 'video_call'` | Icon/channel metadata |
| `timedSeconds` | `number` (optional) | Required pattern for Level 3 stress/urgency scenarios (e.g., `45`–`60`) |
| `deviceVariants` | `Record<'android' \| 'iphone' \| 'tablet' \| 'laptop', { contextLabel, headerTitle }>` | Adapts frame subtitle across devices |
| `base` & `variant` | `ScenarioVariantPack` | `{ brand, offer: LocalizedText, url, amount, sender, person: LocalizedText }` |
| `startStep` | `string` | Key present inside `steps` |
| `steps` | `Record<string, ScenarioStep>` | Multi-step graph (`uiType`, `prompt`, `inspectables`, `choices`) |
| `redFlags` | `ScenarioRedFlag[]` (>= 2) | Each references a valid `stepId`, `regionKey`, `fallbackRegion` (`0..100` %), `title`, `explanation` |
| `reveal` | `ScenarioReveal` | `giveaways` (2–3 items), `nextTime` (1 line), `source: { type, label }` |

---

## 2. Token Interpolation (`renderScnText`)

Place these exact placeholders inside any `LocalizedText` string (including `prompts`, `inspectables`, `choices`, `outcomes`, `redFlags`, and `reveal`):

- `{{brand}}` — Fake company/bank/courier (`base.brand` / `variant.brand`)
- `{{offer}}` — Offer/pretext text (`base.offer` / `variant.offer`)
- `{{url}}` — Phishing domain/link (`base.url` / `variant.url`)
- `{{amount}}` — Rupee amount (`base.amount` / `variant.amount`)
- `{{sender}}` — SMS header, handle, or caller number (`base.sender` / `variant.sender`)
- `{{person}}` — Persona or target greeting (`base.person` / `variant.person`)

Keep `base` and `variant` meaningfully different (different fictional brand, amount, sender, URL, persona) so a retry genuinely tests **pattern recognition** rather than memorization.

---

## 3. Built-in `ScreenUIType` Templates & `regionKey` Hotspots

When authoring a **data-only** scenario (Option A), pick a `uiType` whose layout and clickable `regionKey` hotspots match your story. Below are the 53 existing templates and the `regionKey` strings they render:

| `uiType` | Visual Scene | Device Adaptation | Supported `regionKey`s |
| :--- | :--- | :--- | :--- |
| `browser_ad` | News/prize pop-up or mobile promo SMS | Phone renders promo SMS; Tablet/Laptop renders browser address bar + ad card | `rf_1_bait`, `rf_1_url` |
| `fake_login` | Branded login page asking email + password | Browser frame with warning URL bar + form | `rf_1_url`, `rf_1_form` |
| `sms_thread` | Government/Bank/Courier SMS thread | SMS header + single/multi bubble with clickable link | `rf_2_sender`, `rf_2_shortlink` (or `rf_3_threat`, `rf_3_num`) |
| `payment_form` | Small-fee address/kyc update payment page | URL bar + card/UPI form asking small fee | `rf_2_shortlink`, `rf_2_fee` |
| `fake_otp_call` | Live/incoming support call asking OTP | Call UI + transcript bubble | `rf_3_num`, `rf_3_otp` |
| `whatsapp_chat` | WhatsApp message from new/unfamiliar number | WhatsApp header + unknown contact banner + chat bubble | `rf_4_newnum`, `rf_4_cantcall` |
| `whatsapp_chat_2` | WhatsApp follow-up pushing urgent voucher/gift card request | Chat continuation pressing for immediate purchase/code | `rf_4_cantcall`, `rf_4_giftcard` |
| `whatsapp_apk` | WhatsApp message delivering a `.apk` attachment | Chat bubble with downloadable APK file card | `rf_5_apk` |
| `apk_install` | Android/mobile system permission dialog for sideloaded app | Install modal requesting SMS/Accessibility/Screen control | `rf_5_apk`, `rf_5_perms` |
| `whatsapp_job` | WhatsApp part-time task/rating job pitch | Chat with daily-income pitch | `rf_6_easy`, `rf_6_bait` |
| `whatsapp_job_paid` | Job escalation: "small payout received, now deposit fee" | Wallet/task summary demanding prepaid deposit | `rf_6_bait`, `rf_6_fee` |
| `voice_call` | Cloned-voice call screen with animated waveform + captions | Incoming/active call frame + caption transcript box | `rf_7_num`, `rf_7_upi` |
| `voice_call_2` | Follow-up voice call dodging verification questions | Active call + pressured deflection captions | `rf_7_dodge`, `rf_7_upi` |
| `video_arrest` | Authority video call with fake official badge & warrant notice | Split/video call frame + fake notice badge | `rf_8_illegal`, `rf_8_isolation` |
| `video_arrest_2` | Escalated "digital arrest" video call demanding escrow transfer | Active call demanding "stay on camera, transfer to RBI/escrow" | `rf_8_isolation`, `rf_8_escrow` |
| `marketplace_chat` | Buyer/seller marketplace chat sending QR/collect request | Listing chat + "scan QR to receive money" prompt | `rf_9_trust`, `rf_9_pin_receive` |
| `upi_qr_pay` | UPI QR scan confirmation showing PAY + UPI PIN prompt | UPI screen warning you are **sending** `{{amount}}` | `rf_9_pin_receive`, `rf_9_paying` |
| `wa_web_shared` | Browser showing WhatsApp Web logged-in on shared lab PC | Browser bar + active session card | `rf_10_keep_signed` |
| `wa_colleague_spoof` | Hijacked chat bubble from own account + colleague callback | WhatsApp chat frame | `rf_10_colleague_req` |
| `search_results_spoof` | Sponsored search snippet with SEO domain & mobile number | Search bar + sponsored result + phone card | `rf_11_ad_domain`, `rf_11_mobile_support` |
| `support_screenshare_call` | Fake helpline call requesting QuickSupport & ₹1 UPI PIN | Call UI + caption box | `rf_11_screenshare` |
| `booking_portal_fake` | Non-`.gov.in` booking portal + Suspect Search blank alert | Browser bar + Suspect Search status note | `rf_12_non_gov_url`, `rf_12_suspect_clean` |
| `upi_collect_booking` | Checkout sending booking fee to personal UPI handle | Checkout frame + personal handle card | `rf_12_personal_upi` |
| `telegram_stock_group` | VIP trading group promising returns + sideload link | Group chat + external app card | `rf_13_guaranteed`, `rf_13_sideload_broker` |
| `fake_trading_app` | Mock broker dashboard locking withdrawal for tax fee | Dark terminal + locked withdrawal card | `rf_13_unlock_tax` |
| `email_zip_attachment` | Spoofed audit email attaching `.zip` archive | Email header + ZIP attachment card | `rf_14_spoof_domain`, `rf_14_zip_file` |
| `zip_security_warning` | OS warning for executable/APK inside ZIP | System security alert dialog | `rf_14_exec_inside` |
| `mule_offer_chat` | Commission pitch to rent savings account / Udyam ID | Messaging chat bubbles | `rf_15_passive_rent`, `rf_15_udyam_ask` |
| `mule_freeze_notice` | 1930 / NCRP nationwide bank freeze consequence alert | Alert modal showing PAN-linked freeze risk | `rf_15_freeze_law` |
| `ghost_pair_msg` | Photo/video curiosity link sent by hijacked contact | WhatsApp chat frame | `rf_16_link_bait` |
| `ghost_pair_code` | Fake verification screen showing 8-char device pairing code | Browser bar + code modal | `rf_16_pair_code` |
| `ussd_sms_prompt` | Courier/bank SMS asking user to dial `*21*` / `*401#` | SMS alert bubble | `rf_17_ussd_code` |
| `ussd_dialer` | Dialer holding `*21*<number>#` forwarding command | Dialer preview card | `rf_17_call_forward` |
| `trai_ivr_call` | Automated robocall threatening 2-hr SIM block (`Press 9`) | Voice wave + IVR captions | `rf_18_ivr_threat`, `rf_18_press_nine` |
| `trai_officer_chat` | Fake telecom officer demanding Aadhaar + clearance bond | Call card + caption notice | `rf_18_fake_badge` |
| `esim_upgrade_sms` | Unsolicited 5G / eSIM verification SMS link | SMS thread frame | `rf_19_esim_link` |
| `sim_no_service` | Sudden `"No Service"` drop + Wi-Fi bank OTP emails | Signal banner + OTP card | `rf_19_no_signal`, `rf_19_alert_drain` |
| `wrong_upi_sms` | Bank credit alert from personal mobile + panic refund request | SMS header + caller box | `rf_20_spoof_credit`, `rf_20_panic_refund` |
| `wrong_upi_passbook` | Official bank ledger confirming ₹0 credit received | Passbook verification card | `rf_20_no_entry` |
| `autopay_offer_screen` | ₹1 cashback setup offer bait page | Browser + promo banner | `rf_21_one_rupee` |
| `upi_autopay_pin` | UPI PIN request hiding recurring monthly mandate cap | UPI sheet + PIN dots | `rf_21_mandate_fine` |
| `quishing_poster` | Café/parking QR poster showing pasted overlay sticker & preview URL | QR sticker card + URL bar | `rf_22_pasted_sticker`, `rf_22_odd_domain` |
| `quishing_checkout` | Card + CVV + OTP harvest form opened by tampered QR | Browser bar + card inputs | `rf_22_card_harvest` |
| `wedding_apk_chat` | Familiar contact sending `*.apk` wedding/alumni invite | WhatsApp attachment card | `rf_23_apk_invite` |
| `wedding_apk_perms` | Android installer requesting SMS, Contacts & Hide Icon | Permissions alert modal | `rf_23_perms` |
| `utility_cutoff_sms` | Urgent 9:30 PM cutoff SMS from personal number + APK | SMS header + threat bubble | `rf_24_personal_num`, `rf_24_cutoff_threat` |
| `utility_apk_perms` | Sideloaded smart-meter APK demanding SMS & screen control | Permissions alert modal | `rf_24_meter_apk` |
| `reward_expiry_sms` | Urgent midnight Reward Points / FASTag expiry SMS | SMS thread frame | `rf_25_short_domain` |
| `card_cvv_phish` | Fake issuer form harvesting Card + CVV + OTP | Browser bar + card inputs | `rf_25_cvv_otp` |
| `grant_letter_email` | Forged IIT/DRDO grant pre-approval email with spoof domain | Mail header + notice box | `rf_26_sender_domain` |
| `grant_deposit_invoice` | Proforma invoice demanding upfront grant clearance deposit | Invoice modal card | `rf_26_upfront_fee` |
| `deepfake_meet_call` | Glitchy executive video meeting blaming audio lag & pointing to chat | Video meet card + captions | `rf_27_glitch_cam`, `rf_27_audio_excuse` |
| `deepfake_meet_chat` | In-meeting chat demanding confidential transfer to new A/C | Meet chat sidebar card | `rf_27_bank_change` |

> **Important:** If your new scenario needs text or UI regions that differ substantially from the built-in template text, follow **Option B** in `SKILL.md` and create a dedicated `ScreenUIType` instead of forcing mismatched UI copy.

---

## 4. `validateScenarios()` Rules Summary

Your scenario will throw during tests or app boot if any check fails:
- Missing any required top-level key (`id`, `level`, `learningObjective`, `courseModule`, `channel`, `deviceVariants`, `startStep`, `steps`, `redFlags`, `reveal`, `variant`).
- `courseModule` not in `validModules`.
- `startStep` missing from `steps`.
- Any step with fewer than 3 or more than 4 `choices`.
- Any choice with a non-null `nextStep` that does not exist in `steps`.
- Any terminal choice (`nextStep: null`) missing `outcome.score` in `{0, 1, 2}`.
- Fewer than 2 `redFlags`, or any `redFlag.stepId` missing from `steps`.
