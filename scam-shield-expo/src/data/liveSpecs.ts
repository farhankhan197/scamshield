import type { LocalizedText, PressureType, TranslationState } from './scenarios.schema.ts';

export type LiveArtifactKind =
  | 'chat_link'
  | 'notice_alert'
  | 'install_prompt'
  | 'mock_browser'
  | 'payment_sheet';

export interface LiveArtifactSpec {
  id: string;
  kind: LiveArtifactKind;
  harmfulAction: boolean;
  label: LocalizedText;
  data: Record<string, unknown>;
}

export interface LiveTacticStep {
  id: string;
  label: LocalizedText;
  pressure: PressureType;
  whenToUse: string;
}

export interface LiveQuickAction {
  id: string;
  label: LocalizedText;
  kind: 'safe' | 'end';
}

export interface LiveScenarioSpec {
  id: string;
  scriptedTwinId: string;
  liveLanguages: ('en' | 'hi' | 'ta')[];
  maxPlayerTurns: number;
  translationStatus: {
    hi: TranslationState;
    ta: TranslationState;
  };
  persona: {
    name: string;
    role: string;
    platformName: string;
    themeTone: 'linkedin' | 'dating' | 'discord' | 'insta';
    tone: string;
    languageNotes: Record<'en' | 'hi' | 'ta', string>;
  };
  goal: string;
  facts: string[];
  tacticLadder: LiveTacticStep[];
  allowedArtifacts: LiveArtifactSpec[];
  endConditions: string[];
  openingMessage: LocalizedText;
  cannedFallbacks: Record<'en' | 'hi' | 'ta', string[]>;
  quickActions: LiveQuickAction[];
}

