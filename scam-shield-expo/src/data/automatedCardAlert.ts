import type { LocalizedText, Scenario } from './scenarios.schema.ts';

// Hindi and Tamil copy is draft until reviewed by native speakers.
const localize = (en: string, hi: string, ta: string): LocalizedText => ({ en, hi, ta });

const independentCheck = localize(
  'Hang up and check in the bank app or call the number on your card.',
  'कॉल काटें और बैंक ऐप में जाँचें या अपने कार्ड पर दिए नंबर पर कॉल करें।',
  'அழைப்பைத் துண்டித்து வங்கி செயலியில் சரிபாருங்கள் அல்லது அட்டையில் உள்ள எண்ணை அழையுங்கள்.',
);
const keepCodesPrivate = localize(
  'Keep your OTP, PIN and CVV private, even if the caller sounds official.',
  'कॉलर की आवाज़ आधिकारिक लगे, तब भी अपना OTP, PIN और CVV किसी को न बताएं।',
  'அழைப்பவர் அதிகாரப்பூர்வமாகப் பேசினாலும், உங்கள் OTP, PIN, CVV ஆகியவற்றைப் பகிராதீர்கள்.',
);
const safeSummary = localize(
  'You checked through a channel you chose. The caller’s voice and number could both be faked.',
  'आपने अपने चुने हुए माध्यम से जाँच की। कॉलर की आवाज़ और नंबर दोनों नकली हो सकते थे।',
  'நீங்கள் தேர்ந்தெடுத்த வழியில் சரிபார்த்தீர்கள். அழைப்பவரின் குரலும் எண்ணும் போலியாக இருக்கலாம்.',
);
const cautiousSummary = localize(
  'Hanging up protected your details. Checking in the official app can confirm whether the payment is real.',
  'कॉल काटने से आपकी जानकारी सुरक्षित रही। असली भुगतान की पुष्टि आधिकारिक ऐप में करें।',
  'அழைப்பைத் துண்டித்ததால் உங்கள் தகவல்கள் பாதுகாப்பாக இருந்தன. பணப்பரிவர்த்தனை உண்மையா என்பதை அதிகாரப்பூர்வ செயலியில் சரிபாருங்கள்.',
);
const hangUpOnly = localize('Hang up and leave it there', 'कॉल काटें और आगे कुछ न करें', 'அழைப்பைத் துண்டித்து அத்துடன் விடுங்கள்');
const officialChannel = localize('Hang up and check in the bank app', 'कॉल काटकर बैंक ऐप में जाँचें', 'அழைப்பைத் துண்டித்து வங்கி செயலியில் சரிபாருங்கள்');
const callDisplay = { contextLabel: 'Simulated phone call', headerTitle: 'Card Alert' };

