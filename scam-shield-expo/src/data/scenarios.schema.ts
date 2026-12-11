import type { LanguageCode } from '../i18n/types';

export type DeviceType = 'android' | 'iphone' | 'tablet' | 'laptop';
export type LevelNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
export type TrackId = 'chats' | 'careers' | 'campus' | 'bills' | 'basics';
export type PressureType =
  | 'urgency'
  | 'fear'
  | 'greed'
  | 'romance'
  | 'authority'
  | 'shame';
export type ScenarioIntensity = 'normal' | 'sensitive';
export type TranslationState = 'draft' | 'reviewed';
export type ChannelType =
  | 'browser'
  | 'sms'
  | 'whatsapp'
  | 'email'
  | 'call'
  | 'video_call'
  | 'social'
  | 'dating'
  | 'discord'
  | 'repo'
  | 'remote_app';
export type ScoreTier = 0 | 1 | 2;
export type ActionType = 'safe' | 'cautious' | 'risky' | 'trap';

export type ScreenUIType =
  | 'browser_ad'
  | 'fake_login'
  | 'sms_thread'
  | 'payment_form'
  | 'fake_otp_call'
  | 'automated_card_call'
  | 'scripted_voice_scene'
  | 'whatsapp_chat'
  | 'whatsapp_chat_2'
  | 'whatsapp_apk'
  | 'apk_install'
  | 'whatsapp_job'
  | 'whatsapp_job_paid'
  | 'voice_call'
  | 'voice_call_2'
  | 'video_arrest'
  | 'video_arrest_2'
  | 'marketplace_chat'
  | 'upi_qr_pay'
  | 'wa_web_shared'
  | 'wa_colleague_spoof'
  | 'search_results_spoof'
  | 'support_screenshare_call'
  | 'booking_portal_fake'
  | 'upi_collect_booking'
  | 'telegram_stock_group'
  | 'fake_trading_app'
  | 'email_zip_attachment'
  | 'zip_security_warning'
  | 'mule_offer_chat'
  | 'mule_freeze_notice'
  | 'ghost_pair_msg'
  | 'ghost_pair_code'
  | 'ussd_sms_prompt'
  | 'ussd_dialer'
  | 'trai_ivr_call'
  | 'trai_officer_chat'
  | 'esim_upgrade_sms'
  | 'sim_no_service'
  | 'wrong_upi_sms'
  | 'wrong_upi_passbook'
  | 'autopay_offer_screen'
  | 'upi_autopay_pin'
  | 'quishing_poster'
  | 'quishing_checkout'
  | 'wedding_apk_chat'
  | 'wedding_apk_perms'
  | 'utility_cutoff_sms'
  | 'utility_apk_perms'
  | 'reward_expiry_sms'
  | 'card_cvv_phish'
  | 'grant_letter_email'
  | 'grant_deposit_invoice'
  | 'deepfake_meet_call'
  | 'deepfake_meet_chat'
  | 'linkedin_internship_dm'
  | 'ai_liveness_camera_prompt'
  | 'dating_venue_insistence'
  | 'cafe_bill_coercion'
  | 'discord_accidental_report_dm'
  | 'discord_qr_login_approval'
  | 'insta_gaming_trade_dm'
  | 'upi_credit_ncrp_notice'
  | 'dev_linkedin_repo_dm'
  | 'repo_package_viewer'
  | 'predatory_journal_email'
  | 'journal_apc_invoice'
  | 'mule_rental_dm'
  | 'mule_rental_credit_alert'
  | 'echallan_wa_apk'
  | 'echallan_apk_install'
  | 'care_cutoff_sms'
  | 'care_remote_app'
  | 'ghost_pair_dm'
  | 'ghost_pair_prompt'
  | 'overseas_job_post'
  | 'overseas_job_upi';

export interface LocalizedText {
  en: string;
  hi: string;
  ta: string;
}

export interface DeviceVariantInfo {
  contextLabel: string;
  headerTitle: string;
}

export interface ScenarioVariantPack {
  brand: string;
  offer: LocalizedText;
  url: string;
  amount: string;
  sender: string;
  person: LocalizedText;
}

export interface InspectableClue {
  id: string;
  flagId: string;
  label: LocalizedText;
  detail: LocalizedText;
}

export interface ScenarioOutcome {
  score: ScoreTier;
  freezeStep: string;
  summary: LocalizedText | string;
  timedOut?: boolean;
}

export interface ScenarioChoice {
  id: string;
  label: LocalizedText;
  actionType: ActionType;
  nextStep: string | null;
  outcome?: ScenarioOutcome;
}

export interface ScenarioStep {
  uiType: ScreenUIType;
  prompt: LocalizedText;
  audio?: { id: string; caption: LocalizedText };
  inspectables?: InspectableClue[];
  choices: ScenarioChoice[];
}

export interface FallbackRegion {
  top: number;
  left: number;
  width: number;
  height: number;
}

export interface ScenarioRedFlag {
  id: string;
  stepId: string;
  regionKey: string;
  fallbackRegion: FallbackRegion;
  title: LocalizedText;
  explanation: LocalizedText;
}

