# DESIGN.md - Scam Shield (Humanized Civic Design)

## Human Anchor
A practical, sharp-eyed colleague leaning over your desk to show you the real scam messages landing on phones across India this week — calm, plain-spoken, never preachy, and built for budget Android phones and shared workshop laptops across English, Hindi, and Tamil.

## Palette (`src/theme/tokens.css` & `src/theme/tokens.ts`)
- **Dominant Hero Surface:** `#16233B` (Deep Ink-Blue) with `#FAF8F4` warm white ink
- **Canvas & Cards:** `#F7F3EB` warm paper ground, `#FFFFFF` card surface, `#EFEAE0` quiet inset/locked surface, `#DCD4C6` hairlines
- **Primary Text Ink:** `#18202C` (tinted dark ink), `#525A66` muted slate
- **Primary Brand Accent (CTAs & focus only):** `#F29F05` Saffron-Marigold with `#18202C` ink (9.8:1 contrast) and `#9E6302` press lip
- **Signal Pair (feedback only):** `#1E7E45` green (`#EAF6EE` bg) for safe calls; `#C62828` crimson (`#FDECEC` bg) for traps; `#8A5A00` amber (`#FFF6DF` bg) for close calls & countdown warnings

## Depth & Radii
- **Static containers:** Soft tinted shadow (`0 4px 16px rgba(22, 35, 59, 0.07)`) + `1px solid #DCD4C6`, `12px` radius, zero colored top bars or thick outlines.
- **Interactive CTAs:** `2px solid #18202C` + `3px` hard offset bottom lip that depresses `2px` on tap; `999px` pill reserved for primary actions (`8px` on secondary buttons/chips).

## Typography
- **Display:** `Noto Serif` / `Noto Serif Devanagari` / `Noto Serif Tamil` (`700`) — clean weight contrast with zero text-shadow.
- **Body:** `Noto Sans` / `Noto Sans Devanagari` / `Noto Sans Tamil` (`400`, `600`, `700`), sentence case everywhere.

## Structural Restraint
- **Home Hero:** Live simulated BharatPost courier SMS artifact paired with the primary Start action.
- **Zero Gamification Theatre:** Progress meters, rank titles, and star ratings remain hidden on first visit until the learner has completed at least one scenario.
- **Quiet Utilities:** Single shield emblem in the header; compact corner `EN / हिन्दी / தமிழ்` switcher; subtle Sound icon toggle; plain-text `"Trainer view"` button; high-contrast `1930 · cybercrime.gov.in` helpline footer.

## Motion
- **Route and language changes:** A short shared fade with a 4px settle keeps screen changes connected on Android and web.
- **Control feedback:** Interactive buttons scale to 0.975 while pressed and return in 120ms; the language selection fades between active states.
- **Motion boundary:** Animate route changes and direct interaction feedback only; keep content and cards still unless their state change needs feedback.
- **Accessibility:** Follow the system reduced-motion preference and the in-app reduced-motion setting; remove movement when either requests it.

## Changelog
- **2026-12-11:** Added restrained cross-platform route, language, and press feedback. No decorative loops or section choreography.
