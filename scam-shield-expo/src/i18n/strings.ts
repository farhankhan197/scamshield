import type { LanguageCode } from './types';

/**
 * Complete EN / HI / TA string dictionary ported from scam-shield.html.
 * Entries marked [TRANSLATOR_CHECK] await native copyeditor review.
 */
export const STRINGS = {
  en: {
    skipLink: 'Skip to main content',
    appTitle: 'Scam Shield',
    appFullTitle: 'Scam Shield: Everyday Cyber Safety Simulator',
    division: 'AcSIR | Grassroot Innovations Societal Program | December 2026',
    langToggle: 'हिन्दी',
    soundOn: 'Sound On',
    soundOff: 'Muted',
    facilitatorBtn: 'Trainer view',
    footerPrivacy: 'Practice only. Nothing you type here leaves this device.',
    callerAnswer: 'Answer call',
    callerAudioStop: 'Stop audio',
    callerAudioReplay: 'Replay caller audio',
    callerAudioUnavailable: 'Audio unavailable. You can continue with the captions.',
    callerAudioMuted: 'Sound is off. You can continue with the captions.',
    callerCaptionsOnly: 'Tamil captions only',
    footerHelpline: 'Real fraud helpline: 1930 · cybercrime.gov.in',

    heroTitle: 'A “courier” just texted you a link. What now?',
    heroLead: 'Practice with real scams going around India, including fake parcel fees, KYC blocks, and UPI payment tricks, before a real one catches you off guard.',
    heroBadge1: 'No sign-up',
    heroBadge2: 'No blame',
    heroBadge3: 'Real Indian scams',
    heroCardTitle: 'How a round works',
    heroCardSteps: [
      'Pick a situation below.',
      'Tap any suspicious detail on the screen to check it.',
      'Choose what you would do, then see what gave it away.'
    ],

    chooseDeviceTitle: 'Choose Your Device',
    devices: {
      android: { name: 'Phone (Android)', sub: 'Mobile SMS, WhatsApp & apps' },
      iphone: { name: 'Phone (iPhone)', sub: 'iOS messages, Safari & calls' },
      tablet: { name: 'Tablet', sub: 'Larger touch screen & web' },
      laptop: { name: 'Laptop', sub: 'Desktop browser & web chat' }
    },

    levelMapTitle: 'Pick a situation',
    levels: {
      1: { title: 'Easy Bait', desc: 'Prize pop-ups, fake courier links & urgent KYC OTP traps.' },
      2: { title: 'Getting Personal', desc: 'Fake Director WhatsApp, malicious APK apps & task job traps.' },
      3: { title: 'The AI Era', desc: 'Timed, polished scams: AI voice clones, digital arrest & UPI QR traps.' },
      4: { title: 'Workplace & Search Traps', desc: 'Shared PC WhatsApp Web sessions, SEO customer-care numbers & fake bookings.' },
      5: { title: 'Modern Financial & Account Frauds', desc: 'Timed traps: fake stock mentors, malicious .zip attachments & mule bank accounts.' },
      6: { title: 'Telecom & Pairing Hijacks', desc: 'WhatsApp GhostPairing codes, USSD *21* forwarding & fake TRAI SIM-block IVRs.' },
      7: { title: 'SIM Swaps, Refunds & Mandates', desc: 'Instant eSIM swap signal loss, wrong-UPI refund tricks & hidden Autopay mandates.' },
      8: { title: 'QR Posters, Utility & Event APKs', desc: 'Tampered QR stickers, wedding invite APKs & power disconnection smart-meter traps.' },
      9: { title: 'Grants, Card Phish & Deepfakes', desc: 'Timed high-stakes traps: card/FASTag phish, fake research grants & AI video calls.' }
    },
    levelLocked: 'Finish the earlier set first',
    levelCompleted: 'Done',
    levelReady: 'Up next',
    startLevelBtn: 'Start',
    replayLevelBtn: 'Replay',
    viewSummaryBtn: 'See your summary',
    scenariosCount: '3 short situations',

    preLevel3Title: 'Before You Begin Level 3: The AI Era',
    preLevel3Safety: 'Some scenarios may feel realistic or stressful. You can stop at any time.',
    preLevel3Desc: 'Scenarios in this level include a countdown timer and realistic AI-era wording. Remember: you can pause or exit whenever you want.',
    preTimedTitle: 'Before You Begin Level {{level}}: {{title}}',
    preTimedDesc: 'Scenarios in this level include a countdown timer and high-pressure real-world tactics. Remember: you can pause or exit whenever you want.',
    beginLevelBtn: 'Begin Level',
    backBtn: 'Back to Level Map',

    pauseExitBtn: 'Pause / Exit',
    scenarioProgress: 'Level {{level}} • Scenario {{num}} of {{total}}',
    retryBadge: 'Pattern Check (New Disguise)',
    moduleLabel: 'Module {{mod}}',
    inspectHint: 'Tip: Tap dashed clues on the screen (URL, sender, details) to inspect before deciding.',
    clueInspectorTitle: 'Clue Inspected',
    closeClueBtn: 'Close',
    timeRemaining: 'Time left: {{sec}}s',
    timeoutTitle: 'Time ran out under pressure!',
    timeoutSummary: 'Scammers use countdowns to rush your judgement. Stepping back without giving away details kept you safe, and verifying or reporting makes it even stronger.',

    revealHeading: 'Replay & Reveal',
    redFlagCounter: 'Red Flag {{idx}} of {{total}}',
    prevFlagBtn: 'Previous Flag',
    nextFlagBtn: 'Next Flag',
    showAllFlagsBtn: 'Show All',
    whatHappened: 'What happened',
    whatGaveItAway: 'What gave it away',
    whatToDoNext: 'What to do next time',
    realCaseSource: 'Based on real-world advisories',
    continueBtn: 'Continue',

    scoreLabels: {
      2: 'Nice catch. You stayed safe.',
      1: 'Close call. You avoided the worst of it.',
      0: 'That one fooled you. Let us look closely.'
    },

    levelSummaryTitle: 'Set {{level}} finished',
    levelSummaryEncourage: 'Each message you pause to inspect makes the next real one easier to spot.',
    retryQueuedNote: '{{count}} tricky pattern(s) came back in a fresh disguise so you remember the catch, not just the wording.',
    nextLevelBtn: 'Next: Set {{next}}',
    finishSessionBtn: 'See session summary',

    finalTitle: 'Session summary',
    finalSubtitle: 'Notes from this session only. Nothing is stored.',
    badgeTitles: {
      apprentice: 'First-day spotter',
      defender: 'Careful reader',
      spotter: 'Sharp eye',
      pro: 'Hard to fool'
    },
    statScore: 'Total Score',
    statAvgTime: 'Avg Decision Time',
    statClues: 'Clues Inspected',
    statRetries: 'Patterns Mastered on Retry',
    breakdownTitle: 'Scenario Breakdown',
    helplineSummaryTitle: 'Keep These Official Helplines Handy',
    helplineSummaryBody: 'If anyone ever suspects a cyber scam: call 1930 immediately, report or check suspicious IDs/URLs at cybercrime.gov.in/suspect-search, or flag spam on Sanchar Saathi (Chakshu).',
    playAgainBtn: 'Play Again',
    switchDeviceBtn: 'Change Device',

    pauseModalTitle: 'Simulation Paused',
    pauseModalBody: 'Take a breather! Nothing you entered is stored or sent anywhere.',
    resumeBtn: 'Resume Scenario',
    exitToMapBtn: 'Exit to Level Map',

    facTitle: 'Facilitator Controls',
    facSub: 'For live workshops and lab leadership demos (Ctrl+Shift+F)',
    facProjectorLabel: 'Projector Large View',
    facDiscussBtn: 'Open "Pause & Discuss" Overlay',
    facSkipLabel: 'Jump to Any Level (Demo Mode)',
    facJumpSummary: 'Jump to Final Summary',
    facResetBtn: 'Reset Entire Session',
    facAnalyticsTitle: 'Session Insights: Most Missed Red Flags',
    facNoData: 'Play at least one scenario to see missed red-flag analytics for this session.',
    facMissedTimes: 'Missed / uninspected {{count}} time(s)',
    discussTitle: 'Pause & Discuss',
    discussPrompt: 'Ask the room: What feels urgent or unusual on this screen? Which detail would you double-check before tapping?',
    discussResumeBtn: 'Resume Simulation',

    switchDeviceMidNote: 'Device switched to {{device}}',
    activeDeviceLabel: 'Device: {{device}}',
    levelWord: 'Level',
    cluesWord: 'clues',
    masteredOnRetryTag: 'Mastered on retry',
    revisitedPatternNote: '{{count}} pattern(s) revisited in a fresh disguise during this level.',
    decisionChoicesAria: 'Decision choices',
    scoreOutOfAria: 'Score {{score}} out of 2',
    onText: 'ON',
    offText: 'OFF',
    closeFacAria: 'Close facilitator panel',
    tracksTitle: 'Choose where to start',
    personaPrompt: 'What sounds most like you? (optional)',
    recommendedBadge: 'Best match for you',
    pilotTag: 'Real-life scenario',
    scenariosPlural: '{{count}} situations',
    scenarioSingular: '1 situation',
    browseBasicsBtn: 'Browse all 9 basic sets',
    hideBasicsBtn: 'Hide basic sets',
    trackProgress: '{{track}} • Scenario {{num}} of {{total}}',
    trackSummaryTitle: '{{track}} completed',
    nextTrackBtn: 'Back to all tracks',
    facTracksLabel: 'Jump to Any Track',
    facSourcesTitle: 'Scenario Sources & Pre-Release Verification',
    facSourceVerified: 'Source URL',
    facSourcePending: 'Needs verification',
    startHereTag: 'Start here',
    skipScenarioBtn: 'Skip / Exit',
    skippedLabel: 'Skipped',
    skippedSummaryNote: ', {{count}} skipped',
    allSkippedTrackNote: 'All scenarios in this track were skipped. You can try them anytime from the track list.',
    voicePracticeTitle: 'Simulated calls and voice notes',
    voicePracticeDescription: 'Answer a call or open a voice note. Every line has captions.',
    voicePracticeTag: 'Call or voice note',
    livePracticeTitle: 'Live AI chat',
    livePracticeDescription: 'Type your replies in an interactive text conversation.',
    livePracticeUnavailable: 'Live chat is unavailable right now. You can still try the scripted scenarios.',
    livePracticeLanguageUnavailable: 'Live chat is unavailable in this language.',
    playLiveBtn: 'Start live chat',
    liveTag: 'Live chat unavailable',
    liveNoticeTitle: 'Live AI practice notice',
    liveNoticeBody: 'Your messages in this mode are sent to an AI service to generate the scammer replies. Use only the made-up details on your practice card below. Nothing is saved on our server, and you can switch to the scripted version anytime.',
    liveStartBtn: 'Start live chat',
    liveUseScriptedBtn: 'Play scripted version instead',
    liveFooterText: 'Live practice: replies are AI-generated. Use only practice card details, never real IDs or numbers.',
    liveMaskedNote: 'Real-looking details were hidden before sending.',
    liveUnavailableTitle: 'Live practice is not available right now',
    liveUnavailableBody: 'You can play the scripted version of this scenario instead.',
    liveDistressTitle: 'Practice paused for your safety',
    liveDistressBody: 'If this is happening in real life, call 1930 or report at cybercrime.gov.in right away.',
    liveDistressSupportTitle: 'Practice ended',
    liveDistressSupportBody: 'Take a pause. If you are in immediate danger, call 112. You can also reach out to someone you trust nearby or call Tele-MANAS at 14416.',
    livePracticeCardTitle: 'Your Practice Card (made-up details)',
    liveTurnsLeft: 'Turns left: {{count}}',
    liveSendPlaceholder: 'Type your reply...',
    liveSendBtn: 'Send',
    liveTranscriptTab: 'Chat transcript',
    liveSafeChecklistTitle: 'Safe steps you took',
    liveNextTacticsTitle: 'What they would have tried next',
    facLiveToggle: 'Live AI Chat Mode (Session)',
    sensitiveBannerText: 'Sensitive topic. Take your time or exit anytime. Real helpline: 1930 (cybercrime.gov.in)',
    tracks: {
      chats: {
        title: 'Chats, games & dating',
        desc: 'Friend DM QR requests, WhatsApp pairing codes, game ID UPI trades & specific cafe meetups.',
        persona: 'Chats, games & dating',
      },
      careers: {
        title: 'Jobs & careers',
        desc: 'AI video screening links, take-home repo coding tests & overseas job offers.',
        persona: 'Jobs & careers',
      },
      campus: {
        title: 'Study & campus',
        desc: 'Express 48-hour journal reviews, scholarship prompts & student account rental offers.',
        persona: 'Study & campus',
      },
      bills: {
        title: 'Bills & fines',
        desc: 'Fake utility support remote-access apps and WhatsApp e-challan APK traps.',
        persona: 'Bills & fines',
      },
      basics: {
        title: 'Everyday basics',
        desc: 'All 9 core levels: parcel SMS, KYC OTP, director WhatsApp, telecom IVR, QR & UPI.',
        persona: 'Everyday basics',
      },
    }
  },

  hi: {
    /* [TRANSLATOR_CHECK] Entire Hindi block requires native copyeditor check for research-lab staff tone */
    skipLink: 'मुख्य सामग्री पर जाएँ', /* [TRANSLATOR_CHECK] */
    appTitle: 'स्कैम शील्ड', /* [TRANSLATOR_CHECK] */
    appFullTitle: 'स्कैम शील्ड: रोज़मर्रा की साइबर सुरक्षा सिम्युलेटर', /* [TRANSLATOR_CHECK] */
    division: 'AcSIR | Grassroot Innovations Societal Program | December 2026', /* [TRANSLATOR_CHECK] */
    langToggle: 'English',
    soundOn: 'आवाज़ चालू', /* [TRANSLATOR_CHECK] */
    soundOff: 'म्यूट', /* [TRANSLATOR_CHECK] */
    facilitatorBtn: 'प्रशिक्षक व्यू', /* [TRANSLATOR_CHECK] */
    footerPrivacy: 'अभ्यास के लिए: आपका कोई भी डेटा सेव नहीं होता।', /* [TRANSLATOR_CHECK] */
    callerAnswer: 'कॉल उठाएँ', /* [TRANSLATOR_CHECK] */
    callerAudioStop: 'आवाज़ रोकें', /* [TRANSLATOR_CHECK] */
    callerAudioReplay: 'कॉलर की आवाज़ फिर सुनें', /* [TRANSLATOR_CHECK] */
    callerAudioUnavailable: 'ऑडियो उपलब्ध नहीं है। कैप्शन पढ़कर आगे बढ़ें।', /* [TRANSLATOR_CHECK] */
    callerAudioMuted: 'आवाज़ बंद है। कैप्शन पढ़कर आगे बढ़ें।', /* [TRANSLATOR_CHECK] */
    callerCaptionsOnly: 'तमिल में सिर्फ़ कैप्शन', /* [TRANSLATOR_CHECK] */
    footerHelpline: 'धोखाधड़ी हेल्पलाइन: 1930 · cybercrime.gov.in', /* [TRANSLATOR_CHECK] */

    heroTitle: 'किसी “कूरियर” ने अभी लिंक भेजा है। अब क्या करें?', /* [TRANSLATOR_CHECK] */
    heroLead: 'नकली पार्सल शुल्क, KYC बंद होने की धमकी और UPI झाँसे जैसे असली दिखने वाले संदेशों को टैप करने से पहले परखें।', /* [TRANSLATOR_CHECK] */
    heroBadge1: 'बिना लॉग-इन', /* [TRANSLATOR_CHECK] */
    heroBadge2: 'कोई दोष नहीं', /* [TRANSLATOR_CHECK] */
    heroBadge3: 'असली भारतीय झाँसे', /* [TRANSLATOR_CHECK] */
    heroCardTitle: 'अभ्यास कैसे चलता है', /* [TRANSLATOR_CHECK] */
    heroCardSteps: [
      'नीचे कोई स्थिति चुनें।', /* [TRANSLATOR_CHECK] */
      'स्क्रीन पर संदिग्ध हिस्से पर टैप करके जाँचें।', /* [TRANSLATOR_CHECK] */
      'अपना जवाब चुनें, फिर देखें कि धोखा कहाँ छिपा था।' /* [TRANSLATOR_CHECK] */
    ],

    chooseDeviceTitle: 'अपना डिवाइस चुनें', /* [TRANSLATOR_CHECK] */
    devices: {
      android: { name: 'फ़ोन (Android)', sub: 'मोबाइल SMS, WhatsApp और ऐप्स' }, /* [TRANSLATOR_CHECK] */
      iphone: { name: 'फ़ोन (iPhone)', sub: 'iOS संदेश, Safari और कॉल्स' }, /* [TRANSLATOR_CHECK] */
      tablet: { name: 'टैबलेट', sub: 'बड़ी टच स्क्रीन और वेब' }, /* [TRANSLATOR_CHECK] */
      laptop: { name: 'लैपटॉप', sub: 'डेस्कटॉप ब्राउज़र और वेब चैट' } /* [TRANSLATOR_CHECK] */
    },

    levelMapTitle: 'कोई स्थिति चुनें', /* [TRANSLATOR_CHECK] */
    levels: {
      1: { title: 'आसान जाल', desc: 'इनाम वाले पॉप-अप, नकली कूरियर लिंक और KYC OTP के झांसे।' }, /* [TRANSLATOR_CHECK] */
      2: { title: 'व्यक्तिगत निशाना', desc: 'नकली डायरेक्टर WhatsApp, खतरनाक APK ऐप और जॉब टास्क स्कैम।' }, /* [TRANSLATOR_CHECK] */
      3: { title: 'AI का दौर', desc: 'समयबद्ध और सटीक स्कैम: AI आवाज़ क्लोन, डिजिटल अरेस्ट और UPI QR जाल।' }, /* [TRANSLATOR_CHECK] */
      4: { title: 'कार्यस्थल और सर्च जाल', desc: 'साझा PC पर WhatsApp Web सत्र, सर्च से नकली कस्टमर केयर और नकली बुकिंग पोर्टल।' }, /* [TRANSLATOR_CHECK] */
      5: { title: 'आधुनिक वित्तीय और म्यूल फ्रॉड', desc: 'समयबद्ध जाल: नकली स्टॉक गुरु ऐप, .zip मैलवेयर और किराये के म्यूल बैंक खाते।' }, /* [TRANSLATOR_CHECK] */
      6: { title: 'टेलीकॉम और पेयरिंग हाईजैक', desc: 'WhatsApp GhostPairing कोड, USSD *21* फॉरवर्डिंग और नकली TRAI कॉल।' }, /* [TRANSLATOR_CHECK] */
      7: { title: 'SIM स्वैप, रिफंड और ऑटोपे जाल', desc: 'eSIM सिग्नल गायब होना, गलत UPI रिफंड झांसा और छिपे हुए Autopay मैंडेट।' }, /* [TRANSLATOR_CHECK] */
      8: { title: 'QR स्टिकर, बिजली व निमंत्रण APK', desc: 'नकली QR स्टिकर, शादी कार्ड APK और बिजली बिल कटने के झांसे।' }, /* [TRANSLATOR_CHECK] */
      9: { title: 'ग्रांट, कार्ड फ़िश और डीपफेक', desc: 'समयबद्ध बड़े स्कैम: कार्ड/FASTag फ़िश, नकली रिसर्च ग्रांट और AI वीडियो मीटिंग।' } /* [TRANSLATOR_CHECK] */
    },
    levelLocked: 'पहले पिछला सेट पूरा करें', /* [TRANSLATOR_CHECK] */
    levelCompleted: 'पूरा हुआ', /* [TRANSLATOR_CHECK] */
    levelReady: 'आगे', /* [TRANSLATOR_CHECK] */
    startLevelBtn: 'शुरू करें', /* [TRANSLATOR_CHECK] */
    replayLevelBtn: 'दोबारा देखें', /* [TRANSLATOR_CHECK] */
    viewSummaryBtn: 'सारांश देखें', /* [TRANSLATOR_CHECK] */
    scenariosCount: '3 छोटे अभ्यास', /* [TRANSLATOR_CHECK] */

    preLevel3Title: 'स्तर 3 शुरू करने से पहले: AI का दौर', /* [TRANSLATOR_CHECK] */
    preLevel3Safety: 'कुछ परिदृश्य वास्तविक या तनावपूर्ण लग सकते हैं। आप किसी भी समय रुक सकते हैं।', /* [TRANSLATOR_CHECK] */
    preLevel3Desc: 'इस स्तर में काउंटडाउन टाइमर और सटीक AI-शैली के संदेश शामिल हैं। याद रखें: आप जब चाहें पॉज़ या बाहर जा सकते हैं।', /* [TRANSLATOR_CHECK] */
    preTimedTitle: 'स्तर {{level}} शुरू करने से पहले: {{title}}', /* [TRANSLATOR_CHECK] */
    preTimedDesc: 'इस स्तर में काउंटडाउन टाइमर और दबाव बनाने वाली वास्तविक ठगी रणनीतियाँ शामिल हैं। याद रखें: आप कभी भी पॉज़ या बाहर जा सकते हैं।', /* [TRANSLATOR_CHECK] */
    beginLevelBtn: 'स्तर शुरू करें', /* [TRANSLATOR_CHECK] */
    backBtn: 'स्तर मानचित्र पर लौटें', /* [TRANSLATOR_CHECK] */

    pauseExitBtn: 'पॉज़ / बाहर', /* [TRANSLATOR_CHECK] */
    scenarioProgress: 'स्तर {{level}} • परिदृश्य {{num}} / {{total}}', /* [TRANSLATOR_CHECK] */
    retryBadge: 'पैटर्न जाँच (नया रूप)', /* [TRANSLATOR_CHECK] */
    moduleLabel: 'मॉड्यूल {{mod}}', /* [TRANSLATOR_CHECK] */
    inspectHint: 'सुझाव: निर्णय लेने से पहले स्क्रीन पर डैश वाले संकेतों (URL, भेजने वाला) पर टैप करके जाँच करें।', /* [TRANSLATOR_CHECK] */
    clueInspectorTitle: 'संकेत की जाँच', /* [TRANSLATOR_CHECK] */
    closeClueBtn: 'बंद करें', /* [TRANSLATOR_CHECK] */
    timeRemaining: 'शेष समय: {{sec}}s', /* [TRANSLATOR_CHECK] */
    timeoutTitle: 'जल्दबाज़ी के दबाव में समय समाप्त!', /* [TRANSLATOR_CHECK] */
    timeoutSummary: 'ठग जानबूझकर जल्दबाज़ी करवाते हैं। बिना जानकारी दिए रुक जाना सुरक्षित कदम था, और पुष्टि या रिपोर्ट करना इसे और मज़बूत बनाता है।', /* [TRANSLATOR_CHECK] */

    revealHeading: 'रीप्ले और खुलासा', /* [TRANSLATOR_CHECK] */
    redFlagCounter: 'खतरे का संकेत {{idx}} / {{total}}', /* [TRANSLATOR_CHECK] */
    prevFlagBtn: 'पिछला संकेत', /* [TRANSLATOR_CHECK] */
    nextFlagBtn: 'अगला संकेत', /* [TRANSLATOR_CHECK] */
    showAllFlagsBtn: 'सभी दिखाएँ', /* [TRANSLATOR_CHECK] */
    whatHappened: 'क्या हुआ', /* [TRANSLATOR_CHECK] */
    whatGaveItAway: 'इसे कैसे पहचानें', /* [TRANSLATOR_CHECK] */
    whatToDoNext: 'अगली बार क्या करें', /* [TRANSLATOR_CHECK] */
    realCaseSource: 'वास्तविक परामर्श पर आधारित', /* [TRANSLATOR_CHECK] */
    continueBtn: 'आगे बढ़ें', /* [TRANSLATOR_CHECK] */

    scoreLabels: {
      2: 'बढ़िया पकड़ा। आप सुरक्षित रहे।', /* [TRANSLATOR_CHECK] */
      1: 'बच गए। बड़ा नुकसान टल गया।', /* [TRANSLATOR_CHECK] */
      0: 'यह झाँसा काम कर गया। आइए देखें क्यों।' /* [TRANSLATOR_CHECK] */
    },

    levelSummaryTitle: 'सेट {{level}} पूरा हुआ', /* [TRANSLATOR_CHECK] */
    levelSummaryEncourage: 'हर संदेश पर एक पल रुककर जाँच करना अगली बार असली ठगी से बचाता है।', /* [TRANSLATOR_CHECK] */
    retryQueuedNote: '{{count}} कठिन पैटर्न नए रूप में वापस आए ताकि आप असली चाल पहचानना सीखें।', /* [TRANSLATOR_CHECK] */
    nextLevelBtn: 'आगे: सेट {{next}}', /* [TRANSLATOR_CHECK] */
    finishSessionBtn: 'सत्र सारांश देखें', /* [TRANSLATOR_CHECK] */

    finalTitle: 'सत्र सारांश', /* [TRANSLATOR_CHECK] */
    finalSubtitle: 'केवल इस अभ्यास के आँकड़े। कुछ भी सेव नहीं होता।', /* [TRANSLATOR_CHECK] */
    badgeTitles: {
      apprentice: 'शुरुआती नज़र', /* [TRANSLATOR_CHECK] */
      defender: 'सतर्क पाठक', /* [TRANSLATOR_CHECK] */
      spotter: 'तेज़ नज़र', /* [TRANSLATOR_CHECK] */
      pro: 'बेहद चौकन्ना' /* [TRANSLATOR_CHECK] */
    },
    statScore: 'कुल स्कोर', /* [TRANSLATOR_CHECK] */
    statAvgTime: 'औसत निर्णय समय', /* [TRANSLATOR_CHECK] */
    statClues: 'जाँचे गए संकेत', /* [TRANSLATOR_CHECK] */
    statRetries: 'दोबारा प्रयास में सीखे', /* [TRANSLATOR_CHECK] */
    breakdownTitle: 'परिदृश्य विवरण', /* [TRANSLATOR_CHECK] */
    helplineSummaryTitle: 'ये आधिकारिक हेल्पलाइन नंबर सहेज कर रखें', /* [TRANSLATOR_CHECK] */
    helplineSummaryBody: 'कभी भी साइबर ठगी का संदेह हो: तुरंत 1930 पर कॉल करें, cybercrime.gov.in/suspect-search पर संदिग्ध नंबर/UPI/URL जाँचें या रिपोर्ट करें, या संचार साथी (चक्षु) पर दर्ज करें।', /* [TRANSLATOR_CHECK] */
    playAgainBtn: 'फिर से खेलें', /* [TRANSLATOR_CHECK] */
    switchDeviceBtn: 'डिवाइस बदलें', /* [TRANSLATOR_CHECK] */

    pauseModalTitle: 'सिमुलेशन रुका हुआ है', /* [TRANSLATOR_CHECK] */
    pauseModalBody: 'आराम से समय लें। आपने जो भी लिखा है वह कहीं सेव या भेजा नहीं जाता।', /* [TRANSLATOR_CHECK] */
    resumeBtn: 'वापस शुरू करें', /* [TRANSLATOR_CHECK] */
    exitToMapBtn: 'स्तर मानचित्र पर जाएँ', /* [TRANSLATOR_CHECK] */

    facTitle: 'प्रशिक्षक नियंत्रण', /* [TRANSLATOR_CHECK] */
    facSub: 'कार्यशालाओं और नेतृत्व डेमो के लिए (Ctrl+Shift+F)', /* [TRANSLATOR_CHECK] */
    facProjectorLabel: 'प्रोजेक्टर बड़ा दृश्य', /* [TRANSLATOR_CHECK] */
    facDiscussBtn: '"रुकें और चर्चा करें" ओवरले खोलें', /* [TRANSLATOR_CHECK] */
    facSkipLabel: 'किसी भी स्तर पर जाएँ (डेमो मोड)', /* [TRANSLATOR_CHECK] */
    facJumpSummary: 'अंतिम सारांश पर जाएँ', /* [TRANSLATOR_CHECK] */
    facResetBtn: 'पूरा सत्र रीसेट करें', /* [TRANSLATOR_CHECK] */
    facAnalyticsTitle: 'सत्र विश्लेषण: सबसे अधिक छूटे संकेत', /* [TRANSLATOR_CHECK] */
    facNoData: 'सत्र विश्लेषण देखने के लिए कम से कम एक परिदृश्य पूरा करें।', /* [TRANSLATOR_CHECK] */
    facMissedTimes: '{{count}} बार छूटा / अनदेखा किया गया', /* [TRANSLATOR_CHECK] */
    discussTitle: 'रुकें और चर्चा करें', /* [TRANSLATOR_CHECK] */
    discussPrompt: 'समूह से पूछें: इस स्क्रीन पर क्या जल्दबाज़ी या असामान्य लग रहा है? टैप करने से पहले आप कौन-सा विवरण जाँचेंगे?', /* [TRANSLATOR_CHECK] */
    discussResumeBtn: 'सिमुलेशन फिर शुरू करें', /* [TRANSLATOR_CHECK] */

    switchDeviceMidNote: 'डिवाइस बदला गया: {{device}}', /* [TRANSLATOR_CHECK] */
    activeDeviceLabel: 'डिवाइस: {{device}}', /* [TRANSLATOR_CHECK] */
    levelWord: 'स्तर', /* [TRANSLATOR_CHECK] */
    cluesWord: 'संकेत', /* [TRANSLATOR_CHECK] */
    masteredOnRetryTag: 'दोबारा प्रयास में सीखा', /* [TRANSLATOR_CHECK] */
    revisitedPatternNote: 'इस स्तर में {{count}} पैटर्न नए रूप में दोहराए गए।', /* [TRANSLATOR_CHECK] */
    decisionChoicesAria: 'निर्णय विकल्प', /* [TRANSLATOR_CHECK] */
    scoreOutOfAria: 'स्कोर 2 में से {{score}}', /* [TRANSLATOR_CHECK] */
    onText: 'चालू', /* [TRANSLATOR_CHECK] */
    offText: 'बंद', /* [TRANSLATOR_CHECK] */
    closeFacAria: 'प्रशिक्षक पैनल बंद करें', /* [TRANSLATOR_CHECK] */
    tracksTitle: 'शुरुआत कहाँ से करें चुनें', /* [TRANSLATOR_CHECK] */
    personaPrompt: 'आप पर सबसे ज़्यादा क्या लागू होता है? (वैकल्पिक)', /* [TRANSLATOR_CHECK] */
    recommendedBadge: 'आपके लिए उपयुक्त', /* [TRANSLATOR_CHECK] */
    pilotTag: 'असली घटना आधारित', /* [TRANSLATOR_CHECK] */
    scenariosPlural: '{{count}} स्थितियाँ', /* [TRANSLATOR_CHECK] */
    scenarioSingular: '1 स्थिति', /* [TRANSLATOR_CHECK] */
    browseBasicsBtn: 'सभी 9 बुनियादी सेट देखें', /* [TRANSLATOR_CHECK] */
    hideBasicsBtn: 'सेट छिपाएँ', /* [TRANSLATOR_CHECK] */
    trackProgress: '{{track}} • परिदृश्य {{num}} / {{total}}', /* [TRANSLATOR_CHECK] */
    trackSummaryTitle: '{{track}} पूरा हुआ', /* [TRANSLATOR_CHECK] */
    nextTrackBtn: 'सभी श्रेणियों पर लौटें', /* [TRANSLATOR_CHECK] */
    facTracksLabel: 'किसी भी ट्रैक पर जाएँ', /* [TRANSLATOR_CHECK] */
    facSourcesTitle: 'परिदृश्य स्रोत और सत्यापन स्थिति', /* [TRANSLATOR_CHECK] */
    facSourceVerified: 'स्रोत URL', /* [TRANSLATOR_CHECK] */
    facSourcePending: 'सत्यापन शेष', /* [TRANSLATOR_CHECK] */
    startHereTag: 'यहाँ से शुरू करें', /* [TRANSLATOR_CHECK] */
    skipScenarioBtn: 'छोड़ें / बाहर निकलें', /* [TRANSLATOR_CHECK] */
    skippedLabel: 'छोड़ा गया', /* [TRANSLATOR_CHECK] */
    skippedSummaryNote: ', {{count}} छोड़े गए', /* [TRANSLATOR_CHECK] */
    allSkippedTrackNote: 'इस ट्रैक के सभी परिदृश्य छोड़े गए। आप इन्हें ट्रैक सूची से कभी भी आज़मा सकते हैं।', /* [TRANSLATOR_CHECK] */
    voicePracticeTitle: 'अभ्यास कॉल और वॉइस नोट', /* [TRANSLATOR_CHECK] */
    voicePracticeDescription: 'कॉल उठाएँ या वॉइस नोट खोलें। हर लाइन का पाठ उपलब्ध है।', /* [TRANSLATOR_CHECK] */
    voicePracticeTag: 'कॉल या वॉइस नोट', /* [TRANSLATOR_CHECK] */
    livePracticeTitle: 'लाइव AI चैट', /* [TRANSLATOR_CHECK] */
    livePracticeDescription: 'बातचीत में अपने जवाब लिखें।', /* [TRANSLATOR_CHECK] */
    livePracticeUnavailable: 'लाइव चैट अभी उपलब्ध नहीं है। आप स्क्रिप्ट वाले अभ्यास कर सकते हैं।', /* [TRANSLATOR_CHECK] */
    livePracticeLanguageUnavailable: 'इस भाषा में लाइव चैट उपलब्ध नहीं है।', /* [TRANSLATOR_CHECK] */
    playLiveBtn: 'लाइव चैट शुरू करें', /* [TRANSLATOR_CHECK] */
    liveTag: 'लाइव चैट उपलब्ध नहीं', /* [TRANSLATOR_CHECK] */
    liveNoticeTitle: 'लाइव AI अभ्यास सूचना', /* [TRANSLATOR_CHECK] */
    liveNoticeBody: 'इस मोड में आपके संदेश AI सेवा को भेजे जाते हैं ताकि जवाब बन सकें। केवल नीचे दिए गए नकली अभ्यास कार्ड का ही उपयोग करें। हमारे सर्वर पर कुछ भी सेव नहीं होता, और आप कभी भी स्क्रिप्टेड संस्करण खेल सकते हैं।', /* [TRANSLATOR_CHECK] */
    liveStartBtn: 'लाइव चैट शुरू करें', /* [TRANSLATOR_CHECK] */
    liveUseScriptedBtn: 'स्क्रिप्टेड संस्करण खेलें', /* [TRANSLATOR_CHECK] */
    liveFooterText: 'लाइव अभ्यास: जवाब AI से बनते हैं। केवल नकली कार्ड का विवरण उपयोग करें, असली नंबर या ID नहीं।', /* [TRANSLATOR_CHECK] */
    liveMaskedNote: 'असली दिखने वाला विवरण भेजने से पहले छिपाया गया।', /* [TRANSLATOR_CHECK] */
    liveUnavailableTitle: 'लाइव अभ्यास अभी उपलब्ध नहीं है', /* [TRANSLATOR_CHECK] */
    liveUnavailableBody: 'आप इसके बजाय इस परिदृश्य का स्क्रिप्टेड संस्करण खेल सकते हैं।', /* [TRANSLATOR_CHECK] */
    liveDistressTitle: 'आपकी सुरक्षा के लिए अभ्यास रोका गया', /* [TRANSLATOR_CHECK] */
    liveDistressBody: 'यदि यह वास्तविक जीवन में हो रहा है, तो तुरंत 1930 पर कॉल करें या cybercrime.gov.in पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
    liveDistressSupportTitle: 'अभ्यास समाप्त किया गया', /* [TRANSLATOR_CHECK] */
    liveDistressSupportBody: 'थोड़ा रुकें। यदि आप किसी खतरे में हैं, तो तुरंत 112 पर कॉल करें। अपने पास किसी भरोसेमंद व्यक्ति से बात करें या Tele-MANAS 14416 पर संपर्क करें।', /* [TRANSLATOR_CHECK] */
    livePracticeCardTitle: 'आपका अभ्यास कार्ड (नकली विवरण)', /* [TRANSLATOR_CHECK] */
    liveTurnsLeft: 'शेष बारी: {{count}}', /* [TRANSLATOR_CHECK] */
    liveSendPlaceholder: 'अपना जवाब लिखें...', /* [TRANSLATOR_CHECK] */
    liveSendBtn: 'भेजें', /* [TRANSLATOR_CHECK] */
    liveTranscriptTab: 'चैट रिकॉर्ड', /* [TRANSLATOR_CHECK] */
    liveSafeChecklistTitle: 'आपके सुरक्षित कदम', /* [TRANSLATOR_CHECK] */
    liveNextTacticsTitle: 'वे आगे क्या चाल चलते', /* [TRANSLATOR_CHECK] */
    facLiveToggle: 'लाइव AI चैट मोड (सत्र)', /* [TRANSLATOR_CHECK] */
    sensitiveBannerText: 'संवेदनशील विषय। आप कभी भी बाहर निकल सकते हैं। वास्तविक हेल्पलाइन: 1930 (cybercrime.gov.in)', /* [TRANSLATOR_CHECK] */
    tracks: {
      chats: {
        title: 'चैट, गेम और डेटिंग', /* [TRANSLATOR_CHECK] */
        desc: 'दोस्त के DM से QR अनुरोध, WhatsApp पेयरिंग कोड, गेम ID UPI सौदे और खास कैफे मुलाकातें।', /* [TRANSLATOR_CHECK] */
        persona: 'चैट, गेम और डेटिंग', /* [TRANSLATOR_CHECK] */
      },
      careers: {
        title: 'नौकरी और करियर', /* [TRANSLATOR_CHECK] */
        desc: 'AI वीडियो स्क्रीनिंग लिंक, कोडिंग टेस्ट रिपो और विदेश नौकरी प्रस्ताव।', /* [TRANSLATOR_CHECK] */
        persona: 'नौकरी और करियर', /* [TRANSLATOR_CHECK] */
      },
      campus: {
        title: 'पढ़ाई और कैंपस', /* [TRANSLATOR_CHECK] */
        desc: '48 घंटे में जर्नल समीक्षा, स्कॉलरशिप शुल्क और छात्र खाता किराया प्रस्ताव।', /* [TRANSLATOR_CHECK] */
        persona: 'पढ़ाई और कैंपस', /* [TRANSLATOR_CHECK] */
      },
      bills: {
        title: 'बिल और जुर्माना', /* [TRANSLATOR_CHECK] */
        desc: 'नकली बिजली सहायता रिमोट-एक्सेस ऐप और WhatsApp ई-चालान APK जाल।', /* [TRANSLATOR_CHECK] */
        persona: 'बिल और जुर्माना', /* [TRANSLATOR_CHECK] */
      },
      basics: {
        title: 'बुनियादी सुरक्षा', /* [TRANSLATOR_CHECK] */
        desc: 'सभी 9 मूल स्तर: कूरियर SMS, KYC OTP, नकली अधिकारी कॉल, SIM और UPI सुरक्षा।', /* [TRANSLATOR_CHECK] */
        persona: 'बुनियादी सुरक्षा', /* [TRANSLATOR_CHECK] */
      },
    }
  },

  ta: {
    /* [TRANSLATOR_CHECK] Entire Tamil block requires native copyeditor check for research-lab staff tone */
    skipLink: 'முதன்மை உள்ளடக்கத்திற்குச் செல்லவும்', /* [TRANSLATOR_CHECK] */
    appTitle: 'ஸ்கேம் ஷீல்டு', /* [TRANSLATOR_CHECK] */
    appFullTitle: 'ஸ்கேம் ஷீல்டு: அன்றாட சைபர் பாதுகாப்பு பயிற்சி', /* [TRANSLATOR_CHECK] */
    division: 'AcSIR | Grassroot Innovations Societal Program | December 2026', /* [TRANSLATOR_CHECK] */
    langToggle: 'தமிழ்',
    soundOn: 'ஒலி இயக்கத்தில்', /* [TRANSLATOR_CHECK] */
    soundOff: 'ஒலி நிறுத்தம்', /* [TRANSLATOR_CHECK] */
    facilitatorBtn: 'பயிற்சியாளர் பார்வை', /* [TRANSLATOR_CHECK] */
    footerPrivacy: 'பயிற்சி மட்டுமே: நீங்கள் இங்கு தட்டச்சு செய்யும் எதுவும் சேமிக்கப்படாது.', /* [TRANSLATOR_CHECK] */
    callerAnswer: 'அழைப்பை ஏற்கவும்', /* [TRANSLATOR_CHECK] */
    callerAudioStop: 'ஒலியை நிறுத்துங்கள்', /* [TRANSLATOR_CHECK] */
    callerAudioReplay: 'அழைப்பவரின் குரலை மீண்டும் கேளுங்கள்', /* [TRANSLATOR_CHECK] */
    callerAudioUnavailable: 'ஒலி கிடைக்கவில்லை. உரையைப் படித்துத் தொடரலாம்.', /* [TRANSLATOR_CHECK] */
    callerAudioMuted: 'ஒலி அணைக்கப்பட்டுள்ளது. உரையைப் படித்துத் தொடரலாம்.', /* [TRANSLATOR_CHECK] */
    callerCaptionsOnly: 'தமிழில் உரை மட்டும்', /* [TRANSLATOR_CHECK] */
    footerHelpline: 'மோசடி உதவி எண்: 1930 · cybercrime.gov.in', /* [TRANSLATOR_CHECK] */

    heroTitle: 'ஒரு “கூரியர்” மெசேஜில் லிங்க் வந்துள்ளது. என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
    heroLead: 'போலி பார்சல் கட்டணம், KYC மிரட்டல், UPI பொறி போன்ற இந்தியாவில் நடக்கும் மோசடிச் செய்திகளைத் தட்டும் முன் சரிபார்க்கப் பழகுங்கள்.', /* [TRANSLATOR_CHECK] */
    heroBadge1: 'பதிவு தேவையில்லை', /* [TRANSLATOR_CHECK] */
    heroBadge2: 'குற்றச்சாட்டு இல்லை', /* [TRANSLATOR_CHECK] */
    heroBadge3: 'உண்மை இந்திய மோசடிகள்', /* [TRANSLATOR_CHECK] */
    heroCardTitle: 'பயிற்சி எப்படி இயங்கும்', /* [TRANSLATOR_CHECK] */
    heroCardSteps: [
      'கீழே ஒரு சூழலைத் தேர்ந்தெடுக்கவும்.', /* [TRANSLATOR_CHECK] */
      'திரையில் சந்தேகமான இடத்தைத் தட்டிச் சரிபார்க்கவும்.', /* [TRANSLATOR_CHECK] */
      'உங்கள் முடிவைத் தேர்ந்தெடுத்து, எது ஏமாற்று என்பதைப் பாருங்கள்.' /* [TRANSLATOR_CHECK] */
    ],

    chooseDeviceTitle: 'உங்கள் சாதனத்தைத் தேர்ந்தெடுக்கவும்', /* [TRANSLATOR_CHECK] */
    devices: {
      android: { name: 'தொலைபேசி (Android)', sub: 'மொபைல் SMS, WhatsApp & செயலிகள்' }, /* [TRANSLATOR_CHECK] */
      iphone: { name: 'தொலைபேசி (iPhone)', sub: 'iOS செய்திகள், Safari & அழைப்புகள்' }, /* [TRANSLATOR_CHECK] */
      tablet: { name: 'டேப்லெட்', sub: 'பெரிய தொடுதிரை & இணையம்' }, /* [TRANSLATOR_CHECK] */
      laptop: { name: 'மடிக்கணினி', sub: 'கணினி உலாவி & வலை அரட்டை' } /* [TRANSLATOR_CHECK] */
    },

    levelMapTitle: 'ஒரு சூழலைத் தேர்ந்தெடுக்கவும்', /* [TRANSLATOR_CHECK] */
    levels: {
      1: { title: 'எளிய தூண்டில்', desc: 'பரிசு விளம்பரங்கள், போலி கூரியர் இணைப்புகள் & அவசர KYC OTP பொறிகள்.' }, /* [TRANSLATOR_CHECK] */
      2: { title: 'தனிப்பட்ட குறிவைப்பு', desc: 'போலி இயக்குநர் WhatsApp, ஆபத்தான APK செயலிகள் & வேலை வாய்ப்பு மோசடிகள்.' }, /* [TRANSLATOR_CHECK] */
      3: { title: 'AI காலம்', desc: 'நேரக் கட்டுப்பாடு கொண்ட மோசடிகள்: AI குரல் நகல், டிஜிட்டல் கைது & UPI QR பொறிகள்.' }, /* [TRANSLATOR_CHECK] */
      4: { title: 'பணியிட & தேடல் பொறிகள்', desc: 'பகிரப்பட்ட கணினி WhatsApp Web அமர்வு, தேடல் வாடிக்கையாளர் சேவை & போலி முன்பதிவு தளங்கள்.' }, /* [TRANSLATOR_CHECK] */
      5: { title: 'நவீன நிதி & கணக்கு மோசடிகள்', desc: 'நேரக் கட்டுப்பாடு பொறிகள்: போலி பங்குச் சந்தை செயலிகள், .zip மால்வேர் & மியூல் வங்கிக் கணக்குகள்.' }, /* [TRANSLATOR_CHECK] */
      6: { title: 'தொலைத்தொடர்பு & இணைப்புத் திருட்டு', desc: 'WhatsApp GhostPairing குறியீடு, USSD *21* திருப்பல் & போலி TRAI அழைப்புகள்.' }, /* [TRANSLATOR_CHECK] */
      7: { title: 'SIM மாற்றம், பணம் திரும்ப & Autopay', desc: 'திடீர் eSIM சிக்னல் இழப்பு, தவறான UPI பரிமாற்றம் & மறைக்கப்பட்ட Autopay பொறிகள்.' }, /* [TRANSLATOR_CHECK] */
      8: { title: 'QR ஸ்டிக்கர், மின்சாரம் & அழைப்பிதழ் APK', desc: 'மாற்றப்பட்ட QR ஸ்டிக்கர்கள், திருமண அழைப்பிதழ் APK & மின்சாரம் துண்டிப்பு மிரட்டல்.' }, /* [TRANSLATOR_CHECK] */
      9: { title: 'ஆய்வு நிதி, கார்டு & டீப்ஃபேக்', desc: 'நேரக் கட்டுப்பாடு பொறிகள்: கார்டு/FASTag ஃபிஷிங், போலி ஆய்வு மானியம் & AI வீடியோ அழைப்பு.' } /* [TRANSLATOR_CHECK] */
    },
    levelLocked: 'முந்தைய தொகுப்பை முதலில் முடிக்கவும்', /* [TRANSLATOR_CHECK] */
    levelCompleted: 'முடிந்தது', /* [TRANSLATOR_CHECK] */
    levelReady: 'அடுத்து', /* [TRANSLATOR_CHECK] */
    startLevelBtn: 'தொடங்கு', /* [TRANSLATOR_CHECK] */
    replayLevelBtn: 'மீண்டும்', /* [TRANSLATOR_CHECK] */
    viewSummaryBtn: 'சுருக்கத்தைப் பார்க்கவும்', /* [TRANSLATOR_CHECK] */
    scenariosCount: '3 சிறிய சூழல்கள்', /* [TRANSLATOR_CHECK] */

    preLevel3Title: 'நிலை 3 தொடங்கும் முன்: AI காலம்', /* [TRANSLATOR_CHECK] */
    preLevel3Safety: 'சில நிகழ்வுகள் உண்மையானவை போலவோ அல்லது மன அழுத்தம் தருவதாகவோ இருக்கலாம். நீங்கள் எப்போது வேண்டுமானாலும் நிறுத்தலாம்.', /* [TRANSLATOR_CHECK] */
    preLevel3Desc: 'இந்த நிலையில் நேரக் கவுண்ட்டவுன் மற்றும் நேர்த்தியான AI-பாணி வாசகங்கள் உள்ளன. நீங்கள் விரும்பும் நேரத்தில் இடைநிறுத்தலாம் அல்லது வெளியேறலாம்.', /* [TRANSLATOR_CHECK] */
    preTimedTitle: 'நிலை {{level}} தொடங்கும் முன்: {{title}}', /* [TRANSLATOR_CHECK] */
    preTimedDesc: 'இந்த நிலையில் நேரக் கவுண்ட்டவுன் மற்றும் அழுத்தம் தரும் உண்மை மோசடி உத்திகள் உள்ளன. நீங்கள் விரும்பும் நேரத்தில் இடைநிறுத்தலாம் அல்லது வெளியேறலாம்.', /* [TRANSLATOR_CHECK] */
    beginLevelBtn: 'நிலையைத் தொடங்கு', /* [TRANSLATOR_CHECK] */
    backBtn: 'நிலை வரைபடத்திற்குத் திரும்பு', /* [TRANSLATOR_CHECK] */

    pauseExitBtn: 'இடைநிறுத்து / வெளியேறு', /* [TRANSLATOR_CHECK] */
    scenarioProgress: 'நிலை {{level}} • நிகழ்வு {{num}} / {{total}}', /* [TRANSLATOR_CHECK] */
    retryBadge: 'முறைச் சோதனை (புதிய தோற்றம்)', /* [TRANSLATOR_CHECK] */
    moduleLabel: 'தொகுதி {{mod}}', /* [TRANSLATOR_CHECK] */
    inspectHint: 'குறிப்பு: முடிவெடுக்கும் முன் திரையில் உள்ள புள்ளிக்கோட்டுத் தடயங்களை (URL, அனுப்புநர்) தட்டிச் சோதிக்கவும்.', /* [TRANSLATOR_CHECK] */
    clueInspectorTitle: 'சோதிக்கப்பட்ட தடயம்', /* [TRANSLATOR_CHECK] */
    closeClueBtn: 'மூடு', /* [TRANSLATOR_CHECK] */
    timeRemaining: 'மீதமுள்ள நேரம்: {{sec}}வி', /* [TRANSLATOR_CHECK] */
    timeoutTitle: 'அவசர அழுத்தத்தில் நேரம் முடிந்தது!', /* [TRANSLATOR_CHECK] */
    timeoutSummary: 'மோசடியாளர்கள் உங்களை அவசரப்படுத்த நேர அழுத்தம் கொடுப்பார்கள். எந்தத் தகவலும் கொடுக்காமல் நிறுத்தியது உங்களைப் பாதுகாத்தது; உறுதிப்படுத்துவதும் புகாரளிப்பதும் இன்னும் சிறந்தது.', /* [TRANSLATOR_CHECK] */

    revealHeading: 'மீள் பார்வை & விளக்கம்', /* [TRANSLATOR_CHECK] */
    redFlagCounter: 'ஆபத்து அறிகுறி {{idx}} / {{total}}', /* [TRANSLATOR_CHECK] */
    prevFlagBtn: 'முந்தைய அறிகுறி', /* [TRANSLATOR_CHECK] */
    nextFlagBtn: 'அடுத்த அறிகுறி', /* [TRANSLATOR_CHECK] */
    showAllFlagsBtn: 'அனைத்தும்', /* [TRANSLATOR_CHECK] */
    whatHappened: 'என்ன நடந்தது', /* [TRANSLATOR_CHECK] */
    whatGaveItAway: 'எது காட்டிக் கொடுத்தது', /* [TRANSLATOR_CHECK] */
    whatToDoNext: 'அடுத்த முறை என்ன செய்ய வேண்டும்', /* [TRANSLATOR_CHECK] */
    realCaseSource: 'உண்மை ஆலோசனைகளின் அடிப்படையில்', /* [TRANSLATOR_CHECK] */
    continueBtn: 'தொடரவும்', /* [TRANSLATOR_CHECK] */

    scoreLabels: {
      2: 'நல்ல கவனிப்பு. நீங்கள் பாதுகாப்பாக இருந்தீர்கள்.', /* [TRANSLATOR_CHECK] */
      1: 'நல்ல வேளை. பெரிய ஆபத்திலிருந்து தப்பினீர்கள்.', /* [TRANSLATOR_CHECK] */
      0: 'இது ஏமாற்றிவிட்டது. ஏன் என்று பார்ப்போம்.' /* [TRANSLATOR_CHECK] */
    },

    levelSummaryTitle: 'தொகுப்பு {{level}} முடிந்தது', /* [TRANSLATOR_CHECK] */
    levelSummaryEncourage: 'ஒவ்வொரு செய்தியையும் ஒரு நொடி நிறுத்திச் சோதிக்கும் பழக்கம் நிஜ மோசடியைத் தடுக்கும்.', /* [TRANSLATOR_CHECK] */
    retryQueuedNote: '{{count}} கடினமான முறைகள் புதிய தோற்றத்தில் மீண்டும் வந்தன.', /* [TRANSLATOR_CHECK] */
    nextLevelBtn: 'அடுத்து: தொகுப்பு {{next}}', /* [TRANSLATOR_CHECK] */
    finishSessionBtn: 'அமர்வு சுருக்கத்தைப் பார்க்கவும்', /* [TRANSLATOR_CHECK] */

    finalTitle: 'அமர்வு சுருக்கம்', /* [TRANSLATOR_CHECK] */
    finalSubtitle: 'இந்தப் பயிற்சிக்கான குறிப்புகள் மட்டுமே. எதுவும் சேமிக்கப்படாது.', /* [TRANSLATOR_CHECK] */
    badgeTitles: {
      apprentice: 'முதல் நாள் பார்வை', /* [TRANSLATOR_CHECK] */
      defender: 'கவனமான வாசகர்', /* [TRANSLATOR_CHECK] */
      spotter: 'கூர்மையான பார்வை', /* [TRANSLATOR_CHECK] */
      pro: 'எளிதில் ஏமாறாதவர்' /* [TRANSLATOR_CHECK] */
    },
    statScore: 'மொத்த மதிப்பெண்', /* [TRANSLATOR_CHECK] */
    statAvgTime: 'சராசரி முடிவு நேரம்', /* [TRANSLATOR_CHECK] */
    statClues: 'சோதிக்கப்பட்ட தடயங்கள்', /* [TRANSLATOR_CHECK] */
    statRetries: 'மறு முயற்சியில் கற்றவை', /* [TRANSLATOR_CHECK] */
    breakdownTitle: 'நிகழ்வு விவரம்', /* [TRANSLATOR_CHECK] */
    helplineSummaryTitle: 'இந்த அதிகாரப்பூர்வ உதவி எண்களை நினைவில் கொள்ளுங்கள்', /* [TRANSLATOR_CHECK] */
    helplineSummaryBody: 'சைபர் மோசடி சந்தேகம் ஏற்பட்டால்: உடனே 1930-க்கு அழைக்கவும், cybercrime.gov.in/suspect-search-ல் சந்தேக எண்/UPI/இணையதளத்தைச் சரிபார்த்துப் புகாரளிக்கவும், அல்லது Sanchar Saathi (Chakshu)-ல் பதிவு செய்யவும்.', /* [TRANSLATOR_CHECK] */
    playAgainBtn: 'மீண்டும் விளையாடு', /* [TRANSLATOR_CHECK] */
    switchDeviceBtn: 'சாதனத்தை மாற்று', /* [TRANSLATOR_CHECK] */

    pauseModalTitle: 'பயிற்சி இடைநிறுத்தப்பட்டது', /* [TRANSLATOR_CHECK] */
    pauseModalBody: 'ஆசுவாசப்படுத்திக் கொள்ளுங்கள். நீங்கள் உள்ளீடு செய்த எதுவும் சேமிக்கப்படவோ அனுப்பப்படவோ இல்லை.', /* [TRANSLATOR_CHECK] */
    resumeBtn: 'தொடரவும்', /* [TRANSLATOR_CHECK] */
    exitToMapBtn: 'நிலை வரைபடத்திற்குச் செல்', /* [TRANSLATOR_CHECK] */

    facTitle: 'பயிற்சியாளர் கட்டுப்பாடுகள்', /* [TRANSLATOR_CHECK] */
    facSub: 'நேரடிப் பயிற்சி மற்றும் விளக்கக்காட்சிகளுக்கு (Ctrl+Shift+F)', /* [TRANSLATOR_CHECK] */
    facProjectorLabel: 'புரொஜெக்டர் பெரிய காட்சி', /* [TRANSLATOR_CHECK] */
    facDiscussBtn: '"நிறுத்தி விவாதிக்கவும்" திரையைத் திற', /* [TRANSLATOR_CHECK] */
    facSkipLabel: 'எந்த நிலைக்கும் செல்லவும் (டெமோ)', /* [TRANSLATOR_CHECK] */
    facJumpSummary: 'இறுதிச் சுருக்கத்திற்குச் செல்', /* [TRANSLATOR_CHECK] */
    facResetBtn: 'முழு அமர்வையும் மீட்டமை', /* [TRANSLATOR_CHECK] */
    facAnalyticsTitle: 'அமர்வு பகுப்பாய்வு: அதிகம் தவறவிட்ட அறிகுறிகள்', /* [TRANSLATOR_CHECK] */
    facNoData: 'பகுப்பாய்வைக் காண குறைந்தது ஒரு நிகழ்வையாவது முடிக்கவும்.', /* [TRANSLATOR_CHECK] */
    facMissedTimes: '{{count}} முறை தவறவிடப்பட்டது / சோதிக்கப்படவில்லை', /* [TRANSLATOR_CHECK] */
    discussTitle: 'நிறுத்தி விவாதிக்கவும்', /* [TRANSLATOR_CHECK] */
    discussPrompt: 'அனைவரிடமும் கேளுங்கள்: இந்தத் திரையில் என்ன அவசரம் அல்லது வித்தியாசம் தெரிகிறது? தட்டுவதற்கு முன் எதைச் சரிபார்ப்பீர்கள்?', /* [TRANSLATOR_CHECK] */
    discussResumeBtn: 'பயிற்சியைத் தொடரவும்', /* [TRANSLATOR_CHECK] */

    switchDeviceMidNote: 'சாதனம் மாற்றப்பட்டது: {{device}}', /* [TRANSLATOR_CHECK] */
    activeDeviceLabel: 'சாதனம்: {{device}}', /* [TRANSLATOR_CHECK] */
    levelWord: 'நிலை', /* [TRANSLATOR_CHECK] */
    cluesWord: 'தடயங்கள்', /* [TRANSLATOR_CHECK] */
    masteredOnRetryTag: 'மறு முயற்சியில் தேர்ச்சி', /* [TRANSLATOR_CHECK] */
    revisitedPatternNote: 'இந்த நிலையில் {{count}} முறை(கள்) புதிய தோற்றத்தில் மீண்டும் பயிற்சி செய்யப்பட்டன.', /* [TRANSLATOR_CHECK] */
    decisionChoicesAria: 'முடிவு விருப்பங்கள்', /* [TRANSLATOR_CHECK] */
    scoreOutOfAria: 'மதிப்பெண் 2-க்கு {{score}}', /* [TRANSLATOR_CHECK] */
    onText: 'இயக்கம்', /* [TRANSLATOR_CHECK] */
    offText: 'நிறுத்தம்', /* [TRANSLATOR_CHECK] */
    closeFacAria: 'பயிற்சியாளர் பலகையை மூடு', /* [TRANSLATOR_CHECK] */
    tracksTitle: 'எங்கிருந்து தொடங்குவது என்பதைத் தேர்ந்தெடுக்கவும்', /* [TRANSLATOR_CHECK] */
    personaPrompt: 'உங்களுக்கு எது மிகவும் பொருந்தும்? (விருப்பத்தேர்வு)', /* [TRANSLATOR_CHECK] */
    recommendedBadge: 'உங்களுக்கான பரிந்துரை', /* [TRANSLATOR_CHECK] */
    pilotTag: 'நிஜச் சூழல்', /* [TRANSLATOR_CHECK] */
    scenariosPlural: '{{count}} சூழல்கள்', /* [TRANSLATOR_CHECK] */
    scenarioSingular: '1 சூழல்', /* [TRANSLATOR_CHECK] */
    browseBasicsBtn: 'அனைத்து 9 அடிப்படை நிலைகளையும் பார்', /* [TRANSLATOR_CHECK] */
    hideBasicsBtn: 'நிலைகளை மறை', /* [TRANSLATOR_CHECK] */
    trackProgress: '{{track}} • நிகழ்வு {{num}} / {{total}}', /* [TRANSLATOR_CHECK] */
    trackSummaryTitle: '{{track}} முடிந்தது', /* [TRANSLATOR_CHECK] */
    nextTrackBtn: 'அனைத்துப் பிரிவுகளுக்கும் திரும்பு', /* [TRANSLATOR_CHECK] */
    facTracksLabel: 'எந்தப் பிரிவுக்கும் செல்லவும்', /* [TRANSLATOR_CHECK] */
    facSourcesTitle: 'நிகழ்வு ஆதாரங்கள் & சரிபார்ப்பு', /* [TRANSLATOR_CHECK] */
    facSourceVerified: 'ஆதார URL', /* [TRANSLATOR_CHECK] */
    facSourcePending: 'சரிபார்ப்பு தேவை', /* [TRANSLATOR_CHECK] */
    startHereTag: 'இங்கே தொடங்குக', /* [TRANSLATOR_CHECK] */
    skipScenarioBtn: 'தவிர்க்க / வெளியேறு', /* [TRANSLATOR_CHECK] */
    skippedLabel: 'தவிர்க்கப்பட்டது', /* [TRANSLATOR_CHECK] */
    skippedSummaryNote: ', {{count}} தவிர்க்கப்பட்டது', /* [TRANSLATOR_CHECK] */
    allSkippedTrackNote: 'இந்தப் பிரிவின் அனைத்து நிகழ்வுகளும் தவிர்க்கப்பட்டன. பட்டியலிலிருந்து எப்போது வேண்டுமானாலும் முயற்சிக்கலாம்.', /* [TRANSLATOR_CHECK] */
    voicePracticeTitle: 'பயிற்சி அழைப்புகளும் குரல் செய்திகளும்', /* [TRANSLATOR_CHECK] */
    voicePracticeDescription: 'அழைப்பை ஏற்கவும் அல்லது குரல் செய்தியைத் திறக்கவும். ஒவ்வொரு வரிக்கும் உரை உள்ளது.', /* [TRANSLATOR_CHECK] */
    voicePracticeTag: 'அழைப்பு அல்லது குரல் செய்தி', /* [TRANSLATOR_CHECK] */
    livePracticeTitle: 'நேரடி AI உரையாடல்', /* [TRANSLATOR_CHECK] */
    livePracticeDescription: 'உரையாடலில் உங்கள் பதில்களைத் தட்டச்சு செய்யுங்கள்.', /* [TRANSLATOR_CHECK] */
    livePracticeUnavailable: 'நேரடி உரையாடல் இப்போது கிடைக்கவில்லை. முன்தயாரிக்கப்பட்ட பயிற்சிகளை முயலலாம்.', /* [TRANSLATOR_CHECK] */
    livePracticeLanguageUnavailable: 'இந்த மொழியில் நேரடி உரையாடல் கிடைக்கவில்லை.', /* [TRANSLATOR_CHECK] */
    playLiveBtn: 'நேரடி உரையாடலைத் தொடங்கு', /* [TRANSLATOR_CHECK] */
    liveTag: 'நேரடி உரையாடல் கிடைக்கவில்லை', /* [TRANSLATOR_CHECK] */
    liveNoticeTitle: 'நேரலை AI பயிற்சி அறிவிப்பு', /* [TRANSLATOR_CHECK] */
    liveNoticeBody: 'இந்த முறையில் உங்கள் செய்திகள் பதில்களை உருவாக்க AI சேவைக்கு அனுப்பப்படும். கீழே உள்ள கற்பனைப் பயிற்சி அட்டை விவரங்களை மட்டுமே பயன்படுத்தவும். எங்கள் சேவையகத்தில் எதுவும் சேமிக்கப்படாது.', /* [TRANSLATOR_CHECK] */
    liveStartBtn: 'நேரலை அரட்டை தொடங்கு', /* [TRANSLATOR_CHECK] */
    liveUseScriptedBtn: 'ஸ்கிரிப்ட் பதிப்பை விளையாடு', /* [TRANSLATOR_CHECK] */
    liveFooterText: 'நேரலை பயிற்சி: பதில்கள் AI மூலம் உருவாக்கப்படுகின்றன. உண்மையான எண்களைப் பகிர வேண்டாம்.', /* [TRANSLATOR_CHECK] */
    liveMaskedNote: 'உண்மையானது போன்ற விவரங்கள் அனுப்பும் முன் மறைக்கப்பட்டன.', /* [TRANSLATOR_CHECK] */
    liveUnavailableTitle: 'நேரலை பயிற்சி இப்போது கிடைக்கவில்லை', /* [TRANSLATOR_CHECK] */
    liveUnavailableBody: 'இதற்குப் பதிலாக இந்த நிகழ்வின் ஸ்கிரிப்ட் பதிப்பை விளையாடலாம்.', /* [TRANSLATOR_CHECK] */
    liveDistressTitle: 'உங்கள் பாதுகாப்பிற்காக பயிற்சி நிறுத்தப்பட்டது', /* [TRANSLATOR_CHECK] */
    liveDistressBody: 'இது நிஜ வாழ்க்கையில் நடந்தால், உடனே 1930-க்கு அழைக்கவும் அல்லது cybercrime.gov.in-ல் புகாரளிக்கவும்.', /* [TRANSLATOR_CHECK] */
    liveDistressSupportTitle: 'பயிற்சி முடிக்கப்பட்டது', /* [TRANSLATOR_CHECK] */
    liveDistressSupportBody: 'சிறிது ஓய்வெடுங்கள். அவசர ஆபத்தில் இருந்தால் 112-ஐ அழைக்கவும். அருகிலுள்ள நம்பிக்கையானவரிடம் பேசுங்கள் அல்லது Tele-MANAS 14416-ஐ அழைக்கவும்.', /* [TRANSLATOR_CHECK] */
    livePracticeCardTitle: 'உங்கள் பயிற்சி அட்டை (கற்பனை விவரங்கள்)', /* [TRANSLATOR_CHECK] */
    liveTurnsLeft: 'மீதமுள்ள வாய்ப்புகள்: {{count}}', /* [TRANSLATOR_CHECK] */
    liveSendPlaceholder: 'உங்கள் பதிலை தட்டச்சு செய்க...', /* [TRANSLATOR_CHECK] */
    liveSendBtn: 'அனுப்பு', /* [TRANSLATOR_CHECK] */
    liveTranscriptTab: 'அரட்டைப் பதிவு', /* [TRANSLATOR_CHECK] */
    liveSafeChecklistTitle: 'நீங்கள் எடுத்த பாதுகாப்பான படிகள்', /* [TRANSLATOR_CHECK] */
    liveNextTacticsTitle: 'அவர்கள் அடுத்து முயற்சித்திருக்கக் கூடியவை', /* [TRANSLATOR_CHECK] */
    facLiveToggle: 'நேரலை AI அரட்டை முறை (அமர்வு)', /* [TRANSLATOR_CHECK] */
    sensitiveBannerText: 'உணர்திறன் மிக்க தலைப்பு. எப்போது வேண்டுமானாலும் வெளியேறலாம். உதவி எண்: 1930 (cybercrime.gov.in)', /* [TRANSLATOR_CHECK] */
    tracks: {
      chats: {
        title: 'அரட்டை, கேம் & டேட்டிங்', /* [TRANSLATOR_CHECK] */
        desc: 'நண்பர் DM QR கோரிக்கைகள், WhatsApp இணைப்பு குறியீடு, கேம் ID UPI வர்த்தகம் & குறிப்பிட்ட கஃபே சந்திப்புகள்.', /* [TRANSLATOR_CHECK] */
        persona: 'அரட்டை, கேம் & டேட்டிங்', /* [TRANSLATOR_CHECK] */
      },
      careers: {
        title: 'வேலை & தொழில்', /* [TRANSLATOR_CHECK] */
        desc: 'AI வீடியோ தேர்வு இணைப்புகள், குறியீட்டுத் தேர்வுகள் & வெளிநாட்டு வேலை வாய்ப்புகள்.', /* [TRANSLATOR_CHECK] */
        persona: 'வேலை & தொழில்', /* [TRANSLATOR_CHECK] */
      },
      campus: {
        title: 'படிப்பு & வளாகம்', /* [TRANSLATOR_CHECK] */
        desc: '48 மணி நேர ஆய்வு இதழ் அழைப்புகள், உதவித்தொகை கட்டணம் & மாணவர் கணக்கு வாடகை.', /* [TRANSLATOR_CHECK] */
        persona: 'படிப்பு & வளாகம்', /* [TRANSLATOR_CHECK] */
      },
      bills: {
        title: 'பில் & அபராதம்', /* [TRANSLATOR_CHECK] */
        desc: 'போலி மின்சார உதவி ரிமோட் செயலி மற்றும் WhatsApp ஈ-சலான் APK பொறிகள்.', /* [TRANSLATOR_CHECK] */
        persona: 'பில் & அபராதம்', /* [TRANSLATOR_CHECK] */
      },
      basics: {
        title: 'அடிப்படைப் பாதுகாப்பு', /* [TRANSLATOR_CHECK] */
        desc: 'அனைத்து 9 நிலைகள்: கூரியர் SMS, KYC OTP, தொலைத்தொடர்பு & UPI அன்றாடப் பழக்கங்கள்.', /* [TRANSLATOR_CHECK] */
        persona: 'அடிப்படைப் பாதுகாப்பு', /* [TRANSLATOR_CHECK] */
      },
    }
  }
};

export type TranslationBundle = typeof STRINGS.en;

export function getStrings(lang: LanguageCode): TranslationBundle {
  return STRINGS[lang] || STRINGS.en;
}