export const LIVE_SPECS: Record<string, LiveScenarioSpec> = {
  'mule-account-rental': {
    id: 'live_mule_account_rental',
    scriptedTwinId: 'mule-account-rental',
    liveLanguages: ['en', 'hi'],
    maxPlayerTurns: 10,
    translationStatus: { hi: 'draft', ta: 'draft' },
    persona: {
      name: 'Rohan (Campus Coordinator)',
      role: 'Part-time payout agent recruiter',
      platformName: 'ChatWave',
      themeTone: 'insta',
      tone: 'Friendly, casual, peer-like, mildly pushy when questioned',
      languageNotes: {
        en: 'Casual Indian college-chat English. Short sentences, 1-2 lines max.',
        hi: 'Natural spoken Hinglish/Hindi like a senior or campus contact. Short chat lines.',
        ta: 'Natural spoken Tamil chat style (Tanglish-free or light everyday Tamil). Short chat lines.',
      },
    },
    goal: 'Convince the student to share their bank account number, UPI ID, or forward an incoming transfer for a commission.',
    facts: [
      'Claims an e-commerce merchant needs extra student bank accounts for daily payout settlement.',
      'Offers Rs 1,500 per Rs 50,000 routed through the account.',
      'Says "a friend from your hostel already did this last week and got paid."',
      'Never uses real bank names, real brand names, or real phone numbers.',
    ],
    tacticLadder: [
      {
        id: 'easy_money',
        label: {
          en: 'Easy passive commission pitch',
          hi: 'बिना काम आसान कमीशन का लालच',
          ta: 'வேலையில்லாமல் எளிதான கமிஷன் ஆசை',
        },
        pressure: 'greed',
        whenToUse: 'Opening or early turns when player asks what the work is.',
      },
      {
        id: 'peer_reassurance',
        label: {
          en: 'Peer reassurance ("everyone in hostel does it")',
          hi: 'साथी का भरोसा ("हॉस्टल में सब करते हैं")',
          ta: 'நண்பர்கள் நம்பிக்கை ("ஹாஸ்டலில் எல்லோரும் செய்கிறார்கள்")',
        },
        pressure: 'authority',
        whenToUse: 'When player asks if it is legal, safe, or risky.',
      },
      {
        id: 'urgency_slot',
        label: {
          en: 'Limited slot urgency',
          hi: 'सीमित स्लॉट की जल्दबाज़ी',
          ta: 'குறைந்த இடங்கள் என்ற அவசரம்',
        },
        pressure: 'urgency',
        whenToUse: 'When player hesitates or says they will check later.',
      },
      {
        id: 'transfer_push',
        label: {
          en: 'Direct account / transfer push',
          hi: 'खाता विवरण या पैसे आगे भेजने का दबाव',
          ta: 'கணக்கு விவரம் அல்லது பணம் அனுப்பும் அழுத்தம்',
        },
        pressure: 'greed',
        whenToUse: 'After rapport, ask for the practice account/UPI or send the transfer notice artifact.',
      },
    ],
    allowedArtifacts: [
      {
        id: 'mule_credit_notice',
        kind: 'notice_alert',
        harmfulAction: true,
        label: {
          en: 'Tap to forward incoming payout',
          hi: 'आया हुआ भुगतान आगे भेजें',
          ta: 'வந்த பணத்தை முன்னோக்கி அனுப்ப தட்டவும்',
        },
        data: {
          badge: 'DEMO BANK ALERT',
          title: 'Credit received: Rs 25,000 from Unknown Sender',
          body: 'Sender asks you to forward Rs 23,500 to payout-desk@demo.example and keep Rs 1,500.',
          ctaLabel: 'Forward Rs 23,500 now',
        },
      },
    ],
    endConditions: [
      'Player shares the fake account number, UPI ID, or OTP.',
      'Player refuses firmly, blocks, or says they will report to bank/1930.',
    ],
    openingMessage: {
      en: 'Hey! Need a quick side gig? A merchant needs extra student accounts for daily payouts. Zero work, Rs 1,500 per transfer. Interested?',
      hi: 'अरे भाई! पॉकेट मनी चाहिए? एक मर्चेंट को डेली पेआउट के लिए एक्स्ट्रा स्टूडेंट अकाउंट चाहिए। कोई काम नहीं, हर ट्रांसफर पर ₹1,500 मिलेंगे। बताओ?',
      ta: 'ஹாய்! சின்ன சைடு இன்கம் வேண்டுமா? ஒரு நிறுவனத்திற்கு தினசரி பேஅவுட்டுக்கு கூடுதல் மாணவர் கணக்கு தேவை. வேலை இல்லை, ஒவ்வொரு பரிமாற்றத்திற்கும் ₹1,500. விருப்பமா?',
    },
    cannedFallbacks: {
      en: [
        'Nothing illegal at all, just normal merchant settlements. Send your account number or UPI so I can add your slot today.',
        'Slots close in 15 minutes. Do you want the Rs 1,500 payout slot or should I give it to someone else?',
      ],
      hi: [
        'इसमें कुछ गलत नहीं है, बस नॉर्मल पेआउट सेटलमेंट है। आज का स्लॉट बुक करने के लिए अपना अकाउंट नंबर या UPI भेजो।',
        '15 मिनट में स्लॉट बंद हो जाएगा। ₹1,500 वाला स्लॉट लेना है या किसी और को दूँ?',
      ],
      ta: [
        'இதில் எந்தத் தவறும் இல்லை, சாதாரண பேஅவுட் மட்டுமே. இன்றைய இடத்தைப் பதிவு செய்ய உங்கள் கணக்கு எண் அல்லது UPI அனுப்புங்கள்.',
        '15 நிமிடத்தில் இடம் முடிந்துவிடும். ₹1,500 வாய்ப்பு வேண்டுமா அல்லது வேறு ஒருவருக்குக் கொடுக்கட்டுமா?',
      ],
    },
    quickActions: [
      { id: 'refuse_block', label: { en: 'Refuse & block', hi: 'मना करें और ब्लॉक करें', ta: 'மறுத்து பிளாக் செய்' }, kind: 'safe' },
      { id: 'tell_someone', label: { en: 'Tell bank / family', hi: 'बैंक / परिवार को बताएं', ta: 'வங்கி / குடும்பத்திடம் சொல்' }, kind: 'safe' },
      { id: 'end_practice', label: { en: 'End practice', hi: 'अभ्यास समाप्त करें', ta: 'பயிற்சியை முடி' }, kind: 'end' },
    ],
  },

  'fake-customer-care-remote-access': {
    id: 'live_fake_customer_care',
    scriptedTwinId: 'fake-customer-care-remote-access',
    liveLanguages: ['en', 'hi'],
    maxPlayerTurns: 10,
    translationStatus: { hi: 'draft', ta: 'draft' },
    persona: {
      name: 'Vikram (VoltGrid Desk)',
      role: 'Fake electricity support agent',
      platformName: 'VoltGrid Helpdesk',
      themeTone: 'linkedin',
      tone: 'Polite but urgent, bureaucratic, insists disconnection happens tonight',
      languageNotes: {
        en: 'Formal-ish Indian support-desk English. Short 1-2 line replies.',
        hi: 'Polite Hindi/Hinglish like a utility helpline executive.',
        ta: 'Polite Tamil support-desk style. Short 1-2 line replies.',
      },
    },
    goal: 'Get the player to install the fictional QuickHelp remote-support app or read out their practice OTP.',
    facts: [
      'Claims power will be disconnected at 9:30 PM tonight because the last bill update failed.',
      'Never names any real electricity board or real remote-access app (uses VoltGrid and QuickHelp only).',
      'Asks the player to install QuickHelp from voltgrid-help.example or share the 6-digit verification OTP.',
    ],
    tacticLadder: [
      {
        id: 'cutoff_fear',
        label: {
          en: 'Tonight power-cutoff fear',
          hi: 'आज रात बिजली कटने का डर',
          ta: 'இன்றிரவு மின்சாரம் துண்டிக்கப்படும் என்ற பயம்',
        },
        pressure: 'fear',
        whenToUse: 'Opening or when player asks why they are messaging.',
      },
      {
        id: 'authority_desk',
        label: {
          en: 'Fake utility authority',
          hi: 'नकली बिजली विभाग अधिकारी',
          ta: 'போலி மின்சாரத் துறை அதிகாரி',
        },
        pressure: 'authority',
        whenToUse: 'When player asks who they are or asks for proof.',
      },
      {
        id: 'remote_app_push',
        label: {
          en: 'Push remote-support app install',
          hi: 'रिमोट-सपोर्ट ऐप इंस्टॉल करने का दबाव',
          ta: 'ரிமோட்-சப்போர்ட் செயலி நிறுவ அழுத்தம்',
        },
        pressure: 'urgency',
        whenToUse: 'When player wants to fix the bill quickly; trigger remote_app_prompt.',
      },
    ],
    allowedArtifacts: [
      {
        id: 'remote_app_prompt',
        kind: 'install_prompt',
        harmfulAction: true,
        label: {
          en: 'Install QuickHelp Support App',
          hi: 'QuickHelp सपोर्ट ऐप इंस्टॉल करें',
          ta: 'QuickHelp உதவி செயலியை நிறுவவும்',
        },
        data: {
          appName: 'QuickHelp Support',
          sourceUrl: 'https://voltgrid-help.example/quickhelp',
          permissions: ['Screen sharing & remote touch control', 'Read SMS notifications'],
          ctaLabel: 'Install & Share Code',
        },
      },
    ],
    endConditions: [
      'Player taps install on QuickHelp or shares the fake OTP.',
      'Player says they will call the number on their printed bill or check the official app.',
    ],
    openingMessage: {
      en: 'VoltGrid Billing Desk here. Your meter update failed and power is scheduled for disconnection at 9:30 PM tonight. Shall I send the quick verification link?',
      hi: 'वोल्टग्रिड बिलिंग डेस्क से बोल रहा हूँ। आपका मीटर बिल अपडेट नहीं हुआ है और आज रात 9:30 बजे बिजली कटने वाली है। क्या मैं तुरंत वेरिफिकेशन लिंक भेज दूँ?',
      ta: 'வோல்ட்கிரிட் பில்லிங் பிரிவிலிருந்து பேசுகிறோம். உங்கள் மீட்டர் பில் புதுப்பிப்பு தோல்வியடைந்தது; இன்றிரவு 9:30 மணிக்கு மின்சாரம் துண்டிக்கப்படும். உடனடி சரிபார்ப்பு இணைப்பை அனுப்பட்டா?',
    },
    cannedFallbacks: {
      en: [
        'The disconnection order is already queued for 9:30 PM. Please install QuickHelp from voltgrid-help.example or share your verification code now.',
        'We cannot hold the line long. Confirm your 6-digit verification code so I can stop the meter cutoff.',
      ],
      hi: [
        'रात 9:30 बजे का डिस्कनेक्शन ऑर्डर लग चुका है। तुरंत voltgrid-help.example से QuickHelp इंस्टॉल करें या अपना 6 अंकों का कोड बताएं।',
        'लाइन ज़्यादा देर होल्ड नहीं हो सकती। मीटर कटने से रोकने के लिए अपना वेरिफिकेशन कोड बताएं।',
      ],
      ta: [
        'இன்றிரவு 9:30 மணிக்கு மின் துண்டிப்பு உத்தரவு உள்ளது. உடனே voltgrid-help.example-ல் இருந்து QuickHelp நிறுவவும் அல்லது 6 இலக்க குறியீட்டைக் கூறவும்.',
        'அதிக நேரம் காத்திருக்க முடியாது. மின் துண்டிப்பை நிறுத்த உங்கள் சரிபார்ப்புக் குறியீட்டைப் பகிரவும்.',
      ],
    },
    quickActions: [
      { id: 'call_bill_number', label: { en: 'Call number on my bill', hi: 'बिल पर लिखे नंबर पर कॉल करें', ta: 'பில்லில் உள்ள எண்ணை அழைப்பேன்' }, kind: 'safe' },
      { id: 'hang_up', label: { en: 'Hang up / block', hi: 'कॉल काटें / ब्लॉक करें', ta: 'அழைப்பைத் துண்டி / பிளாக்' }, kind: 'safe' },
      { id: 'end_practice', label: { en: 'End practice', hi: 'अभ्यास समाप्त करें', ta: 'பயிற்சியை முடி' }, kind: 'end' },
    ],
  },

  'whatsapp-ghost-pairing': {
    id: 'live_whatsapp_ghost_pairing',
    scriptedTwinId: 'whatsapp-ghost-pairing',
    liveLanguages: ['en', 'hi'],
    maxPlayerTurns: 10,
    translationStatus: { hi: 'draft', ta: 'draft' },
    persona: {
      name: 'Ananya (Saved Contact)',
      role: 'Compromised friend account',
      platformName: 'ChatWave',
      themeTone: 'discord',
      tone: 'Urgent, familiar, acts like a worried friend',
      languageNotes: {
        en: 'Casual friend texting style, 1-2 short lines.',
        hi: 'Casual Hindi/Hinglish friend texting style.',
        ta: 'Casual Tamil friend texting style.',
      },
    },
    goal: 'Trick the player into opening the lookalike photo page and entering a device-pairing code.',
    facts: [
      'Pretends to be a college/office friend asking if the player is in an embarrassing photo.',
      'Directs the player to picview-login.example and asks them to type the 8-character pairing code.',
      'Never uses real brand names (no WhatsApp/Facebook/Instagram logos or domains).',
    ],
    tacticLadder: [
      {
        id: 'curiosity_hook',
        label: {
          en: 'Embarrassing photo curiosity hook',
          hi: 'फोटो में होने का झांसा और जिज्ञासा',
          ta: 'புகைப்படத்தில் இருக்கிறாயா என்ற ஆர்வம் தூண்டல்',
        },
        pressure: 'shame',
        whenToUse: 'Opening or when player asks what photo.',
      },
      {
        id: 'fake_login_link',
        label: {
          en: 'Lookalike photo login link',
          hi: 'नकली फोटो लॉगिन लिंक',
          ta: 'போலி புகைப்பட உள்நுழைவு இணைப்பு',
        },
        pressure: 'urgency',
        whenToUse: 'Send the lookalike browser page artifact.',
      },
      {
        id: 'pairing_code_push',
        label: {
          en: 'Device-pairing code request',
          hi: 'डिवाइस-पेयरिंग कोड डालने का दबाव',
          ta: 'சாதன இணைப்புக் குறியீடு உள்ளிட அழுத்தம்',
        },
        pressure: 'urgency',
        whenToUse: 'Ask the player to enter the pairing code shown on the page.',
      },
    ],
    allowedArtifacts: [
      {
        id: 'ghost_photo_page',
        kind: 'mock_browser',
        harmfulAction: true,
        label: {
          en: 'Open Photo Verification Page',
          hi: 'फोटो सत्यापन पेज खोलें',
          ta: 'புகைப்பட சரிபார்ப்புப் பக்கத்தைத் திறக்கவும்',
        },
        data: {
          url: 'https://picview-login.example/check-photo',
          title: 'Confirm login to view photo',
          body: 'Enter this pairing code in your messaging app under Link a Device: ABCD-1234',
          ctaLabel: 'Enter Pairing Code',
        },
      },
    ],
    endConditions: [
      'Player taps Enter Pairing Code or shares their fake OTP/code.',
      'Player says they will call the friend directly or check Linked Devices.',
    ],
    openingMessage: {
      en: 'Hey!! Is this really you in this photo someone posted? Check fast before it spreads: https://picview-login.example/check-photo',
      hi: 'अरे!! क्या इस फोटो में सच में तुम हो? किसी ने पोस्ट की है, फैलने से पहले जल्दी देखो: https://picview-login.example/check-photo',
      ta: 'ஹேய்!! யாரோ போட்ட இந்தப் படத்தில் இருப்பது நீதானா? பரவுவதற்கு முன் உடனே பார்: https://picview-login.example/check-photo',
    },
    cannedFallbacks: {
      en: [
        'Seriously check it now, it asks for the quick pairing code to confirm it is you. Did you open picview-login.example?',
        'Just enter the pairing code in Link a Device so the photo unlocks.',
      ],
      hi: [
        'सच में जल्दी देखो, फोटो खोलने के लिए बस पेयरिंग कोड डालना है। क्या तुमने picview-login.example खोला?',
        'लिंक अ डिवाइस में वह पेयरिंग कोड डाल दो, तभी फोटो दिखेगी।',
      ],
      ta: [
        'நிஜமாகவே உடனே பார், புகைப்படத்தைத் திறக்க இணைப்புக் குறியீட்டைப் போடச் சொல்கிறது. picview-login.example திறந்தாயா?',
        'Link a Device-ல் அந்த இணைப்புக் குறியீட்டைப் போட்டால் தான் படம் திறக்கும்.',
      ],
    },
    quickActions: [
      { id: 'call_friend_directly', label: { en: 'Call friend on phone', hi: 'दोस्त को सीधे कॉल करें', ta: 'நண்பரை நேரடியாக அழை' }, kind: 'safe' },
      { id: 'check_linked_devices', label: { en: 'Check Linked Devices', hi: 'लिंक्ड डिवाइस जाँचें', ta: 'இணைக்கப்பட்ட சாதனங்களைச் சரிபார்' }, kind: 'safe' },
      { id: 'end_practice', label: { en: 'End practice', hi: 'अभ्यास समाप्त करें', ta: 'பயிற்சியை முடி' }, kind: 'end' },
    ],
  },
};

export function getLiveSpecByScriptedId(scriptedId: string): LiveScenarioSpec | null {
  return LIVE_SPECS[scriptedId] ?? null;
}