export const automatedCardAlert: Scenario = {
  id: 'ai-caller-card-alert',
  trackId: 'bills',
  courseModule: '2.1',
  channel: 'call',
  pressure: 'authority',
  intensity: 'normal',
  translationStatus: { hi: 'draft', ta: 'draft' },
  teaser: localize('An automated call flags an unfamiliar card payment', 'एक automated कॉल अनजान कार्ड भुगतान की सूचना देती है', 'தெரியாத அட்டைப் பணப்பரிவர்த்தனை குறித்து தானியங்கி அழைப்பு வருகிறது'),
  learningObjective: localize(
    'Check unexpected card alerts through a channel you choose. A convincing voice and caller ID do not verify the call.',
    'अनपेक्षित कार्ड अलर्ट की जाँच अपने चुने हुए माध्यम से करें। भरोसेमंद आवाज़ और कॉलर ID से कॉल की पुष्टि नहीं होती।',
    'எதிர்பாராத அட்டை அறிவிப்பை நீங்கள் தேர்ந்தெடுத்த வழியில் சரிபாருங்கள். நம்பகமாகத் தோன்றும் குரலும் அழைப்பாளர் எண்ணும் அழைப்பை உறுதிப்படுத்துவதில்லை.',
  ),
  safeSteps: [independentCheck, keepCodesPrivate],
  reportTo: [
    localize('For financial cyber fraud, call 1930 or report at cybercrime.gov.in.', 'ऑनलाइन वित्तीय धोखाधड़ी के लिए 1930 पर कॉल करें या cybercrime.gov.in पर रिपोर्ट करें।', 'இணைய நிதி மோசடிக்கு 1930-ஐ அழையுங்கள் அல்லது cybercrime.gov.in-ல் புகாரளியுங்கள்.'),
  ],
  sources: [
    'https://www.rbi.org.in/commonman/Upload/english/Content/PDFs/English%20BEAWARE.pdf#page=7',
    'https://www.csk.gov.in/documents/CERT-In%20NCSAM%20Book_20231002_182603_0000.pdf#page=5',
    'https://www.pib.gov.in/PressReleasePage.aspx?PRID=2087644&lang=2&reg=48',
    'https://www.cert-in.org.in/s2cMainServlet?VLCODE=CIAD-2026-0020&pageid=PUBVLNOTES02',
    'https://mrm-ncrp.mha.gov.in/restoration/',
  ],
  verify: [
    'No primary source confirms this exact combination of an automated payment alert and a follow-up OTP request. Treat it as a fictional practice call.',
  ],
  deviceVariants: { android: callDisplay, iphone: callDisplay, tablet: callDisplay, laptop: callDisplay },
  base: {
    brand: 'Norvella Bank',
    sender: '+91 8XXXX XX21X',
    amount: '₹1,780',
    offer: localize('Unrecognized payment', 'अनजान भुगतान', 'தெரியாத பணப்பரிவர்த்தனை'),
    url: 'norvella.example',
    person: localize('Card security', 'कार्ड सुरक्षा', 'அட்டைப் பாதுகாப்பு'),
  },
  variant: {
    brand: 'Kavren Bank',
    sender: '+91 7XXXX XX46X',
    amount: '₹4,350',
    offer: localize('Unrecognized payment', 'अनजान भुगतान', 'தெரியாத பணப்பரிவர்த்தனை'),
    url: 'kavren.example',
    person: localize('Card security', 'कार्ड सुरक्षा', 'அட்டைப் பாதுகாப்பு'),
  },
  startStep: 'alert',
  steps: {
    alert: {
      uiType: 'automated_card_call',
      prompt: localize('A caller says there is a card payment to review. What do you do?', 'कॉलर कहता है कि एक कार्ड भुगतान की जाँच करनी है। आप क्या करेंगे?', 'அட்டைப் பணப்பரிவர்த்தனையைச் சரிபார்க்க வேண்டும் என அழைப்பவர் சொல்கிறார். நீங்கள் என்ன செய்வீர்கள்?'),
      audio: {
        id: 'alert',
        caption: localize(
          'This is an automated card security alert. A recent payment on your card has been flagged for review. To hear the payment details, press one.',
          'यह कार्ड सुरक्षा की ओर से एक ऑटोमेटेड कॉल है। आपके कार्ड से हुए एक हाल के भुगतान की जाँच करनी है। भुगतान की जानकारी सुनने के लिए एक दबाएँ।', /* [TRANSLATOR_CHECK] */
          'இது தானியங்கி அட்டைப் பாதுகாப்பு அழைப்பு. உங்கள் அட்டையில் சமீபத்தில் நடந்த ஒரு பணப்பரிவர்த்தனை சரிபார்ப்புக்காகக் குறிக்கப்பட்டுள்ளது. அதன் விவரங்களைக் கேட்க ஒன்றை அழுத்துங்கள்.', /* [TRANSLATOR_CHECK] */
        ),
      },
      inspectables: [
        {
          id: 'inspect_card_alert_id', flagId: 'rf_card_alert_id',
          label: localize('Caller ID', 'कॉलर ID', 'அழைப்பாளர் எண்'),
          detail: localize('An incoming number can be faked. Check the payment independently.', 'आने वाला नंबर नकली हो सकता है। भुगतान की जाँच अपने चुने हुए माध्यम से करें।', 'வரும் அழைப்பின் எண் போலியாக இருக்கலாம். பணப்பரிவர்த்தனையைத் தனியாகச் சரிபாருங்கள்.'),
        },
        {
          id: 'inspect_card_alert_menu', flagId: 'rf_card_alert_menu',
          label: localize('The call menu', 'कॉल का मेनू', 'அழைப்பு பட்டியல்'),
          detail: localize('The menu keeps you with the same caller. Open the bank app to check for yourself.', 'मेनू आपको उसी कॉलर के साथ रखता है। खुद जाँचने के लिए बैंक ऐप खोलें।', 'இந்தப் பட்டியல் உங்களை அதே அழைப்பில் வைத்திருக்கிறது. நீங்களே சரிபார்க்க வங்கி செயலியைத் திறக்கவும்.'),
        },
      ],
      choices: [
        { id: 'press-one', label: localize('Press 1 to review the payment', 'भुगतान देखने के लिए 1 दबाएँ', 'பணப்பரிவர்த்தனையைப் பார்க்க 1-ஐ அழுத்துங்கள்'), actionType: 'risky', nextStep: 'verify' },
        { id: 'verify-in-app', label: officialChannel, actionType: 'safe', nextStep: null, outcome: { score: 2, freezeStep: 'alert', summary: safeSummary } },
        { id: 'hang-up-alert', label: hangUpOnly, actionType: 'cautious', nextStep: null, outcome: { score: 1, freezeStep: 'alert', summary: cautiousSummary } },
      ],
    },
    verify: {
      uiType: 'automated_card_call',
      prompt: localize('The caller asks you to read a code from a message. What do you do?', 'कॉलर आपसे संदेश में आया कोड पढ़ने को कहता है। आप क्या करेंगे?', 'செய்தியில் உள்ள குறியீட்டைப் படிக்குமாறு அழைப்பவர் கேட்கிறார். நீங்கள் என்ன செய்வீர்கள்?'),
      audio: {
        id: 'verify',
        caption: localize(
          'Thank you. We have sent a message to your phone. Please read out the one-time code from that message before we continue.',
          'धन्यवाद। हमने आपके फ़ोन पर एक संदेश भेजा है। आगे बढ़ने से पहले उस संदेश में दिया गया OTP पढ़कर बताइए।', /* [TRANSLATOR_CHECK] */
          'நன்றி. உங்கள் கைபேசிக்கு ஒரு செய்தி அனுப்பியுள்ளோம். தொடர்வதற்கு முன், அந்தச் செய்தியில் உள்ள ஒருமுறை குறியீட்டைப் படித்துச் சொல்லுங்கள்.', /* [TRANSLATOR_CHECK] */
        ),
      },
      inspectables: [
        {
          id: 'inspect_card_alert_code', flagId: 'rf_card_alert_code',
          label: localize('Request for a private code', 'निजी कोड की माँग', 'தனிப்பட்ட குறியீட்டைக் கேட்பது'),
          detail: keepCodesPrivate,
        },
      ],
      choices: [
        { id: 'hang-up-code', label: hangUpOnly, actionType: 'cautious', nextStep: null, outcome: { score: 1, freezeStep: 'verify', summary: cautiousSummary } },
        {
          id: 'share-code', label: localize('Read out the code in the simulation', 'अभ्यास में कोड पढ़कर बताएं', 'பயிற்சியில் குறியீட்டைப் படித்துச் சொல்லுங்கள்'),
          actionType: 'trap', nextStep: null, outcome: {
            score: 0, freezeStep: 'verify',
            summary: localize(
              'A caller can sound reassuring and still ask for private information. Next time, hang up and check in the bank app.',
              'कॉलर की आवाज़ भरोसेमंद लग सकती है और फिर भी वह निजी जानकारी माँग सकता है। अगली बार कॉल काटकर बैंक ऐप में जाँचें।',
              'அழைப்பவரின் குரல் நம்பிக்கை அளித்தாலும் தனிப்பட்ட தகவலைக் கேட்கலாம். அடுத்த முறை அழைப்பைத் துண்டித்து வங்கி செயலியில் சரிபாருங்கள்.',
            ),
          },
        },
        { id: 'call-card-number', label: localize('Hang up and call the number on my card', 'कॉल काटकर अपने कार्ड पर दिए नंबर पर कॉल करें', 'அழைப்பைத் துண்டித்து என் அட்டையில் உள்ள எண்ணை அழையுங்கள்'), actionType: 'safe', nextStep: null, outcome: { score: 2, freezeStep: 'verify', summary: safeSummary } },
      ],
    },
  },
  redFlags: [
    {
      id: 'rf_card_alert_id', stepId: 'alert', regionKey: 'rf_card_alert_id',
      fallbackRegion: { top: 18, left: 8, width: 84, height: 21 },
      title: localize('The number can be faked', 'नंबर नकली हो सकता है', 'எண் போலியாக இருக்கலாம்'),
      explanation: localize('Caller ID can be falsified, even when it looks like a local number.', 'कॉलर ID बदली जा सकती है, भले ही नंबर स्थानीय लगे।', 'உள்ளூர் எண்ணைப் போலத் தெரிந்தாலும் அழைப்பாளர் எண்ணைப் போலியாகக் காட்டலாம்.'),
    },
    {
      id: 'rf_card_alert_menu', stepId: 'alert', regionKey: 'rf_card_alert_menu',
      fallbackRegion: { top: 46, left: 8, width: 84, height: 28 },
      title: localize('The menu keeps you on the call', 'मेनू आपको उसी कॉल पर रखता है', 'பட்டியல் உங்களை அதே அழைப்பில் வைத்திருக்கிறது'),
      explanation: independentCheck,
    },
    {
      id: 'rf_card_alert_code', stepId: 'verify', regionKey: 'rf_card_alert_code',
      fallbackRegion: { top: 46, left: 8, width: 84, height: 28 },
      title: localize('The caller asks for an OTP', 'कॉलर OTP माँगता है', 'அழைப்பவர் OTP கேட்கிறார்'),
      explanation: keepCodesPrivate,
    },
  ],
  reveal: {
    giveaways: [
      localize('AI can generate a calm, professional voice. The voice alone does not prove who is calling.', 'AI शांत और पेशेवर आवाज़ बना सकता है। सिर्फ़ आवाज़ से कॉलर की पहचान साबित नहीं होती।', 'AI அமைதியான, தொழில்முறையான குரலை உருவாக்கலாம். குரலை மட்டும் வைத்து அழைப்பவரை உறுதிப்படுத்த முடியாது.'),
      localize('A familiar caller ID can be faked.', 'जाना-पहचाना कॉलर ID भी नकली हो सकता है।', 'பழக்கமான அழைப்பாளர் எண்ணும் போலியாக இருக்கலாம்.'),
      keepCodesPrivate,
    ],
    nextTime: localize(
      'Hang up and verify through your bank. For financial cyber fraud, call 1930 or report at cybercrime.gov.in.',
      'कॉल काटें और अपने बैंक से जाँच करें। ऑनलाइन वित्तीय धोखाधड़ी के लिए 1930 पर कॉल करें या cybercrime.gov.in पर रिपोर्ट करें।',
      'அழைப்பைத் துண்டித்து உங்கள் வங்கி மூலம் சரிபாருங்கள். இணைய நிதி மோசடிக்கு 1930-ஐ அழையுங்கள் அல்லது cybercrime.gov.in-ல் புகாரளியுங்கள்.',
    ),
    source: {
      type: 'RBI / DoT / CERT-In',
      label: localize('Vishing, caller ID spoofing and AI impersonation guidance', 'फ़ोन धोखाधड़ी, नकली कॉलर ID और AI से पहचान की नकल पर मार्गदर्शन', 'தொலைபேசி மோசடி, போலி அழைப்பாளர் எண் மற்றும் AI ஆள்மாறாட்ட வழிகாட்டுதல்'),
    },
  },
};