export interface ScenarioReveal {
  giveaways: LocalizedText[];
  nextTime: LocalizedText;
  source: {
    type: string;
    label: LocalizedText;
    verificationNote?: LocalizedText;
  };
}

export interface Scenario {
  id: string;
  level?: LevelNumber;
  trackId?: TrackId;
  liveSpecId?: string;
  teaser?: LocalizedText;
  learningObjective: LocalizedText;
  courseModule: string;
  channel: ChannelType;
  pressure?: PressureType;
  intensity?: ScenarioIntensity;
  translationStatus?: {
    hi: TranslationState;
    ta: TranslationState;
  };
  timedSeconds?: number;
  safeSteps?: LocalizedText[];
  reportTo?: LocalizedText[];
  sources?: string[];
  verify?: string[];
  deviceVariants: Record<DeviceType, DeviceVariantInfo>;
  base: ScenarioVariantPack;
  variant: ScenarioVariantPack;
  startStep: string;
  steps: Record<string, ScenarioStep>;
  redFlags: ScenarioRedFlag[];
  reveal: ScenarioReveal;
}

export function loc(obj: LocalizedText | string | null | undefined, lang: LanguageCode): string {
  if (obj === null || obj === undefined) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] || obj.en || '';
}

export function interpolate(text: string, vars: Record<string, string | number>): string {
  let out = text;
  Object.entries(vars || {}).forEach(([k, v]) => {
    out = out.split(`{{${k}}}`).join(String(v));
  });
  return out;
}

export function renderScnText(
  templateObj: LocalizedText | string,
  scenario: Scenario,
  useVariant: boolean,
  lang: LanguageCode
): string {
  const raw = loc(templateObj, lang);
  const pack = useVariant ? scenario.variant : scenario.base;
  return interpolate(raw, {
    brand: pack.brand,
    offer: loc(pack.offer, lang),
    url: pack.url,
    amount: pack.amount,
    sender: pack.sender,
    person: loc(pack.person, lang),
  });
}

/**
 * Validates every scenario object against the documented production contract.
 */
export function validateScenarios(list: Scenario[]): true {
  const requiredKeys: (keyof Scenario)[] = [
    'id',
    'learningObjective',
    'courseModule',
    'channel',
    'deviceVariants',
    'startStep',
    'steps',
    'redFlags',
    'reveal',
    'variant',
  ];
  const validModules = new Set([
    '1.1', '1.2', '1.3',
    '2.1', '2.2', '2.3', '2.4', '2.5', '2.6',
    '3.1', '3.2', '3.3',
    '4.1', '4.2', '4.3',
    '5.1', '5.2', '5.3',
    '6.1', '6.2', '6.3', '6.4',
    '7.1', '7.2', '7.3',
    '8.1', '8.2', '8.3', '8.4', '8.5',
    '10.1', '10.2', '11.1', '12.1', '12.2', '13.1', '14.1', '14.2',
  ]);
  const seenIds = new Set<string>();
  const errors: string[] = [];

  list.forEach((scn, idx) => {
    if (seenIds.has(scn.id)) {
      errors.push(`Duplicate scenario id: ${scn.id}`);
    }
    seenIds.add(scn.id);
    requiredKeys.forEach((k) => {
      if (scn[k] === undefined || scn[k] === null) {
        errors.push(`Scenario[${idx}] (${scn.id || 'unknown'}) missing key: ${k}`);
      }
    });
    if (!scn.level && !scn.trackId) {
      errors.push(`Scenario ${scn.id} must specify either level or trackId`);
    }
    if (!validModules.has(scn.courseModule)) {
      errors.push(`Scenario ${scn.id} invalid courseModule: ${scn.courseModule}`);
    }
    if (!scn.steps || !scn.steps[scn.startStep]) {
      errors.push(`Scenario ${scn.id} missing startStep: ${scn.startStep}`);
    } else {
      Object.entries(scn.steps).forEach(([stepId, step]) => {
        if (!Array.isArray(step.choices) || step.choices.length < 3 || step.choices.length > 4) {
          errors.push(`Scenario ${scn.id} step ${stepId} must have 3-4 choices`);
        }
        step.choices.forEach((c) => {
          if (c.nextStep && !scn.steps[c.nextStep]) {
            errors.push(`Scenario ${scn.id} choice ${c.id} points to missing step ${c.nextStep}`);
          }
          if (!c.nextStep && (!c.outcome || ![0, 1, 2].includes(c.outcome.score))) {
            errors.push(`Scenario ${scn.id} terminal choice ${c.id} missing valid outcome score`);
          }
        });
      });
    }
    if (!Array.isArray(scn.redFlags) || scn.redFlags.length < 2) {
      errors.push(`Scenario ${scn.id} needs at least 2 redFlags`);
    } else {
      scn.redFlags.forEach((rf) => {
        if (!scn.steps[rf.stepId]) {
          errors.push(`Scenario ${scn.id} redFlag ${rf.id} references missing stepId ${rf.stepId}`);
        }
      });
    }
  });

  if (errors.length > 0) {
    throw new Error('Scenario Schema Validation Failed:\n' + errors.join('\n'));
  }
  return true;
}
