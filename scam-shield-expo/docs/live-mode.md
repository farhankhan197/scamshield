# Scam Shield Live Chat Mode

## Architecture
- **Frontend (`scam-shield-expo`)**:
  - Feature-flagged (`EXPO_PUBLIC_LIVE_MODE_ENABLED`, default `false`) and gated on `GET /api/health` + Trainer session toggle.
  - Sensitive scenarios (`intensity: 'sensitive'`) and Levels 1-9 never show live mode.
  - Client masks PII (`liveMasking.ts`) before sending to `/api/live-turn` while preserving the player's practice identity card values.
  - Player choices and actions are scored deterministically in code (`liveScoring.ts`), never by the LLM.
- **Serverless Proxy (`api/` + `server/`)**:
  - Deployed alongside the static Expo web export as Vercel Functions (`GET /api/health`, `POST /api/live-session`, `POST /api/live-turn`). The web app calls same-origin `/api` routes when `EXPO_PUBLIC_LIVE_API_URL` is empty; native builds should set it to the deployed API origin.
  - Uses **Upstash Redis** (`UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`) via HTTP REST for shared per-IP (30 req / 10 min), per-session (10 turns), in-flight lock, and global daily cap (`DAILY_LIVE_CAP`) counters. Fails closed (`503 live_unavailable`) if Redis is unconfigured or unreachable.
  - `POST /api/live-session` issues a 30-minute HMAC-SHA256 signed session token (`SESSION_SIGNING_SECRET`) and validates the `Origin` header (`ALLOWED_ORIGINS`) for web requests. **Security note:** the session token + `Origin` check is a speed bump against casual scraping, not real authentication.

## Environment Variables
### Client (Expo)
- `EXPO_PUBLIC_LIVE_MODE_ENABLED`: `'true'` to enable live mode checks (default off).
- `EXPO_PUBLIC_LIVE_API_URL`: Optional API origin. Leave unset for the Vercel hosted web app (same-origin `/api`); set to the deployed API origin for native builds.

### Server (Vercel)
- `GROQ_API_KEY`: Groq API key (never in client code or repo).
- `GROQ_MODEL`: Optional model override. Defaults to `openai/gpt-oss-20b`.
- `UPSTASH_REDIS_REST_URL` & `UPSTASH_REDIS_REST_TOKEN`: Upstash Redis REST credentials.
- `SESSION_SIGNING_SECRET`: Random secret for HMAC-SHA256 session tokens.
- `ALLOWED_ORIGINS`: Optional comma-separated override for CORS and `Origin` checks. The Vercel API defaults to `https://scamshield.farhankhan.site`.
- `DAILY_LIVE_CAP`: Global daily request cap (returns `503 live_unavailable` when exceeded).
- `LIVE_MODE_ENABLED`: Set `'false'` to immediately disable live mode server-wide.
- `LIVE_MODE_SERVER_ENABLED`: Set `'true'` to enable live API routes (default off).

### Vercel project setup
- Keep the project root at the repository root so Vercel can discover `api/` and `vercel.json`.
- Add `GROQ_API_KEY` as a server-only Vercel environment variable. Do not use an `EXPO_PUBLIC_` name for secrets.
- The Vercel build enables live-mode checks unless `EXPO_PUBLIC_LIVE_MODE_ENABLED=false` is set. Set `LIVE_MODE_SERVER_ENABLED=true` to enable the server endpoints.
- Configure `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, and `SESSION_SIGNING_SECRET`. The rate-limit store fails closed without Upstash. Include the deployed web origin if you override `ALLOWED_ORIGINS`.

## Privacy Notice Text (For Review)
> **Live AI practice notice**
> Your messages in this mode are sent to an AI service to generate the scammer replies. Use only the made-up details on your practice card below. Nothing is saved on our server, and you can switch to the scripted version anytime.

- **What is sent:** Only the scenario ID, language, masked conversation turns, and your masked message (real-looking Aadhaar, phone, card, email, and UPI values are replaced client-side before sending).
- **What our server does not log:** Message bodies, player text, and AI replies are never logged or stored. Server logs contain only status, latency, token counts, and error types.
- **Groq retention setting:** With **Zero Data Retention (ZDR)** enabled in Groq Console Data Controls, Groq does not retain API inputs/outputs and does not train on API traffic by contract.

## Adding or Disabling Live Mode
- To add a new live scenario: add a `LiveScenarioSpec` entry in `scam-shield-expo/src/data/liveSpecs.ts` and link `liveSpecId` on the non-sensitive scripted scenario in `scenarios.ts`.
- To turn off live mode: toggle it off in Trainer view for the current session, set `LIVE_MODE_ENABLED=false` on Vercel, or set `EXPO_PUBLIC_LIVE_MODE_ENABLED=false` for the next web build.
