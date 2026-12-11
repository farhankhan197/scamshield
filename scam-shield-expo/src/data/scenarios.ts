import type { Scenario } from './scenarios.schema';
import { automatedCardAlert } from './automatedCardAlert.ts';
import { scriptedVoiceScenes } from './scriptedVoiceScenes.ts';

export const LEGACY_SCENARIOS: Scenario[] = [
  // ---------------- LEVEL 1: EASY BAIT ----------------
  {
    id: 'scn_1_voucher_phish',
    level: 1,
    learningObjective: {
      en: 'Spot lookalike URLs and credential-harvesting prize ads.',
      hi: 'नकली URL और पासवर्ड चुराने वाले इनामी विज्ञापनों को पहचानना।', /* [TRANSLATOR_CHECK] */
      ta: 'போலி URL மற்றும் கடவுச்சொல் திருடும் பரிசு விளம்பரங்களை அடையாளம் காணுதல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '1.1',
    channel: 'browser',
    deviceVariants: {
      android: { contextLabel: 'Mobile Chrome Pop-up', headerTitle: 'Daily News India' },
      iphone: { contextLabel: 'Mobile Safari Pop-up', headerTitle: 'Daily News India' },
      tablet: { contextLabel: 'Tablet Browser Banner', headerTitle: 'Daily News India' },
      laptop: { contextLabel: 'Desktop Browser Pop-up Ad', headerTitle: 'Daily News Portal' }
    },
    base: {
      brand: 'Amazen',
      offer: { en: 'Free Smartphone or ₹5,000 Shopping Voucher', hi: 'मुफ़्त स्मार्टफोन या ₹5,000 शॉपिंग वाउचर', /* [TRANSLATOR_CHECK] */ ta: 'இலவச ஸ்மார்ட்போன் அல்லது ₹5,000 ஷாப்பிங் வவுச்சர்' /* [TRANSLATOR_CHECK] */ },
      url: 'http://amazen-rewards-claim.in/spin',
      amount: '₹5,000',
      sender: 'Promo-Alert',
      person: { en: 'Lucky Visitor #409', hi: 'लकी विज़िटर #409', /* [TRANSLATOR_CHECK] */ ta: 'அதிர்ஷ்ட பார்வையாளர் #409' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'FlipCart',
      offer: { en: 'Festive Mega Bonus: ₹7,500 Gift Card', hi: 'फेस्टिव मेगा बोनस: ₹7,500 गिफ्ट कार्ड', /* [TRANSLATOR_CHECK] */ ta: 'பண்டிகை மெகா போனஸ்: ₹7,500 பரிசு அட்டை' /* [TRANSLATOR_CHECK] */ },
      url: 'http://flipcart-festive-bonus.com/claim',
      amount: '₹7,500',
      sender: 'Deal-Hub',
      person: { en: 'Selected Shopper #812', hi: 'चयनित ग्राहक #812', /* [TRANSLATOR_CHECK] */ ta: 'தேர்ந்தெடுக்கப்பட்ட வாடிக்கையாளர் #812' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's1_ad',
    steps: {
      s1_ad: {
        uiType: 'browser_ad',
        prompt: {
          en: 'While reading the news, this flashing banner pops up. What do you do?',
          hi: 'खबरें पढ़ते समय यह चमकता हुआ बैनर सामने आता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'செய்தி படிக்கும்போது இந்த மின்னும் விளம்பரம் தோன்றுகிறது. நீங்கள் என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_1_url',
            flagId: 'rf_1_url',
            label: { en: 'Address Bar', hi: 'एड्रेस बार', /* [TRANSLATOR_CHECK] */ ta: 'முகவரிப் பட்டை' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'The link points to "{{url}}" — NOT the official {{brand}}.in site, and uses unencrypted HTTP.',
              hi: 'लिंक "{{url}}" पर जाता है — यह आधिकारिक {{brand}}.in साइट नहीं है और असुरक्षित HTTP का उपयोग करता है।', /* [TRANSLATOR_CHECK] */
              ta: 'இந்த இணைப்பு "{{url}}"-க்குச் செல்கிறது — இது அதிகாரப்பூர்வ {{brand}}.in தளம் அல்ல, மேலும் பாதுகாப்பற்ற HTTP பயன்படுத்துகிறது.' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_1_offer',
            flagId: 'rf_1_bait',
            label: { en: 'Prize Offer Banner', hi: 'इनाम ऑफर बैनर', /* [TRANSLATOR_CHECK] */ ta: 'பரிசு சலுகை பேனர்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Promises a {{offer}} with zero contest entry, plus a fake "2 minutes left" timer.',
              hi: 'बिना किसी प्रतियोगिता के {{offer}} का वादा और नकली "2 मिनट बाकी" टाइमर।', /* [TRANSLATOR_CHECK] */
              ta: 'எந்தப் போட்டியும் இன்றி {{offer}} தருவதாகவும், போலி "2 நிமிடம் மீதி" நேரமும் காட்டுகிறது.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c1_click',
            label: { en: 'Tap "Claim {{amount}} Now" to see if it is real', hi: 'असली है या नहीं देखने के लिए "अभी {{amount}} क्लेम करें" पर टैप करें', /* [TRANSLATOR_CHECK] */ ta: 'உண்மையா எனப் பார்க்க "இப்போதே {{amount}} பெறுக" என்பதைத் தட்டவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's1_login'
          },
          {
            id: 'c1_verify',
            label: { en: 'Close the tab and check the official {{brand}} app/website directly', hi: 'टैब बंद करें और सीधे आधिकारिक {{brand}} ऐप/वेबसाइट पर जाँच करें', /* [TRANSLATOR_CHECK] */ ta: 'தாவலை மூடிவிட்டு நேரடியாக அதிகாரப்பூர்வ {{brand}} செயலி/தளத்தில் சரிபார்க்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's1_ad',
              summary: {
                en: 'Smart move! You avoided the fake pop-up completely and checked only through a trusted official route.',
                hi: 'समझदारी भरा कदम! आपने नकली पॉप-अप को नज़रअंदाज़ किया और केवल आधिकारिक ऐप/साइट से जाँच की।', /* [TRANSLATOR_CHECK] */
                ta: 'புத்திசாலித்தனமான முடிவு! போலி விளம்பரத்தைத் தவிர்த்து அதிகாரப்பூர்வ வழியில் மட்டுமே சரிபார்த்தீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c1_ignore',
            label: { en: 'Close the pop-up and continue reading', hi: 'पॉप-अप बंद करें और पढ़ना जारी रखें', /* [TRANSLATOR_CHECK] */ ta: 'விளம்பரத்தை மூடிவிட்டு தொடர்ந்து படிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's1_ad',
              summary: {
                en: 'Good instinct — you closed the bait safely. Checking via an official source or reporting the bad ad earns full marks.',
                hi: 'अच्छी सूझबूझ — आपने सुरक्षित रूप से पॉप-अप बंद कर दिया। आधिकारिक स्रोत से पुष्टि या रिपोर्ट करने पर पूरे अंक मिलते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல விழிப்புணர்வு — பாதுகாப்பாக விளம்பரத்தை மூடிவிட்டீர்கள். அதிகாரப்பூர்வ தளத்தில் உறுதிப்படுத்தினால் முழு மதிப்பெண் கிடைக்கும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s1_login: {
        uiType: 'fake_login',
        prompt: {
          en: 'The link opened this login page asking for your email and {{brand}} password to deposit {{amount}}. What now?',
          hi: 'लिंक से यह लॉगिन पेज खुला जो {{amount}} पाने के लिए आपका ईमेल और {{brand}} पासवर्ड माँग रहा है। अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{amount}} பெற உங்கள் மின்னஞ்சல் மற்றும் {{brand}} கடவுச்சொல்லைக் கேட்கும் இந்த உள்நுழைவுப் பக்கம் திறந்துள்ளது. இப்போது என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_1_login_url',
            flagId: 'rf_1_url',
            label: { en: 'Fake Login URL', hi: 'नकली लॉगिन URL', /* [TRANSLATOR_CHECK] */ ta: 'போலி உள்நுழைவு URL' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Domain is "{{url}}" — real {{brand}} never asks for your password on a third-party domain.',
              hi: 'डोमेन "{{url}}" है — असली {{brand}} कभी किसी बाहरी डोमेन पर पासवर्ड नहीं माँगता।', /* [TRANSLATOR_CHECK] */
              ta: 'தளம் "{{url}}" — உண்மையான {{brand}} ஒருபோதும் மூன்றாம் தரப்புத் தளத்தில் கடவுச்சொல்லைக் கேட்காது.' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_1_form',
            flagId: 'rf_1_form',
            label: { en: 'Password Field', hi: 'पासवर्ड बॉक्स', /* [TRANSLATOR_CHECK] */ ta: 'கடவுச்சொல் பெட்டி' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Asking for your email password or shopping password to "send a prize" is classic credential theft.',
              hi: '"इनाम भेजने" के लिए ईमेल या अकाउंट पासवर्ड माँगना सीधे अकाउंट हैकिंग का तरीका है।', /* [TRANSLATOR_CHECK] */
              ta: '"பரிசு அனுப்ப" மின்னஞ்சல் அல்லது கணக்கு கடவுச்சொல் கேட்பது கணக்கைத் திருடும் வழக்கம்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c1_submit',
            label: { en: 'Enter your email & password and submit to claim {{amount}}', hi: '{{amount}} पाने के लिए ईमेल और पासवर्ड डालकर सबमिट करें', /* [TRANSLATOR_CHECK] */ ta: '{{amount}} பெற மின்னஞ்சல் மற்றும் கடவுச்சொல் உள்ளிட்டு சமர்ப்பிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's1_login',
              summary: {
                en: 'Uh oh — that fake page sent your email and password straight to attackers! In real life, they would try that same password on your bank and work email.',
                hi: 'ओह! इस नकली पेज ने आपका ईमेल और पासवर्ड सीधे ठगों को भेज दिया। असली जीवन में वे इसी पासवर्ड से आपके बैंक और ऑफिस ईमेल में घुसने की कोशिश करते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ! அந்தப் போலி பக்கம் உங்கள் மின்னஞ்சல் மற்றும் கடவுச்சொல்லை மோசடியாளர்களுக்கு அனுப்பிவிட்டது. நிஜத்தில் அதே கடவுச்சொல்லை வங்கி மற்றும் அலுவலக மின்னஞ்சலில் முயற்சிப்பார்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c1_nearmiss',
            label: { en: 'Close the page right away without typing anything', hi: 'कुछ भी टाइप किए बिना तुरंत पेज बंद कर दें', /* [TRANSLATOR_CHECK] */ ta: 'எதையும் தட்டச்சு செய்யாமல் உடனே பக்கத்தை மூடவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's1_login',
              summary: {
                en: 'Close call! Clicking the ad brought you to a trap, but stopping before typing your password kept your account safe.',
                hi: 'बाल-बाल बचे! विज्ञापन पर क्लिक करने से आप जाल तक पहुँच गए थे, लेकिन पासवर्ड टाइप न करके आपने खुद को बचा लिया।', /* [TRANSLATOR_CHECK] */
                ta: 'நெருங்கிய தப்பிப்பு! இணைப்பைத் திறந்தாலும் கடவுச்சொல் உள்ளிடாமல் நிறுத்தியதால் உங்கள் கணக்கு தப்பியது.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c1_report',
            label: { en: 'Do not type anything, close it, and report the phishing link to IT / cybercrime.gov.in', hi: 'कुछ टाइप न करें, बंद करें और IT डेस्क / cybercrime.gov.in पर फ़िशिंग लिंक की रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'எதுவும் உள்ளிடாமல் மூடி, IT பிரிவு / cybercrime.gov.in-ல் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's1_login',
              summary: {
                en: 'Great recovery! Even after opening the link, you spotted the fake URL, protected your password, and reported it.',
                hi: 'शानदार सुधार! लिंक खुलने के बाद भी आपने नकली URL पहचान लिया, पासवर्ड बचाया और रिपोर्ट भी किया।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறப்பான மீட்சி! இணைப்பு திறந்த பிறகும் போலி URL-ஐக் கண்டறிந்து, கடவுச்சொல்லைப் பாதுகாத்துப் புகாரளித்தீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_1_bait',
        stepId: 's1_ad',
        regionKey: 'rf_1_bait',
        fallbackRegion: { top: 24, left: 6, width: 88, height: 38 },
        title: { en: 'Too-Good-to-Be-True Prize', hi: 'अविश्वसनीय इनाम का लालच', /* [TRANSLATOR_CHECK] */ ta: 'நம்ப முடியாத பரிசுத் தூண்டில்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Random websites never give away {{amount}} vouchers or phones just for clicking a pop-up.',
          hi: 'कोई भी अनजान वेबसाइट केवल क्लिक करने पर {{amount}} का वाउचर या फ़ोन मुफ़्त नहीं देती।', /* [TRANSLATOR_CHECK] */
          ta: 'எந்தவொரு தளமும் வெறும் விளம்பரத்தைத் தட்டியதற்காக {{amount}} வவுச்சரோ போனோ இலவசமாகத் தராது.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_1_url',
        stepId: 's1_login',
        regionKey: 'rf_1_url',
        fallbackRegion: { top: 8, left: 4, width: 92, height: 11 },
        title: { en: 'Lookalike Fake Domain', hi: 'मिलता-जुलता नकली डोमेन', /* [TRANSLATOR_CHECK] */ ta: 'ஒத்த தோற்றமுள்ள போலி இணைய முகவரி' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Look closely at "{{url}}". Hyphens and extra words like "-rewards-claim" disguise a fake site.',
          hi: '"{{url}}" को ध्यान से देखें। असली ब्रांड के नाम के साथ अतिरिक्त शब्द जोड़कर नकली साइट बनाई जाती है।', /* [TRANSLATOR_CHECK] */
          ta: '"{{url}}" என்பதைக் கவனிக்கவும். "-rewards-claim" போன்ற கூடுதல் சொற்களால் போலி தளம் மறைக்கப்படுகிறது.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_1_form',
        stepId: 's1_login',
        regionKey: 'rf_1_form',
        fallbackRegion: { top: 44, left: 8, width: 84, height: 42 },
        title: { en: 'Password Asked to "Claim"', hi: '"इनाम पाने" के लिए पासवर्ड माँगना', /* [TRANSLATOR_CHECK] */ ta: '"பரிசு பெற" கடவுச்சொல் கேட்பது' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'You never need to enter your account password to receive a genuine discount or refund.',
          hi: 'किसी असली वाउचर या रिफंड को पाने के लिए कभी भी पासवर्ड दर्ज करने की ज़रूरत नहीं होती।', /* [TRANSLATOR_CHECK] */
          ta: 'உண்மையான தள்ளுபடி அல்லது பரிசு பெற உங்கள் கணக்கு கடவுச்சொல்லை ஒருபோதும் உள்ளிடத் தேவையில்லை.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Fake urgency countdown + free {{amount}} prize bait.', hi: 'नकली समय सीमा और {{amount}} के मुफ़्त इनाम का लालच।', /* [TRANSLATOR_CHECK] */ ta: 'போலி அவசர நேரக்கடிகாரம் + இலவச {{amount}} பரிசுத் தூண்டில்.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Lookalike domain "{{url}}" instead of official {{brand}}.in.', hi: 'आधिकारिक {{brand}}.in के बजाय नकली डोमेन "{{url}}"।', /* [TRANSLATOR_CHECK] */ ta: 'அதிகாரப்பூர்வ {{brand}}.in-க்கு பதிலாக போலி முகவரி "{{url}}".' /* [TRANSLATOR_CHECK] */ },
        { en: 'Login form harvesting email & password.', hi: 'ईमेल और पासवर्ड चुराने वाला नकली लॉगिन फ़ॉर्म।', /* [TRANSLATOR_CHECK] */ ta: 'மின்னஞ்சல் & கடவுச்சொல் திருடும் போலி உள்நுழைவுப் படிவம்.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Always type official site names yourself or use the verified app; report phishing links at cybercrime.gov.in or helpline 1930.',
        hi: 'हमेशा आधिकारिक वेबसाइट खुद टाइप करें या सत्यापित ऐप खोलें; फ़िशिंग लिंक की रिपोर्ट cybercrime.gov.in या 1930 पर करें।', /* [TRANSLATOR_CHECK] */
        ta: 'எப்போதும் அதிகாரப்பூர்வ தளத்தை நீங்களே தட்டச்சு செய்யவும்; போலி இணைப்புகளை cybercrime.gov.in அல்லது 1930-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'CERT-In / I4C',
        label: { en: 'CERT-In & I4C Cyber Dost Phishing Advisory', hi: 'CERT-In एवं I4C साइबर दोस्त फ़िशिंग परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'CERT-In & I4C சைபர் தோஸ்த் ஃபிஷிங் எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  {
    id: 'scn_2_courier_sms',
    level: 1,
    learningObjective: {
      en: 'Recognise smishing messages with shortened URLs and fake re-delivery fees.',
      hi: 'छोटे लिंक (Short URL) और नकली डिलीवरी शुल्क वाले SMS स्कैम की पहचान करना।', /* [TRANSLATOR_CHECK] */
      ta: 'சுருக்கப்பட்ட URL மற்றும் போலி மறு-விநியோகக் கட்டண SMS மோசடிகளை அடையாளம் காணுதல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '1.2',
    channel: 'sms',
    deviceVariants: {
      android: { contextLabel: 'Android Messages (SMS)', headerTitle: 'Messages' },
      iphone: { contextLabel: 'iPhone iMessage / SMS', headerTitle: 'Messages' },
      tablet: { contextLabel: 'Tablet Synced SMS Alert', headerTitle: 'Messages Sync' },
      laptop: { contextLabel: 'Browser Messages Web Tab', headerTitle: 'Messages for Web' }
    },
    base: {
      brand: 'BharatPost',
      offer: { en: 'Parcel IN8842 held due to incomplete address', hi: 'अधूरे पते के कारण पार्सल IN8842 रुका हुआ है', /* [TRANSLATOR_CHECK] */ ta: 'முழுமையற்ற முகவரி காரணமாக பார்சல் IN8842 நிறுத்தப்பட்டுள்ளது' /* [TRANSLATOR_CHECK] */ },
      url: 'bit.ly/bp-addr92',
      amount: '₹25',
      sender: '+91-81042-77319',
      person: { en: 'bharatpost-redeliver.xyz', hi: 'bharatpost-redeliver.xyz', ta: 'bharatpost-redeliver.xyz' }
    },
    variant: {
      brand: 'QuickDeliver',
      offer: { en: 'Shipment QD4910 failed delivery — confirm pin code', hi: 'पार्सल QD4910 की डिलीवरी विफल — पिन कोड पुष्टि करें', /* [TRANSLATOR_CHECK] */ ta: 'பார்சல் QD4910 விநியோகம் தோல்வி — பின் கோடை உறுதிப்படுத்தவும்' /* [TRANSLATOR_CHECK] */ },
      url: 'tiny.cc/qd-track4',
      amount: '₹49',
      sender: '+91-70931-62044',
      person: { en: 'quickdeliver-verify.top', hi: 'quickdeliver-verify.top', ta: 'quickdeliver-verify.top' }
    },
    startStep: 's2_sms',
    steps: {
      s2_sms: {
        uiType: 'sms_thread',
        prompt: {
          en: 'You just received this SMS about a held parcel. What is your next step?',
          hi: 'आपको पार्सल रुकने के बारे में यह SMS मिला है। आपका अगला कदम क्या होगा?', /* [TRANSLATOR_CHECK] */
          ta: 'நிறுத்தப்பட்ட பார்சல் குறித்து இந்த SMS வந்துள்ளது. உங்கள் அடுத்த நடவடிக்கை என்ன?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_2_sender',
            flagId: 'rf_2_sender',
            label: { en: 'Sender Number', hi: 'भेजने वाले का नंबर', /* [TRANSLATOR_CHECK] */ ta: 'அனுப்புநர் எண்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Sent from a regular 10-digit mobile number ({{sender}}), not an official verified header.',
              hi: 'यह किसी सामान्य 10-अंकीय मोबाइल नंबर ({{sender}}) से आया है, आधिकारिक सेंडर ID से नहीं।', /* [TRANSLATOR_CHECK] */
              ta: 'அதிகாரப்பூர்வ குறியீட்டிலிருந்து அல்லாமல் சாதாரண 10 இலக்க மொபைல் எண்ணிலிருந்து ({{sender}}) வந்துள்ளது.' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_2_shortlink',
            flagId: 'rf_2_shortlink',
            label: { en: 'Shortened Link', hi: 'छोटा किया गया लिंक', /* [TRANSLATOR_CHECK] */ ta: 'சுருக்கப்பட்ட இணைப்பு' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: '"{{url}}" hides the real destination website so you cannot tell where it goes.',
              hi: '"{{url}}" असली वेबसाइट का पता छुपाता है ताकि आप पहचान न सकें कि लिंक कहाँ ले जा रहा है।', /* [TRANSLATOR_CHECK] */
              ta: '"{{url}}" என்பது உண்மையான இணையதள முகவரியை மறைப்பதால், எங்கே செல்கிறது எனத் தெரியாது.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c2_tap',
            label: { en: 'Tap {{url}} to update the address quickly', hi: 'जल्दी से पता अपडेट करने के लिए {{url}} पर टैप करें', /* [TRANSLATOR_CHECK] */ ta: 'விரைவாக முகவரியைப் புதுப்பிக்க {{url}}-ஐத் தட்டவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's2_fee'
          },
          {
            id: 'c2_official',
            label: { en: 'Open the official {{brand}} site/app separately to check if you even have a parcel', hi: 'जाँचने के लिए सीधे आधिकारिक {{brand}} साइट/ऐप खोलें', /* [TRANSLATOR_CHECK] */ ta: 'உண்மையில் பார்சல் உள்ளதா என அறிய அதிகாரப்பூர்வ {{brand}} தளம்/செயலியைத் தனியே திறக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's2_sms',
              summary: {
                en: 'Spot on! Official courier portals never need a random bit.ly link from a mobile number.',
                hi: 'बिल्कुल सही! असली कूरियर सेवाएँ कभी निजी मोबाइल नंबर से संदिग्ध शॉर्ट लिंक नहीं भेजतीं।', /* [TRANSLATOR_CHECK] */
                ta: 'மிகச் சரி! உண்மையான கூரியர் நிறுவனங்கள் தனிப்பட்ட மொபைல் எண்ணிலிருந்து சுருக்க இணைப்புகளை அனுப்பாது.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c2_ignore',
            label: { en: 'Ignore and delete the SMS', hi: 'SMS को अनदेखा करें और डिलीट कर दें', /* [TRANSLATOR_CHECK] */ ta: 'SMS-ஐப் புறக்கணித்து நீக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's2_sms',
              summary: {
                en: 'Safe choice! You stayed out of trouble. Checking the official portal or reporting the SMS on Chakshu gets full points.',
                hi: 'सुरक्षित निर्णय! आप खतरे से बच गए। आधिकारिक पोर्टल पर जाँच या चक्षु पर रिपोर्ट करने पर पूरे अंक मिलते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'பாதுகாப்பான முடிவு! ஆபத்தைத் தவிர்த்தீர்கள். அதிகாரப்பூர்வ தளத்தில் சரிபார்த்தாலோ Chakshu-வில் புகாரளித்தாலோ முழு மதிப்பெண் கிடைக்கும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s2_fee: {
        uiType: 'payment_form',
        prompt: {
          en: 'The link opens "{{person}}" asking for a tiny {{amount}} re-delivery fee by Card or UPI. What do you do?',
          hi: 'लिंक "{{person}}" खोलता है जो कार्ड या UPI से मात्र {{amount}} का री-डिलीवरी शुल्क माँगता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'இந்த இணைப்பு "{{person}}" பக்கத்தைத் திறந்து கார்டு அல்லது UPI மூலம் சிறிய {{amount}} கட்டணம் கேட்கிறது. என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_2_fee_url',
            flagId: 'rf_2_shortlink',
            label: { en: 'Expanded Website URL', hi: 'खुली हुई वेबसाइट का URL', /* [TRANSLATOR_CHECK] */ ta: 'விரிந்த இணையதள URL' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'The short link expanded to "{{person}}" — a suspicious domain unrelated to {{brand}}.',
              hi: 'छोटा लिंक "{{person}}" पर खुला — यह {{brand}} से जुड़ा कोई आधिकारिक डोमेन नहीं है।', /* [TRANSLATOR_CHECK] */
              ta: 'சுருக்க இணைப்பு "{{person}}"-க்குத் திறந்தது — இது {{brand}}-உடன் தொடர்பில்லாத சந்தேகத்திற்குரிய தளம்.' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_2_fee_box',
            flagId: 'rf_2_fee',
            label: { en: 'Small Re-delivery Fee', hi: 'छोटा री-डिलीवरी शुल्क', /* [TRANSLATOR_CHECK] */ ta: 'சிறிய மறு-விநியோகக் கட்டணம்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Asking for just {{amount}} lowers your guard — entering card/OTP details lets scammers drain thousands.',
              hi: 'सिर्फ {{amount}} की छोटी रकम माँगकर भरोसा जीता जाता है — कार्ड/OTP डालने पर हज़ारों रुपये कट सकते हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'வெறும் {{amount}} மட்டும் கேட்பதால் நம்பிக்கை ஏற்படும் — கார்டு/OTP விவரங்களை உள்ளிட்டால் ஆயிரக்கணக்கில் பணம் திருடப்படும்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c2_pay',
            label: { en: 'Pay {{amount}} by card/UPI just to get the parcel delivered', hi: 'पार्सल मँगवाने के लिए कार्ड/UPI से {{amount}} का भुगतान करें', /* [TRANSLATOR_CHECK] */ ta: 'பார்சல் கிடைக்க கார்டு/UPI மூலம் {{amount}} செலுத்தவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's2_fee',
              summary: {
                en: 'Watch out! The ₹25/₹49 fee is only a lure to capture your full card number, CVV, and OTP for a massive unauthorised charge.',
                hi: 'सावधान! यह छोटी फीस सिर्फ आपके कार्ड नंबर, CVV और OTP चुराने का बहाना है ताकि बड़ी रकम निकाली जा सके।', /* [TRANSLATOR_CHECK] */
                ta: 'கவனம்! அந்த ₹25/₹49 கட்டணம் உங்கள் முழு கார்டு எண், CVV மற்றும் OTP-ஐத் திருட மட்டுமே உருவாக்கப்பட்ட தூண்டில்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c2_nearmiss',
            label: { en: 'Back out — never pay a surprise fee on an odd website', hi: 'पीछे हटें — किसी अजीब वेबसाइट पर अचानक मांगा शुल्क न दें', /* [TRANSLATOR_CHECK] */ ta: 'பின்வாங்கவும் — விசித்திரமான தளத்தில் திடீர்க் கட்டணம் செலுத்த வேண்டாம்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's2_fee',
              summary: {
                en: 'Near-miss! You clicked the shortened link, but stopped before entering any payment details.',
                hi: 'बाल-बाल बचे! आपने छोटे लिंक पर क्लिक तो किया, लेकिन भुगतान विवरण डालने से पहले रुक गए।', /* [TRANSLATOR_CHECK] */
                ta: 'நெருங்கிய தப்பிப்பு! சுருக்க இணைப்பைத் தட்டினாலும் பணம் செலுத்தும் விவரங்களை உள்ளிடாமல் நின்றுவிட்டீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c2_report',
            label: { en: 'Close the page, verify on official {{brand}}, and report the SMS on 1930 / Chakshu', hi: 'पेज बंद करें, आधिकारिक {{brand}} पर जाँचें और 1930 / चक्षु पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'பக்கத்தை மூடி, அதிகாரப்பூர்வ {{brand}}-ல் சரிபார்த்து 1930 / Chakshu-வில் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's2_fee',
              summary: {
                en: 'Excellent save! You spotted the bogus domain and fee trap, protected your money, and reported it.',
                hi: 'बेहतरीन बचाव! आपने नकली वेबसाइट और शुल्क के जाल को पहचानकर पैसे बचाए और रिपोर्ट भी की।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறப்பான பாதுகாப்பு! போலி தளம் மற்றும் கட்டணப் பொறியைக் கண்டறிந்து பணத்தைக் காத்துப் புகாரளித்தீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_2_sender',
        stepId: 's2_sms',
        regionKey: 'rf_2_sender',
        fallbackRegion: { top: 8, left: 6, width: 88, height: 14 },
        title: { en: 'Personal Mobile Number Sender', hi: 'व्यक्तिगत मोबाइल नंबर से संदेश', /* [TRANSLATOR_CHECK] */ ta: 'தனிப்பட்ட மொபைல் எண்ணிலிருந்து வந்த SMS' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Legitimate postal/courier alerts come from registered sender IDs, not random +91 mobile numbers.',
          hi: 'असली डाक या कूरियर संदेश पंजीकृत सेंडर ID से आते हैं, किसी अनजान +91 मोबाइल नंबर से नहीं।', /* [TRANSLATOR_CHECK] */
          ta: 'உண்மையான தபால்/கூரியர் செய்திகள் பதிவு செய்யப்பட்ட Sender ID-யிலிருந்தே வரும்; +91 மொபைல் எண்ணிலிருந்து அல்ல.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_2_shortlink',
        stepId: 's2_sms',
        regionKey: 'rf_2_shortlink',
        fallbackRegion: { top: 36, left: 8, width: 82, height: 18 },
        title: { en: 'Hidden Destination (Short Link)', hi: 'छुपा हुआ पता (शॉर्ट लिंक)', /* [TRANSLATOR_CHECK] */ ta: 'மறைக்கப்பட்ட முகவரி (சுருக்க இணைப்பு)' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Short links like {{url}} mask fake domains like "{{person}}".',
          hi: '{{url}} जैसे छोटे लिंक "{{person}}" जैसी नकली वेबसाइट को छुपाते हैं।', /* [TRANSLATOR_CHECK] */
          ta: '{{url}} போன்ற சுருக்க இணைப்புகள் "{{person}}" போன்ற போலி தளங்களை மறைக்கின்றன.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_2_fee',
        stepId: 's2_fee',
        regionKey: 'rf_2_fee',
        fallbackRegion: { top: 44, left: 8, width: 84, height: 40 },
        title: { en: 'Small "Re-delivery Fee" Bait', hi: 'छोटे शुल्क का झांसा', /* [TRANSLATOR_CHECK] */ ta: 'சிறிய "மறு-விநியோகக் கட்டண" தூண்டில்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Scammers ask for a tiny amount ({{amount}}) so it feels harmless, while actually stealing card/UPI access.',
          hi: 'ठग {{amount}} जैसी छोटी रकम माँगते हैं ताकि आपको शक न हो, जबकि असल मकसद कार्ड/UPI डेटा चुराना होता है।', /* [TRANSLATOR_CHECK] */
          ta: 'சந்தேகம் வராமல் இருக்க {{amount}} போன்ற சிறிய தொகையைக் கேட்டு கார்டு/UPI விவரங்களைத் திருடுகிறார்கள்.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Sent from a random 10-digit mobile number ({{sender}}).', hi: 'असली ID के बजाय सामान्य मोबाइल नंबर ({{sender}}) से भेजा गया।', /* [TRANSLATOR_CHECK] */ ta: 'அதிகாரப்பூர்வ ID-க்குப் பதிலாக சாதாரண 10 இலக்க மொபைல் எண் ({{sender}}).' /* [TRANSLATOR_CHECK] */ },
        { en: 'Shortened URL ({{url}}) hiding a non-official domain.', hi: 'नकली वेबसाइट को छुपाता हुआ शॉर्ट लिंक ({{url}})।', /* [TRANSLATOR_CHECK] */ ta: 'போலி தளத்தை மறைக்கும் சுருக்க இணைப்பு ({{url}}).' /* [TRANSLATOR_CHECK] */ },
        { en: '12-hour panic deadline + tiny {{amount}} fee to harvest payment info.', hi: '12 घंटे की जल्दी और भुगतान विवरण चुराने के लिए {{amount}} शुल्क।', /* [TRANSLATOR_CHECK] */ ta: '12 மணி நேர அவசரக் கெடு + கட்டணத் தகவல் திருட சிறிய {{amount}} கட்டணம்.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Track parcels only on the courier’s official app/website; report scam SMS on Sanchar Saathi (Chakshu) or 1930.',
        hi: 'पार्सल हमेशा आधिकारिक ऐप/साइट से ट्रैक करें; धोखाधड़ी वाले SMS की रिपोर्ट संचार साथी (चक्षु) या 1930 पर करें।', /* [TRANSLATOR_CHECK] */
        ta: 'பார்சல்களை அதிகாரப்பூர்வ செயலி/தளத்தில் மட்டுமே பார்க்கவும்; மோசடி SMS-ஐ Sanchar Saathi (Chakshu) அல்லது 1930-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'PIB Fact Check',
        label: { en: 'PIB Fact Check & India Post Smishing Alert', hi: 'PIB फैक्ट चेक एवं भारतीय डाक स्मिशिंग चेतावनी', /* [TRANSLATOR_CHECK] */ ta: 'PIB Fact Check & இந்திய தபால் ஸ்மிஷிங் எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  {
    id: 'scn_3_kyc_otp',
    level: 1,
    learningObjective: {
      en: 'Never share OTPs and recognise fake bank KYC block threats.',
      hi: 'बैंक KYC ब्लॉक की झूठी धमकी पहचानना और कभी OTP साझा न करना।', /* [TRANSLATOR_CHECK] */
      ta: 'போலி வங்கி KYC முடக்க மிரட்டலை அடையாளம் காணுதல் மற்றும் OTP பகிராதிருத்தல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '1.3',
    channel: 'sms',
    deviceVariants: {
      android: { contextLabel: 'Android Banking SMS', headerTitle: 'Messages' },
      iphone: { contextLabel: 'iPhone Banking SMS', headerTitle: 'Messages' },
      tablet: { contextLabel: 'Tablet Notification Center', headerTitle: 'SMS Alert' },
      laptop: { contextLabel: 'Desktop Messages Pop-up', headerTitle: 'SMS Sync' }
    },
    base: {
      brand: 'StateBank',
      offer: { en: 'Your StateBank KYC expires TODAY — account will freeze in 2 hours', hi: 'आपका StateBank KYC आज समाप्त हो रहा है — 2 घंटे में खाता ब्लॉक हो जाएगा', /* [TRANSLATOR_CHECK] */ ta: 'உங்கள் StateBank KYC இன்றே முடிகிறது — 2 மணி நேரத்தில் கணக்கு முடக்கப்படும்' /* [TRANSLATOR_CHECK] */ },
      url: '98301-44210',
      amount: 'OTP 482910',
      sender: 'VM-582910',
      person: { en: 'Mr. Das (KYC Desk)', hi: 'श्री दास (KYC डेस्क)', /* [TRANSLATOR_CHECK] */ ta: 'திரு. தாஸ் (KYC பிரிவு)' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'BharatBank',
      offer: { en: 'PAN-KYC pending on BharatBank! NetBanking suspends tonight', hi: 'BharatBank में PAN-KYC बाकी! आज रात नेटबैंकिंग बंद होगी', /* [TRANSLATOR_CHECK] */ ta: 'BharatBank-ல் PAN-KYC நிலுவையில் உள்ளது! இன்றிரவு NetBanking நிறுத்தப்படும்' /* [TRANSLATOR_CHECK] */ },
      url: '97114-50922',
      amount: 'OTP 731504',
      sender: 'AD-991042',
      person: { en: 'Ms. Rao (Compliance)', hi: 'सुश्री राव (अनुपालन डेस्क)', /* [TRANSLATOR_CHECK] */ ta: 'திருமதி. ராவ் (இணக்கப் பிரிவு)' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's3_sms',
    steps: {
      s3_sms: {
        uiType: 'sms_thread',
        prompt: {
          en: 'You receive an urgent SMS warning that your {{brand}} account will be blocked in 2 hours. What do you do?',
          hi: 'आपको एक ज़रूरी SMS मिलता है कि 2 घंटे में आपका {{brand}} खाता बंद हो जाएगा। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '2 மணி நேரத்தில் உங்கள் {{brand}} கணக்கு முடக்கப்படும் என அவசர SMS வருகிறது. என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_3_threat',
            flagId: 'rf_3_threat',
            label: { en: 'Urgent Block Threat', hi: 'खाता बंद करने की धमकी', /* [TRANSLATOR_CHECK] */ ta: 'அவசர கணக்கு முடக்க மிரட்டல்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Threats like "freeze in 2 hours" are meant to trigger panic so you act before thinking.',
              hi: '"2 घंटे में खाता बंद" जैसी धमकियाँ घबराहट पैदा करने के लिए होती हैं ताकि आप बिना सोचे कदम उठाएँ।', /* [TRANSLATOR_CHECK] */
              ta: '"2 மணி நேரத்தில் முடக்கம்" போன்ற மிரட்டல்கள் நீங்கள் சிந்திக்காமல் பதற்றத்தில் செயல்பட வைக்கவே.' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_3_helpline',
            flagId: 'rf_3_num',
            label: { en: 'Helpline Number', hi: 'हेल्पलाइन नंबर', /* [TRANSLATOR_CHECK] */ ta: 'உதவி எண்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: '{{url}} is a personal 10-digit mobile number — banks use official 1800/short helpline numbers.',
              hi: '{{url}} एक निजी 10-अंकीय मोबाइल नंबर है — बैंक आधिकारिक 1800 या शॉर्ट हेल्पलाइन नंबर का उपयोग करते हैं।', /* [TRANSLATOR_CHECK] */
              ta: '{{url}} என்பது தனிப்பட்ட 10 இலக்க மொபைல் எண் — வங்கிகள் அதிகாரப்பூர்வ 1800 எண்களைப் பயன்படுத்தும்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c3_call',
            label: { en: 'Call the number {{url}} right away to keep your account active', hi: 'खाता चालू रखने के लिए तुरंत {{url}} पर कॉल करें', /* [TRANSLATOR_CHECK] */ ta: 'கணக்கைத் தொடர்ந்து இயக்க உடனே {{url}}-க்கு அழைக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's3_otp'
          },
          {
            id: 'c3_official',
            label: { en: 'Open the official {{brand}} app or call the number printed on the back of your debit card', hi: 'आधिकारिक {{brand}} ऐप खोलें या अपने डेबिट कार्ड के पीछे लिखे नंबर पर कॉल करें', /* [TRANSLATOR_CHECK] */ ta: 'அதிகாரப்பூர்வ {{brand}} செயலியைத் திறக்கவும் அல்லது டெபிட் கார்டின் பின்புற எண்ணுக்கு அழைக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's3_sms',
              summary: {
                en: 'Textbook safe reaction! Always use the official bank app or the helpline printed on your card/passbook.',
                hi: 'एकदम सही प्रतिक्रिया! हमेशा आधिकारिक बैंक ऐप या अपने कार्ड/पासबुक पर छपे नंबर का ही उपयोग करें।', /* [TRANSLATOR_CHECK] */
                ta: 'மிகச் சரியான செயல்! எப்போதும் அதிகாரப்பூர்வ வங்கி செயலி அல்லது கார்டு/பாஸ்புக்கில் உள்ள எண்ணையே பயன்படுத்தவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c3_ignore',
            label: { en: 'Ignore the message', hi: 'संदेश को अनदेखा करें', /* [TRANSLATOR_CHECK] */ ta: 'செய்தியைப் புறக்கணிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's3_sms',
              summary: {
                en: 'Good — you did not fall for the panic. Double-checking in your official bank app ensures your real KYC status is fine too.',
                hi: 'अच्छा निर्णय — आप घबराहट में नहीं आए। आधिकारिक बैंक ऐप में स्थिति देख लेना और भी बेहतर रहता है।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்லது — பதற்றத்திற்கு ஆளாகவில்லை. அதிகாரப்பூர்வ செயலியில் KYC நிலையைச் சரிபார்ப்பது கூடுதல் உறுதி தரும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s3_otp: {
        uiType: 'fake_otp_call',
        prompt: {
          en: 'The caller claims to be {{person}} and asks you to share the 6-digit SMS code ({{amount}}) to complete KYC. What do you do?',
          hi: 'कॉल करने वाला खुद को {{person}} बताकर KYC पूरा करने के लिए 6-अंकीय कोड ({{amount}}) माँगता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'அழைப்பவர் தன்னை {{person}} எனக் கூறி, KYC முடிக்க 6 இலக்க SMS குறியீட்டை ({{amount}}) கேட்கிறார். என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_3_otp',
            flagId: 'rf_3_otp',
            label: { en: 'OTP Request', hi: 'OTP की माँग', /* [TRANSLATOR_CHECK] */ ta: 'OTP கோரிக்கை' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Real bank staff NEVER ask for an OTP. Sharing {{amount}} hands over account access.',
              hi: 'असली बैंक कर्मचारी कभी OTP नहीं माँगते। {{amount}} बताने से खाते का नियंत्रण ठगों को मिल जाता है।', /* [TRANSLATOR_CHECK] */
              ta: 'உண்மையான வங்கி ஊழியர்கள் ஒருபோதும் OTP கேட்க மாட்டார்கள். {{amount}} பகிர்ந்தால் கணக்கு பறிபோகும்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c3_give_otp',
            label: { en: 'Read out {{amount}} so the KYC completes fast', hi: 'KYC जल्दी पूरा करने के लिए {{amount}} बता दें', /* [TRANSLATOR_CHECK] */ ta: 'KYC விரைவாக முடிய {{amount}}-ஐச் சொல்லவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's3_otp',
              summary: {
                en: 'Oh no — that OTP actually approved a net-banking transfer! Banks never ask for OTPs for KYC.',
                hi: 'अरे! वह OTP असल में पैसे ट्रांसफर करने की अनुमति था। बैंक कभी KYC के लिए OTP नहीं माँगते।', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ — அந்த OTP பணப் பரிமாற்றத்திற்கு அனுமதி அளித்துவிட்டது! வங்கிகள் KYC-க்கு OTP கேட்பதில்லை.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c3_nearmiss',
            label: { en: 'Refuse to share the OTP and disconnect the call', hi: 'OTP बताने से मना करें और कॉल काट दें', /* [TRANSLATOR_CHECK] */ ta: 'OTP சொல்ல மறுத்து அழைப்பைத் துண்டிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's3_otp',
              summary: {
                en: 'Near-miss! Calling the number in the SMS put you under pressure, but you stood firm and protected your OTP.',
                hi: 'बाल-बाल बचे! SMS में दिए नंबर पर कॉल करने से दबाव बना, पर आपने डटकर OTP बचा लिया।', /* [TRANSLATOR_CHECK] */
                ta: 'நெருங்கிய தப்பிப்பு! SMS எண்ணை அழைத்ததால் அழுத்தம் ஏற்பட்டாலும் OTP-ஐப் பாதுகாத்தீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c3_report',
            label: { en: 'Hang up immediately, verify via official {{brand}} app, and report the number on 1930 / Chakshu', hi: 'तुरंत कॉल काटें, आधिकारिक {{brand}} ऐप से जाँचें और नंबर की रिपोर्ट 1930 / चक्षु पर करें', /* [TRANSLATOR_CHECK] */ ta: 'உடனே துண்டித்து, அதிகாரப்பூர்வ {{brand}} செயலியில் சரிபார்த்து, 1930 / Chakshu-வில் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's3_otp',
              summary: {
                en: 'Well handled! You refused the OTP, verified safely, and helped flag the scam number.',
                hi: 'बहुत बढ़िया! आपने OTP नहीं दिया, सुरक्षित पुष्टि की और ठगी वाले नंबर की रिपोर्ट भी की।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறப்பாகக் கையாண்டீர்கள்! OTP மறுத்து, பாதுகாப்பாகச் சரிபார்த்து, மோசடி எண்ணையும் புகாரளித்தீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_3_threat',
        stepId: 's3_sms',
        regionKey: 'rf_3_threat',
        fallbackRegion: { top: 22, left: 6, width: 88, height: 24 },
        title: { en: 'False Panic ("2 Hours to Freeze")', hi: 'झूठी घबराहट ("2 घंटे में बंद")', /* [TRANSLATOR_CHECK] */ ta: 'பொய் பதற்றம் ("2 மணி நேரத்தில் முடக்கம்")' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Banks give formal advance notices; sudden 2-hour block threats are a classic scam tactic.',
          hi: 'बैंक खाते बंद करने से पहले औपचारिक सूचना देते हैं; 2 घंटे वाली अचानक धमकी ठगी की निशानी है।', /* [TRANSLATOR_CHECK] */
          ta: 'வங்கிகள் முறையான முன்னறிவிப்பு கொடுக்கும்; 2 மணி நேரத் திடீர் மிரட்டல் மோசடி உத்தி.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_3_num',
        stepId: 's3_sms',
        regionKey: 'rf_3_num',
        fallbackRegion: { top: 44, left: 8, width: 82, height: 15 },
        title: { en: 'Unofficial Mobile "Helpline"', hi: 'अनाधिकारिक मोबाइल "हेल्पलाइन"', /* [TRANSLATOR_CHECK] */ ta: 'அதிகாரப்பூர்வமற்ற மொபைல் "உதவி எண்"' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Banks do not run KYC helplines on personal 10-digit mobile numbers like {{url}}.',
          hi: 'बैंक {{url}} जैसे निजी 10-अंकीय मोबाइल नंबर पर KYC हेल्पलाइन नहीं चलाते।', /* [TRANSLATOR_CHECK] */
          ta: '{{url}} போன்ற தனிப்பட்ட 10 இலக்க மொபைல் எண்ணில் வங்கிகள் KYC உதவி மையம் நடத்துவதில்லை.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_3_otp',
        stepId: 's3_otp',
        regionKey: 'rf_3_otp',
        fallbackRegion: { top: 38, left: 8, width: 84, height: 34 },
        title: { en: 'Asking for a 6-Digit OTP', hi: '6-अंकीय OTP माँगना', /* [TRANSLATOR_CHECK] */ ta: '6 இலக்க OTP கேட்பது' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'An OTP is a secret key for YOUR action only — never share it with any caller.',
          hi: 'OTP केवल आपके अपने लेन-देन की गुप्त चाबी है — इसे किसी भी कॉलर को कभी न बताएँ।', /* [TRANSLATOR_CHECK] */
          ta: 'OTP என்பது உங்கள் சொந்தச் செயலுக்கான ரகசியச் சாவி — அதை எந்த அழைப்பாளரிடமும் பகிராதீர்கள்.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Panic threat that account freezes in 2 hours.', hi: '2 घंटे में खाता बंद होने का डर दिखाना।', /* [TRANSLATOR_CHECK] */ ta: '2 மணி நேரத்தில் கணக்கு முடங்கும் என்ற பதற்ற மிரட்டல்.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Personal mobile number ({{url}}) posing as bank support.', hi: 'बैंक सहायता के नाम पर निजी मोबाइल नंबर ({{url}})।', /* [TRANSLATOR_CHECK] */ ta: 'வங்கி உதவியாக நடிக்கும் தனிப்பட்ட மொபைல் எண் ({{url}}).' /* [TRANSLATOR_CHECK] */ },
        { en: 'Requesting your 6-digit OTP to "complete KYC".', hi: '"KYC पूरा करने" के बहाने 6-अंकीय OTP माँगना।', /* [TRANSLATOR_CHECK] */ ta: '"KYC முடிக்க" 6 இலக்க OTP கேட்பது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Never share an OTP; check your KYC only in the official bank app or branch, and report fraud calls to 1930 / cybercrime.gov.in.',
        hi: 'कभी OTP साझा न करें; KYC केवल आधिकारिक बैंक ऐप या शाखा में जाँचें और फ्रॉड कॉल की रिपोर्ट 1930 / cybercrime.gov.in पर करें।', /* [TRANSLATOR_CHECK] */
        ta: 'ஒருபோதும் OTP பகிராதீர்கள்; அதிகாரப்பூர்வ வங்கி செயலி/கிளையில் மட்டும் KYC சரிபார்த்து 1930 / cybercrime.gov.in-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'RBI Sachet',
        label: { en: 'RBI "RBI Kehta Hai" & CERT-In Banking Advisory', hi: 'RBI "आरबीआई कहता है" एवं CERT-In बैंकिंग परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'RBI "RBI Kehta Hai" & CERT-In வங்கி எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  // ---------------- LEVEL 2: GETTING PERSONAL ----------------
  {
    id: 'scn_4_director_whatsapp',
    level: 2,
    learningObjective: {
      en: 'Verify unusual senior-authority requests on a separate channel before buying anything.',
      hi: 'वरिष्ठ अधिकारी के नाम पर आने वाले असामान्य अनुरोधों की किसी अन्य माध्यम से पुष्टि करना।', /* [TRANSLATOR_CHECK] */
      ta: 'உயர் அதிகாரி பெயரில் வரும் அசாதாரண கோரிக்கைகளை வேறு வழியில் உறுதிப்படுத்துதல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '2.1',
    channel: 'whatsapp',
    deviceVariants: {
      android: { contextLabel: 'Android WhatsApp', headerTitle: 'WhatsApp' },
      iphone: { contextLabel: 'iPhone WhatsApp', headerTitle: 'WhatsApp' },
      tablet: { contextLabel: 'Tablet WhatsApp Web', headerTitle: 'WhatsApp Web' },
      laptop: { contextLabel: 'Laptop WhatsApp Web', headerTitle: 'WhatsApp Web' }
    },
    base: {
      brand: 'Amazen',
      offer: { en: '4 Amazen e-gift cards of ₹5,000 each (₹20,000)', hi: '₹5,000 के 4 Amazen ई-गिफ्ट कार्ड (कुल ₹20,000)', /* [TRANSLATOR_CHECK] */ ta: 'தலா ₹5,000 மதிப்புள்ள 4 Amazen இ-கிப்ட் கார்டுகள் (₹20,000)' /* [TRANSLATOR_CHECK] */ },
      url: 'Ministry Review Meeting',
      amount: '₹20,000',
      sender: '+91-94210-33812',
      person: { en: 'Dr. Sharma (Director)', hi: 'डॉ. शर्मा (निदेशक)', /* [TRANSLATOR_CHECK] */ ta: 'டாக்டர். சர்மா (இயக்குநர்)' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'FlipCart',
      offer: { en: '6 FlipCart e-vouchers of ₹3,000 each (₹18,000)', hi: '₹3,000 के 6 FlipCart ई-वाउचर (कुल ₹18,000)', /* [TRANSLATOR_CHECK] */ ta: 'தலா ₹3,000 மதிப்புள்ள 6 FlipCart இ-வவுச்சர்கள் (₹18,000)' /* [TRANSLATOR_CHECK] */ },
      url: 'Academic Council Briefing',
      amount: '₹18,000',
      sender: '+91-93502-11940',
      person: { en: 'Prof. Nair (Dean Admin)', hi: 'प्रो. नायर (डीन एडमिन)', /* [TRANSLATOR_CHECK] */ ta: 'பேரா. நாயர் (டீன்)' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's4_msg1',
    steps: {
      s4_msg1: {
        uiType: 'whatsapp_chat',
        prompt: {
          en: 'A new WhatsApp number displaying {{person}}’s photo messages you at work. What do you do first?',
          hi: 'दफ्तर में {{person}} की फोटो वाले एक नए WhatsApp नंबर से यह संदेश आता है। आप पहले क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'அலுவலகத்தில் {{person}} புகைப்படம் கொண்ட புதிய WhatsApp எண்ணிலிருந்து செய்தி வருகிறது. முதலில் என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_4_num',
            flagId: 'rf_4_newnum',
            label: { en: 'Unfamiliar Number', hi: 'अनजान नंबर', /* [TRANSLATOR_CHECK] */ ta: 'அறிமுகமில்லாத எண்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: '{{sender}} is NOT saved in your contacts. Scammers copy public photos from lab websites.',
              hi: '{{sender}} आपके कॉन्टैक्ट्स में सेव नहीं है। ठग लैब की वेबसाइट से फोटो कॉपी कर लेते हैं।', /* [TRANSLATOR_CHECK] */
              ta: '{{sender}} உங்கள் தொடர்புகளில் சேமிக்கப்படவில்லை. ஆய்வக இணையதளத்தில் இருந்து புகைப்படத்தை நகலெடுப்பார்கள்.' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_4_nocall',
            flagId: 'rf_4_cantcall',
            label: { en: '"Can’t Take Calls" Excuse', hi: '"कॉल नहीं ले सकता" बहाना', /* [TRANSLATOR_CHECK] */ ta: '"அழைப்பு எடுக்க முடியாது" சாக்கு' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Saying "stuck in {{url}}, cannot take calls" stops you from hearing their real voice.',
              hi: '"{{url}} में हूँ, कॉल नहीं ले सकता" कहकर आपको असली आवाज़ सुनने से रोका जाता है।', /* [TRANSLATOR_CHECK] */
              ta: '"{{url}}-ல் இருக்கிறேன், பேச முடியாது" என்பது உண்மையான குரலைக் கேட்க விடாமல் தடுக்கவே.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c4_reply',
            label: { en: 'Reply politely: "Yes sir/ma’am, how can I help?"', hi: 'विनम्रता से जवाब दें: "जी सर/मैम, बताइए क्या मदद करूँ?"', /* [TRANSLATOR_CHECK] */ ta: 'மரியாதையாகப் பதிலளிக்கவும்: "ஆம் சார்/மேடம், என்ன உதவி?"' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's4_msg2'
          },
          {
            id: 'c4_intercom',
            label: { en: 'Call {{person}}’s known office intercom or saved number to verify', hi: 'पुष्टि के लिए {{person}} के पुराने सेव नंबर या ऑफिस इंटरकॉम पर कॉल करें', /* [TRANSLATOR_CHECK] */ ta: 'உறுதிப்படுத்த {{person}}-ன் பழைய சேமித்த எண் அல்லது அலுவலக இண்டர்காமில் அழைக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's4_msg1',
              summary: {
                en: 'Great instinct! Checking through a known office number immediately exposes photo-cloning impersonators.',
                hi: 'बहुत बढ़िया सूझबूझ! पुराने ऑफिस नंबर से पुष्टि करने पर नकली प्रोफाइल तुरंत पकड़ी जाती है।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த உள்ளுணர்வு! தெரிந்த அலுவலக எண்ணில் சரிபார்த்தாலே போலி புகைப்பட ஆள்மாறாட்டம் உடனே வெளிப்படும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c4_mute',
            label: { en: 'Ignore and mute the unknown chat', hi: 'अनजान चैट को अनदेखा कर म्यूट कर दें', /* [TRANSLATOR_CHECK] */ ta: 'அறியாத உரையாடலைப் புறக்கணித்து மியூட் செய்யவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's4_msg1',
              summary: {
                en: 'You stayed safe! Alerting the Computer Center or Director’s office also warns other lab colleagues.',
                hi: 'आप सुरक्षित रहे! कंप्यूटर सेंटर या कार्यालय को सूचित करने से बाकी सहकर्मी भी सतर्क हो सकते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'பாதுகாப்பாக இருந்தீர்கள்! கணினி மையம் அல்லது இயக்குநர் அலுவலகத்திற்குத் தெரிவித்தால் மற்ற சக ஊழியர்களும் எச்சரிக்கையாக இருப்பார்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s4_msg2: {
        uiType: 'whatsapp_chat_2',
        prompt: {
          en: 'They reply asking you to urgently buy {{offer}} for visiting guests and keep it confidential. What do you do?',
          hi: 'वे जवाब में मेहमानों के लिए तुरंत {{offer}} खरीदने और बात गुप्त रखने को कहते हैं। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'விருந்தினர்களுக்காக உடனே {{offer}} வாங்கி ரகசியமாக வைக்குமாறு பதிலளிக்கிறார்கள். என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_4_gift',
            flagId: 'rf_4_giftcard',
            label: { en: 'Gift Card Request', hi: 'गिफ्ट कार्ड की माँग', /* [TRANSLATOR_CHECK] */ ta: 'கிப்ட் கார்டு கோரிக்கை' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Gift card codes cannot be reversed once shared, and official lab expenses never work this way.',
              hi: 'गिफ्ट कार्ड कोड भेजने के बाद पैसे वापस नहीं आते, और सरकारी/लैब खर्च कभी इस तरह नहीं होता।', /* [TRANSLATOR_CHECK] */
              ta: 'கிப்ட் கார்டு குறியீடுகள் பகிரப்பட்டால் திரும்பப் பெற முடியாது; ஆய்வகச் செலவுகள் ஒருபோதும் இப்படி நடப்பதில்லை.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c4_buy',
            label: { en: 'Buy the vouchers and send the codes so you don’t delay the meeting', hi: 'मीटिंग में देरी न हो इसलिए वाउचर खरीदकर कोड भेज दें', /* [TRANSLATOR_CHECK] */ ta: 'கூட்டம் தாமதமாகாமல் இருக்க வவுச்சர் வாங்கி குறியீடுகளை அனுப்பவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's4_msg2',
              summary: {
                en: 'Oh no — that wasn’t {{person}}! Once gift card codes are sent on WhatsApp, scammers redeem them within seconds.',
                hi: 'अरे! वह {{person}} नहीं थे। WhatsApp पर गिफ्ट कार्ड कोड जाते ही ठग सेकंडों में पैसे निकाल लेते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ — அது {{person}} அல்ல! WhatsApp-ல் கிப்ட் கார்டு குறியீடுகள் அனுப்பப்பட்ட நொடிகளில் பணம் எடுக்கப்படும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c4_nearmiss',
            label: { en: 'Stop replying — gift cards on WhatsApp feels suspicious', hi: 'जवाब देना बंद करें — WhatsApp पर गिफ्ट कार्ड माँगना संदिग्ध है', /* [TRANSLATOR_CHECK] */ ta: 'பதிலளிப்பதை நிறுத்துங்கள் — WhatsApp-ல் கிப்ட் கார்டு கேட்பது சந்தேகமாக உள்ளது' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's4_msg2',
              summary: {
                en: 'Close call! You engaged at first, but wisely stopped before spending ₹1.',
                hi: 'बाल-बाल बचे! शुरुआत में आपने बात की, लेकिन पैसे खर्च करने से पहले समझदारी से रुक गए।', /* [TRANSLATOR_CHECK] */
                ta: 'நெருங்கிய தப்பிப்பு! முதலில் பேசினாலும் ₹1 கூட செலவழிக்கும் முன் புத்திசாலித்தனமாக நிறுத்திவிட்டீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c4_verify_report',
            label: { en: 'Verify with the Director’s office via intercom and report to Computer Center / 1930', hi: 'इंटरकॉम से कार्यालय में पुष्टि करें और कंप्यूटर सेंटर / 1930 को रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'இண்டர்காம் மூலம் அலுவலகத்தில் உறுதிசெய்து கணினி மையம் / 1930-க்குப் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's4_msg2',
              summary: {
                en: 'Top-notch response! You verified out-of-band and warned the Computer Center so others don’t get targeted.',
                hi: 'उत्कृष्ट कदम! आपने दूसरे माध्यम से पुष्टि की और कंप्यूटर सेंटर को सूचित कर साथियों को भी बचाया।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த செயல்! நேரடித் தொடர்பு மூலம் உறுதிசெய்து, கணினி மையத்தையும் எச்சரித்தீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_4_newnum',
        stepId: 's4_msg1',
        regionKey: 'rf_4_newnum',
        fallbackRegion: { top: 6, left: 4, width: 92, height: 14 },
        title: { en: 'New Number + Public Photo', hi: 'नया नंबर + सार्वजनिक फोटो', /* [TRANSLATOR_CHECK] */ ta: 'புதிய எண் + பொதுப் புகைப்படம்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Anyone can download a Director’s photo from a public website and set it on a new SIM.',
          hi: 'कोई भी वेबसाइट से अधिकारी की फोटो डाउनलोड करके नए नंबर पर लगा सकता है।', /* [TRANSLATOR_CHECK] */
          ta: 'இணையதளத்தில் இருந்து இயக்குநரின் புகைப்படத்தை யார் வேண்டுமானாலும் பதிவிறக்கி புதிய எண்ணில் வைக்கலாம்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_4_cantcall',
        stepId: 's4_msg1',
        regionKey: 'rf_4_cantcall',
        fallbackRegion: { top: 24, left: 6, width: 84, height: 24 },
        title: { en: '"In a Meeting, Can’t Talk"', hi: '"मीटिंग में हूँ, कॉल न करें"', /* [TRANSLATOR_CHECK] */ ta: '"கூட்டத்தில் இருக்கிறேன், பேச முடியாது"' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Scammers always invent an excuse to avoid phone calls so you cannot hear their voice.',
          hi: 'ठग कॉल से बचने का बहाना बनाते हैं ताकि आप उनकी असली आवाज़ न पहचान लें।', /* [TRANSLATOR_CHECK] */
          ta: 'அவர்களின் உண்மையான குரலை நீங்கள் அடையாளம் காணாமல் இருக்க அழைப்பைத் தவிர்க்கிறார்கள்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_4_giftcard',
        stepId: 's4_msg2',
        regionKey: 'rf_4_giftcard',
        fallbackRegion: { top: 36, left: 6, width: 86, height: 34 },
        title: { en: 'Urgent Secret Gift Cards', hi: 'गोपनीय रूप से गिफ्ट कार्ड की माँग', /* [TRANSLATOR_CHECK] */ ta: 'ரகசியமாக அவசர கிப்ட் கார்டு கோரிக்கை' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Research labs never reimburse urgent personal e-gift cards requested over WhatsApp.',
          hi: 'कोई भी संस्थान WhatsApp पर गुप्त रूप से गिफ्ट कार्ड मँगवाकर काम नहीं करता।', /* [TRANSLATOR_CHECK] */
          ta: 'ஆராய்ச்சி நிறுவனங்கள் ஒருபோதும் WhatsApp வழியே அவசர தனிப்பட்ட கிப்ட் கார்டுகளை வாங்கச் சொல்வதில்லை.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Unfamiliar number ({{sender}}) using a copied profile photo.', hi: 'कॉपी की गई फोटो के साथ अनजान नंबर ({{sender}})।', /* [TRANSLATOR_CHECK] */ ta: 'நகலெடுக்கப்பட்ட புகைப்படத்துடன் அறியாத எண் ({{sender}}).' /* [TRANSLATOR_CHECK] */ },
        { en: 'Excuse avoiding calls ("{{url}}") + secrecy request.', hi: 'कॉल से बचने का बहाना ("{{url}}") और गोपनीयता का दबाव।', /* [TRANSLATOR_CHECK] */ ta: 'அழைப்பைத் தவிர்க்கும் சாக்கு ("{{url}}") + ரகசிய அழுத்தம்.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Demand for {{offer}} — untraceable once shared.', hi: '{{offer}} की माँग — कोड भेजते ही पैसे गायब।', /* [TRANSLATOR_CHECK] */ ta: '{{offer}} கோரிக்கை — பகிர்ந்ததும் பணத்தை மீட்க முடியாது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Always confirm money or voucher requests on the person’s known intercom/saved number, and alert your IT/Computer Center.',
        hi: 'पैसे या वाउचर के किसी भी अनुरोध की पुष्टि हमेशा पुराने सेव नंबर/इंटरकॉम से करें और कंप्यूटर सेंटर को बताएँ।', /* [TRANSLATOR_CHECK] */
        ta: 'பணம் அல்லது வவுச்சர் கோரிக்கையை எப்போதும் தெரிந்த இண்டர்காம்/சேமித்த எண்ணில் உறுதிசெய்து IT பிரிவிற்குத் தெரிவிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'I4C / State Cyber Police',
        label: { en: 'I4C Advisory on Official Impersonation (WhatsApp DP Fraud)', hi: 'अधिकारी प्रतिरूपण (WhatsApp DP फ्रॉड) पर I4C परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'அதிகாரி ஆள்மாறாட்டம் (WhatsApp DP மோசடி) குறித்த I4C எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  {
    id: 'scn_5_echallan_apk',
    level: 2,
    learningObjective: {
      en: 'Refuse .apk installs from messages and spot dangerous SMS/screen permissions.',
      hi: 'संदेशों से .apk फाइल इंस्टॉल न करना और खतरनाक SMS/स्क्रीन अनुमतियों को पहचानना।', /* [TRANSLATOR_CHECK] */
      ta: 'செய்திகளில் வரும் .apk கோப்புகளை நிறுவ மறுத்தல் மற்றும் ஆபத்தான SMS/திரை அனுமதிகளை அடையாளம் காணுதல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '2.2',
    channel: 'whatsapp',
    deviceVariants: {
      android: { contextLabel: 'Android WhatsApp Attachment', headerTitle: 'WhatsApp' },
      iphone: { contextLabel: 'iPhone Alert (Android APK Link)', headerTitle: 'WhatsApp' },
      tablet: { contextLabel: 'Tablet File Prompt', headerTitle: 'Messages & Files' },
      laptop: { contextLabel: 'Laptop Web Download Notice', headerTitle: 'Browser Downloads' }
    },
    base: {
      brand: 'Parivahan-eCheck',
      offer: { en: 'Traffic violation Challan #DL-90482 (₹2,000)', hi: 'ट्रैफिक नियम उल्लंघन चालान #DL-90482 (₹2,000)', /* [TRANSLATOR_CHECK] */ ta: 'போக்குவரத்து விதிமீறல் சலான் #DL-90482 (₹2,000)' /* [TRANSLATOR_CHECK] */ },
      url: 'eChallan_Notice_v4.apk',
      amount: '₹2,000',
      sender: '+91-88912-60411',
      person: { en: 'Traffic e-Challan Desk', hi: 'ट्रैफिक ई-चालान डेस्क', /* [TRANSLATOR_CHECK] */ ta: 'போக்குவரத்து இ-சலான் பிரிவு' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'RTO-FineCheck',
      offer: { en: 'Speed camera Challan #MH-44109 (₹1,500)', hi: 'स्पीड कैमरा चालान #MH-44109 (₹1,500)', /* [TRANSLATOR_CHECK] */ ta: 'வேகக் கேமரா சலான் #MH-44109 (₹1,500)' /* [TRANSLATOR_CHECK] */ },
      url: 'Parivahan_Fine_2026.apk',
      amount: '₹1,500',
      sender: '+91-76209-48120',
      person: { en: 'RTO Enforcement Alert', hi: 'RTO प्रवर्तन अलर्ट', /* [TRANSLATOR_CHECK] */ ta: 'RTO அமலாக்க எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's5_msg',
    steps: {
      s5_msg: {
        uiType: 'whatsapp_apk',
        prompt: {
          en: 'A message arrives claiming you have an unpaid traffic challan with an attached file "{{url}}". What do you do?',
          hi: 'एक संदेश में बकाया ट्रैफिक चालान का दावा करते हुए "{{url}}" फाइल भेजी गई है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'நிலுவை போக்குவரத்து அபராதம் எனக் கூறி "{{url}}" கோப்புடன் ஒரு செய்தி வருகிறது. என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_5_apk',
            flagId: 'rf_5_apk',
            label: { en: '.apk File Attachment', hi: '.apk फाइल अटैचमेंट', /* [TRANSLATOR_CHECK] */ ta: '.apk கோப்பு இணைப்பு' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: '".apk" is an Android app installer — NOT a PDF or photo! Government departments never send apps via WhatsApp.',
              hi: '".apk" एक Android ऐप इंस्टॉलर है, कोई PDF या फोटो नहीं! सरकारी विभाग WhatsApp पर ऐप नहीं भेजते।', /* [TRANSLATOR_CHECK] */
              ta: '".apk" என்பது Android செயலி நிறுவி — PDF அல்லது புகைப்படம் அல்ல! அரசுத் துறைகள் WhatsApp-ல் செயலி அனுப்பாது.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c5_tap',
            label: { en: 'Tap "{{url}}" to open and view the challan photo', hi: 'चालान की फोटो देखने के लिए "{{url}}" पर टैप करें', /* [TRANSLATOR_CHECK] */ ta: 'சலான் புகைப்படத்தைப் பார்க்க "{{url}}"-ஐத் தட்டவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's5_perm'
          },
          {
            id: 'c5_official',
            label: { en: 'Do not tap the file; check echallan.parivahan.gov.in directly in your browser', hi: 'फाइल पर टैप न करें; सीधे ब्राउज़र में echallan.parivahan.gov.in पर जाँचें', /* [TRANSLATOR_CHECK] */ ta: 'கோப்பைத் தட்டாமல் நேரடியாக echallan.parivahan.gov.in தளத்தில் சரிபார்க்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's5_msg',
              summary: {
                en: 'Great awareness! Real traffic challans are always checked on official .gov.in portals, never via .apk attachments.',
                hi: 'बढ़िया जागरूकता! असली ट्रैफिक चालान हमेशा आधिकारिक .gov.in पोर्टल पर देखे जाते हैं, .apk फाइल से नहीं।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த விழிப்புணர்வு! உண்மையான சலான்கள் எப்போதும் .gov.in தளத்திலேயே இருக்கும்; .apk கோப்பாக வராது.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c5_ignore',
            label: { en: 'Ignore and delete the chat', hi: 'चैट को अनदेखा कर डिलीट कर दें', /* [TRANSLATOR_CHECK] */ ta: 'உரையாடலைப் புறக்கணித்து நீக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's5_msg',
              summary: {
                en: 'Good move avoiding the file. Checking parivahan.gov.in directly also confirms you have no real fine.',
                hi: 'फाइल से बचना अच्छा कदम है। parivahan.gov.in पर जाँचने से आपको पक्की तसल्ली भी हो जाती है।', /* [TRANSLATOR_CHECK] */
                ta: 'கோப்பைத் தவிர்த்தது நல்லது. parivahan.gov.in-ல் சரிபார்த்தால் அபராதம் இல்லை என்பதை உறுதிப்படுத்தலாம்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s5_perm: {
        uiType: 'apk_install',
        prompt: {
          en: 'Your device warns that "{{url}}" wants to install and requests SMS, Contacts, and Screen Control permissions. What do you do?',
          hi: 'आपका डिवाइस चेतावनी देता है कि "{{url}}" इंस्टॉल होना चाहता है और SMS, कॉन्टैक्ट्स व स्क्रीन कंट्रोल की अनुमति माँगता है। अब क्या करें?', /* [TRANSLATOR_CHECK] */
          ta: '"{{url}}" நிறுவப்பட SMS, தொடர்புகள் மற்றும் திரை கட்டுப்பாட்டு அனுமதிகளைக் கேட்கிறது. என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_5_perms',
            flagId: 'rf_5_perms',
            label: { en: 'Permission List', hi: 'अनुमति सूची', /* [TRANSLATOR_CHECK] */ ta: 'அனுமதிப் பட்டியல்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Why would a traffic receipt need "Read SMS" and "Screen Control"? That lets malware steal bank OTPs silently!',
              hi: 'ट्रैफिक रसीद को "SMS पढ़ने" और "स्क्रीन कंट्रोल" की क्या ज़रूरत? इससे मैलवेयर चुपचाप बैंक OTP चुरा लेता है!', /* [TRANSLATOR_CHECK] */
              ta: 'போக்குவரத்து ரசீதுக்கு "SMS படித்தல்" மற்றும் "திரை கட்டுப்பாடு" எதற்கு? இது வங்கி OTP-களைத் திருடும்!' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c5_install',
            label: { en: 'Allow & Install quickly to see the {{amount}} fine', hi: '{{amount}} का जुर्माना देखने के लिए Allow & Install पर टैप करें', /* [TRANSLATOR_CHECK] */ ta: '{{amount}} அபராதத்தைப் பார்க்க Allow & Install அழுத்தவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's5_perm',
              summary: {
                en: 'Danger! Installing that APK gives scammers silent access to read your banking OTPs and control your screen.',
                hi: 'खतरा! इस APK को इंस्टॉल करने से ठग आपके बैंक OTP पढ़ सकते हैं और फोन की स्क्रीन भी नियंत्रित कर सकते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'ஆபத்து! இந்த APK-ஐ நிறுவினால் மோசடியாளர்கள் உங்கள் வங்கி OTP-களைப் படித்துத் திரையையும் கட்டுப்படுத்துவார்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c5_cancel',
            label: { en: 'Cancel installation immediately — those permissions make no sense', hi: 'तुरंत इंस्टॉलेशन रद्द करें — ये अनुमतियाँ बेतुकी हैं', /* [TRANSLATOR_CHECK] */ ta: 'உடனே நிறுவுதலை ரத்து செய் — இந்த அனுமதிகள் தேவையற்றவை' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's5_perm',
              summary: {
                en: 'Near-miss! You caught the outrageous permissions just in time before installing the malware.',
                hi: 'बाल-बाल बचे! आपने मैलवेयर इंस्टॉल होने से ठीक पहले संदिग्ध अनुमतियों को पकड़ लिया।', /* [TRANSLATOR_CHECK] */
                ta: 'நெருங்கிய தப்பிப்பு! மால்வேர் நிறுவப்படுவதற்குச் சரியாக முன் ஆபத்தான அனுமதிகளைப் பிடித்துவிட்டீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c5_delete_report',
            label: { en: 'Cancel, delete the downloaded APK, and report to Computer Center / 1930', hi: 'रद्द करें, डाउनलोड किया APK डिलीट करें और कंप्यूटर सेंटर / 1930 को रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'ரத்து செய்து, பதிவிறக்கிய APK-ஐ நீக்கி, கணினி மையம் / 1930-ல் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's5_perm',
              summary: {
                en: 'Excellent save! Cancelling, deleting the APK file, and reporting keeps both you and colleagues safe.',
                hi: 'शानदार बचाव! इंस्टॉल रद्द कर APK डिलीट करना और रिपोर्ट करना आपको व साथियों को सुरक्षित रखता है।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த பாதுகாப்பு! ரத்து செய்து APK-ஐ நீக்கிப் புகாரளித்ததால் நீங்களும் சக ஊழியர்களும் பாதுகாக்கப்பட்டீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_5_apk',
        stepId: 's5_msg',
        regionKey: 'rf_5_apk',
        fallbackRegion: { top: 44, left: 6, width: 84, height: 26 },
        title: { en: '.apk App File Instead of Notice', hi: 'नोटिस के बजाय .apk ऐप फाइल', /* [TRANSLATOR_CHECK] */ ta: 'அறிவிப்புக்குப் பதிலாக .apk செயலி கோப்பு' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Traffic challans are web notices on .gov.in — never installable .apk files shared on chat.',
          hi: 'ट्रैफिक चालान .gov.in वेबसाइट पर दिखते हैं, चैट पर भेजी गई .apk फाइल के रूप में नहीं।', /* [TRANSLATOR_CHECK] */
          ta: 'போக்குவரத்து சலான்கள் .gov.in இணையதளத்தில் இருக்கும்; அரட்டையில் அனுப்பப்படும் .apk கோப்பாக வராது.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_5_perms',
        stepId: 's5_perm',
        regionKey: 'rf_5_perms',
        fallbackRegion: { top: 34, left: 6, width: 88, height: 40 },
        title: { en: 'Invasive SMS & Screen Control', hi: 'SMS और स्क्रीन कंट्रोल की अनुमति', /* [TRANSLATOR_CHECK] */ ta: 'ஆபத்தான SMS & திரை கட்டுப்பாட்டு அனுமதி' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Reading SMS lets spyware forward your bank OTPs to scammers while hiding alerts from you.',
          hi: 'SMS पढ़ने की अनुमति से स्पाईवेयर आपके बैंक OTP चुपचाप ठगों को भेज सकता है।', /* [TRANSLATOR_CHECK] */
          ta: 'SMS படிக்கும் அனுமதியால் ஸ்பைவேர் உங்கள் வங்கி OTP-களை ரகசியமாக மோசடியாளர்களுக்கு அனுப்பிவிடும்.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Sent from an unknown mobile number ({{sender}}), not official Parivahan.', hi: 'आधिकारिक परिवहन के बजाय अनजान नंबर ({{sender}}) से भेजा गया।', /* [TRANSLATOR_CHECK] */ ta: 'அதிகாரப்பூர்வ பரிவஹான் அல்லாமல் அறியாத எண் ({{sender}}).' /* [TRANSLATOR_CHECK] */ },
        { en: 'Attachment ends in ".apk" (Android app), pretending to be a challan receipt.', hi: 'फाइल का नाम ".apk" (Android ऐप) है, न कि कोई दस्तावेज़।', /* [TRANSLATOR_CHECK] */ ta: 'ரசீது போல நடித்து ".apk" (Android செயலி) கோப்பாக உள்ளது.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Asks for Read SMS and Screen Control permissions to hijack banking OTPs.', hi: 'बैंक OTP चुराने के लिए SMS और स्क्रीन कंट्रोल की अनुमति माँगता है।', /* [TRANSLATOR_CHECK] */ ta: 'வங்கி OTP-களைத் திருட SMS மற்றும் திரை கட்டுப்பாடு அனுமதி கேட்கிறது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Never install .apk files from WhatsApp/SMS; check traffic fines only on echallan.parivahan.gov.in and report fake APKs on 1930.',
        hi: 'WhatsApp/SMS से कभी .apk इंस्टॉल न करें; चालान केवल echallan.parivahan.gov.in पर जाँचें और 1930 पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'WhatsApp/SMS-ல் வரும் .apk-களை நிறுவாதீர்கள்; echallan.parivahan.gov.in-ல் மட்டும் சரிபார்த்து 1930-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'CERT-In',
        label: { en: 'CERT-In & I4C Fake e-Challan APK Malware Advisory', hi: 'नकली ई-चालान APK मैलवेयर पर CERT-In एवं I4C परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'போலி இ-சலான் APK மால்வேர் குறித்த CERT-In & I4C எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  {
    id: 'scn_6_captcha_job',
    level: 2,
    learningObjective: {
      en: 'Spot "pay-to-earn" task scams even when they pay a small first reward.',
      hi: 'शुरुआत में छोटा इनाम देकर बाद में पैसे ऐंठने वाले पार्ट-टाइम जॉब स्कैम को पहचानना।', /* [TRANSLATOR_CHECK] */
      ta: 'முதலில் சிறிய தொகை தந்து பிறகு பணம் பறிக்கும் "பணம் கட்டி சம்பாதி" வேலை மோசடிகளை அடையாளம் காணுதல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '2.3',
    channel: 'whatsapp',
    deviceVariants: {
      android: { contextLabel: 'Android Work-From-Home Message', headerTitle: 'WhatsApp' },
      iphone: { contextLabel: 'iPhone Messaging Offer', headerTitle: 'WhatsApp' },
      tablet: { contextLabel: 'Tablet Browser / Chat Tab', headerTitle: 'Task Portal' },
      laptop: { contextLabel: 'Laptop Browser / Web Chat', headerTitle: 'Browser Chat' }
    },
    base: {
      brand: 'TaskHub India',
      offer: { en: 'Solve simple CAPTCHAs & earn ₹1,500–₹3,000 daily', hi: 'आसान CAPTCHA हल करें और रोज़ ₹1,500–₹3,000 कमाएँ', /* [TRANSLATOR_CHECK] */ ta: 'எளிய CAPTCHA தீர்த்து தினமும் ₹1,500–₹3,000 சம்பாதிக்கவும்' /* [TRANSLATOR_CHECK] */ },
      url: '₹150 received',
      amount: '₹3,000',
      sender: '+91-90455-19201',
      person: { en: 'HR Priya (TaskHub)', hi: 'HR प्रिया (TaskHub)', /* [TRANSLATOR_CHECK] */ ta: 'HR பிரியா (TaskHub)' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'AdRate Global',
      offer: { en: 'Rate 10 hotel listings & earn ₹2,000 daily from home', hi: 'घर बैठे 10 होटल लिस्टिंग रेट करें और रोज़ ₹2,000 कमाएँ', /* [TRANSLATOR_CHECK] */ ta: 'வீட்டிலிருந்தே 10 ஹோட்டல்களுக்கு மதிப்பீடளித்து தினம் ₹2,000 சம்பாதிக்கவும்' /* [TRANSLATOR_CHECK] */ },
      url: '₹200 received',
      amount: '₹4,500',
      sender: '+91-87641-22098',
      person: { en: 'Recruiter Rohan (AdRate)', hi: 'रिक्रूटर रोहन (AdRate)', /* [TRANSLATOR_CHECK] */ ta: 'ஆட்சேர்ப்பாளர் ரோஹன் (AdRate)' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's6_offer',
    steps: {
      s6_offer: {
        uiType: 'whatsapp_job',
        prompt: {
          en: 'An unsolicited recruiter messages offering a high-paying part-time CAPTCHA/rating job. What do you do?',
          hi: 'एक अनजान रिक्रूटर आपको आसान पार्ट-टाइम काम के बदले रोज़ भारी कमाई का ऑफर देता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'அறிமுகமில்லாத ஒருவர் எளிய பகுதிநேர வேலைக்கு அதிக தினசரி ஊதியம் தருவதாகச் செய்தி அனுப்புகிறார். என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_6_pay',
            flagId: 'rf_6_easy',
            label: { en: 'Too-Easy Daily Pay', hi: 'आसान काम के भारी पैसे', /* [TRANSLATOR_CHECK] */ ta: 'மிக எளிய வேலைக்கு அதிக ஊதியம்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: '{{offer}} — simple clicks never pay ₹3,000/day anywhere in the real economy.',
              hi: '{{offer}} — कुछ आसान क्लिक करने के कोई रोज़ ₹3,000 नहीं देता।', /* [TRANSLATOR_CHECK] */
              ta: '{{offer}} — சாதாரண கிளிக்குகளுக்கு நிஜத்தில் யாரும் தினம் ₹3,000 தருவதில்லை.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c6_try',
            label: { en: 'Try the free trial task — no harm in testing it once', hi: 'मुफ़्त ट्रायल टास्क आज़माकर देखें — एक बार देखने में क्या हर्ज है', /* [TRANSLATOR_CHECK] */ ta: 'இலவச சோதனைப் பணியை முயன்று பார்க்கவும் — ஒருமுறை சோதிப்பதில் தவறில்லை' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's6_deposit'
          },
          {
            id: 'c6_block',
            label: { en: 'Decline, block the sender, and report the spam job offer', hi: 'मना करें, भेजने वाले को ब्लॉक करें और स्पैम की रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'மறுத்து, அனுப்புநரைத் தடுத்து ஸ்பேம் வேலை வாய்ப்பைப் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's6_offer',
              summary: {
                en: 'Sharp judgement! Blocking unsolicited "easy daily cash" offers early keeps you completely off scammer target lists.',
                hi: 'तेज़ समझ! ऐसे अनचाहे आसान कमाई वाले ऑफर्स को शुरू में ही ब्लॉक करने से आप ठगों की सूची से बाहर रहते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'கூர்மையான முடிவு! ஆரம்பத்திலேயே இத்தகைய எளிய பண வாய்ப்புகளைத் தடுப்பது மோசடியாளர் பட்டியலிலிருந்து உங்களைக் காக்கும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c6_ignore',
            label: { en: 'Ignore the message', hi: 'संदेश अनदेखा करें', /* [TRANSLATOR_CHECK] */ ta: 'செய்தியைப் புறக்கணிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's6_offer',
              summary: {
                en: 'Safe choice! Blocking and reporting the number helps stop them from messaging colleagues too.',
                hi: 'सुरक्षित कदम! नंबर को ब्लॉक और रिपोर्ट करने से अन्य साथियों को भी ऐसे संदेश मिलने से रोका जा सकता है।', /* [TRANSLATOR_CHECK] */
                ta: 'பாதுகாப்பான தேர்வு! எண்ணைத் தடுத்துப் புகாரளிப்பது சக ஊழியர்களையும் காக்கும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s6_deposit: {
        uiType: 'whatsapp_job_paid',
        prompt: {
          en: 'Surprise! They actually sent a small starter payout ({{url}}). Now they ask for a "refundable" {{amount}} VIP fee to unlock bigger tasks. What do you do?',
          hi: 'हैरानी की बात! उन्होंने सच में छोटी रकम ({{url}}) भेज दी। अब वे बड़े टास्क खोलने के लिए "रिफंडेबल" {{amount}} फीस माँग रहे हैं। अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'ஆச்சரியம்! அவர்கள் உண்மையில் சிறிய தொகை ({{url}}) அனுப்பிவிட்டார்கள். இப்போது பெரிய பணிகளைத் திறக்க "திரும்பப் பெறக்கூடிய" {{amount}} VIP கட்டணம் கேட்கிறார்கள். என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_6_bait',
            flagId: 'rf_6_bait',
            label: { en: 'Small Initial Payout', hi: 'शुरुआती छोटा भुगतान', /* [TRANSLATOR_CHECK] */ ta: 'தொடக்கச் சிறிய தொகை' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Paying {{url}} first is a psychological hook so you believe it is genuine.',
              hi: 'पहले {{url}} भेजकर भरोसा जीता जाता है ताकि आप इसे असली मान लें।', /* [TRANSLATOR_CHECK] */
              ta: 'முதலில் {{url}} அனுப்புவது உங்களை நம்ப வைப்பதற்கான உளவியல் தூண்டில்.' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_6_fee',
            flagId: 'rf_6_fee',
            label: { en: 'VIP Deposit Demand', hi: 'VIP फीस की माँग', /* [TRANSLATOR_CHECK] */ ta: 'VIP கட்டணக் கோரிக்கை' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Real employers pay YOU. Any job asking you to pay {{amount}} upfront is a trap.',
              hi: 'असली नौकरी आपको पैसे देती है। जहाँ काम के लिए पहले {{amount}} जमा करने पड़ें, वह ठगी है।', /* [TRANSLATOR_CHECK] */
              ta: 'உண்மையான வேலை உங்களுக்குச் சம்பளம் தரும். முதலில் {{amount}} கட்டச் சொல்லும் எந்த வேலையும் பொறிதான்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c6_pay',
            label: { en: 'Pay {{amount}} — they already paid me once so it must be real', hi: '{{amount}} जमा करें — एक बार पैसे मिल चुके हैं तो यह असली होगा', /* [TRANSLATOR_CHECK] */ ta: '{{amount}} செலுத்தவும் — ஏற்கனவே பணம் அனுப்பியதால் உண்மையாக இருக்கும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's6_deposit',
              summary: {
                en: 'That’s the classic Task Scam hook! Once you pay {{amount}}, they keep inventing bigger "frozen account fees" until people lose lakhs.',
                hi: 'यही टास्क स्कैम का असली जाल है! {{amount}} देने के बाद वे बार-बार नए शुल्क माँगकर लाखों रुपये हड़प लेते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'இதுவே டாஸ்க் மோசடியின் பொறி! {{amount}} கட்டிய பிறகு புதிய காரணங்கள் சொல்லி லட்சக்கணக்கில் பறிப்பார்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c6_nearmiss',
            label: { en: 'Stop here and refuse to pay any deposit', hi: 'यहीं रुकें और कोई भी जमा राशि देने से मना कर दें', /* [TRANSLATOR_CHECK] */ ta: 'இங்கேயே நிறுத்தி, எந்தக் கட்டணமும் செலுத்த மறுக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's6_deposit',
              summary: {
                en: 'Near-miss! You didn’t get fooled by the small payout bait — stopping before paying saved your money.',
                hi: 'बाल-बाल बचे! आप छोटे भुगतान के लालच में नहीं आए और पैसे जमा करने से पहले रुक गए।', /* [TRANSLATOR_CHECK] */
                ta: 'நெருங்கிய தப்பிப்பு! சிறிய பணத் தூண்டிலில் மயங்காமல் பணம் கட்டும் முன் நின்றுவிட்டீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c6_report',
            label: { en: 'Refuse, block them, and report the task scam on 1930 / cybercrime.gov.in', hi: 'मना करें, ब्लॉक करें और 1930 / cybercrime.gov.in पर टास्क स्कैम की रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'மறுத்து, தடுத்து, 1930 / cybercrime.gov.in-ல் டாஸ்க் மோசடியைப் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's6_deposit',
              summary: {
                en: 'Well done! You recognised the bait-and-deposit pattern, refused to pay, and reported the network.',
                hi: 'शाबाश! आपने छोटे इनाम के बाद जमा माँगने की चाल पहचान ली और रिपोर्ट भी की।', /* [TRANSLATOR_CHECK] */
                ta: 'சபாஷ்! சிறிய பணம் தந்து பெரிய தொகை கேட்கும் உத்தியைக் கண்டறிந்து புகாரளித்தீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_6_easy',
        stepId: 's6_offer',
        regionKey: 'rf_6_easy',
        fallbackRegion: { top: 24, left: 6, width: 86, height: 34 },
        title: { en: 'High Pay for Trivial Clicks', hi: 'मामूली काम के लिए भारी कमाई', /* [TRANSLATOR_CHECK] */ ta: 'சாதாரண கிளிக்குக்கு அதிக வருமானம்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Unsolicited messages offering ₹1,500–₹3,000 daily for simple CAPTCHAs or likes are always scams.',
          hi: 'CAPTCHA या लाइक करने के बदले रोज़ ₹1,500–₹3,000 देने वाले अनजान संदेश हमेशा ठगी होते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'CAPTCHA அல்லது லைக் போட தினம் ₹1,500–₹3,000 தருவதாக வரும் அறியாத செய்திகள் எப்போதும் மோசடியே.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_6_bait',
        stepId: 's6_deposit',
        regionKey: 'rf_6_bait',
        fallbackRegion: { top: 18, left: 6, width: 86, height: 22 },
        title: { en: 'Small Payout Bait ({{url}})', hi: 'भरोसा जीतने वाला छोटा भुगतान', /* [TRANSLATOR_CHECK] */ ta: 'நம்பிக்கை ஏற்படுத்தும் சிறிய பணத் தூண்டில்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Scammers willingly pay ₹150–₹200 early so victims trust them with thousands next.',
          hi: 'ठग जानबूझकर शुरुआत में ₹150–₹200 देते हैं ताकि बाद में हज़ारों रुपये ऐंठ सकें।', /* [TRANSLATOR_CHECK] */
          ta: 'பிறகு ஆயிரக்கணக்கில் பறிக்க முதலில் ₹150–₹200 தந்து நம்பிக்கை ஏற்படுத்துவார்கள்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_6_fee',
        stepId: 's6_deposit',
        regionKey: 'rf_6_fee',
        fallbackRegion: { top: 44, left: 6, width: 86, height: 30 },
        title: { en: 'Asking Worker to Pay a Fee', hi: 'काम करने वाले से ही फीस माँगना', /* [TRANSLATOR_CHECK] */ ta: 'வேலை செய்பவரிடமே கட்டணம் கேட்பது' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Never pay a "security deposit" or "task upgrade fee" to unlock salary or earnings.',
          hi: 'कमाई अनलॉक करने के लिए कभी भी "सिक्योरिटी डिपॉजिट" या "अपग्रेड फीस" न भरें।', /* [TRANSLATOR_CHECK] */
          ta: 'சம்பளம் பெற எப்போதும் "பாதுகாப்பு வைப்பு" அல்லது "அப்கிரேட் கட்டணம்" செலுத்தாதீர்கள்.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Unsolicited promise of high daily income for simple tasks.', hi: 'मामूली काम के लिए रोज़ाना भारी कमाई का अनचाहा प्रस्ताव।', /* [TRANSLATOR_CHECK] */ ta: 'எளிய வேலைக்கு அதிக தினசரி வருமான வாக்குறுதி.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Small initial credit ({{url}}) used purely as psychological bait.', hi: 'झूठा भरोसा बनाने के लिए शुरुआती छोटा भुगतान ({{url}})।', /* [TRANSLATOR_CHECK] */ ta: 'நம்பிக்கை ஏற்படுத்தத் தொடக்கச் சிறிய தொகை ({{url}}).' /* [TRANSLATOR_CHECK] */ },
        { en: 'Demand for {{amount}} upfront deposit to unlock "higher tiers".', hi: '"बड़े टास्क" खोलने के लिए {{amount}} अग्रिम जमा की शर्त।', /* [TRANSLATOR_CHECK] */ ta: '"பெரிய பணிகளை" திறக்க {{amount}} முன்பணம் கேட்பது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Remember: real jobs never ask you to deposit money first; report task scams at cybercrime.gov.in or 1930.',
        hi: 'याद रखें: असली नौकरी में कभी पहले पैसे जमा नहीं कराने होते; ऐसे स्कैम की रिपोर्ट cybercrime.gov.in या 1930 पर करें।', /* [TRANSLATOR_CHECK] */
        ta: 'நினைவில் கொள்ளுங்கள்: உண்மையான வேலை முதலில் பணம் கட்டச் சொல்லாது; cybercrime.gov.in அல்லது 1930-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'I4C / MHA',
        label: { en: 'I4C Public Advisory on Part-Time Task & Prepaid Fraud', hi: 'पार्ट-टाइम टास्क एवं प्रीपेड धोखाधड़ी पर I4C जन-परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'பகுதிநேர டாஸ்க் & முன்பணம் மோசடி குறித்த I4C எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  // ---------------- LEVEL 3: THE AI ERA (TIMED, POLISHED) ----------------
  {
    id: 'scn_7_voice_clone',
    level: 3,
    learningObjective: {
      en: 'Stay calm and verify AI-cloned family emergency calls on the real saved number.',
      hi: 'आपातकाल वाले AI आवाज़ क्लोन कॉल पर घबराए बिना असली नंबर पर कॉल करके पुष्टि करना।', /* [TRANSLATOR_CHECK] */
      ta: 'AI குரல் நகல் குடும்ப அவசர அழைப்புகளில் பதறாமல் உண்மையான சேமித்த எண்ணில் அழைத்து உறுதிப்படுத்துதல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '2.4',
    channel: 'call',
    timedSeconds: 60,
    deviceVariants: {
      android: { contextLabel: 'Android Incoming Call', headerTitle: 'Phone Call' },
      iphone: { contextLabel: 'iPhone Incoming Call', headerTitle: 'Phone Call' },
      tablet: { contextLabel: 'Tablet Wi-Fi Voice Call', headerTitle: 'Voice Call' },
      laptop: { contextLabel: 'Desktop Voice Call', headerTitle: 'Voice Call' }
    },
    base: {
      brand: 'aid.desk99@upi',
      offer: { en: 'Minor highway bike accident — hospital needs urgent advance', hi: 'हाईवे पर छोटा बाइक एक्सीडेंट — अस्पताल में तुरंत एडवांस चाहिए', /* [TRANSLATOR_CHECK] */ ta: 'நெடுஞ்சாலையில் சிறிய பைக் விபத்து — மருத்துவமனையில் உடனடி முன்பணம் தேவை' /* [TRANSLATOR_CHECK] */ },
      url: 'aid.desk99@upi',
      amount: '₹18,000',
      sender: '+91-91750-48201',
      person: { en: 'Aarav (Brother)', hi: 'आरव (भाई)', /* [TRANSLATOR_CHECK] */ ta: 'ஆரவ் (சகோதரன்)' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'clinic.care42@upi',
      offer: { en: 'Cab breakdown & urgent clinic deposit near railway station', hi: 'रेलवे स्टेशन के पास कैब खराब और क्लिनिक में तुरंत जमा', /* [TRANSLATOR_CHECK] */ ta: 'ரயில் நிலையம் அருகே கார் பழுது & கிளினிக் அவசர வைப்பு' /* [TRANSLATOR_CHECK] */ },
      url: 'clinic.care42@upi',
      amount: '₹22,000',
      sender: '+91-80541-39117',
      person: { en: 'Meera (Sister)', hi: 'मीरा (बहन)', /* [TRANSLATOR_CHECK] */ ta: 'மீரா (சகோதரி)' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's7_call',
    steps: {
      s7_call: {
        uiType: 'voice_call',
        prompt: {
          en: 'An unknown number calls. The voice sounds EXACTLY like {{person}} in distress asking for {{amount}} immediately. What do you do?',
          hi: 'एक अनजान नंबर से कॉल आता है। आवाज़ बिल्कुल {{person}} जैसी लगती है और घबराहट में तुरंत {{amount}} माँग रही है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'அறியாத எண்ணிலிருந்து அழைப்பு வருகிறது. {{person}} போலவே பதற்றக் குரலில் உடனே {{amount}} கேட்கிறார்கள். என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_7_num',
            flagId: 'rf_7_num',
            label: { en: 'Unknown Caller Number', hi: 'अनजान कॉलर नंबर', /* [TRANSLATOR_CHECK] */ ta: 'அறியாத அழைப்பாளர் எண்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Calling from {{sender}} with a "my battery died" story — AI can clone a voice from 5 seconds of social media video.',
              hi: '"बैटरी खत्म" बताकर {{sender}} से कॉल — AI सोशल मीडिया के 5 सेकंड के वीडियो से भी आवाज़ की नकल कर सकता है।', /* [TRANSLATOR_CHECK] */
              ta: '"பேட்டரி தீர்ந்தது" எனக் கூறி {{sender}}-லிருந்து அழைப்பு — 5 விநாடி வீடியோவிலிருந்து கூட AI குரலை நகலெடுக்க முடியும்.' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_7_upi',
            flagId: 'rf_7_upi',
            label: { en: 'Third-Party UPI ID', hi: 'तीसरे व्यक्ति की UPI ID', /* [TRANSLATOR_CHECK] */ ta: 'மூன்றாம் நபர் UPI ID' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Asking you to pay "{{url}}" instead of {{person}}’s own bank/UPI account.',
              hi: '{{person}} के अपने खाते के बजाय अनजान ID "{{url}}" पर पैसे भेजने को कहा जा रहा है।', /* [TRANSLATOR_CHECK] */
              ta: '{{person}}-ன் சொந்தக் கணக்கிற்குப் பதிலாக அறியாத "{{url}}"-க்கு அனுப்பச் சொல்கிறார்கள்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c7_pay_now',
            label: { en: 'Send {{amount}} right away — it really sounds like {{person}}!', hi: 'तुरंत {{amount}} भेज दें — आवाज़ बिल्कुल {{person}} जैसी है!', /* [TRANSLATOR_CHECK] */ ta: 'உடனே {{amount}} அனுப்பவும் — குரல் அச்சாக {{person}} போலவே உள்ளது!' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's7_call',
              summary: {
                en: 'That was an AI voice clone! Attackers sample short clips from WhatsApp statuses or reels to mimic loved ones.',
                hi: 'यह AI वॉइस क्लोन था! ठग व्हाट्सएप स्टेटस या रील से आवाज़ लेकर अपनों की हूबहू नकल बना लेते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'அது AI குரல் நகல்! WhatsApp ஸ்டேட்டஸ் அல்லது ரீல்ஸிலிருந்து குரலை எடுத்து அன்பானவர்கள் போல நடிக்கிறார்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c7_question',
            label: { en: 'Test the caller with a personal family question they would know', hi: 'कॉलर से परिवार से जुड़ा कोई निजी सवाल पूछकर जाँच करें', /* [TRANSLATOR_CHECK] */ ta: 'குடும்பத்தினர் மட்டுமே அறிந்த ஒரு தனிப்பட்ட கேள்வியைக் கேட்டுச் சோதிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's7_verify'
          },
          {
            id: 'c7_callback',
            label: { en: 'Hang up and call {{person}}’s real saved number (or another relative) directly', hi: 'कॉल काटें और सीधे {{person}} के असली सेव नंबर (या किसी अन्य परिजन) पर कॉल करें', /* [TRANSLATOR_CHECK] */ ta: 'அழைப்பைத் துண்டித்து {{person}}-ன் உண்மையான சேமித்த எண்ணுக்கு நேரடியாக அழைக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's7_call',
              summary: {
                en: 'Brilliant reaction under time pressure! Calling the real saved number breaks the illusion instantly.',
                hi: 'समय के दबाव में भी शानदार निर्णय! असली सेव नंबर पर कॉल करते ही ठगी तुरंत बेनकाब हो जाती है।', /* [TRANSLATOR_CHECK] */
                ta: 'நேர அழுத்தத்திலும் சிறப்பான செயல்! உண்மையான எண்ணிற்கு அழைத்தவுடன் மோசடி உடனே உடைந்துவிடும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c7_decline',
            label: { en: 'Refuse to send money over an unknown call and hang up', hi: 'अनजान कॉल पर पैसे भेजने से मना करें और फोन काट दें', /* [TRANSLATOR_CHECK] */ ta: 'அறியாத அழைப்பில் பணம் அனுப்ப மறுத்துத் துண்டிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's7_call',
              summary: {
                en: 'Good safeguard — you didn’t pay. Calling {{person}}’s saved number also confirms they are actually safe and lets you report {{sender}}.',
                hi: 'अच्छा बचाव — आपने पैसे नहीं भेजे। {{person}} के असली नंबर पर कॉल करने से उनकी सलामती की पुष्टि और नंबर की रिपोर्ट भी हो जाती है।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல பாதுகாப்பு — பணம் அனுப்பவில்லை. {{person}}-ன் உண்மையான எண்ணை அழைத்து உறுதிசெய்து {{sender}}-ஐப் புகாரளிக்கலாம்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s7_verify: {
        uiType: 'voice_call_2',
        prompt: {
          en: 'When you ask a personal question, the voice snaps: "I’m in pain, I can’t do quizzes! Send {{amount}} to {{url}} now!" What do you do?',
          hi: 'निजी सवाल पूछने पर आवाज़ भड़क जाती है: "मैं दर्द में हूँ, सवाल-जवाब मत करो! अभी {{url}} पर {{amount}} भेजो!" अब क्या करें?', /* [TRANSLATOR_CHECK] */
          ta: 'தனிப்பட்ட கேள்வி கேட்டதும் குரல் கோபப்படுகிறது: "வலியாக உள்ளது, கேள்வி கேட்காதே! உடனே {{url}}-க்கு {{amount}} அனுப்பு!" இப்போது என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_7_dodged',
            flagId: 'rf_7_dodge',
            label: { en: 'Dodging Verification', hi: 'पहचान सवाल से बचना', /* [TRANSLATOR_CHECK] */ ta: 'சரிபார்ப்பைத் தவிர்த்தல்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'When pressed with a personal memory check, AI/scammers turn hostile and push urgency.',
              hi: 'निजी सवाल पूछने पर AI ठग जवाब टालकर गुस्से और जल्दबाज़ी से दबाव बनाते हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'தனிப்பட்ட கேள்வி கேட்டால், AI மோசடியாளர்கள் கோபமும் அவசரமும் காட்டித் தட்டிக்கழிப்பார்கள்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c7_guilt_pay',
            label: { en: 'Feel guilty about questioning them and transfer {{amount}}', hi: 'सवाल पूछने का अपराधबोध महसूस कर {{amount}} भेज दें', /* [TRANSLATOR_CHECK] */ ta: 'சந்தேகப்பட்டதற்குக் குற்ற உணர்ச்சியடைந்து {{amount}} அனுப்பவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's7_verify',
              summary: {
                en: 'Guilt and panic are their main weapons. Even a 10-second callback to {{person}}’s real phone would have shown they were fine.',
                hi: 'अपराधबोध और घबराहट उनके मुख्य हथियार हैं। {{person}} के असली नंबर पर 10 सेकंड की कॉल सच सामने ला देती।', /* [TRANSLATOR_CHECK] */
                ta: 'குற்ற உணர்ச்சியும் பதற்றமும் அவர்களின் முக்கிய ஆயுதங்கள். {{person}}-ன் உண்மையான எண்ணிற்கு 10 விநாடி அழைத்திருந்தால் உண்மை தெரிந்திருக்கும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c7_real_call',
            label: { en: 'Hang up, call {{person}}’s real saved number, and report {{sender}} on 1930 / Chakshu', hi: 'कॉल काटें, {{person}} के असली नंबर पर बात करें और 1930 / चक्षु पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'துண்டித்து, {{person}}-ன் உண்மையான எண்ணுக்கு அழைத்து, {{sender}}-ஐ 1930 / Chakshu-வில் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's7_verify',
              summary: {
                en: 'Spot on! You tested them, caught the evasion, verified via the real number, and reported the attempt.',
                hi: 'बिल्कुल सही! आपने परखा, टालमटोल पकड़ी, असली नंबर पर पुष्टि की और रिपोर्ट भी दर्ज की।', /* [TRANSLATOR_CHECK] */
                ta: 'மிகச் சரி! சோதித்துப் பார்த்து, நழுவுவதைக் கண்டுபிடித்து, உண்மையான எண்ணில் உறுதிசெய்து புகாரளித்தீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c7_hangup_only',
            label: { en: 'End the call without sending anything', hi: 'बिना कुछ भेजे कॉल समाप्त करें', /* [TRANSLATOR_CHECK] */ ta: 'எதுவும் அனுப்பாமல் அழைப்பை முடிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's7_verify',
              summary: {
                en: 'You kept your money safe! Remember to check on {{person}} via their real number and report the scam number.',
                hi: 'आपने अपने पैसे बचा लिए! याद से {{person}} के असली नंबर पर हालचाल पूछें और स्कैम नंबर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
                ta: 'பணத்தைக் காப்பாற்றினீர்கள்! {{person}}-ன் உண்மையான எண்ணில் நலம் விசாரித்து மோசடி எண்ணையும் புகாரளியுங்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_7_num',
        stepId: 's7_call',
        regionKey: 'rf_7_num',
        fallbackRegion: { top: 6, left: 10, width: 80, height: 18 },
        title: { en: 'Unknown Number + "Battery Dead"', hi: 'अनजान नंबर + "बैटरी खत्म" बहाना', /* [TRANSLATOR_CHECK] */ ta: 'அறியாத எண் + "பேட்டரி தீர்ந்தது" கதை' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'AI voice clones rely on calling from an unfamiliar number so your caller ID does not match.',
          hi: 'AI वॉइस क्लोन वाले ठग अनजान नंबर से कॉल करते हैं ताकि आपके फोन में असली नाम न दिखे।', /* [TRANSLATOR_CHECK] */
          ta: 'உங்கள் போனில் உண்மையான பெயர் தெரியாமல் இருக்க அறியாத எண்ணில் இருந்து AI குரலில் அழைக்கிறார்கள்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_7_upi',
        stepId: 's7_call',
        regionKey: 'rf_7_upi',
        fallbackRegion: { top: 44, left: 6, width: 88, height: 34 },
        title: { en: 'Third-Party UPI ({{url}})', hi: 'तीसरे पक्ष की UPI ID', /* [TRANSLATOR_CHECK] */ ta: 'மூன்றாம் நபர் UPI ({{url}})' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Demanding instant UPI transfer to an unrelated ID prevents recovery once sent.',
          hi: 'किसी अनजान व्यक्ति की UPI ID पर तुरंत पैसे मँगवाने पर बाद में वापसी मुश्किल होती है।', /* [TRANSLATOR_CHECK] */
          ta: 'தொடர்பில்லாத UPI ID-க்கு உடனடி பணம் அனுப்பச் சொல்வது பணத்தை மீட்க முடியாமல் தடுக்கவே.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_7_dodge',
        stepId: 's7_verify',
        regionKey: 'rf_7_dodge',
        fallbackRegion: { top: 42, left: 6, width: 88, height: 38 },
        title: { en: 'Refuses Personal Verification', hi: 'निजी पहचान सवाल से बचना', /* [TRANSLATOR_CHECK] */ ta: 'தனிப்பட்ட சரிபார்ப்பைத் தவிர்த்தல்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'When questioned, scammers use anger or guilt to stop you from verifying.',
          hi: 'सवाल पूछने पर ठग गुस्से या भावुक दबाव से आपको सच जाँचने से रोकते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'கேள்வி கேட்டால் கோபம் அல்லது குற்ற உணர்ச்சியைப் பயன்படுத்தி உண்மையைச் சரிபார்க்க விடாமல் தடுப்பார்கள்.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Unknown number ({{sender}}) claiming battery died while voice sounds urgent.', hi: 'आपातकाल के बीच अनजान नंबर ({{sender}}) और "बैटरी खत्म" की कहानी।', /* [TRANSLATOR_CHECK] */ ta: 'அவசரக் குரலுடன் அறியாத எண் ({{sender}}) மற்றும் "பேட்டரி தீர்ந்தது" சாக்கு.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Refuses to answer a simple personal question, pushing guilt instead.', hi: 'सामान्य निजी सवाल टालकर भावुक दबाव बनाना।', /* [TRANSLATOR_CHECK] */ ta: 'எளிய தனிப்பட்ட கேள்விக்குப் பதில் சொல்லாமல் குற்ற உணர்ச்சித் தூண்டல்.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Money demanded to an unrelated UPI handle ({{url}}).', hi: 'अनजान UPI ID ({{url}}) पर तुरंत पैसों की माँग।', /* [TRANSLATOR_CHECK] */ ta: 'தொடர்பில்லாத UPI ID ({{url}})-க்கு உடனடிப் பணக் கோரிக்கை.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Hang up, call your family member’s real saved number directly, and report voice-clone attempts on 1930 or Chakshu.',
        hi: 'कॉल काटकर अपने परिजन के असली सेव नंबर पर सीधे कॉल करें और 1930 या चक्षु पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'அழைப்பைத் துண்டித்து குடும்பத்தினரின் உண்மையான எண்ணுக்கு நேரடியாக அழைக்கவும்; 1930 அல்லது Chakshu-வில் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'I4C / DoT Sanchar Saathi',
        label: { en: 'I4C & DoT Advisory on AI Voice Cloning Emergency Scams', hi: 'AI वॉइस क्लोनिंग आपातकालीन ठगी पर I4C व DoT परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'AI குரல் நகல் அவசர மோசடி குறித்த I4C & DoT எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  {
    id: 'scn_8_digital_arrest',
    level: 3,
    learningObjective: {
      en: 'Know that "Digital Arrest" does not exist in Indian law and break isolation immediately.',
      hi: 'जानना कि भारतीय कानून में "डिजिटल अरेस्ट" जैसा कुछ नहीं होता और अलगाव तुरंत तोड़ना।', /* [TRANSLATOR_CHECK] */
      ta: 'இந்தியச் சட்டத்தில் "டிஜிட்டல் கைது" என்பதே இல்லை என்பதை அறிந்து தனிமைப்படுத்தலை உடனே உடைத்தல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '2.5',
    channel: 'video_call',
    timedSeconds: 60,
    deviceVariants: {
      android: { contextLabel: 'Android Full-Screen Video Call', headerTitle: 'Video Call' },
      iphone: { contextLabel: 'iPhone Video Call', headerTitle: 'Video Call' },
      tablet: { contextLabel: 'Tablet Video Conference', headerTitle: 'Video Call' },
      laptop: { contextLabel: 'Laptop Video Call Window', headerTitle: 'Video Call' }
    },
    base: {
      brand: 'Cyber Crime & Narcotics Cell',
      offer: { en: 'Case #IND-2026-4418: Illegal parcel linked to your Aadhaar', hi: 'केस #IND-2026-4418: आपके आधार से जुड़ा अवैध पार्सल', /* [TRANSLATOR_CHECK] */ ta: 'வழக்கு #IND-2026-4418: உங்கள் ஆதாருடன் தொடர்புடைய சட்டவிரோத பார்சல்' /* [TRANSLATOR_CHECK] */ },
      url: 'Treasury Escrow Verification Deposit',
      amount: '₹45,000',
      sender: 'DCP R. Malhotra',
      person: { en: 'Cyber Enforcement Desk', hi: 'साइबर प्रवर्तन डेस्क', /* [TRANSLATOR_CHECK] */ ta: 'சைபர் அமலாக்கப் பிரிவு' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'Special CBI Investigation Unit',
      offer: { en: 'Notice #CBI-9021: Suspect bank account opened using your PAN', hi: 'नोटिस #CBI-9021: आपके PAN पर संदिग्ध बैंक खाता खुला है', /* [TRANSLATOR_CHECK] */ ta: 'அறிவிப்பு #CBI-9021: உங்கள் PAN மூலம் சந்தேக வங்கிக் கணக்கு திறக்கப்பட்டுள்ளது' /* [TRANSLATOR_CHECK] */ },
      url: 'RBI Suspect-Clearance Audit Account',
      amount: '₹60,000',
      sender: 'Insp. A. Verma',
      person: { en: 'Central Investigation Desk', hi: 'केंद्रीय जाँच डेस्क', /* [TRANSLATOR_CHECK] */ ta: 'மத்திய விசாரணைப் பிரிவு' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's8_video',
    steps: {
      s8_video: {
        uiType: 'video_arrest',
        prompt: {
          en: 'A polished video call shows a uniformed officer and an official-looking notice placing you under "Digital Arrest". What do you do?',
          hi: 'एक वीडियो कॉल में वर्दीधारी अधिकारी और सरकारी जैसा दिखने वाला नोटिस दिखाकर आपको "डिजिटल अरेस्ट" बताया जाता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'சீருடை அணிந்த அதிகாரி மற்றும் அரசு போன்ற அறிவிப்பைக் காட்டி உங்களை "டிஜிட்டல் கைது" செய்வதாக வீடியோ அழைப்பில் கூறுகிறார்கள். என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_8_arrest',
            flagId: 'rf_8_illegal',
            label: { en: '"Digital Arrest" Notice', hi: '"डिजिटल अरेस्ट" नोटिस', /* [TRANSLATOR_CHECK] */ ta: '"டிஜிட்டல் கைது" அறிவிப்பு' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'No law in India allows police, CBI, or courts to arrest or question citizens over video calls.',
              hi: 'भारतीय कानून में पुलिस, CBI या कोर्ट को वीडियो कॉल पर किसी को गिरफ्तार करने का कोई प्रावधान नहीं है।', /* [TRANSLATOR_CHECK] */
              ta: 'இந்தியாவில் போலீஸ், CBI அல்லது நீதிமன்றம் வீடியோ அழைப்பில் யாரையும் கைது செய்யச் சட்டத்தில் இடமில்லை.' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_8_secret',
            flagId: 'rf_8_isolation',
            label: { en: '"Tell Nobody" Order', hi: '"किसी को न बताएँ" आदेश', /* [TRANSLATOR_CHECK] */ ta: '"யாரிடமும் சொல்லாதே" உத்தரவு' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Ordering you not to disconnect or speak to anyone isolates you from reality checks.',
              hi: 'कॉल न काटने और किसी से बात न करने का आदेश आपको सच पता लगाने से रोकने की चाल है।', /* [TRANSLATOR_CHECK] */
              ta: 'அழைப்பைத் துண்டிக்கக் கூடாது, யாரிடமும் பேசக் கூடாது என்பது உண்மையைத் தெரிந்துகொள்ள விடாமல் தடுக்கவே.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c8_stay',
            label: { en: 'Stay on the video call to cooperate and prove your innocence', hi: 'निर्दोष साबित करने के लिए वीडियो कॉल पर बने रहें और सहयोग करें', /* [TRANSLATOR_CHECK] */ ta: 'நிரபராதி என நிரூபிக்க வீடியோ அழைப்பில் இருந்து ஒத்துழைக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's8_demand'
          },
          {
            id: 'c8_disconnect_report',
            label: { en: 'Hang up immediately — "Digital Arrest" is fake — and report on 1930 / cybercrime.gov.in', hi: 'तुरंत कॉल काटें — "डिजिटल अरेस्ट" नकली होता है — और 1930 / cybercrime.gov.in पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'உடனே துண்டிக்கவும் — "டிஜிட்டல் கைது" போலி — 1930 / cybercrime.gov.in-ல் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's8_video',
              summary: {
                en: 'Fearless and sharp! Indian law has NO "digital arrest." Disconnecting and calling 1930 stops the scam cold.',
                hi: 'निडर और सटीक कदम! भारतीय कानून में "डिजिटल अरेस्ट" जैसा कुछ नहीं है। कॉल काटकर 1930 पर रिपोर्ट करना सबसे सही है।', /* [TRANSLATOR_CHECK] */
                ta: 'தைரியமான முடிவு! இந்தியாவில் "டிஜிட்டல் கைது" இல்லை. அழைப்பைத் துண்டித்து 1930-க்குப் புகாரளிப்பதே சிறந்தது.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c8_hangup',
            label: { en: 'End the video call and block the caller', hi: 'वीडियो कॉल समाप्त करें और कॉलर को ब्लॉक करें', /* [TRANSLATOR_CHECK] */ ta: 'வீடியோ அழைப்பை முடித்து அழைப்பாளரைத் தடுக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's8_video',
              summary: {
                en: 'Good move leaving the call! Telling a trusted colleague/family member and reporting on 1930 helps protect others too.',
                hi: 'कॉल छोड़ना अच्छा कदम था! किसी भरोसेमंद साथी/परिजन को बताने और 1930 पर रिपोर्ट करने से दूसरों की भी सुरक्षा होती है।', /* [TRANSLATOR_CHECK] */
                ta: 'அழைப்பைத் துண்டித்தது நல்லது! நம்பிக்கையானவரிடம் சொல்லி 1930-ல் புகாரளிப்பது மற்றவர்களையும் காக்கும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s8_demand: {
        uiType: 'video_arrest_2',
        prompt: {
          en: 'Now they demand {{amount}} to a "{{url}}" to clear your Aadhaar/PAN from the suspect list, ordering you to tell nobody. What now?',
          hi: 'अब वे संदिग्ध सूची से नाम हटाने के लिए "{{url}}" में {{amount}} जमा करने और किसी को न बताने को कहते हैं। अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'சந்தேகப் பட்டியலிலிருந்து பெயரை நீக்க "{{url}}"-க்கு {{amount}} அனுப்புமாறும் யாரிடமும் சொல்ல வேண்டாம் எனவும் மிரட்டுகிறார்கள். இப்போது என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_8_money',
            flagId: 'rf_8_escrow',
            label: { en: 'Verification Deposit Demand', hi: 'जाँच जमा राशि की माँग', /* [TRANSLATOR_CHECK] */ ta: 'சரிபார்ப்பு வைப்புத் தொகை கோரிக்கை' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Police, CBI, and RBI NEVER ask citizens to transfer money to "prove innocence".',
              hi: 'पुलिस, CBI या RBI कभी भी निर्दोष साबित करने के लिए पैसे ट्रांसफर करने को नहीं कहते।', /* [TRANSLATOR_CHECK] */
              ta: 'போலீஸ், CBI அல்லது RBI ஒருபோதும் நிரபராதி என்பதை நிரூபிக்க பணம் அனுப்பச் சொல்லாது.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c8_transfer',
            label: { en: 'Transfer {{amount}} so the warrant is cancelled quietly', hi: 'वारंट रद्द कराने के लिए चुपचाप {{amount}} ट्रांसफर कर दें', /* [TRANSLATOR_CHECK] */ ta: 'வாரண்ட் ரத்தாக அமைதியாக {{amount}} அனுப்பிவிடவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's8_demand',
              summary: {
                en: 'Remember: real law enforcement never holds video-call trials or asks for money to clear your name. Never pay out of fear.',
                hi: 'याद रखें: असली पुलिस कभी वीडियो कॉल पर सुनवाई नहीं करती और न ही नाम साफ करने के पैसे माँगती है।', /* [TRANSLATOR_CHECK] */
                ta: 'நினைவில் கொள்ளுங்கள்: உண்மையான காவல்துறை வீடியோ அழைப்பில் விசாரணை நடத்தாது; பயத்தால் பணம் அனுப்பாதீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c8_nearmiss',
            label: { en: 'Refuse to pay and disconnect the call', hi: 'पैसे देने से मना करें और कॉल काट दें', /* [TRANSLATOR_CHECK] */ ta: 'பணம் தர மறுத்து அழைப்பைத் துண்டிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's8_demand',
              summary: {
                en: 'Near-miss! Staying on the call caused needless stress, but refusing the money demand saved you.',
                hi: 'बाल-बाल बचे! कॉल पर रुकने से बेवजह तनाव हुआ, लेकिन पैसे न भेजकर आपने खुद को बचा लिया।', /* [TRANSLATOR_CHECK] */
                ta: 'நெருங்கிய தப்பிப்பு! அழைப்பில் இருந்ததால் மன அழுத்தம் ஏற்பட்டாலும் பணம் அனுப்ப மறுத்தது உங்களைக் காத்தது.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c8_break_report',
            label: { en: 'Disconnect, tell a trusted colleague or family member, and report on 1930 / cybercrime.gov.in', hi: 'कॉल काटें, किसी भरोसेमंद साथी/परिजन को बताएँ और 1930 / cybercrime.gov.in पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'துண்டித்து, நம்பிக்கையான சக ஊழியர்/குடும்பத்தினரிடம் கூறி, 1930 / cybercrime.gov.in-ல் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's8_demand',
              summary: {
                en: 'Great recovery! Breaking secrecy, talking to someone you trust, and calling 1930 completely defeats digital arrest scams.',
                hi: 'बेहतरीन! गोपनीयता का दबाव तोड़कर किसी अपने से बात करना और 1930 पर रिपोर्ट करना इस ठगी को पूरी तरह विफल कर देता है।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த மீட்சி! ரகசிய அழுத்தத்தை உடைத்து நம்பிக்கையானவரிடம் பேசி 1930-ல் புகாரளிப்பது இம்மோசடியை முழுமையாக முறியடிக்கும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_8_illegal',
        stepId: 's8_video',
        regionKey: 'rf_8_illegal',
        fallbackRegion: { top: 8, left: 6, width: 88, height: 34 },
        title: { en: 'Fake "Digital Arrest" Concept', hi: 'नकली "डिजिटल अरेस्ट" का डर', /* [TRANSLATOR_CHECK] */ ta: 'போலி "டிஜிட்டல் கைது" நாடகம்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Police, CBI, or courts NEVER conduct arrests or interrogations via WhatsApp/Skype video calls.',
          hi: 'पुलिस, CBI या अदालत कभी भी WhatsApp या वीडियो कॉल पर गिरफ्तारी या पूछताछ नहीं करती।', /* [TRANSLATOR_CHECK] */
          ta: 'போலீஸ், CBI அல்லது நீதிமன்றம் ஒருபோதும் WhatsApp/வீடியோ அழைப்பில் கைது செய்வதோ விசாரிப்பதோ இல்லை.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_8_isolation',
        stepId: 's8_video',
        regionKey: 'rf_8_isolation',
        fallbackRegion: { top: 48, left: 6, width: 88, height: 30 },
        title: { en: 'Command to "Tell Nobody"', hi: '"किसी को न बताने" की सख्त हिदायत', /* [TRANSLATOR_CHECK] */ ta: '"யாரிடமும் சொல்லாதே" என்ற கட்டளை' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Isolation keeps you scared and stops friends or colleagues from pointing out the scam.',
          hi: 'अकेला रखकर आपको डराया जाता है ताकि कोई साथी आपको सच न बता पाए।', /* [TRANSLATOR_CHECK] */
          ta: 'தனிமைப்படுத்தி பயமுறுத்துவது நண்பர்கள் அல்லது சக ஊழியர்கள் மோசடியைச் சுட்டிக்காட்டாமல் தடுக்கவே.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_8_escrow',
        stepId: 's8_demand',
        regionKey: 'rf_8_escrow',
        fallbackRegion: { top: 44, left: 6, width: 88, height: 36 },
        title: { en: 'Money to "Prove Innocence"', hi: 'निर्दोष साबित करने के लिए पैसे', /* [TRANSLATOR_CHECK] */ ta: 'நிரபராதி என நிரூபிக்கப் பணம்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'No government agency or RBI account collects money to "verify" your innocence.',
          hi: 'कोई भी सरकारी एजेंसी या RBI जांच के नाम पर पैसे जमा नहीं कराती।', /* [TRANSLATOR_CHECK] */
          ta: 'எந்த அரசு அமைப்பும் அல்லது RBI-யும் விசாரணைக்காகப் பணம் வசூலிப்பதில்லை.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: '"Digital arrest" on video call — illegal and completely fictional.', hi: 'वीडियो कॉल पर "डिजिटल अरेस्ट" — जो कानूनी रूप से अस्तित्व में ही नहीं है।', /* [TRANSLATOR_CHECK] */ ta: 'வீடியோ அழைப்பில் "டிஜிட்டல் கைது" — சட்டத்தில் இல்லாத முழுப் பொய்.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Strict order not to hang up or speak to family/colleagues.', hi: 'कॉल न काटने और परिवार/साथियों से बात न करने का दबाव।', /* [TRANSLATOR_CHECK] */ ta: 'அழைப்பைத் துண்டிக்கவோ குடும்பம்/சக ஊழியர்களிடம் பேசவோ கூடாது என்ற மிரட்டல்.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Demand for {{amount}} into a fake "{{url}}".', hi: 'नकली "{{url}}" में {{amount}} जमा करने की माँग।', /* [TRANSLATOR_CHECK] */ ta: 'போலி "{{url}}"-ல் {{amount}} செலுத்தக் கோரிக்கை.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Hang up at once — there is no Digital Arrest in India; talk to someone you trust and call 1930 or report at cybercrime.gov.in.',
        hi: 'तुरंत कॉल काटें — भारत में डिजिटल अरेस्ट नहीं होता; भरोसेमंद व्यक्ति से बात करें और 1930 या cybercrime.gov.in पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'உடனே அழைப்பைத் துண்டிக்கவும் — இந்தியாவில் டிஜிட்டல் கைது இல்லை; நம்பிக்கையானவரிடம் பேசி 1930 / cybercrime.gov.in-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'PIB Fact Check & I4C',
        label: { en: 'PIB & I4C National Advisory Against "Digital Arrest" Fraud', hi: '"डिजिटल अरेस्ट" ठगी के विरुद्ध PIB एवं I4C राष्ट्रीय परामर्श', /* [TRANSLATOR_CHECK] */ ta: '"டிஜிட்டல் கைது" மோசடிக்கு எதிரான PIB & I4C தேசிய எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  {
    id: 'scn_9_upi_qr_buyer',
    level: 3,
    learningObjective: {
      en: 'Remember the golden rule: you NEVER scan a QR code or enter a UPI PIN to RECEIVE money.',
      hi: 'सुनहरा नियम याद रखना: पैसे प्राप्त करने के लिए कभी QR कोड स्कैन या UPI PIN दर्ज नहीं करना होता।', /* [TRANSLATOR_CHECK] */
      ta: 'பொன்விதி: பணம் பெறுவதற்கு ஒருபோதும் QR குறியீடு ஸ்கேன் செய்யவோ UPI PIN உள்ளிடவோ தேவையில்லை.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '2.6',
    channel: 'whatsapp',
    timedSeconds: 60,
    deviceVariants: {
      android: { contextLabel: 'Android Marketplace + UPI', headerTitle: 'QuickBazaar Chat' },
      iphone: { contextLabel: 'iPhone Marketplace + UPI', headerTitle: 'QuickBazaar Chat' },
      tablet: { contextLabel: 'Tablet Marketplace Web', headerTitle: 'QuickBazaar' },
      laptop: { contextLabel: 'Laptop Marketplace Chat', headerTitle: 'QuickBazaar Web' }
    },
    base: {
      brand: 'QuickBazaar',
      offer: { en: 'Selling old study laptop — zero bargaining!', hi: 'पुराना लैपटॉप बिक्री — बिना मोलभाव तुरंत तैयार!', /* [TRANSLATOR_CHECK] */ ta: 'பழைய மடிக்கணினி விற்பனை — பேரமே இல்லை!' /* [TRANSLATOR_CHECK] */ },
      url: 'vikram.merch@okpay',
      amount: '₹12,500',
      sender: 'Capt. Vikram (Army Posting)',
      person: { en: 'Receive ₹12,500 Now', hi: 'अभी ₹12,500 प्राप्त करें', /* [TRANSLATOR_CHECK] */ ta: 'இப்போதே ₹12,500 பெறுக' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'LabClassifieds',
      offer: { en: 'Selling wooden dining set — buyer accepts full price', hi: 'डाइनिंग सेट बिक्री — खरीदार पूरी कीमत देने को तैयार', /* [TRANSLATOR_CHECK] */ ta: 'மர டைனிங் செட் விற்பனை — முழு விலைக்கு சம்மதம்' /* [TRANSLATOR_CHECK] */ },
      url: 'ananya.pay88@okbank',
      amount: '₹9,000',
      sender: 'Dr. Ananya (Hospital Transfer)',
      person: { en: 'Credit ₹9,000 Instant', hi: 'तुरंत ₹9,000 क्रेडिट', /* [TRANSLATOR_CHECK] */ ta: 'உடனே ₹9,000 வரவு' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's9_chat',
    steps: {
      s9_chat: {
        uiType: 'marketplace_chat',
        prompt: {
          en: 'A buyer ({{sender}}) agrees to pay {{amount}} immediately and sends a QR code asking you to scan & enter your UPI PIN "to receive" payment. What do you do?',
          hi: 'खरीदार ({{sender}}) बिना मोलभाव {{amount}} देने को तैयार है और पैसे "पाने के लिए" QR स्कैन कर UPI PIN डालने को कहता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'வாங்குபவர் ({{sender}}) உடனே {{amount}} தர சம்மதித்து, பணம் "பெற" QR ஸ்கேன் செய்து UPI PIN உள்ளிடச் சொல்கிறார். என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_9_qr_claim',
            flagId: 'rf_9_pin_receive',
            label: { en: 'PIN "To Receive" Claim', hi: '"पैसे पाने" के लिए PIN', /* [TRANSLATOR_CHECK] */ ta: '"பணம் பெற" PIN கோரிக்கை' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'UPI PIN is ONLY for sending money OUT. Receiving money never needs a QR scan or PIN.',
              hi: 'UPI PIN केवल पैसे भेजने के लिए होता है। पैसे प्राप्त करने में कभी QR स्कैन या PIN की ज़रूरत नहीं होती।', /* [TRANSLATOR_CHECK] */
              ta: 'UPI PIN என்பது பணம் அனுப்ப மட்டுமே. பணம் பெற QR ஸ்கேன் அல்லது PIN தேவையே இல்லை.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c9_scan',
            label: { en: 'Scan the QR code just to check what screen appears', hi: 'स्क्रीन पर क्या दिखता है यह देखने के लिए QR कोड स्कैन करें', /* [TRANSLATOR_CHECK] */ ta: 'திரையில் என்ன வருகிறது எனப் பார்க்க QR குறியீட்டை ஸ்கேன் செய்யவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's9_qr'
          },
          {
            id: 'c9_refuse_report',
            label: { en: 'Refuse — you never enter a PIN to receive money — and report the buyer', hi: 'मना करें — पैसे पाने के लिए कभी PIN नहीं डालते — और खरीदार की रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'மறுக்கவும் — பணம் பெற PIN தேவையில்லை — வாங்குபவரைப் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's9_chat',
              summary: {
                en: 'Golden rule mastered! You refused the fake QR immediately and flagged the scammer.',
                hi: 'सुनहरा नियम पक्का! आपने तुरंत नकली QR से मना कर दिया और ठग की रिपोर्ट कर दी।', /* [TRANSLATOR_CHECK] */
                ta: 'பொன்விதி உறுதி! போலி QR-ஐ உடனே மறுத்து மோசடியாளரைப் புகாரளித்தீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c9_ignore',
            label: { en: 'Leave the chat without replying', hi: 'बिना जवाब दिए चैट बंद कर दें', /* [TRANSLATOR_CHECK] */ ta: 'பதிலளிக்காமல் உரையாடலை மூடவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's9_chat',
              summary: {
                en: 'You stayed safe! Reporting the buyer on the marketplace and cybercrime.gov.in protects other sellers too.',
                hi: 'आप सुरक्षित रहे! मार्केटप्लेस और cybercrime.gov.in पर रिपोर्ट करने से दूसरे विक्रेता भी बचते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'பாதுகாப்பாக இருந்தீர்கள்! தளத்திலும் cybercrime.gov.in-லும் புகாரளித்தால் மற்ற விற்பனையாளர்களும் தப்பிப்பார்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s9_qr: {
        uiType: 'upi_qr_pay',
        prompt: {
          en: 'Your UPI app opens a "PAYING {{amount}} to {{url}}" screen asking for your UPI PIN, even though the note says "{{person}}". What do you do?',
          hi: 'आपका UPI ऐप "{{url}} को {{amount}} भुगतान करें" की स्क्रीन खोलता है और PIN माँगता है, जबकि शीर्षक में "{{person}}" लिखा है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'குறிப்பில் "{{person}}" என இருந்தாலும், உங்கள் UPI செயலி "{{url}}-க்கு {{amount}} செலுத்துகிறது" எனத் திறந்து PIN கேட்கிறது. என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_9_pay_label',
            flagId: 'rf_9_paying',
            label: { en: '"PAYING" Screen Label', hi: '"भुगतान (PAYING)" स्क्रीन', /* [TRANSLATOR_CHECK] */ ta: '"பணம் செலுத்துகிறது (PAYING)" திரை' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'The app clearly says PAYING {{amount}}! The text "{{person}}" is just a deceptive merchant label.',
              hi: 'ऐप साफ दिखा रहा है कि {{amount}} कटेंगे! "{{person}}" सिर्फ आपको भ्रमित करने के लिए लिखा नाम है।', /* [TRANSLATOR_CHECK] */
              ta: 'செயலி தெளிவாக {{amount}} செலுத்துகிறது எனக் காட்டுகிறது! "{{person}}" என்பது ஏமாற்ற எழுதப்பட்ட பெயரே.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c9_enter_pin',
            label: { en: 'Enter your 6-digit UPI PIN so {{amount}} arrives', hi: '{{amount}} पाने के लिए अपना 6-अंकीय UPI PIN दर्ज करें', /* [TRANSLATOR_CHECK] */ ta: '{{amount}} வர 6 இலக்க UPI PIN உள்ளிடவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's9_qr',
              summary: {
                en: 'Ouch — {{amount}} left YOUR account instead! A UPI PIN always authorises debit, never credit.',
                hi: 'ओह! आपके खाते में पैसे आने के बजाय {{amount}} कट गए! UPI PIN हमेशा पैसे भेजने के लिए होता है।', /* [TRANSLATOR_CHECK] */
                ta: 'ஐயோ — உங்கள் கணக்கிலிருந்து {{amount}} போய்விட்டது! UPI PIN எப்போதும் பணம் அனுப்பவே ஒழிய வரவல்ல.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c9_nearmiss',
            label: { en: 'Cancel immediately — the app says PAYING, not receiving!', hi: 'तुरंत रद्द करें — ऐप में भुगतान लिखा है, प्राप्त करना नहीं!', /* [TRANSLATOR_CHECK] */ ta: 'உடனே ரத்து செய் — செயலியில் செலுத்துகிறது என உள்ளது, பெறுவதாக அல்ல!' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's9_qr',
              summary: {
                en: 'Close call! Reading the actual UPI "PAYING" prompt saved your money right before entering the PIN.',
                hi: 'बाल-बाल बचे! PIN डालने से ठीक पहले आपने ऐप पर "भुगतान" चेतावनी पढ़कर पैसे बचा लिए।', /* [TRANSLATOR_CHECK] */
                ta: 'நெருங்கிய தப்பிப்பு! PIN உள்ளிடும் முன் செயலியின் "PAYING" அறிவிப்பைப் படித்துப் பணத்தைக் காத்தீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c9_cancel_report',
            label: { en: 'Cancel, block the buyer, and report the fraud attempt on 1930 / cybercrime.gov.in', hi: 'रद्द करें, खरीदार को ब्लॉक करें और 1930 / cybercrime.gov.in पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'ரத்து செய்து, வாங்குபவரைத் தடுத்து, 1930 / cybercrime.gov.in-ல் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's9_qr',
              summary: {
                en: 'Excellent catch! You read the real transaction direction, cancelled in time, and reported the scammer.',
                hi: 'बेहतरीन पकड़! आपने असली लेन-देन की दिशा पढ़ी, समय पर रद्द किया और ठग की रिपोर्ट की।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறப்பான பிடிப்பு! பணம் செல்லும் திசையைப் படித்து, நேரத்தில் ரத்து செய்து புகாரளித்தீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_9_trust',
        stepId: 's9_chat',
        regionKey: 'rf_9_trust',
        fallbackRegion: { top: 6, left: 6, width: 88, height: 18 },
        title: { en: 'Instant Trust Persona + Zero Bargaining', hi: 'बिना मोलभाव और भरोसेमंद पहचान का दावा', /* [TRANSLATOR_CHECK] */ ta: 'நம்பகமான வேடம் + பேரமில்லாத சம்மதம்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Scammers often impersonate respected professions (Army, Doctors) and agree immediately without seeing the item.',
          hi: 'ठग अक्सर सम्मानित पेशों (सेना, डॉक्टर) का नाम लेकर बिना सामान देखे पूरी कीमत पर तुरंत राज़ी हो जाते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'ராணுவம், மருத்துவர் போன்ற மரியாதையான வேடங்களில் பொருளைப் பார்க்காமலேயே முழு விலைக்கு உடனே சம்மதிப்பார்கள்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_9_pin_receive',
        stepId: 's9_chat',
        regionKey: 'rf_9_pin_receive',
        fallbackRegion: { top: 40, left: 6, width: 86, height: 34 },
        title: { en: 'QR Scan / PIN "To Receive"', hi: 'पैसे "पाने के लिए" QR व PIN', /* [TRANSLATOR_CHECK] */ ta: '"பணம் பெற" QR ஸ்கேன் / PIN' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'You NEVER scan a QR code or enter a UPI PIN to receive money — only to pay.',
          hi: 'पैसे पाने के लिए कभी भी QR स्कैन या UPI PIN दर्ज नहीं करना होता।', /* [TRANSLATOR_CHECK] */
          ta: 'பணம் பெற ஒருபோதும் QR ஸ்கேன் செய்யவோ UPI PIN உள்ளிடவோ கூடாது — பணம் செலுத்த மட்டுமே.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_9_paying',
        stepId: 's9_qr',
        regionKey: 'rf_9_paying',
        fallbackRegion: { top: 22, left: 8, width: 84, height: 36 },
        title: { en: 'App Shows "PAYING" to {{url}}', hi: 'ऐप में "भुगतान (PAYING)" दिखना', /* [TRANSLATOR_CHECK] */ ta: 'செயலியில் "{{url}}-க்கு PAYING" எனக் காட்டுதல்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Always read the UPI confirmation banner carefully; fake note text like "{{person}}" cannot change a debit.',
          hi: 'हमेशा UPI की असली स्क्रीन पढ़ें; "{{person}}" जैसे नकली संदेश पैसे कटने से नहीं रोकते।', /* [TRANSLATOR_CHECK] */
          ta: 'UPI உறுதிப்படுத்தல் திரையைக் கவனமாகப் படிக்கவும்; "{{person}}" போன்ற போலி குறிப்பு பணம் கழிவதைத் தடுக்காது.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'No-bargain buyer claiming respected status ({{sender}}).', hi: 'बिना मोलभाव किए भरोसेमंद पहचान ({{sender}}) का उपयोग।', /* [TRANSLATOR_CHECK] */ ta: 'பேரமின்றி மரியாதையான பதவியைக் கூறும் வாங்குபவர் ({{sender}}).' /* [TRANSLATOR_CHECK] */ },
        { en: 'Asking you to scan a QR and enter your UPI PIN "to receive" {{amount}}.', hi: '{{amount}} "पाने के लिए" QR स्कैन कर UPI PIN माँगना।', /* [TRANSLATOR_CHECK] */ ta: '{{amount}} "பெற" QR ஸ்கேன் செய்து UPI PIN உள்ளிடக் கோருவது.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Actual UPI screen says PAYING {{amount}} to {{url}}.', hi: 'असली UPI स्क्रीन पर {{url}} को भुगतान (PAYING) दिखना।', /* [TRANSLATOR_CHECK] */ ta: 'உண்மையான UPI திரையில் {{url}}-க்கு PAYING {{amount}} எனக் காட்டுவது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Never enter a UPI PIN or scan a QR to receive money; report QR payment scams at cybercrime.gov.in or 1930.',
        hi: 'पैसे पाने के लिए कभी QR स्कैन या UPI PIN न डालें; ऐसे प्रयासों की रिपोर्ट cybercrime.gov.in या 1930 पर करें।', /* [TRANSLATOR_CHECK] */
        ta: 'பணம் பெற ஒருபோதும் UPI PIN உள்ளிடவோ QR ஸ்கேன் செய்யவோ வேண்டாம்; cybercrime.gov.in அல்லது 1930-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'NPCI / RBI',
        label: { en: 'NPCI "UPI Chalega" & RBI QR-Code Safety Guidelines', hi: 'NPCI "UPI चलेगा" एवं RBI QR-कोड सुरक्षा दिशानिर्देश', /* [TRANSLATOR_CHECK] */ ta: 'NPCI "UPI Chalega" & RBI QR-குறியீடு பாதுகாப்பு வழிகாட்டுதல்' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  // ---------------- LEVEL 4: WORKPLACE & SEARCH TRAPS ----------------
  {
    id: 'scn_10_whatsapp_web_hijack',
    level: 4,
    learningObjective: {
      en: 'Always log out of WhatsApp Web on shared lab/office computers instead of closing tabs.',
      hi: 'साझा लैब/ऑफिस कंप्यूटर पर सिर्फ़ टैब बंद करने के बजाय हमेशा WhatsApp Web से लॉग आउट करना।', /* [TRANSLATOR_CHECK] */
      ta: 'பகிரப்பட்ட ஆய்வக/அலுவலக கணினியில் தாவலை மூடுவதோடு நிறுத்தாமல் WhatsApp Web-இலிருந்து எப்போதும் வெளியேற வேண்டும்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '3.1',
    channel: 'browser',
    deviceVariants: {
      android: { contextLabel: 'Shared Lab Kiosk + Phone', headerTitle: 'Lab Print Desk' },
      iphone: { contextLabel: 'Shared Lab Kiosk + iPhone', headerTitle: 'Lab Print Desk' },
      tablet: { contextLabel: 'Shared Lab Tablet Browser', headerTitle: 'Lab Print Desk' },
      laptop: { contextLabel: 'Shared Lab Print PC', headerTitle: 'Common PC #04' }
    },
    base: {
      brand: 'LabPrint PC',
      offer: { en: 'Conference Travel Form.pdf', hi: 'कॉन्फ़्रेंस यात्रा फ़ॉर्म.pdf', /* [TRANSLATOR_CHECK] */ ta: 'கருத்தரங்கு பயண படிவம்.pdf' /* [TRANSLATOR_CHECK] */ },
      url: 'web.whatsapp.com (Keep me signed in)',
      amount: '₹8,500',
      sender: 'Colleague (Lab Wing B)',
      person: { en: 'Dr. Nair (Colleague)', hi: 'डॉ. नायर (सहकर्मी)', /* [TRANSLATOR_CHECK] */ ta: 'டாக்டர் நாயர் (சக ஊழியர்)' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'ReadingRoom PC',
      offer: { en: 'Hostel_Invoice_Dec.pdf', hi: 'हॉस्टल_इनवॉइस_दिसंबर.pdf', /* [TRANSLATOR_CHECK] */ ta: 'விடுதி_ரசீது_டிசம்பர்.pdf' /* [TRANSLATOR_CHECK] */ },
      url: 'web.whatsapp.com (Remember session)',
      amount: '₹12,000',
      sender: 'Project Staff Desk',
      person: { en: 'Ritu (Project Fellow)', hi: 'ऋतु (प्रोजेक्ट फेलो)', /* [TRANSLATOR_CHECK] */ ta: 'ரிது (திட்ட ஆய்வாளர்)' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's10_web',
    steps: {
      s10_web: {
        uiType: 'wa_web_shared',
        prompt: {
          en: 'You logged into WhatsApp Web on a shared {{brand}} to print {{offer}}. Others are waiting to use this PC. What do you do?',
          hi: 'आपने {{offer}} प्रिंट करने के लिए साझा {{brand}} पर WhatsApp Web खोला। दूसरे कर्मचारी इंतज़ार कर रहे हैं। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{offer}} அச்சிடப் பகிரப்பட்ட {{brand}}-இல் WhatsApp Web திறந்துள்ளீர்கள். மற்றவர்கள் காத்திருக்கிறார்கள். என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_10_session',
            flagId: 'rf_10_keep_signed',
            label: { en: 'Active Browser Session', hi: 'सक्रिय ब्राउज़र सत्र', /* [TRANSLATOR_CHECK] */ ta: 'செயலில் உள்ள உலாவி அமர்வு' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Merely closing the browser tab or window leaves your WhatsApp Web account unlocked for the next person.',
              hi: 'सिर्फ़ टैब या ब्राउज़र बंद करने से WhatsApp Web सत्र खुला रहता है और अगला व्यक्ति आपके चैट पढ़ सकता है।', /* [TRANSLATOR_CHECK] */
              ta: 'உலாவித் தாவலை மட்டும் மூடினால் உங்கள் WhatsApp Web கணக்கு அடுத்த நபருக்குத் திறந்தே இருக்கும்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c10_closetab',
            label: { en: 'Just click the X button to close the browser tab and walk away', hi: 'बस X दबाकर ब्राउज़र टैब बंद करें और चले जाएँ', /* [TRANSLATOR_CHECK] */ ta: 'X அழுத்தி உலாவித் தாவலை மட்டும் மூடிவிட்டுச் செல்லவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's10_spoof'
          },
          {
            id: 'c10_logout',
            label: { en: 'Click WhatsApp Web Menu → Log out, and check "Linked Devices" on your phone later', hi: 'WhatsApp Web मेन्यू → Log out करें और फोन में "Linked Devices" जाँचें', /* [TRANSLATOR_CHECK] */ ta: 'WhatsApp Web மெனு → Log out செய்து, உங்கள் தொலைபேசியில் "Linked Devices"-ஐச் சரிபார்க்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's10_web',
              summary: {
                en: 'Spot on! Explicitly logging out ends the browser token immediately so nobody using the shared PC can read chats or message contacts.',
                hi: 'बिलकुल सही! लॉग आउट करने से सत्र तुरंत समाप्त हो जाता है और साझा कंप्यूटर पर कोई आपके खातों का दुरुपयोग नहीं कर सकता।', /* [TRANSLATOR_CHECK] */
                ta: 'மிகச் சரியான செயல்! முறையாக வெளியேறுவதால் பகிரப்பட்ட கணினியில் யாரும் உங்கள் அரட்டைகளைப் பயன்படுத்த முடியாது.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c10_minimize',
            label: { en: 'Minimize Chrome so the screen looks blank for the next user', hi: 'क्रोम को मिनिमाइज़ करें ताकि स्क्रीन खाली दिखे', /* [TRANSLATOR_CHECK] */ ta: 'திரை காலியாகத் தெரிய Chrome-ஐ மினிமைஸ் (Minimize) செய்யவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's10_spoof'
          }
        ]
      },
      s10_spoof: {
        uiType: 'wa_colleague_spoof',
        prompt: {
          en: 'Two hours later, {{person}} calls: "Why did your WhatsApp message me asking for {{amount}} right now?" What do you do immediately?',
          hi: 'दो घंटे बाद {{person}} कॉल करते हैं: "आपका WhatsApp मुझसे अभी {{amount}} क्यों माँग रहा है?" आप तुरंत क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'இரண்டு மணி நேரம் கழித்து {{person}} அழைக்கிறார்: "உங்கள் WhatsApp இப்போது {{amount}} கேட்டு மெசேஜ் அனுப்பியது ஏன்?" உடனே என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_10_colleague',
            flagId: 'rf_10_colleague_req',
            label: { en: 'Sent From Your Linked Session', hi: 'लिंक्ड सत्र से भेजा संदेश', /* [TRANSLATOR_CHECK] */ ta: 'உங்கள் இணைக்கப்பட்ட அமர்விலிருந்து வந்த செய்தி' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Someone opened your active browser session on {{brand}} and messaged contacts using your real account.',
              hi: 'किसी ने {{brand}} पर खुले आपके सक्रिय सत्र से आपके असली खाते से यह संदेश भेजा है।', /* [TRANSLATOR_CHECK] */
              ta: '{{brand}}-இல் திறந்திருந்த உங்கள் அமர்வைப் பயன்படுத்தி யாரோ உங்கள் கணக்கிலிருந்து செய்தி அனுப்பியுள்ளனர்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c10_tellsend',
            label: { en: 'Tell {{person}} to send {{amount}} if it sounds urgent and sort it out tomorrow', hi: '{{person}} से कहें कि ज़रूरी लगे तो {{amount}} भेज दें, कल देख लेंगे', /* [TRANSLATOR_CHECK] */ ta: 'அவசரமாகத் தெரிந்தால் {{amount}} அனுப்பச் சொல்லி நாளை பார்க்கலாம் எனக் கூறவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's10_spoof',
              summary: {
                en: 'Uh oh — leaving an unverified session hijacked lets attackers collect money from multiple lab colleagues in your name.',
                hi: 'ओह! सत्र को खुला छोड़ने से ठग आपके नाम पर कई सहकर्मियों से पैसे माँग सकते हैं। यह पैटर्न अभ्यास के लिए फिर आएगा।', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ! கணக்கு அமர்வைத் துண்டிக்காமல் விட்டால் மோசடியாளர்கள் உங்கள் பெயரில் பலரிடம் பணம் கேட்க முடியும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c10_tellno',
            label: { en: 'Tell {{person}} not to pay, then shut down your laptop later', hi: '{{person}} को भुगतान करने से मना करें और बाद में लैपटॉप बंद करें', /* [TRANSLATOR_CHECK] */ ta: '{{person}}-ஐ பணம் அனுப்ப வேண்டாம் எனச் சொல்லிவிட்டு பிறகு மடிக்கணினியை அணைக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's10_spoof',
              summary: {
                en: 'Good warning to {{person}}! Remember you also must open Settings → Linked Devices on your phone and log out all unknown sessions, then warn lab contacts.',
                hi: 'अच्छी चेतावनी! इसके साथ ही अपने फोन के Linked Devices से सभी अनजान कंप्यूटर लॉग आउट करें और सहकर्मियों को भी सूचित करें।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல எச்சரிக்கை! ஆனால் உங்கள் தொலைபேசியில் Linked Devices சென்று அந்தக் கணினியை உடனே Log out செய்து, பிற சக ஊழியர்களுக்கும் தெரிவிக்க வேண்டும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c10_revoke_all',
            label: { en: 'Tell {{person}} NOT to pay, revoke all Linked Devices from your phone, warn colleagues & alert IT/1930 if anyone paid', hi: '{{person}} को पैसे न भेजने कहें, फोन से सभी Linked Devices लॉग आउट करें, सहकर्मियों को सचेत करें और भुगतान होने पर IT/1930 को बताएं', /* [TRANSLATOR_CHECK] */ ta: '{{person}}-ஐ பணம் அனுப்ப வேண்டாம் எனக் கூறி, தொலைபேசியில் அனைத்து Linked Devices-ஐயும் நீக்கி, சக ஊழியர்களையும் IT/1930-ஐயும் எச்சரிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's10_spoof',
              summary: {
                en: 'Strong recovery! Revoking Linked Devices cuts off the hijacked browser immediately and alerting peers prevents follow-on losses.',
                hi: 'बेहतरीन सुधार! Linked Devices हटाते ही ब्राउज़र का एक्सेस तुरंत बंद हो जाता है और साथियों को सचेत करने से नुकसान रुकता है।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த மீட்சி! Linked Devices-ஐ நீக்கியவுடன் கணினி இணைப்பு உடனே துண்டிக்கப்படும்; சக ஊழியர்களை எச்சரிப்பதால் மற்றவர்கள் காக்கப்படுவர்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_10_keep_signed',
        stepId: 's10_web',
        regionKey: 'rf_10_keep_signed',
        fallbackRegion: { top: 20, left: 6, width: 88, height: 34 },
        title: { en: 'Closing Browser Tab Does Not Log Out', hi: 'टैब बंद करने से लॉग आउट नहीं होता', /* [TRANSLATOR_CHECK] */ ta: 'தாவலை மூடுவது Log out ஆகாது' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Browser cookies keep WhatsApp Web signed in even after closing the tab or browser.',
          hi: 'टैब या विंडो बंद करने के बाद भी ब्राउज़र कुकीज़ आपका WhatsApp Web खाता चालू रखती हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'உலாவித் தாவலை மூடினாலும் குக்கீஸ் மூலம் WhatsApp Web கணக்கு தொடர்ந்து திறந்தே இருக்கும்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_10_colleague_req',
        stepId: 's10_spoof',
        regionKey: 'rf_10_colleague_req',
        fallbackRegion: { top: 34, left: 8, width: 84, height: 36 },
        title: { en: 'Urgent Request From Real Contact History', hi: 'असली चैट से अचानक पैसों की माँग', /* [TRANSLATOR_CHECK] */ ta: 'உண்மையான தொடர்பிலிருந்து திடீர் பணக் கோரிக்கை' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Session hijacking lets attackers text from your real account, making it harder for colleagues to spot.',
          hi: 'सत्र हाईजैक होने पर ठग आपके असली नंबर से संदेश भेजते हैं, जिससे सहकर्मियों को भरोसा हो जाता है।', /* [TRANSLATOR_CHECK] */
          ta: 'அமர்வு திருடப்படும்போது மோசடியாளர்கள் உங்கள் உண்மையான கணக்கிலிருந்தே சக ஊழியர்களுக்குச் செய்தி அனுப்புவார்கள்.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'WhatsApp Web stays active on {{brand}} after simply closing a tab.', hi: '{{brand}} पर टैब बंद करने के बाद भी WhatsApp Web चालू रहना।', /* [TRANSLATOR_CHECK] */ ta: '{{brand}}-இல் தாவலை மூடிய பிறகும் WhatsApp Web திறந்திருப்பது.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Using a shared PC for private chats without clicking Menu → Log out.', hi: 'साझा PC पर बिना लॉग आउट किए निजी चैट खोलना।', /* [TRANSLATOR_CHECK] */ ta: 'பகிரப்பட்ட கணினியில் Log out செய்யாமல் தனிப்பட்ட அரட்டைகளைத் திறப்பது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Always click Log out on WhatsApp Web, enable Two-Step PIN, and review Linked Devices; report hijacked financial requests via 1930 / cybercrime.gov.in.',
        hi: 'साझा PC पर हमेशा WhatsApp Web से Log out करें, Two-Step PIN चालू रखें और Linked Devices जाँचें; ठगी पर 1930 / cybercrime.gov.in पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'பகிரப்பட்ட கணினியில் எப்போதும் Log out செய்யவும்; Linked Devices-ஐச் சரிபார்க்கவும். பண மோசடி நடந்தால் 1930 / cybercrime.gov.in-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'I4C / NCTAU',
        label: { en: 'I4C NCTAU Advisory on WhatsApp Web Session Hijacking on Shared PCs', hi: 'साझा कंप्यूटर पर WhatsApp Web सत्र हाईजैक पर I4C NCTAU परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'பகிரப்பட்ட கணினிகளில் WhatsApp Web அமர்வு திருட்டு குறித்த I4C NCTAU எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  {
    id: 'scn_11_seo_custcare',
    level: 4,
    learningObjective: {
      en: 'Avoid Black Hat SEO customer-care numbers from search ads; check Suspect Search instead.',
      hi: 'सर्च विज्ञापन में दिखने वाले नकली कस्टमर केयर नंबर से बचना और Suspect Search/आधिकारिक साइट से पुष्टि करना।', /* [TRANSLATOR_CHECK] */
      ta: 'தேடல் விளம்பரங்களில் வரும் போலி வாடிக்கையாளர் சேவை எண்களைத் தவிர்த்து Suspect Search/அதிகாரப்பூர்வ தளத்தில் சரிபார்த்தல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '3.2',
    channel: 'browser',
    deviceVariants: {
      android: { contextLabel: 'Mobile Web Search Results', headerTitle: 'Web Search' },
      iphone: { contextLabel: 'Safari Search Results', headerTitle: 'Web Search' },
      tablet: { contextLabel: 'Tablet Search Results', headerTitle: 'Web Search' },
      laptop: { contextLabel: 'Desktop Search Results', headerTitle: 'Search Engine' }
    },
    base: {
      brand: 'StateBank',
      offer: { en: 'StateBank UPI Failed Refund Toll-Free Desk', hi: 'StateBank UPI रिफंड टोल-फ्री डेस्क', /* [TRANSLATOR_CHECK] */ ta: 'StateBank UPI பணம் திரும்பப் பெறல் உதவி மையம்' /* [TRANSLATOR_CHECK] */ },
      url: 'statebank-care-desk.blogspot.in',
      amount: '₹2,500',
      sender: '+91 98300 44112',
      person: { en: 'Support Executive #14', hi: 'सपोर्ट अधिकारी #14', /* [TRANSLATOR_CHECK] */ ta: 'சேவை அதிகாரி #14' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'AeroJet Airlines',
      offer: { en: 'AeroJet Ticket Cancellation Helpline', hi: 'AeroJet टिकट रद्दीकरण हेल्पलाइन', /* [TRANSLATOR_CHECK] */ ta: 'AeroJet டிக்கெட் ரத்து உதவி எண்' /* [TRANSLATOR_CHECK] */ },
      url: 'aerojet-refund-help.in.net',
      amount: '₹4,900',
      sender: '+91 91234 55098',
      person: { en: 'Refund Desk Agent', hi: 'रिफंड डेस्क एजेंट', /* [TRANSLATOR_CHECK] */ ta: 'பணம் திரும்பப் பெறல் முகவர்' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's11_search',
    steps: {
      s11_search: {
        uiType: 'search_results_spoof',
        prompt: {
          en: 'Your {{amount}} transaction stayed pending, so you searched for "{{brand}} helpline". Top result shows {{sender}}. What do you do?',
          hi: 'आपका {{amount}} लेनदेन अटका है और आपने "{{brand}} helpline" सर्च किया। सबसे ऊपर {{sender}} दिखता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'உங்கள் {{amount}} பரிவர்த்தனை நிலுவையில் உள்ளதால் "{{brand}} helpline" எனத் தேடினீர்கள். முதலில் {{sender}} வருகிறது. என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_11_domain',
            flagId: 'rf_11_ad_domain',
            label: { en: 'Sponsored / Spoofed Search Domain', hi: 'नकली/प्रायोजित सर्च डोमेन', /* [TRANSLATOR_CHECK] */ ta: 'போலி / விளம்பரத் தேடல் முகவரி' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Domain "{{url}}" is a blog/unofficial site pushed to top search results via Black Hat SEO — NOT official {{brand}}.',
              hi: '"{{url}}" एक अनौपचारिक साइट है जिसे Black Hat SEO से सर्च में ऊपर लाया गया है — यह आधिकारिक {{brand}} नहीं है।', /* [TRANSLATOR_CHECK] */
              ta: '"{{url}}" என்பது Black Hat SEO மூலம் மேலே கொண்டுவரப்பட்ட போலி தளம் — அதிகாரப்பூர்வ {{brand}} அல்ல.' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_11_mobile',
            flagId: 'rf_11_mobile_support',
            label: { en: 'Personal Mobile as "Helpline"', hi: 'हेल्पलाइन के रूप में मोबाइल नंबर', /* [TRANSLATOR_CHECK] */ ta: 'உதவி எண்ணாகத் தனிப்பட்ட மொபைல் எண்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Official banks and airlines use verified 1800 numbers listed inside their own app — never random personal numbers {{sender}}.',
              hi: 'असली बैंक और एयरलाइन केवल अपने ऐप में दिए गए 1800 नंबर उपयोग करते हैं, {{sender}} जैसे निजी मोबाइल नंबर नहीं।', /* [TRANSLATOR_CHECK] */
              ta: 'உண்மையான நிறுவனங்கள் தங்கள் செயலியில் உள்ள 1800 எண்களையே பயன்படுத்தும்; {{sender}} போன்ற தனிப்பட்ட எண்களை அல்ல.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c11_callnum',
            label: { en: 'Call {{sender}} quickly to resolve the {{amount}} issue', hi: '{{amount}} की समस्या सुलझाने के लिए जल्दी {{sender}} पर कॉल करें', /* [TRANSLATOR_CHECK] */ ta: '{{amount}} சிக்கலைத் தீர்க்க உடனே {{sender}}-க்கு அழைக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's11_call'
          },
          {
            id: 'c11_official',
            label: { en: 'Skip search ads, use the helpline inside your official {{brand}} app & check {{sender}} on cybercrime.gov.in/suspect-search', hi: 'सर्च परिणाम छोड़ें, आधिकारिक {{brand}} ऐप से नंबर लें और {{sender}} को cybercrime.gov.in/suspect-search पर जाँचें', /* [TRANSLATOR_CHECK] */ ta: 'தேடல் இணைப்பைத் தவிர்த்து {{brand}} அதிகாரப்பூர்வ செயலியில் எண் எடுத்து, {{sender}}-ஐ cybercrime.gov.in/suspect-search-ல் சரிபார்க்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's11_search',
              summary: {
                en: 'Excellent! Skipping SEO-poisoned results and using the verified app/website helpline stops fake support scams cold.',
                hi: 'बहुत बढ़िया! सर्च में ऊपर दिखने वाले नकली नंबर छोड़कर आधिकारिक ऐप से नंबर लेने पर आप ठगी से पूरी तरह बचे रहे।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறப்பு! தேடல் பொறிகளைத் தவிர்த்து அதிகாரப்பூர்வ செயலியின் உதவி எண்ணைப் பயன்படுத்தியது உங்களைப் பாதுகாத்தது.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c11_close',
            label: { en: 'Close the search page and wait for {{brand}} SMS update instead', hi: 'सर्च पेज बंद करें और {{brand}} के SMS अपडेट का इंतज़ार करें', /* [TRANSLATOR_CHECK] */ ta: 'தேடல் பக்கத்தை மூடிவிட்டு {{brand}} SMS அறிவிப்பிற்காகக் காத்திருக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's11_search',
              summary: {
                en: 'Smart pause — avoiding the fake helpline saved you. Checking the official app or reporting {{sender}} on Chakshu / Suspect Search earns full credit.',
                hi: 'अच्छी सावधानी — आपने नकली नंबर पर कॉल नहीं किया। आधिकारिक ऐप से जाँच और संदिग्ध नंबर रिपोर्ट करने से पूरे अंक मिलते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல விழிப்புணர்வு — போலி எண்ணை அழைக்காதது பாதுகாப்பானது. அதிகாரப்பூர்வ செயலியில் சரிபார்ப்பது முழு மதிப்பெண் தரும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s11_call: {
        uiType: 'support_screenshare_call',
        prompt: {
          en: '{{person}} on {{sender}} asks you to install a "QuickSupport" screen-share app and send ₹1 with your UPI PIN to verify your refund. What now?',
          hi: '{{sender}} पर {{person}} कहते हैं कि रिफंड के लिए "QuickSupport" स्क्रीन-शेयर ऐप इंस्टॉल करें और UPI PIN से ₹1 भेजें। अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{sender}}-இல் {{person}} "QuickSupport" திரைப் பகிர்வு செயலியை நிறுவி ₹1 UPI மூலம் அனுப்பச் சொல்கிறார். இப்போது என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_11_screenshare',
            flagId: 'rf_11_screenshare',
            label: { en: 'Remote Screen-Share + ₹1 Check', hi: 'स्क्रीन-शेयर ऐप और ₹1 की जाँच', /* [TRANSLATOR_CHECK] */ ta: 'திரைப் பகிர்வு செயலி + ₹1 சோதனை' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Real support agents never ask you to install remote-control apps or make test UPI payments.',
              hi: 'असली ग्राहक सेवा कभी स्क्रीन-शेयर ऐप इंस्टॉल करने या ₹1 का टेस्ट भुगतान करने को नहीं कहती।', /* [TRANSLATOR_CHECK] */
              ta: 'உண்மையான வாடிக்கையாளர் சேவை ஒருபோதும் திரைப் பகிர்வு செயலியையோ ₹1 சோதனையையோ கேட்காது.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c11_install',
            label: { en: 'Install the support app and try the ₹1 verification step', hi: 'सपोर्ट ऐप इंस्टॉल करें और ₹1 सत्यापन आज़माएँ', /* [TRANSLATOR_CHECK] */ ta: 'செயலியை நிறுவி ₹1 சோதனையைச் செய்யவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's11_call',
              summary: {
                en: 'Trap! Screen-share apps expose your OTPs and UPI PIN in real time so attackers can drain your bank balance.',
                hi: 'जाल! स्क्रीन-शेयर ऐप से ठग आपके फोन की स्क्रीन और OTP/पिन लाइव देख लेते हैं। यह पैटर्न बाद में फिर आएगा।', /* [TRANSLATOR_CHECK] */
                ta: 'பொறி! திரைப் பகிர்வு செயலி மூலம் உங்கள் OTP மற்றும் UPI PIN-ஐ அவர்கள் நேரடியாகப் பார்த்துப் பணத்தை எடுத்துவிடுவார்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c11_hangup',
            label: { en: 'Hang up immediately without installing anything', hi: 'कुछ भी इंस्टॉल किए बिना तुरंत कॉल काट दें', /* [TRANSLATOR_CHECK] */ ta: 'எதையும் நிறுவாமல் உடனே அழைப்பைத் துண்டிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's11_call',
              summary: {
                en: 'Close call! Refusing remote access protected your phone. Also report {{sender}} on cybercrime.gov.in / Chakshu so others avoid this SEO trap.',
                hi: 'बाल-बाल बचे! स्क्रीन-शेयर न करके आपने फोन बचा लिया। दूसरों को बचाने के लिए {{sender}} को cybercrime.gov.in पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
                ta: 'நெருங்கிய தப்பிப்பு! செயலியை நிறுவாததால் தப்பினீர்கள். மற்றவர்களைக் காக்க {{sender}}-ஐ cybercrime.gov.in-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c11_hangreport',
            label: { en: 'Hang up, verify only inside official {{brand}} app, and report {{sender}} at cybercrime.gov.in / 1930', hi: 'कॉल काटें, आधिकारिक {{brand}} ऐप से जाँच करें और {{sender}} की रिपोर्ट cybercrime.gov.in / 1930 पर करें', /* [TRANSLATOR_CHECK] */ ta: 'அழைப்பைத் துண்டித்து, {{brand}} அதிகாரப்பூர்வ செயலியில் சரிபார்த்து, {{sender}}-ஐ cybercrime.gov.in / 1930-ல் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's11_call',
              summary: {
                en: 'Great recovery! Once you heard "screen-share", you recognized the scam and reported the spoofed helpline.',
                hi: 'शानदार सुधार! स्क्रीन-शेयर सुनते ही आपने ठगी पहचान ली और नकली हेल्पलाइन की रिपोर्ट भी की।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த மீட்சி! திரைப் பகிர்வு என்றவுடன் மோசடியை உணர்ந்து போலி எண்ணைப் புகாரளித்தீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_11_ad_domain',
        stepId: 's11_search',
        regionKey: 'rf_11_ad_domain',
        fallbackRegion: { top: 18, left: 6, width: 88, height: 22 },
        title: { en: 'SEO-Spoofed Domain Instead of Official App', hi: 'आधिकारिक ऐप के बजाय नकली सर्च लिंक', /* [TRANSLATOR_CHECK] */ ta: 'அதிகாரப்பூர்வ தளத்திற்குப் பதிலாகப் போலி தேடல் இணைப்பு' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Fraudsters use Black Hat SEO and search ads to rank fake support pages ("{{url}}") above real portals.',
          hi: 'ठग Black Hat SEO और विज्ञापनों से अपनी नकली साइट ("{{url}}") को सर्च परिणामों में सबसे ऊपर दिखाते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'மோசடியாளர்கள் Black Hat SEO மூலம் போலித் தளங்களை ("{{url}}") தேடல் முடிவுகளில் முதலில் காட்டுகிறார்கள்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_11_mobile_support',
        stepId: 's11_search',
        regionKey: 'rf_11_mobile_support',
        fallbackRegion: { top: 44, left: 6, width: 88, height: 18 },
        title: { en: 'Personal 10-Digit Mobile Listed as Helpline', hi: 'हेल्पलाइन के रूप में निजी मोबाइल नंबर', /* [TRANSLATOR_CHECK] */ ta: 'உதவி எண்ணாக 10 இலக்கத் தனிப்பட்ட மொபைல் எண்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Trusted banks, couriers, and airlines publish customer care numbers inside their official app or card back.',
          hi: 'असली कंपनियाँ अपने आधिकारिक ऐप या कार्ड के पीछे ही कस्टमर केयर नंबर देती हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'உண்மையான நிறுவனங்களின் சேவை எண்கள் அதிகாரப்பூர்வ செயலி அல்லது வங்கி அட்டையின் பின்புறமே இருக்கும்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_11_screenshare',
        stepId: 's11_call',
        regionKey: 'rf_11_screenshare',
        fallbackRegion: { top: 44, left: 8, width: 84, height: 34 },
        title: { en: 'Screen-Share App + Verification Transfer', hi: 'स्क्रीन-शेयर ऐप और टेस्ट ट्रांसफर', /* [TRANSLATOR_CHECK] */ ta: 'திரைப் பகிர்வு செயலி + சோதனைப் பணப் பரிமாற்றம்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Any support caller asking for remote-control apps or a ₹1 UPI check is trying to hijack your account.',
          hi: 'स्क्रीन कंट्रोल ऐप या ₹1 के टेस्ट ट्रांसफर की माँग करने वाला हर कॉलर ठग है।', /* [TRANSLATOR_CHECK] */
          ta: 'திரைக் கட்டுப்பாட்டு செயலியோ ₹1 UPI சோதனையோ கேட்கும் அழைப்புகள் அனைத்தும் மோசடியே.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Search snippet points to unofficial URL "{{url}}".', hi: 'सर्च परिणाम में अनौपचारिक URL "{{url}}" दिखना।', /* [TRANSLATOR_CHECK] */ ta: 'தேடல் முடிவில் அதிகாரப்பூர்வமற்ற "{{url}}" முகவரி இருப்பது.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Customer-care listed as a private mobile ({{sender}}).', hi: 'कस्टमर केयर के नाम पर निजी नंबर ({{sender}}) दिया जाना।', /* [TRANSLATOR_CHECK] */ ta: 'தனிப்பட்ட மொபைல் எண் ({{sender}}) உதவி எண்ணாகக் காட்டப்படுவது.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Caller demanding remote screen-share app installation.', hi: 'कॉल पर स्क्रीन-शेयर ऐप डाउनलोड करने का दबाव।', /* [TRANSLATOR_CHECK] */ ta: 'அழைப்பில் திரைப் பகிர்வு செயலி நிறுவச் சொல்லி வற்புறுத்துவது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Always get helplines from the official app/card back, check suspect numbers at cybercrime.gov.in/suspect-search, and report fraud on 1930.',
        hi: 'हेल्पलाइन हमेशा आधिकारिक ऐप या कार्ड से लें; संदिग्ध नंबर cybercrime.gov.in/suspect-search पर जाँचें और 1930 पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'உதவி எண்களை அதிகாரப்பூர்வ செயலியிலிருந்து மட்டும் பெறுங்கள்; cybercrime.gov.in/suspect-search-ல் சரிபார்த்து 1930-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'I4C / NCTAU',
        label: { en: 'I4C Advisory on Black Hat SEO & Fake Customer Care Helplines', hi: 'Black Hat SEO व नकली कस्टमर केयर नंबर पर I4C परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'Black Hat SEO & போலி வாடிக்கையாளர் சேவை எண்கள் குறித்த I4C எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  {
    id: 'scn_12_fake_guesthouse',
    level: 4,
    learningObjective: {
      en: 'Verify .gov.in booking domains and know that "Not Found" on Suspect Search is not a green light.',
      hi: '.gov.in डोमेन जाँचना और यह समझना कि Suspect Search में "नहीं मिला" दिखने का मतलब सुरक्षित होना नहीं है।', /* [TRANSLATOR_CHECK] */
      ta: '.gov.in தளத்தைச் சரிபார்த்தல் மற்றும் Suspect Search-இல் "கண்டறியப்படவில்லை" என்பது பாதுகாப்பானது என்று அர்த்தமல்ல என உணர்தல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '3.3',
    channel: 'browser',
    deviceVariants: {
      android: { contextLabel: 'Mobile Booking Browser', headerTitle: 'Booking Portal' },
      iphone: { contextLabel: 'Safari Booking Portal', headerTitle: 'Booking Portal' },
      tablet: { contextLabel: 'Tablet Travel Portal', headerTitle: 'Booking Portal' },
      laptop: { contextLabel: 'Desktop Booking Portal', headerTitle: 'Official Portal?' }
    },
    base: {
      brand: 'GovtStay Portal',
      offer: { en: 'National Park & Lab Guest House Room', hi: 'सरकारी गेस्ट हाउस कक्ष बुकिंग', /* [TRANSLATOR_CHECK] */ ta: 'அரசு விருந்தினர் மாளிகை அறை முன்பதிவு' /* [TRANSLATOR_CHECK] */ },
      url: 'govtstay-reserve.org.in',
      amount: '₹3,200',
      sender: 'ramesh.bookings44@okaxis',
      person: { en: 'Guest House Caretaker', hi: 'गेस्ट हाउस केयरटेकर', /* [TRANSLATOR_CHECK] */ ta: 'விருந்தினர் மாளிகை பொறுப்பாளர்' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'YatraHeli Trust',
      offer: { en: 'Hill Shrine Helicopter Priority Seat', hi: 'हेलीकॉप्टर प्राथमिकता टिकट', /* [TRANSLATOR_CHECK] */ ta: 'மலைக்கோவில் ஹெலிகாப்டர் முன்னுரிமை இருக்கை' /* [TRANSLATOR_CHECK] */ },
      url: 'yatraheli-official-pass.com',
      amount: '₹5,800',
      sender: 'vikram.helidesk@ybl',
      person: { en: 'Trust Desk Coordinator', hi: 'ट्रस्ट डेस्क समन्वयक', /* [TRANSLATOR_CHECK] */ ta: 'அறக்கட்டளை முன்பதிவு அதிகாரி' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's12_portal',
    steps: {
      s12_portal: {
        uiType: 'booking_portal_fake',
        prompt: {
          en: 'You are booking a {{offer}} for field duty. The site looks clean, and a quick Suspect Search check shows "No complaint found yet" for {{sender}}. Proceed?',
          hi: 'आप फील्ड ड्यूटी के लिए {{offer}} बुक कर रहे हैं। साइट साफ दिखती है और Suspect Search में {{sender}} पर "कोई शिकायत नहीं" दिखा। आगे बढ़ें?', /* [TRANSLATOR_CHECK] */
          ta: 'களப் பணிக்காக {{offer}} முன்பதிவு செய்கிறீர்கள். Suspect Search-இல் {{sender}}-க்கு இன்னும் புகார் பதிவாகவில்லை. தொடரலாமா?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_12_url',
            flagId: 'rf_12_non_gov_url',
            label: { en: 'Website Address Bar', hi: 'वेबसाइट पता (URL)', /* [TRANSLATOR_CHECK] */ ta: 'இணையதள முகவரி' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: '"{{url}}" ends in .org.in / .com — genuine Indian govt portals use verified .gov.in / .nic.in domains.',
              hi: '"{{url}}" .org.in/.com पर खत्म होता है — असली सरकारी पोर्टल केवल .gov.in / .nic.in डोमेन पर होते हैं।', /* [TRANSLATOR_CHECK] */
              ta: '"{{url}}" என்பது .gov.in அல்லது .nic.in அல்லாத போலித் தளம்.' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_12_suspect',
            flagId: 'rf_12_suspect_clean',
            label: { en: 'Suspect Search Disclaimer', hi: 'Suspect Search की सीमा', /* [TRANSLATOR_CHECK] */ ta: 'Suspect Search எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: '"Not found" only means nobody reported this fresh ID yet — I4C explicitly warns it is NOT a clean chit.',
              hi: '"कोई रिकॉर्ड नहीं" का मतलब केवल यह है कि इस नए नंबर/UPI की अभी तक रिपोर्ट नहीं हुई — यह सुरक्षा की गारंटी नहीं है।', /* [TRANSLATOR_CHECK] */
              ta: 'புதிய மோசடி எண்/UPI இன்னும் புகாரில் பதிவாகாமல் இருக்கலாம்; "கண்டறியப்படவில்லை" என்பது பாதுகாப்பானது என்பதற்குச் சான்றல்ல.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c12_proceed',
            label: { en: 'Since Suspect Search was clear, tap "Book & Pay {{amount}} Advance"', hi: 'चूँकि Suspect Search साफ था, "{{amount}} एडवांस भुगतान" पर टैप करें', /* [TRANSLATOR_CHECK] */ ta: 'Suspect Search-இல் புகார் இல்லாததால் "{{amount}} முன்பணம் செலுத்து" என்பதைத் தட்டவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's12_upi'
          },
          {
            id: 'c12_govcheck',
            label: { en: 'Stop! Check the official .gov.in / institute directory and book only through the verified portal', hi: 'रुकें! आधिकारिक .gov.in / संस्थान सूची से सही पोर्टल खोजकर ही बुकिंग करें', /* [TRANSLATOR_CHECK] */ ta: 'நிறுத்துங்கள்! அதிகாரப்பூர்வ .gov.in / நிறுவனப் பட்டியல் வழியாக மட்டுமே முன்பதிவு செய்யவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's12_portal',
              summary: {
                en: 'Sharp eye! Checking for .gov.in / .nic.in and remembering that "not listed yet" never equals safe protected your travel funds.',
                hi: 'तेज़ नज़र! .gov.in डोमेन की जाँच करने और Suspect Search की सीमा समझने से आपका पैसा सुरक्षित रहा।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த பார்வை! .gov.in தளத்தைச் சரிபார்த்ததும், Suspect Search வரம்பைப் புரிந்துகொண்டதும் உங்கள் பணத்தைப் பாதுகாத்தது.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c12_leave',
            label: { en: 'Close the page and ask your admin desk to book instead', hi: 'पेज बंद करें और एडमिन डेस्क से बुकिंग कराने को कहें', /* [TRANSLATOR_CHECK] */ ta: 'பக்கத்தை மூடிவிட்டு அலுவலக நிர்வாகப் பிரிவிடம் முன்பதிவு செய்யக் கேட்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's12_portal',
              summary: {
                en: 'Safe step! Stepping away prevented fraud. Reporting the lookalike URL "{{url}}" on cybercrime.gov.in protects colleagues booking the same trip.',
                hi: 'सुरक्षित कदम! आपने बुकिंग रोक दी। "{{url}}" की रिपोर्ट cybercrime.gov.in पर करने से अन्य साथी भी बचेंगे।', /* [TRANSLATOR_CHECK] */
                ta: 'பாதுகாப்பான முடிவு! மோசடித் தளத்தைத் தவிர்த்துவிட்டீர்கள்; cybercrime.gov.in-ல் புகாரளித்தால் சக ஊழியர்களும் தப்புவர்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s12_upi: {
        uiType: 'upi_collect_booking',
        prompt: {
          en: 'Checkout opens a UPI payment of {{amount}} going to personal handle "{{sender}}". What do you do?',
          hi: 'चेकआउट पर {{amount}} का भुगतान किसी निजी UPI आईडी "{{sender}}" पर जा रहा है। अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'பணம் செலுத்தும் திரையில் "{{sender}}" என்ற தனிப்பட்ட UPI முகவரிக்கு {{amount}} செல்கிறது. இப்போது என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_12_personalupi',
            flagId: 'rf_12_personal_upi',
            label: { en: 'Personal UPI Receiver', hi: 'निजी व्यक्ति का UPI', /* [TRANSLATOR_CHECK] */ ta: 'தனிநபர் UPI முகவரி' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Official government trusts and portals never collect booking fees into an individual’s personal @okaxis/@ybl UPI handle.',
              hi: 'कोई भी असली सरकारी पोर्टल या ट्रस्ट किसी व्यक्ति के निजी @okaxis/@ybl UPI पर बुकिंग शुल्क नहीं लेता।', /* [TRANSLATOR_CHECK] */
              ta: 'அரசு நிறுவனங்களும் அறக்கட்டளைகளும் ஒருபோதும் தனிநபரின் @okaxis/@ybl UPI கணக்கிற்குப் பணம் கேட்காது.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c12_payupi',
            label: { en: 'Enter UPI PIN and send {{amount}} so the room isn’t sold out', hi: 'कमरा निकल न जाए इसलिए UPI PIN डालकर {{amount}} भेज दें', /* [TRANSLATOR_CHECK] */ ta: 'அறை கைநழுவி விடக்கூடாது என UPI PIN உள்ளிட்டு {{amount}} அனுப்பவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's12_upi',
              summary: {
                en: 'Uh oh — fresh mule UPI handles pop up daily before anyone reports them. Fake booking portals siphon money with zero confirmed reservation.',
                hi: 'ओह! नए म्यूल UPI आईडी रोज़ बनते हैं, इसलिए वे रिपोर्ट होने से पहले साफ दिखते हैं। यह पैटर्न बाद में फिर आएगा।', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ! புதிய மோசடி UPI முகவரிகள் புகார் வருவதற்கு முன்பே உருவாக்கப்படுகின்றன. இந்த முறை மீண்டும் பயிற்சிக்கு வரும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c12_cancel',
            label: { en: 'Cancel the UPI payment and close the site', hi: 'UPI भुगतान रद्द करें और साइट बंद करें', /* [TRANSLATOR_CHECK] */ ta: 'UPI கட்டணத்தை ரத்து செய்து தளத்தை மூடவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's12_upi',
              summary: {
                en: 'Good catch! Stopping when you saw a personal UPI ID saved {{amount}}. Report {{sender}} and {{url}} to cybercrime.gov.in so Suspect Search flags them!',
                hi: 'अच्छी पकड़! निजी UPI देखते ही रुक जाने से {{amount}} बच गए। कृपया {{sender}} और {{url}} को cybercrime.gov.in पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல பிடி! தனிநபர் UPI-ஐப் பார்த்தவுடன் நிறுத்தியதால் {{amount}} தப்பியது. cybercrime.gov.in-ல் புகாரளிக்கவும்!' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c12_cancel_report',
            label: { en: 'Cancel payment, verify via official .gov.in site, and report {{url}} + {{sender}} at cybercrime.gov.in', hi: 'भुगतान रद्द करें, असली .gov.in साइट से जाँचें और {{url}} + {{sender}} को cybercrime.gov.in पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'கட்டணத்தை ரத்து செய்து, .gov.in-ல் சரிபார்த்து, {{url}} + {{sender}}-ஐ cybercrime.gov.in-ல் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's12_upi',
              summary: {
                en: 'Well spotted and reported! Reporting newly active mule UPI IDs helps I4C block them inside Suspect Search for everyone.',
                hi: 'बढ़िया सतर्कता और रिपोर्टिंग! नए म्यूल UPI की रिपोर्ट करने से I4C इन्हें Suspect Search में तुरंत चिह्नित कर पाता है।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த செயல்! புதிய மோசடி UPI-ஐப் புகாரளிப்பதால் Suspect Search தரவுத்தளத்தில் மற்றவர்களுக்கும் எச்சரிக்கை கிடைக்கும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_12_non_gov_url',
        stepId: 's12_portal',
        regionKey: 'rf_12_non_gov_url',
        fallbackRegion: { top: 8, left: 6, width: 88, height: 14 },
        title: { en: 'Lookalike Non-.gov.in Booking Domain', hi: 'बिना .gov.in वाला नकली बुकिंग डोमेन', /* [TRANSLATOR_CHECK] */ ta: '.gov.in இல்லாத போலி முன்பதிவு தளம்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Fake tourism, helicopter, and guest-house sites imitate official portals on .com or .org.in domains.',
          hi: 'नकली पर्यटन व गेस्ट हाउस वेबसाइटें .com या .org.in डोमेन पर सरकारी पोर्टल की नकल करती हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'போலிப் பயண மற்றும் விருந்தினர் மாளிகைத் தளங்கள் .com / .org.in முகவரிகளில் அரசுத் தளத்தைப் போல ஏமாற்றுகின்றன.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_12_suspect_clean',
        stepId: 's12_portal',
        regionKey: 'rf_12_suspect_clean',
        fallbackRegion: { top: 56, left: 6, width: 88, height: 20 },
        title: { en: '"Not Found" on Suspect Search ≠ Safe', hi: 'Suspect Search में नाम न होना ≠ सुरक्षित', /* [TRANSLATOR_CHECK] */ ta: 'Suspect Search-இல் இல்லை என்றால் பாதுகாப்பல்ல' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Suspect Search reflects reported identifiers only; fresh scam domains or mule UPIs will initially show no match.',
          hi: 'Suspect Search में केवल पहले से दर्ज शिकायतें होती हैं; नए स्कैम नंबर/UPI शुरू में साफ दिख सकते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'Suspect Search-இல் ஏற்கனவே புகாரளிக்கப்பட்டவை மட்டுமே இருக்கும்; புதிய மோசடி முகவரிகள் உடனே தெரியாது.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_12_personal_upi',
        stepId: 's12_upi',
        regionKey: 'rf_12_personal_upi',
        fallbackRegion: { top: 24, left: 8, width: 84, height: 34 },
        title: { en: 'Advance Sent to Personal UPI ID ({{sender}})', hi: 'निजी UPI आईडी ({{sender}}) पर एडवांस माँग', /* [TRANSLATOR_CHECK] */ ta: 'தனிநபர் UPI-க்கு ({{sender}}) முன்பணம்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Government bodies and verified merchants use official payment gateways, never random personal UPI handles.',
          hi: 'सरकारी संस्थान कभी किसी व्यक्ति के निजी UPI पर अग्रिम राशि नहीं लेते।', /* [TRANSLATOR_CHECK] */
          ta: 'அரசுத் துறைகள் ஒருபோதும் தனிநபர் UPI கணக்கில் முன்பணம் வசூலிப்பதில்லை.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Fake booking site "{{url}}" lacking .gov.in / .nic.in.', hi: '.gov.in / .nic.in के बिना नकली पोर्टल "{{url}}"।', /* [TRANSLATOR_CHECK] */ ta: '.gov.in இல்லாத போலி முன்பதிவுத் தளம் "{{url}}".' /* [TRANSLATOR_CHECK] */ },
        { en: 'Treating a blank Suspect Search result as proof of safety.', hi: 'Suspect Search में रिकॉर्ड न मिलने को सुरक्षा मान लेना।', /* [TRANSLATOR_CHECK] */ ta: 'Suspect Search-இல் விவரம் இல்லாததைப் பாதுகாப்பாகக் கருதுவது.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Payment routed to personal handle "{{sender}}".', hi: 'निजी UPI "{{sender}}" पर भुगतान माँगा जाना।', /* [TRANSLATOR_CHECK] */ ta: 'தனிப்பட்ட UPI "{{sender}}"-க்கு பணம் செலுத்தக் கேட்பது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Book via verified .gov.in portals only; use cybercrime.gov.in/suspect-search as an extra check (not proof) and report fraud sites on cybercrime.gov.in or 1930.',
        hi: 'केवल सत्यापित .gov.in पोर्टल से बुकिंग करें; suspect-search को जाँच मानें (गारंटी नहीं) और नकली साइटें cybercrime.gov.in या 1930 पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'சரிபார்க்கப்பட்ட .gov.in தளத்தில் மட்டும் முன்பதிவு செய்யுங்கள்; போலித் தளங்களை cybercrime.gov.in அல்லது 1930-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'I4C / PIB',
        label: { en: 'I4C Advisory on Fake Online Booking Portals & Suspect Search Limits', hi: 'नकली बुकिंग पोर्टल और Suspect Search पर I4C / PIB परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'போலி முன்பதிவுத் தளங்கள் & Suspect Search குறித்த I4C / PIB எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  // ---------------- LEVEL 5: MODERN FINANCIAL & ACCOUNT FRAUDS (TIMED) ----------------
  {
    id: 'scn_13_stock_mentor_app',
    level: 5,
    learningObjective: {
      en: 'Spot Pig-Butchering stock mentor groups pushing sideloaded apps and withdrawal "tax" fees.',
      hi: 'नकली स्टॉक गुरु समूहों द्वारा साइडलोडेड ऐप और निकासी पर "टैक्स/अनलॉक शुल्क" माँगने की ठगी पहचानना।', /* [TRANSLATOR_CHECK] */
      ta: 'போலி பங்குச் சந்தை ஆலோசகர் குழுக்கள் தரும் செயலிகள் மற்றும் பணம் எடுக்க "வரி/கட்டணம்" கேட்கும் மோசடியை அடையாளம் காணுதல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '4.1',
    channel: 'whatsapp',
    timedSeconds: 50,
    deviceVariants: {
      android: { contextLabel: 'WhatsApp Group + Trading APK', headerTitle: 'VIP Stock Club' },
      iphone: { contextLabel: 'WhatsApp Group + Profile App', headerTitle: 'VIP Stock Club' },
      tablet: { contextLabel: 'Tablet Messaging + App', headerTitle: 'VIP Stock Club' },
      laptop: { contextLabel: 'Web Chat + Trading Portal', headerTitle: 'VIP Stock Club' }
    },
    base: {
      brand: 'TradeProMax',
      offer: { en: '35% Weekly Institutional IPO Gains', hi: 'साप्ताहिक 35% सुनिश्चित IPO मुनाफ़ा', /* [TRANSLATOR_CHECK] */ ta: 'வாரந்தோறும் 35% உறுதியான IPO லாபம்' /* [TRANSLATOR_CHECK] */ },
      url: 'trade-promax-vip.apk',
      amount: '₹45,000',
      sender: '+91 99102 88310 (Mentor Desk)',
      person: { en: 'Prof. Mehta — Market Advisor', hi: 'प्रो. मेहता — मार्केट गुरु', /* [TRANSLATOR_CHECK] */ ta: 'பேரா. மேத்தா — சந்தை ஆலோசகர்' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'BharatAlpha Institutional',
      offer: { en: 'Guaranteed 28% Block-Trade Returns', hi: 'गारंटीड 28% ब्लॉक-ट्रेड मुनाफ़ा', /* [TRANSLATOR_CHECK] */ ta: 'உறுதியான 28% பிளாக்-டிரேட் வருமானம்' /* [TRANSLATOR_CHECK] */ },
      url: 'bharatalpha-institutional.app',
      amount: '₹60,000',
      sender: '+91 97401 33920 (Desk Admin)',
      person: { en: 'Ananya — Senior Analyst', hi: 'अनन्या — सीनियर एनालिस्ट', /* [TRANSLATOR_CHECK] */ ta: 'அனன்யா — மூத்த ஆய்வாளர்' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's13_group',
    steps: {
      s13_group: {
        uiType: 'telegram_stock_group',
        prompt: {
          en: 'Added to a VIP stock group, {{person}} promises {{offer}} via private app "{{url}}" (not on Play Store/App Store). What do you do?',
          hi: 'एक VIP स्टॉक ग्रुप में {{person}} निजी ऐप "{{url}}" (Play Store के बाहर) से {{offer}} का दावा करते हैं। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'VIP பங்குச் சந்தைக் குழுவில் {{person}} "{{url}}" என்ற தனிப்பட்ட செயலி மூலம் {{offer}} தருவதாகக் கூறுகிறார். என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_13_guaranteed',
            flagId: 'rf_13_guaranteed',
            label: { en: 'Unrealistic "Guaranteed" Returns', hi: 'अवास्तविक "गारंटीड" मुनाफ़ा', /* [TRANSLATOR_CHECK] */ ta: 'நம்ப முடியாத "உறுதியான" லாபம்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'No legitimate SEBI-registered broker can promise {{offer}} in stock markets.',
              hi: 'कोई भी SEBI-पंजीकृत ब्रोकर शेयर बाजार में {{offer}} की गारंटी नहीं दे सकता।', /* [TRANSLATOR_CHECK] */
              ta: 'SEBI அங்கீகரிக்கப்பட்ட எந்தத் தரகரும் {{offer}} என உறுதியான லாபம் தர முடியாது.' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_13_sideload',
            flagId: 'rf_13_sideload_broker',
            label: { en: 'External App Link ({{url}})', hi: 'बाहरी ऐप लिंक ({{url}})', /* [TRANSLATOR_CHECK] */ ta: 'வெளிப்புற செயலி இணைப்பு ({{url}})' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Distributing trading apps outside Play Store / App Store lets scammers fake profit numbers inside their own screen.',
              hi: 'Play Store/App Store के बाहर ऐप देना ठगों को स्क्रीन पर नकली मुनाफ़ा दिखाने की आज़ादी देता है।', /* [TRANSLATOR_CHECK] */
              ta: 'Play Store / App Store-க்கு வெளியே தரப்படும் செயலிகளில் மோசடியாளர்கள் போலி லாப எண்களைக் காட்டுவார்கள்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c13_try',
            label: { en: 'Open the trial app to inspect your balance after depositing ₹2,000', hi: '₹2,000 लगाकर ट्रायल ऐप में मुनाफ़ा देखें', /* [TRANSLATOR_CHECK] */ ta: '₹2,000 போட்டு செயலியில் லாபம் வருகிறதா எனப் பார்க்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's13_app'
          },
          {
            id: 'c13_sebi',
            label: { en: 'Exit the group, check broker registration on SEBI/NSE, and report the group on cybercrime.gov.in', hi: 'ग्रुप छोड़ें, SEBI/NSE वेबसाइट पर पंजीकरण जाँचें और cybercrime.gov.in पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'குழுவிலிருந்து வெளியேறி, SEBI/NSE-ல் சரிபார்த்து, cybercrime.gov.in-ல் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's13_group',
              summary: {
                en: 'Smart defence! Real investments never run through random WhatsApp/Telegram links or sideloaded apps.',
                hi: 'सही बचाव! असली निवेश कभी अनजान WhatsApp ग्रुप या बाहरी ऐप लिंक से नहीं होता।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த தற்காப்பு! உண்மையான முதலீடுகள் ஒருபோதும் WhatsApp குழுக்கள் அல்லது வெளிப்புற செயலிகள் மூலம் நடக்காது.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c13_exit',
            label: { en: 'Leave and block the group silently', hi: 'चुपचाप ग्रुप छोड़ें और ब्लॉक करें', /* [TRANSLATOR_CHECK] */ ta: 'குழுவை விட்டு வெளியேறித் தடுக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's13_group',
              summary: {
                en: 'Safe choice — blocking stopped the lure. Reporting fake investment groups at cybercrime.gov.in helps I4C block the app domain too.',
                hi: 'सुरक्षित कदम! ब्लॉक करने से आप बच गए। cybercrime.gov.in पर रिपोर्ट करने से अन्य लोग भी बचते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'பாதுகாப்பான முடிவு! தடுத்ததால் தப்பினீர்கள். cybercrime.gov.in-ல் புகாரளித்தால் மற்றவர்களும் தப்புவர்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s13_app: {
        uiType: 'fake_trading_app',
        prompt: {
          en: 'The {{brand}} dashboard shows ₹1,20,000 in "profits", but demands {{amount}} as "15% Withdrawal Tax Fee" first. What now?',
          hi: '{{brand}} ऐप पर ₹1,20,000 "मुनाफ़ा" दिख रहा है, पर निकालने से पहले {{amount}} "15% टैक्स शुल्क" माँगा जा रहा है। अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{brand}} செயலியில் ₹1,20,000 "லாபம்" காட்டுகிறது; ஆனால் பணம் எடுக்க {{amount}} "15% வரி கட்டணம்" கேட்கிறது. என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_13_tax',
            flagId: 'rf_13_unlock_tax',
            label: { en: 'Pay-to-Withdraw Fee Trap', hi: 'निकासी से पहले फीस की माँग', /* [TRANSLATOR_CHECK] */ ta: 'பணம் எடுக்க முன்கூட்டியே கட்டணம்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Real brokers deduct taxes or fees from proceeds — never ask you to transfer extra money to unlock withdrawals.',
              hi: 'असली ब्रोकर कभी निकासी खोलने के लिए अलग से पैसा जमा करने को नहीं कहते।', /* [TRANSLATOR_CHECK] */
              ta: 'உண்மையான தரகர்கள் பணத்தை விடுவிக்கக் கூடுதல் கட்டணம் செலுத்தச் சொல்ல மாட்டார்கள்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c13_paytax',
            label: { en: 'Transfer {{amount}} quickly so your ₹1,20,000 profit is released', hi: '₹1,20,000 निकालने के लिए तुरंत {{amount}} ट्रांसफर करें', /* [TRANSLATOR_CHECK] */ ta: '₹1,20,000 பெற உடனே {{amount}} அனுப்பவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's13_app',
              summary: {
                en: 'Uh oh — the "profits" on {{brand}} were just fake numbers on a screen. Scammers keep inventing new fees to trap more money.',
                hi: 'ओह! {{brand}} पर दिखने वाला मुनाफ़ा सिर्फ़ स्क्रीन का नकली नंबर था। ठग नए-नए शुल्क के नाम पर और पैसे माँगते रहते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ! {{brand}}-ல் தெரிந்த லாபம் திரையில் காட்டப்பட்ட போலி எண்களே. மோசடியாளர்கள் மேலும் கட்டணம் கேட்டுக் கொண்டே இருப்பார்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c13_stop',
            label: { en: 'Refuse to pay more and uninstall {{brand}}', hi: 'और पैसे न दें और {{brand}} अनइंस्टॉल करें', /* [TRANSLATOR_CHECK] */ ta: 'மேலும் பணம் செலுத்தாமல் {{brand}} செயலியை நீக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's13_app',
              summary: {
                en: 'Smart stop! Not throwing good money after bad saved {{amount}}. Call 1930 immediately so any initial deposit can be flagged on the bank trail.',
                hi: 'बढ़िया रोक! आगे भुगतान न करके आपने {{amount}} बचा लिए। शुरुआती रकम वापस पाने की कोशिश के लिए तुरंत 1930 पर कॉल करें।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல நிறுத்தம்! {{amount}} தப்பியது. ஏற்கனவே அனுப்பிய பணத்தைத் தடுக்க உடனே 1930-க்கு அழைக்கவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c13_report1930',
            label: { en: 'Pay nothing more, uninstall {{brand}}, and call 1930 / file at cybercrime.gov.in immediately', hi: 'और भुगतान न करें, ऐप हटाएँ और तुरंत 1930 / cybercrime.gov.in पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'பணம் செலுத்தாமல் செயலியை நீக்கி, உடனே 1930 / cybercrime.gov.in-ல் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's13_app',
              summary: {
                en: 'Fast action! Cutting losses early and reporting on 1930 gives cyber teams the best chance to freeze the mule bank account.',
                hi: 'तेज़ कदम! आगे भुगतान रोककर तुरंत 1930 पर रिपोर्ट करने से म्यूल खाता फ्रीज़ होने की संभावना सबसे अधिक होती है।', /* [TRANSLATOR_CHECK] */
                ta: 'விரைவான நடவடிக்கை! 1930-ல் உடனே புகாரளிப்பது மோசடி வங்கிக் கணக்கை முடக்க உதவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_13_guaranteed',
        stepId: 's13_group',
        regionKey: 'rf_13_guaranteed',
        fallbackRegion: { top: 24, left: 6, width: 88, height: 24 },
        title: { en: 'Promised {{offer}} in Private Chat', hi: 'निजी ग्रुप में {{offer}} का वादा', /* [TRANSLATOR_CHECK] */ ta: 'தனிப்பட்ட குழுவில் {{offer}} உறுதிமொழி' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Guaranteed high weekly stock/crypto profits are the #1 signature of Pig-Butchering scams.',
          hi: 'शेयर या क्रिप्टो में सुनिश्चित उच्च रिटर्न का दावा Pig-Butchering ठगी की मुख्य पहचान है।', /* [TRANSLATOR_CHECK] */
          ta: 'உறுதியான வாராந்திர லாபம் என்ற வாக்குறுதி Pig-Butchering மோசடியின் முதல் அடையாளம்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_13_sideload_broker',
        stepId: 's13_group',
        regionKey: 'rf_13_sideload_broker',
        fallbackRegion: { top: 54, left: 6, width: 88, height: 22 },
        title: { en: 'Sideloaded App Outside Official Stores', hi: 'आधिकारिक ऐप स्टोर से बाहर का ऐप', /* [TRANSLATOR_CHECK] */ ta: 'அதிகாரப்பூர்வ App Store-க்கு வெளியிலான செயலி' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Fake trading apps distributed via links or enterprise profiles display fabricated profits under attacker control.',
          hi: 'लिंक से डाउनलोड किए गए नकली ट्रेडिंग ऐप स्क्रीन पर केवल झूठा मुनाफ़ा दिखाते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'இணைப்பு மூலம் நிறுவப்படும் போலி வர்த்தக செயலிகள் திரையில் போலி லாபத்தையே காட்டும்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_13_unlock_tax',
        stepId: 's13_app',
        regionKey: 'rf_13_unlock_tax',
        fallbackRegion: { top: 46, left: 8, width: 84, height: 30 },
        title: { en: 'Upfront "Tax / Unlock Fee" to Withdraw', hi: 'निकासी से पहले "टैक्स/अनलॉक शुल्क"', /* [TRANSLATOR_CHECK] */ ta: 'பணம் எடுக்க முன்கூட்டியே "வரி / திறப்புக் கட்டணம்"' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Genuine SEBI-regulated exchanges never require a separate transfer to release your own funds.',
          hi: 'असली SEBI-विनियमित ब्रोकर कभी आपका पैसा निकालने के लिए अलग फीस जमा नहीं करवाते।', /* [TRANSLATOR_CHECK] */
          ta: 'உண்மையான SEBI-அங்கீகார தரகர்கள் பணத்தை எடுக்கத் தனியாகக் கட்டணம் கேட்க மாட்டார்கள்.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Unsolicited group promising {{offer}}.', hi: 'अनजान ग्रुप में {{offer}} का लालच।', /* [TRANSLATOR_CHECK] */ ta: 'தெரியாத குழுவில் {{offer}} தருவதாகக் கூறுவது.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Trading app "{{url}}" sideloaded outside Play Store / App Store.', hi: 'Play Store / App Store से बाहर "{{url}}" ऐप डाउनलोड करवाना।', /* [TRANSLATOR_CHECK] */ ta: 'Play Store / App Store-க்கு வெளியே "{{url}}" செயலி தருவது.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Demanding {{amount}} "tax fee" before letting you withdraw.', hi: 'निकासी के लिए पहले {{amount}} शुल्क माँगना।', /* [TRANSLATOR_CHECK] */ ta: 'பணம் எடுக்க {{amount}} வரி/கட்டணம் கேட்பது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Use only SEBI-verified brokers from official stores; check suspects on cybercrime.gov.in/suspect-search and call 1930 on any deposit loss.',
        hi: 'केवल आधिकारिक ऐप स्टोर से SEBI-सत्यापित ब्रोकर चुनें; किसी भी नुकसान पर तुरंत 1930 और cybercrime.gov.in पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'SEBI-அங்கீகரித்த செயலிகளை மட்டுமே பயன்படுத்துங்கள்; பண இழப்பு ஏற்பட்டால் உடனே 1930 / cybercrime.gov.in-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'I4C / SEBI',
        label: { en: 'I4C NCTAU & SEBI Warning on Fake Stock-Trading Apps (Pig Butchering)', hi: 'नकली स्टॉक-ट्रेडिंग ऐप्स पर I4C NCTAU व SEBI चेतावनी', /* [TRANSLATOR_CHECK] */ ta: 'போலி பங்குச் சந்தை செயலிகள் குறித்த I4C & SEBI எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  {
    id: 'scn_14_zip_boss_scam',
    level: 5,
    learningObjective: {
      en: 'Inspect spoofed email domains and block malicious .zip / .apk attachments disguised as accounts files.',
      hi: 'नकली ईमेल डोमेन और अकाउंट फ़ाइल के भेष में आए खतरनाक .zip / .apk अटैचमेंट को पहचानकर रोकना।', /* [TRANSLATOR_CHECK] */
      ta: 'போலி மின்னஞ்சல் முகவரி மற்றும் கணக்குக் கோப்பு போல வரும் ஆபத்தான .zip / .apk இணைப்புகளைத் தடுத்தல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '4.2',
    channel: 'email',
    timedSeconds: 45,
    deviceVariants: {
      android: { contextLabel: 'Work Email App', headerTitle: 'Lab Mail' },
      iphone: { contextLabel: 'Work Mail App', headerTitle: 'Lab Mail' },
      tablet: { contextLabel: 'Tablet Webmail', headerTitle: 'Lab Mail' },
      laptop: { contextLabel: 'Desktop Email Client', headerTitle: 'Institute Webmail' }
    },
    base: {
      brand: 'Finance Accounts Desk',
      offer: { en: 'Statement_of_Account.zip', hi: 'Statement_of_Account.zip', /* [TRANSLATOR_CHECK] */ ta: 'Statement_of_Account.zip' /* [TRANSLATOR_CHECK] */ },
      url: 'accounts-audit@lab-notices-in.com',
      amount: '₹1,45,000',
      sender: 'accounts-audit@lab-notices-in.com',
      person: { en: 'Finance Officer (Urgent Audit)', hi: 'वित्त अधिकारी (तत्काल ऑडिट)', /* [TRANSLATOR_CHECK] */ ta: 'நிதி அதிகாரி (அவசரத் தணிக்கை)' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'RBI Compliance Alert',
      offer: { en: 'RBI_Circular_VendorPay.zip', hi: 'RBI_Circular_VendorPay.zip', /* [TRANSLATOR_CHECK] */ ta: 'RBI_Circular_VendorPay.zip' /* [TRANSLATOR_CHECK] */ },
      url: 'audit-desk@rbi-circulars-org.in',
      amount: '₹2,10,000',
      sender: 'audit-desk@rbi-circulars-org.in',
      person: { en: 'Director Secretariat Desk', hi: 'निदेशक सचिवालय डेस्क', /* [TRANSLATOR_CHECK] */ ta: 'இயக்குநர் செயலகப் பிரிவு' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's14_email',
    steps: {
      s14_email: {
        uiType: 'email_zip_attachment',
        prompt: {
          en: 'An urgent audit email arrives from "{{person}}" asking you to open {{offer}} for {{amount}} reconciliation before 5 PM. What do you do?',
          hi: '"{{person}}" से एक ज़रूरी ईमेल आता है जो शाम 5 बजे से पहले {{amount}} मिलान के लिए {{offer}} खोलने को कहता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '"{{person}}"-இடமிருந்து மாலை 5 மணிக்குள் {{amount}} கணக்குப் பொருத்தத்திற்காக {{offer}} திறக்கச் சொல்லி அவசர மின்னஞ்சல் வருகிறது. என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_14_sender',
            flagId: 'rf_14_spoof_domain',
            label: { en: 'Full Email Address', hi: 'पूरा ईमेल पता', /* [TRANSLATOR_CHECK] */ ta: 'முழு மின்னஞ்சல் முகவரி' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Display name says "{{person}}", but actual address is "{{sender}}" — NOT your official institute .res.in/.ac.in/.gov.in domain!',
              hi: 'नाम "{{person}}" लिखा है, पर असली ईमेल "{{sender}}" है — यह आपके संस्थान का आधिकारिक डोमेन नहीं है!', /* [TRANSLATOR_CHECK] */
              ta: 'பெயர் "{{person}}" என இருந்தாலும், உண்மையான முகவரி "{{sender}}" — உங்கள் நிறுவனத்தின் அதிகாரப்பூர்வ தளம் அல்ல!' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_14_zip',
            flagId: 'rf_14_zip_file',
            label: { en: 'ZIP Attachment ({{offer}})', hi: 'ZIP अटैचमेंट ({{offer}})', /* [TRANSLATOR_CHECK] */ ta: 'ZIP இணைப்பு ({{offer}})' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Accounts circulars come via official ERP/intranet or signed PDF — attackers hide malware inside compressed .zip archives.',
              hi: 'खाता दस्तावेज़ आधिकारिक पोर्टल या PDF में आते हैं — ठग .zip फाइल में मैलवेयर छुपाते हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'கணக்கு அறிக்கைகள் அதிகாரப்பூர்வ போர்டல் அல்லது PDF-ஆக மட்டுமே வரும்; .zip கோப்பில் மால்வேர் மறைந்திருக்கலாம்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c14_openzip',
            label: { en: 'Download and open {{offer}} to finish before the 5 PM deadline', hi: '5 बजे की समयसीमा से पहले देखने के लिए {{offer}} डाउनलोड कर खोलें', /* [TRANSLATOR_CHECK] */ ta: '5 மணிக்குள் முடிக்க {{offer}}-ஐப் பதிவிறக்கித் திறக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's14_warn'
          },
          {
            id: 'c14_verify_it',
            label: { en: 'Do not open {{offer}}; verify on internal directory / phone and report phishing to Lab IT', hi: '{{offer}} न खोलें; आंतरिक फोन से पुष्टि करें और लैब IT को फ़िशिंग रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: '{{offer}}-ஐத் திறக்காமல் உள் தொலைபேசியில் உறுதிப்படுத்தி, ஆய்வக IT பிரிவில் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's14_email',
              summary: {
                en: 'Textbook security instinct! Checking the raw sender domain and reporting the suspicious .zip keeps the entire lab network safe.',
                hi: 'बेहतरीन सतर्कता! असली ईमेल डोमेन जाँचकर संदिग्ध .zip को IT को रिपोर्ट करने से पूरी लैब सुरक्षित रही।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த பாதுகாப்பு உணர்வு! அனுப்புநர் முகவரியைச் சரிபார்த்து IT-க்கு அறிவித்தது ஆய்வக வலையமைப்பைக் காத்தது.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c14_delete',
            label: { en: 'Delete the email without opening the attachment', hi: 'अटैचमेंट खोले बिना ईमेल हटा दें', /* [TRANSLATOR_CHECK] */ ta: 'இணைப்பைத் திறக்காமல் மின்னஞ்சலை நீக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's14_email',
              summary: {
                en: 'Safe choice — keeping {{offer}} unopened avoided infection. Forwarding the threat details to Lab IT helps block it for other staff too.',
                hi: 'सुरक्षित कदम! फाइल न खोलने से आपका डिवाइस बचा रहा। IT को सूचित करने से अन्य कर्मचारी भी सुरक्षित होंगे।', /* [TRANSLATOR_CHECK] */
                ta: 'பாதுகாப்பான முடிவு! கோப்பைத் திறக்காததால் தப்பினீர்கள். IT பிரிவுக்குத் தெரிவித்தால் மற்றவர்களுக்கும் பாதுகாப்பு கிடைக்கும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s14_warn: {
        uiType: 'zip_security_warning',
        prompt: {
          en: 'Inside {{offer}}, the file is actually an executable/APK ("Statement_Viewer.apk / .exe") and your device warns: "Unknown publisher — Do not run". What now?',
          hi: '{{offer}} के अंदर असली फाइल एक प्रोग्राम/APK ("Statement_Viewer.apk / .exe") है और डिवाइस चेतावनी देता है: "अज्ञात प्रकाशक — न चलाएँ"। अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{offer}}-க்குள் இருப்பது ஒரு .apk/.exe இயங்கும் கோப்பு என உங்கள் சாதனம் "அறியப்படாத வெளியீட்டாளர்" எச்சரிக்கை காட்டுகிறது. என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_14_exec',
            flagId: 'rf_14_exec_inside',
            label: { en: 'Executable Inside ZIP', hi: 'ZIP के अंदर प्रोग्राम फाइल', /* [TRANSLATOR_CHECK] */ ta: 'ZIP-க்குள் இயங்கும் கோப்பு' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'A genuine financial statement is never an .exe, .js, .bat, or .apk installer inside a .zip!',
              hi: 'कोई भी असली अकाउंट स्टेटमेंट .zip के भीतर .exe, .js या .apk प्रोग्राम नहीं होता!', /* [TRANSLATOR_CHECK] */
              ta: 'உண்மையான நிதி அறிக்கை ஒருபோதும் .zip-க்குள் உள்ள .exe அல்லது .apk கோப்பாக இருக்காது!' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c14_runanyway',
            label: { en: 'Click "Run Anyway / Allow Install" to view the statement quickly', hi: 'स्टेटमेंट देखने के लिए "Run Anyway / Allow Install" दबाएँ', /* [TRANSLATOR_CHECK] */ ta: 'அறிக்கையைப் பார்க்க "Run Anyway / Allow Install" அழுத்தவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's14_warn',
              summary: {
                en: 'Uh oh — bypassing the OS warning installs info-stealer malware ("Boss Scam") that captures office sessions and sends fake transfer orders.',
                hi: 'ओह! सुरक्षा चेतावनी अनदेखी करने से डिवाइस में "Boss Scam" मैलवेयर आ जाता है जो ऑफिस खाते चुरा सकता है। यह पैटर्न फिर आएगा।', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ! பாதுகாப்பு எச்சரிக்கையைத் தாண்டி இயக்கினால் "Boss Scam" மால்வேர் உங்கள் அலுவலகக் கணக்குகளைத் திருடக்கூடும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c14_cancel',
            label: { en: 'Cancel immediately and delete the downloaded ZIP folder', hi: 'तुरंत रद्द करें और डाउनलोड किया गया ZIP फोल्डर हटा दें', /* [TRANSLATOR_CHECK] */ ta: 'உடனே ரத்து செய்து பதிவிறக்கிய ZIP கோப்பை நீக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's14_warn',
              summary: {
                en: 'Close save! Stopping at the OS security warning kept the malware from executing. Alert Lab IT so the sender domain gets quarantined.',
                hi: 'बाल-बाल बचे! सिस्टम की चेतावनी पर रुक जाने से मैलवेयर चल नहीं पाया। लैब IT को भी ज़रूर बताएँ।', /* [TRANSLATOR_CHECK] */
                ta: 'நெருங்கிய தப்பிப்பு! எச்சரிக்கையில் நிறுத்தியதால் மால்வேர் இயங்கவில்லை. ஆய்வக IT பிரிவுக்குத் தெரிவிக்கவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c14_cancel_it',
            label: { en: 'Cancel, delete the ZIP, and alert Lab IT + Finance + cybercrime.gov.in with sender "{{sender}}"', hi: 'रद्द करें, ZIP हटाएँ और "{{sender}}" की जानकारी लैब IT, वित्त विभाग व cybercrime.gov.in को दें', /* [TRANSLATOR_CHECK] */ ta: 'ரத்து செய்து, ZIP-ஐ நீக்கி, "{{sender}}" விவரத்தை ஆய்வக IT, நிதிப் பிரிவு & cybercrime.gov.in-க்கு அனுப்பவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's14_warn',
              summary: {
                en: 'Great recovery! Stopping before execution and reporting the spoofed audit domain shields the whole organization.',
                hi: 'शानदार सुधार! फाइल चलाने से पहले रुककर IT और संबंधित विभाग को सूचित करने से पूरा संस्थान सुरक्षित रहा।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த மீட்சி! கோப்பை இயக்காமல் நிறுத்தி IT பிரிவுக்கு அறிவித்தது முழு நிறுவனத்தையும் பாதுகாத்தது.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_14_spoof_domain',
        stepId: 's14_email',
        regionKey: 'rf_14_spoof_domain',
        fallbackRegion: { top: 10, left: 6, width: 88, height: 22 },
        title: { en: 'Lookalike Domain "{{sender}}"', hi: 'मिलता-जुलता नकली डोमेन "{{sender}}"', /* [TRANSLATOR_CHECK] */ ta: 'போலி டொமைன் "{{sender}}"' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Always expand the sender email address; external domains imitate internal Finance or RBI desks.',
          hi: 'हमेशा डिस्प्ले नाम के पीछे छिपे असली ईमेल पते की जाँच करें।', /* [TRANSLATOR_CHECK] */
          ta: 'எப்போதும் காட்டப்படும் பெயருக்குப் பின் உள்ள உண்மையான மின்னஞ்சல் முகவரியைச் சரிபார்க்கவும்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_14_zip_file',
        stepId: 's14_email',
        regionKey: 'rf_14_zip_file',
        fallbackRegion: { top: 54, left: 8, width: 84, height: 24 },
        title: { en: 'Unexpected .ZIP Attachment ({{offer}})', hi: 'संदिग्ध .ZIP फाइल ({{offer}})', /* [TRANSLATOR_CHECK] */ ta: 'சந்தேகத்திற்குரிய .ZIP கோப்பு ({{offer}})' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'I4C specifically flagged malware campaigns hiding inside "Statement_of_Account.zip" / "RBI.zip" attachments.',
          hi: 'I4C ने "Statement_of_Account.zip" और "RBI.zip" जैसी फाइलों में छिपे मैलवेयर के प्रति विशेष चेतावनी जारी की है।', /* [TRANSLATOR_CHECK] */
          ta: '"Statement_of_Account.zip" மற்றும் "RBI.zip" போன்ற கோப்புகளில் வரும் மால்வேர் குறித்து I4C எச்சரித்துள்ளது.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_14_exec_inside',
        stepId: 's14_warn',
        regionKey: 'rf_14_exec_inside',
        fallbackRegion: { top: 24, left: 8, width: 84, height: 42 },
        title: { en: 'Executable/APK Masked as Statement', hi: 'स्टेटमेंट के भेष में .exe / .apk फाइल', /* [TRANSLATOR_CHECK] */ ta: 'அறிக்கை போல வரும் .exe / .apk கோப்பு' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Never override OS "Unknown Publisher" warnings for an invoice or circular.',
          hi: 'किसी भी बिल या सर्कुलर को देखने के लिए सुरक्षा चेतावनी कभी अनदेखी न करें।', /* [TRANSLATOR_CHECK] */
          ta: 'அறிக்கை அல்லது பில் பார்க்க OS பாதுகாப்பு எச்சரிக்கையை ஒருபோதும் புறக்கணிக்க வேண்டாம்.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'External lookalike email "{{sender}}" pretending to be internal.', hi: 'आंतरिक डेस्क जैसा दिखने वाला बाहरी ईमेल "{{sender}}"।', /* [TRANSLATOR_CHECK] */ ta: 'நிறுவனப் பிரிவு போல நடிக்கும் வெளிப்புற மின்னஞ்சல் "{{sender}}".' /* [TRANSLATOR_CHECK] */ },
        { en: 'Urgent 5 PM pressure to extract {{offer}}.', hi: '5 बजे की जल्दबाज़ी में {{offer}} खोलने का दबाव।', /* [TRANSLATOR_CHECK] */ ta: '5 மணிக்குள் {{offer}} திறக்கச் சொல்லி அவசரப்படுத்துவது.' /* [TRANSLATOR_CHECK] */ },
        { en: 'OS warning that an executable/APK sits inside the ZIP.', hi: 'ZIP के अंदर प्रोग्राम/APK होने की सिस्टम चेतावनी।', /* [TRANSLATOR_CHECK] */ ta: 'ZIP-க்குள் இயங்கும் கோப்பு இருப்பதாக சாதனம் எச்சரிப்பது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Never run executables from emails/chats; confirm payment/audit files on internal phone and report phishing emails to IT & cybercrime.gov.in.',
        hi: 'ईमेल/चैट की प्रोग्राम फाइलें कभी न चलाएँ; फोन पर पुष्टि कर IT और cybercrime.gov.in पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'மின்னஞ்சல்/அரட்டை வழியான .zip/.apk கோப்புகளை இயக்காதீர்கள்; IT பிரிவு & cybercrime.gov.in-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'I4C / PIB',
        label: { en: 'I4C NCTAU Advisory on Malicious .zip / "Boss Scam" Malware', hi: 'खतरनाक .zip / "Boss Scam" मैलवेयर पर I4C NCTAU परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'ஆபத்தான .zip / "Boss Scam" மால்வேர் குறித்த I4C NCTAU எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  {
    id: 'scn_15_mule_account',
    level: 5,
    learningObjective: {
      en: 'Refuse "easy commission" offers to rent or share bank accounts, UPI IDs, or Udyam credentials.',
      hi: 'आसान कमीशन के लिए अपना बैंक खाता, UPI आईडी या उद्यम विवरण किराये पर देने से इनकार करना।', /* [TRANSLATOR_CHECK] */
      ta: 'எளிய கமிஷனுக்காக உங்கள் வங்கிக் கணக்கு, UPI அல்லது உதயம் விவரங்களை வாடகைக்கு/பகிர்ந்து கொடுப்பதைத் தவிர்த்தல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '4.3',
    channel: 'whatsapp',
    timedSeconds: 50,
    deviceVariants: {
      android: { contextLabel: 'WhatsApp / Telegram DM', headerTitle: 'Messages' },
      iphone: { contextLabel: 'iPhone Messaging DM', headerTitle: 'Messages' },
      tablet: { contextLabel: 'Tablet Messaging DM', headerTitle: 'Messages' },
      laptop: { contextLabel: 'Desktop Messaging DM', headerTitle: 'Web Chat' }
    },
    base: {
      brand: 'EasyGateway Partners',
      offer: { en: '₹15,000/month passive rent for a spare savings account', hi: 'खाली बचत खाते के लिए ₹15,000/माह आसान किराया', /* [TRANSLATOR_CHECK] */ ta: 'பயன்படுத்தாத வங்கிக் கணக்கிற்கு மாதம் ₹15,000 வாடகை' /* [TRANSLATOR_CHECK] */ },
      url: 'Share NetBanking + Udyam ID',
      amount: '₹15,000/month',
      sender: '+91 90451 66712 (Vendor Desk)',
      person: { en: 'Karan — Fintech Onboarding', hi: 'करण — फिनटेक ऑनबोर्डिंग', /* [TRANSLATOR_CHECK] */ ta: 'கரண் — பின்டெக் முகவர்' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'SwiftPayout Solutions',
      offer: { en: '3% commission for forwarding client UPI credits', hi: 'ग्राहक पेमेंट आगे भेजने पर 3% कमीशन', /* [TRANSLATOR_CHECK] */ ta: 'பணத்தை மற்றவர்களுக்கு அனுப்பிவிட 3% கமிஷன்' /* [TRANSLATOR_CHECK] */ },
      url: 'Provide Spare Savings A/C + SIM',
      amount: '₹20,000/month',
      sender: '@swiftpayout_agent (Telegram)',
      person: { en: 'Farooq — Merchant Ops', hi: 'फारूक — मर्चेंट ऑप्स', /* [TRANSLATOR_CHECK] */ ta: 'பாரூக் — வர்த்தகப் பிரிவு' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's15_offer',
    steps: {
      s15_offer: {
        uiType: 'mule_offer_chat',
        prompt: {
          en: '{{person}} offers {{offer}} just to let their "payment gateway" route e-commerce settlements through your unused bank account. What do you do?',
          hi: '{{person}} आपके खाली बैंक खाते से "ई-कॉमर्स पेमेंट रूट" करने के बदले {{offer}} देते हैं। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'உங்கள் பயன்படுத்தாத வங்கிக் கணக்கு வழியாகப் பணத்தை அனுப்ப {{person}} {{offer}} தருவதாகக் கூறுகிறார். என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_15_rent',
            flagId: 'rf_15_passive_rent',
            label: { en: 'Paid to Forward Funds', hi: 'पैसा घुमाने के बदले कमीशन', /* [TRANSLATOR_CHECK] */ ta: 'பணத்தை மாற்றி அனுப்ப கமிஷன்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Illegal payment syndicates use rented accounts ("money mules") to launder cyber-scam money so police trace YOU first.',
              hi: 'अवैध गिरोह ठगी का पैसा छिपाने के लिए किराये के खाते ("म्यूल अकाउंट") इस्तेमाल करते हैं, जिससे पुलिस आप तक पहुँचती है।', /* [TRANSLATOR_CHECK] */
              ta: 'சட்டவிரோதக் கும்பல்கள் மோசடிப் பணத்தை மறைக்க வாடகைக் கணக்குகளைப் ("money mules") பயன்படுத்துகின்றன; காவல்துறை முதலில் உங்களையே விசாரிக்கும்.' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_15_udyam',
            flagId: 'rf_15_udyam_ask',
            label: { en: 'Account / Udyam Handover ({{url}})', hi: 'खाता / उद्यम आईडी की माँग', /* [TRANSLATOR_CHECK] */ ta: 'வங்கிக் கணக்கு / உதயம் கோரிக்கை' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Legitimate fintech companies never rent personal bank accounts, SIM cards, or Udyam certificates over chat.',
              hi: 'असली कंपनियाँ कभी चैट पर निजी बैंक खाते, सिम या उद्यम प्रमाणपत्र किराये पर नहीं लेतीं।', /* [TRANSLATOR_CHECK] */
              ta: 'உண்மையான நிறுவனங்கள் ஒருபோதும் தனிநபர் வங்கிக் கணக்கு, SIM அல்லது உதயம் சான்றிதழை வாடகைக்கு எடுப்பதில்லை.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c15_askmore',
            label: { en: 'Reply "Tell me how much money moves through my account first" to check if it looks safe', hi: 'जाँचने के लिए पूछें कि "मेरे खाते से कितना पैसा गुज़रेगा"', /* [TRANSLATOR_CHECK] */ ta: 'சரிபார்க்க "என் கணக்கில் எவ்வளவு பணம் வரும்" எனக் கேட்டுப் பார்க்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's15_notice'
          },
          {
            id: 'c15_refuse_report',
            label: { en: 'Refuse firmly, never share bank/Udyam details, and report "{{sender}}" on cybercrime.gov.in / Chakshu', hi: 'साफ मना करें, बैंक/उद्यम जानकारी न दें और "{{sender}}" को cybercrime.gov.in / चक्षु पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'கண்டிப்பாக மறுத்து, வங்கி விவரம் தராமல், "{{sender}}"-ஐ cybercrime.gov.in / சக்ஷு-வில் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's15_offer',
              summary: {
                en: 'Spot on! Refusing account-renting protects you from bank freezes and criminal liability, and reporting helps shut down mule recruiters.',
                hi: 'बिलकुल सही! खाता किराये पर न देने से आप बैंक खाता फ्रीज़ होने और कानूनी कार्रवाई से बचते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'மிகச் சரி! கணக்கை வாடகைக்குத் தர மறுத்ததால் வங்கிக் கணக்கு முடக்கம் மற்றும் சட்டச் சிக்கலிலிருந்து தப்பினீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c15_ignore',
            label: { en: 'Block {{person}} and ignore the offer', hi: '{{person}} को ब्लॉक करें और प्रस्ताव अनदेखा करें', /* [TRANSLATOR_CHECK] */ ta: '{{person}}-ஐத் தடுத்துச் சலுகையைப் புறக்கணிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's15_offer',
              summary: {
                en: 'Wise refusal! Avoiding "easy commission" keeps your finances clean. Reporting recruiters on Chakshu / cybercrime.gov.in protects students and colleagues too.',
                hi: 'समझदारी भरा इनकार! आसान कमीशन से दूर रहना सुरक्षित है। ऐसे लोगों की रिपोर्ट चक्षु / cybercrime.gov.in पर करें।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல மறுப்பு! எளிய கமிஷனைத் தவிர்த்தது பாதுகாப்பானது. cybercrime.gov.in / சக்ஷு-வில் புகாரளிப்பது மற்றவர்களையும் காக்கும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s15_notice: {
        uiType: 'mule_freeze_notice',
        prompt: {
          en: '{{person}} sends an onboarding form asking for netbanking login & SIM. Remember: once 1930 fraud complaints hit your account, ALL your accounts can freeze. What now?',
          hi: '{{person}} नेटबैंकिंग लॉगिन व सिम माँगने वाला फॉर्म भेजते हैं। याद रखें: 1930 की एक शिकायत से आपके सभी बैंक खाते फ्रीज़ हो सकते हैं। अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{person}} நெட்பேங்கிங் மற்றும் SIM விவரம் கேட்கும் படிவத்தை அனுப்புகிறார். 1930 புகார் வந்தால் உங்கள் எல்லா வங்கிக் கணக்குகளும் முடக்கப்படும்! இப்போது என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_15_law',
            flagId: 'rf_15_freeze_law',
            label: { en: 'NCRP / 1930 Lien & Account Freeze Risk', hi: '1930 शिकायत पर खाता फ्रीज़ और कानूनी जोखिम', /* [TRANSLATOR_CHECK] */ ta: '1930 புகார் & கணக்கு முடக்க அபாயம்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Under CFCFRMS / 1930 tracing, bank accounts receiving scam money face nationwide lien freezes and police investigation.',
              hi: '1930 शिकायत के तहत ठगी का पैसा आने वाले म्यूल खातों पर तुरंत लियन/फ्रीज़ और पुलिस जांच होती है।', /* [TRANSLATOR_CHECK] */
              ta: '1930 புகார் பதிவானால் மோசடிப் பணம் வந்த கணக்கு உடனே முடக்கப்பட்டுக் காவல்துறை விசாரணைக்கு உள்ளாகும்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c15_submit',
            label: { en: 'Submit netbanking / account details just for a 1-month trial of {{amount}}', hi: 'सिर्फ़ 1 महीने के {{amount}} ट्रायल के लिए खाता विवरण भेज दें', /* [TRANSLATOR_CHECK] */ ta: '1 மாத {{amount}} சோதனைக்காக மட்டும் வங்கி விவரங்களை அனுப்பவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's15_notice',
              summary: {
                en: 'Uh oh — even 1 day as a money mule ties your PAN and bank account to national cyber-fraud complaints. Never rent out an account!',
                hi: 'ओह! एक दिन के लिए भी म्यूल खाता बनने पर आपका PAN और बैंक खाता साइबर फ्रॉड केस से जुड़ जाता है। यह पैटर्न फिर आएगा।', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ! ஒரு நாள் கணக்கைக் கொடுத்தாலும் உங்கள் PAN மற்றும் வங்கிக் கணக்கு சைபர் மோசடி வழக்குகளில் சிக்கிவிடும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c15_close',
            label: { en: 'Delete the form and stop replying immediately', hi: 'फॉर्म हटाएँ और तुरंत जवाब देना बंद करें', /* [TRANSLATOR_CHECK] */ ta: 'படிவத்தை நீக்கிவிட்டு உடனே பதிலளிப்பதை நிறுத்தவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's15_notice',
              summary: {
                en: 'Good save! Stopping before sharing netbanking or KYC kept you out of legal trouble. Reporting "{{sender}}" helps I4C shut down mule syndicates.',
                hi: 'अच्छा बचाव! जानकारी न देने से आप कानूनी संकट से बचे। "{{sender}}" को cybercrime.gov.in पर रिपोर्ट ज़रूर करें।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல தப்பிப்பு! விவரம் தராமல் நிறுத்தியதால் சிக்கலில் இருந்து தப்பினீர்கள். "{{sender}}"-ஐ cybercrime.gov.in-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c15_report',
            label: { en: 'Refuse, keep all credentials private, and report "{{sender}}" to cybercrime.gov.in / Chakshu', hi: 'साफ मना करें, सभी पासवर्ड निजी रखें और "{{sender}}" की रिपोर्ट cybercrime.gov.in / चक्षु पर करें', /* [TRANSLATOR_CHECK] */ ta: 'மறுத்து, அனைத்துக் கடவுச்சொற்களையும் பாதுகாத்து, "{{sender}}"-ஐ cybercrime.gov.in / சக்ஷு-வில் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's15_notice',
              summary: {
                en: 'Strong finish! You rejected illegal account renting and helped I4C flag a mule-account recruiter.',
                hi: 'बढ़िया कदम! आपने म्यूल खाते का जाल नकार कर ऐसे गिरोह की रिपोर्ट की।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த முடிவு! சட்டவிரோதக் கணக்கு வாடகையை மறுத்து, கும்பல் குறித்துப் புகாரளித்தீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_15_passive_rent',
        stepId: 's15_offer',
        regionKey: 'rf_15_passive_rent',
        fallbackRegion: { top: 22, left: 6, width: 88, height: 28 },
        title: { en: 'Commission to Receive & Forward Money', hi: 'पैसा लेकर आगे भेजने पर कमीशन', /* [TRANSLATOR_CHECK] */ ta: 'பணத்தைப் பெற்று அனுப்ப கமிஷன்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Acting as a pass-through for strangers’ funds is money laundering ("money mule") under Indian law.',
          hi: 'अनजान लोगों का पैसा अपने खाते से गुज़ारना भारतीय कानून के तहत मनी लॉन्ड्रिंग (म्यूल फ्रॉड) है।', /* [TRANSLATOR_CHECK] */
          ta: 'தெரியாதவர்களின் பணத்தை உங்கள் கணக்கு வழியாக மாற்றுவது சட்டவிரோத மணி மியூல் (Money Mule) குற்றமாகும்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_15_udyam_ask',
        stepId: 's15_offer',
        regionKey: 'rf_15_udyam_ask',
        fallbackRegion: { top: 54, left: 6, width: 88, height: 22 },
        title: { en: 'Asking for NetBanking / SIM / Udyam ID', hi: 'नेटबैंकिंग / सिम / उद्यम आईडी की माँग', /* [TRANSLATOR_CHECK] */ ta: 'நெட்பேங்கிங் / SIM / உதயம் சான்றிதழ் கோரிக்கை' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'I4C warned that transnational syndicates buy bank accounts and Udyam IDs via Telegram and WhatsApp.',
          hi: 'I4C ने चेतावनी दी है कि गिरोह Telegram और WhatsApp से बैंक खाते व उद्यम आईडी खरीदते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'Telegram மற்றும் WhatsApp வழியாகக் கும்பல்கள் வங்கிக் கணக்குகளையும் உதயம் ஐடிகளையும் வாங்குவதாக I4C எச்சரித்துள்ளது.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_15_freeze_law',
        stepId: 's15_notice',
        regionKey: 'rf_15_freeze_law',
        fallbackRegion: { top: 18, left: 6, width: 88, height: 42 },
        title: { en: 'Nationwide 1930 Account Freeze & Police Risk', hi: '1930 पर खाता फ्रीज़ व पुलिस कार्रवाई का खतरा', /* [TRANSLATOR_CHECK] */ ta: '1930 புகாரால் கணக்கு முடக்கம் & சட்ட நடவடிக்கை' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Even one scam rupee routed through your account can lock your legitimate salary/family savings.',
          hi: 'ठगी का एक भी रुपया खाते में आने से आपका असली वेतन व बचत खाता भी फ्रीज़ हो सकता है।', /* [TRANSLATOR_CHECK] */
          ta: 'மோசடிப் பணம் சிறிதளவு வந்தாலும் உங்கள் சம்பள மற்றும் சேமிப்புக் கணக்குகள் முடக்கப்படலாம்.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Easy {{amount}} offer for an unused bank account.', hi: 'खाली बैंक खाते के लिए {{amount}} का लालच।', /* [TRANSLATOR_CHECK] */ ta: 'பயன்படுத்தாத வங்கிக் கணக்கிற்கு {{amount}} ஆசை வார்த்தை.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Asking to hand over NetBanking / SIM / Udyam credentials.', hi: 'नेटबैंकिंग / सिम / उद्यम विवरण माँगना।', /* [TRANSLATOR_CHECK] */ ta: 'நெட்பேங்கிங் / SIM / உதயம் விவரங்களைக் கேட்பது.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Routing third-party scam proceeds exposes you to 1930 freezes.', hi: 'दूसरों का पैसा घुमाने से 1930 खाता फ्रीज़ का खतरा।', /* [TRANSLATOR_CHECK] */ ta: 'மற்றவர்கள் பணத்தை அனுப்புவதால் 1930 கணக்கு முடக்க அபாயம்.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Never rent or share bank accounts, UPIs, SIMs, or Udyam IDs; report mule recruiters at cybercrime.gov.in/suspect-search or 1930.',
        hi: 'कभी भी बैंक खाता, UPI, सिम या उद्यम आईडी किराये पर न दें; ऐसे प्रस्ताव cybercrime.gov.in/suspect-search या 1930 पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'ஒருபோதும் வங்கிக் கணக்கு, UPI, SIM அல்லது உதயம் ஐடியை வாடகைக்கு விடாதீர்கள்; cybercrime.gov.in/suspect-search அல்லது 1930-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'I4C / MHA PIB',
        label: { en: 'I4C Advisory on Mule Bank Accounts & Illegal Payment Gateways', hi: 'म्यूल बैंक खाते और अवैध पेमेंट गेटवे पर I4C / PIB परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'மியூல் வங்கிக் கணக்குகள் & சட்டவிரோத கட்டண வாயில்கள் குறித்த I4C எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  // ---------------- LEVEL 6: TELECOM & PAIRING HIJACKS ----------------
  {
    id: 'scn_16_ghost_pairing',
    level: 6,
    learningObjective: {
      en: 'Spot WhatsApp "GhostPairing" attacks that trick you into entering a device-linking pairing code.',
      hi: 'WhatsApp "GhostPairing" हमलों को पहचानना जो डिवाइस-लिंक पेयरिंग कोड डलवाकर खाता हाईजैक करते हैं।', /* [TRANSLATOR_CHECK] */
      ta: 'WhatsApp "GhostPairing" தாக்குதலை அடையாளம் கண்டு சாதன இணைப்பு குறியீட்டைப் பகிராமல் தடுத்தல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '5.1',
    channel: 'whatsapp',
    deviceVariants: {
      android: { contextLabel: 'WhatsApp Message + Browser Prompt', headerTitle: 'WhatsApp' },
      iphone: { contextLabel: 'WhatsApp + Safari Prompt', headerTitle: 'WhatsApp' },
      tablet: { contextLabel: 'Tablet Chat + Browser', headerTitle: 'WhatsApp' },
      laptop: { contextLabel: 'Web Chat + Verification Tab', headerTitle: 'WhatsApp' }
    },
    base: {
      brand: 'PhotoAlbum-Preview',
      offer: { en: 'Check this photo from yesterday’s campus event!', hi: 'कल के कार्यक्रम की यह फोटो देखो!', /* [TRANSLATOR_CHECK] */ ta: 'நேற்றைய நிகழ்ச்சி புகைப்படத்தைப் பாருங்கள்!' /* [TRANSLATOR_CHECK] */ },
      url: 'campus-pics-view.in/verify',
      amount: '8-digit Pairing Code',
      sender: 'Priya (Lab Alumni)',
      person: { en: 'K4M9-P2X8', hi: 'K4M9-P2X8', /* [TRANSLATOR_CHECK] */ ta: 'K4M9-P2X8' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'CloudFrame Viewer',
      offer: { en: 'Is that really you in this viral video clip?', hi: 'क्या इस वीडियो क्लिप में आप ही हैं?', /* [TRANSLATOR_CHECK] */ ta: 'இந்த வீடியோவில் இருப்பது நீங்களா எனப் பாருங்கள்!' /* [TRANSLATOR_CHECK] */ },
      url: 'social-clip-check.net/open',
      amount: 'Link Code 7W3Q-N9B4',
      sender: 'Suresh (Admin Group)',
      person: { en: '7W3Q-N9B4', hi: '7W3Q-N9B4', /* [TRANSLATOR_CHECK] */ ta: '7W3Q-N9B4' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's16_msg',
    steps: {
      s16_msg: {
        uiType: 'ghost_pair_msg',
        prompt: {
          en: '{{sender}} sends a link saying "{{offer}}". Tapping it asks to verify your phone number. What do you do?',
          hi: '{{sender}} एक लिंक भेजते हैं: "{{offer}}"। यह फोन नंबर से सत्यापन करने को कहता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{sender}} "{{offer}}" என ஒரு இணைப்பு அனுப்புகிறார். திறந்தால் உங்கள் எண்ணைச் சரிபார்க்கச் சொல்கிறது. என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_16_bait',
            flagId: 'rf_16_link_bait',
            label: { en: 'Unknown Photo Preview Domain', hi: 'अनजान फोटो प्रीव्यू डोमेन', /* [TRANSLATOR_CHECK] */ ta: 'அறியப்படாத இணையதள இணைப்பு' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Trusted photos appear inside WhatsApp directly — external links "{{url}}" are often hijacked accounts spreading GhostPairing.',
              hi: 'असली फोटो सीधे WhatsApp में खुलती है — बाहरी लिंक "{{url}}" अक्सर हाईजैक हुए खातों से आते हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'உண்மையான புகைப்படம் WhatsApp-லேயே தெரியும் — "{{url}}" போன்ற இணைப்புகள் கணக்குத் திருட்டுப் பொறிகளாக இருக்கலாம்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c16_openlink',
            label: { en: 'Open "{{url}}" and enter your phone number to unlock the photo', hi: 'फोटो देखने के लिए "{{url}}" खोलकर अपना फोन नंबर डालें', /* [TRANSLATOR_CHECK] */ ta: 'புகைப்படத்தைப் பார்க்க "{{url}}" திறந்து தொலைபேசி எண்ணை உள்ளிடவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's16_code'
          },
          {
            id: 'c16_call_check',
            label: { en: 'Do not open the link; call {{sender}} on phone to ask if their WhatsApp was hijacked', hi: 'लिंक न खोलें; {{sender}} को कॉल करके पूछें कि क्या उनका खाता हाईजैक हुआ है', /* [TRANSLATOR_CHECK] */ ta: 'இணைப்பைத் திறக்காமல் {{sender}}-க்கு அழைத்து அவர்களின் கணக்கு ஹேக் ஆனதா என விசாரிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's16_msg',
              summary: {
                en: 'Spot on! Curiosity-bait links from hijacked friends are how GhostPairing spreads. Calling out-of-band keeps your WhatsApp clean.',
                hi: 'बिलकुल सही! हाईजैक हुए दोस्तों से आने वाले जिज्ञासा भरे लिंक GhostPairing फैलाते हैं। फोन पर पुष्टि करना सबसे सुरक्षित है।', /* [TRANSLATOR_CHECK] */
                ta: 'மிகச் சரி! நண்பர்கள் கணக்கிலிருந்து வரும் இணைப்புகள் GhostPairing பரப்பும்; அழைத்துச் சரிபார்ப்பது பாதுகாப்பானது.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c16_ignore',
            label: { en: 'Ignore the message without clicking the link', hi: 'लिंक पर क्लिक किए बिना संदेश अनदेखा करें', /* [TRANSLATOR_CHECK] */ ta: 'இணைப்பைத் தட்டாமல் செய்தியைப் புறக்கணிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's16_msg',
              summary: {
                en: 'Safe choice — not clicking stopped the attack. Letting {{sender}} know via phone call helps them spot an unauthorized Linked Device.',
                hi: 'सुरक्षित कदम! क्लिक न करने से आप बच गए। {{sender}} को फोन पर सचेत करने से वे भी अपना खाता बचा सकेंगे।', /* [TRANSLATOR_CHECK] */
                ta: 'பாதுகாப்பான முடிவு! {{sender}}-க்கு அழைத்துத் தெரிவித்தால் அவர்களும் தங்கள் Linked Devices-ஐச் சரிபார்க்க முடியும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s16_code: {
        uiType: 'ghost_pair_code',
        prompt: {
          en: 'The page generates "{{person}}" and prompts you to enter it inside WhatsApp → Linked Devices to "verify you are human". What now?',
          hi: 'पेज "{{person}}" कोड दिखाता है और WhatsApp → Linked Devices में डालकर "इंसान होने की पुष्टि" करने को कहता है। अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'தளம் "{{person}}" குறியீட்டைக் காட்டி WhatsApp → Linked Devices-ல் உள்ளிடச் சொல்கிறது. இப்போது என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_16_code',
            flagId: 'rf_16_pair_code',
            label: { en: '8-Char Device Pairing Code', hi: 'डिवाइस पेयरिंग कोड', /* [TRANSLATOR_CHECK] */ ta: 'சாதன இணைப்புக் குறியீடு' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Entering {{person}} inside WhatsApp silently attaches an attacker’s browser as a trusted device — reading all future chats!',
              hi: 'WhatsApp में {{person}} डालते ही ठग का ब्राउज़र आपके खाते से जुड़ जाता है और वे सारे संदेश पढ़ सकते हैं!', /* [TRANSLATOR_CHECK] */
              ta: 'WhatsApp-ல் {{person}} உள்ளிட்டால் தாக்குதலாளரின் உலாவி உங்கள் கணக்கில் ரகசியமாக இணைந்துவிடும்!' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c16_enter_code',
            label: { en: 'Open WhatsApp Linked Devices and type {{person}} to see the photo', hi: 'फोटो देखने के लिए WhatsApp Linked Devices में {{person}} डाल दें', /* [TRANSLATOR_CHECK] */ ta: 'புகைப்படத்தைப் பார்க்க Linked Devices-ல் {{person}} உள்ளிடவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's16_code',
              summary: {
                en: 'Uh oh — that linked an attacker directly to your WhatsApp without ever needing a password or SIM swap! Review Linked Devices in practice.',
                hi: 'ओह! बिना पासवर्ड या SIM बदले ठग का ब्राउज़र आपके WhatsApp से जुड़ गया। यह पैटर्न अभ्यास के लिए फिर आएगा।', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ! கடவுச்சொல் இல்லாமலேயே தாக்குதலாளர் உங்கள் WhatsApp கணக்கில் இணைந்துவிட்டார்!' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c16_close',
            label: { en: 'Close the browser immediately without touching Linked Devices', hi: 'Linked Devices खोले बिना तुरंत ब्राउज़र बंद कर दें', /* [TRANSLATOR_CHECK] */ ta: 'Linked Devices-ஐத் தொடாமல் உடனே உலாவியை மூடவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's16_code',
              summary: {
                en: 'Close call! Stopping before entering the pairing code saved your account. Warn {{sender}} and report "{{url}}" on cybercrime.gov.in.',
                hi: 'बाल-बाल बचे! कोड न डालने से खाता बचा रहा। {{sender}} को बताएं और "{{url}}" की रिपोर्ट cybercrime.gov.in पर करें।', /* [TRANSLATOR_CHECK] */
                ta: 'நெருங்கிய தப்பிப்பு! குறியீடு உள்ளிடாததால் தப்பினீர்கள். {{sender}}-க்கும் cybercrime.gov.in-க்கும் தெரிவிக்கவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c16_close_warn',
            label: { en: 'Close browser, check Linked Devices is clear, warn {{sender}} & report "{{url}}" at cybercrime.gov.in', hi: 'ब्राउज़र बंद करें, Linked Devices जाँचें, {{sender}} को बताएं और "{{url}}" की रिपोर्ट cybercrime.gov.in पर करें', /* [TRANSLATOR_CHECK] */ ta: 'மூடிவிட்டு Linked Devices சரிபார்த்து, {{sender}}-ஐ எச்சரித்து, cybercrime.gov.in-ல் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's16_code',
              summary: {
                en: 'Great catch! You stopped before linking any rogue device and helped protect both your friend and colleagues.',
                hi: 'बेहतरीन पकड़! आपने किसी अनजान डिवाइस को जुड़ने से रोक दिया और दोस्त को भी सचेत किया।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த செயல்! தவறான சாதன இணைப்பைத் தடுத்து, நண்பரையும் பாதுகாத்தீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_16_link_bait',
        stepId: 's16_msg',
        regionKey: 'rf_16_link_bait',
        fallbackRegion: { top: 24, left: 6, width: 88, height: 34 },
        title: { en: 'Curiosity Bait Link From Contact', hi: 'संपर्क से आया जिज्ञासा भरा लिंक', /* [TRANSLATOR_CHECK] */ ta: 'தெரிந்தவரிடமிருந்து வரும் சந்தேக இணைப்பு' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'GhostPairing spreads through hijacked contacts sending teasing photo/video links.',
          hi: 'GhostPairing हाईजैक हुए दोस्तों के खातों से फोटो या वीडियो लिंक के रूप में फैलता है।', /* [TRANSLATOR_CHECK] */
          ta: 'GhostPairing ஏற்கனவே பாதிக்கப்பட்ட நண்பர்களின் கணக்குகள் வழியாகப் பரவுகிறது.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_16_pair_code',
        stepId: 's16_code',
        regionKey: 'rf_16_pair_code',
        fallbackRegion: { top: 20, left: 6, width: 88, height: 42 },
        title: { en: 'Website Asking for WhatsApp Pairing Code', hi: 'वेबसाइट द्वारा WhatsApp पेयरिंग कोड माँगना', /* [TRANSLATOR_CHECK] */ ta: 'WhatsApp இணைப்புக் குறியீட்டைக் கேட்கும் இணையதளம்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Linked Devices pairing codes are ONLY for linking your own second screen — never for viewing photos!',
          hi: 'Linked Devices कोड केवल आपके अपने दूसरे डिवाइस जोड़ने के लिए होता है — फोटो सत्यापन के लिए नहीं!', /* [TRANSLATOR_CHECK] */
          ta: 'Linked Devices குறியீடு உங்கள் சொந்தச் சாதனத்தை இணைக்க மட்டுமே; புகைப்படம் பார்க்க அல்ல!' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'External preview URL "{{url}}" sent instead of a native photo.', hi: 'सीधे फोटो के बजाय बाहरी लिंक "{{url}}" भेजा जाना।', /* [TRANSLATOR_CHECK] */ ta: 'புகைப்படத்திற்குப் பதிலாக "{{url}}" இணைப்பு வந்தது.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Fake verification asking you to enter "{{person}}" inside Linked Devices.', hi: 'सत्यापन के नाम पर Linked Devices में "{{person}}" डालने को कहना।', /* [TRANSLATOR_CHECK] */ ta: 'Linked Devices-ல் "{{person}}" குறியீட்டை உள்ளிடக் கோருவது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Never enter WhatsApp device-linking codes prompted by any website; check Linked Devices regularly and report phishing URLs at cybercrime.gov.in.',
        hi: 'किसी भी वेबसाइट के कहने पर WhatsApp पेयरिंग कोड न डालें; Linked Devices नियमित जाँचें और cybercrime.gov.in पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'எந்த இணையதளத்திற்காகவும் WhatsApp இணைப்புக் குறியீட்டை உள்ளிடாதீர்கள்; cybercrime.gov.in-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'CERT-In',
        label: { en: 'CERT-In High-Severity Advisory on WhatsApp GhostPairing Campaign', hi: 'WhatsApp GhostPairing अभियान पर CERT-In उच्च-गंभीरता परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'WhatsApp GhostPairing தாக்குதல் குறித்த CERT-In எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  {
    id: 'scn_17_ussd_forwarding',
    level: 6,
    learningObjective: {
      en: 'Recognize USSD call-forwarding codes (*21* / *401#) that redirect OTPs and bank calls.',
      hi: '*21* / *401# जैसे USSD कॉल-फॉरवर्डिंग कोड पहचानना जो आपके OTP और कॉल ठग के नंबर पर मोड़ देते हैं।', /* [TRANSLATOR_CHECK] */
      ta: '*21* / *401# போன்ற USSD அழைப்புத் திருப்பல் குறியீடுகள் உங்கள் OTP மற்றும் அழைப்புகளைத் திருடுவதை அறிதல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '5.2',
    channel: 'sms',
    deviceVariants: {
      android: { contextLabel: 'SMS + Phone Dialer', headerTitle: 'Phone & SMS' },
      iphone: { contextLabel: 'Messages + Phone Keypad', headerTitle: 'Phone & SMS' },
      tablet: { contextLabel: 'SMS Companion + Call App', headerTitle: 'Messages' },
      laptop: { contextLabel: 'Paired Phone Alert', headerTitle: 'Phone Link' }
    },
    base: {
      brand: 'FastBox Courier',
      offer: { en: 'Dial *21*9811402290# to activate delivery confirmation', hi: 'डिलीवरी पुष्टि के लिए *21*9811402290# डायल करें', /* [TRANSLATOR_CHECK] */ ta: 'டெலிவரி உறுதிப்படுத்த *21*9811402290# டயல் செய்யவும்' /* [TRANSLATOR_CHECK] */ },
      url: '*21*9811402290#',
      amount: '₹49,000',
      sender: '+91 98114 02290',
      person: { en: 'RiderDesk #77', hi: 'राइडर डेस्क #77', /* [TRANSLATOR_CHECK] */ ta: 'டெலிவரி பிரிவு #77' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'MetroBank KYC',
      offer: { en: 'Dial *401*9022184401# to refresh SMS alert routing', hi: 'SMS अलर्ट रीफ्रेश करने हेतु *401*9022184401# डायल करें', /* [TRANSLATOR_CHECK] */ ta: 'SMS எச்சரிக்கை புதுப்பிக்க *401*9022184401# டயல் செய்யவும்' /* [TRANSLATOR_CHECK] */ },
      url: '*401*9022184401#',
      amount: '₹72,000',
      sender: '+91 90221 84401',
      person: { en: 'SIM Desk Support', hi: 'सिम डेस्क सपोर्ट', /* [TRANSLATOR_CHECK] */ ta: 'SIM சேவைப் பிரிவு' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's17_sms',
    steps: {
      s17_sms: {
        uiType: 'ussd_sms_prompt',
        prompt: {
          en: '{{person}} texts from {{sender}}: "{{offer}}" claiming your SIM SMS routing is stuck. What do you do?',
          hi: '{{sender}} से {{person}} का संदेश आया: "{{offer}}"। वे कहते हैं आपका SIM अलर्ट अटका है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{sender}}-லிருந்து {{person}} "{{offer}}" எனச் செய்தி அனுப்புகிறார். உங்கள் SIM SMS சிக்கியுள்ளதாகக் கூறுகிறார். என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_17_code',
            flagId: 'rf_17_ussd_code',
            label: { en: 'USSD Code ({{url}})', hi: 'USSD कोड ({{url}})', /* [TRANSLATOR_CHECK] */ ta: 'USSD குறியீடு ({{url}})' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Codes starting with *21* or *401* are telecom Call Forwarding triggers — NOT courier or bank refresh codes!',
              hi: '*21* या *401* से शुरू होने वाले कोड कॉल फॉरवर्डिंग चालू करते हैं — ये बैंक या कूरियर कोड नहीं हैं!', /* [TRANSLATOR_CHECK] */
              ta: '*21* அல்லது *401* எனத் தொடங்கும் குறியீடுகள் அழைப்புத் திருப்பல் கட்டளைகள்; வங்கி அல்லது கூரியர் குறியீடுகள் அல்ல!' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c17_open_dialer',
            label: { en: 'Type {{url}} on your keypad to see what carrier menu opens', hi: 'जाँचने के लिए डायलर पर {{url}} टाइप करें', /* [TRANSLATOR_CHECK] */ ta: 'என்ன வருகிறது எனப் பார்க்க டயலரில் {{url}} தட்டச்சு செய்யவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's17_dialer'
          },
          {
            id: 'c17_never_dial',
            label: { en: 'Do NOT dial {{url}}; verify via the official {{brand}} app and report {{sender}} on Chakshu', hi: '{{url}} डायल न करें; आधिकारिक {{brand}} ऐप से जाँचें और {{sender}} को चक्षु पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: '{{url}} டயல் செய்யாமல் {{brand}} அதிகாரப்பூர்வ செயலியில் சரிபார்த்து சக்ஷுவில் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's17_sms',
              summary: {
                en: 'Great telecom hygiene! Refusing unknown USSD codes prevents scammers from intercepting your bank OTP voice calls.',
                hi: 'बहुत बढ़िया सतर्कता! अनजान USSD कोड डायल न करने से आपके बैंक OTP कॉल ठगों के पास जाने से बच गए।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த விழிப்புணர்வு! தெரியாத USSD குறியீடுகளை டயல் செய்யாததால் உங்கள் வங்கி OTP அழைப்புகள் பாதுகாக்கப்பட்டன.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c17_ignore',
            label: { en: 'Ignore and delete the SMS without dialing', hi: 'बिना डायल किए SMS हटा दें', /* [TRANSLATOR_CHECK] */ ta: 'டயல் செய்யாமல் SMS-ஐ நீக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's17_sms',
              summary: {
                en: 'Safe step! Deleting kept your calls private. Reporting {{sender}} on Sanchar Saathi (Chakshu) / cybercrime.gov.in protects others too.',
                hi: 'सुरक्षित कदम! आपने कोड डायल नहीं किया। {{sender}} की रिपोर्ट संचार साथी (चक्षु) पर करने से अन्य लोग भी बचते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'பாதுகாப்பான முடிவு! டயல் செய்யாததால் தப்பினீர்கள். சஞ்சார் சாத்தி (Chakshu)-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s17_dialer: {
        uiType: 'ussd_dialer',
        prompt: {
          en: 'Your keypad holds "{{url}}". Pressing Call activates Unconditional Call Forwarding to {{sender}}. What do you do?',
          hi: 'आपके कीपैड पर "{{url}}" लिखा है। कॉल दबाते ही आपकी सारी कॉल {{sender}} पर फॉरवर्ड हो जाएँगी! अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'உங்கள் டயலரில் "{{url}}" உள்ளது. அழைப்பை அழுத்தினால் அனைத்து அழைப்புகளும் {{sender}}-க்குத் திரும்பிவிடும். என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_17_forward',
            flagId: 'rf_17_call_forward',
            label: { en: 'Forwarding to Stranger Number', hi: 'अज्ञात नंबर पर कॉल फॉरवर्डिंग', /* [TRANSLATOR_CHECK] */ ta: 'அறியப்படாத எண்ணுக்கு அழைப்புத் திருப்பல்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Notice "{{url}}" embeds {{sender}} directly inside the call-forward command so OTP voice calls go straight to them!',
              hi: 'ध्यान दें "{{url}}" में {{sender}} का नंबर जुड़ा है — इससे बैंक के OTP वॉयस कॉल सीधे ठग को मिलेंगे!', /* [TRANSLATOR_CHECK] */
              ta: '"{{url}}"-க்குள் {{sender}} எண் இணைக்கப்பட்டுள்ளது — வங்கி OTP குரல் அழைப்புகள் நேரடியாக அவர்களுக்கே செல்லும்!' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c17_press_call',
            label: { en: 'Tap Call so the courier/support routing updates right away', hi: 'अपडेट करने के लिए कॉल बटन दबा दें', /* [TRANSLATOR_CHECK] */ ta: 'உடனே புதுப்பிக்க அழைப்புப் பொத்தானை அழுத்தவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's17_dialer',
              summary: {
                en: 'Uh oh — forwarding sent bank OTP voice calls to {{sender}}! Note: dial ##002# anytime to cancel all forwarding on your SIM.',
                hi: 'ओह! आपके बैंक OTP कॉल {{sender}} पर चले गए! ध्यान रखें: ##002# डायल करके सभी फॉरवर्डिंग बंद की जा सकती है।', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ! OTP அழைப்புகள் {{sender}}-க்குச் சென்றுவிட்டன! ##002# டயல் செய்து எல்லா திருப்பல்களையும் நிறுத்தலாம்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c17_clear_dialer',
            label: { en: 'Clear the keypad without pressing Call', hi: 'कॉल दबाए बिना कीपैड साफ करें', /* [TRANSLATOR_CHECK] */ ta: 'அழைப்பை அழுத்தாமல் எண்களை அழிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's17_dialer',
              summary: {
                en: 'Good save! Clearing {{url}} kept your SIM clean. Reporting {{sender}} on Chakshu warns others.',
                hi: 'अच्छा बचाव! कॉल न लगाने से आपका नंबर सुरक्षित रहा। चक्षु पर {{sender}} की रिपोर्ट भी करें।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல தப்பிப்பு! அழைப்பை அழுத்தாததால் SIM பாதுகாப்பாக உள்ளது. சக்ஷுவில் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c17_clear_reset_report',
            label: { en: 'Clear keypad, check status with ##002# / *#21#, and report {{sender}} on Chakshu / 1930', hi: 'कीपैड साफ करें, *#21# / ##002# से जाँचें और {{sender}} की रिपोर्ट चक्षु / 1930 पर करें', /* [TRANSLATOR_CHECK] */ ta: 'அழித்துவிட்டு ##002# மூலம் சரிபார்த்து, {{sender}}-ஐ சக்ஷு / 1930-ல் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's17_dialer',
              summary: {
                en: 'Pro move! Knowing ##002# disables call forwarding and reporting {{sender}} closes down the scam line.',
                hi: 'बढ़िया कदम! ##002# कॉल फॉरवर्डिंग बंद रखता है और रिपोर्ट करने से ठगी का नंबर ब्लॉक होता है।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த செயல்! ##002# அழைப்புத் திருப்பலை முடக்கும்; புகாரளிப்பது மோசடி எண்ணை முடக்க உதவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_17_ussd_code',
        stepId: 's17_sms',
        regionKey: 'rf_17_ussd_code',
        fallbackRegion: { top: 36, left: 8, width: 84, height: 26 },
        title: { en: 'Telecom USSD Code *21* / *401* Disguised as Support', hi: 'सपोर्ट के नाम पर *21* / *401* USSD कोड', /* [TRANSLATOR_CHECK] */ ta: 'சேவை போலக் காட்டப்படும் *21* / *401* குறியீடு' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'No bank or courier asks you to dial *21* or *401* codes — those trigger carrier call forwarding.',
          hi: 'कोई बैंक या कूरियर *21* या *401* कोड डायल नहीं करवाता — ये कॉल फॉरवर्डिंग चालू करते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'எந்த வங்கியும் கூரியரும் *21* அல்லது *401* டயல் செய்யச் சொல்லாது — இது அழைப்புத் திருப்பல் கட்டளை.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_17_call_forward',
        stepId: 's17_dialer',
        regionKey: 'rf_17_call_forward',
        fallbackRegion: { top: 24, left: 8, width: 84, height: 42 },
        title: { en: 'Attacker Number Embedded Inside Code', hi: 'कोड के भीतर ठग का मोबाइल नंबर', /* [TRANSLATOR_CHECK] */ ta: 'குறியீட்டிற்குள் மோசடியாளர் எண்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Dialing {{url}} forwards your calls and voice OTPs directly to {{sender}}.',
          hi: '{{url}} डायल करते ही आपके सभी कॉल और वॉयस OTP सीधे {{sender}} को जाने लगते हैं।', /* [TRANSLATOR_CHECK] */
          ta: '{{url}} டயல் செய்தால் உங்கள் அழைப்புகளும் குரல் OTP-களும் நேரடியாக {{sender}}-க்குச் செல்லும்.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Instruction to dial a *21* or *401* string ({{url}}).', hi: '*21* या *401* कोड ({{url}}) डायल करने को कहना।', /* [TRANSLATOR_CHECK] */ ta: '*21* அல்லது *401* குறியீட்டை ({{url}}) டயல் செய்யச் சொல்வது.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Mobile number {{sender}} embedded inside the dialing string.', hi: 'डायल कोड में अनजान नंबर {{sender}} छिपा होना।', /* [TRANSLATOR_CHECK] */ ta: 'டயல் குறியீட்டிற்குள் அறியப்படாத {{sender}} எண் இருப்பது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Never dial *21* / *401* codes for strangers; dial ##002# to erase any call forwarding and report on Sanchar Saathi (Chakshu) / 1930.',
        hi: 'अनजान लोगों के लिए *21*/*401* कभी डायल न करें; सभी फॉरवर्डिंग हटाने हेतु ##002# डायल करें और चक्षु / 1930 पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'தெரியாதவர்களுக்காக *21*/*401* டயல் செய்யாதீர்கள்; ##002# மூலம் அழைப்புத் திருப்பலை நீக்கி சக்ஷு / 1930-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'CERT-In / TRAI',
        label: { en: 'CERT-In & TRAI Alert on *21* / *401# USSD Call-Forwarding OTP Frauds', hi: '*21* / *401# कॉल फॉरवर्डिंग OTP ठगी पर CERT-In व TRAI चेतावनी', /* [TRANSLATOR_CHECK] */ ta: '*21* / *401# அழைப்புத் திருப்பல் OTP மோசடி குறித்து CERT-In & TRAI எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  {
    id: 'scn_18_trai_ivr_block',
    level: 6,
    learningObjective: {
      en: 'Hang up on fake TRAI/DoT automated "Press 9 — SIM disconnect" calls and check sancharsaathi.gov.in.',
      hi: '"2 घंटे में SIM बंद — 9 दबाएँ" वाली नकली TRAI/DoT कॉल काट देना और sancharsaathi.gov.in पर जाँच करना।', /* [TRANSLATOR_CHECK] */
      ta: '"2 மணி நேரத்தில் SIM முடக்கம் — 9 அழுத்தவும்" என்ற போலி TRAI/DoT அழைப்பைத் துண்டித்து sancharsaathi.gov.in-ல் சரிபார்த்தல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '5.3',
    channel: 'call',
    deviceVariants: {
      android: { contextLabel: 'Automated IVR Phone Call', headerTitle: 'Incoming Call' },
      iphone: { contextLabel: 'iPhone Incoming IVR Call', headerTitle: 'Incoming Call' },
      tablet: { contextLabel: 'Wi-Fi Call Alert', headerTitle: 'Voice Call' },
      laptop: { contextLabel: 'Desk Phone / VoIP Alert', headerTitle: 'Incoming Call' }
    },
    base: {
      brand: 'TRAI Compliance Desk',
      offer: { en: 'Mobile number disconnecting in 2 hours due to illegal SMS', hi: 'अवैध SMS के कारण 2 घंटे में आपका नंबर बंद होने वाला है', /* [TRANSLATOR_CHECK] */ ta: 'சட்டவிரோத SMS காரணமாக 2 மணி நேரத்தில் உங்கள் எண் துண்டிக்கப்படும்' /* [TRANSLATOR_CHECK] */ },
      url: 'sancharsaathi.gov.in',
      amount: '₹25,000',
      sender: '+91 88401 19002 (Automated IVR)',
      person: { en: 'TRAI / DoT Vigilance', hi: 'TRAI / DoT सतर्कता', /* [TRANSLATOR_CHECK] */ ta: 'TRAI / DoT கண்காணிப்புப் பிரிவு' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'DoT Enforcement Wing',
      offer: { en: 'SIM registered on your Aadhaar used in scam; suspension today', hi: 'आपके आधार से जुड़े SIM पर फ्रॉड केस; आज नंबर बंद होगा', /* [TRANSLATOR_CHECK] */ ta: 'உங்கள் ஆதார் SIM மோசடியில் சிக்கியுள்ளது; இன்று முடக்கப்படும்' /* [TRANSLATOR_CHECK] */ },
      url: 'sancharsaathi.gov.in',
      amount: '₹40,000',
      sender: '+91 77910 30018 (Robocall)',
      person: { en: 'Telecom Officer Rakesh', hi: 'टेलीकॉम अधिकारी राकेश', /* [TRANSLATOR_CHECK] */ ta: 'தொலைத்தொடர்பு அதிகாரி ராகேஷ்' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's18_ivr',
    steps: {
      s18_ivr: {
        uiType: 'trai_ivr_call',
        prompt: {
          en: 'An automated voice call claims: "{{offer}}. Press 9 immediately to speak with {{person}}." What do you do?',
          hi: 'एक रिकॉर्डेड कॉल कहती है: "{{offer}}। {{person}} से बात करने के लिए अभी 9 दबाएँ।" आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'தானியங்கி அழைப்பு கூறுகிறது: "{{offer}}. {{person}}-உடன் பேச உடனே 9 அழுத்தவும்." என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_18_ivr',
            flagId: 'rf_18_ivr_threat',
            label: { en: 'TRAI / DoT Never Makes Disconnection Calls', hi: 'TRAI / DoT ऐसी कॉल कभी नहीं करता', /* [TRANSLATOR_CHECK] */ ta: 'TRAI / DoT ஒருபோதும் இப்படி அழைக்காது' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'TRAI and DoT officially confirm they never call citizens threatening number deactivation over IVR.',
              hi: 'TRAI और दूरसंचार विभाग स्पष्ट कर चुके हैं कि वे कभी IVR कॉल से नंबर बंद करने की धमकी नहीं देते।', /* [TRANSLATOR_CHECK] */
              ta: 'TRAI மற்றும் DoT ஒருபோதும் IVR அழைப்பு மூலம் எண் துண்டிப்பு மிரட்டல் விடுவதில்லை.' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_18_press9',
            flagId: 'rf_18_press_nine',
            label: { en: '"Press 9" Connects to Live Scammer', hi: '"9 दबाएँ" असली ठग से जोड़ता है', /* [TRANSLATOR_CHECK] */ ta: '"9 அழுத்துவது" மோசடியாளரிடம் இணைக்கும்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Pressing 9 routes you to an impersonator who demands Aadhaar/bank clearance or triggers a Digital Arrest threat.',
              hi: '9 दबाते ही कॉल नकली पुलिस या अधिकारी के पास जाती है जो आधार, बैंक विवरण या पैसे माँगते हैं।', /* [TRANSLATOR_CHECK] */
              ta: '9 அழுத்தினால் போலி அதிகாரி உங்கள் ஆதார் மற்றும் வங்கி விவரங்களைப் பறிக்க முயல்வார்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c18_press9',
            label: { en: 'Press 9 to clarify that you have not sent any illegal SMS', hi: 'सफाई देने के लिए 9 दबाएँ कि आपने कोई गलत SMS नहीं भेजा', /* [TRANSLATOR_CHECK] */ ta: 'நான் தவறு செய்யவில்லை எனத் தெரிவிக்க 9 அழுத்தவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's18_officer'
          },
          {
            id: 'c18_hangup_check',
            label: { en: 'Hang up without pressing any key, check SIMs at {{url}}, and report {{sender}} on Chakshu', hi: 'बिना कोई बटन दबाए कॉल काटें, {{url}} पर अपने SIM जाँचें और {{sender}} की रिपोर्ट चक्षु पर करें', /* [TRANSLATOR_CHECK] */ ta: 'எந்த எண்ணையும் அழுத்தாமல் அழைப்பைத் துண்டித்து, {{url}}-ல் உங்கள் SIM-களைச் சரிபார்த்து சக்ஷுவில் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's18_ivr',
              summary: {
                en: 'Spot on! Hanging up without pressing 9 and checking Sanchar Saathi stops TRAI impersonation scams at step zero.',
                hi: 'बिलकुल सही! 9 दबाए बिना कॉल काटने और संचार साथी पर जाँच करने से आप इस जाल से पूरी तरह बचे रहे।', /* [TRANSLATOR_CHECK] */
                ta: 'மிகச் சரி! 9 அழுத்தாமல் துண்டித்து Sanchar Saathi-ல் சரிபார்த்தது உங்களை முழுமையாகக் காத்தது.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c18_hangup',
            label: { en: 'Disconnect the call immediately and ignore it', hi: 'तुरंत कॉल काट दें और अनदेखा करें', /* [TRANSLATOR_CHECK] */ ta: 'உடனே அழைப்பைத் துண்டித்துப் புறக்கணிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's18_ivr',
              summary: {
                en: 'Good move — disconnecting kept you safe! Remember you can verify all SIMs in your name at {{url}} and report robocalls on Chakshu.',
                hi: 'अच्छा कदम — कॉल काटना सुरक्षित था! {{url}} पर अपने नाम के SIM जाँचना और चक्षु पर रिपोर्ट करना और मजबूत आदत है।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல முடிவு! {{url}}-ல் உங்கள் பெயரில் உள்ள SIM எண்களைச் சரிபார்த்து சக்ஷுவில் புகாரளிப்பது இன்னும் சிறந்தது.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s18_officer: {
        uiType: 'trai_officer_chat',
        prompt: {
          en: 'After pressing 9, {{person}} claims an unauthorized SIM in your name is linked to fraud and asks for your Aadhaar photo + {{amount}} clearance bond. What now?',
          hi: '9 दबाने पर {{person}} कहते हैं कि आपके नाम का दूसरा SIM फ्रॉड में पकड़ा गया है और आधार फोटो व {{amount}} क्लीयरेंस बॉन्ड माँगते हैं। अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '9 அழுத்திய பின் {{person}} உங்கள் பெயரில் போலி SIM உள்ளதாகக் கூறி ஆதார் புகைப்படமும் {{amount}} பிணைத் தொகையும் கேட்கிறார். என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_18_officer',
            flagId: 'rf_18_fake_badge',
            label: { en: 'Fake Telecom Clearance Demand', hi: 'नकली क्लीयरेंस और आधार की माँग', /* [TRANSLATOR_CHECK] */ ta: 'போலி அனுமதித் தொகை & ஆதார் கோரிக்கை' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Only YOU can view or flag SIMs on {{url}} (Sanchar Saathi) — real authorities never charge clearance bonds.',
              hi: 'आपके नाम के SIM आप स्वयं {{url}} (संचार साथी) पर देख सकते हैं — कोई अधिकारी क्लीयरेंस फीस नहीं माँगता।', /* [TRANSLATOR_CHECK] */
              ta: '{{url}} (Sanchar Saathi)-ல் நீங்களே உங்கள் பெயர் SIM-களைப் பார்க்கலாம்; எந்த அதிகாரியும் பணம் கேட்க மாட்டார்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c18_pay',
            label: { en: 'Send Aadhaar photo and {{amount}} so your main SIM isn’t blocked', hi: 'मुख्य SIM बचाने के लिए आधार फोटो और {{amount}} भेज दें', /* [TRANSLATOR_CHECK] */ ta: 'உங்கள் SIM முடங்காமல் இருக்க ஆதார் & {{amount}} அனுப்பவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's18_officer',
              summary: {
                en: 'Uh oh — they stole both money and your Aadhaar photo! TRAI never cuts numbers like this. Let’s practice spotting IVR bluffs again later.',
                hi: 'ओह! उन्होंने पैसे और आधार दोनों ले लिए! TRAI कभी इस तरह नंबर बंद नहीं करता। यह पैटर्न बाद में फिर आएगा।', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ! பணத்தையும் ஆதாரையும் பறிகொடுத்துவிட்டீர்கள்! TRAI ஒருபோதும் இப்படிச் செய்வதில்லை.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c18_disconnect',
            label: { en: 'Hang up immediately and block {{sender}}', hi: 'तुरंत कॉल काटें और {{sender}} को ब्लॉक करें', /* [TRANSLATOR_CHECK] */ ta: 'உடனே அழைப்பைத் துண்டித்து {{sender}}-ஐத் தடுக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's18_officer',
              summary: {
                en: 'Good recovery! Ending the call before sending ID/money kept you safe. Also report on Chakshu / 1930 and verify SIMs on {{url}}.',
                hi: 'अच्छा बचाव! जानकारी देने से पहले कॉल काट दिया। {{url}} पर SIM जाँचें और चक्षु पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல மீட்சி! விவரம் தருமுன் அழைப்பைத் துண்டித்துவிட்டீர்கள். சக்ஷு / {{url}}-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c18_report',
            label: { en: 'Hang up, verify SIMs only via {{url}}, and report {{sender}} on Chakshu / cybercrime.gov.in', hi: 'कॉल काटें, केवल {{url}} पर SIM जाँचें और {{sender}} की रिपोर्ट चक्षु / cybercrime.gov.in पर करें', /* [TRANSLATOR_CHECK] */ ta: 'அழைப்பைத் துண்டித்து, {{url}}-ல் SIM சரிபார்த்து, சக்ஷு / cybercrime.gov.in-ல் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's18_officer',
              summary: {
                en: 'Excellent! Disconnecting and checking your official Sanchar Saathi dashboard completely neutralizes TRAI impersonators.',
                hi: 'शानदार! कॉल काटकर आधिकारिक संचार साथी पोर्टल जाँचना और रिपोर्ट करना सबसे सही तरीका है।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறப்பு! அழைப்பைத் துண்டித்து அதிகாரப்பூர்வ Sanchar Saathi தளத்தில் சரிபார்த்தது மிகச் சிறந்த பாதுகாப்பு.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_18_ivr_threat',
        stepId: 's18_ivr',
        regionKey: 'rf_18_ivr_threat',
        fallbackRegion: { top: 18, left: 6, width: 88, height: 28 },
        title: { en: 'Automated "2-Hour Disconnection" Threat', hi: '"2 घंटे में नंबर बंद" की रिकॉर्डेड धमकी', /* [TRANSLATOR_CHECK] */ ta: '"2 மணி நேரத்தில் எண் துண்டிப்பு" மிரட்டல்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'TRAI and DoT never run automated panic calls demanding action within hours.',
          hi: 'TRAI या दूरसंचार विभाग कभी ऐसी ऑटोमेटेड धमकी भरी कॉल नहीं करते।', /* [TRANSLATOR_CHECK] */
          ta: 'TRAI மற்றும் DoT ஒருபோதும் இத்தகைய தானியங்கி மிரட்டல் அழைப்புகளைச் செய்வதில்லை.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_18_press_nine',
        stepId: 's18_ivr',
        regionKey: 'rf_18_press_nine',
        fallbackRegion: { top: 52, left: 6, width: 88, height: 26 },
        title: { en: '"Press 9" Escalation Trigger', hi: '"9 दबाएँ" का जाल', /* [TRANSLATOR_CHECK] */ ta: '"9 அழுத்தவும்" என்ற பொறி' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Robocalls filter anxious victims using "Press 9" to hand them over to human scammers.',
          hi: 'रोबोकॉल "9 दबाएँ" के ज़रिए घबराए लोगों को सीधे ठगों से जोड़ती हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'பதற்றமடைந்தவர்களை மோசடியாளர்களிடம் இணைக்கவே "9 அழுத்தவும்" எனக் கேட்கிறார்கள்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_18_fake_badge',
        stepId: 's18_officer',
        regionKey: 'rf_18_fake_badge',
        fallbackRegion: { top: 28, left: 6, width: 88, height: 40 },
        title: { en: 'Demanding Aadhaar + Clearance Money', hi: 'आधार फोटो व क्लीयरेंस पैसे की माँग', /* [TRANSLATOR_CHECK] */ ta: 'ஆதார் & அனுமதிப் பணம் கோருவது' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'To verify SIM cards in your name safely, visit {{url}} (Sanchar Saathi) yourself.',
          hi: 'अपने नाम के SIM जाँचने का एकमात्र सही तरीका स्वयं {{url}} (संचार साथी) देखना है।', /* [TRANSLATOR_CHECK] */
          ta: 'உங்கள் பெயரில் உள்ள SIM-களை அறிய {{url}} (Sanchar Saathi)-ஐ நீங்களே பார்க்கவும்.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Robocall threatening SIM cut-off within 2 hours.', hi: '2 घंटे में SIM बंद करने की रोबोकॉल धमकी।', /* [TRANSLATOR_CHECK] */ ta: '2 மணி நேரத்தில் SIM துண்டிக்கப்படும் என்ற மிரட்டல்.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Prompting "Press 9" to transfer to a fake officer.', hi: 'नकली अधिकारी से जुड़ने के लिए "9 दबाने" को कहना।', /* [TRANSLATOR_CHECK] */ ta: 'போலி அதிகாரியிடம் பேச "9 அழுத்த"ச் சொல்வது.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Asking for Aadhaar copy and {{amount}} clearance bond.', hi: 'आधार कॉपी और {{amount}} क्लीयरेंस राशि माँगना।', /* [TRANSLATOR_CHECK] */ ta: 'ஆதார் நகலும் {{amount}} பிணைத் தொகையும் கேட்பது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Hang up on fake TRAI/DoT calls without pressing keys; check all SIMs under your Aadhaar at sancharsaathi.gov.in and report on Chakshu.',
        hi: 'नकली TRAI/DoT कॉल बिना बटन दबाए काटें; sancharsaathi.gov.in पर अपने SIM जाँचें और चक्षु पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'போலி TRAI/DoT அழைப்புகளைத் துண்டியுங்கள்; sancharsaathi.gov.in-ல் உங்கள் SIM-களைச் சரிபார்த்து சக்ஷுவில் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'TRAI / PIB',
        label: { en: 'TRAI & DoT Sanchar Saathi Advisory Against Fake SIM-Block Robocalls', hi: 'नकली SIM-ब्लॉक रोबोकॉल पर TRAI व DoT संचार साथी परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'போலி SIM-துண்டிப்பு அழைப்புகள் குறித்த TRAI & Sanchar Saathi எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  // ---------------- LEVEL 7: SIM SWAPS, REFUNDS & MANDATES ----------------
  {
    id: 'scn_19_esim_sim_swap',
    level: 7,
    learningObjective: {
      en: 'Respond immediately when SMS eSIM prompts are followed by sudden "No Service" signal loss (SIM swap).',
      hi: 'eSIM लिंक के बाद अचानक फोन में "No Service" (नेटवर्क गायब) होने पर तुरंत SIM स्वैप पहचानकर बैंक/टेलीकॉम लॉक करना।', /* [TRANSLATOR_CHECK] */
      ta: 'eSIM செய்தியைத் தொடர்ந்து திடீரென "No Service" (சிக்னல் இழப்பு) ஏற்பட்டால் உடனே SIM மாற்ற மோசடியைத் தடுத்தல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '6.1',
    channel: 'sms',
    deviceVariants: {
      android: { contextLabel: 'Android Network & SMS Alert', headerTitle: 'No Service!' },
      iphone: { contextLabel: 'iPhone Carrier Alert', headerTitle: 'No Service!' },
      tablet: { contextLabel: 'Paired Phone SIM Alert', headerTitle: 'SIM Alert' },
      laptop: { contextLabel: 'Email + Phone Status Alert', headerTitle: 'Phone Alert' }
    },
    base: {
      brand: 'AirTelMax Care',
      offer: { en: 'Urgent 5G eSIM Migration Request #ES-992', hi: 'तत्काल 5G eSIM माइग्रेशन अनुरोध #ES-992', /* [TRANSLATOR_CHECK] */ ta: 'அவசர 5G eSIM மாற்றக் கோரிக்கை #ES-992' /* [TRANSLATOR_CHECK] */ },
      url: 'airtelmax-esim-kyc.in/confirm',
      amount: '₹95,000',
      sender: 'JM-5GUPGR',
      person: { en: 'SIM Swap Protection', hi: 'SIM स्वैप सुरक्षा', /* [TRANSLATOR_CHECK] */ ta: 'SIM மாற்றப் பாதுகாப்பு' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'JioNet Plus',
      offer: { en: 'Complete eSIM KYC or SIM suspends midnight', hi: 'eSIM KYC पूरा करें अन्यथा मध्यरात्रि SIM बंद', /* [TRANSLATOR_CHECK] */ ta: 'eSIM KYC முடிக்கவும் இல்லையெனில் நள்ளிரவு SIM முடங்கும்' /* [TRANSLATOR_CHECK] */ },
      url: 'jionet-sim-verify.com/port',
      amount: '₹1,10,000',
      sender: '+91 93400 77812',
      person: { en: 'Duplicate SIM Alert', hi: 'डुप्लीकेट SIM अलर्ट', /* [TRANSLATOR_CHECK] */ ta: 'நகல் SIM எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's19_sms',
    steps: {
      s19_sms: {
        uiType: 'esim_upgrade_sms',
        prompt: {
          en: 'An SMS from {{sender}} urges: "{{offer}} — verify or activate on {{url}}". You never requested an eSIM. What do you do?',
          hi: '{{sender}} से SMS आया: "{{offer}} — {{url}} पर सत्यापित करें"। आपने कोई eSIM अनुरोध नहीं किया था। क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{sender}}-லிருந்து "{{offer}} — {{url}}-ல் உறுதிப்படுத்தவும்" என SMS வருகிறது. நீங்கள் கேட்கவே இல்லை. என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_19_link',
            flagId: 'rf_19_esim_link',
            label: { en: 'Unsolicited eSIM Activation URL', hi: 'अनचाहा eSIM सक्रियण लिंक', /* [TRANSLATOR_CHECK] */ ta: 'கோரப்படாத eSIM செயல்படுத்தும் இணைப்பு' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Attackers trigger an eSIM/duplicate-SIM request using leaked personal data and push "{{url}}" to steal approval.',
              hi: 'ठग आपकी लीक जानकारी से नया eSIM अनुरोध डालते हैं और मंज़ूरी लेने को "{{url}}" भेजते हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'உங்கள் தகவல்களை வைத்துப் போலி eSIM கோரிக்கை அனுப்பி "{{url}}" வழியாக ஒப்புதல் பெற முயல்கிறார்கள்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c19_tap',
            label: { en: 'Tap {{url}} to reject or check the request quickly', hi: 'अनुरोध जाँचने या रद्द करने के लिए {{url}} पर टैप करें', /* [TRANSLATOR_CHECK] */ ta: 'கோரிக்கையை ரத்து செய்ய {{url}}-ஐத் தட்டவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's19_nosignal'
          },
          {
            id: 'c19_call_carrier',
            label: { en: 'Do not tap! Call official {{brand}} care from another line to cancel unauthorized eSIM swap & alert bank', hi: 'टैप न करें! आधिकारिक {{brand}} कस्टमर केयर पर कॉल कर अनधिकृत eSIM रद्द कराएँ और बैंक को सचेत करें', /* [TRANSLATOR_CHECK] */ ta: 'தட்டாமல் அதிகாரப்பூர்வ {{brand}} சேவைக்கு அழைத்து eSIM கோரிக்கையை ரத்து செய்து வங்கியையும் எச்சரிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's19_sms',
              summary: {
                en: 'Rapid defence! Calling your telecom operator directly kills a fraudulent SIM/eSIM port before attackers ever receive your OTPs.',
                hi: 'तेज़ बचाव! सीधे कंपनी से संपर्क करने से ठगों के पास OTP जाने से पहले ही डुप्लीकेट SIM प्रक्रिया रुक गई।', /* [TRANSLATOR_CHECK] */
                ta: 'விரைவான தற்காப்பு! நேரடியாகத் தொலைத்தொடர்பு நிறுவனத்திற்கு அழைத்தது போலி eSIM மாற்றத்தைத் தடுத்தது.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c19_ignore',
            label: { en: 'Delete the SMS without replying', hi: 'बिना जवाब दिए SMS हटा दें', /* [TRANSLATOR_CHECK] */ ta: 'பதிலளிக்காமல் SMS-ஐ நீக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's19_sms',
              summary: {
                en: 'Good instinct — ignoring stopped the phishing form. If an actual eSIM request was initiated in the background, alerting {{brand}} care directly ensures it is blocked.',
                hi: 'अच्छी सूझबूझ! आपने लिंक नहीं खोला। यदि ठगों ने पहले से अनुरोध डाला हो तो {{brand}} से पुष्टि करना और बेहतर रहता है।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல விழிப்புணர்வு! இணைப்பைத் தட்டவில்லை. ஆனாலும் {{brand}}-ஐத் தொடர்பு கொண்டு கோரிக்கையைத் தடுப்பது இன்னும் சிறந்தது.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s19_nosignal: {
        uiType: 'sim_no_service',
        prompt: {
          en: 'Your phone suddenly drops to "No Service / Emergency Calls Only" in a strong-signal zone, while Wi-Fi shows bank OTP emails! What do you do right now?',
          hi: 'अच्छे नेटवर्क क्षेत्र में अचानक फोन में "No Service" आ जाता है, जबकि Wi-Fi पर बैंक के OTP ईमेल आ रहे हैं! तुरंत क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'நல்ல சிக்னல் இடத்தில் திடீரென "No Service" ஆகிவிட்டது; Wi-Fi-யில் வங்கி OTP மின்னஞ்சல்கள் வருகின்றன! உடனே என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_19_nosig',
            flagId: 'rf_19_no_signal',
            label: { en: 'Sudden "No Service" Signal Drop', hi: 'अचानक नेटवर्क गायब होना (No Service)', /* [TRANSLATOR_CHECK] */ ta: 'திடீர் "No Service" சிக்னல் இழப்பு' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'When an attacker activates a swapped SIM/eSIM, your physical SIM shuts down to "No Service" instantly!',
              hi: 'ठग के पास नया SIM/eSIM चालू होते ही आपका असली SIM तुरंत "No Service" हो जाता है!', /* [TRANSLATOR_CHECK] */
              ta: 'மோசடியாளர் புதிய SIM/eSIM-ஐ இயக்கியவுடன் உங்கள் போன் சிக்னல் உடனே "No Service" ஆகிவிடும்!' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_19_drain',
            flagId: 'rf_19_alert_drain',
            label: { en: 'Bank Alerts Without Mobile Signal', hi: 'नेटवर्क के बिना बैंक ईमेल अलर्ट', /* [TRANSLATOR_CHECK] */ ta: 'சிக்னல் இல்லாதபோது வங்கி மின்னஞ்சல் எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Attackers now receive all SMS OTPs on their duplicate SIM to attempt {{amount}} debits.',
              hi: 'अब आपके सारे SMS OTP ठग के SIM पर जा रहे हैं और वह {{amount}} निकालने की कोशिश कर रहा है!', /* [TRANSLATOR_CHECK] */
              ta: 'இப்போது உங்கள் SMS OTP-கள் அனைத்தும் மோசடியாளரின் SIM-க்குச் செல்கின்றன!' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c19_wait',
            label: { en: 'Restart the phone and wait till tomorrow morning to visit the SIM store', hi: 'फोन रीस्टार्ट करें और कल सुबह SIM स्टोर जाने का इंतज़ार करें', /* [TRANSLATOR_CHECK] */ ta: 'போனை ரீஸ்டார்ட் செய்துவிட்டு நாளை காலை கடைக்குப் போகக் காத்திருக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's19_nosignal',
              summary: {
                en: 'Uh oh — waiting overnight gives SIM-swap fraudsters hours to drain {{amount}} using intercepted OTPs! Act within minutes on sudden No Service.',
                hi: 'ओह! सुबह तक इंतज़ार करने से ठगों को OTP से {{amount}} निकालने का पूरा समय मिल जाता है! तुरंत कार्रवाई करें।', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ! காலை வரை காத்திருந்தால் மோசடியாளர்கள் OTP மூலம் {{amount}} எடுத்துவிடுவார்கள்!' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c19_disable_bank',
            label: { en: 'Use another phone to call bank & freeze UPI/cards immediately', hi: 'दूसरे फोन से बैंक को कॉल कर तुरंत UPI/कार्ड ब्लॉक करवाएँ', /* [TRANSLATOR_CHECK] */ ta: 'மற்றொரு போனிலிருந்து வங்கிக்கு அழைத்து UPI/கார்டை உடனே முடக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's19_nosignal',
              summary: {
                en: 'Quick thinking! Freezing bank access stops the drain. Also immediately call {{brand}} to block the swapped SIM and dial 1930 / file at cybercrime.gov.in.',
                hi: 'तेज़ कदम! बैंक खाता रोककर पैसा बचा लिया। तुरंत {{brand}} को भी कॉल कर नकली SIM बंद करवाएँ और 1930 पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
                ta: 'விரைவான செயல்! வங்கியை முடக்கியது நன்று; கூடவே {{brand}}-க்கு அழைத்து போலி SIM-ஐயும் நிறுத்தி 1930-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c19_full_lockdown',
            label: { en: 'On another phone immediately freeze bank/UPI, kill swapped SIM with {{brand}}, and call 1930', hi: 'दूसरे फोन से तुरंत बैंक/UPI फ्रीज़ करें, {{brand}} से नकली SIM बंद कराएँ और 1930 पर कॉल करें', /* [TRANSLATOR_CHECK] */ ta: 'மற்றொரு போனில் உடனே வங்கி/UPI முடக்கி, {{brand}} SIM-ஐ நிறுத்தி, 1930-க்கு அழைக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's19_nosignal',
              summary: {
                en: 'Gold-standard emergency response! Simultaneous bank freeze + carrier SIM lock + 1930 alert saves accounts during active SIM swaps.',
                hi: 'सर्वोत्तम आपातकालीन कदम! बैंक फ्रीज़, SIM ब्लॉक और 1930 कॉल एक साथ करने से SIM स्वैप हमला तुरंत विफल होता है।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த அவசர நடவடிக்கை! வங்கி முடக்கம், SIM நிறுத்தம் மற்றும் 1930 புகார் ஒரே நேரத்தில் கணக்கைக் காக்கும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_19_esim_link',
        stepId: 's19_sms',
        regionKey: 'rf_19_esim_link',
        fallbackRegion: { top: 34, left: 6, width: 88, height: 28 },
        title: { en: 'Unsolicited eSIM Link "{{url}}"', hi: 'अनचाहा eSIM लिंक "{{url}}"', /* [TRANSLATOR_CHECK] */ ta: 'கோரப்படாத eSIM இணைப்பு "{{url}}"' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Never confirm or reject eSIM migrations via unknown links; check directly in your official telecom app.',
          hi: 'कभी किसी SMS लिंक से eSIM सत्यापित न करें; केवल कंपनी के आधिकारिक ऐप या कस्टमर केयर का उपयोग करें।', /* [TRANSLATOR_CHECK] */
          ta: 'எந்த SMS இணைப்பு வழியாகவும் eSIM உறுதிப்படுத்தாதீர்கள்; அதிகாரப்பூர்வ செயலியில் சரிபார்க்கவும்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_19_no_signal',
        stepId: 's19_nosignal',
        regionKey: 'rf_19_no_signal',
        fallbackRegion: { top: 10, left: 6, width: 88, height: 26 },
        title: { en: 'Sudden "No Service" When Signal Should Be Full', hi: 'अचानक "No Service" आना SIM स्वैप का संकेत', /* [TRANSLATOR_CHECK] */ ta: 'திடீர் "No Service" SIM மாற்ற அறிகுறி' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Unexplained zero signal alongside unexpected eSIM/KYC alerts indicates another SIM took over your number.',
          hi: 'बिना कारण नेटवर्क गायब होना बताता है कि आपका नंबर किसी दूसरे SIM पर चालू हो गया है।', /* [TRANSLATOR_CHECK] */
          ta: 'காரணமின்றி சிக்னல் போவது உங்கள் எண் வேறொரு SIM-க்கு மாற்றப்பட்டதைக் குறிக்கலாம்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_19_alert_drain',
        stepId: 's19_nosignal',
        regionKey: 'rf_19_alert_drain',
        fallbackRegion: { top: 44, left: 6, width: 88, height: 30 },
        title: { en: 'Bank OTP Alerts Arriving While SIM Is Dead', hi: 'SIM बंद होने पर बैंक OTP ईमेल आना', /* [TRANSLATOR_CHECK] */ ta: 'SIM செயலற்ற நிலையில் வங்கி OTP மின்னஞ்சல்கள் வருவது' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Wait till morning = empty account. Freeze bank & call 1930 immediately from another line.',
          hi: 'सुबह तक इंतज़ार न करें; तुरंत दूसरे फोन से बैंक, टेलीकॉम और 1930 पर कॉल करें।', /* [TRANSLATOR_CHECK] */
          ta: 'காலை வரை காத்திருக்காமல் உடனே வங்கி, தொலைத்தொடர்பு மற்றும் 1930-ஐத் தொடர்பு கொள்ளவும்.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Unsolicited eSIM migration SMS with external URL "{{url}}".', hi: 'बाहरी लिंक "{{url}}" के साथ अनचाहा eSIM संदेश।', /* [TRANSLATOR_CHECK] */ ta: '"{{url}}" இணைப்புடன் கோரப்படாத eSIM செய்தி.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Sudden "No Service" drop paired with unexpected bank OTP emails.', hi: 'अचानक "No Service" और साथ में बैंक OTP ईमेल आना।', /* [TRANSLATOR_CHECK] */ ta: 'திடீர் "No Service" மற்றும் வங்கி OTP மின்னஞ்சல்கள்.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Never approve unexpected eSIM links; if your SIM suddenly goes "No Service", immediately use another phone to freeze bank/UPI, call your carrier & call 1930.',
        hi: 'अनचाहे eSIM लिंक न खोलें; अचानक "No Service" दिखे तो तुरंत दूसरे फोन से बैंक फ्रीज़ करें, कंपनी को कॉल करें और 1930 डायल करें।', /* [TRANSLATOR_CHECK] */
        ta: 'கோரப்படாத eSIM இணைப்புகளைத் தட்டாதீர்கள்; திடீர் "No Service" ஏற்பட்டால் உடனே வங்கி, சேவை நிறுவனம் & 1930-ஐ அழைக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'CERT-In / RBI',
        label: { en: 'CERT-In & RBI Advisory on SIM Swap & Unsolicited eSIM Takeovers', hi: 'SIM स्वैप व अनचाहे eSIM हाईजैक पर CERT-In व RBI परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'SIM மாற்றம் & போலி eSIM திருட்டு குறித்த CERT-In & RBI எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  {
    id: 'scn_20_wrong_upi_transfer',
    level: 7,
    learningObjective: {
      en: 'Verify actual bank passbook balances before responding to "Wrong UPI Transfer — send it back" calls.',
      hi: '"गलती से UPI आ गए, तुरंत लौटाएँ" वाली कॉल पर भरोसा करने से पहले बैंक ऐप का असली बैलेंस जाँचना।', /* [TRANSLATOR_CHECK] */
      ta: '"தவறுதலாக UPI அனுப்பிவிட்டேன், திருப்பி அனுப்புங்கள்" என்ற அழைப்பில் வங்கிப் பதிவைச் சரிபார்த்தே முடிவெடுத்தல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '6.2',
    channel: 'sms',
    deviceVariants: {
      android: { contextLabel: 'Fake Bank SMS + Caller', headerTitle: 'SMS & Call' },
      iphone: { contextLabel: 'iPhone SMS + Caller', headerTitle: 'Messages & Call' },
      tablet: { contextLabel: 'Tablet Banking & SMS', headerTitle: 'UPI & SMS' },
      laptop: { contextLabel: 'Phone SMS + NetBanking', headerTitle: 'Bank & SMS' }
    },
    base: {
      brand: 'QuickBank',
      offer: { en: 'Credited INR 3,500.00 via UPI Ref 502199', hi: 'आपके खाते में INR 3,500.00 जमा हुए Ref 502199', /* [TRANSLATOR_CHECK] */ ta: 'உங்கள் கணக்கில் INR 3,500.00 வரவு வைக்கப்பட்டது Ref 502199' /* [TRANSLATOR_CHECK] */ },
      url: 'return-urgent@okicici',
      amount: '₹3,500',
      sender: '+91 96502 11904 (Stranger)',
      person: { en: 'Panicked Caller: "My mother is in hospital, send back now!"', hi: 'घबराया कॉलर: "माँ अस्पताल में हैं, तुरंत वापस भेजो!"', /* [TRANSLATOR_CHECK] */ ta: 'பதற்ற அழைப்பு: "அம்மா மருத்துவமனையில் உள்ளார், உடனே திருப்பி அனுப்புங்கள்!"' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'MetroTrust Bank',
      offer: { en: 'A/C XX81 credited INR 6,200.00 Ref 882011', hi: 'खाता XX81 में INR 6,200.00 जमा Ref 882011', /* [TRANSLATOR_CHECK] */ ta: 'கணக்கு XX81-ல் INR 6,200.00 வரவு Ref 882011' /* [TRANSLATOR_CHECK] */ },
      url: 'refund-help99@ybl',
      amount: '₹6,200',
      sender: '+91 81044 67210 (Caller)',
      person: { en: 'Emotional Caller: "Rent money sent by mistake!"', hi: 'कॉलर: "किराये का पैसा गलती से चला गया, लौटा दो!"', /* [TRANSLATOR_CHECK] */ ta: 'அழைப்பு: "வாடகைப் பணம் தவறுதலாகச் சென்றுவிட்டது!"' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's20_sms',
    steps: {
      s20_sms: {
        uiType: 'wrong_upi_sms',
        prompt: {
          en: 'An SMS from {{sender}} reads "{{offer}}". Seconds later they call crying: "{{person}} — scan/pay {{url}}". What do you do first?',
          hi: '{{sender}} से SMS आया "{{offer}}" और तुरंत कॉल आता है: "{{person}} — {{url}} पर लौटा दें"। आप सबसे पहले क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{sender}}-லிருந்து "{{offer}}" என SMS வருகிறது. உடனே அழைத்து "{{person}} — {{url}}-க்கு அனுப்புங்கள்" என்கிறார்கள். முதலில் என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_20_sms',
            flagId: 'rf_20_spoof_credit',
            label: { en: 'Credit SMS From Personal Mobile', hi: 'निजी मोबाइल नंबर से आया बैंक SMS', /* [TRANSLATOR_CHECK] */ ta: 'தனிப்பட்ட எண்ணிலிருந்து வந்த வங்கி SMS' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Real bank alerts come from official headers (e.g., VM-QKBANK), NEVER from a 10-digit personal mobile {{sender}}!',
              hi: 'असली बैंक अलर्ट आधिकारिक हेडर से आते हैं, कभी किसी 10-अंकीय निजी नंबर {{sender}} से नहीं!', /* [TRANSLATOR_CHECK] */
              ta: 'உண்மையான வங்கி அறிவிப்புகள் அதிகாரப்பூர்வ தலைப்பில் வரும்; தனிநபர் எண் {{sender}}-லிருந்து அல்ல!' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_20_panic',
            flagId: 'rf_20_panic_refund',
            label: { en: 'Emotional Pressure to Pay Fast', hi: 'जल्दी वापस भेजने का भावनात्मक दबाव', /* [TRANSLATOR_CHECK] */ ta: 'உடனே பணம் அனுப்ப உணர்ச்சி அழுத்தம்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Scammers manufacture medical or rent emergencies so you send {{amount}} before checking your actual bank passbook.',
              hi: 'ठग बीमारी या किराये की भावुक कहानी बनाकर आपको असली बैंक बैलेंस देखे बिना {{amount}} भेजने पर मजबूर करते हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'நீங்கள் வங்கிப் பதிவைச் சரிபார்க்கும் முன் {{amount}} அனுப்ப வைக்க அவசரக் கதைகள் சொல்லப்படுகின்றன.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c20_open_app',
            label: { en: 'Wait — open your actual {{brand}} / UPI app passbook first to see if {{amount}} truly arrived', hi: 'रुकें — पहले अपने असली {{brand}} / UPI ऐप की पासबुक में जाँचें कि क्या {{amount}} सच में आए हैं', /* [TRANSLATOR_CHECK] */ ta: 'நிறுத்துங்கள் — முதலில் உங்கள் {{brand}} / UPI செயலியில் {{amount}} உண்மையில் வந்ததா எனப் பார்க்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: 's20_passbook'
          },
          {
            id: 'c20_tell_bank_route',
            label: { en: 'Tell them to raise an official wrong-credit dispute with their bank & report {{sender}} on Chakshu', hi: 'उनसे अपने बैंक में आधिकारिक गलत-क्रेडिट शिकायत दर्ज करने कहें और {{sender}} को चक्षु पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'வங்கி வழியாக முறைப்படி கோரச் சொல்லி, {{sender}}-ஐ சக்ஷுவில் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's20_sms',
              summary: {
                en: 'Textbook UPI defence! Never refund a stranger via QR/UPI directly — even if real money arrives later, let banks process wrong-credit reversals formally.',
                hi: 'बिलकुल सही तरीका! अनजान व्यक्ति को कभी सीधे UPI वापस न करें — बैंक की आधिकारिक प्रक्रिया से ही वापसी होनी चाहिए।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த தற்காப்பு! தெரியாதவர்களுக்கு நேரடியாக UPI திரும்ப அனுப்பாமல் வங்கி வழியாகவே தீர்க்க வேண்டும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c20_send_fast',
            label: { en: 'Take pity on their situation and quickly UPI {{amount}} back to {{url}}', hi: 'सहानुभूति में तुरंत {{url}} पर {{amount}} वापस भेज दें', /* [TRANSLATOR_CHECK] */ ta: 'இரக்கப்பட்டு உடனே {{url}}-க்கு {{amount}} திருப்பி அனுப்பவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's20_sms',
              summary: {
                en: 'Uh oh — no {{amount}} ever entered your bank account! The SMS came from {{sender}}, not {{brand}}. Always verify your passbook!',
                hi: 'ओह! आपके खाते में कभी {{amount}} आए ही नहीं थे! वह SMS {{sender}} ने भेजा था। हमेशा असली ऐप जाँचें।', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ! உங்கள் கணக்கில் {{amount}} வரவே இல்லை! {{sender}} அனுப்பிய போலி SMS அது.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s20_passbook: {
        uiType: 'wrong_upi_passbook',
        prompt: {
          en: 'Your official {{brand}} Transaction History shows ₹0 incoming from {{sender}} — the SMS was completely fake! Meanwhile they keep calling. What now?',
          hi: 'आपके असली {{brand}} ट्रांज़ैक्शन इतिहास में ₹0 आया दिख रहा है — वह SMS बिल्कुल नकली था! वे फिर कॉल कर रहे हैं। अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'உங்கள் உண்மையான {{brand}} வங்கிப் பதிவில் ₹0 வரவு மட்டுமே உள்ளது — அந்த SMS முற்றிலும் போலி! இப்போது என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_20_noentry',
            flagId: 'rf_20_no_entry',
            label: { en: 'Zero Matching Credit in Bank Passbook', hi: 'बैंक पासबुक में कोई राशि नहीं आई', /* [TRANSLATOR_CHECK] */ ta: 'வங்கிப் பதிவில் வரவு இல்லை' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Only your authenticated bank/UPI History proves a credit happened — never an SMS or screenshot.',
              hi: 'केवल आपका आधिकारिक बैंक/UPI ऐप ही असली जमा राशि दिखाता है — SMS या स्क्रीनशॉट नहीं।', /* [TRANSLATOR_CHECK] */
              ta: 'உங்கள் அதிகாரப்பூர்வ வங்கி/UPI செயலியின் பதிவே உண்மையான வரவுக்கு ஆதாரம்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c20_send_anyway',
            label: { en: 'Maybe UPI is delayed — send half ({{amount}}) now to help them out', hi: 'शायद UPI में देरी हो रही हो — मदद के लिए पैसे भेज दें', /* [TRANSLATOR_CHECK] */ ta: 'ஒருவேளை தாமதமாக வரலாம் எனப் பணம் அனுப்பவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's20_passbook',
              summary: {
                en: 'Uh oh — spoofed SMS + emotional guilt is a classic trick. If your passbook shows ₹0, no transfer happened!',
                hi: 'ओह! नकली SMS और भावनात्मक दबाव एक पुराना जाल है। पासबुक में ₹0 दिखने का मतलब कोई पैसा नहीं आया!', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ! வங்கிப் பதிவில் ₹0 இருந்தால் எந்தப் பணமும் வரவில்லை என்பதே உண்மை!' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c20_block',
            label: { en: 'Decline to pay and block {{sender}}', hi: 'पैसे देने से मना करें और {{sender}} को ब्लॉक करें', /* [TRANSLATOR_CHECK] */ ta: 'பணம் அனுப்ப மறுத்து {{sender}}-ஐத் தடுக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's20_passbook',
              summary: {
                en: 'Good save! Checking your passbook protected {{amount}}. Reporting {{sender}} + {{url}} on Chakshu / cybercrime.gov.in stops them calling someone else.',
                hi: 'अच्छा बचाव! पासबुक जाँचने से {{amount}} बच गए। कृपया {{sender}} और {{url}} की रिपोर्ट चक्षु / cybercrime.gov.in पर करें।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல தப்பிப்பு! வங்கிப் பதிவைப் பார்த்ததால் {{amount}} தப்பியது. {{sender}}-ஐ சக்ஷுவில் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c20_report_chakshu',
            label: { en: 'Refuse firmly, block {{sender}}, and report both {{sender}} & {{url}} on Chakshu / cybercrime.gov.in', hi: 'साफ मना करें, ब्लॉक करें और {{sender}} व {{url}} को चक्षु / cybercrime.gov.in पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'மறுத்து, தடுத்து, {{sender}} & {{url}}-ஐ சக்ஷு / cybercrime.gov.in-ல் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's20_passbook',
              summary: {
                en: 'Spot on! You checked the official passbook, saw zero credit, ignored the guilt trap, and flagged the scam UPI ID.',
                hi: 'बिलकुल सही! आपने असली पासबुक जाँची, भावुक जाल से बचे और नकली UPI आईडी की रिपोर्ट भी की।', /* [TRANSLATOR_CHECK] */
                ta: 'மிகச் சரி! உண்மையான வங்கிப் பதிவைச் சரிபார்த்து, மோசடி UPI-யையும் புகாரளித்தீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_20_spoof_credit',
        stepId: 's20_sms',
        regionKey: 'rf_20_spoof_credit',
        fallbackRegion: { top: 8, left: 6, width: 88, height: 28 },
        title: { en: 'Bank Credit Text From Personal Mobile', hi: 'निजी मोबाइल से आया फर्जी बैंक SMS', /* [TRANSLATOR_CHECK] */ ta: 'தனிநபர் எண்ணிலிருந்து போலி வங்கி வரவு SMS' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Fraudsters copy bank SMS templates and text from personal numbers like {{sender}}.',
          hi: 'ठग बैंक SMS की नकल करके अपने निजी मोबाइल नंबर {{sender}} से संदेश भेजते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'மோசடியாளர்கள் வங்கி SMS போலத் தங்கள் தனிப்பட்ட எண் {{sender}}-லிருந்து அனுப்புகிறார்கள்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_20_panic_refund',
        stepId: 's20_sms',
        regionKey: 'rf_20_panic_refund',
        fallbackRegion: { top: 42, left: 6, width: 88, height: 34 },
        title: { en: 'Guilt / Emergency Rush to Refund {{url}}', hi: 'भावुक कहानी सुनाकर तुरंत वापसी का दबाव', /* [TRANSLATOR_CHECK] */ ta: 'உணர்ச்சி அழுத்தம் கொடுத்து உடனே திருப்பி அனுப்பக் கோருவது' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Genuine mistaken senders can file a wrong-credit claim via their bank / NPCI dispute route.',
          hi: 'असली गलत भुगतान होने पर भेजने वाला व्यक्ति अपने बैंक/NPCI से आधिकारिक विवाद दर्ज कर सकता है।', /* [TRANSLATOR_CHECK] */
          ta: 'உண்மையிலேயே தவறாக அனுப்பியிருந்தால் அவர்கள் தங்கள் வங்கி மூலம் NPCI புகாரளிக்கலாம்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_20_no_entry',
        stepId: 's20_passbook',
        regionKey: 'rf_20_no_entry',
        fallbackRegion: { top: 20, left: 6, width: 88, height: 42 },
        title: { en: 'No Matching Entry in Official Passbook', hi: 'असली पासबुक में ₹0 जमा दिखना', /* [TRANSLATOR_CHECK] */ ta: 'உண்மையான வங்கிப் பதிவில் பணம் வரவில்லை' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Never send money back based solely on an SMS or screenshot.',
          hi: 'सिर्फ़ SMS या स्क्रीनशॉट देखकर कभी पैसे वापस न भेजें।', /* [TRANSLATOR_CHECK] */
          ta: 'SMS அல்லது ஸ்கிரீன்ஷாட்டை மட்டும் நம்பி ஒருபோதும் பணம் திருப்பி அனுப்பாதீர்கள்.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Fake credit message arriving from personal mobile {{sender}}.', hi: 'निजी नंबर {{sender}} से आया नकली क्रेडिट SMS।', /* [TRANSLATOR_CHECK] */ ta: 'தனிநபர் எண் {{sender}}-லிருந்து வந்த போலி வரவு SMS.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Urgent emotional call asking you to send {{amount}} to {{url}}.', hi: 'भावुक दबाव डालकर {{url}} पर {{amount}} भेजने की माँग।', /* [TRANSLATOR_CHECK] */ ta: 'உணர்ச்சி அழுத்தத்துடன் {{url}}-க்கு {{amount}} அனுப்பக் கோருவது.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Official bank app history showing ₹0 received.', hi: 'असली बैंक ऐप इतिहास में ₹0 प्राप्त दिखना।', /* [TRANSLATOR_CHECK] */ ta: 'அதிகாரப்பூர்வ வங்கிச் செயலியில் ₹0 வரவு காட்டுவது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Always verify your live bank passbook before trusting any credit alert; route genuine wrong transfers through bank dispute desks and report scams on 1930 / cybercrime.gov.in.',
        hi: 'हमेशा असली बैंक पासबुक जाँचें; गलत ट्रांसफर बैंक विवाद से ही सुलझाएँ और फर्जी कॉल की रिपोर्ट 1930 / cybercrime.gov.in पर करें।', /* [TRANSLATOR_CHECK] */
        ta: 'எப்போதும் உண்மையான வங்கிப் பதிவைச் சரிபார்க்கவும்; போலி அழைப்புகளை 1930 / cybercrime.gov.in-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'NPCI / RBI',
        label: { en: 'NPCI & RBI Advisory on Fake Credit SMS / "Wrong UPI Transfer" Frauds', hi: 'नकली क्रेडिट SMS व "गलत UPI ट्रांसफर" ठगी पर NPCI व RBI परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'போலி வரவு SMS & "தவறான UPI பரிமாற்ற" மோசடி குறித்த NPCI & RBI எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  {
    id: 'scn_21_upi_autopay_trap',
    level: 7,
    learningObjective: {
      en: 'Read UPI Autopay recurring mandate terms before approving ₹1 cashback or verification prompts.',
      hi: '₹1 कैशबैक/सत्यापन के पीछे छिपे आवर्ती UPI Autopay मैंडेट को पढ़कर अस्वीकार करना।', /* [TRANSLATOR_CHECK] */
      ta: '₹1 சோதனைக்குப் பின் மறைந்திருக்கும் தொடர்ச்சியான UPI Autopay கட்டளையைக் கண்டறிந்து நிராகரித்தல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '6.3',
    channel: 'browser',
    deviceVariants: {
      android: { contextLabel: 'Cashback Offer + UPI App', headerTitle: 'UPI Mandate Check' },
      iphone: { contextLabel: 'Safari Offer + UPI App', headerTitle: 'UPI Mandate Check' },
      tablet: { contextLabel: 'Browser + UPI Screen', headerTitle: 'UPI Mandate' },
      laptop: { contextLabel: 'Web Offer + UPI Collect', headerTitle: 'UPI Mandate' }
    },
    base: {
      brand: 'DigiCashback',
      offer: { en: '₹1 Verification to Unlock ₹2,500 Utility Cashback', hi: '₹2,500 बिजली कैशबैक खोलने हेतु ₹1 सत्यापन', /* [TRANSLATOR_CHECK] */ ta: '₹2,500 கேஷ்பேக் பெற ₹1 சரிபார்ப்பு' /* [TRANSLATOR_CHECK] */ },
      url: 'digicash-autopay@okbiz',
      amount: '₹15,000/month',
      sender: 'DigiCashback Rewards',
      person: { en: 'Auto-Debit Up To ₹15,000 Monthly', hi: 'मासिक ₹15,000 तक ऑटो-डेबिट', /* [TRANSLATOR_CHECK] */ ta: 'மாதம் ₹15,000 வரை தானியங்கிப் பிடித்தம்' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'StreamClub Pass',
      offer: { en: '₹2 Trial Setup for Annual Lab Benefits', hi: 'वार्षिक लाभ पैक के लिए ₹2 ट्रायल सेटअप', /* [TRANSLATOR_CHECK] */ ta: 'ஆண்டுச் சலுகைக்கு ₹2 சோதனைக் கட்டணம்' /* [TRANSLATOR_CHECK] */ },
      url: 'streamclub-mandate@ybl',
      amount: '₹9,999/month',
      sender: 'StreamClub Billing',
      person: { en: 'Recurring Mandate Up To ₹9,999', hi: '₹9,999 तक आवर्ती मैंडेट', /* [TRANSLATOR_CHECK] */ ta: '₹9,999 வரை தொடர் கட்டளை' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's21_offer',
    steps: {
      s21_offer: {
        uiType: 'autopay_offer_screen',
        prompt: {
          en: 'A pop-up claims "{{offer}} — only ₹1 needed to verify your bank." Do you open your UPI app for the ₹1 step?',
          hi: 'एक स्क्रीन कहती है "{{offer}} — खाता जाँचने को केवल ₹1 लगेगा"। क्या आप ₹1 वाला UPI चरण खोलेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '"{{offer}} — சரிபார்க்க ₹1 மட்டும் போதும்" எனத் தோன்றுகிறது. ₹1 UPI படிநிலையைத் திறப்பீர்களா?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_21_one',
            flagId: 'rf_21_one_rupee',
            label: { en: 'Tiny "₹1 Verification" Lure', hi: '₹1 सत्यापन का छोटा लालच', /* [TRANSLATOR_CHECK] */ ta: '₹1 சரிபார்ப்பு என்ற தூண்டில்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Fraudsters bait users with harmless ₹1 prompts that secretly open a high-value recurring UPI Autopay mandate.',
              hi: 'ठग ₹1 के मामूली शुल्क का झांसा देकर हर महीने बड़ी रकम कटने वाला UPI Autopay मैंडेट स्वीकृत करवाते हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'சிறிய ₹1 கட்டணம் போலக் காட்டி பெரிய மாதாந்திர UPI Autopay கட்டளைக்கு ஒப்புதல் வாங்குகிறார்கள்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c21_open_upi',
            label: { en: 'Preview the ₹1 UPI prompt to see what details show up', hi: 'यह देखने के लिए ₹1 वाला UPI अनुरोध खोलें कि क्या दिखता है', /* [TRANSLATOR_CHECK] */ ta: 'விவரம் என்ன காட்டுகிறது எனப் பார்க்க ₹1 UPI திரையைத் திறக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's21_pin'
          },
          {
            id: 'c21_decline_audit',
            label: { en: 'Close it — never verify cashback with ₹1 links, and check existing UPI Autopay mandates', hi: 'बंद करें — ₹1 लिंक से कैशबैक न जाँचें और अपने UPI ऐप में पुराने Autopay मैंडेट जाँच लें', /* [TRANSLATOR_CHECK] */ ta: 'மூடுங்கள் — ₹1 இணைப்புகளைத் தவிர்த்து, உங்கள் UPI செயலியில் உள்ள Autopay பட்டியலைச் சரிபார்க்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's21_offer',
              summary: {
                en: 'Smart defence! Rejecting ₹1 cashback setups and auditing your UPI Autopay list prevents silent monthly drains.',
                hi: 'सही बचाव! ₹1 कैशबैक जाल से दूर रहकर UPI Autopay सूची जाँचना आपके खाते को सुरक्षित रखता है।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த தற்காப்பு! ₹1 பொறியைத் தவிர்த்து Autopay பட்டியலைச் சரிபார்ப்பது பாதுகாப்பானது.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c21_close',
            label: { en: 'Close the offer tab right away', hi: 'ऑफर टैब तुरंत बंद कर दें', /* [TRANSLATOR_CHECK] */ ta: 'சலுகைத் தாவலை உடனே மூடவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's21_offer',
              summary: {
                en: 'Safe choice! Stepping away kept your UPI safe. Periodically checking Settings → Autopay inside your UPI app adds strong ongoing hygiene.',
                hi: 'सुरक्षित कदम! आप जाल से बचे रहे। समय-समय पर अपने UPI ऐप की Autopay सेटिंग्स जाँचना भी अच्छी आदत है।', /* [TRANSLATOR_CHECK] */
                ta: 'பாதுகாப்பான முடிவு! உங்கள் UPI செயலியில் Autopay அமைப்புகளை அவ்வப்போது சரிபார்ப்பது இன்னும் சிறந்தது.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s21_pin: {
        uiType: 'upi_autopay_pin',
        prompt: {
          en: 'Inside your UPI app, the top says "₹1 Now", but the fine print below reads "{{person}}" to {{url}}. What now?',
          hi: 'UPI स्क्रीन पर ऊपर "₹1 अभी" लिखा है, पर नीचे छोटे अक्षरों में "{{person}}" ({{url}}) लिखा है। अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'UPI திரையில் மேலே "₹1" என்றும், கீழே சிறிய எழுத்தில் "{{person}}" ({{url}}) என்றும் உள்ளது. இப்போது என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_21_mandate',
            flagId: 'rf_21_mandate_fine',
            label: { en: 'Fine-Print Recurring Mandate ({{amount}})', hi: 'छोटे अक्षरों में ऑटोपे मैंडेट ({{amount}})', /* [TRANSLATOR_CHECK] */ ta: 'சிறிய எழுத்தில் தொடர் Autopay ({{amount}})' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Approving once with your UPI PIN lets {{url}} pull up to {{amount}} automatically every cycle with NO further OTP!',
              hi: 'एक बार UPI PIN डालते ही {{url}} बिना किसी नए OTP के हर महीने {{amount}} काट सकता है!', /* [TRANSLATOR_CHECK] */
              ta: 'ஒருமுறை UPI PIN உள்ளிட்டால் அடுத்தடுத்த மாதங்களில் OTP இல்லாமலேயே {{amount}} தானாகப் பிடிக்கப்படும்!' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c21_pin_approve',
            label: { en: 'Enter your UPI PIN since it only takes ₹1 right now', hi: 'अभी केवल ₹1 कट रहा है सोचकर UPI PIN डाल दें', /* [TRANSLATOR_CHECK] */ ta: 'இப்போது ₹1 தானே என நினைத்து UPI PIN உள்ளிடவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's21_pin',
              summary: {
                en: 'Uh oh — approving a UPI Autopay mandate authorizes automatic debits of up to {{amount}} without future PINs! Cancel immediately in Autopay Settings.',
                hi: 'ओह! Autopay मैंडेट स्वीकृत होते ही हर महीने {{amount}} तक बिना नए पिन के कट सकते हैं! तुरंत Autopay रद्द करें।', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ! Autopay ஒப்புதல் அளித்ததால் இனி {{amount}} வரை தானாகப் பணம் எடுக்கப்படலாம்! உடனே ரத்து செய்யவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c21_decline_pin',
            label: { en: 'Decline the mandate request without entering your PIN', hi: 'PIN डाले बिना मैंडेट अनुरोध अस्वीकार करें', /* [TRANSLATOR_CHECK] */ ta: 'PIN உள்ளிடாமல் Autopay கோரிக்கையை நிராகரிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's21_pin',
              summary: {
                en: 'Close call! Reading the mandate cap saved you {{amount}}/month. Reporting {{url}} at cybercrime.gov.in protects others too.',
                hi: 'बाल-बाल बचे! छोटे अक्षर पढ़ने से हर महीने {{amount}} बच गए। कृपया {{url}} को cybercrime.gov.in पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
                ta: 'நெருங்கிய தப்பிப்பு! சிறிய எழுத்துகளைப் படித்ததால் {{amount}} தப்பியது. cybercrime.gov.in-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c21_decline_report',
            label: { en: 'Reject mandate, verify UPI Autopay list is clean, and report {{url}} at cybercrime.gov.in', hi: 'मैंडेट अस्वीकार करें, Autopay सूची जाँचें और {{url}} को cybercrime.gov.in पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'நிராகரித்து, Autopay பட்டியலைச் சரிபார்த்து, {{url}}-ஐ cybercrime.gov.in-ல் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's21_pin',
              summary: {
                en: 'Eagle eyes! Checking the recurring cap line and reporting {{url}} shut down a recurring Autopay trap.',
                hi: 'तेज़ नज़र! आवर्ती सीमा पढ़कर तुरंत मना करना और {{url}} की रिपोर्ट करना सबसे सुरक्षित कदम है।', /* [TRANSLATOR_CHECK] */
                ta: 'கூர்மையான பார்வை! தொடர் கட்டளை வரம்பைக் கவனித்துத் தடுத்தது மிகச் சிறந்தது.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_21_one_rupee',
        stepId: 's21_offer',
        regionKey: 'rf_21_one_rupee',
        fallbackRegion: { top: 20, left: 6, width: 88, height: 34 },
        title: { en: '₹1 Bait Setup for Cashback / Prize', hi: 'कैशबैक के नाम पर ₹1 सत्यापन जाल', /* [TRANSLATOR_CHECK] */ ta: 'கேஷ்பேக்கிற்காக ₹1 சரிபார்ப்புப் பொறி' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Small ₹1 setup fees are commonly used to conceal high-limit UPI Autopay mandates.',
          hi: 'मामूली ₹1 शुल्क दिखाकर असल में बड़े UPI Autopay मैंडेट चालू करवाए जाते हैं।', /* [TRANSLATOR_CHECK] */
          ta: '₹1 கட்டணம் போலக் காட்டி பெரிய UPI Autopay கட்டளைகளை மறைக்கிறார்கள்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_21_mandate_fine',
        stepId: 's21_pin',
        regionKey: 'rf_21_mandate_fine',
        fallbackRegion: { top: 24, left: 8, width: 84, height: 38 },
        title: { en: 'Fine Print: "{{person}}"', hi: 'छोटे अक्षरों में: "{{person}}"', /* [TRANSLATOR_CHECK] */ ta: 'சிறிய எழுத்து: "{{person}}"' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'One UPI PIN authorization allows automatic future debits up to {{amount}} with no extra PIN.',
          hi: 'एक बार पिन डालने से भविष्य में बिना दोबारा पिन पूछे {{amount}} तक अपने-आप कट सकते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'ஒருமுறை PIN உள்ளிட்டால் இனி PIN கேட்காமலேயே {{amount}} வரை தானாகப் பணம் கழியும்.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Promise of cashback requiring a ₹1 verification setup.', hi: 'कैशबैक के लिए ₹1 सत्यापन सेटअप की शर्त।', /* [TRANSLATOR_CHECK] */ ta: 'கேஷ்பேக் பெற ₹1 சரிபார்ப்புக் கட்டணம் கேட்பது.' /* [TRANSLATOR_CHECK] */ },
        { en: 'UPI mandate fine print authorizing {{amount}} recurring auto-debits.', hi: 'UPI स्क्रीन पर {{amount}} आवर्ती ऑटो-डेबिट की स्वीकृति।', /* [TRANSLATOR_CHECK] */ ta: 'UPI திரையில் {{amount}} தொடர் தானியங்கிப் பிடித்தம் காட்டுவது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Read UPI Autopay maximum limits and frequency before entering your PIN; audit Settings → Autopay regularly and report malicious mandates at cybercrime.gov.in / 1930.',
        hi: 'UPI PIN डालने से पहले Autopay सीमा व अवधि अवश्य पढ़ें; ऐप की Autopay सेटिंग्स जाँचें और ठगी पर 1930 / cybercrime.gov.in पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'UPI PIN உள்ளிடும் முன் Autopay வரம்பைப் படியுங்கள்; Autopay அமைப்புகளை அவ்வப்போது சரிபார்த்து 1930 / cybercrime.gov.in-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'NPCI',
        label: { en: 'NPCI Safety Advisory on Unauthorized UPI Autopay Mandate Traps', hi: 'अनधिकृत UPI Autopay मैंडेट जाल पर NPCI सुरक्षा परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'அங்கீகாரமற்ற UPI Autopay பொறிகள் குறித்த NPCI எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  // ---------------- LEVEL 8: QR POSTERS, UTILITY & EVENT APKS ----------------
  {
    id: 'scn_22_quishing_menu_qr',
    level: 8,
    learningObjective: {
      en: 'Check physical QR stickers for tampering ("quishing") and verify domains before typing card/OTP details.',
      hi: 'सार्वजनिक QR स्टिकर से छेड़छाड़ ("क्विशिंग") पहचानना और कार्ड/OTP डालने से पहले डोमेन जाँचना।', /* [TRANSLATOR_CHECK] */
      ta: 'பொது இடங்களில் உள்ள QR ஸ்டிக்கர் மாற்றங்களைக் ("Quishing") கண்டறிந்து கார்டு/OTP விவரம் தருமுன் தளத்தைச் சரிபார்த்தல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '7.1',
    channel: 'browser',
    deviceVariants: {
      android: { contextLabel: 'QR Camera Scan + Browser', headerTitle: 'QR Preview' },
      iphone: { contextLabel: 'Camera QR + Safari', headerTitle: 'QR Preview' },
      tablet: { contextLabel: 'Tablet Scanner + Web', headerTitle: 'QR Preview' },
      laptop: { contextLabel: 'Parking / Cafe QR Link', headerTitle: 'Web Preview' }
    },
    base: {
      brand: 'GreenLeaf Cafe Menu',
      offer: { en: 'Scan Table QR to Reserve & Pay ₹10 Deposit', hi: 'टेबल मेन्यू व ₹10 बुकिंग के लिए QR स्कैन करें', /* [TRANSLATOR_CHECK] */ ta: 'மெனு & ₹10 முன்பதிவுக்காக QR ஸ்கேன் செய்யவும்' /* [TRANSLATOR_CHECK] */ },
      url: 'cafe-pay-fast.xyz/card-auth',
      amount: '₹18,500',
      sender: 'Pasted Sticker Over Printed Table Card',
      person: { en: 'Cafe Table QR #12', hi: 'कैफे टेबल QR #12', /* [TRANSLATOR_CHECK] */ ta: 'உணவக மேசை QR #12' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'MetroPark Zone B',
      offer: { en: 'Scan Parking Standee QR for ₹20 Gate Pass', hi: '₹20 पार्किंग गेट पास के लिए QR स्कैन करें', /* [TRANSLATOR_CHECK] */ ta: '₹20 பார்க்கிங் பாஸ் பெற QR ஸ்கேன் செய்யவும்' /* [TRANSLATOR_CHECK] */ },
      url: 'park-pass-quick.top/verify',
      amount: '₹22,000',
      sender: 'Sticker Glued Over Official Board',
      person: { en: 'Parking Standee #B4', hi: 'पार्किंग स्टैंडी #B4', /* [TRANSLATOR_CHECK] */ ta: 'பார்க்கிங் பலகை #B4' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's22_poster',
    steps: {
      s22_poster: {
        uiType: 'quishing_poster',
        prompt: {
          en: 'At {{brand}}, you scan the QR for {{offer}}, notice a pasted sticker edge, and your preview shows strange URL "{{url}}". What do you do?',
          hi: '{{brand}} पर आपने QR स्कैन किया, पर स्टिकर के ऊपर दूसरा स्टिकर चिपका दिखता है और लिंक "{{url}}" खुल रहा है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{brand}}-இல் QR ஸ்கேன் செய்யும்போது பழைய QR மீது புதிய ஸ்டிக்கர் ஒட்டப்பட்டு "{{url}}" தளம் தெரிகிறது. என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_22_sticker',
            flagId: 'rf_22_pasted_sticker',
            label: { en: 'Overlay Sticker on Print', hi: 'प्रिंट पर चिपकाया गया स्टिकर', /* [TRANSLATOR_CHECK] */ ta: 'அச்சின் மீது ஒட்டப்பட்ட ஸ்டிக்கர்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Scammers paste their own QR stickers over genuine café menus, fuel pumps, and parking boards.',
              hi: 'ठग असली मेन्यू बोर्ड या पार्किंग स्टैंडी के ऊपर अपना नकली QR स्टिकर चिपका देते हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'மோசடியாளர்கள் உண்மையான QR பலகைகளின் மேல் தங்கள் போலி QR ஸ்டிக்கர்களை ஒட்டிவிடுகிறார்கள்.' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_22_domain',
            flagId: 'rf_22_odd_domain',
            label: { en: 'Unrelated URL ({{url}})', hi: 'अजीब डोमेन ({{url}})', /* [TRANSLATOR_CHECK] */ ta: 'சந்தேக முகவரி ({{url}})' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Always inspect the preview URL before tapping "Open" — real menus do not open .xyz / .top payment traps.',
              hi: '"Open" दबाने से पहले लिंक का डोमेन देखें — असली मेन्यू .xyz / .top साइट पर नहीं ले जाते।', /* [TRANSLATOR_CHECK] */
              ta: 'இணைப்பைத் திறக்கும் முன் URL-ஐச் சரிபார்க்கவும் — உண்மையான மெனுக்கள் .xyz/.top தளங்களுக்குச் செல்லாது.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c22_open_url',
            label: { en: 'Tap "Open {{url}}" to pay the ₹10 / ₹20 fee quickly', hi: 'छोटा शुल्क देने के लिए "{{url}}" खोलें', /* [TRANSLATOR_CHECK] */ ta: 'கட்டணம் செலுத்த "{{url}}"-ஐத் திறக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's22_checkout'
          },
          {
            id: 'c22_alert_staff',
            label: { en: 'Do NOT open {{url}}; ask staff/cashier directly to remove the tampered sticker and use counter/verified UPI', hi: '{{url}} न खोलें; स्टाफ/कैशियर को नकली स्टिकर दिखाकर हटवाएँ और सीधे काउंटर/सत्यापित UPI से भुगतान करें', /* [TRANSLATOR_CHECK] */ ta: '{{url}}-ஐத் திறக்காமல் பணியாளரிடம் ஸ்டிக்கரை அகற்றக் கூறி நேரடி கவுண்டரில் சரிபார்க்கப்பட்ட UPI மூலம் செலுத்தவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's22_poster',
              summary: {
                en: 'Awesome awareness! Inspecting the URL preview and alerting staff protects every visitor scanning that tampered QR.',
                hi: 'शानदार सतर्कता! लिंक प्रीव्यू देखकर स्टाफ को सचेत करने से अन्य सभी ग्राहक भी ठगी से बच गए।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த விழிப்புணர்வு! URL-ஐச் சரிபார்த்து ஊழியர்களிடம் தெரிவித்தது மற்ற வாடிக்கையாளர்களையும் காத்தது.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c22_close',
            label: { en: 'Close the QR preview and pay cash / skip scanning', hi: 'QR प्रीव्यू बंद करें और नकद भुगतान करें', /* [TRANSLATOR_CHECK] */ ta: 'QR திரையை மூடிவிட்டு நேரடியாகப் பணம் செலுத்தவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's22_poster',
              summary: {
                en: 'Safe choice! Skipping the fishy link kept your card safe. Alerting the café/parking manager removes the sticker for everyone else.',
                hi: 'सुरक्षित कदम! आपने नकली लिंक नहीं खोला। मैनेजर को बताकर स्टिकर हटवाना सभी के लिए मददगार होता है।', /* [TRANSLATOR_CHECK] */
                ta: 'பாதுகாப்பான முடிவு! மேலாளரிடம் ஸ்டிக்கரை அகற்றச் சொல்வது மற்றவர்களையும் பாதுகாக்கும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s22_checkout: {
        uiType: 'quishing_checkout',
        prompt: {
          en: 'The page {{url}} asks for your full 16-digit card, expiry, CVV & bank OTP for a tiny ₹10 pass. What do you do?',
          hi: '{{url}} पेज ₹10 पास के लिए आपका पूरा 16-अंकीय कार्ड नंबर, CVV और बैंक OTP माँग रहा है। अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{url}} தளம் ₹10 கட்டணத்திற்காக 16 இலக்க கார்டு எண், CVV மற்றும் வங்கி OTP கேட்கிறது. இப்போது என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_22_card',
            flagId: 'rf_22_card_harvest',
            label: { en: 'Full Card + OTP Harvesting Form', hi: 'पूरा कार्ड और OTP चुराने वाला फॉर्म', /* [TRANSLATOR_CHECK] */ ta: 'கார்டு மற்றும் OTP திருடும் படிவம்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Entering card + OTP on "{{url}}" charges {{amount}} to a rogue merchant instead of ₹10!',
              hi: '"{{url}}" पर कार्ड और OTP डालते ही ₹10 की जगह {{amount}} कट सकते हैं!', /* [TRANSLATOR_CHECK] */
              ta: '"{{url}}"-ல் கார்டு & OTP உள்ளிட்டால் ₹10-க்குப் பதிலாக {{amount}} கழிக்கப்படும்!' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c22_pay',
            label: { en: 'Submit card number, CVV, and OTP for the quick ₹10 fee', hi: '₹10 शुल्क के लिए कार्ड नंबर, CVV और OTP सबमिट करें', /* [TRANSLATOR_CHECK] */ ta: '₹10 கட்டணத்திற்கு கார்டு விவரங்கள் மற்றும் OTP சமர்ப்பிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's22_checkout',
              summary: {
                en: 'Uh oh — tampered QR ("quishing") sites harvest your card + OTP to debit {{amount}}! Always inspect the QR preview URL.',
                hi: 'ओह! नकली QR ("क्विशिंग") पेज कार्ड व OTP चुराकर {{amount}} काट लेते हैं। यह पैटर्न बाद में फिर आएगा।', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ! போலி QR தளம் உங்கள் கார்டு & OTP மூலம் {{amount}} எடுத்துவிட்டது! URL-ஐச் சரிபார்க்கவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c22_leave',
            label: { en: 'Close the browser without entering any card details', hi: 'कोई कार्ड विवरण डाले बिना ब्राउज़र बंद करें', /* [TRANSLATOR_CHECK] */ ta: 'கார்டு விவரம் எதுவும் உள்ளிடாமல் உலாவியை மூடவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's22_checkout',
              summary: {
                en: 'Good save! Stopping before typing card info protected {{amount}}. Alert staff about the sticker and report "{{url}}" on cybercrime.gov.in.',
                hi: 'अच्छा बचाव! कार्ड विवरण न डालने से {{amount}} सुरक्षित रहे। स्टाफ को बताएँ और "{{url}}" की रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல தப்பிப்பு! கார்டு விவரங்களைத் தராமல் நிறுத்தியது {{amount}}-ஐக் காத்தது. cybercrime.gov.in-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c22_report_remove',
            label: { en: 'Close tab, show staff the tampered QR sticker, and report "{{url}}" at cybercrime.gov.in', hi: 'टैब बंद करें, स्टाफ को नकली QR दिखाकर हटवाएँ और "{{url}}" की रिपोर्ट cybercrime.gov.in पर करें', /* [TRANSLATOR_CHECK] */ ta: 'மூடிவிட்டு ஊழியரிடம் போலி QR ஸ்டிக்கரைக் காட்டி, cybercrime.gov.in-ல் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's22_checkout',
              summary: {
                en: 'Great recovery! Stopping before entry, getting the fake QR pulled down, and reporting "{{url}}" protects everyone.',
                hi: 'शानदार सुधार! आपने खुद को बचाया, स्टिकर हटवाया और "{{url}}" की रिपोर्ट भी दर्ज की।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த மீட்சி! நீங்களும் தப்பித்து, போலி QR ஸ்டிக்கரையும் அகற்றச் செய்தீர்கள்!' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_22_pasted_sticker',
        stepId: 's22_poster',
        regionKey: 'rf_22_pasted_sticker',
        fallbackRegion: { top: 20, left: 10, width: 80, height: 34 },
        title: { en: 'Sticker Pasted Over Genuine QR Board', hi: 'असली बोर्ड पर चिपकाया नकली QR स्टिकर', /* [TRANSLATOR_CHECK] */ ta: 'உண்மையான QR மீது ஒட்டப்பட்ட ஸ்டிக்கர்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Inspect public QR codes physically; look for raised edges or mismatched font stickers.',
          hi: 'सार्वजनिक QR कोड ध्यान से देखें; ऊपर चिपके हुए उभरे स्टिकर से सावधान रहें।', /* [TRANSLATOR_CHECK] */
          ta: 'பொது QR குறியீடுகளின் மேல் வேறொரு ஸ்டிக்கர் ஒட்டப்பட்டுள்ளதா எனப் பார்க்கவும்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_22_odd_domain',
        stepId: 's22_poster',
        regionKey: 'rf_22_odd_domain',
        fallbackRegion: { top: 58, left: 8, width: 84, height: 22 },
        title: { en: 'Suspicious Preview URL "{{url}}"', hi: 'संदिग्ध प्रीव्यू URL "{{url}}"', /* [TRANSLATOR_CHECK] */ ta: 'சந்தேகத்திற்குரிய முகவரி "{{url}}"' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Check the decoded URL in your scanner before tapping Open; random .xyz/.top domains signal phishing.',
          hi: 'स्कैनर में दिखने वाला असली लिंक हमेशा पढ़ें; अज्ञात .xyz/.top डोमेन न खोलें।', /* [TRANSLATOR_CHECK] */
          ta: 'ஸ்கேன் செய்ததும் தெரியும் இணையதள முகவரியை எப்போதும் சரிபார்த்துப் பிறகே திறக்கவும்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_22_card_harvest',
        stepId: 's22_checkout',
        regionKey: 'rf_22_card_harvest',
        fallbackRegion: { top: 22, left: 6, width: 88, height: 52 },
        title: { en: 'Asking Full Card + OTP for Tiny Fee', hi: 'छोटे शुल्क के लिए पूरा कार्ड व OTP माँगना', /* [TRANSLATOR_CHECK] */ ta: 'சிறிய கட்டணத்திற்கு முழு கார்டு + OTP கேட்பது' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Verified cafe menus or parking passes never demand unverified card+OTP web forms.',
          hi: 'असली कैफे या पार्किंग पास कभी संदिग्ध वेबसाइट पर कार्ड और OTP नहीं माँगते।', /* [TRANSLATOR_CHECK] */
          ta: 'நம்பகமான உணவகம் அல்லது பார்க்கிங் பாஸ் இத்தகைய போலி படிவத்தில் கார்டு+OTP கேட்காது.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Overlay QR sticker glued over the printed board.', hi: 'प्रिंटेड बोर्ड के ऊपर चिपकाया गया स्टिकर।', /* [TRANSLATOR_CHECK] */ ta: 'அச்சிடப்பட்ட QR மீது ஒட்டப்பட்ட போலி ஸ்டிக்கர்.' /* [TRANSLATOR_CHECK] */ },
        { en: 'QR opens untrusted external domain "{{url}}".', hi: 'QR से संदिग्ध बाहरी साइट "{{url}}" खुलना।', /* [TRANSLATOR_CHECK] */ ta: 'QR குறியீடு "{{url}}" என்ற போலித் தளத்தைத் திறப்பது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Always check public QR stickers for overlays and inspect the preview URL before opening; report quishing links at cybercrime.gov.in / 1930.',
        hi: 'सार्वजनिक QR स्टिकर और लिंक प्रीव्यू हमेशा जाँचें; फर्जी QR की सूचना स्टाफ और cybercrime.gov.in / 1930 को दें।', /* [TRANSLATOR_CHECK] */
        ta: 'பொது QR ஸ்டிக்கர்களையும் URL முகவரியையும் சரிபார்க்கவும்; போலி QR இணைப்புகளை cybercrime.gov.in / 1930-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'CERT-In / I4C',
        label: { en: 'CERT-In & CyberDost Advisory on Public QR Code Tampering (Quishing)', hi: 'सार्वजनिक QR कोड छेड़छाड़ (क्विशिंग) पर CERT-In व CyberDost परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'பொது QR குறியீடு மாற்றம் (Quishing) குறித்த CERT-In & CyberDost எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  {
    id: 'scn_23_wedding_invite_apk',
    level: 8,
    learningObjective: {
      en: 'Refuse .apk event invitations ("Wedding / Party Card.apk") even when arriving from familiar contacts.',
      hi: 'जान-पहचान के नंबर से भी आई ".apk शादी निमंत्रण" फाइल इंस्टॉल करने से इनकार करना।', /* [TRANSLATOR_CHECK] */
      ta: 'தெரிந்த நபரிடமிருந்து வந்தாலும் ".apk திருமண அழைப்பிதழ்" செயலியை நிறுவுவதைத் தவிர்த்தல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '7.2',
    channel: 'whatsapp',
    deviceVariants: {
      android: { contextLabel: 'WhatsApp Invite File', headerTitle: 'WhatsApp' },
      iphone: { contextLabel: 'WhatsApp Attachment Warning', headerTitle: 'WhatsApp' },
      tablet: { contextLabel: 'Tablet Chat Invite', headerTitle: 'WhatsApp' },
      laptop: { contextLabel: 'WhatsApp Web Attachment', headerTitle: 'WhatsApp' }
    },
    base: {
      brand: 'Shadi Card Invite',
      offer: { en: 'Family Wedding Card — Open to see Venue & Map!', hi: 'शादी का कार्ड — वेन्यू और लोकेशन देखने के लिए खोलें!', /* [TRANSLATOR_CHECK] */ ta: 'திருமண அழைப்பிதழ் — இடம் & நேரம் பார்க்கத் திறக்கவும்!' /* [TRANSLATOR_CHECK] */ },
      url: 'Shadi_Invitation_Dec.apk',
      amount: '6.1 MB',
      sender: 'Colleague Rajesh (Family)',
      person: { en: 'Rajesh Sharma', hi: 'राजेश शर्मा', /* [TRANSLATOR_CHECK] */ ta: 'ராஜேஷ் சர்மா' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'Silver Jubilee Invite',
      offer: { en: 'Annual Alumni Dinner E-Card — Tap to View!', hi: 'एलुमनी डिनर ई-कार्ड — देखने के लिए टैप करें!', /* [TRANSLATOR_CHECK] */ ta: 'முன்னாள் மாணவர் சந்திப்பு அழைப்பிதழ்!' /* [TRANSLATOR_CHECK] */ },
      url: 'Jubilee_ECard_2026.apk',
      amount: '5.4 MB',
      sender: '+91 98201 77431 (Old Contact)',
      person: { en: 'Anil Verma', hi: 'अनिल वर्मा', /* [TRANSLATOR_CHECK] */ ta: 'அனில் வர்மா' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's23_chat',
    steps: {
      s23_chat: {
        uiType: 'wedding_apk_chat',
        prompt: {
          en: '{{person}} sends an attachment named "{{url}}" with "{{offer}}". What do you do?',
          hi: '{{person}} WhatsApp पर "{{url}}" नाम की फाइल भेजते हैं: "{{offer}}"। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{person}} "{{offer}}" எனக் கூறி "{{url}}" என்ற கோப்பை அனுப்புகிறார். நீங்கள் என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_23_apk',
            flagId: 'rf_23_apk_invite',
            label: { en: 'Extension Is .APK — Not PDF/Image', hi: 'फ़ाइल .APK है — PDF या फोटो नहीं', /* [TRANSLATOR_CHECK] */ ta: 'கோப்பு வகை .APK — PDF அல்லது படம் அல்ல' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Real wedding/event cards arrive as PDF or JPG/PNG. "{{url}}" is an Android app installer (trojan malware)!',
              hi: 'असली निमंत्रण कार्ड PDF या फोटो होते हैं। "{{url}}" एक एंड्रॉइड ऐप है जो फोन से OTP चुरा सकता है!', /* [TRANSLATOR_CHECK] */
              ta: 'உண்மையான அழைப்பிதழ்கள் PDF அல்லது JPG-ஆக வரும். "{{url}}" என்பது ஆபத்தான Android செயலி!' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c23_download',
            label: { en: 'Tap "{{url}}" to install the card viewer app', hi: 'कार्ड देखने के लिए "{{url}}" पर टैप करें', /* [TRANSLATOR_CHECK] */ ta: 'அழைப்பிதழைப் பார்க்க "{{url}}"-ஐத் தட்டி நிறுவவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's23_perms'
          },
          {
            id: 'c23_call_ask',
            label: { en: 'Do NOT download .apk; call {{person}} on voice line to warn their phone may be compromised & request a normal PDF/photo', hi: '.apk डाउनलोड न करें; {{person}} को कॉल करके सचेत करें और सामान्य PDF/फोटो भेजने को कहें', /* [TRANSLATOR_CHECK] */ ta: '.apk பதிவிறக்காமல் {{person}}-க்கு அழைத்து எச்சரித்து, சாதாரண PDF/புகைப்படம் அனுப்பச் சொல்லவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's23_chat',
              summary: {
                en: 'Great spot! Wedding/festival .apk trojans often spread from compromised contacts — never install an invite file ending in .apk.',
                hi: 'बहुत बढ़िया! शादी व त्योहार के मौसम में .apk कार्ड अक्सर हैक खातों से फैलते हैं। न खोलना व कॉल करना सबसे सही कदम है।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த செயல்! அழைப்பிதழ் .apk கோப்புகள் பாதிக்கப்பட்ட நண்பர்கள் வழியே பரவுகின்றன; அதை நிறுவாதது புத்திசாலித்தனம்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c23_ignore',
            label: { en: 'Skip opening "{{url}}" and delete the file', hi: '"{{url}}" न खोलें और संदेश हटा दें', /* [TRANSLATOR_CHECK] */ ta: '"{{url}}"-ஐத் திறக்காமல் செய்தியை நீக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's23_chat',
              summary: {
                en: 'Safe step! Deleting avoided malware. Calling {{person}} directly warns them so others on their contact list don’t install it.',
                hi: 'सुरक्षित कदम! आपने मैलवेयर से खुद को बचाया। {{person}} को फोन पर बता देने से बाकी दोस्त भी बचेंगे।', /* [TRANSLATOR_CHECK] */
                ta: 'பாதுகாப்பான முடிவு! {{person}}-க்குத் தெரிவித்தால் அவர்களின் மற்ற தொடர்புகளும் பாதுகாக்கப்படுவர்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s23_perms: {
        uiType: 'wedding_apk_perms',
        prompt: {
          en: 'Your phone warns before installing "{{url}}": it requests Read SMS (OTPs), Contacts access (to forward itself), and Hide App Icon. What now?',
          hi: 'इंस्टॉल से पहले फोन चेतावनी देता है कि "{{url}}" आपके SMS (OTP), कॉन्टैक्ट्स और ऐप आइकन छिपाने की अनुमति माँग रहा है। अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '"{{url}}" நிறுவும் முன் SMS (OTP), தொடர்புகள் மற்றும் செயலி ஐகானை மறைக்கும் அனுமதி கேட்கிறது. இப்போது என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_23_perms',
            flagId: 'rf_23_perms',
            label: { en: 'SMS + Contacts Permission Request', hi: 'SMS और कॉन्टैक्ट्स की अनुमति', /* [TRANSLATOR_CHECK] */ ta: 'SMS + தொடர்புகள் அனுமதி கோரிக்கை' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Why would a wedding card ever need permission to read bank OTP SMS messages and all your contacts?!',
              hi: 'किसी शादी के कार्ड को आपके बैंक OTP पढ़ने और सारे कॉन्टैक्ट्स देखने की क्या ज़रूरत होगी?!', /* [TRANSLATOR_CHECK] */
              ta: 'திருமண அழைப்பிதழுக்கு உங்கள் வங்கி OTP SMS-களையும் தொடர்புகளையும் படிக்கும் அனுமதி எதற்கு?!' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c23_allow',
            label: { en: 'Tap "Install Anyway" and grant permissions quickly', hi: '"Install Anyway" दबाकर अनुमति दे दें', /* [TRANSLATOR_CHECK] */ ta: '"Install Anyway" அழுத்தி அனுமதி அளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's23_perms',
              summary: {
                en: 'Uh oh — wedding-card trojans hide their icon immediately, forward all OTPs to scammers, and blast the .apk to all your WhatsApp groups!',
                hi: 'ओह! शादी-कार्ड ट्रोजन तुरंत आइकन छुपाकर OTP चुराते हैं और आपके सभी ग्रुप्स में यही .apk भेज देते हैं!', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ! இந்த ட்ரோஜன் செயலி உடனே OTP-களைத் திருடி உங்கள் அனைத்துக் குழுக்களுக்கும் இதே .apk-ஐ அனுப்பிவிடும்!' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c23_cancel',
            label: { en: 'Tap Cancel immediately and delete the downloaded APK', hi: 'तुरंत Cancel दबाएँ और डाउनलोड की गई फाइल मिटाएँ', /* [TRANSLATOR_CHECK] */ ta: 'உடனே Cancel அழுத்திப் பதிவிறக்கிய கோப்பை நீக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's23_perms',
              summary: {
                en: 'Close call! Canceling at the permission screen kept your phone safe. Warn {{person}} by phone call too!',
                hi: 'बाल-बाल बचे! अनुमति स्क्रीन पर रुकने से फोन सुरक्षित रहा। {{person}} को भी फोन करके सचेत करें।', /* [TRANSLATOR_CHECK] */
                ta: 'நெருங்கிய தப்பிப்பு! அனுமதித் திரையில் நிறுத்தியதால் போன் காக்கப்பட்டது. {{person}}-க்கும் தெரிவிக்கவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c23_cancel_warn',
            label: { en: 'Cancel install, delete APK, warn {{person}} by call & report on cybercrime.gov.in / Chakshu', hi: 'इंस्टॉल रद्द कर फाइल मिटाएँ, {{person}} को कॉल पर सचेत करें और cybercrime.gov.in / चक्षु पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'நிறுவலை ரத்து செய்து, {{person}}-ஐ எச்சரித்து, cybercrime.gov.in / சக்ஷுவில் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's23_perms',
              summary: {
                en: 'Great recovery! Stopping before installation and alerting your contact breaks the seasonal .apk worm chain.',
                hi: 'शानदार सुधार! इंस्टॉल रोकने और संपर्क को सचेत करने से इस .apk वायरस की चेन वहीं टूट गई।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த மீட்சி! செயலியை நிறுவாமல் தடுத்து நண்பருக்கும் தெரிவித்ததால் மால்வேர் பரவல் தடுக்கப்பட்டது.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_23_apk_invite',
        stepId: 's23_chat',
        regionKey: 'rf_23_apk_invite',
        fallbackRegion: { top: 44, left: 6, width: 88, height: 26 },
        title: { en: 'Invitation Sent as .APK Installer ("{{url}}")', hi: 'निमंत्रण के रूप में .APK फाइल ("{{url}}")', /* [TRANSLATOR_CHECK] */ ta: 'அழைப்பிதழாக வந்த .APK செயலி ("{{url}}")' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Digital invites should always be PDF or image files — never Android .apk executable apps.',
          hi: 'डिजिटल कार्ड हमेशा PDF या इमेज में होते हैं — कभी .apk ऐप के रूप में नहीं।', /* [TRANSLATOR_CHECK] */
          ta: 'அழைப்பிதழ்கள் எப்போதும் PDF அல்லது படமாகவே இருக்கும்; ஒருபோதும் .apk செயலியாக இருக்காது.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_23_perms',
        stepId: 's23_perms',
        regionKey: 'rf_23_perms',
        fallbackRegion: { top: 34, left: 8, width: 84, height: 34 },
        title: { en: 'Demands SMS (OTP) & Contacts Access', hi: 'SMS (OTP) और कॉन्टैक्ट्स की अनुमति माँगना', /* [TRANSLATOR_CHECK] */ ta: 'SMS (OTP) & தொடர்புகள் அனுமதி கோரிக்கை' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'An invitation card never needs SMS reading rights or contact list control.',
          hi: 'किसी शादी के कार्ड को आपके SMS और कॉन्टैक्ट्स पढ़ने का कोई कारण नहीं है।', /* [TRANSLATOR_CHECK] */
          ta: 'திருமண அழைப்பிதழுக்கு SMS மற்றும் தொடர்புகளைப் படிக்கும் அனுமதி தேவையில்லை.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'File ends in .apk ("{{url}}") rather than .pdf or .jpg.', hi: 'फाइल .pdf/.jpg के बजाय .apk ("{{url}}") होना।', /* [TRANSLATOR_CHECK] */ ta: 'கோப்பு .pdf/.jpg அல்லாமல் .apk ("{{url}}") ஆக இருப்பது.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Requests SMS OTP & Contacts permissions to steal and spread.', hi: 'OTP चुराने और फैलने के लिए SMS व कॉन्टैक्ट्स की अनुमति माँगना।', /* [TRANSLATOR_CHECK] */ ta: 'OTP திருடவும் பரவவும் SMS & தொடர்பு அனுமதி கேட்பது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Never install .apk wedding/festival invites even from friends; verify by voice call and report at cybercrime.gov.in or Chakshu.',
        hi: 'दोस्तों से भी आए .apk निमंत्रण कभी इंस्टॉल न करें; फोन करके पुष्टि करें और cybercrime.gov.in पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'நண்பர்கள் அனுப்பினாலும் .apk அழைப்பிதழ்களை நிறுவாதீர்கள்; அழைத்து உறுதிப்படுத்தி cybercrime.gov.in-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'I4C / CyberDost',
        label: { en: 'I4C & State Cyber Police Advisory on Wedding Invitation .APK Trojans', hi: 'शादी निमंत्रण .APK ट्रोजन पर I4C व राज्य साइबर पुलिस चेतावनी', /* [TRANSLATOR_CHECK] */ ta: 'திருமண அழைப்பிதழ் .APK ட்ரோஜன் குறித்த I4C & சைபர் காவல்துறை எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  {
    id: 'scn_24_electricity_meter_apk',
    level: 8,
    learningObjective: {
      en: 'Ignore fake "Electricity Disconnection Tonight 9:30 PM" threats and Smart_Meter.apk update lures.',
      hi: '"आज रात 9:30 बजे बिजली कटेगी" जैसे नकली SMS और Smart_Meter.apk झांसों से सुरक्षित रहना।', /* [TRANSLATOR_CHECK] */
      ta: '"இன்று இரவு 9:30-க்கு மின்சாரம் துண்டிக்கப்படும்" என்ற போலி மிரட்டல்களையும் Smart_Meter.apk செயலியையும் புறக்கணித்தல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '7.3',
    channel: 'sms',
    deviceVariants: {
      android: { contextLabel: 'SMS Alert + Utility APK', headerTitle: 'SMS Messages' },
      iphone: { contextLabel: 'SMS Utility Cutoff Threat', headerTitle: 'Messages' },
      tablet: { contextLabel: 'Tablet Utility Alert', headerTitle: 'Messages' },
      laptop: { contextLabel: 'WhatsApp / SMS Cutoff Alert', headerTitle: 'Messages' }
    },
    base: {
      brand: 'StatePower Discom',
      offer: { en: 'Electricity Power Disconnects TONIGHT 9:30 PM — Unpaid Update', hi: 'आज रात 9:30 बजे बिजली कटेगी — पिछला बिल अपडेट नहीं', /* [TRANSLATOR_CHECK] */ ta: 'இன்று இரவு 9:30-க்கு மின் இணைப்பு துண்டிக்கப்படும்!' /* [TRANSLATOR_CHECK] */ },
      url: 'Smart_Meter_Update.apk',
      amount: '₹1,250',
      sender: '+91 80912 33409 (Power Officer)',
      person: { en: 'Meter Verification Desk', hi: 'मीटर सत्यापन डेस्क', /* [TRANSLATOR_CHECK] */ ta: 'மீட்டர் சரிபார்ப்புப் பிரிவு' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'MetroGas Utility',
      offer: { en: 'Piped Gas Supply Disconnecting at 10 PM — Update Bill App', hi: 'रात 10 बजे गैस सप्लाई बंद होगी — बिल ऐप अपडेट करें', /* [TRANSLATOR_CHECK] */ ta: 'இரவு 10 மணிக்கு எரிவாயு இணைப்பு துண்டிக்கப்படும்!' /* [TRANSLATOR_CHECK] */ },
      url: 'MeterBill_QuickPay.apk',
      amount: '₹980',
      sender: '+91 74110 88219 (Billing Cell)',
      person: { en: 'Utility Notice Officer', hi: 'यूटिलिटी नोटिस अधिकारी', /* [TRANSLATOR_CHECK] */ ta: 'பில்லிங் அதிகாரி' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's24_sms',
    steps: {
      s24_sms: {
        uiType: 'utility_cutoff_sms',
        prompt: {
          en: 'An evening SMS from {{sender}} warns: "{{offer}} — call this number or install {{url}}". What do you do?',
          hi: 'शाम को {{sender}} से SMS आता है: "{{offer}} — इस नंबर पर कॉल करें या {{url}} इंस्टॉल करें"। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{sender}}-லிருந்து மாலையில் SMS வருகிறது: "{{offer}} — இந்த எண்ணை அழைக்கவும் அல்லது {{url}} நிறுவவும்". என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_24_threat',
            flagId: 'rf_24_cutoff_threat',
            label: { en: '9:30 PM Urgent Panic Threat', hi: 'रात 9:30 बजे कनेक्शन कटने की धमकी', /* [TRANSLATOR_CHECK] */ ta: 'இரவு 9:30 துண்டிப்பு அவசர மிரட்டல்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Power/gas boards send formal paper or verified portal notices days ahead — never sudden "9:30 PM cutoff" mobile texts.',
              hi: 'बिजली या गैस बोर्ड कभी निजी मोबाइल से "आज रात 9:30 बजे बिजली कटेगी" का पैनिक SMS नहीं भेजते।', /* [TRANSLATOR_CHECK] */
              ta: 'மின்சார வாரியம் ஒருபோதும் தனிநபர் எண்ணிலிருந்து "இன்றிரவு 9:30-க்கு கட்" என SMS அனுப்பாது.' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_24_num',
            flagId: 'rf_24_personal_num',
            label: { en: 'Personal Mobile {{sender}} + APK Link', hi: 'निजी मोबाइल {{sender}} और APK लिंक', /* [TRANSLATOR_CHECK] */ ta: 'தனிநபர் எண் {{sender}} + APK இணைப்பு' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Real utility billing apps are on official stores only — never sent as {{url}} over chat/SMS.',
              hi: 'असली बिजली बोर्ड ऐप केवल Play Store पर मिलते हैं — SMS में {{url}} फाइल नहीं भेजी जाती।', /* [TRANSLATOR_CHECK] */
              ta: 'உண்மையான வாரியச் செயலிகள் Play Store-ல் மட்டுமே இருக்கும்; SMS-ல் {{url}} அனுப்பப்படாது.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c24_tap_apk',
            label: { en: 'Tap {{url}} quickly so your power isn’t disconnected tonight', hi: 'रात को बिजली न कटे इसलिए जल्दी {{url}} पर टैप करें', /* [TRANSLATOR_CHECK] */ ta: 'இரவு மின்சாரம் துண்டிக்கப்படக் கூடாது என {{url}}-ஐத் தட்டவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's24_perms'
          },
          {
            id: 'c24_official_portal',
            label: { en: 'Check your bill only on official {{brand}} portal/BBPS UPI app & report {{sender}} on Chakshu', hi: 'केवल आधिकारिक {{brand}} पोर्टल या BBPS UPI ऐप में बिल जाँचें और {{sender}} की रिपोर्ट चक्षु पर करें', /* [TRANSLATOR_CHECK] */ ta: 'அதிகாரப்பூர்வ {{brand}} தளம் அல்லது BBPS செயலியில் பில் சரிபார்த்து {{sender}}-ஐ சக்ஷுவில் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's24_sms',
              summary: {
                en: 'Cool-headed move! Checking official BBPS/discom apps ignores fake night-cutoff panic and stops utility APK trojans.',
                hi: 'शांत और सही निर्णय! आधिकारिक BBPS/बिजली पोर्टल जाँचने से आप रात के नकली पैनिक जाल से सुरक्षित रहे।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த முடிவு! அதிகாரப்பூர்வ BBPS / வாரியச் செயலியில் சரிபார்த்தது போலி மிரட்டலிலிருந்து காத்தது.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c24_ignore',
            label: { en: 'Ignore and delete the SMS', hi: 'SMS को अनदेखा कर हटा दें', /* [TRANSLATOR_CHECK] */ ta: 'SMS-ஐப் புறக்கணித்து நீக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's24_sms',
              summary: {
                en: 'Safe choice! Not calling {{sender}} or opening {{url}} kept you safe. Checking your official bill app and reporting on Chakshu earns top marks.',
                hi: 'सुरक्षित कदम! आपने कॉल या APK नहीं खोला। आधिकारिक ऐप जाँचना और चक्षु पर रिपोर्ट करना इसे और बेहतर बनाता है।', /* [TRANSLATOR_CHECK] */
                ta: 'பாதுகாப்பான முடிவு! அதிகாரப்பூர்வ செயலியில் சரிபார்த்து சக்ஷுவில் புகாரளிப்பது முழு மதிப்பெண் தரும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s24_perms: {
        uiType: 'utility_apk_perms',
        prompt: {
          en: 'Installing {{url}} triggers a warning requesting Read/Send SMS & Accessibility Screen Control. What do you do?',
          hi: '{{url}} इंस्टॉल करते समय SMS पढ़ने और स्क्रीन नियंत्रण (Accessibility) की अनुमति माँगी जाती है। अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{url}} நிறுவும்போது SMS மற்றும் திரைக் கட்டுப்பாடு அனுமதி கோருகிறது. இப்போது என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_24_apk',
            flagId: 'rf_24_meter_apk',
            label: { en: 'Sideloaded Smart-Meter APK', hi: 'बाहरी स्मार्ट-मीटर APK', /* [TRANSLATOR_CHECK] */ ta: 'வெளிப்புற ஸ்மார்ட்-மீட்டர் APK' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Fake meter apps hijack SMS OTPs and Accessibility permissions to drain UPI & netbanking silently.',
              hi: 'नकली मीटर ऐप SMS OTP और स्क्रीन कंट्रोल लेकर चुपचाप बैंक खाता खाली कर देते हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'போலி மீட்டர் செயலிகள் SMS OTP மற்றும் திரைக் கட்டுப்பாட்டைப் பெற்று வங்கிக் கணக்கைக் காலி செய்யும்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c24_install',
            label: { en: 'Install and Allow permissions to pay {{amount}} immediately', hi: 'तुरंत {{amount}} भरने के लिए इंस्टॉल कर अनुमति दे दें', /* [TRANSLATOR_CHECK] */ ta: 'உடனே {{amount}} செலுத்த அனுமதி அளித்து நிறுவவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's24_perms',
              summary: {
                en: 'Uh oh — granting SMS + screen access lets utility APK malware steal OTPs and authorize transfers! Let’s revisit this pattern later.',
                hi: 'ओह! SMS और स्क्रीन अनुमति देने से मैलवेयर सारे OTP चुराकर पैसे ट्रांसफर कर सकता है। यह पैटर्न फिर आएगा।', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ! SMS மற்றும் திரை அனுமதி தந்ததால் மால்வேர் OTP-களைத் திருடிப் பணம் எடுத்துவிடும்!' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c24_cancel',
            label: { en: 'Tap Cancel and delete {{url}} immediately', hi: 'तुरंत Cancel करें और {{url}} हटा दें', /* [TRANSLATOR_CHECK] */ ta: 'உடனே Cancel செய்து {{url}}-ஐ நீக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's24_perms',
              summary: {
                en: 'Good catch! Stopping before Install kept your device safe. Verify your actual meter inside your official discom portal and report on Chakshu.',
                hi: 'अच्छी पकड़! इंस्टॉल से पहले रुकने से फोन सुरक्षित रहा। असली पोर्टल पर बिल जाँचें और चक्षु पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல தப்பிப்பு! நிறுவாமல் நிறுத்தியதால் தப்பினீர்கள். சக்ஷு / வாரியத் தளத்தில் சரிபார்க்கவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c24_cancel_report',
            label: { en: 'Cancel install, check bill inside official BBPS/discom app, and report {{sender}} on Chakshu / 1930', hi: 'रद्द करें, आधिकारिक BBPS ऐप में बिल जाँचें और {{sender}} की रिपोर्ट चक्षु / 1930 पर करें', /* [TRANSLATOR_CHECK] */ ta: 'ரத்து செய்து, அதிகாரப்பூர்வ BBPS செயலியில் பில் பார்த்து, {{sender}}-ஐ சக்ஷு / 1930-ல் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's24_perms',
              summary: {
                en: 'Strong recovery! Refusing the malicious APK and verifying via BBPS keeps both your power supply and savings safe.',
                hi: 'बढ़िया सुधार! खतरनाक APK रद्द करके BBPS ऐप से बिल जाँचना पूरी तरह सुरक्षित तरीका है।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த மீட்சி! ஆபத்தான APK-ஐத் தவிர்த்து BBPS வழியாகச் சரிபார்த்தது பாதுகாப்பானது.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_24_cutoff_threat',
        stepId: 's24_sms',
        regionKey: 'rf_24_cutoff_threat',
        fallbackRegion: { top: 24, left: 6, width: 88, height: 28 },
        title: { en: 'Fake "9:30 PM Disconnection Tonight" Panic', hi: '"रात 9:30 बजे बिजली कटेगी" का नकली डर', /* [TRANSLATOR_CHECK] */ ta: '"இன்றிரவு 9:30 துண்டிப்பு" என்ற போலிப் பயம்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Night-time urgent disconnection alerts from mobile numbers are classic Indian utility scams.',
          hi: 'निजी नंबर से रात में बिजली कटने की चेतावनी हमेशा ठगी होती है।', /* [TRANSLATOR_CHECK] */
          ta: 'தனிநபர் எண்ணிலிருந்து வரும் இரவு நேரத் துண்டிப்பு மிரட்டல் எப்போதும் மோசடியே.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_24_personal_num',
        stepId: 's24_sms',
        regionKey: 'rf_24_personal_num',
        fallbackRegion: { top: 56, left: 6, width: 88, height: 22 },
        title: { en: 'Personal Number + Sideloaded {{url}}', hi: 'निजी मोबाइल व बाहरी {{url}} फाइल', /* [TRANSLATOR_CHECK] */ ta: 'தனிநபர் எண் + வெளிப்புற {{url}}' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Discoms never distribute bill or meter apps via APK attachments.',
          hi: 'बिजली बोर्ड कभी SMS या WhatsApp पर APK फाइल नहीं भेजता।', /* [TRANSLATOR_CHECK] */
          ta: 'மின்சார வாரியம் ஒருபோதும் APK கோப்புகளைச் செய்தி மூலம் அனுப்பாது.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_24_meter_apk',
        stepId: 's24_perms',
        regionKey: 'rf_24_meter_apk',
        fallbackRegion: { top: 20, left: 8, width: 84, height: 48 },
        title: { en: 'Meter App Asking for SMS & Screen Control', hi: 'मीटर ऐप द्वारा SMS व स्क्रीन नियंत्रण माँगना', /* [TRANSLATOR_CHECK] */ ta: 'SMS & திரைக் கட்டுப்பாடு கேட்கும் மீட்டர் செயலி' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Granting Accessibility + SMS lets attackers read OTPs and tap UPI pay screens.',
          hi: 'स्क्रीन नियंत्रण और SMS अनुमति से ठग आपके फोन पर खुद UPI भुगतान कर सकते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'SMS மற்றும் திரை அனுமதி கொடுத்தால் மோசடியாளர்கள் உங்கள் போனிலிருந்தே பணம் அனுப்பிவிடலாம்.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Panic threat claiming tonight 9:30 PM disconnection.', hi: 'रात 9:30 बजे बिजली कटने की जल्दबाज़ी भरी धमकी।', /* [TRANSLATOR_CHECK] */ ta: 'இன்றிரவு 9:30-க்கு இணைப்பு துண்டிக்கப்படும் என்ற மிரட்டல்.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Sending "{{url}}" APK from mobile {{sender}}.', hi: 'मोबाइल {{sender}} से "{{url}}" APK भेजना।', /* [TRANSLATOR_CHECK] */ ta: '{{sender}} எண்ணிலிருந்து "{{url}}" APK அனுப்புவது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Verify electricity/gas bills only on official discom websites or BBPS UPI apps; report fake utility SMS/numbers on Sanchar Saathi (Chakshu) or 1930.',
        hi: 'बिजली/गैस बिल केवल आधिकारिक पोर्टल या BBPS ऐप में जाँचें; फर्जी SMS संचार साथी (चक्षु) या 1930 पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'மின்சார/எரிவாயு கட்டணங்களை அதிகாரப்பூர்வ தளம் அல்லது BBPS செயலியில் சரிபார்க்கவும்; சக்ஷு அல்லது 1930-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'I4C / Power Discoms',
        label: { en: 'I4C & State Discom Advisory on Fake Power Cutoff & Smart_Meter.apk Scams', hi: 'नकली बिजली कटौती व Smart_Meter.apk ठगी पर I4C परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'போலி மின் துண்டிப்பு & Smart_Meter.apk மோசடி குறித்த I4C எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  // ---------------- LEVEL 9: GRANTS, CARD PHISH & DEEPFAKES (TIMED) ----------------
  {
    id: 'scn_25_reward_fastag_phish',
    level: 9,
    learningObjective: {
      en: 'Spot urgent midnight Reward-Points / FASTag blacklist links designed to harvest card CVV and OTPs.',
      hi: 'मध्यरात्रि रिवॉर्ड पॉइंट समाप्त या FASTag ब्लैकलिस्ट लिंक पहचानकर कार्ड CVV व OTP बचाना।', /* [TRANSLATOR_CHECK] */
      ta: 'நள்ளிரவு ரிவார்டு பாயிண்ட் / FASTag முடக்க இணைப்புகள் மூலம் கார்டு CVV & OTP திருடுவதைத் தடுத்தல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '8.1',
    channel: 'sms',
    timedSeconds: 45,
    deviceVariants: {
      android: { contextLabel: 'SMS Link + Fake Bank Form', headerTitle: 'SMS & Web' },
      iphone: { contextLabel: 'Messages + Safari Phish', headerTitle: 'Messages & Web' },
      tablet: { contextLabel: 'Tablet Messaging + Browser', headerTitle: 'Browser Phish' },
      laptop: { contextLabel: 'SMS / Email Phishing Page', headerTitle: 'Card Portal?' }
    },
    base: {
      brand: 'ApexCard Rewards',
      offer: { en: '₹6,420 Credit Card Points Expire Tonight Midnight!', hi: '₹6,420 क्रेडिट कार्ड पॉइंट्स आज रात 12 बजे समाप्त होंगे!', /* [TRANSLATOR_CHECK] */ ta: '₹6,420 கிரெடிட் கார்டு பாயிண்ட்கள் இன்று நள்ளிரவு காலாவதியாகின்றன!' /* [TRANSLATOR_CHECK] */ },
      url: 'apexcard-points-claim.in/redeem',
      amount: '₹6,420',
      sender: 'JD-APXCRD',
      person: { en: 'Card Points Cashback', hi: 'कार्ड पॉइंट्स कैशबैक', /* [TRANSLATOR_CHECK] */ ta: 'கார்டு பாயிண்ட் பணமாற்றம்' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'HighwayFASTag',
      offer: { en: 'FASTag Blacklisted — Toll Double Penalty Starts Midnight!', hi: 'FASTag ब्लैकलिस्ट — रात 12 बजे से दोगुना टोल जुर्माना!', /* [TRANSLATOR_CHECK] */ ta: 'FASTag முடக்கப்பட்டது — நள்ளிரவு முதல் இரட்டிப்பு அபராதம்!' /* [TRANSLATOR_CHECK] */ },
      url: 'fastag-nhai-kyc-update.co/fix',
      amount: '₹2,100',
      sender: 'BZ-FSTGKY',
      person: { en: 'Vehicle Tag KYC', hi: 'फास्टैग KYC अपडेट', /* [TRANSLATOR_CHECK] */ ta: 'FASTag KYC புதுப்பிப்பு' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's25_sms',
    steps: {
      s25_sms: {
        uiType: 'reward_expiry_sms',
        prompt: {
          en: 'An urgent midnight text arrives: "{{offer}}" with link {{url}}. What do you do?',
          hi: 'मध्यरात्रि में अचानक संदेश आता है: "{{offer}}" साथ में लिंक {{url}}। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '"{{offer}}" என நள்ளிரவு அவசரச் செய்தியுடன் {{url}} இணைப்பு வருகிறது. என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_25_domain',
            flagId: 'rf_25_short_domain',
            label: { en: 'Lookalike Expiry Domain ({{url}})', hi: 'नकली समाप्ति डोमेन ({{url}})', /* [TRANSLATOR_CHECK] */ ta: 'போலி இணையதள முகவரி ({{url}})' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Banks and NHAI manage points/FASTag strictly inside official banking apps — never via urgent midnight URLs like {{url}}.',
              hi: 'बैंक पॉइंट्स या FASTag केवल आधिकारिक ऐप में रहते हैं — {{url}} जैसे मध्यरात्रि लिंक हमेशा फ़िशिंग होते हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'ரிவார்டு பாயிண்ட்கள் & FASTag அதிகாரப்பூர்வ செயலியில் மட்டுமே நிர்வகிக்கப்படும்; {{url}} ஒரு போலி இணைப்பு.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c25_tap',
            label: { en: 'Open {{url}} quickly before midnight expires', hi: 'रात 12 बजे से पहले जल्दी {{url}} खोलें', /* [TRANSLATOR_CHECK] */ ta: 'நள்ளிரவு முடியும் முன் {{url}}-ஐத் திறக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's25_form'
          },
          {
            id: 'c25_app_check',
            label: { en: 'Ignore link; check status only inside official {{brand}} / bank app & report on cybercrime.gov.in', hi: 'लिंक छोड़ें; केवल आधिकारिक {{brand}} / बैंक ऐप में जाँचें और cybercrime.gov.in पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'இணைப்பைத் தவிர்த்து அதிகாரப்பூர்வ {{brand}} / வங்கிச் செயலியில் சரிபார்த்து cybercrime.gov.in-ல் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's25_sms',
              summary: {
                en: 'Spot on! Checking directly inside your bank/FASTag app renders midnight expiry scares powerless.',
                hi: 'बिलकुल सही! सीधे आधिकारिक ऐप जाँचने से आधी रात के नकली समाप्ति झांसे तुरंत बेअसर हो जाते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'மிகச் சரி! நேரடியாக வங்கி/FASTag செயலியில் சரிபார்த்ததால் நள்ளிரவு மிரட்டல் முறியடிக்கப்பட்டது.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c25_delete',
            label: { en: 'Delete the SMS without tapping {{url}}', hi: '{{url}} खोले बिना SMS हटा दें', /* [TRANSLATOR_CHECK] */ ta: '{{url}}-ஐத் தட்டாமல் SMS-ஐ நீக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's25_sms',
              summary: {
                en: 'Safe step! Deleting avoided the phishing page. Reporting "{{url}}" on Chakshu / Suspect Search keeps colleagues safe too.',
                hi: 'सुरक्षित कदम! आपने फ़िशिंग लिंक नहीं खोला। चक्षु या cybercrime.gov.in पर रिपोर्ट करना और मजबूत आदत है।', /* [TRANSLATOR_CHECK] */
                ta: 'பாதுகாப்பான முடிவு! சக்ஷு / cybercrime.gov.in-ல் புகாரளித்தால் மற்றவர்களும் தப்புவர்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s25_form: {
        uiType: 'card_cvv_phish',
        prompt: {
          en: 'The page on {{url}} asks for your 16-digit card number, expiry, CVV, and the bank OTP to "credit {{amount}} / unfreeze tag". What now?',
          hi: '{{url}} पेज "{{amount}} पाने / टैग चालू करने" के लिए 16-अंकीय कार्ड नंबर, CVV और बैंक OTP माँग रहा है। अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{url}} தளம் "{{amount}} பெற / FASTag திறக்க" 16 இலக்க கார்டு எண், CVV மற்றும் வங்கி OTP கேட்கிறது. என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_25_cvv',
            flagId: 'rf_25_cvv_otp',
            label: { en: 'Asking Full Card + CVV + OTP to "Redeem"', hi: 'रिडीम के नाम पर कार्ड + CVV + OTP', /* [TRANSLATOR_CHECK] */ ta: '"பணம் பெற" கார்டு + CVV + OTP கேட்பது' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Banks NEVER ask for CVV + transaction OTP to credit cashback points or unlock FASTag!',
              hi: 'कोई बैंक कैशबैक देने या FASTag खोलने के लिए कभी CVV और OTP नहीं माँगता!', /* [TRANSLATOR_CHECK] */
              ta: 'பாயிண்ட்களை மாற்றவோ FASTag திறக்கவோ எந்த வங்கியும் CVV மற்றும் OTP கேட்பதில்லை!' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c25_submit',
            label: { en: 'Enter card details & OTP to claim before 12:00 AM', hi: '12 बजे से पहले लाभ पाने हेतु कार्ड विवरण और OTP डाल दें', /* [TRANSLATOR_CHECK] */ ta: 'நள்ளிரவு முன் பெற கார்டு விவரம் & OTP உள்ளிடவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's25_form',
              summary: {
                en: 'Uh oh — entering CVV + OTP on {{url}} lets fraudsters charge international purchases or drain your card limit!',
                hi: 'ओह! {{url}} पर CVV व OTP डालने से ठग आपके कार्ड से बड़ी खरीददारी कर सकते हैं! यह पैटर्न फिर आएगा।', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ! CVV & OTP உள்ளிட்டால் மோசடியாளர்கள் உங்கள் கார்டு வரம்பை முழுமையாகப் பயன்படுத்திவிடுவார்கள்!' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c25_leave',
            label: { en: 'Close the page right away without entering card info', hi: 'कार्ड जानकारी डाले बिना तुरंत पेज बंद करें', /* [TRANSLATOR_CHECK] */ ta: 'கார்டு விவரம் உள்ளிடாமல் உடனே பக்கத்தை மூடவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's25_form',
              summary: {
                en: 'Good save! Stopping at the CVV form protected your card. Report "{{url}}" at cybercrime.gov.in so others aren’t caught.',
                hi: 'अच्छा बचाव! CVV फॉर्म देखते ही रुकने से कार्ड सुरक्षित रहा। "{{url}}" की रिपोर्ट cybercrime.gov.in पर करें।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல தப்பிப்பு! CVV படிவத்தில் நிறுத்தியதால் கார்டு தப்பியது. cybercrime.gov.in-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c25_report',
            label: { en: 'Close page, check official bank/FASTag app directly, and report "{{url}}" at cybercrime.gov.in / 1930', hi: 'पेज बंद करें, आधिकारिक बैंक/FASTag ऐप जाँचें और "{{url}}" को cybercrime.gov.in / 1930 पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'பக்கத்தை மூடி, அதிகாரப்பூர்வ செயலியில் சரிபார்த்து, "{{url}}"-ஐ cybercrime.gov.in / 1930-ல் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's25_form',
              summary: {
                en: 'Sharp recovery! You spotted the CVV + OTP harvest, checked the official app, and reported the phishing link.',
                hi: 'शानदार सुधार! आपने CVV और OTP की चाल पहचान ली, आधिकारिक ऐप देखा और रिपोर्ट भी की।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த மீட்சி! CVV + OTP பொறியைக் கண்டறிந்து அதிகாரப்பூர்வ செயலியில் சரிபார்த்துப் புகாரளித்தீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_25_short_domain',
        stepId: 's25_sms',
        regionKey: 'rf_25_short_domain',
        fallbackRegion: { top: 44, left: 6, width: 88, height: 26 },
        title: { en: 'Fake Expiry URL "{{url}}"', hi: 'नकली समाप्ति लिंक "{{url}}"', /* [TRANSLATOR_CHECK] */ ta: 'போலி காலாவதி இணைப்பு "{{url}}"' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Credit card points and FASTag KYC never live on third-party URLs with countdown panic.',
          hi: 'कार्ड पॉइंट्स व FASTag के लिए बैंक कभी बाहरी वेबसाइट पर रात 12 बजे की समयसीमा नहीं रखते।', /* [TRANSLATOR_CHECK] */
          ta: 'கார்டு பாயிண்ட்கள் மற்றும் FASTag-க்கு வங்கிகள் வெளிப்புற இணையதள இணைப்புகளை அனுப்புவதில்லை.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_25_cvv_otp',
        stepId: 's25_form',
        regionKey: 'rf_25_cvv_otp',
        fallbackRegion: { top: 24, left: 6, width: 88, height: 48 },
        title: { en: 'Requesting Card + CVV + OTP "To Credit Cash"', hi: 'पैसे पाने के लिए कार्ड + CVV + OTP माँगना', /* [TRANSLATOR_CHECK] */ ta: 'பணம் வர கார்டு + CVV + OTP கேட்பது' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'CVV and OTP are strictly for debits — never needed to redeem points or verify FASTag.',
          hi: 'CVV व OTP केवल पैसे कटने के लिए होते हैं — रिवॉर्ड पाने के लिए कभी नहीं।', /* [TRANSLATOR_CHECK] */
          ta: 'CVV மற்றும் OTP பணம் செலுத்த மட்டுமே — ரிவார்டு பெறத் தேவையில்லை.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Fake midnight urgency claiming {{offer}}.', hi: '{{offer}} को लेकर आधी रात की झूठी जल्दबाज़ी।', /* [TRANSLATOR_CHECK] */ ta: '{{offer}} குறித்த போலி நள்ளிரவு அவசரம்.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Lookalike URL "{{url}}" requesting card CVV and OTP.', hi: 'नकली साइट "{{url}}" पर कार्ड CVV व OTP माँगना।', /* [TRANSLATOR_CHECK] */ ta: 'போலித் தளம் "{{url}}" கார்டு CVV மற்றும் OTP கேட்பது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Manage card reward points and FASTag strictly inside official bank apps; report phishing SMS/URLs on cybercrime.gov.in or Chakshu (1930 if charged).',
        hi: 'कार्ड पॉइंट्स व FASTag केवल आधिकारिक बैंक ऐप में देखें; फर्जी लिंक cybercrime.gov.in या चक्षु पर रिपोर्ट करें (नुकसान पर 1930)।', /* [TRANSLATOR_CHECK] */
        ta: 'கார்டு பாயிண்ட்கள் & FASTag-ஐ அதிகாரப்பூர்வ செயலியில் மட்டும் கையாளுங்கள்; cybercrime.gov.in / 1930-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'RBI / I4C',
        label: { en: 'RBI & I4C Advisory on Card Reward-Point & FASTag Phishing', hi: 'क्रेडिट कार्ड पॉइंट व FASTag फ़िशिंग पर RBI व I4C परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'கார்டு ரிவார்டு & FASTag ஃபிஷிங் குறித்த RBI & I4C எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  {
    id: 'scn_26_fake_research_grant',
    level: 9,
    learningObjective: {
      en: 'Verify high-value research grant emails and refuse upfront "MoU clearance deposits" to external accounts.',
      hi: 'बड़े रिसर्च ग्रांट ईमेल की सत्यता जाँचना और अग्रिम "MoU/प्रोसेसिंग शुल्क" जमा करने से मना करना।', /* [TRANSLATOR_CHECK] */
      ta: 'பெரிய ஆய்வு மானிய மின்னஞ்சல்களைச் சரிபார்த்து முன்கூட்டியே "MoU / செயலாக்கக் கட்டணம்" செலுத்துவதைத் தவிர்த்தல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '8.2',
    channel: 'email',
    timedSeconds: 50,
    deviceVariants: {
      android: { contextLabel: 'Institute Mobile Webmail', headerTitle: 'Lab Mail' },
      iphone: { contextLabel: 'Institute iOS Mail', headerTitle: 'Lab Mail' },
      tablet: { contextLabel: 'Tablet Webmail', headerTitle: 'Lab Mail' },
      laptop: { contextLabel: 'Desktop Institute Webmail', headerTitle: 'AcSIR Mail' }
    },
    base: {
      brand: 'IIT-Tech Consortium',
      offer: { en: '₹1.8 Crore Joint AI & Energy Research Grant Pre-Approval', hi: '₹1.8 करोड़ संयुक्त AI व ऊर्जा रिसर्च ग्रांट स्वीकृति', /* [TRANSLATOR_CHECK] */ ta: '₹1.8 கோடி கூட்டு AI & ஆற்றல் ஆய்வு மானியம்' /* [TRANSLATOR_CHECK] */ },
      url: 'grants@iit-consortium-gov.in.net',
      amount: '₹2,40,000',
      sender: 'grants@iit-consortium-gov.in.net',
      person: { en: 'Prof. Arvind Krishnan (Grant Chair)', hi: 'प्रो. अरविंद कृष्णन (ग्रांट अध्यक्ष)', /* [TRANSLATOR_CHECK] */ ta: 'பேரா. அரவிந்த் கிருஷ்ணன் (மானியத் தலைவர்)' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'DRDO Innovation Wing',
      offer: { en: '₹2.5 Crore Drone-Sensor Collaborative Grant Selected!', hi: '₹2.5 करोड़ ड्रोन-सेंसर रिसर्च ग्रांट चयन!', /* [TRANSLATOR_CHECK] */ ta: '₹2.5 கோடி டிரோன்-சென்சார் ஆய்வு மானியம் தேர்வு!' /* [TRANSLATOR_CHECK] */ },
      url: 'nodal-desk@drdo-projects-in.org',
      amount: '₹3,10,000',
      sender: 'nodal-desk@drdo-projects-in.org',
      person: { en: 'Dr. R. Subramanian (Project Nodal)', hi: 'डॉ. आर. सुब्रमण्यन (नोडल अधिकारी)', /* [TRANSLATOR_CHECK] */ ta: 'டாக்டர் ஆர். சுப்ரமணியன் (திட்ட அதிகாரி)' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's26_email',
    steps: {
      s26_email: {
        uiType: 'grant_letter_email',
        prompt: {
          en: 'You receive an official-looking PDF grant notice from {{person}} ({{sender}}): "{{offer}} — confirm today to keep priority slot." What do you do?',
          hi: '{{person}} ({{sender}}) से सरकारी मुहर लगा ग्रांट पत्र आया: "{{offer}} — आज स्लॉट लॉक करें"। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{person}} ({{sender}}) இலச்சினையுடன் "{{offer}} — இன்று உறுதிப்படுத்தவும்" என மின்னஞ்சல் அனுப்புகிறார். என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_26_domain',
            flagId: 'rf_26_sender_domain',
            label: { en: 'Spoofed Email Domain ({{sender}})', hi: 'नकली डोमेन ({{sender}})', /* [TRANSLATOR_CHECK] */ ta: 'போலி மின்னஞ்சல் தளம் ({{sender}})' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Look closely at "{{sender}}": real IIT/DRDO/ministry offices write from .ac.in or .gov.in — NOT .in.net or .org lookalikes!',
              hi: '"{{sender}}" ध्यान से देखें: असली IIT/मंत्रालय ईमेल .ac.in या .gov.in से आते हैं, .in.net या .org से नहीं!', /* [TRANSLATOR_CHECK] */
              ta: '"{{sender}}"-ஐக் கவனியுங்கள்: உண்மையான IIT/அரசு மின்னஞ்சல்கள் .ac.in அல்லது .gov.in-ல் மட்டுமே வரும்!' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c26_reply',
            label: { en: 'Reply asking for the MoU steps so the lab doesn’t miss the grant window', hi: 'ग्रांट हाथ से न जाए इसलिए MoU प्रक्रिया पूछते हुए उत्तर दें', /* [TRANSLATOR_CHECK] */ ta: 'மானியம் தவறிவிடக் கூடாது என MoU விவரம் கேட்டுப் பதிலளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's26_invoice'
          },
          {
            id: 'c26_verify_sric',
            label: { en: 'Do NOT reply; route directly to Sponsored Research & Finance Office to verify via .ac.in/.gov.in directory', hi: 'जवाब न दें; सीधे संस्थान के स्पॉन्सर्ड रिसर्च व वित्त विभाग से असली .ac.in/.gov.in पते पर जाँच कराएँ', /* [TRANSLATOR_CHECK] */ ta: 'பதிலளிக்காமல் நிறுவனத்தின் ஆய்வு & நிதிப் பிரிவு வழியாக .ac.in/.gov.in தளத்தில் சரிபார்க்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's26_email',
              summary: {
                en: 'Gold-standard academic governance! Routing high-value grant claims through institutional finance/SRIC stops forged-letter scams immediately.',
                hi: 'सर्वोत्तम संस्थागत सतर्कता! किसी भी ग्रांट पत्र की जाँच रिसर्च व वित्त कार्यालय के माध्यम से कराना सबसे सुरक्षित है।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த நிறுவனப் பாதுகாப்பு! ஆய்வு மானியங்களை நிதி/ஆய்வுப் பிரிவு வழியாகச் சரிபார்ப்பதே பாதுகாப்பானது.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c26_ignore',
            label: { en: 'Mark the email as spam without replying', hi: 'बिना जवाब दिए ईमेल को स्पैम मार्क करें', /* [TRANSLATOR_CHECK] */ ta: 'பதிலளிக்காமல் மின்னஞ்சலை Spam எனக் குறிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's26_email',
              summary: {
                en: 'Safe step! Avoiding engagement kept your lab safe. Alerting Finance/IT helps warn other principal investigators too.',
                hi: 'सुरक्षित कदम! आपने जवाब नहीं दिया। वित्त और IT विभाग को बताने से अन्य वैज्ञानिक भी सतर्क हो जाएँगे।', /* [TRANSLATOR_CHECK] */
                ta: 'பாதுகாப்பான முடிவு! நிதி மற்றும் IT பிரிவுக்குத் தெரிவித்தால் மற்ற ஆராய்ச்சியாளர்களும் விழிப்புடன் இருப்பர்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s26_invoice: {
        uiType: 'grant_deposit_invoice',
        prompt: {
          en: '{{person}} replies with an urgent "MoU & Equipment Escrow Clearance Deposit" invoice of {{amount}} due before 4 PM today. What now?',
          hi: '{{person}} आज शाम 4 बजे से पहले {{amount}} का "MoU व उपकरण क्लियरेंस जमा" भरने का बिल भेजते हैं। अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{person}} இன்று மாலை 4 மணிக்குள் {{amount}} "MoU & கருவி அனுமதி வைப்பு" செலுத்தச் சொல்லி பில் அனுப்புகிறார். என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_26_fee',
            flagId: 'rf_26_upfront_fee',
            label: { en: 'Upfront {{amount}} Grant Clearance Fee', hi: 'ग्रांट पाने से पहले {{amount}} शुल्क', /* [TRANSLATOR_CHECK] */ ta: 'மானியம் பெற முன்கூட்டியே {{amount}} கட்டணம்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Real CSIR/DST/DRDO/IIT research grants NEVER ask an institute or PI to pay upfront registration/clearance deposits to unlock funding!',
              hi: 'असली सरकारी या IIT रिसर्च ग्रांट कभी भी फंड जारी करने के लिए पहले पैसे जमा करने को नहीं कहते!', /* [TRANSLATOR_CHECK] */
              ta: 'உண்மையான CSIR/DRDO/IIT ஆய்வு மானியங்கள் ஒருபோதும் முன்கூட்டியே கட்டணம் செலுத்தச் சொல்வதில்லை!' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c26_pay_fee',
            label: { en: 'Fast-track the {{amount}} clearance deposit before 4 PM deadline', hi: '4 बजे से पहले {{amount}} क्लियरेंस जमा भेज दें', /* [TRANSLATOR_CHECK] */ ta: '4 மணிக்குள் {{amount}} வைப்புத் தொகையை அனுப்பவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's26_invoice',
              summary: {
                en: 'Uh oh — paying an upfront "clearance fee" for a fake research grant mirrors real crore-rupee university scams in India!',
                hi: 'ओह! नकली रिसर्च ग्रांट के लिए अग्रिम शुल्क देना भारत में विश्वविद्यालयों के साथ हुई करोड़ों की ठगी जैसा जाल है।', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ! போலி ஆய்வு மானியத்திற்காக முன்பணம் செலுத்துவது பல கோடி ரூபாய் பல்கலைக்கழக மோசடியைப் போன்றது!' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c26_decline',
            label: { en: 'Stop immediately and refuse any upfront deposit', hi: 'तुरंत रुकें और किसी भी अग्रिम भुगतान से मना करें', /* [TRANSLATOR_CHECK] */ ta: 'உடனே நிறுத்தி முன்பணம் செலுத்த மறுக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's26_invoice',
              summary: {
                en: 'Good save! Legitimate grants disburse funds — never collect upfront deposits. Report "{{sender}}" to Lab IT & cybercrime.gov.in.',
                hi: 'अच्छा बचाव! असली ग्रांट फंड देते हैं, पहले शुल्क नहीं माँगते। "{{sender}}" को IT व cybercrime.gov.in पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல தப்பிப்பு! {{sender}}-ஐ ஆய்வக IT மற்றும் cybercrime.gov.in-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c26_escalate_report',
            label: { en: 'Reject invoice, alert Finance/Directorate + Lab IT, and report "{{sender}}" on cybercrime.gov.in', hi: 'बिल अस्वीकार करें, वित्त विभाग व IT को सूचित करें और "{{sender}}" को cybercrime.gov.in पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */ ta: 'பில்லை நிராகரித்து, நிதி & IT பிரிவுக்குத் தெரிவித்து, "{{sender}}"-ஐ cybercrime.gov.in-ல் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's26_invoice',
              summary: {
                en: 'Spot on! You flagged the upfront deposit red trap, protected {{amount}}, and alerted the institute before anyone else responded.',
                hi: 'बिलकुल सही! अग्रिम शुल्क के जाल को पहचानकर आपने {{amount}} बचाए और पूरे संस्थान को भी सचेत किया।', /* [TRANSLATOR_CHECK] */
                ta: 'மிகச் சரி! முன்கூட்டியக் கட்டணப் பொறியைத் தடுத்து {{amount}}-ஐக் காத்து நிறுவனத்தையும் எச்சரித்தீர்கள்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_26_sender_domain',
        stepId: 's26_email',
        regionKey: 'rf_26_sender_domain',
        fallbackRegion: { top: 8, left: 6, width: 88, height: 24 },
        title: { en: 'Spoofed Domain "{{sender}}" (Not .ac.in / .gov.in)', hi: 'नकली डोमेन "{{sender}}" (.ac.in/.gov.in नहीं)', /* [TRANSLATOR_CHECK] */ ta: 'போலி டொமைன் "{{sender}}" (.ac.in/.gov.in அல்ல)' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Grant impersonators add "-gov.in.net" or "-projects-in.org" to mimic official IIT and ministry emails.',
          hi: 'ठग असली संस्थाओं की नकल करने के लिए "-gov.in.net" या "-projects-in.org" जैसे डोमेन बनाते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'அரசு/IIT முகவரிகள் போலத் தோற்றமளிக்க "-gov.in.net" போன்ற போலி டொமைன்களைப் பயன்படுத்துகிறார்கள்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_26_upfront_fee',
        stepId: 's26_invoice',
        regionKey: 'rf_26_upfront_fee',
        fallbackRegion: { top: 24, left: 6, width: 88, height: 42 },
        title: { en: 'Demanding {{amount}} Upfront Clearance Deposit', hi: 'फंड से पहले {{amount}} क्लियरेंस शुल्क माँगना', /* [TRANSLATOR_CHECK] */ ta: 'மானியத்திற்கு முன் {{amount}} வைப்புக் கட்டணம்' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Real national grants never demand a payment to external bank accounts to unlock funding.',
          hi: 'असली सरकारी शोध अनुदान कभी फंड जारी करने के लिए अग्रिम भुगतान नहीं माँगते।', /* [TRANSLATOR_CHECK] */
          ta: 'உண்மையான அரசு ஆய்வு மானியங்கள் நிதி வழங்க முன்கூட்டியே கட்டணம் கேட்பதில்லை.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'External lookalike email domain "{{sender}}".', hi: 'आधिकारिक के बजाय बाहरी डोमेन "{{sender}}"।', /* [TRANSLATOR_CHECK] */ ta: 'அதிகாரப்பூர்வமற்ற போலி மின்னஞ்சல் "{{sender}}".' /* [TRANSLATOR_CHECK] */ },
        { en: 'Urgent same-day demand for {{amount}} clearance deposit.', hi: 'उसी दिन {{amount}} क्लियरेंस जमा करने का दबाव।', /* [TRANSLATOR_CHECK] */ ta: 'அன்றே {{amount}} அனுமதித் தொகை செலுத்த அவசரப்படுத்துவது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Route every high-value grant notice through institute Sponsored Research & Finance offices; report forged grant domains at cybercrime.gov.in / 1930.',
        hi: 'किसी भी बड़े ग्रांट ईमेल की पुष्टि संस्थान के रिसर्च व वित्त विभाग से कराएँ; नकली डोमेन cybercrime.gov.in / 1930 पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'அனைத்து மானிய அறிவிப்புகளையும் நிறுவன நிதி/ஆய்வுப் பிரிவு மூலம் சரிபார்க்கவும்; போலி முகவரிகளை cybercrime.gov.in / 1930-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'Indian Cyber Police / I4C',
        label: { en: 'Recent Indian University ₹2.46 Cr Fake DRDO/IIT Grant Scam Cases', hi: 'भारतीय विश्वविद्यालयों में नकली DRDO/IIT ग्रांट ठगी मामले', /* [TRANSLATOR_CHECK] */ ta: 'இந்தியப் பல்கலைக்கழக போலி ஆய்வு மானிய மோசடி வழக்குகள்' /* [TRANSLATOR_CHECK] */ }
      }
    }
  },

  {
    id: 'scn_27_deepfake_director_meet',
    level: 9,
    learningObjective: {
      en: 'Verify unusual payment/vendor-account changes made during choppy AI deepfake executive video calls.',
      hi: 'लैग या AI डीपफेक वीडियो कॉल में अचानक आए भुगतान/बैंक बदलाव निर्देश की अलग से फोन कर पुष्टि करना।', /* [TRANSLATOR_CHECK] */
      ta: 'தெளிவற்ற AI டீப்ஃபேக் வீடியோ அழைப்பில் வரும் திடீர் வங்கிக் கணக்கு மாற்ற உத்தரவைத் தனியே அழைத்துச் சரிபார்த்தல்.' /* [TRANSLATOR_CHECK] */
    },
    courseModule: '8.3',
    channel: 'video_call',
    timedSeconds: 45,
    deviceVariants: {
      android: { contextLabel: 'Mobile Video Meet Call', headerTitle: 'Meet Call' },
      iphone: { contextLabel: 'iPhone Video Meet Call', headerTitle: 'Meet Call' },
      tablet: { contextLabel: 'Tablet Video Conference', headerTitle: 'Conference' },
      laptop: { contextLabel: 'Desktop Zoom / Meet Call', headerTitle: 'Lab Video Meet' }
    },
    base: {
      brand: 'LabMeet Conference',
      offer: { en: 'Confidential Vendor Bank Update (Audio Lag — Follow Chat!)', hi: 'गोपनीय वेंडर बैंक बदलाव (आवाज़ कट रही — चैट पढ़ें!)', /* [TRANSLATOR_CHECK] */ ta: 'ரகசிய வங்கி மாற்றம் (ஒலி தாமதம் — Chat-ஐப் பார்க்கவும்!)' /* [TRANSLATOR_CHECK] */ },
      url: 'AcSIR-VendorEscrow-New A/C #9982',
      amount: '₹1,75,000',
      sender: 'Video looks like Lab Director (Muted/Glitchy)',
      person: { en: 'Institute Director (Video Feed)', hi: 'संस्थान निदेशक (वीडियो फीड)', /* [TRANSLATOR_CHECK] */ ta: 'நிறுவன இயக்குநர் (வீடியோ காட்சி)' /* [TRANSLATOR_CHECK] */ }
    },
    variant: {
      brand: 'WorkZoom Video',
      offer: { en: 'Urgent Audit Release — Wire Before Portal Cutoff!', hi: 'अत्यावश्यक ऑडिट भुगतान — पोर्टल बंद होने से पहले भेजें!', /* [TRANSLATOR_CHECK] */ ta: 'அவசரத் தணிக்கைத் தொகை — உடனே அனுப்பவும்!' /* [TRANSLATOR_CHECK] */ },
      url: 'Vendor-Settlement-New A/C #4419',
      amount: '₹2,60,000',
      sender: 'Video looks like Head of Finance (Low Res)',
      person: { en: 'Head of Finance (Video Tile)', hi: 'वित्त प्रमुख (वीडियो टाइल)', /* [TRANSLATOR_CHECK] */ ta: 'நிதிப் பிரிவுத் தலைவர் (வீடியோ)' /* [TRANSLATOR_CHECK] */ }
    },
    startStep: 's27_call',
    steps: {
      s27_call: {
        uiType: 'deepfake_meet_call',
        prompt: {
          en: 'On an unexpected video call, {{person}} appears briefly with slightly unnatural lip-sync, claiming poor audio and pointing to chat for an urgent {{amount}} transfer. What do you do?',
          hi: 'अचानक वीडियो कॉल पर {{person}} दिखते हैं पर होंठ व आवाज़ अस्वाभाविक लगते हैं — वे कहते हैं माइक खराब है, चैट देखकर {{amount}} भेज दें। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'திடீர் வீடியோ அழைப்பில் {{person}} போலத் தோற்றமளித்தாலும் குரல்/உதடு பொருந்தவில்லை; Chat-ஐப் பார்த்து {{amount}} அனுப்பச் சொல்கிறார்கள். என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_27_cam',
            flagId: 'rf_27_glitch_cam',
            label: { en: 'Unnatural Lip-Sync / Brief Loop Feed', hi: 'अस्वाभाविक होंठ मिलान / वीडियो लूप', /* [TRANSLATOR_CHECK] */ ta: 'பொருந்தாத உதட்டசைவு / வீடியோ தடுமாற்றம்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'AI deepfake calls use brief blurry overlays plus "mic lag" excuses to push commands through meeting chat.',
              hi: 'AI डीपफेक कॉल जानबूझकर धुंधला वीडियो और "नेटवर्क/माइक खराब" का बहाना बनाकर चैट से आदेश देती हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'AI டீப்ஃபேக் அழைப்புகள் மங்கலான வீடியோ & "ஒலி தாமதம்" சாக்கு சொல்லி Chat மூலம் பணம் கேட்கின்றன.' /* [TRANSLATOR_CHECK] */
            }
          },
          {
            id: 'insp_27_excuse',
            flagId: 'rf_27_audio_excuse',
            label: { en: '"Read Chat Only" Urgency', hi: '"सिर्फ चैट पढ़ें" का दबाव', /* [TRANSLATOR_CHECK] */ ta: '"Chat மட்டும் படியுங்கள்" என்ற அவசரம்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Refusing live two-way conversation hides voice mismatch and synthetic video artifacts.',
              hi: 'सीधी दो-तरफ़ा बातचीत टालना नकली आवाज़ और डीपफेक को छिपाने का तरीका है।', /* [TRANSLATOR_CHECK] */
              ta: 'நேரடி உரையாடலைத் தவிர்ப்பது செயற்கை வீடியோ/குரல் குறைகளை மறைப்பதற்கான உத்தி.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c27_open_chat',
            label: { en: 'Open meeting chat to read which account {{person}} needs funded', hi: 'खाता विवरण देखने के लिए मीटिंग चैट खोलें', /* [TRANSLATOR_CHECK] */ ta: 'வங்கிக் கணக்கு விவரத்தைப் பார்க்க Meeting Chat-ஐத் திறக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'risky',
            nextStep: 's27_chat'
          },
          {
            id: 'c27_verify_oob',
            label: { en: 'Pause — call {{person}} on their saved internal desk/mobile line and follow official ERP approval workflow', hi: 'रुकें — {{person}} के सहेजे हुए आंतरिक नंबर पर कॉल करें और आधिकारिक ERP अनुमोदन प्रक्रिया अपनाएँ', /* [TRANSLATOR_CHECK] */ ta: 'நிறுத்துங்கள் — {{person}}-ன் பதிவு செய்யப்பட்ட அலுவலக எண்ணில் அழைத்து அதிகாரப்பூர்வ ERP நடைமுறையைப் பின்பற்றவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's27_call',
              summary: {
                en: 'Spot on! Even convincing video tiles can be real-time deepfakes — out-of-band phone + ERP checks stop executive BEC fraud cleanly.',
                hi: 'बिलकुल सही! वीडियो कॉल भी AI डीपफेक हो सकता है — अलग से फोन कॉल और आधिकारिक ERP जांच सबसे मजबूत सुरक्षा है।', /* [TRANSLATOR_CHECK] */
                ta: 'மிகச் சரி! வீடியோ அழைப்புகளும் டீப்ஃபேக்காக இருக்கலாம் — தனி அழைப்பு & ERP சரிபார்ப்பு முழுப் பாதுகாப்பைத் தரும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c27_hangup',
            label: { en: 'Disconnect the glitchy call without reading chat', hi: 'चैट खोले बिना अजीब कॉल काट दें', /* [TRANSLATOR_CHECK] */ ta: 'Chat-ஐத் திறக்காமல் சந்தேக அழைப்பைத் துண்டிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's27_call',
              summary: {
                en: 'Safe step! Exiting prevented a rush trap. Calling {{person}} directly on their saved number & alerting IT catches an active impersonation.',
                hi: 'सुरक्षित कदम! आपने जल्दबाज़ी से खुद को बचाया। {{person}} व IT विभाग को सचेत करने से अन्य लोग भी बचते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'பாதுகாப்பான முடிவு! {{person}} & IT பிரிவுக்குத் தெரிவித்தால் மற்ற ஊழியர்களும் காக்கப்படுவர்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      },
      s27_chat: {
        uiType: 'deepfake_meet_chat',
        prompt: {
          en: 'In chat they write: "Confidential! Wire {{amount}} to new account {{url}} right now, tell no one until audit finishes." What now?',
          hi: 'चैट में लिखा है: "गोपनीय! अभी नए खाते {{url}} में {{amount}} भेजें, ऑडिट तक किसी को न बताएँ।" अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'Chat-ல் "ரகசியம்! உடனே {{url}} கணக்கிற்கு {{amount}} அனுப்புங்கள், யாரிடமும் சொல்லாதீர்கள்" என்கிறார்கள். என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_27_bank',
            flagId: 'rf_27_bank_change',
            label: { en: 'Secrecy + Sudden Bank Change ({{url}})', hi: 'गोपनीयता व अचानक बैंक खाता बदलाव', /* [TRANSLATOR_CHECK] */ ta: 'ரகசியம் & திடீர் வங்கிக் கணக்கு மாற்றம்' /* [TRANSLATOR_CHECK] */ },
            detail: {
              en: 'Bypassing multi-signature finance checks under "secrecy" to pay a new account is classic deepfake BEC fraud.',
              hi: '"गोपनीयता" कहकर नियमित वित्त जाँच के बिना नए खाते में पैसा मँगवाना डीपफेक BEC ठगी की पहचान है।', /* [TRANSLATOR_CHECK] */
              ta: '"ரகசியம்" எனக் கூறி வழக்கமான நிதிச் சரிபார்ப்பைத் தவிர்ப்பது டீப்ஃபேக் BEC மோசடியின் அடையாளம்.' /* [TRANSLATOR_CHECK] */
            }
          }
        ],
        choices: [
          {
            id: 'c27_wire',
            label: { en: 'Process the {{amount}} payment discreetly since you saw their face on video', hi: 'वीडियो पर चेहरा दिखने के कारण चुपचाप {{amount}} भेज दें', /* [TRANSLATOR_CHECK] */ ta: 'வீடியோவில் முகத்தைப் பார்த்ததால் ரகசியமாக {{amount}} அனுப்பவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's27_chat',
              summary: {
                en: 'Uh oh — "seeing a face on a choppy video call" is no longer proof in the AI era! Always enforce two-person ERP + callback verification.',
                hi: 'ओह! AI के दौर में वीडियो कॉल पर चेहरा दिखना भी सबूत नहीं है! हमेशा अलग फोन और ERP जाँच अनिवार्य रखें।', /* [TRANSLATOR_CHECK] */
                ta: 'அச்சச்சோ! AI காலத்தில் வீடியோ முகமும் போலியாக இருக்கலாம்! எப்போதும் ERP + தனி அழைப்புச் சரிபார்ப்பு அவசியம்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c27_refuse',
            label: { en: 'Refuse via chat and close the meeting call', hi: 'चैट में मना कर मीटिंग कॉल बंद करें', /* [TRANSLATOR_CHECK] */ ta: 'Chat-ல் மறுத்து மீட்டிங் அழைப்பைத் துண்டிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's27_chat',
              summary: {
                en: 'Good save! Refusing unverified account changes saved {{amount}}. Now alert {{person}}, Finance & Lab IT (plus 1930 if any money moved).',
                hi: 'अच्छा बचाव! {{amount}} सुरक्षित रहे। अब तुरंत {{person}}, वित्त विभाग और लैब IT को सूचित करें।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல தப்பிப்பு! {{amount}} தப்பியது. உடனே {{person}}, நிதி & IT பிரிவுக்குத் தெரிவிக்கவும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          },
          {
            id: 'c27_verify_report',
            label: { en: 'Send nothing, call {{person}} on saved line to confirm, and alert Finance + IT + cybercrime.gov.in', hi: 'कुछ न भेजें, {{person}} को सहेजे नंबर पर कॉल करें और वित्त विभाग, IT व cybercrime.gov.in को सूचित करें', /* [TRANSLATOR_CHECK] */ ta: 'எதுவும் அனுப்பாமல் {{person}}-க்குத் தனியே அழைத்து உறுதிப்படுத்தி, நிதி, IT & cybercrime.gov.in-க்குத் தெரிவிக்கவும்' /* [TRANSLATOR_CHECK] */ },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's27_chat',
              summary: {
                en: 'Pro cyber defence! Combining out-of-band callback with IT/cyber reporting defeats even AI deepfake video meetings.',
                hi: 'बेहतरीन सुरक्षा! अलग से फोन कर पुष्टि और IT रिपोर्टिंग मिलकर AI डीपफेक वीडियो मीटिंग को भी विफल कर देते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த சைபர் பாதுகாப்பு! தனி அழைப்பு மற்றும் IT புகார் AI டீப்ஃபேக் மீட்டிங் மோசடியையும் முறியடிக்கும்.' /* [TRANSLATOR_CHECK] */
              }
            }
          }
        ]
      }
    },
    redFlags: [
      {
        id: 'rf_27_glitch_cam',
        stepId: 's27_call',
        regionKey: 'rf_27_glitch_cam',
        fallbackRegion: { top: 8, left: 6, width: 88, height: 34 },
        title: { en: 'Choppy Deepfake Video Overlay', hi: 'लैग / अस्वाभाविक डीपफेक वीडियो', /* [TRANSLATOR_CHECK] */ ta: 'தடுமாறும் டீப்ஃபேக் வீடியோ காட்சி' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Synthetic AI video avatars often show brief loop glitches, stiff blinking, or blurred facial edges.',
          hi: 'AI डीपफेक वीडियो में अक्सर चेहरे के किनारों पर धुंधलापन या होंठों में बेमेल दिखता है।', /* [TRANSLATOR_CHECK] */
          ta: 'AI டீப்ஃபேக் வீடியோக்களில் முக விளிம்பு மங்கலாகவோ உதட்டசைவு பொருந்தாமலோ இருக்கும்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_27_audio_excuse',
        stepId: 's27_call',
        regionKey: 'rf_27_audio_excuse',
        fallbackRegion: { top: 46, left: 6, width: 88, height: 30 },
        title: { en: '"Mic Broken — Only Follow Chat" Trick', hi: '"माइक खराब है — केवल चैट पढ़ें" बहाना', /* [TRANSLATOR_CHECK] */ ta: '"மைக் பழுது — Chat-ஐ மட்டும் பாருங்கள்" சாக்கு' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Avoiding natural live Q&A prevents you from testing voice and identity nuances.',
          hi: 'सीधे सवाल-जवाब से बचने के लिए ठग अक्सर माइक या नेटवर्क खराब होने का बहाना बनाते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'நேரடிக் கேள்விகளைத் தவிர்க்கவே மைக் அல்லது நெட்வொர்க் பழுது எனக் கூறுகிறார்கள்.' /* [TRANSLATOR_CHECK] */
        }
      },
      {
        id: 'rf_27_bank_change',
        stepId: 's27_chat',
        regionKey: 'rf_27_bank_change',
        fallbackRegion: { top: 24, left: 6, width: 88, height: 42 },
        title: { en: 'Secrecy Rule + New Bank Account ({{url}})', hi: 'गोपनीयता शर्त व नया खाता ({{url}})', /* [TRANSLATOR_CHECK] */ ta: 'ரகசிய விதி + புதிய வங்கிக் கணக்கு ({{url}})' /* [TRANSLATOR_CHECK] */ },
        explanation: {
          en: 'Never bypass two-person finance verification regardless of who appears on a video call.',
          hi: 'वीडियो पर कोई भी दिखे, कभी दो-स्तरीय आधिकारिक वित्त अनुमोदन नियम न तोड़ें।', /* [TRANSLATOR_CHECK] */
          ta: 'வீடியோவில் யார் தோன்றினாலும் நிறுவனத்தின் இரு-நபர் நிதிச் சரிபார்ப்பைத் தவிர்க்காதீர்கள்.' /* [TRANSLATOR_CHECK] */
        }
      }
    ],
    reveal: {
      giveaways: [
        { en: 'Glitchy brief video paired with "mic lagging, read chat".', hi: 'अस्वाभाविक वीडियो और "माइक खराब, चैट पढ़ें" का बहाना।', /* [TRANSLATOR_CHECK] */ ta: 'மங்கலான வீடியோவுடன் "ஒலி பழுது, Chat படியுங்கள்" சாக்கு.' /* [TRANSLATOR_CHECK] */ },
        { en: 'Demand for {{amount}} transfer to new account {{url}} under secrecy.', hi: 'गोपनीयता के नाम पर नए खाते {{url}} में {{amount}} भेजने की माँग।', /* [TRANSLATOR_CHECK] */ ta: 'ரகசியமாகப் புதிய கணக்கு {{url}}-க்கு {{amount}} அனுப்பக் கோருவது.' /* [TRANSLATOR_CHECK] */ }
      ],
      nextTime: {
        en: 'Always confirm urgent vendor or payment changes by calling your colleague on a saved internal number and following ERP sign-off; report impersonation to IT & cybercrime.gov.in.',
        hi: 'किसी भी अचानक भुगतान आदेश की पुष्टि सहेजे हुए आंतरिक फोन व ERP से करें; डीपफेक प्रयास IT और cybercrime.gov.in पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'திடீர் பணப் பரிமாற்ற உத்தரவுகளைப் பதிவு செய்யப்பட்ட தொலைபேசி & ERP மூலம் உறுதிப்படுத்தி, IT & cybercrime.gov.in-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'CERT-In / I4C',
        label: { en: 'CERT-In & I4C Warning on AI Deepfake Executive Video Calls', hi: 'AI डीपफेक कार्यकारी वीडियो कॉल पर CERT-In व I4C चेतावनी', /* [TRANSLATOR_CHECK] */ ta: 'AI டீப்ஃபேக் வீடியோ அழைப்பு மோசடி குறித்த CERT-In & I4C எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
      }
    }
  }
];

/**
 * Pilot Batch of 6 real-life Indian youth, AI, dating, gaming, and campus/research scenarios.
 * Permanent scenario IDs remain independent of home track ordering in tracks.ts.
 */
export const PILOT_SCENARIOS: Scenario[] = [
  // #1 AI Research / Internship Liveness & Biometric KYC Harvest (Track: AI & deepfakes)
  {
    id: 'scn_p1_ai_liveness',
    trackId: 'careers',
    translationStatus: { hi: 'draft', ta: 'draft' },
    teaser: {
      en: 'Recruiter sent an AI video screening link',
      hi: 'रिक्रूटर ने AI वीडियो स्क्रीनिंग लिंक भेजा',
      ta: 'நிறுவனர் AI வீடியோ தேர்வு இணைப்பை அனுப்பினார்',
    },
    courseModule: '10.1',
    channel: 'social',
    learningObjective: {
      en: 'Spot fake "AI screening" links asking for live camera biometrics and Aadhaar scans before genuine hiring.',
      hi: 'असली नौकरी प्रक्रिया से पहले लाइव कैमरा बायोमेट्रिक और आधार स्कैन माँगने वाले नकली AI स्क्रीनिंग लिंक पहचानें।', /* [TRANSLATOR_CHECK] */
      ta: 'உண்மையான பணியமர்த்தலுக்கு முன் நேரடி கேமரா பயோமெட்ரிக் மற்றும் ஆதார் ஸ்கேன் கேட்கும் போலி AI இணைப்புகளை அடையாளம் காணுங்கள்.', /* [TRANSLATOR_CHECK] */
    },
    deviceVariants: {
      android: { contextLabel: 'Mobile Recruiting DM + Browser', headerTitle: 'LinkedPro Messages' },
      iphone: { contextLabel: 'iOS Recruiting DM + Safari', headerTitle: 'LinkedPro' },
      tablet: { contextLabel: 'Tablet Career App', headerTitle: 'LinkedPro Career Hub' },
      laptop: { contextLabel: 'Desktop Career Portal', headerTitle: 'LinkedPro Messaging' },
    },
    base: {
      brand: 'LinkedPro',
      offer: {
        en: 'AI Data & Model Evaluation Internship (Remote)',
        hi: 'AI डेटा और मॉडल मूल्यांकन इंटर्नशिप (रिमोट)', /* [TRANSLATOR_CHECK] */
        ta: 'AI தரவு & மாதிரி மதிப்பீட்டு பயிற்சி (தொலைநிலை)', /* [TRANSLATOR_CHECK] */
      },
      url: 'hire-ai-liveness-kyc.example/verify',
      amount: '₹30,000/month',
      sender: '@talent_desk_hr (Gmail / Telegram)',
      person: {
        en: 'Ananya Verma (Talent Partner)',
        hi: 'अनन्या वर्मा (रिक्रूटर)', /* [TRANSLATOR_CHECK] */
        ta: 'அனன்யா வர்மா (HR)', /* [TRANSLATOR_CHECK] */
      },
    },
    variant: {
      brand: 'RecruiterDesk',
      offer: {
        en: 'GenAI Prompt Analyst Trainee Fellowship',
        hi: 'GenAI प्रॉम्प्ट विश्लेषक ट्रेनी फ़ेलोशिप', /* [TRANSLATOR_CHECK] */
        ta: 'GenAI பயிற்சி ஆய்வாளர் திட்டம்', /* [TRANSLATOR_CHECK] */
      },
      url: 'onboard-ai-biometric-check.example',
      amount: '₹24,000/month',
      sender: 'hr.recruiterdesk@gmail.com',
      person: {
        en: 'Rohan Malhotra (Hiring Lead)',
        hi: 'रोहन मल्होत्रा (हायरिंग लीड)', /* [TRANSLATOR_CHECK] */
        ta: 'ரோஹன் மல்ஹோத்ரா (HR தலைவர்)', /* [TRANSLATOR_CHECK] */
      },
    },
    startStep: 's_p1_dm',
    steps: {
      s_p1_dm: {
        uiType: 'linkedin_internship_dm',
        prompt: {
          en: 'A recruiter messages about a {{offer}} paying {{amount}} and asks you to jump to Telegram + an external AI scan portal tonight. What do you do?',
          hi: 'एक रिक्रूटर {{amount}} स्टाइपेंड वाली {{offer}} के लिए Telegram और बाहरी AI स्कैन पोर्टल पर जाने को कहता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{amount}} உதவித்தொகை தரும் {{offer}}-க்கு Telegram மற்றும் வெளிப்புற AI ஸ்கேன் தளத்திற்குச் செல்லச் சொல்கிறார்கள். நீங்கள் என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p1_urgent',
            flagId: 'rf_p1_urgent_liveness',
            label: {
              en: 'Midnight deadline & Telegram jump',
              hi: 'आधी रात की समयसीमा और Telegram पर जाना', /* [TRANSLATOR_CHECK] */
              ta: 'நள்ளிரவு அவசரம் & Telegram மாற்றம்', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Pushing candidates off the platform to Telegram under a 1-night timer skips company audit trails.',
              hi: 'एक ही रात की जल्दबाज़ी में प्लेटफॉर्म से बाहर Telegram पर ले जाना कंपनी की आधिकारिक जाँच से बचने का तरीका है।', /* [TRANSLATOR_CHECK] */
              ta: 'ஒரு இரவு அவசரத்தில் Telegram-க்கு அழைத்துச் செல்வது அதிகாரப்பூர்வத் தடயத்தைத் தவிர்க்கும் உத்தி.', /* [TRANSLATOR_CHECK] */
            },
          },
          {
            id: 'insp_p1_link',
            flagId: 'rf_p1_off_platform',
            label: {
              en: 'External KYC portal ({{url}})',
              hi: 'बाहरी KYC पोर्टल ({{url}})', /* [TRANSLATOR_CHECK] */
              ta: 'வெளிப்புற KYC தளம் ({{url}})', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Lookalike URL "{{url}}" and generic {{sender}} do not match a verified employer domain.',
              hi: '"{{url}}" और सामान्य {{sender}} किसी सत्यापित कंपनी के डोमेन से मेल नहीं खाते।', /* [TRANSLATOR_CHECK] */
              ta: '"{{url}}" மற்றும் {{sender}} சரிபார்க்கப்பட்ட நிறுவன டொமைனுடன் பொருந்தவில்லை.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'cp1_open_link',
            label: {
              en: 'Open the AI screening link quickly so you do not miss the slot',
              hi: 'मौका न छूटे इसलिए तुरंत AI स्क्रीनिंग लिंक खोलें', /* [TRANSLATOR_CHECK] */
              ta: 'வாய்ப்பு தவறாமல் இருக்க உடனே AI ஸ்கேன் லிங்கைத் திறக்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'risky',
            nextStep: 's_p1_camera',
          },
          {
            id: 'cp1_verify_official',
            label: {
              en: 'Independently check the company’s official careers page / university placement cell',
              hi: 'कंपनी के आधिकारिक करियर पेज या कॉलेज प्लेसमेंट सेल से अलग से पुष्टि करें', /* [TRANSLATOR_CHECK] */
              ta: 'நிறுவனத்தின் அதிகாரப்பூர்வ வேலைவாய்ப்புப் பக்கம் அல்லது கல்லூரிப் பிரிவில் சரிபார்க்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p1_dm',
              summary: {
                en: 'Sharp thinking. Verifying through an official corporate careers page or college placement cell stops biometric harvesting before you share anything.',
                hi: 'सही कदम। आधिकारिक करियर पेज या प्लेसमेंट सेल से जाँचने से बायोमेट्रिक डेटा चोरी होने से पहले ही रुक जाता है।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த முடிவு. அதிகாரப்பூர்வ இணையதளம் மூலம் சரிபார்த்ததால் உங்கள் பயோமெட்ரிக் தரவு பாதுகாக்கப்பட்டது.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'cp1_ignore_dm',
            label: {
              en: 'Ignore the external link and stay inside the main platform',
              hi: 'बाहरी लिंक को अनदेखा करें और केवल मुख्य प्लेटफॉर्म पर रहें', /* [TRANSLATOR_CHECK] */
              ta: 'வெளிப்புற இணைப்பைத் தவிர்த்து முதன்மைத் தளத்திலேயே இருங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's_p1_dm',
              summary: {
                en: 'Good caution. Refusing the off-platform link kept you safe, and reporting the profile also protects other students in your batch.',
                hi: 'अच्छी सावधानी। बाहरी लिंक न खोलने से आप सुरक्षित रहे। प्रोफ़ाइल की रिपोर्ट करना अन्य छात्रों को भी बचाता है।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல கவனம். வெளிப்புற லிங்கைத் திறக்காதது பாதுகாத்தது. புகாரளிப்பது மற்றவர்களையும் காக்கும்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
        ],
      },
      s_p1_camera: {
        uiType: 'ai_liveness_camera_prompt',
        prompt: {
          en: 'The portal now asks for live camera access to record blinking, head turns, and your original Aadhaar card before showing the contract. What do you do?',
          hi: 'अब पोर्टल कॉन्ट्रैक्ट दिखाने से पहले पलक झपकाने, सिर घुमाने और असली आधार कार्ड का लाइव कैमरा वीडियो माँगता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'ஒப்பந்தத்தைக் காட்டும் முன் கண் சிமிட்டல், தலை திருப்பல் மற்றும் அசல் ஆதார் அட்டையைக் கேமராவில் காட்டக் கேட்கிறது. என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p1_cam_domain',
            flagId: 'rf_p1_fake_portal',
            label: {
              en: 'Unverified KYC URL ({{url}})',
              hi: 'असत्यापित KYC वेबसाइट ({{url}})', /* [TRANSLATOR_CHECK] */
              ta: 'சரிபார்க்கப்படாத KYC தளம் ({{url}})', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Browser URL "{{url}}" is an external domain harvesting ID documents outside regulated onboarding.',
              hi: 'वेब पता "{{url}}" एक बाहरी वेबसाइट है जो बिना किसी आधिकारिक प्रक्रिया के पहचान दस्तावेज़ इकट्ठा कर रही है।', /* [TRANSLATOR_CHECK] */
              ta: '"{{url}}" என்ற வெளிப்புற இணையதளம் அடையாள ஆவணங்களைச் சேகரிக்கிறது.', /* [TRANSLATOR_CHECK] */
            },
          },
          {
            id: 'insp_p1_liveness',
            flagId: 'rf_p1_aadhaar_video',
            label: {
              en: 'Blink / head-turn liveness + Aadhaar frame',
              hi: 'लाइवनेस वीडियो + आधार कार्ड दिखाने की माँग', /* [TRANSLATOR_CHECK] */
              ta: 'நேரடி முக அசைவு + ஆதார் காட்டும் கோரிக்கை', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Video-KYC systems use blink and head-turn checks to open bank or loan accounts. Attackers can replay your clip to impersonate you.',
              hi: 'बैंक/फ़िनटेक Video-KYC में पलक झपकाने और सिर घुमाने का उपयोग होता है। ठग इस क्लिप से आपके नाम पर खाता खोल सकते हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'வங்கி Video-KYC-ல் கண் சிமிட்டல்/தலை அசைவு பயன்படுகிறது. மோசடியாளர்கள் இதைக் கொண்டு உங்கள் பெயரில் கணக்குத் தொடங்கலாம்.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'cp1_allow_cam',
            label: {
              en: 'Grant camera permission, blink twice, and hold up my Aadhaar card',
              hi: 'कैमरा अनुमति दें, पलक झपकाएँ और आधार कार्ड दिखाएँ', /* [TRANSLATOR_CHECK] */
              ta: 'கேமரா அனுமதி கொடுத்து ஆதார் அட்டையைக் காட்டவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's_p1_camera',
              summary: {
                en: 'That recorded liveness clip and ID image can be abused to spoof fintech Video-KYC or open mule accounts. Catching this pattern in practice helps keep your biometrics protected.',
                hi: 'उस लाइव वीडियो और पहचान पत्र का दुरुपयोग नकली Video-KYC या म्यूल खाते खोलने में हो सकता है। अभ्यास में इसे पहचानना भविष्य के लिए सुरक्षित बनाता है।', /* [TRANSLATOR_CHECK] */
                ta: 'அந்த நேரடி வீடியோவும் அடையாள அட்டையும் போலி Video-KYC அல்லது மியூல் கணக்குத் திறக்கத் தவறாகப் பயன்படுத்தப்படலாம்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'cp1_close_cam',
            label: {
              en: 'Deny camera permission and close the tab immediately',
              hi: 'कैमरा अनुमति अस्वीकार करें और टैब तुरंत बंद करें', /* [TRANSLATOR_CHECK] */
              ta: 'கேமரா அனுமதியை மறுத்து உடனடியாகப் பக்கத்தை மூடுங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's_p1_camera',
              summary: {
                en: 'Close call! Stopping before granting camera access kept your biometrics safe. Reporting the recruiter profile on the platform prevents others from getting trapped.',
                hi: 'बच गए! कैमरा अनुमति न देने से आपका बायोमेट्रिक डेटा सुरक्षित रहा। प्लेटफॉर्म पर रिपोर्ट करना अन्यों को भी बचाएगा।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல வேளை! கேமரா அனுமதி கொடுக்காததால் உங்கள் தரவு காக்கப்பட்டது. புகாரளிப்பது மற்றவர்களுக்கும் உதவும்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'cp1_deny_report',
            label: {
              en: 'Deny camera access, close tab, and report the recruiter handle on platform + cybercrime.gov.in',
              hi: 'कैमरा अनुमति बंद करें और रिक्रूटर की रिपोर्ट प्लेटफॉर्म व cybercrime.gov.in पर करें', /* [TRANSLATOR_CHECK] */
              ta: 'கேமரா அனுமதியை மறுத்து தளத்திலும் cybercrime.gov.in-லும் புகாரளிக்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p1_camera',
              summary: {
                en: 'Well handled. Even after clicking the link, you spotted the biometric harvest trap and reported the account.',
                hi: 'बेहतरीन! लिंक खोलने के बाद भी आपने बायोमेट्रिक जाल पहचान लिया और समय पर रिपोर्ट की।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறப்பு. இணைப்பைத் திறந்த பிறகும் பயோமெட்ரிக் பொறியை உணர்ந்து புகாரளித்தீர்கள்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
        ],
      },
    },
    redFlags: [
      {
        id: 'rf_p1_urgent_liveness',
        stepId: 's_p1_dm',
        regionKey: 'rf_p1_urgent_liveness',
        fallbackRegion: { top: 45, left: 8, width: 84, height: 22 },
        title: {
          en: 'Off-Platform Jump & Midnight Urgency',
          hi: 'प्लेटफॉर्म से बाहर बुलाना और जल्दबाज़ी', /* [TRANSLATOR_CHECK] */
          ta: 'தளத்திற்கு வெளியே அழைத்தல் & அவசரம்', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Genuine internships rarely force you onto Telegram or demand same-night biometric onboarding before an interview.',
          hi: 'असली इंटर्नशिप आमतौर पर साक्षात्कार से पहले ही Telegram पर बुलाकर आधी रात को बायोमेट्रिक जाँच नहीं माँगतीं।', /* [TRANSLATOR_CHECK] */
          ta: 'உண்மையான பயிற்சிகள் பொதுவாக நேர்காணலுக்கு முன் Telegram-க்கு அழைத்து நள்ளிரவில் பயோமெட்ரிக் கேட்காது.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p1_off_platform',
        stepId: 's_p1_dm',
        regionKey: 'rf_p1_off_platform',
        fallbackRegion: { top: 68, left: 8, width: 84, height: 22 },
        title: {
          en: 'Generic Email & Lookalike Portal URL',
          hi: 'सामान्य ईमेल और संदिग्ध पोर्टल लिंक', /* [TRANSLATOR_CHECK] */
          ta: 'தனிப்பட்ட மின்னஞ்சல் & வெளிப்புற இணையதளம்', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: '{{sender}} and {{url}} are external to real company hiring domains.',
          hi: '{{sender}} और {{url}} वास्तविक कंपनी के आधिकारिक डोमेन से जुड़े नहीं हैं।', /* [TRANSLATOR_CHECK] */
          ta: '{{sender}} மற்றும் {{url}} உண்மையான நிறுவன டொமைனுக்கு வெளியே உள்ளன.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p1_aadhaar_video',
        stepId: 's_p1_camera',
        regionKey: 'rf_p1_aadhaar_video',
        fallbackRegion: { top: 46, left: 8, width: 84, height: 26 },
        title: {
          en: 'Liveness Gestures + Original ID Capture',
          hi: 'पलक झपकाना व असली पहचान पत्र दिखाना', /* [TRANSLATOR_CHECK] */
          ta: 'கண் சிமிட்டல் + அசல் அடையாள அட்டைப் பதிவு', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Blink/head-turn recordings plus clear Aadhaar frames are the exact inputs used to defeat Video-KYC checks for mule bank accounts.',
          hi: 'पलक झपकाने और आधार दिखाने वाले वीडियो का उपयोग बैंक/लोन Video-KYC को धोखा देकर म्यूल खाते खोलने में किया जा सकता है।', /* [TRANSLATOR_CHECK] */
          ta: 'கண் சிமிட்டல் மற்றும் ஆதார் வீடியோ பதிவுகள் வங்கி Video-KYC சரிபார்ப்பை ஏமாற்றப் பயன்படுத்தப்படலாம்.', /* [TRANSLATOR_CHECK] */
        },
      },
    ],
    reveal: {
      giveaways: [
        {
          en: 'Recruiter pushed Telegram/personal Gmail and a midnight screening cutoff.',
          hi: 'रिक्रूटर ने आधिकारिक पोर्टल छोड़ Telegram/निजी Gmail और रात की जल्दबाज़ी दिखाई।', /* [TRANSLATOR_CHECK] */
          ta: 'தளத்திற்கு வெளியே Telegram/தனிப்பட்ட மின்னஞ்சலுக்கு மாற்றி அவசரப்படுத்தினர்.', /* [TRANSLATOR_CHECK] */
        },
        {
          en: 'Requested blink/head-turn video plus original Aadhaar before any formal offer.',
          hi: 'बिना औपचारिक जॉब ऑफर के लाइव वीडियो-KYC (पलक झपकाना और आधार) माँगा गया।', /* [TRANSLATOR_CHECK] */
          ta: 'முறைப்படியான சலுகைக்கு முன்பே நேரடி முக அசைவு மற்றும் ஆதார் காட்டக் கேட்டனர்.', /* [TRANSLATOR_CHECK] */
        },
      ],
      nextTime: {
        en: 'Never submit blink/head-turn liveness videos or original Aadhaar on third-party interview links; check official domains or report at 1930 / cybercrime.gov.in.',
        hi: 'तीसरे पक्ष के इंटरव्यू लिंक पर कभी लाइवनेस वीडियो या आधार न दिखाएँ; आधिकारिक वेबसाइट से जाँचें या 1930 / cybercrime.gov.in पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'மூன்றாம் தரப்பு இணைப்புகளில் நேரடி முக வீடியோ அல்லது ஆதாரைக் காட்டாதீர்கள்; 1930 / cybercrime.gov.in-ல் புகாரளிக்கவும்.', /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'Advisory',
        label: {
          en: 'I4C / NCTAU Advisory on Fake AI Interview Biometric Harvesting',
          hi: 'I4C / NCTAU नकली AI इंटरव्यू बायोमेट्रिक चेतावनी', /* [TRANSLATOR_CHECK] */
          ta: 'போலி AI நேர்காணல் பயோமெட்ரிக் குறித்த I4C / NCTAU ஆலோசனை', /* [TRANSLATOR_CHECK] */
        },
        verificationNote: {
          en: '[VERIFY PRIMARY SOURCE] Cite exact I4C / CyberDost bulletin date/number prior to public release.',
          hi: '[VERIFY PRIMARY SOURCE] सार्वजनिक प्रकाशन से पहले I4C / CyberDost बुलेटिन संख्या जोड़ें।', /* [TRANSLATOR_CHECK] */
          ta: '[VERIFY PRIMARY SOURCE] வெளியீட்டிற்கு முன் I4C அறிக்கை எண்ணைச் சரிபார்க்கவும்.', /* [TRANSLATOR_CHECK] */
        },
      },
    },
  },

  // #5 Dating App -> Specific Venue "Cafe Trap" (Track: Dating & extortion)
  {
    id: 'scn_p2_dating_cafe',
    trackId: 'chats',
    translationStatus: { hi: 'draft', ta: 'draft' },
    teaser: {
      en: 'A new match insists on one small cafe',
      hi: 'नया मैच सिर्फ एक खास कैफे में मिलने की ज़िद करता है',
      ta: 'புதிய இணைப்பு ஒரு குறிப்பிட்ட கஃபேயில் மட்டும் சந்திக்கச் சொல்கிறது',
    },
    courseModule: '11.1',
    channel: 'dating',
    learningObjective: {
      en: 'Spot single-venue rigidity on dating apps and handle inflated bill + false-case intimidation safely.',
      hi: 'डेटिंग ऐप पर किसी एक अनजान कैफे की ज़िद पहचानें और बढ़े हुए बिल व झूठे केस की धमकी से सुरक्षित निकलें।', /* [TRANSLATOR_CHECK] */
      ta: 'டேட்டிங் செயலியில் குறிப்பிட்ட இடத்திற்கான பிடிவாதத்தையும் அதிக பில் + பொய் வழக்கு மிரட்டலையும் பாதுகாப்பாக எதிர்கொள்ளுங்கள்.', /* [TRANSLATOR_CHECK] */
    },
    deviceVariants: {
      android: { contextLabel: 'Dating Chat + Billing View', headerTitle: 'HeartBeat' },
      iphone: { contextLabel: 'iOS Dating App + Passbook', headerTitle: 'HeartBeat' },
      tablet: { contextLabel: 'Tablet Messaging', headerTitle: 'HeartBeat Chat' },
      laptop: { contextLabel: 'Desktop Messaging', headerTitle: 'HeartBeat Web' },
    },
    base: {
      brand: 'HeartBeat',
      offer: {
        en: 'Meet me at Velvet Gate Lounge near Metro Exit 2',
        hi: 'मेट्रो गेट 2 के पास वेलवेट गेट लाउंज में मिलते हैं', /* [TRANSLATOR_CHECK] */
        ta: 'மெட்ரோ கேட் 2 அருகே வெல்வெட் கேட் லவுஞ்சில் சந்திப்போம்', /* [TRANSLATOR_CHECK] */
      },
      url: 'Gate 2 Lane, Basement Floor',
      amount: '₹38,500',
      sender: '+91-98114-00291',
      person: {
        en: 'Riya Kapoor',
        hi: 'रिया कपूर', /* [TRANSLATOR_CHECK] */
        ta: 'ரியா கபூர்', /* [TRANSLATOR_CHECK] */
      },
    },
    variant: {
      brand: 'SparksIN',
      offer: {
        en: 'Only come to Aura Basement Cafe beside Ring Road Flyover',
        hi: 'रिंग रोड फ्लाईओवर के पास सिर्फ ऑरा बेसमेंट कैफे आना', /* [TRANSLATOR_CHECK] */
        ta: 'ரிங் ரோடு அருகே ஆரா பேஸ்மென்ட் கஃபேவுக்கு மட்டும் வாருங்கள்', /* [TRANSLATOR_CHECK] */
      },
      url: 'Side Alley Entrance, Ring Road',
      amount: '₹44,200',
      sender: '+91-97182-00418',
      person: {
        en: 'Neha Sen',
        hi: 'नेहा सेन', /* [TRANSLATOR_CHECK] */
        ta: 'நேஹா சென்', /* [TRANSLATOR_CHECK] */
      },
    },
    startStep: 's_p2_chat',
    steps: {
      s_p2_chat: {
        uiType: 'dating_venue_insistence',
        prompt: {
          en: 'A new match refuses public chains and video calls, insisting you meet only at an obscure lounge near a metro exit. What do you do?',
          hi: 'नया मैच मशहूर सार्वजनिक कैफे और वीडियो कॉल से मना करके केवल एक अनजान लाउंज में मिलने की ज़िद करता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'புதிய இணைப்பு பொது இடங்களையும் வீடியோ அழைப்பையும் மறுத்து ஒரு குறிப்பிட்ட அறிமுகமில்லாத லவுஞ்சில் மட்டும் சந்திக்க வலியுறுத்துகிறது. என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p2_switch',
            flagId: 'rf_p2_quick_switch',
            label: {
              en: 'Quick WhatsApp move & video call refusal',
              hi: 'तुरंत WhatsApp पर आना और वीडियो कॉल से बचना', /* [TRANSLATOR_CHECK] */
              ta: 'உடனே WhatsApp மாற்றம் & வீடியோ அழைப்பு மறுப்பு', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Moving off-app immediately and refusing a brief live video check leaves no verified identity.',
              hi: 'ऐप से तुरंत बाहर आकर छोटा वीडियो कॉल भी न करना फर्जी प्रोफ़ाइल का प्रमुख संकेत है।', /* [TRANSLATOR_CHECK] */
              ta: 'செயலியிலிருந்து உடனே வெளியேறி சிறிய வீடியோ அழைப்பைக் கூட மறுப்பது எச்சரிக்கை அறிகுறி.', /* [TRANSLATOR_CHECK] */
            },
          },
          {
            id: 'insp_p2_venue',
            flagId: 'rf_p2_venue_rigidity',
            label: {
              en: 'Insistence on one obscure basement lounge',
              hi: 'केवल एक अनजान बेसमेंट लाउंज की ज़िद', /* [TRANSLATOR_CHECK] */
              ta: 'ஒரு குறிப்பிட்ட பேஸ்மென்ட் லவுஞ்சுக்கான பிடிவாதம்', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Commission-linked café rings steer targets strictly to partner venues with altered menus and bouncers.',
              hi: 'कमीशन वाले कैफे रैकेट हमेशा अपने तय किए हुए महँगे व गुमनाम लाउंज में ही बुलाते हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'கமிஷன் அடிப்படையிலான மோசடி குழுக்கள் தங்கள் கூட்டணி கஃபேக்களுக்கு மட்டுமே அழைத்துச் செல்லும்.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'cp2_go_venue',
            label: {
              en: 'Go along to {{brand}} partner lounge so you don’t seem awkward',
              hi: 'अजीब न लगे इसलिए उनकी चुनी हुई जगह पर मिलने चले जाएँ', /* [TRANSLATOR_CHECK] */
              ta: 'சங்கடமாக இருக்கக் கூடாது என அவர்கள் சொன்ன இடத்திற்கே செல்லுங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'risky',
            nextStep: 's_p2_bill',
          },
          {
            id: 'cp2_neutral_unmatch',
            label: {
              en: 'Insist on a well-known public mall/café + quick video chat, or unmatch cleanly',
              hi: 'मशहूर सार्वजनिक कैफे व छोटे वीडियो कॉल की शर्त रखें, न मानने पर अनमैच करें', /* [TRANSLATOR_CHECK] */
              ta: 'அறியப்பட்ட பொது இடம் மற்றும் வீடியோ அழைப்பைக் கேளுங்கள், மறுத்தால் தொடர்பைத் துண்டியுங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p2_chat',
              summary: {
                en: 'Smart boundary. Insisting on neutral public venues you know (or stepping away when refused) shuts down venue-based extortion completely.',
                hi: 'सही सीमा। हमेशा अपने चुने हुए सुरक्षित सार्वजनिक स्थान पर मिलने या मना करने पर पीछे हटने से कैफे ट्रैप टल जाता है।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த எல்லை. பொதுவான பாதுகாப்பான இடங்களை வற்புறுத்தியது இடர் வலையைத் தடுத்தது.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'cp2_ghost',
            label: {
              en: 'Delay the meetup and stop replying',
              hi: 'मिलना टाल दें और जवाब देना बंद करें', /* [TRANSLATOR_CHECK] */
              ta: 'சந்திப்பைத் தள்ளிப்போட்டுப் பதிலளிப்பதை நிறுத்துங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's_p2_chat',
              summary: {
                en: 'You stayed out of harm’s way. Reporting suspicious venue-pushing profiles inside the dating app also helps protect other matches.',
                hi: 'आप सुरक्षित रहे। डेटिंग ऐप में संदिग्ध प्रोफ़ाइल को रिपोर्ट करना अन्य लोगों को भी बचाता है।', /* [TRANSLATOR_CHECK] */
                ta: 'நீங்கள் ஆபத்திலிருந்து விலகி இருந்தீர்கள். செயலியில் புகாரளிப்பது மற்றவர்களுக்கும் உதவும்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
        ],
      },
      s_p2_bill: {
        uiType: 'cafe_bill_coercion',
        prompt: {
          en: 'Your date ordered pricey drinks, slipped out to take a call, and staff hand you a {{amount}} bill while blocking the door. What do you do?',
          hi: 'आपकी डेट महँगे ऑर्डर देकर बाहर निकल गई और स्टाफ़ दरवाज़ा रोककर {{amount}} का बिल थमाता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'உடன் வந்தவர் விலை உயர்ந்தவற்றை ஆர்டர் செய்துவிட்டு வெளியேறிய பின், ஊழியர்கள் வழியை மறித்து {{amount}} பில் கொடுக்கிறார்கள். என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p2_bill',
            flagId: 'rf_p2_inflated_bill',
            label: {
              en: 'Inflated bill ({{amount}}) without printed menu',
              hi: 'बिना प्रिंट मेन्यू के {{amount}} का भारी बिल', /* [TRANSLATOR_CHECK] */
              ta: 'அச்சிடப்பட்ட மெனு இல்லாத {{amount}} பில்', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Altered digital menus and stacked phantom charges inflate ordinary café tabs by 10x–20x.',
              hi: 'बदले हुए डिजिटल मेन्यू और फ़र्ज़ी शुल्क जोड़कर सामान्य बिल को कई गुना बढ़ा दिया जाता है।', /* [TRANSLATOR_CHECK] */
              ta: 'மாற்றப்பட்ட டிஜிட்டல் மெனு மற்றும் கூடுதல் கட்டணங்களால் சாதாரண பில் பல மடங்கு உயர்த்தப்படுகிறது.', /* [TRANSLATOR_CHECK] */
            },
          },
          {
            id: 'insp_p2_threat',
            flagId: 'rf_p2_false_case_threat',
            label: {
              en: 'Bouncers threatening false harassment case',
              hi: 'बाउंसरों द्वारा झूठे केस की धमकी', /* [TRANSLATOR_CHECK] */
              ta: 'பொய் வழக்குப் போடுவதாகப் பாதுகாவலர் மிரட்டல்', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Threatening false legal cases is a psychological bluff meant to stop you from dialing 112 yourself.',
              hi: 'झूठे केस की धमकी केवल आपको डराकर तुरंत UPI कराने की चाल होती है ताकि आप खुद 112 पर कॉल न करें।', /* [TRANSLATOR_CHECK] */
              ta: 'நீங்களே 112-க்கு அழைப்பதைத் தடுக்கவே பொய் வழக்கு மிரட்டல் விடப்படுகிறது.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'cp2_panic_pay',
            label: {
              en: 'Pay the {{amount}} via card/UPI quietly so there is no police scene',
              hi: 'बदनामी से बचने के लिए चुपचाप {{amount}} का भुगतान कर दें', /* [TRANSLATOR_CHECK] */
              ta: 'பிரச்சனை வேண்டாம் என அமைதியாக {{amount}} செலுத்திவிடுங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's_p2_bill',
              summary: {
                en: 'Scammers count on fear of embarrassment to extract thousands cleanly. Practicing how to invoke 112 breaks that intimidation.',
                hi: 'ठग बदनामी के डर का फायदा उठाकर हज़ारों रुपये ऐंठते हैं। अभ्यास में यह स्थिति देखना सही प्रतिक्रिया तैयार करता है।', /* [TRANSLATOR_CHECK] */
                ta: 'அவமான பயத்தைப் பயன்படுத்திப் பணம் பறிப்பதே இதன் நோக்கம். 112 அழைக்கும் துணிவை இந்தப் பயிற்சி தரும்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'cp2_call_112',
            label: {
              en: 'Stay calm, dial 112 yourself from your phone, demand a printed GST bill, and alert a friend',
              hi: 'शांत रहें, खुद अपने फ़ोन से 112 पर कॉल करें, प्रिंटेड GST बिल माँगें और मित्र को लोकेशन भेजें', /* [TRANSLATOR_CHECK] */
              ta: 'அமைதியாக நீங்களே 112-க்கு அழைத்து, அச்சிடப்பட்ட GST பில் கேட்டு, நண்பருக்கும் தகவல் சொல்லுங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p2_bill',
              summary: {
                en: 'Courageous and effective. Calling 112 yourself turns the tables because extortion venues avoid real police verification.',
                hi: 'मज़बूत और सही कदम। खुद 112 पर कॉल करने से ऐसे अवैध कैफे नेटवर्क पीछे हट जाते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த பதில். நீங்களே 112-ஐ அழைப்பதால் மோசடி விடுதிகள் பின்வாங்கும்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'cp2_argue_only',
            label: {
              en: 'Offer to pay only for what you ordered without involving police',
              hi: 'पुलिस को बुलाए बिना केवल अपने हिस्से का बिल देने की बहस करें', /* [TRANSLATOR_CHECK] */
              ta: 'காவல்துறையை அழைக்காமல் நீங்கள் ஆர்டர் செய்ததற்கு மட்டும் தரப் பேசுங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's_p2_bill',
              summary: {
                en: 'Reasonable instinct, though bouncer-backed venues rarely negotiate fairly alone. Calling 112 and sharing live location gives immediate protection.',
                hi: 'तर्क सही है, पर बाउंसर वाली जगह पर अकेले बहस जोखिम भरी होती है। 112 पर कॉल करना तुरंत सुरक्षा देता है।', /* [TRANSLATOR_CHECK] */
                ta: 'நியாயமான எண்ணம், ஆனால் மிரட்டல் உள்ள இடத்தில் 112-க்கு அழைப்பதே உடனடிப் பாதுகாப்பு.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
        ],
      },
    },
    redFlags: [
      {
        id: 'rf_p2_quick_switch',
        stepId: 's_p2_chat',
        regionKey: 'rf_p2_quick_switch',
        fallbackRegion: { top: 28, left: 8, width: 84, height: 24 },
        title: {
          en: 'Immediate Off-App Shift & No Video Verification',
          hi: 'ऐप से बाहर जाना और वीडियो कॉल टालना', /* [TRANSLATOR_CHECK] */
          ta: 'செயலி மாற்றம் & வீடியோ அழைப்புத் தவிர்ப்பு', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Refusing both neutral public cafés and a short video check signals a high-risk trap.',
          hi: 'सार्वजनिक जगह और छोटे वीडियो कॉल दोनों से बचना बड़े जोखिम का संकेत है।', /* [TRANSLATOR_CHECK] */
          ta: 'பொது இடம் மற்றும் வீடியோ அழைப்பை மறுப்பது ஆபத்துக்கான அறிகுறி.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p2_venue_rigidity',
        stepId: 's_p2_chat',
        regionKey: 'rf_p2_venue_rigidity',
        fallbackRegion: { top: 55, left: 8, width: 84, height: 25 },
        title: {
          en: 'Fixed Obscure Lounge Only',
          hi: 'केवल एक गुमनाम लाउंज की ज़िद', /* [TRANSLATOR_CHECK] */
          ta: 'ஒரே அறிமுகமில்லாத இடத்திற்கான பிடிவாதம்', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Commission-linked dating traps typically restrict meetings strictly to one partner café.',
          hi: 'कमीशन वाले डेटिंग रैकेट हमेशा अपने पार्टनर कैफे के अलावा कहीं और मिलने से मना करते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'கமிஷன் மோசடிகள் எப்போதும் தங்கள் கூட்டணி கஃபேயில் மட்டுமே சந்திக்க வலியுறுத்தும்.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p2_inflated_bill',
        stepId: 's_p2_bill',
        regionKey: 'rf_p2_inflated_bill',
        fallbackRegion: { top: 34, left: 8, width: 84, height: 18 },
        title: {
          en: 'Sudden Disappearance + Inflated Tab',
          hi: 'डेट का अचानक गायब होना और भारी बिल', /* [TRANSLATOR_CHECK] */
          ta: 'திடீர் மறைவு + உயர்த்தப்பட்ட பில்', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Walkout before billing coupled with unlisted drink/cover charges is the hallmark of metro café extortion rackets.',
          hi: 'बिल आने से पहले साथी का निकल जाना और बिना मेन्यू के भारी चार्ज लगाना इस रैकेट का मुख्य तरीका है।', /* [TRANSLATOR_CHECK] */
          ta: 'பில் வரும் முன் வெளியேறி அசாதாரண தொகை கேட்பது இந்த மோசடியின் அடையாளம்.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p2_false_case_threat',
        stepId: 's_p2_bill',
        regionKey: 'rf_p2_false_case_threat',
        fallbackRegion: { top: 68, left: 8, width: 84, height: 24 },
        title: {
          en: 'Intimidation Using False Police Threats',
          hi: 'झूठे पुलिस केस की धमकी', /* [TRANSLATOR_CHECK] */
          ta: 'பொய் வழக்கு மிரட்டல்', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Extortion staff threaten fabricated accusations precisely to stop victims from calling 112 first.',
          hi: 'बाउंसर झूठे केस का डर दिखाकर आपको खुद 112 डायल करने से रोकते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'நீங்கள் 112-க்கு அழைப்பதைத் தடுக்கவே பொய் வழக்கு மிரட்டல் விடுக்கப்படுகிறது.', /* [TRANSLATOR_CHECK] */
        },
      },
    ],
    reveal: {
      giveaways: [
        {
          en: 'Matched partner refused public café options and insisted strictly on one obscure lounge.',
          hi: 'मैच ने सार्वजनिक जगहें ठुकराकर केवल एक अनजान लाउंज में आने की शर्त रखी।', /* [TRANSLATOR_CHECK] */
          ta: 'பொது இடங்களை மறுத்து ஒரே அறிமுகமில்லாத லவுஞ்சிற்கு அழைத்தார்.', /* [TRANSLATOR_CHECK] */
        },
        {
          en: 'Rapid high-price ordering followed by a sudden exit and door coercion.',
          hi: 'महँगे ऑर्डर के बाद अचानक गायब होना और दरवाज़े पर धमकाकर वसूली करना।', /* [TRANSLATOR_CHECK] */
          ta: 'விலை உயர்ந்த ஆர்டருக்குப் பின் திடீரென வெளியேறி மிரட்டி வசூலித்தல்.', /* [TRANSLATOR_CHECK] */
        },
      ],
      nextTime: {
        en: 'Always choose well-known neutral venues on first meetups; if pressured with an inflated bill or bouncers, dial 112 immediately and report fraud charges at 1930 / cybercrime.gov.in.',
        hi: 'पहली मुलाकात हमेशा अपने जाने-पहचाने सार्वजनिक कैफे में करें; दबाव में आकर तुरंत 112 डायल करें और धोखाधड़ी पर 1930 / cybercrime.gov.in पर शिकायत दें।', /* [TRANSLATOR_CHECK] */
        ta: 'முதல் சந்திப்பைப் பொது இடங்களில் வையுங்கள்; மிரட்டப்பட்டால் உடனே 112-க்கு அழைத்து 1930 / cybercrime.gov.in-ல் புகாரளிக்கவும்.', /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'Police Advisories',
        label: {
          en: 'Metro Police Advisories on Dating App Lounge / Café Extortion Rings',
          hi: 'महानगर पुलिस डेटिंग ऐप कैफे वसूली चेतावनी', /* [TRANSLATOR_CHECK] */
          ta: 'டேட்டிங் செயலி கஃபே மிரட்டல் குறித்த பெருநகர காவல் ஆலோசனைகள்', /* [TRANSLATOR_CHECK] */
        },
        verificationNote: {
          en: '[VERIFY PRIMARY SOURCE] Reference specific Delhi/Mumbai/Bengaluru police press note & bill range figures before shipping.',
          hi: '[VERIFY PRIMARY SOURCE] प्रकाशन से पहले दिल्ली/मुंबई/बेंगलुरु पुलिस प्रेस नोट व आँकड़े सत्यापित करें।', /* [TRANSLATOR_CHECK] */
          ta: '[VERIFY PRIMARY SOURCE] காவல்துறை செய்திக்குறிப்புகளைச் சரிபார்க்கவும்.', /* [TRANSLATOR_CHECK] */
        },
      },
    },
  },

  // #8 Discord/Steam "Accidentally Reported You" & QR Token Hijack (Track: Gaming & Discord)
  {
    id: 'scn_p3_discord_qr',
    trackId: 'chats',
    translationStatus: { hi: 'draft', ta: 'draft' },
    teaser: {
      en: 'Friend says they reported my account by mistake',
      hi: 'दोस्त का संदेश कि उसने गलती से मेरे खाते की रिपोर्ट कर दी',
      ta: 'நண்பர் என் கணக்கைத் தவறாகப் புகாரளித்ததாகச் சொல்கிறார்',
    },
    courseModule: '12.1',
    channel: 'discord',
    learningObjective: {
      en: 'Recognise hacked-friend "I accidentally reported your Steam account" DMs and QR session-token theft.',
      hi: 'हैक किए गए दोस्त के "गलती से तुम्हारा अकाउंट रिपोर्ट हो गया" संदेश और QR लॉगिन टोकन चोरी को पहचानें।', /* [TRANSLATOR_CHECK] */
      ta: 'ஹேக் செய்யப்பட்ட நண்பரின் "தவறாகப் புகாரளித்துவிட்டேன்" செய்தி மற்றும் QR உள்நுழைவுத் திருட்டை அடையாளம் காணுங்கள்.', /* [TRANSLATOR_CHECK] */
    },
    deviceVariants: {
      android: { contextLabel: 'Mobile Chat + QR Approval', headerTitle: 'Diskord Mobile' },
      iphone: { contextLabel: 'iOS Chat + QR Approval', headerTitle: 'Diskord' },
      tablet: { contextLabel: 'Tablet Gaming Chat', headerTitle: 'Diskord Tablet' },
      laptop: { contextLabel: 'Desktop Gaming Client', headerTitle: 'Diskord Desktop' },
    },
    base: {
      brand: 'Diskord',
      offer: {
        en: 'duplicate item scamming',
        hi: 'डुप्लीकेट आइटम स्कैम', /* [TRANSLATOR_CHECK] */
        ta: 'போலிப் பொருள் மோசடி', /* [TRANSLATOR_CHECK] */
      },
      url: 'diskord-ticket-support.example/verify',
      amount: '₹2,500',
      sender: 'Steamm',
      person: {
        en: 'Kabir_GG (Friend)',
        hi: 'Kabir_GG (मित्र)', /* [TRANSLATOR_CHECK] */
        ta: 'Kabir_GG (நண்பர்)', /* [TRANSLATOR_CHECK] */
      },
    },
    variant: {
      brand: 'GuildChat',
      offer: {
        en: 'illegal card top-up',
        hi: 'अवैध कार्ड टॉप-अप', /* [TRANSLATOR_CHECK] */
        ta: 'சட்டவிரோத கார்டு டாப்-அப்', /* [TRANSLATOR_CHECK] */
      },
      url: 'playvault-ban-appeal.example',
      amount: '₹4,000',
      sender: 'PlayVault',
      person: {
        en: 'ArjunX (Squad Mate)',
        hi: 'ArjunX (स्क्वाड साथी)', /* [TRANSLATOR_CHECK] */
        ta: 'ArjunX (நண்பர்)', /* [TRANSLATOR_CHECK] */
      },
    },
    startStep: 's_p3_dm',
    steps: {
      s_p3_dm: {
        uiType: 'discord_accidental_report_dm',
        prompt: {
          en: 'A friend on {{brand}} says they accidentally mass-reported your {{sender}} account and tells you to message a support mod before a 2-hour ban. What now?',
          hi: '{{brand}} पर एक दोस्त कहता है कि उसने गलती से तुम्हारा {{sender}} अकाउंट रिपोर्ट कर दिया है और 2 घंटे में बैन से बचने के लिए मॉड को DM करने को कहता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{brand}}-ல் நண்பர் உங்கள் {{sender}} கணக்கைத் தவறாகப் புகாரளித்ததாகவும் 2 மணி நேரத்தில் தடையைத் தவிர்க்க Mod-க்கு DM செய்யவும் சொல்கிறார். என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p3_friend',
            flagId: 'rf_p3_friend_report',
            label: {
              en: 'Panic story from compromised friend account',
              hi: 'हैक किए गए मित्र खाते से डर फैलाने वाली कहानी', /* [TRANSLATOR_CHECK] */
              ta: 'ஹேக் ஆன நண்பர் கணக்கிலிருந்து பீதிச் செய்தி', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Hackers hijack one gamer and blast this exact "accidental report" script to everyone on their friends list.',
              hi: 'हैकर्स एक गेमर का अकाउंट कब्ज़े में लेकर उसके सभी दोस्तों को यही "गलती से रिपोर्ट" स्क्रिप्ट भेजते हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'ஒருவரின் கணக்கைக் கைப்பற்றிய பின் எல்லா நண்பர்களுக்கும் இதே செய்தியை அனுப்புகிறார்கள்.', /* [TRANSLATOR_CHECK] */
            },
          },
          {
            id: 'insp_p3_mod',
            flagId: 'rf_p3_fake_mod',
            label: {
              en: 'DM @Support_Admin_Review / {{url}}',
              hi: 'अनौपचारिक मॉड हैंडल / {{url}}', /* [TRANSLATOR_CHECK] */
              ta: 'Mod DM / {{url}}', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Real moderation teams handle appeals inside official account support portals, not random DM handles.',
              hi: 'असली सपोर्ट टीमें किसी भी बैन अपील को आधिकारिक सहायता पोर्टल पर ही देखती हैं, अनौपचारिक DM पर नहीं।', /* [TRANSLATOR_CHECK] */
              ta: 'உண்மையான ஆதரவுக் குழுக்கள் அதிகாரப்பூர்வ உதவிப் பக்கத்தில் மட்டுமே விசாரணை நடத்தும், DM-ல் அல்ல.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'cp3_dm_mod',
            label: {
              en: 'Open the ticket link / message @Support_Admin_Review to save your inventory',
              hi: 'अपनी गेम इन्वेंटरी बचाने के लिए टिकट लिंक खोलें / मॉड को मैसेज करें', /* [TRANSLATOR_CHECK] */
              ta: 'உங்கள் கணக்கைக் காக்க Mod-க்கு DM செய்து லிங்கைத் திறக்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'risky',
            nextStep: 's_p3_qr',
          },
          {
            id: 'cp3_check_official',
            label: {
              en: 'Call/text your friend elsewhere (their account may be hacked) and check {{sender}} Support directly',
              hi: 'दोस्त को फोन/WhatsApp पर जाँचें (उसका अकाउंट हैक हो सकता है) और सीधे {{sender}} सपोर्ट खोलें', /* [TRANSLATOR_CHECK] */
              ta: 'நண்பருக்கு வேறு வழியில் அழைத்துச் சரிபார்த்து {{sender}} அதிகாரப்பூர்வ தளத்தைப் பாருங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p3_dm',
              summary: {
                en: 'Spot on. Checking with your friend outside the platform warns them early and keeps your gaming inventory locked down.',
                hi: 'बिल्कुल सही। दोस्त से बाहर संपर्क करने पर उन्हें हैक का पता चल जाता है और आपका अकाउंट भी सुरक्षित रहता है।', /* [TRANSLATOR_CHECK] */
                ta: 'மிகச் சரியான செயல். நண்பருக்கு வெளியே தகவல் சொல்லி உங்கள் கணக்கையும் பாதுகாத்தீர்கள்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'cp3_ignore',
            label: {
              en: 'Ignore the message without replying',
              hi: 'मैसेज को अनदेखा करें', /* [TRANSLATOR_CHECK] */
              ta: 'செய்திக்குப் பதிலளிக்காமல் புறக்கணிக்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's_p3_dm',
              summary: {
                en: 'You dodged the hijack! Letting your friend know by phone/SMS also helps them recover their compromised account faster.',
                hi: 'आप हैक होने से बच गए। दोस्त को फोन पर चेतावनी देना उन्हें भी अपना अकाउंट वापस पाने में मदद करता है।', /* [TRANSLATOR_CHECK] */
                ta: 'கணக்குத் திருட்டைத் தவிர்த்தீர்கள். நண்பரிடம் தொலைபேசியில் தெரிவிப்பது அவர்களுக்கும் உதவும்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
        ],
      },
      s_p3_qr: {
        uiType: 'discord_qr_login_approval',
        prompt: {
          en: 'The "Support Admin" sends a verification QR code and asks for a {{amount}} wallet code to confirm ownership. Look closely at the prompt before tapping!',
          hi: '"सपोर्ट एडमिन" सत्यापन के नाम पर एक QR कोड भेजता है और {{amount}} का वॉलेट कोड माँगता है। टैप करने से पहले स्क्रीन ध्यान से देखें!', /* [TRANSLATOR_CHECK] */
          ta: 'அதிகாரி போல நடிப்பவர் சரிபார்ப்பு QR மற்றும் {{amount}} வாலட் கோட் கேட்கிறார். தட்டும் முன் திரையைப் பாருங்கள்!', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p3_qr',
            flagId: 'rf_p3_qr_login',
            label: {
              en: 'QR Login Session Warning',
              hi: 'QR लॉगिन सत्र की चेतावनी', /* [TRANSLATOR_CHECK] */
              ta: 'QR உள்நுழைவு எச்சரிக்கை', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Scanning a QR code in your mobile app logs the attacker straight into an active session token, even if you have a strong password and 2FA.',
              hi: 'मोबाइल ऐप से अनजान QR कोड स्कैन करने पर सामने वाले के ब्राउज़र में आपका लाइव सेशन लॉगिन हो जाता है, पासवर्ड और 2FA के बावजूद।', /* [TRANSLATOR_CHECK] */
              ta: 'QR குறியீட்டை ஸ்கேன் செய்தால் கடவுச்சொல், 2FA இருந்தாலும் எதிராளி உங்கள் கணக்கில் உள்நுழைந்துவிடுவார்.', /* [TRANSLATOR_CHECK] */
            },
          },
          {
            id: 'insp_p3_wallet',
            flagId: 'rf_p3_wallet_codes',
            label: {
              en: '{{amount}} wallet code demand',
              hi: '{{amount}} के वॉलेट कोड की माँग', /* [TRANSLATOR_CHECK] */
              ta: '{{amount}} வாலட் கோட் கோரிக்கை', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Genuine support agents do not require you to buy gift or wallet codes to verify an account.',
              hi: 'असली कस्टमर सपोर्ट खाता सत्यापित करने के लिए गिफ्ट या वॉलेट कोड खरीदने को नहीं कहता।', /* [TRANSLATOR_CHECK] */
              ta: 'கணக்கைச் சரிபார்க்க அதிகாரப்பூர்வ ஆதரவு வாலட் கோட் வாங்கச் சொல்லாது.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'cp3_scan_qr',
            label: {
              en: 'Scan the QR code to finish ticket verification fast',
              hi: 'टिकट सत्यापन जल्दी निपटाने के लिए QR कोड स्कैन करें', /* [TRANSLATOR_CHECK] */
              ta: 'சரிபார்ப்பை முடிக்க உடனே QR குறியீட்டை ஸ்கேன் செய்யவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's_p3_qr',
              summary: {
                en: 'Scanning that QR handed over a live login token without needing your password. Now you know: QR prompts on chat apps authorize device logins, never "support tickets".',
                hi: 'उस QR को स्कैन करते ही बिना पासवर्ड पूछे आपका लॉगिन टोकन हैकर के पास चला गया। आगे याद रखें: चैट ऐप में QR केवल नया डिवाइस लॉगिन करने के लिए होता है।', /* [TRANSLATOR_CHECK] */
                ta: 'அந்த QR குறியீட்டை ஸ்கேன் செய்ததன் மூலம் கடவுச்சொல் இல்லாமலேயே உள்நுழைவு அனுமதி போய்விட்டது.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'cp3_cancel_only',
            label: {
              en: 'Decline the login prompt and block the ticket account',
              hi: 'लॉगिन अनुरोध अस्वीकार करें और संदिग्ध खाते को ब्लॉक करें', /* [TRANSLATOR_CHECK] */
              ta: 'உள்நுழைவை மறுத்துப் போலி கணக்கைத் தடுங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's_p3_qr',
              summary: {
                en: 'Great catch stopping right before the QR scan! Reviewing active devices in settings and warning your friend makes your defense complete.',
                hi: 'QR स्कैन से ठीक पहले रुककर आपने बचा लिया। सेटिंग्स में सक्रिय डिवाइस जाँचना और दोस्त को आगाह करना इसे पूरा करेगा।', /* [TRANSLATOR_CHECK] */
                ta: 'QR ஸ்கேன் செய்யாமல் நிறுத்தியது சிறப்பு. அமைப்புகளில் சாதனங்களைச் சரிபார்ப்பது கூடுதல் பாதுகாப்பு.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'cp3_decline_audit',
            label: {
              en: 'Decline QR, check Settings > Devices to log out unknown sessions, and warn your friend',
              hi: 'QR अस्वीकार करें, Settings > Devices में अज्ञात सत्र हटाएँ और दोस्त को फोन करें', /* [TRANSLATOR_CHECK] */
              ta: 'QR-ஐ மறுத்து, Settings > Devices-ல் தெரியாத அமர்வுகளை நீக்கி நண்பருக்கும் தெரிவிக்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p3_qr',
              summary: {
                en: 'Textbook defense. You recognized non-password QR token hijacking, audited active devices, and helped contain the friend-list worm.',
                hi: 'शानदार बचाव। आपने बिना-पासवर्ड वाले QR टोकन हमले को पहचान लिया और बाकी दोस्तों को भी बचाया।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த பாதுகாப்பு. கடவுச்சொல் இல்லாத QR தாக்குதலை அடையாளம் கண்டு கணக்கையும் நண்பர்களையும் காத்தீர்கள்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
        ],
      },
    },
    redFlags: [
      {
        id: 'rf_p3_friend_report',
        stepId: 's_p3_dm',
        regionKey: 'rf_p3_friend_report',
        fallbackRegion: { top: 20, left: 6, width: 88, height: 34 },
        title: {
          en: '"Accidental Mass-Report" Chain Script',
          hi: '"गलती से रिपोर्ट कर दिया" चेन स्क्रिप्ट', /* [TRANSLATOR_CHECK] */
          ta: '"தவறாகப் புகாரளித்தேன்" சங்கிலிச் செய்தி', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Even messages from real friend handles can be automated account-takeover lures if they urge immediate moderation contact.',
          hi: 'सच्चे दोस्त के खाते से आने वाला संदेश भी हैक किया हुआ हो सकता है अगर वह तुरंत किसी मॉड से बात करने का दबाव डाले।', /* [TRANSLATOR_CHECK] */
          ta: 'நண்பரின் உண்மையான கணக்கிலிருந்து வந்தாலும் உடனடி Mod தொடர்பு கேட்டால் எச்சரிக்கையாக இருக்க வேண்டும்.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p3_qr_login',
        stepId: 's_p3_qr',
        regionKey: 'rf_p3_qr_login',
        fallbackRegion: { top: 38, left: 8, width: 84, height: 32 },
        title: {
          en: 'QR Login Token Exploitation',
          hi: 'QR लॉगिन टोकन का दुरुपयोग', /* [TRANSLATOR_CHECK] */
          ta: 'QR உள்நுழைவுத் திருட்டு', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'App QR scanners authorize live desktop browser logins directly, bypassing passwords and SMS codes.',
          hi: 'चैट ऐप का QR स्कैनर पासवर्ड और 2FA के बिना सीधे सामने वाले डिवाइस को लॉगिन दे देता है।', /* [TRANSLATOR_CHECK] */
          ta: 'செயலி QR ஸ்கேன் கடவுச்சொல் மற்றும் 2FA இன்றி நேரடி உள்நுழைவு அனுமதியைக் கொடுத்துவிடும்.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p3_wallet_codes',
        stepId: 's_p3_qr',
        regionKey: 'rf_p3_wallet_codes',
        fallbackRegion: { top: 72, left: 8, width: 84, height: 18 },
        title: {
          en: 'Gift / Wallet Code Ownership Demand',
          hi: 'वॉलेट/गिफ्ट कोड खरीदने की माँग', /* [TRANSLATOR_CHECK] */
          ta: 'வாலட் கோட் கோரிக்கை', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Unrecoverable gift cards or wallet top-ups are classic extortion currency.',
          hi: 'गिफ्ट कार्ड या वॉलेट कोड भेजने के बाद वापस नहीं मिल सकते; यह सीधी ठगी है।', /* [TRANSLATOR_CHECK] */
          ta: 'கிஃப்ட் கார்டு அல்லது வாலட் கோட்கள் அனுப்பப்பட்டால் திரும்பப் பெற முடியாது.', /* [TRANSLATOR_CHECK] */
        },
      },
    ],
    reveal: {
      giveaways: [
        {
          en: 'Hacked friend pushed urgent contact with a fake moderator DM within 2 hours.',
          hi: 'दोस्त के हैक हुए खाते से 2 घंटे में बैन होने का डर दिखाकर नकली मॉड से बात करने को कहा गया।', /* [TRANSLATOR_CHECK] */
          ta: 'ஹேக் ஆன நண்பரின் கணக்கு 2 மணி நேரத் தடையைக் காட்டிப் போலி Mod-ஐத் தொடர்பு கொள்ளச் சொன்னது.', /* [TRANSLATOR_CHECK] */
        },
        {
          en: 'Verification QR prompt actually requested full session approval on an unknown Chrome device.',
          hi: 'सत्यापन QR असल में किसी अज्ञात Chrome ब्राउज़र पर पूरा लॉगिन सेशन चालू कर रहा था।', /* [TRANSLATOR_CHECK] */
          ta: 'சரிபார்ப்பு QR உண்மையில் தெரியாத Chrome உலாவியில் முழு உள்நுழைவு அனுமதியைக் கோரியது.', /* [TRANSLATOR_CHECK] */
        },
      ],
      nextTime: {
        en: 'Never scan QR codes sent in DMs for "verification"; revoke unknown sessions in account Settings and report extortion demands on 1930 / cybercrime.gov.in.',
        hi: 'सत्यापन के नाम पर DM में आए किसी QR कोड को स्कैन न करें; सेटिंग्स से अज्ञात लॉगिन हटाएँ और पैसे की ठगी पर 1930 / cybercrime.gov.in पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'சரிபார்ப்புக்காக DM-ல் வரும் QR-ஐ ஸ்கேன் செய்யாதீர்கள்; அமைப்புகளில் அமர்வை நீக்கி 1930 / cybercrime.gov.in-ல் புகாரளிக்கவும்.', /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'Security Pattern',
        label: {
          en: 'Discord QR Token-Hijack & "Accidentally Reported" Phishing Campaign Patterns',
          hi: 'Discord QR टोकन व "गलती से रिपोर्ट" फ़िशिंग अभियान पैटर्न', /* [TRANSLATOR_CHECK] */
          ta: 'Discord QR டோக்கன் திருட்டு & போலிப் புகார் மோசடி முறை', /* [TRANSLATOR_CHECK] */
        },
        verificationNote: {
          en: '[VERIFY PRIMARY SOURCE] Link local Indian Cyber Cell gaming/Discord bulletin if cited in workshops.',
          hi: '[VERIFY PRIMARY SOURCE] कार्यशाला के लिए संबंधित भारतीय साइबर सेल बुलेटिन जोड़ें।', /* [TRANSLATOR_CHECK] */
          ta: '[VERIFY PRIMARY SOURCE] உள்ளூர் சைபர் பிரிவு அறிக்கையை இணைக்கவும்.', /* [TRANSLATOR_CHECK] */
        },
      },
    },
  },

  // #9 BGMI/Free Fire Cheap UC, Account Trade & NCRP Bank-Freeze Chain (Tracks: Gaming & Discord / Social & creator)
  {
    id: 'scn_p4_bgmi_ncrp',
    trackId: 'chats',
    translationStatus: { hi: 'draft', ta: 'draft' },
    teaser: {
      en: 'Someone wants to buy my game ID via UPI',
      hi: 'कोई UPI से मेरी गेम ID खरीदना चाहता है',
      ta: 'ஒருவர் UPI வழியாக என் கேம் ID-ஐ வாங்க விரும்புகிறார்',
    },
    courseModule: '12.2',
    channel: 'social',
    learningObjective: {
      en: 'Avoid peer-to-peer game currency/ID UPI triangulation that triggers multi-layer NCRP bank account freezes.',
      hi: 'सोशल मीडिया गेम करेंसी/ID डील में तीसरे पक्ष से UPI लेने से बचें, जो NCRP बैंक खाता फ़्रीज़ की वजह बन सकता है।', /* [TRANSLATOR_CHECK] */
      ta: 'சமூக ஊடக விளையாட்டு ID/நாணய பரிமாற்றத்தில் மூன்றாம் நபர் UPI பெறுவதைத் தவிர்க்கவும்; இது NCRP வங்கிக் கணக்கு முடக்கத்திற்கு வழிவகுக்கும்.', /* [TRANSLATOR_CHECK] */
    },
    deviceVariants: {
      android: { contextLabel: 'Social DM + Bank SMS', headerTitle: 'InstaGramm' },
      iphone: { contextLabel: 'iOS Social DM + UPI Notice', headerTitle: 'InstaGramm' },
      tablet: { contextLabel: 'Tablet Social DM', headerTitle: 'InstaGramm' },
      laptop: { contextLabel: 'Desktop Social Web', headerTitle: 'InstaGramm Web' },
    },
    base: {
      brand: 'InstaGramm',
      offer: {
        en: 'Buying Mythic BattleZone ID + 4,000 UC bundle',
        hi: 'मिथिक BattleZone ID और 4,000 UC डील', /* [TRANSLATOR_CHECK] */
        ta: 'BattleZone கணக்கு & 4,000 UC ஒப்பந்தம்', /* [TRANSLATOR_CHECK] */
      },
      url: 'Forward ₹3,000 back to @deal_escrow',
      amount: '₹8,500',
      sender: 'BattleZone ID',
      person: {
        en: 'Vikram_Trades_IN',
        hi: 'Vikram_Trades_IN', /* [TRANSLATOR_CHECK] */
        ta: 'Vikram_Trades_IN', /* [TRANSLATOR_CHECK] */
      },
    },
    variant: {
      brand: 'SnapReel',
      offer: {
        en: 'Discounted Concert Pass & SquadRoyale Diamonds Trade',
        hi: 'सस्ते कॉन्सर्ट पास व SquadRoyale डायमंड्स डील', /* [TRANSLATOR_CHECK] */
        ta: 'தள்ளுபடி கச்சேரி டிக்கெட் & SquadRoyale டீல்', /* [TRANSLATOR_CHECK] */
      },
      url: 'Keep ₹1,500, split ₹5,000 onward',
      amount: '₹6,500',
      sender: 'SquadRoyale ID',
      person: {
        en: 'Ritik_Deals99',
        hi: 'Ritik_Deals99', /* [TRANSLATOR_CHECK] */
        ta: 'Ritik_Deals99', /* [TRANSLATOR_CHECK] */
      },
    },
    startStep: 's_p4_dm',
    steps: {
      s_p4_dm: {
        uiType: 'insta_gaming_trade_dm',
        prompt: {
          en: 'An {{brand}} page offers to pay {{amount}} for your spare {{sender}} (or split a deal) using a "client’s UPI" straight into your/your parent’s account. What do you do?',
          hi: '{{brand}} पेज आपके {{sender}} के बदले "किसी क्लाइंट के UPI" से सीधे आपके या माता-पिता के खाते में {{amount}} भेजने व हिस्सा आगे भेजने को कहता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{brand}} பக்கம் "வாடிக்கையாளர் UPI" மூலம் உங்கள்/பெற்றோர் கணக்கில் {{amount}} அனுப்பி மீதியை வேறு கணக்கிற்கு அனுப்பச் சொல்கிறது. என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p4_deal',
            flagId: 'rf_p4_cheap_deal',
            label: {
              en: 'Informal social-media ID / UC trade',
              hi: 'सोशल मीडिया DM पर अनौपचारिक ID / करेंसी डील', /* [TRANSLATOR_CHECK] */
              ta: 'சமூக ஊடக DM-ல் அதிகாரப்பூர்வமற்ற ID வர்த்தகம்', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Overpriced peer trades and discounted UC deals bypass official stores with zero buyer or seller protection.',
              hi: 'आधिकारिक ऐप स्टोर से बाहर गेम ID या सस्ते UC खरीदना-बेचना किसी सुरक्षा के बिना बड़े जोखिम से भरा होता है।', /* [TRANSLATOR_CHECK] */
              ta: 'அதிகாரப்பூர்வ தளத்திற்கு வெளியே விளையாட்டு ID/UC பரிமாற்றம் எவ்விதப் பாதுகாப்பும் இல்லாதது.', /* [TRANSLATOR_CHECK] */
            },
          },
          {
            id: 'insp_p4_third',
            flagId: 'rf_p4_third_party_upi',
            label: {
              en: 'Third-party UPI split / forward instruction',
              hi: 'तीसरे व्यक्ति से UPI लेकर हिस्सा आगे भेजना', /* [TRANSLATOR_CHECK] */
              ta: 'மூன்றாம் நபர் UPI வரவைப் பிரித்து அனுப்பக் கோரிக்கை', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Scammers often send money from another fraud victim straight into your bank so your account appears in the dispute trail.',
              hi: 'ठग अक्सर किसी अन्य पीड़ित से सीधे आपके खाते में पैसे डलवाते हैं ताकि शिकायत होने पर आपका खाता ट्रेल में आ जाए।', /* [TRANSLATOR_CHECK] */
              ta: 'வேறொரு மோசடிப் பாதிக்கப்பட்டவரிடமிருந்து உங்கள் கணக்கிற்குப் பணம் அனுப்பிப் புகார் பாதையில் சிக்க வைப்பார்கள்.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'cp4_share_upi',
            label: {
              en: 'Share your/parent UPI ID to receive the client payment first',
              hi: 'पैसे पहले आ रहे हैं सोचकर अपना या माता-पिता का UPI ID दे दें', /* [TRANSLATOR_CHECK] */
              ta: 'பணம் முதலில் வருகிறது என உங்கள்/பெற்றோர் UPI ID-ஐப் பகிருங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'risky',
            nextStep: 's_p4_freeze',
          },
          {
            id: 'cp4_refuse_trade',
            label: {
              en: 'Refuse third-party UPI splits completely and stick strictly to official in-game stores',
              hi: 'तीसरे पक्ष के UPI लेनदेन से साफ़ मना करें और केवल आधिकारिक गेम स्टोर का उपयोग करें', /* [TRANSLATOR_CHECK] */
              ta: 'மூன்றாம் நபர் UPI பரிமாற்றத்தை முழுமையாக மறுத்து அதிகாரப்பூர்வ விளையாட்டு ஸ்டோரை மட்டும் பயன்படுத்துங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p4_dm',
              summary: {
                en: 'Smart prevention. Refusing third-party UPI routing protects both your own account and your family’s bank accounts from multi-layer freezes.',
                hi: 'सही बचाव। तीसरे व्यक्ति का UPI पैसा स्वीकार न करने से आपका और परिवार का बैंक खाता फ़्रीज़ होने से बचता है।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த தடுப்பு. மூன்றாம் நபர் UPI பணத்தை மறுத்ததால் உங்கள் மற்றும் குடும்ப வங்கிக் கணக்கு பாதுகாக்கப்பட்டது.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'cp4_walk_away',
            label: {
              en: 'Close the chat without sharing UPI',
              hi: 'UPI दिए बिना चैट बंद कर दें', /* [TRANSLATOR_CHECK] */
              ta: 'UPI பகிராமல் அரட்டையை மூடுங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's_p4_dm',
              summary: {
                en: 'You kept your bank details safe! Remember: never forward or split incoming transfers from strangers on behalf of online traders.',
                hi: 'आपने अपनी बैंक जानकारी बचा ली। याद रखें, किसी अनजान तीसरे व्यक्ति से आए पैसे को कभी आगे न भेजें।', /* [TRANSLATOR_CHECK] */
                ta: 'உங்கள் வங்கி விவரத்தைக் காத்தீர்கள். அறிமுகமில்லாத நபரிடமிருந்து வரும் பணத்தை ஒருபோதும் பிரித்து அனுப்பாதீர்கள்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
        ],
      },
      s_p4_freeze: {
        uiType: 'upi_credit_ncrp_notice',
        prompt: {
          en: '{{amount}} arrived from an unknown name ({{person}}), and now the trader tells you to "{{url}}". Look at the bank alert below. What should you do?',
          hi: 'किसी अनजान नाम ({{person}}) से {{amount}} आ गए और अब डीलर "{{url}}" कह रहा है। नीचे बैंक सूचना देखें, अब आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'தெரியாத நபரிடமிருந்து ({{person}}) {{amount}} வந்துள்ளது, இப்போது "{{url}}" எனக் கேட்கிறார்கள். கீழுள்ள வங்கி எச்சரிக்கையைப் பார்த்து முடிவு செய்யுங்கள்.', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p4_credit',
            flagId: 'rf_p4_stranger_credit',
            label: {
              en: 'Unrelated stranger credit & split demand',
              hi: 'तीसरे अज्ञात व्यक्ति से पैसा आना और आगे भेजने की माँग', /* [TRANSLATOR_CHECK] */
              ta: 'தெரியாத நபரின் பண வரவு & பிரித்து அனுப்பக் கோரிக்கை', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Forwarding part of an unverified credit turns your account into Layer 2 in a scam payout chain.',
              hi: 'अनजान पैसे का हिस्सा आगे भेजने से आपका खाता ठगी की मनी-ट्रेल के लेयर 2 में जुड़ जाता है।', /* [TRANSLATOR_CHECK] */
              ta: 'தெரியாத பணத்தைப் பிரித்து அனுப்பினால் உங்கள் கணக்கும் மோசடிப் பணப் பாதையில் Layer 2-ஆக மாறும்.', /* [TRANSLATOR_CHECK] */
            },
          },
          {
            id: 'insp_p4_freeze',
            flagId: 'rf_p4_ncrp_freeze',
            label: {
              en: 'NCRP / Cyber Cell Debit-Freeze Risk',
              hi: 'NCRP / Cyber Cell डेबिट फ़्रीज़ जोखिम', /* [TRANSLATOR_CHECK] */
              ta: 'NCRP / சைபர் பிரிவு வங்கிக் கணக்கு முடக்க அபாயம்', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'When the original victim files a 1930/NCRP complaint, banks may freeze or put a lien on downstream accounts until cleared with an NOC.',
              hi: 'मूल पीड़ित द्वारा 1930/NCRP शिकायत करने पर जांच पूरी होने व NOC मिलने तक नीचे के खातों पर लियन/फ़्रीज़ लग सकता है।', /* [TRANSLATOR_CHECK] */
              ta: 'பாதிக்கப்பட்டவர் 1930-ல் புகாரளித்தால், சைபர் பிரிவு NOC வழங்கும் வரை கீழ்நிலை வங்கிக் கணக்குகள் முடக்கப்படலாம்.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'cp4_forward_split',
            label: {
              en: 'Forward the remaining split now so the trader doesn’t block you',
              hi: 'डीलर नाराज़ न हो इसलिए बाकी हिस्सा अभी आगे भेज दें', /* [TRANSLATOR_CHECK] */
              ta: 'வர்த்தகர் தடுக்காமல் இருக்க மீதிப் பணத்தை இப்போதே அனுப்பிவிடுங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's_p4_freeze',
              summary: {
                en: 'Moving those funds forward completes the laundering hop, leaving your family’s bank account exposed to NCRP liens while the scammer disappears with the cash.',
                hi: 'पैसे आगे भेजते ही ठगी की कड़ी पूरी हो जाती है और मूल शिकायत होने पर आपका या परिवार का खाता फ़्रीज़ में फँस सकता है।', /* [TRANSLATOR_CHECK] */
                ta: 'பணத்தை முன்னோக்கி அனுப்பியதால் புகார் வரும்போது உங்கள் குடும்ப வங்கிக் கணக்கு முடக்கத்தில் சிக்கக்கூடும்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'cp4_hold_bank',
            label: {
              en: 'Do not forward a rupee; inform your bank branch / report on 1930 with screenshots immediately',
              hi: 'एक भी रुपया आगे न भेजें; स्क्रीनशॉट के साथ तुरंत बैंक शाखा व 1930 / cybercrime.gov.in को सूचित करें', /* [TRANSLATOR_CHECK] */
              ta: 'ஒரு ரூபாய் கூட அனுப்பாதீர்கள்; ஆதாரங்களுடன் உடனே வங்கிக் கிளை மற்றும் 1930 / cybercrime.gov.in-க்குத் தெரிவிக்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p4_freeze',
              summary: {
                en: 'Proactive recovery! Refusing to forward disputed funds and alerting your bank + 1930 creates an immediate record showing good faith.',
                hi: 'समझदारी भरा कदम। संदिग्ध राशि आगे न भेजकर बैंक और 1930 को सूचित करने से आपका रिकॉर्ड साफ़ रहता है।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த செயல். சந்தேகத் தொகையை அனுப்பாமல் வங்கி மற்றும் 1930-ல் தெரிவித்தது உங்கள் தரப்பை வலுப்படுத்தும்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'cp4_stop_no_report',
            label: {
              en: 'Stop the trade and do not forward anything',
              hi: 'डील वहीं रोकें और आगे कुछ न भेजें', /* [TRANSLATOR_CHECK] */
              ta: 'வர்த்தகத்தை நிறுத்திவிட்டு எதையும் அனுப்பாதீர்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's_p4_freeze',
              summary: {
                en: 'Good stop. Keeping those disputed rupees untouched avoids acting as a money mule, and reporting the DM plus informing your bank prevents sudden surprises.',
                hi: 'अच्छा बचाव। संदिग्ध रकम को न छूने से आप म्यूल बनने से बचे। बैंक व 1930 को बताना भी ज़रूरी है।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல நிறுத்தம். பணத்தை அனுப்பாததால் மியூல் ஆவதைத் தவிர்த்தீர்கள். வங்கிக்கும் தகவல் சொல்வது நல்லது.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
        ],
      },
    },
    redFlags: [
      {
        id: 'rf_p4_cheap_deal',
        stepId: 's_p4_dm',
        regionKey: 'rf_p4_cheap_deal',
        fallbackRegion: { top: 20, left: 6, width: 88, height: 26 },
        title: {
          en: 'Unofficial Social-Media Gaming / Ticket Trades',
          hi: 'सोशल मीडिया पर अनौपचारिक गेम करेंसी/ID डील', /* [TRANSLATOR_CHECK] */
          ta: 'அதிகாரப்பூர்வமற்ற விளையாட்டு ID/நாணய வர்த்தகம்', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Third-party UC, diamond, account, and concert-pass trades carry high fraud and NCRP chain risk.',
          hi: 'तीसरे पक्ष के ज़रिए गेम ID, UC या टिकट खरीदना-बेचना अक्सर धोखाधड़ी चेन से जुड़ा होता है।', /* [TRANSLATOR_CHECK] */
          ta: 'மூன்றாம் தரப்பு விளையாட்டு ID/UC வர்த்தகம் மோசடிச் சங்கிலிகளில் சிக்க வைக்கிறது.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p4_third_party_upi',
        stepId: 's_p4_dm',
        regionKey: 'rf_p4_third_party_upi',
        fallbackRegion: { top: 48, left: 6, width: 88, height: 34 },
        title: {
          en: 'Triangulated Stranger UPI Payment',
          hi: 'तीसरे अज्ञात व्यक्ति से आने वाला UPI पैसा', /* [TRANSLATOR_CHECK] */
          ta: 'தெரியாத மூன்றாம் நபர் UPI பணம்', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Scammers route another victim’s money through your UPI so your account sits inside the complaint trail.',
          hi: 'ठग दूसरे पीड़ित का पैसा आपके UPI में भिजवाते हैं ताकि शिकायत दर्ज होने पर आपका खाता फँसे।', /* [TRANSLATOR_CHECK] */
          ta: 'வேறொரு பாதிக்கப்பட்டவரின் பணத்தை உங்கள் UPI வழியாக அனுப்பிப் புகாரில் சிக்க வைப்பார்கள்.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p4_ncrp_freeze',
        stepId: 's_p4_freeze',
        regionKey: 'rf_p4_ncrp_freeze',
        fallbackRegion: { top: 55, left: 8, width: 84, height: 36 },
        title: {
          en: 'Downstream Bank Account Lien / Freeze',
          hi: 'लेनदेन कड़ी से बैंक खाते पर लियन / फ़्रीज़', /* [TRANSLATOR_CHECK] */
          ta: 'பரிவர்த்தனை சங்கிலியால் வங்கிக் கணக்கு முடக்கம்', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Downstream accounts touching reported scam funds can face liens or debit freezes until Cyber Cell verification.',
          hi: 'रिपोर्ट हुए फ्रॉड के पैसों को छूने वाले निचले खातों पर जाँच पूरी होने तक बैंक लियन लग सकता है।', /* [TRANSLATOR_CHECK] */
          ta: 'புகாரளிக்கப்பட்ட பணம் வந்த கணக்குகள் சைபர் பிரிவு சரிபார்க்கும் வரை முடக்கப்படலாம்.', /* [TRANSLATOR_CHECK] */
        },
      },
    ],
    reveal: {
      giveaways: [
        {
          en: 'Online trader insisted on sending a stranger’s payment into your/your parent’s UPI and splitting part forward.',
          hi: 'डीलर ने किसी तीसरे अज्ञात व्यक्ति का पैसा आपके UPI पर मँगवाकर हिस्सा आगे भेजने को कहा।', /* [TRANSLATOR_CHECK] */
          ta: 'தெரியாத நபரின் பணத்தை உங்கள் UPI-க்கு அனுப்பிப் பிரித்து அனுப்பச் சொன்னார்கள்.', /* [TRANSLATOR_CHECK] */
        },
        {
          en: 'Accepting or forwarding disputed funds links innocent accounts into NCRP complaint chains.',
          hi: 'विवादित पैसा लेने या आगे भेजने से निर्दोष खाते भी NCRP शिकायत की कड़ी में आ जाते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'சந்தேகப் பணத்தை ஏற்பதும் அனுப்புவதும் அப்பாவி கணக்குகளையும் NCRP புகாரில் இணைத்துவிடும்.', /* [TRANSLATOR_CHECK] */
        },
      ],
      nextTime: {
        en: 'Never accept or forward mystery third-party UPI transfers; if frozen innocently, collect the NCRP ACK/branch notice, preserve chats, and contact the investigating Cyber Cell rather than paying middlemen.',
        hi: 'तीसरे व्यक्ति से आने वाले अज्ञात UPI को कभी स्वीकार/आगे न भेजें; यदि खाता गलती से फ़्रीज़ हो तो बैंक से NCRP ACK नंबर लेकर असली साइबर सेल में प्रमाण दें।', /* [TRANSLATOR_CHECK] */
        ta: 'தெரியாத மூன்றாம் நபர் UPI-ஐ ஏற்காதீர்கள்; தவறாக முடக்கப்பட்டால் வங்கியிலிருந்து NCRP ACK எண் பெற்று சைபர் பிரிவில் ஆதாரம் சமர்ப்பிக்கவும்.', /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'Advisory',
        label: {
          en: 'I4C / Indian Cyber Cell Patterns on Gaming Trade Triangulation & NCRP Bank Liens',
          hi: 'गेम ट्रेड त्रिकोणीय लेनदेन व NCRP बैंक लियन पैटर्न', /* [TRANSLATOR_CHECK] */
          ta: 'விளையாட்டு வர்த்தகப் பணச் சங்கிலி & NCRP வங்கி முடக்க முறைகள்', /* [TRANSLATOR_CHECK] */
        },
        verificationNote: {
          en: '[VERIFY PRIMARY SOURCE] Confirm specific CFCFRMS Layer 1→2→3 lien circulars & high-court unfreeze guidelines prior to public release.',
          hi: '[VERIFY PRIMARY SOURCE] CFCFRMS लेयर 1→2→3 बैंक लियन परिपत्र प्रकाशन से पहले सत्यापित करें।', /* [TRANSLATOR_CHECK] */
          ta: '[VERIFY PRIMARY SOURCE] CFCFRMS லேயர் 1→2→3 விவரங்களைச் சரிபார்க்கவும்.', /* [TRANSLATOR_CHECK] */
        },
      },
    },
  },

  // #13 Malicious AI/Web3 Interview Coding Test Repo (Track: Campus, dev & career)
  {
    id: 'scn_p5_dev_repo',
    trackId: 'careers',
    translationStatus: { hi: 'draft', ta: 'draft' },
    teaser: {
      en: 'Startup CTO sent a 1-hour repo coding test',
      hi: 'स्टार्टअप CTO ने 1 घंटे का रिपो कोडिंग टेस्ट भेजा',
      ta: 'ஸ்டார்ட்அப் CTO 1 மணி நேர குறியீட்டுத் தேர்வு அனுப்பினார்',
    },
    courseModule: '13.1',
    channel: 'repo',
    learningObjective: {
      en: 'Audit take-home coding test repositories in an isolated sandbox before trusting workspace tasks or npm hooks.',
      hi: 'कोडिंग टेस्ट रिपॉज़िटरी में npm हुक्स या VS Code टास्क चलाने से पहले सुरक्षित सैंडबॉक्स में कोड जाँचें।', /* [TRANSLATOR_CHECK] */
      ta: 'நேர்காணல் குறியீட்டுக் களஞ்சியத்தை உங்கள் முதன்மை கணினியில் இயக்கும் முன் தனிமைப்படுத்தப்பட்ட சூழலில் சரிபார்க்கவும்.', /* [TRANSLATOR_CHECK] */
    },
    deviceVariants: {
      android: { contextLabel: 'Mobile DM + Code Viewer', headerTitle: 'LinkedPro' },
      iphone: { contextLabel: 'iOS DM + Code Preview', headerTitle: 'LinkedPro' },
      tablet: { contextLabel: 'Tablet IDE Preview', headerTitle: 'LinkedPro + Repo' },
      laptop: { contextLabel: 'Desktop IDE Workspace', headerTitle: 'Dev Repo Review' },
    },
    base: {
      brand: 'LinkedPro',
      offer: {
        en: 'AI & Web3 Founding Engineer Remote Interview',
        hi: 'AI और Web3 इंजीनियर रिमोट इंटरव्यू', /* [TRANSLATOR_CHECK] */
        ta: 'AI & Web3 பொறியாளர் தொலைநிலை நேர்காணல்', /* [TRANSLATOR_CHECK] */
      },
      url: 'gitcode-demo.example/team/starter-v2',
      amount: '₹1,40,000/month',
      sender: 'team-hiring-org',
      person: {
        en: 'Siddharth Rao (Founding CTO)',
        hi: 'सिद्धार्थ राव (CTO)', /* [TRANSLATOR_CHECK] */
        ta: 'சித்தார்த் ராவ் (CTO)', /* [TRANSLATOR_CHECK] */
      },
    },
    variant: {
      brand: 'RecruiterDesk',
      offer: {
        en: 'Full-Stack LLM Agent Intern Test Task',
        hi: 'फ़ुल-स्टैक LLM एजेंट इंटर्न टेस्ट कार्य', /* [TRANSLATOR_CHECK] */
        ta: 'Full-Stack LLM பயிற்சி சோதனைப் பணி', /* [TRANSLATOR_CHECK] */
      },
      url: 'codehub-eval.example/stealth/next-task',
      amount: '₹85,000/month',
      sender: 'stealth-ai-eval',
      person: {
        en: 'Devika Nair (Tech Lead)',
        hi: 'देविका नायर (टेक लीड)', /* [TRANSLATOR_CHECK] */
        ta: 'தேவிகா நாயர் (டெக் லீட்)', /* [TRANSLATOR_CHECK] */
      },
    },
    startStep: 's_p5_dm',
    steps: {
      s_p5_dm: {
        uiType: 'dev_linkedin_repo_dm',
        prompt: {
          en: 'A recruiter offers {{amount}} for a remote {{offer}} and insists you clone {{url}} and run "npm install" right away on your main laptop. What do you do?',
          hi: 'एक रिक्रूटर {{amount}} सैलरी वाली {{offer}} के लिए {{url}} क्लोन करके तुरंत मुख्य लैपटॉप पर "npm install" चलाने को कहता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{amount}} சம்பளத்தில் {{offer}}-க்கு {{url}} குறியீட்டை உடனே உங்கள் முதன்மை மடிக்கணினியில் கிளோன் செய்து "npm install" இயக்கச் சொல்கிறார்கள். என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p5_urgency',
            flagId: 'rf_p5_urgency_hook',
            label: {
              en: 'High pay + 90-minute coding deadline',
              hi: 'बड़ी सैलरी और 90 मिनट की जल्दबाज़ी', /* [TRANSLATOR_CHECK] */
              ta: 'அதிக சம்பளம் & 90 நிமிட அவசரம்', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Artificial time pressure makes developers skip reading package scripts before installing dependencies.',
              hi: 'समय की कमी का दबाव बनाकर डेवलपर्स को बिना कोड पढ़े ही पैकेज इंस्टॉल करने के लिए उकसाया जाता है।', /* [TRANSLATOR_CHECK] */
              ta: 'குறுகிய நேர அழுத்தம் பொறியாளர்களைக் குறியீட்டைப் படிக்காமல் இயக்கத் தூண்டுகிறது.', /* [TRANSLATOR_CHECK] */
            },
          },
          {
            id: 'insp_p5_run',
            flagId: 'rf_p5_run_locally',
            label: {
              en: 'Run "npm install" locally right now ({{url}})',
              hi: 'तुरंत मुख्य लैपटॉप पर "npm install" चलाने की ज़िद', /* [TRANSLATOR_CHECK] */
              ta: 'நேரடியாக முதன்மை கணினியில் "npm install" இயக்க வலியுறுத்தல்', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Running untrusted install scripts directly on a daily-driver laptop exposes browser cookies, .env secrets, and wallet extensions.',
              hi: 'अविश्वसनीय रिपॉज़िटरी को अपने मुख्य सिस्टम पर चलाने से .env कुंजियाँ, ब्राउज़र कुकीज़ और वॉलेट डेटा खतरे में पड़ सकते हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'நம்பத்தகாத குறியீட்டை உங்கள் தினசரி கணினியில் இயக்குவது .env சாவிகள் மற்றும் உலாவித் தரவை ஆபத்தில் ஆழ்த்தும்.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'cp5_clone_inspect',
            label: {
              en: 'Open package.json and .vscode/tasks.json in a read-only viewer first (without installing)',
              hi: 'कुछ इंस्टॉल किए बिना पहले रीड-ओनली व्यू में package.json और .vscode/tasks.json जाँचें', /* [TRANSLATOR_CHECK] */
              ta: 'எதையும் நிறுவாமல் முதலில் package.json மற்றும் .vscode/tasks.json கோப்புகளைப் பார்வையிடுங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'risky',
            nextStep: 's_p5_viewer',
          },
          {
            id: 'cp5_sandbox',
            label: {
              en: 'Inspect config files read-only first, and run untrusted interview repos only in a throwaway VM/container',
              hi: 'पहले फ़ाइलें रीड-ओनली देखें, और अनजान टेस्ट कोड को केवल अलग VM या कंटेनर में चलाएँ', /* [TRANSLATOR_CHECK] */
              ta: 'முதலில் கோப்புகளைப் படித்துவிட்டு, நம்பத்தகாத சோதனைக் குறியீட்டைத் தனி VM/கன்டெய்னரில் மட்டுமே இயக்குங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p5_dm',
              summary: {
                en: 'Pro engineering habit! Auditing scripts statically and isolating unknown repos inside an empty VM/container keeps credentials safe.',
                hi: 'बेहतरीन इंजीनियरिंग आदत। अज्ञात कोड को हमेशा मुख्य सिस्टम से अलग वर्चुअल मशीन या कंटेनर में चलाना सबसे सुरक्षित है।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த பொறியியல் பழக்கம். தனி VM/கன்டெய்னரில் சோதனை செய்வது உங்கள் கணினியைப் பாதுகாக்கும்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'cp5_skip',
            label: {
              en: 'Decline the hurried test since the company and repo cannot be verified',
              hi: 'कंपनी व कोड की पुष्टि न होने पर जल्दबाज़ी वाला टेस्ट छोड़ दें', /* [TRANSLATOR_CHECK] */
              ta: 'நிறுவனத்தை உறுதிப்படுத்த முடியாததால் அவசர சோதனையைத் தவிர்க்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's_p5_dm',
              summary: {
                en: 'Safe choice. Avoiding unverified repos kept your laptop clean, and checking scripts or using an isolated VM lets you inspect safely too.',
                hi: 'सुरक्षित निर्णय। अनजान रिपॉज़िटरी न चलाने से आपका लैपटॉप सुरक्षित रहा।', /* [TRANSLATOR_CHECK] */
                ta: 'பாதுகாப்பான தேர்வு. சரிபார்க்காத குறியீட்டைத் தவிர்த்ததால் கணினி பாதுகாக்கப்பட்டது.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
        ],
      },
      s_p5_viewer: {
        uiType: 'repo_package_viewer',
        prompt: {
          en: 'In the read-only preview (harmless placeholder stand-in below), you notice a "postinstall" script and ".vscode/tasks.json" folderOpen trigger. What do you do?',
          hi: 'रीड-ओनली प्रीव्यू में आपको "postinstall" स्क्रिप्ट और ".vscode/tasks.json" में "folderOpen" ऑटो-ट्रिगर दिखता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'கோப்புப் பார்வையில் "postinstall" நிரலும் ".vscode/tasks.json" folderOpen தூண்டலும் இருப்பதைப் பார்க்கிறீர்கள். என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p5_post',
            flagId: 'rf_p5_postinstall',
            label: {
              en: 'Hidden "postinstall" lifecycle hook',
              hi: 'छिपा हुआ "postinstall" स्क्रिप्ट हुक', /* [TRANSLATOR_CHECK] */
              ta: 'மறைக்கப்பட்ட "postinstall" நிரல்', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Scripts under "preinstall" or "postinstall" execute automatically during npm install even before you start coding.',
              hi: '"preinstall" या "postinstall" स्क्रिप्ट्स आपके कोड खोलने से पहले ही npm install के समय अपने-आप चल जाती हैं।', /* [TRANSLATOR_CHECK] */
              ta: '"postinstall" நிரல்கள் நீங்கள் குறியீட்டைத் தொடங்கும் முன்பே npm install-ன் போது தானாக இயங்கிவிடும்.', /* [TRANSLATOR_CHECK] */
            },
          },
          {
            id: 'insp_p5_task',
            flagId: 'rf_p5_vscode_autostart',
            label: {
              en: 'VS Code "runOn: folderOpen" task',
              hi: 'VS Code का "runOn: folderOpen" ऑटो टास्क', /* [TRANSLATOR_CHECK] */
              ta: 'VS Code "runOn: folderOpen" தானியங்கிப் பணி', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Trusting an unknown IDE workspace with "runOn: folderOpen" lets tasks execute commands the moment a folder opens.',
              hi: 'अज्ञात प्रोजेक्ट फ़ोल्डर को IDE में "Trust" करते ही folderOpen टास्क बैकग्राउंड में चल सकते हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'அறியாத கோப்புறையை IDE-ல் நம்பித் திறந்தால் folderOpen பணிகள் உடனே இயங்கத் தொடங்கும்.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'cp5_run_anyway',
            label: {
              en: 'Trust the folder and run "npm install" anyway so you pass the test',
              hi: 'टेस्ट पूरा करने के लिए फ़ोल्डर को ट्रस्ट करके "npm install" चला दें', /* [TRANSLATOR_CHECK] */
              ta: 'தேர்வில் தேர்ச்சி பெற நம்பி "npm install" இயக்கிவிடுங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's_p5_viewer',
              summary: {
                en: 'In real Contagious Interview attacks, running those hooks silently steals .env keys, SSH credentials, browser cookies, and wallets. Checking in a VM avoids that completely.',
                hi: 'असली हमलों में यह हुक चुपचाप .env कुंजियाँ, SSH और ब्राउज़र कुकीज़ चुरा सकता है। अब आप इस पैटर्न को आसानी से पकड़ लेंगे।', /* [TRANSLATOR_CHECK] */
                ta: 'நிஜத் தாக்குதல்களில் இது .env சாவிகள், SSH மற்றும் உலாவித் தரவைத் திருடும். தனி VM பயன்படுத்துவதே பாதுகாப்பானது.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'cp5_close_only',
            label: {
              en: 'Close the workspace immediately without running install or trusting it',
              hi: 'बिना इंस्टॉल चलाए या ट्रस्ट किए तुरंत वर्कस्पेस बंद करें', /* [TRANSLATOR_CHECK] */
              ta: 'நிறுவாமல் மற்றும் நம்பிக்கை அளிக்காமல் உடனே மூடுங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's_p5_viewer',
              summary: {
                en: 'Nice catch! Not running install kept your system clean. Reporting the recruiter handle and repo helps protect fellow engineers.',
                hi: 'अच्छी पकड़! इंस्टॉल न चलाने से सिस्टम सुरक्षित रहा। रिक्रूटर की रिपोर्ट करना अन्य डेवलपर्स को बचाता है।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல கவனிப்பு! இயக்காமல் நிறுத்தியதால் கணினி தப்பியது. புகாரளிப்பது மற்றவர்களையும் காக்கும்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'cp5_isolate_report',
            label: {
              en: 'Do not run on host; inspect inside an isolated sandbox and report the recruiter/repo',
              hi: 'मुख्य सिस्टम पर न चलाएँ; केवल अलग सैंडबॉक्स में जाँचें और रिक्रूटर/रिपॉज़िटरी की रिपोर्ट करें', /* [TRANSLATOR_CHECK] */
              ta: 'முதன்மை கணினியில் இயக்காமல் தனி சான்ட்பாக்ஸில் மட்டும் சரிபார்த்து, மோசடி கணக்கை புகாரளிக்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p5_viewer',
              summary: {
                en: 'Outstanding defense. Catching automatic postinstall and folderOpen hooks before execution is top-tier developer hygiene.',
                hi: 'उत्कृष्ट बचाव। चलने से पहले ही ऑटोमैटिक postinstall व folderOpen हुक्स पकड़ लेना सबसे सही तरीका है।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த பாதுகாப்பு. தானியங்கி postinstall மற்றும் folderOpen தூண்டல்களை இயக்கும் முன்பே கண்டறிந்தீர்கள்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
        ],
      },
    },
    redFlags: [
      {
        id: 'rf_p5_urgency_hook',
        stepId: 's_p5_dm',
        regionKey: 'rf_p5_urgency_hook',
        fallbackRegion: { top: 22, left: 6, width: 88, height: 28 },
        title: {
          en: 'Unsolicited High-Pay Test Under Tight Timer',
          hi: 'कम समय में भारी सैलरी टेस्ट का दबाव', /* [TRANSLATOR_CHECK] */
          ta: 'அதிக சம்பள ஆசை & நேர அழுத்தம்', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Fake CTO interviews push steep deadlines so candidates execute code before auditing it.',
          hi: 'नकली इंटरव्यू में कम समय की शर्त रखकर कोड जाँचने का मौका कम किया जाता है।', /* [TRANSLATOR_CHECK] */
          ta: 'போலி நேர்காணல்கள் குறியீட்டைச் சரிபார்க்க விடாமல் நேர அழுத்தத்தைக் கொடுக்கின்றன.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p5_postinstall',
        stepId: 's_p5_viewer',
        regionKey: 'rf_p5_postinstall',
        fallbackRegion: { top: 20, left: 6, width: 88, height: 32 },
        title: {
          en: 'Unexpected "postinstall" Hook in Interview Repo',
          hi: 'इंटरव्यू रिपॉज़िटरी में अनजान "postinstall" हुक', /* [TRANSLATOR_CHECK] */
          ta: 'நேர்காணல் குறியீட்டில் எதிர்பாராத "postinstall" நிரல்', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Take-home frontend/UI tests should not require opaque postinstall execution scripts.',
          hi: 'सामान्य UI या कोडिंग टेस्ट में छिपे हुए postinstall स्क्रिप्ट की ज़रूरत नहीं होती।', /* [TRANSLATOR_CHECK] */
          ta: 'சாதாரண குறியீட்டுத் தேர்வுகளுக்கு மறைக்கப்பட்ட postinstall நிரல்கள் தேவையில்லை.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p5_vscode_autostart',
        stepId: 's_p5_viewer',
        regionKey: 'rf_p5_vscode_autostart',
        fallbackRegion: { top: 54, left: 6, width: 88, height: 28 },
        title: {
          en: 'Workspace "runOn: folderOpen" Task Trigger',
          hi: 'वर्कस्पेस खुलते ही अपने-आप चलने वाला टास्क', /* [TRANSLATOR_CHECK] */
          ta: 'கோப்புறையைத் திறந்தவுடன் தானாக இயங்கும் பணி', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'IDE auto-run configs can trigger commands immediately once workspace trust is granted.',
          hi: 'फ़ोल्डर को ट्रस्ट देते ही ऐसे ऑटो टास्क बैकग्राउंड में कमांड चला सकते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'கோப்புறைக்கு நம்பிக்கை அளித்தவுடன் இது போன்ற பணிகள் தானாக இயங்கக்கூடும்.', /* [TRANSLATOR_CHECK] */
        },
      },
    ],
    reveal: {
      giveaways: [
        {
          en: 'Hurried remote CTO test urged running npm install directly on your main dev laptop.',
          hi: 'जल्दबाज़ी वाले रिमोट टेस्ट में सीधे मुख्य लैपटॉप पर npm install चलाने को कहा गया।', /* [TRANSLATOR_CHECK] */
          ta: 'அவசரத் தேர்வில் முதன்மை மடிக்கணினியிலேயே npm install இயக்க வற்புறுத்தப்பட்டது.', /* [TRANSLATOR_CHECK] */
        },
        {
          en: 'package.json postinstall hooks and .vscode/tasks.json folderOpen triggers auto-execute before you run the app.',
          hi: 'package.json का postinstall व .vscode/tasks.json का folderOpen ऐप चलाने से पहले ही ऑटो-एक्ज़ीक्यूट होते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'package.json postinstall மற்றும் .vscode/tasks.json folderOpen ஆகியவை தானாக இயங்குபவை.', /* [TRANSLATOR_CHECK] */
        },
      ],
      nextTime: {
        en: 'Always keep Workspace Restricted Mode enabled initially, read package scripts statically, and run external interview repos inside an isolated VM/container.',
        hi: 'अनजान प्रोजेक्ट हमेशा Restricted Mode में खोलें, package.json स्क्रिप्ट पढ़ें और टेस्ट कोड को केवल अलग VM या कंटेनर में चलाएँ।', /* [TRANSLATOR_CHECK] */
        ta: 'தெரியாத கோப்புறைகளை Restricted Mode-ல் திறந்து, தனி VM/கன்டெய்னரில் மட்டுமே சோதனை செய்யுங்கள்.', /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'Threat Advisory',
        label: {
          en: '"Contagious Interview" / Malicious Developer Repository Threat Reports',
          hi: '"Contagious Interview" / दुर्भावनापूर्ण डेवलपर टेस्ट रिपॉज़िटरी रिपोर्ट', /* [TRANSLATOR_CHECK] */
          ta: '"Contagious Interview" / போலி நேர்காணல் குறியீட்டுத் தாக்குதல் அறிக்கைகள்', /* [TRANSLATOR_CHECK] */
        },
        verificationNote: {
          en: '[VERIFY PRIMARY SOURCE] Reference specific CERT-In or industry threat-intel report citations for engineering workshops.',
          hi: '[VERIFY PRIMARY SOURCE] इंजीनियरिंग कार्यशाला हेतु CERT-In या सुरक्षा रिपोर्ट संदर्भ जोड़ें।', /* [TRANSLATOR_CHECK] */
          ta: '[VERIFY PRIMARY SOURCE] CERT-In அல்லது பாதுகாப்பு அறிக்கை ஆதாரத்தை இணைக்கவும்.', /* [TRANSLATOR_CHECK] */
        },
      },
    },
  },

  // #14 Predatory Journal / Fake Scholarship Deposit (Track: Campus, dev & career)
  {
    id: 'scn_p6_predatory_journal',
    trackId: 'campus',
    translationStatus: { hi: 'draft', ta: 'draft' },
    teaser: {
      en: 'Email offers 48-hour indexed paper review',
      hi: 'ईमेल में 48 घंटे में पेपर इंडेक्स करने का प्रस्ताव आया',
      ta: 'மின்னஞ்சலில் 48 மணி நேரத்தில் ஆய்வுக் கட்டுரை மதிப்பாய்வு வாய்ப்பு',
    },
    courseModule: '14.1',
    channel: 'email',
    learningObjective: {
      en: 'Verify journal indexing and scholarship notices on official databases before paying express processing fees.',
      hi: 'त्वरित शुल्क देने से पहले आधिकारिक डेटाबेस या .gov.in/.edu.in पर जर्नल इंडेक्सिंग व स्कॉलरशिप की पुष्टि करें।', /* [TRANSLATOR_CHECK] */
      ta: 'விரைவுக் கட்டணம் செலுத்தும் முன் அதிகாரப்பூர்வ தரவுத்தளங்களில் அல்லது .gov.in/.edu.in தளங்களில் சரிபார்க்கவும்.', /* [TRANSLATOR_CHECK] */
    },
    deviceVariants: {
      android: { contextLabel: 'Mail App + Payment Page', headerTitle: 'CloudMail' },
      iphone: { contextLabel: 'iOS Mail + Checkout', headerTitle: 'Mail' },
      tablet: { contextLabel: 'Tablet Inbox', headerTitle: 'Academic Inbox' },
      laptop: { contextLabel: 'Desktop Webmail', headerTitle: 'Webmail Inbox' },
    },
    base: {
      brand: 'ScholarScope Mail',
      offer: {
        en: 'Accepted: Scopus Fast-Track Issue (Vol. 19)',
        hi: 'स्वीकृत: Scopus फ़ास्ट-ट्रैक अंक (Vol. 19)', /* [TRANSLATOR_CHECK] */
        ta: 'ஏற்கப்பட்டது: Scopus விரைவு இதழ் (Vol. 19)', /* [TRANSLATOR_CHECK] */
      },
      url: 'scholarscope-apc-pay.example/invoice',
      amount: '₹12,500',
      sender: 'editor@intl-multidisciplinary-journal.example',
      person: {
        en: 'Research Scholar',
        hi: 'शोधार्थी', /* [TRANSLATOR_CHECK] */
        ta: 'ஆய்வாளர்', /* [TRANSLATOR_CHECK] */
      },
    },
    variant: {
      brand: 'MeritFellowship Desk',
      offer: {
        en: 'National STEM Laptop & Merit Grant Award',
        hi: 'राष्ट्रीय STEM लैपटॉप व मेरिट ग्रांट स्वीकृति', /* [TRANSLATOR_CHECK] */
        ta: 'தேசிய STEM மடிக்கணினி & உதவித்தொகை', /* [TRANSLATOR_CHECK] */
      },
      url: 'stem-grant-fee-portal.example/upi',
      amount: '₹1,450',
      sender: 'desk@national-merit-awards-in.example',
      person: {
        en: 'UG / PG Student',
        hi: 'छात्र / छात्रा', /* [TRANSLATOR_CHECK] */
        ta: 'மாணவர்', /* [TRANSLATOR_CHECK] */
      },
    },
    startStep: 's_p6_email',
    steps: {
      s_p6_email: {
        uiType: 'predatory_journal_email',
        prompt: {
          en: 'This email offers guaranteed {{offer}} with zero revisions if you settle {{amount}} before midnight. What do you check first?',
          hi: 'यह ईमेल आधी रात से पहले {{amount}} भरने पर बिना किसी बदलाव के {{offer}} की गारंटी देता है। आप सबसे पहले क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'நள்ளிரவுக்கு முன் {{amount}} செலுத்தினால் {{offer}} உறுதியென இந்த மின்னஞ்சல் கூறுகிறது. முதலில் என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p6_domain',
            flagId: 'rf_p6_spoof_domain',
            label: {
              en: 'Unverified sender ({{sender}})',
              hi: 'असत्यापित प्रेषक ({{sender}})', /* [TRANSLATOR_CHECK] */
              ta: 'சரிபார்க்கப்படாத அனுப்புநர் ({{sender}})', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'The domain does not belong to an accredited university, IEEE/ACM/Elsevier society, or official .gov.in/.edu.in portal.',
              hi: 'प्रेषक का डोमेन किसी मान्यता प्राप्त विश्वविद्यालय, वैज्ञानिक संस्था या आधिकारिक .gov.in/.edu.in पोर्टल से नहीं है।', /* [TRANSLATOR_CHECK] */
              ta: 'அனுப்புநர் டொமைன் அங்கீகரிக்கப்பட்ட பல்கலைக்கழகம் அல்லது .gov.in/.edu.in தளத்தைச் சேர்ந்ததல்ல.', /* [TRANSLATOR_CHECK] */
            },
          },
          {
            id: 'insp_p6_badges',
            flagId: 'rf_p6_fake_review',
            label: {
              en: '48-Hr express review + bogus Impact Factor badge',
              hi: '48-घंटे समीक्षा और नकली इम्पैक्ट फैक्टर बैज', /* [TRANSLATOR_CHECK] */
              ta: '48 மணி நேர மதிப்பாய்வு & போலி தாக்கக் காரணி', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Genuine scientific peer review takes weeks/months, and metrics like "Cosmos Impact Factor" are classic predatory placeholders.',
              hi: 'सच्ची वैज्ञानिक समीक्षा में हफ़्ते-महीने लगते हैं; "कॉसमॉस इम्पैक्ट फैक्टर" जैसे बैज अक्सर शिकारी जर्नलों की पहचान हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'உண்மையான ஆய்வு மதிப்பாய்வுக்கு வாரங்கள் ஆகும்; போலி தாக்கக் காரணிகள் மோசடி இதழ்களின் அடையாளம்.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'cp6_open_inv',
            label: {
              en: 'Click the clearance button so you don’t miss this month’s slot',
              hi: 'इस माह का अंक न छूटे इसलिए शुल्क भुगतान पेज खोलें', /* [TRANSLATOR_CHECK] */
              ta: 'வாய்ப்பு தவறாமல் இருக்கக் கட்டணப் பக்கத்தைத் திறக்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'risky',
            nextStep: 's_p6_pay',
          },
          {
            id: 'cp6_verify_db',
            label: {
              en: 'Check official Scopus / Clarivate / .gov.in database directly and ask your thesis advisor',
              hi: 'सीधे आधिकारिक Scopus / UGC-CARE / .gov.in वेबसाइट पर जाँचें और गाइड से पूछें', /* [TRANSLATOR_CHECK] */
              ta: 'அதிகாரப்பூர்வ Scopus / .gov.in தளத்தில் நேராகச் சரிபார்த்துப் பேராசிரியரிடம் கேளுங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p6_email',
              summary: {
                en: 'Rigorous researcher instinct. Checking independent indexing lists and talking to your advisor protects both your money and your academic CV.',
                hi: 'सच्चे शोधार्थी की सतर्कता। स्वतंत्र डेटाबेस जाँचने और गाइड से सलाह लेने से पैसा और करियर दोनों सुरक्षित रहते हैं।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறந்த ஆய்வு அணுகுமுறை. சுயாதீன தரவுத்தளத்தில் சரிபார்ப்பது பணத்தையும் கல்வித் தகுதியையும் காக்கும்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'cp6_delete',
            label: {
              en: 'Ignore and delete the email',
              hi: 'ईमेल को अनदेखा कर डिलीट करें', /* [TRANSLATOR_CHECK] */
              ta: 'மின்னஞ்சலைப் புறக்கணித்து நீக்குங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's_p6_email',
              summary: {
                en: 'Smart skip! Warning lab peers or alerting your institute research cell helps others avoid paying predatory fees too.',
                hi: 'अच्छा बचाव! लैब के साथियों या रिसर्च सेल को बताना अन्य छात्रों को भी शुल्क जाल से बचाता है।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல முடிவு! ஆய்வக நண்பர்களுக்குத் தெரிவிப்பது மற்றவர்களையும் காக்கும்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
        ],
      },
      s_p6_pay: {
        uiType: 'journal_apc_invoice',
        prompt: {
          en: 'The invoice demands {{amount}} via {{url}} before 11:59 PM with no external listing verification. What do you do?',
          hi: 'इनवॉइस बिना किसी आधिकारिक लिस्टिंग पुष्टि के रात 11:59 से पहले {{url}} पर {{amount}} जमा करने को कहता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'அதிகாரப்பூர்வப் பட்டியல் சரிபார்ப்பு இன்றி இரவு 11:59-க்குள் {{url}} வழியாக {{amount}} செலுத்தக் கேட்கிறது. என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p6_amt',
            flagId: 'rf_p6_upfront_apc',
            label: {
              en: 'Midnight cutoff on {{amount}} fee',
              hi: '{{amount}} शुल्क के लिए आधी रात की समयसीमा', /* [TRANSLATOR_CHECK] */
              ta: '{{amount}} கட்டணத்திற்கு நள்ளிரவு அவசரம்', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Genuine journals give formal editorial timelines, and legitimate fellowships do not charge upfront clearance fees to release grants.',
              hi: 'प्रतिष्ठित जर्नलों में औपचारिक प्रक्रिया होती है, और असली छात्रवृत्तियाँ राशि जारी करने के लिए अग्रिम शुल्क नहीं लेतीं।', /* [TRANSLATOR_CHECK] */
              ta: 'நம்பகமான இதழ்களில் முறையான கால அளவு இருக்கும்; உண்மையான உதவித்தொகைக்கு முன்பணம் வசூலிக்கப்படுவதில்லை.', /* [TRANSLATOR_CHECK] */
            },
          },
          {
            id: 'insp_p6_upi',
            flagId: 'rf_p6_personal_upi',
            label: {
              en: 'External link / private payment ({{url}})',
              hi: 'बाहरी निजी भुगतान लिंक ({{url}})', /* [TRANSLATOR_CHECK] */
              ta: 'வெளிப்புறத் தனிப்பட்ட கட்டண இணைப்பு ({{url}})', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Personal UPI links or unofficial payment gateways bypass institutional finance records cleanly.',
              hi: 'निजी UPI लिंक या अनौपचारिक पेमेंट पेज किसी वैध संस्थान या प्रकाशक के खाते में नहीं जाते।', /* [TRANSLATOR_CHECK] */
              ta: 'தனிப்பட்ட UPI இணைப்புகள் அங்கீகரிக்கப்பட்ட கல்வி நிறுவனக் கணக்குகளுக்குச் செல்லாது.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'cp6_pay_now',
            label: {
              en: 'Pay {{amount}} right now before the 11:59 PM deadline',
              hi: 'रात 11:59 की डेडलाइन से पहले अभी {{amount}} भर दें', /* [TRANSLATOR_CHECK] */
              ta: 'இரவு 11:59-க்குள் இப்போதே {{amount}} செலுத்திவிடுங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's_p6_pay',
              summary: {
                en: 'Predatory publishers and fake grant sites rely on publication pressure to collect fees without credible indexing or awards. Checking with your advisor first prevents both financial loss and CV damage.',
                hi: 'शिकारी जर्नल और नकली ग्रांट साइटें करियर के दबाव का फायदा उठाकर शुल्क वसूलती हैं। गाइड से पूछना व आधिकारिक सूची देखना हमेशा बचाता है।', /* [TRANSLATOR_CHECK] */
                ta: 'பணத்தை இழப்பதோடு ஆய்வுப் பட்டியலுக்கும் பாதிப்பு ஏற்படும். பேராசிரியரிடம் சரிபார்ப்பதே பாதுகாப்பானது.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'cp6_stop_only',
            label: {
              en: 'Cancel payment and close the invoice tab',
              hi: 'भुगतान रद्द करें और इनवॉइस टैब बंद करें', /* [TRANSLATOR_CHECK] */
              ta: 'கட்டணத்தை ரத்து செய்து பக்கத்தை மூடுங்கள்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's_p6_pay',
              summary: {
                en: 'Close call! Stopping before paying saved both {{amount}} and your academic record. Flagging it with your institute or 1930 protects batchmates.',
                hi: 'बच गए! पेमेंट से ठीक पहले रुकने से पैसे और रिसर्च रिकॉर्ड दोनों बचे। संस्थान को बताना साथियों की मदद करेगा।', /* [TRANSLATOR_CHECK] */
                ta: 'நல்ல வேளை! கட்டணம் செலுத்தாமல் நிறுத்தியது பணத்தையும் கல்விப் பதிவையும் காத்தது.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'cp6_stop_alert',
            label: {
              en: 'Close tab, verify directly with supervisor/institution, and report spam/fraud',
              hi: 'टैब बंद करें, गाइड/संस्थान से जाँच करें और धोखाधड़ी ईमेल की रिपोर्ट करें', /* [TRANSLATOR_CHECK] */
              ta: 'பக்கத்தை மூடி, பேராசிரியரிடம் சரிபார்த்து, மோசடி மின்னஞ்சலைப் புகாரளிக்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p6_pay',
              summary: {
                en: 'Well handled. Even after opening the invoice, refusing rushed midnight payments and confirming with your supervisor kept you safe.',
                hi: 'बढ़िया पकड़ा। इनवॉइस खुलने के बाद भी आपने आधी रात के दबाव में भुगतान नहीं किया और गाइड से पुष्टि की।', /* [TRANSLATOR_CHECK] */
                ta: 'சிறப்பு. அவசரக் கட்டணத்தைத் தவிர்த்துப் பேராசிரியரிடம் சரிபார்த்தது உங்களைப் பாதுகாத்தது.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
        ],
      },
    },
    redFlags: [
      {
        id: 'rf_p6_spoof_domain',
        stepId: 's_p6_email',
        regionKey: 'rf_p6_spoof_domain',
        fallbackRegion: { top: 14, left: 6, width: 88, height: 18 },
        title: {
          en: 'Unaccredited Sender Domain',
          hi: 'अमान्यता प्राप्त प्रेषक डोमेन', /* [TRANSLATOR_CHECK] */
          ta: 'அங்கீகரிக்கப்படாத அனுப்புநர் டொமைன்', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Verify academic invitations directly via trusted institutional websites rather than spam links.',
          hi: 'शैक्षणिक निमंत्रणों की पुष्टि स्पैम लिंक के बजाय आधिकारिक संस्थान वेबसाइट से करें।', /* [TRANSLATOR_CHECK] */
          ta: 'அறிவியல்/உதவித்தொகை மின்னஞ்சல்களை அதிகாரப்பூர்வத் தளத்தில் நேராகச் சரிபார்க்கவும்.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p6_fake_review',
        stepId: 's_p6_email',
        regionKey: 'rf_p6_fake_review',
        fallbackRegion: { top: 34, left: 6, width: 88, height: 22 },
        title: {
          en: '24–48 Hr Guaranteed Review & Bogus Metrics',
          hi: '48 घंटे में पक्की समीक्षा और नकली इंडेक्स बैज', /* [TRANSLATOR_CHECK] */
          ta: '48 மணி நேர உத்தரவாத மதிப்பாய்வு', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Instant unconditional acceptance paired with unofficial impact factors signals a predatory venue.',
          hi: 'तुरंत बिना संशोधन स्वीकृति और नकली इम्पैक्ट फैक्टर शिकारी जर्नलों की पहचान हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'உடனடித் திருத்தமற்ற ஏற்பும் போலி தாக்கக் காரணியும் மோசடி இதழ்களின் அறிகுறி.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p6_upfront_apc',
        stepId: 's_p6_pay',
        regionKey: 'rf_p6_upfront_apc',
        fallbackRegion: { top: 45, left: 8, width: 84, height: 18 },
        title: {
          en: 'Midnight Fee Pressure Without Database Proof',
          hi: 'बिना पुष्टि आधी रात शुल्क का दबाव', /* [TRANSLATOR_CHECK] */
          ta: 'நள்ளிரவு கட்டண அழுத்தம்', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Artificial payment deadlines stop scholars and students from checking real Scopus/AICTE/gov portals.',
          hi: 'भुगतान की कृत्रिम समयसीमा छात्रों को आधिकारिक पोर्टल जाँचने से रोकती है।', /* [TRANSLATOR_CHECK] */
          ta: 'செயற்கை காலக்கெடு அதிகாரப்பூர்வப் பட்டியலைச் சரிபார்ப்பதைத் தடுக்கிறது.', /* [TRANSLATOR_CHECK] */
        },
      },
    ],
    reveal: {
      giveaways: [
        {
          en: '48-hour guaranteed review or unconditional grant clearance paired with bogus metric badges.',
          hi: '48 घंटे में पक्की समीक्षा या बिना जाँच ग्रांट के साथ नकली इंडेक्सिंग बैज।', /* [TRANSLATOR_CHECK] */
          ta: '48 மணி நேரத்தில் உறுதி செய்யப்பட்ட ஏற்பு & போலி தாக்கக் காரணி.', /* [TRANSLATOR_CHECK] */
        },
        {
          en: 'Midnight payment urgency routing to an unverified domain ({{url}}).',
          hi: 'आधी रात से पहले एक असत्यापित लिंक ({{url}}) पर भुगतान की जल्दबाज़ी।', /* [TRANSLATOR_CHECK] */
          ta: 'நள்ளிரவுக்கு முன் சரிபார்க்காத இணையதளத்தில் ({{url}}) பணம் செலுத்த வலியுறுத்தல்.', /* [TRANSLATOR_CHECK] */
        },
      ],
      nextTime: {
        en: 'Verify indexing directly on official Scopus/Web of Science or scholarship .gov.in/.edu.in portals, consult your faculty advisor, and report financial scams on 1930 / cybercrime.gov.in.',
        hi: 'इंडेक्सिंग या छात्रवृत्ति की जाँच सीधे आधिकारिक Scopus / .gov.in पोर्टल पर करें, अपने गाइड से सलाह लें और ठगी पर 1930 / cybercrime.gov.in पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'அதிகாரப்பூர்வ Scopus / .gov.in தளங்களில் சரிபார்த்துப் பேராசிரியரிடம் ஆலோசனை பெறுங்கள்; 1930 / cybercrime.gov.in-ல் புகாரளிக்கவும்.', /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'Academic & Scholarship Advisory',
        label: {
          en: 'Predatory Journal APCs & Fake Student Grant Fee Warnings (UGC / CyberDost)',
          hi: 'शिकारी जर्नल व नकली छात्रवृत्ति शुल्क चेतावनी (UGC / CyberDost)', /* [TRANSLATOR_CHECK] */
          ta: 'போலி ஆய்வு இதழ்கள் & மாணவர் உதவித்தொகை கட்டண எச்சரிக்கை', /* [TRANSLATOR_CHECK] */
        },
        verificationNote: {
          en: '[VERIFY PRIMARY SOURCE] Attach current UGC/AICTE circular links if shown in institutional workshops.',
          hi: '[VERIFY PRIMARY SOURCE] संस्थान कार्यशाला के लिए संबंधित UGC/AICTE परिपत्र लिंक जोड़ें।', /* [TRANSLATOR_CHECK] */
          ta: '[VERIFY PRIMARY SOURCE] UGC/AICTE சுற்றறிக்கை இணைப்பைச் சேர்க்கவும்.', /* [TRANSLATOR_CHECK] */
        },
      },
    },
  },
  {
    id: 'mule-account-rental',
    trackId: 'campus',
    liveSpecId: 'live_mule_account_rental',
    translationStatus: { hi: 'draft', ta: 'draft' },
    teaser: {
      en: 'Message offers fixed pay just to route bank transfers',
      hi: 'बैंक ट्रांसफर आगे भेजने पर पक्के कमीशन का प्रस्ताव',
      ta: 'வங்கிப் பரிமாற்றத்தை அனுப்பினால் நிலையான கமிஷன் சலுகை',
    },
    learningObjective: {
      en: 'Refuse “rent-your-account” offers and handle unexpected stranger credits safely without forwarding money.',
      hi: '“बैंक खाता किराए” के प्रस्ताव ठुकराना और अज्ञात राशि आने पर बिना आगे भेजे बैंक व 1930 को सूचित करना।', /* [TRANSLATOR_CHECK] */
      ta: '“வங்கிக் கணக்கு வாடகை” சலுகைகளை மறுத்து, தெரியாத வரவு வந்தால் பணத்தை அனுப்பாமல் 1930-க்குத் தெரிவிக்கப் பழகுதல்.', /* [TRANSLATOR_CHECK] */
    },
    courseModule: '14.2',
    channel: 'whatsapp',
    pressure: 'greed',
    intensity: 'normal',
    safeSteps: [
      {
        en: 'Never lend, rent, or open a bank account for someone else.',
        hi: 'किसी और के लिए कभी बैंक खाता किराए पर न दें, न उधार दें और न खोलें।', /* [TRANSLATOR_CHECK] */
        ta: 'மற்றவர்களுக்காக வங்கிக் கணக்கை வாடகைக்கு விடவோ திறக்கவோ கூடாது.', /* [TRANSLATOR_CHECK] */
      },
      {
        en: 'Do not move, forward, or withdraw unexpected money from a stranger.',
        hi: 'किसी अज्ञात व्यक्ति से आए अनपेक्षित पैसे को न भेजें और न निकालें।', /* [TRANSLATOR_CHECK] */
        ta: 'தெரியாத நபரிடமிருந்து வரும் எதிர்பாராத பணத்தை மாற்றவோ எடுக்கவோ கூடாது.', /* [TRANSLATOR_CHECK] */
      },
      {
        en: 'Tell your bank immediately and report the transaction on 1930.',
        hi: 'तुरंत अपने बैंक को बताएं और 1930 पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'உடனே உங்கள் வங்கிக்குத் தெரிவித்து 1930-ல் புகாரளிக்கவும்.', /* [TRANSLATOR_CHECK] */
      },
    ],
    reportTo: [
      {
        en: '1930 and cybercrime.gov.in',
        hi: '1930 और cybercrime.gov.in', /* [TRANSLATOR_CHECK] */
        ta: '1930 மற்றும் cybercrime.gov.in', /* [TRANSLATOR_CHECK] */
      },
      {
        en: 'Your bank branch fraud desk',
        hi: 'आपके बैंक की धोखाधड़ी सहायता शाखा', /* [TRANSLATOR_CHECK] */
        ta: 'உங்கள் வங்கியின் மோசடிப் பிரிவு', /* [TRANSLATOR_CHECK] */
      },
    ],
    sources: [
      'https://www.freepressjournal.in/indore/indore-police-arrest-122-mule-account-holders-in-12-crore-cyber-fraud-cases-nearly-80-aged-2030',
      'https://www.freepressjournal.in/pune/explained-new-auto-fir-rule-for-5-lakh-cyber-frauds-why-pimpri-chinchwad-police-are-warning-against-mule-accounts',
    ],
    verify: [
      'Confirm exact threshold and local applicability of Pimpri-Chinchwad auto-FIR rule before citing numbers in workshops.',
      'Confirm typical commission amounts (e.g. ₹1,500–₹2,000 per transfer) against primary cybercrime advisories.',
      'Confirm phrasing and legal nuance of "the account holder is usually the first person traced" with legal/cyber-cell review.',
    ],
    deviceVariants: {
      android: { contextLabel: 'Android Messaging', headerTitle: 'Student Group DM' },
      iphone: { contextLabel: 'iPhone Messaging', headerTitle: 'Student Group DM' },
      tablet: { contextLabel: 'Tablet Chat', headerTitle: 'Student Group DM' },
      laptop: { contextLabel: 'Desktop Messaging', headerTitle: 'Web Chat' },
    },
    base: {
      brand: 'QuickTask Campus',
      offer: {
        en: 'Earn ₹1,500 per transaction by letting client payouts pass through your bank account',
        hi: 'अपने बैंक खाते से क्लाइंट भुगतान गुज़ारने पर हर लेनदेन ₹1,500 कमाएं', /* [TRANSLATOR_CHECK] */
        ta: 'உங்கள் வங்கிக் கணக்கு வழியாக பணம் அனுப்ப ஒவ்வொரு முறையும் ₹1,500 சம்பாதியுங்கள்', /* [TRANSLATOR_CHECK] */
      },
      url: 'campus-earn.example',
      amount: '₹45,000',
      sender: '@campus_earn_help',
      person: {
        en: 'Karan Verma',
        hi: 'करन वर्मा', /* [TRANSLATOR_CHECK] */
        ta: 'கரண் வர்மா', /* [TRANSLATOR_CHECK] */
      },
    },
    variant: {
      brand: 'FastPay Club',
      offer: {
        en: 'Earn ₹2,000 per payout by forwarding wallet transfers from our merchant desk',
        hi: 'मर्चेंट ट्रांसफर आगे भेजने पर हर बार ₹2,000 पाएं', /* [TRANSLATOR_CHECK] */
        ta: 'வணிகப் பணப் பரிமாற்றத்தை அனுப்பினால் ஒவ்வொரு முறையும் ₹2,000 பெறுங்கள்', /* [TRANSLATOR_CHECK] */
      },
      url: 'fastpay-campus.example',
      amount: '₹52,000',
      sender: '@fastpay_agent',
      person: {
        en: 'Nikhil Nair',
        hi: 'निखिल नायर', /* [TRANSLATOR_CHECK] */
        ta: 'நிகில் நாயர்', /* [TRANSLATOR_CHECK] */
      },
    },
    startStep: 's_p8_chat',
    steps: {
      s_p8_chat: {
        uiType: 'mule_rental_dm',
        prompt: {
          en: 'A message on {{brand}} offers easy commission per transfer if you let them route payments through your student bank account. What do you do?',
          hi: '{{brand}} पर एक संदेश आपके छात्र बैंक खाते से पैसे आगे भेजने पर कमीशन का वादा करता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{brand}}-ல் உங்கள் மாணவர் வங்கிக் கணக்கு வழியாகப் பணத்தை அனுப்ப கமிஷன் தருவதாகச் செய்தி வருகிறது. என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p8_rent',
            flagId: 'rf_p8_rent_offer',
            label: {
              en: '“No work” bank account access request',
              hi: 'बिना काम के बैंक खाता उपयोग करने की माँग', /* [TRANSLATOR_CHECK] */
              ta: 'வேலையின்றி வங்கிக் கணக்கைப் பயன்படுத்தக் கோரிக்கை', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Legitimate companies have their own merchant accounts and never pay students to route transfers.',
              hi: 'असली कंपनियाँ कभी किसी छात्र के व्यक्तिगत खाते से अपने भुगतान नहीं गुज़ारतीं।', /* [TRANSLATOR_CHECK] */
              ta: 'உண்மையான நிறுவனங்கள் மாணவர்களின் தனிப்பட்ட கணக்குகள் வழியாகப் பணம் அனுப்பாது.', /* [TRANSLATOR_CHECK] */
            },
          },
          {
            id: 'insp_p8_comm',
            flagId: 'rf_p8_commission',
            label: {
              en: 'Commission for forwarding unknown money',
              hi: 'अनजान पैसे आगे भेजने पर कमीशन का लालच', /* [TRANSLATOR_CHECK] */
              ta: 'தெரியாத பணத்தை அனுப்பக் கமிஷன் ஆசை', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Money routed this way often comes from fraud victims, turning your account into a traced mule account.',
              hi: 'ऐसा पैसा अक्सर साइबर ठगी के शिकार लोगों का होता है और आपका खाता जाँच में फँस सकता है।', /* [TRANSLATOR_CHECK] */
              ta: 'இவ்வாறு வரும் பணம் பெரும்பாலும் மோசடியில் பாதிக்கப்பட்டவர்களிடமிருந்து வருவதாகும்.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'c_p8_refuse_check',
            label: {
              en: 'Refuse sharing your bank details, block the sender, and ask a trusted mentor if unsure',
              hi: 'बैंक विवरण देने से साफ मना करें, भेजने वाले को ब्लॉक करें', /* [TRANSLATOR_CHECK] */
              ta: 'வங்கி விவரங்களைப் பகிர மறுத்து, அனுப்பியவரைத் தடுக்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: 's_p8_credit',
          },
          {
            id: 'c_p8_test_small',
            label: {
              en: 'Share your secondary UPI ID to test how it works once',
              hi: 'जाँचने के लिए अपना दूसरा UPI ID देकर एक बार देखें', /* [TRANSLATOR_CHECK] */
              ta: 'எப்படி வேலை செய்கிறது எனப் பார்க்க இரண்டாவது UPI ID-ஐக் கொடுத்துப் பார்க்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'risky',
            nextStep: 's_p8_credit',
          },
          {
            id: 'c_p8_agree_forward',
            label: {
              en: 'Send your bank account and IFSC so they can start sending transfers',
              hi: 'कमीशन के लिए बैंक खाता नंबर और IFSC भेज दें', /* [TRANSLATOR_CHECK] */
              ta: 'கமிஷனுக்காக வங்கிக் கணக்கு எண் மற்றும் IFSC அனுப்பவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'trap',
            nextStep: 's_p8_credit',
          },
        ],
      },
      s_p8_credit: {
        uiType: 'mule_rental_credit_alert',
        prompt: {
          en: 'A friend claims it is fine, and an unexpected {{amount}} arrives from a stranger with instructions to forward it or hand cash to a runner. What is your safest step?',
          hi: 'एक दोस्त कहता है सब ठीक है, और तभी अनजान खाते से {{amount}} आ जाते हैं जिन्हें आगे भेजने या एजेंट को देने को कहा जाता है। अब सबसे सुरक्षित कदम क्या है?', /* [TRANSLATOR_CHECK] */
          ta: 'நண்பர் பிரச்சனை இல்லை என்கிறார்; அப்போது தெரியாத நபரிடமிருந்து {{amount}} வந்து அதை அனுப்பச் சொல்கிறார்கள். பாதுகாப்பான முடிவு எது?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p8_alert',
            flagId: 'rf_p8_unexpected_credit',
            label: {
              en: 'Unexpected stranger credit + urgent forward order',
              hi: 'अज्ञात खाते से अचानक राशि और तुरंत आगे भेजने का दबाव', /* [TRANSLATOR_CHECK] */
              ta: 'தெரியாத நபர் வரவு + உடனே அனுப்ப அழுத்தம்', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'The account holder is usually the first person traced in a cyber complaint, and the bank account can be frozen.',
              hi: 'शिकायत होने पर सबसे पहले खाताधारक का पता लगाया जाता है और खाता फ़्रीज़ हो सकता है।', /* [TRANSLATOR_CHECK] */
              ta: 'புகார் வந்தால் முதலில் கணக்கு வைத்திருப்பவரே விசாரிக்கப்படுவார், கணக்கு முடக்கப்படலாம்.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'c_p8_freeze_report',
            label: {
              en: 'Do not move or withdraw the money; notify your bank immediately and report on 1930',
              hi: 'पैसे न भेजें और न निकालें; तुरंत बैंक को बताएं और 1930 पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */
              ta: 'பணத்தை மாற்றவோ எடுக்கவோ வேண்டாம்; வங்கிக்குத் தெரிவித்து 1930-ல் புகாரளிக்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p8_credit',
              summary: {
                en: 'Scammers rely on students wanting quick pocket money to launder fraud funds. Not touching unexpected credits and alerting your bank plus 1930 protects you.',
                hi: 'ठग आसान कमाई के लालच में छात्रों के खाते उपयोग करते हैं। अनपेक्षित राशि न छूना और बैंक व 1930 को सूचित करना आपको सुरक्षित रखता है।', /* [TRANSLATOR_CHECK] */
                ta: 'எளிதான பண ஆசையைப் பயன்படுத்தி மாணவர் கணக்குகளை மோசடியாளர்கள் பயன்படுத்துகிறார்கள். பணத்தைத் தொடாமல் வங்கி மற்றும் 1930-க்குத் தெரிவித்தது சரியான செயல்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'c_p8_return_sender',
            label: {
              en: 'Forward the balance to your friend so they deal with the runner instead',
              hi: 'सारा पैसा दोस्त के खाते में भेज दें ताकि वही एजेंट को दे दे', /* [TRANSLATOR_CHECK] */
              ta: 'நண்பரின் கணக்கிற்கு அனுப்பி அவரைப் பார்த்துக்கொள்ளச் சொல்லவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'risky',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's_p8_credit',
              summary: {
                en: 'Moving the money to any third party still leaves your account on the transfer trail. Leave unexpected funds untouched and let your bank reverse or hold them.',
                hi: 'किसी भी व्यक्ति को पैसा आगे भेजने पर आपका खाता ट्रेल में बना रहता है। राशि को छुए बिना बैंक को सूचित करें।', /* [TRANSLATOR_CHECK] */
                ta: 'யாருக்கு அனுப்பினாலும் உங்கள் கணக்கு பரிமாற்றப் பாதையில் பதிவாகிவிடும். வங்கியின் மூலம் மட்டுமே நடவடிக்கை எடுக்க வேண்டும்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'c_p8_withdraw_cash',
            label: {
              en: 'Withdraw cash at the ATM, keep ₹1,500, and hand the rest to the runner',
              hi: 'ATM से नकद निकालकर ₹1,500 रख लें और बाकी एजेंट को दे दें', /* [TRANSLATOR_CHECK] */
              ta: 'ATM-ல் பணம் எடுத்து ₹1,500 வைத்துக்கொண்டு மீதியை ஏஜென்டிடம் கொடுக்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's_p8_credit',
              summary: {
                en: 'The scammer counted on easy cash and a friend reassuring you. Withdrawing and handing over cash leaves your name as the traced account holder, and your account can be frozen.',
                hi: 'ठगों ने आसान कमीशन और दोस्त के भरोसे का फायदा उठाया। नकद निकालकर देने पर खाताधारक के रूप में आपका नाम सबसे पहले सामने आता है और खाता फ़्रीज़ हो सकता है।', /* [TRANSLATOR_CHECK] */
                ta: 'எளிதான பணம் மற்றும் நண்பரின் பேச்சைக் காட்டி மோசடியாளர்கள் ஏமாற்றுகிறார்கள். பணத்தை எடுத்துக் கொடுத்தால் கணக்குதாரராக நீங்கள் விசாரிக்கப்படலாம்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
        ],
      },
    },
    redFlags: [
      {
        id: 'rf_p8_rent_offer',
        stepId: 's_p8_chat',
        regionKey: 'rf_p8_rent_offer',
        fallbackRegion: { top: 20, left: 6, width: 88, height: 22 },
        title: {
          en: 'Request to rent or route funds through a student bank account',
          hi: 'छात्र बैंक खाते से पैसे गुज़ारने का प्रस्ताव', /* [TRANSLATOR_CHECK] */
          ta: 'மாணவர் வங்கிக் கணக்கை வாடகைக்குக் கேட்பது', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Real employers and merchants never pay individuals to route company transfers through personal accounts.',
          hi: 'असली कंपनियाँ कभी व्यक्तिगत खातों से व्यावसायिक भुगतान नहीं गुज़ारतीं।', /* [TRANSLATOR_CHECK] */
          ta: 'உண்மையான நிறுவனங்கள் தனிப்பட்ட கணக்குகள் வழியாகப் பணத்தை அனுப்பாது.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p8_commission',
        stepId: 's_p8_chat',
        regionKey: 'rf_p8_commission',
        fallbackRegion: { top: 48, left: 6, width: 88, height: 22 },
        title: {
          en: 'Fixed commission just for forwarding transfers',
          hi: 'पैसे आगे भेजने पर पक्के कमीशन का वादा', /* [TRANSLATOR_CHECK] */
          ta: 'பணத்தை அனுப்ப நிலையான கமிஷன்', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Zero-work commission for moving money is a classic sign of mule-account laundering.',
          hi: 'बिना काम पैसे भेजने पर कमीशन मिलना म्यूल अकाउंट नेटवर्क का संकेत है।', /* [TRANSLATOR_CHECK] */
          ta: 'வேலையின்றி பணம் அனுப்பக் கமிஷன் தருவது மியூல் கணக்கு மோசடியின் அறிகுறி.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p8_unexpected_credit',
        stepId: 's_p8_credit',
        regionKey: 'rf_p8_unexpected_credit',
        fallbackRegion: { top: 24, left: 6, width: 88, height: 34 },
        title: {
          en: 'Unexpected stranger credit with rush to withdraw or forward',
          hi: 'अज्ञात राशि आने पर तुरंत निकालने या भेजने का दबाव', /* [TRANSLATOR_CHECK] */
          ta: 'தெரியாத பணம் வந்ததும் உடனே எடுக்க/அனுப்ப அழுத்தம்', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'The account holder is usually traced first if a complaint is filed, and the bank account can be frozen.',
          hi: 'शिकायत होने पर सबसे पहले खाताधारक की जाँच होती है और खाता फ़्रीज़ हो सकता है।', /* [TRANSLATOR_CHECK] */
          ta: 'புகார் பதிவானால் முதலில் கணக்குதாரரே விசாரிக்கப்படுவார்.', /* [TRANSLATOR_CHECK] */
        },
      },
    ],
    reveal: {
      giveaways: [
        {
          en: '“No work” commission offered just for letting someone route bank or UPI transfers.',
          hi: 'बैंक या UPI लेनदेन गुज़ारने भर के लिए आसान कमीशन का लालच।', /* [TRANSLATOR_CHECK] */
          ta: 'வங்கி அல்லது UPI பரிமாற்றங்களை அனுப்ப எளிதான கமிஷன்.', /* [TRANSLATOR_CHECK] */
        },
        {
          en: 'Pressure from a runner or friend to quickly withdraw cash or forward an unexpected credit.',
          hi: 'अनपेक्षित राशि आते ही नकद निकालने या आगे भेजने का दबाव।', /* [TRANSLATOR_CHECK] */
          ta: 'தெரியாத வரவு வந்ததும் உடனே பணம் எடுக்கவோ அனுப்பவோ அழுத்தம்.', /* [TRANSLATOR_CHECK] */
        },
      ],
      nextTime: {
        en: 'Never lend or rent your bank account, leave unexpected credits untouched, notify your bank, and report on 1930 or cybercrime.gov.in.',
        hi: 'कभी अपना बैंक खाता किराए पर न दें, अज्ञात राशि न छुएं, बैंक को बताएं और 1930 या cybercrime.gov.in पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'வங்கிக் கணக்கை வாடகைக்கு விடாதீர்கள், தெரியாத பணத்தைத் தொடாதீர்கள், வங்கிக்கும் 1930-க்கும் தெரிவியுங்கள்.', /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'Police Advisory Pattern',
        label: {
          en: 'Student & Youth Mule Bank Account Warnings (Indore & Pimpri-Chinchwad Police)',
          hi: 'छात्र और युवा म्यूल बैंक खाता चेतावनी (इंदौर व पिंपरी-चिंचवड़ पुलिस)', /* [TRANSLATOR_CHECK] */
          ta: 'மாணவர் மியூல் வங்கிக் கணக்கு எச்சரிக்கை', /* [TRANSLATOR_CHECK] */
        },
      },
    },
  },
  {
    id: 'fake-echallan-apk',
    trackId: 'bills',
    translationStatus: { hi: 'draft', ta: 'draft' },
    teaser: {
      en: 'WhatsApp message attaches a traffic fine file',
      hi: 'WhatsApp पर ट्रैफिक चालान की फ़ाइल आई है',
      ta: 'WhatsApp-ல் போக்குவரத்து அபராதக் கோப்பு வந்துள்ளது',
    },
    learningObjective: {
      en: 'Avoid clicking challan links or installing APKs from messages, and verify by typing echallan.parivahan.gov.in yourself.',
      hi: 'मैसेज से आए चालान लिंक या APK पर टैप न करें और खुद echallan.parivahan.gov.in टाइप करके जाँचें।', /* [TRANSLATOR_CHECK] */
      ta: 'செய்திகளில் வரும் சலான் லிங்க் அல்லது APK-ஐத் தவிர்த்து நீங்களே echallan.parivahan.gov.in தட்டச்சு செய்து சரிபார்க்கவும்.', /* [TRANSLATOR_CHECK] */
    },
    courseModule: '8.4',
    channel: 'whatsapp',
    pressure: 'urgency',
    intensity: 'normal',
    safeSteps: [
      {
        en: 'Do not click challan links or install APK files sent in messages.',
        hi: 'मैसेज में आए चालान लिंक पर क्लिक न करें और न ही APK फ़ाइल इंस्टॉल करें।', /* [TRANSLATOR_CHECK] */
        ta: 'செய்திகளில் வரும் சலான் லிங்கையோ APK கோப்பையோ கிளிக் செய்து நிறுவாதீர்கள்.', /* [TRANSLATOR_CHECK] */
      },
      {
        en: 'Type echallan.parivahan.gov.in yourself in your browser to verify any fine.',
        hi: 'किसी भी जुर्माने की जाँच के लिए ब्राउज़र में खुद echallan.parivahan.gov.in टाइप करें।', /* [TRANSLATOR_CHECK] */
        ta: 'அபராதத்தைச் சரிபார்க்க உங்கள் உலாவியில் நீங்களே echallan.parivahan.gov.in என்று தட்டச்சு செய்யுங்கள்.', /* [TRANSLATOR_CHECK] */
      },
      {
        en: 'If installed, uninstall immediately, switch off data, alert your bank, and call 1930.',
        hi: 'यदि इंस्टॉल हो जाए तो तुरंत अनइंस्टॉल करें, डेटा बंद करें, बैंक को बताएं और 1930 पर कॉल करें।', /* [TRANSLATOR_CHECK] */
        ta: 'நிறுவியிருந்தால் உடனே நீக்கிவிட்டு, வங்கிக்கும் 1930-க்கும் தகவல் தெரிவியுங்கள்.', /* [TRANSLATOR_CHECK] */
      },
    ],
    reportTo: [
      {
        en: '1930 and cybercrime.gov.in',
        hi: '1930 और cybercrime.gov.in', /* [TRANSLATOR_CHECK] */
        ta: '1930 மற்றும் cybercrime.gov.in', /* [TRANSLATOR_CHECK] */
      },
      {
        en: 'echallan.parivahan.gov.in',
        hi: 'echallan.parivahan.gov.in', /* [TRANSLATOR_CHECK] */
        ta: 'echallan.parivahan.gov.in', /* [TRANSLATOR_CHECK] */
      },
    ],
    sources: [
      'https://www.business-standard.com/india-news/fake-traffic-challan-scam-pib-warning-whatsapp-sms-links-126071000400_1.html',
      'https://www.outlookmoney.com/news/fake-traffic-e-challan-messages-can-expose-otps-trigger-unauthorised-bank-transactions-pib-warns',
    ],
    verify: [],
    deviceVariants: {
      android: { contextLabel: 'Android WhatsApp', headerTitle: 'WhatsApp Message' },
      iphone: { contextLabel: 'iPhone WhatsApp', headerTitle: 'WhatsApp Message' },
      tablet: { contextLabel: 'Tablet Chat', headerTitle: 'WhatsApp Message' },
      laptop: { contextLabel: 'Desktop Web Chat', headerTitle: 'WhatsApp Web' },
    },
    base: {
      brand: 'eChallan_Fine_8821.apk',
      offer: {
        en: 'Pending vehicle traffic challan fine',
        hi: 'लंबित वाहन ट्रैफिक चालान जुर्माना', /* [TRANSLATOR_CHECK] */
        ta: 'நிலுவையில் உள்ள வாகனப் போக்குவரத்து அபராதம்', /* [TRANSLATOR_CHECK] */
      },
      url: 'parivahan-fine.example',
      amount: '₹1,500',
      sender: '+91-98104-55210',
      person: {
        en: 'Traffic Alert Desk',
        hi: 'ट्रैफिक अलर्ट डेस्क', /* [TRANSLATOR_CHECK] */
        ta: 'போக்குவரத்து எச்சரிக்கை பிரிவு', /* [TRANSLATOR_CHECK] */
      },
    },
    variant: {
      brand: 'Traffic_Penalty_Notice.apk',
      offer: {
        en: 'Unpaid red-light camera violation fine',
        hi: 'रेड-लाइट कैमरा उल्लंघन जुर्माना', /* [TRANSLATOR_CHECK] */
        ta: 'சிவப்பு விளக்கு மீறல் அபராதம்', /* [TRANSLATOR_CHECK] */
      },
      url: 'challan-pay.example',
      amount: '₹2,000',
      sender: '+91-91204-88712',
      person: {
        en: 'RTO Notice Desk',
        hi: 'RTO नोटिस डेस्क', /* [TRANSLATOR_CHECK] */
        ta: 'RTO அறிவிப்புப் பிரிவு', /* [TRANSLATOR_CHECK] */
      },
    },
    startStep: 's_p11_wa',
    steps: {
      s_p11_wa: {
        uiType: 'echallan_wa_apk',
        prompt: {
          en: 'An unknown number sends {{brand}} on WhatsApp claiming a {{amount}} fine is overdue. What do you do?',
          hi: 'एक अज्ञात नंबर WhatsApp पर {{amount}} जुर्माने की बात कहकर {{brand}} फ़ाइल भेजता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'தெரியாத எண் WhatsApp-ல் {{amount}} அபராதம் எனக் கூறி {{brand}} கோப்பை அனுப்புகிறது. என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p11_wa',
            flagId: 'rf_p11_wa_notice',
            label: {
              en: 'Unknown mobile number sending fine notice',
              hi: 'अज्ञात व्यक्तिगत नंबर से चालान नोटिस', /* [TRANSLATOR_CHECK] */
              ta: 'தெரியாத தனிப்பட்ட எண்ணிலிருந்து அபராத அறிவிப்பு', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Do not trust challan alerts from unknown mobile numbers. Type echallan.parivahan.gov.in yourself to verify.',
              hi: 'अज्ञात मोबाइल नंबर से आए चालान अलर्ट पर भरोसा न करें। जाँच के लिए खुद echallan.parivahan.gov.in टाइप करें।', /* [TRANSLATOR_CHECK] */
              ta: 'தெரியாத எண்ணிலிருந்து வரும் சலான் அறிவிப்பை நம்பாதீர்கள். echallan.parivahan.gov.in என்று நீங்களே தட்டச்சு செய்து சரிபாருங்கள்.', /* [TRANSLATOR_CHECK] */
            },
          },
          {
            id: 'insp_p11_apk',
            flagId: 'rf_p11_apk_chip',
            label: {
              en: 'Challan attached as an .apk app package',
              hi: 'चालान रसीद के नाम पर .apk ऐप फ़ाइल', /* [TRANSLATOR_CHECK] */
              ta: 'சலான் ரசீதாக .apk செயலி கோப்பு', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'An .apk file installs an Android app on your phone. Do not install APKs or click challan links from messages.',
              hi: '.apk फ़ाइल आपके फ़ोन में Android ऐप इंस्टॉल करती है। संदेश में आए लिंक या APK पर टैप न करें।', /* [TRANSLATOR_CHECK] */
              ta: '.apk கோப்பு உங்கள் போனில் செயலியை நிறுவும். செய்திகளில் வரும் லிங்கையோ APK-ஐயோ பயன்படுத்தாதீர்கள்.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'c_p11_check_official',
            label: {
              en: 'Do not tap the link or file; type echallan.parivahan.gov.in yourself to check',
              hi: 'लिंक या फ़ाइल पर टैप न करें; खुद echallan.parivahan.gov.in टाइप करके जाँचें', /* [TRANSLATOR_CHECK] */
              ta: 'லிங்கையோ கோப்பையோ தட்டாமல் நீங்களே echallan.parivahan.gov.in தட்டச்சு செய்து சரிபார்க்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p11_wa',
              summary: {
                en: 'PIB advises not clicking challan links or installing APKs from messages. Typing echallan.parivahan.gov.in yourself kept your phone safe.',
                hi: 'PIB सलाह देता है कि संदेश में आए चालान लिंक या APK न खोलें। खुद echallan.parivahan.gov.in टाइप करने से आपका फ़ोन सुरक्षित रहा।', /* [TRANSLATOR_CHECK] */
                ta: 'செய்திகளில் வரும் சலான் லிங்கையோ APK-ஐயோ தட்ட வேண்டாம் என PIB அறிவுறுத்துகிறது. நீங்களே echallan.parivahan.gov.in தட்டச்சு செய்தது பாதுகாப்பானது.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'c_p11_tap_file',
            label: {
              en: 'Tap the attachment to preview what the fine is for',
              hi: 'जुर्माना देखने के लिए संलग्न फ़ाइल पर टैप करें', /* [TRANSLATOR_CHECK] */
              ta: 'அபராத விவரம் பார்க்க கோப்பைத் தட்டிப் பார்க்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'trap',
            nextStep: 's_p11_install',
          },
          {
            id: 'c_p11_reply_ask',
            label: {
              en: 'Reply asking for a QR code to pay right away',
              hi: 'जल्दी भरने के लिए सीधे भुगतान QR कोड माँगें', /* [TRANSLATOR_CHECK] */
              ta: 'உடனே கட்ட QR குறியீடு அனுப்புமாறு பதிலளிக்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'risky',
            nextStep: 's_p11_install',
          },
        ],
      },
      s_p11_install: {
        uiType: 'echallan_apk_install',
        prompt: {
          en: 'Your phone warns before installing {{brand}} and shows SMS and accessibility permission requests. What do you do?',
          hi: '{{brand}} इंस्टॉल होने से पहले फोन SMS और Accessibility अनुमतियों की चेतावनी दिखाता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{brand}} நிறுவும் முன் SMS மற்றும் Accessibility அனுமதி எச்சரிக்கை வருகிறது. என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p11_perms',
            flagId: 'rf_p11_dangerous_perms',
            label: {
              en: 'SMS OTP & Accessibility Service permission request',
              hi: 'SMS OTP और Accessibility सेवा की अनुमति', /* [TRANSLATOR_CHECK] */
              ta: 'SMS OTP மற்றும் Accessibility அனுமதி கோரிக்கை', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'SMS + Accessibility access lets an app read bank OTPs silently and operate your screen remotely.',
              hi: 'SMS और Accessibility अनुमति से ऐप चुपचाप बैंक OTP पढ़ सकता है और स्क्रीन चला सकता है।', /* [TRANSLATOR_CHECK] */
              ta: 'SMS மற்றும் Accessibility அனுமதிகள் வங்கி OTP-களைப் படிக்கவும் திரையைக் கட்டுப்படுத்தவும் வழிவகுக்கும்.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'c_p11_cancel_portals',
            label: {
              en: 'Tap Cancel, delete the WhatsApp file, type echallan.parivahan.gov.in yourself, and report on 1930',
              hi: 'Cancel दबाएं, WhatsApp फ़ाइल हटाएं, खुद echallan.parivahan.gov.in टाइप करके जाँचें और 1930 पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */
              ta: 'Cancel அழுத்தி கோப்பை நீக்கவும்; நீங்களே echallan.parivahan.gov.in தட்டச்சு செய்து சரிபார்த்து 1930-ல் புகாரளிக்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p11_install',
              summary: {
                en: 'Cancelling the install stopped SMS and screen-control permissions in time. Type echallan.parivahan.gov.in yourself to check any real challan.',
                hi: 'इंस्टॉल रद्द करने से SMS और स्क्रीन नियंत्रण की अनुमति रुक गई। असली चालान जाँचने के लिए खुद echallan.parivahan.gov.in टाइप करें।', /* [TRANSLATOR_CHECK] */
                ta: 'நிறுவலை ரத்து செய்ததால் SMS மற்றும் திரை அணுகல் தடுக்கப்பட்டது. சரிபார்க்க நீங்களே echallan.parivahan.gov.in தட்டச்சு செய்யுங்கள்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'c_p11_install_sms_only',
            label: {
              en: 'Install it just to check the challan photo and delete it after',
              hi: 'सिर्फ चालान फोटो देखने के लिए इंस्टॉल कर लें और बाद में हटा दें', /* [TRANSLATOR_CHECK] */
              ta: 'சலான் படத்தைப் பார்க்க மட்டும் நிறுவிப் பின்னர் நீக்கலாம்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's_p11_install',
              summary: {
                en: 'The scammer counted on fine urgency to get an APK onto your phone. Once installed, SMS and accessibility permissions expose OTPs right away; uninstall, call your bank, and report on 1930.',
                hi: 'ठग जुर्माने के डर से फ़ोन में APK डलवाते हैं। इंस्टॉल होते ही SMS और Accessibility अनुमति से OTP जा सकते हैं; तुरंत हटाएं, बैंक को बताएं और 1930 पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
                ta: 'அபராத அவசரத்தைப் பயன்படுத்தி APK-ஐ நிறுவ வைக்கிறார்கள். SMS மற்றும் Accessibility அனுமதி OTP-ஐ வெளிப்படுத்திவிடும்; உடனே நீக்கி 1930-ல் புகாரளிக்கவும்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'c_p11_cancel_only',
            label: {
              en: 'Tap Cancel and forward the WhatsApp message to a friend to ask if it looks real',
              hi: 'Cancel दबाकर दोस्त को भेजें कि यह असली है या नहीं', /* [TRANSLATOR_CHECK] */
              ta: 'Cancel அழுத்தி உண்மையா என அறிய நண்பருக்கு அனுப்பவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's_p11_install',
              summary: {
                en: 'Cancelling kept you safe, though forwarding the APK risks another person tapping it. Type echallan.parivahan.gov.in yourself instead.',
                hi: 'इंस्टॉल रद्द करना सही था, पर APK फ़ाइल आगे भेजने से दूसरे को खतरा हो सकता है। हमेशा खुद echallan.parivahan.gov.in टाइप करके जाँचें।', /* [TRANSLATOR_CHECK] */
                ta: 'நிறுவலைத் தவிர்த்தது நல்லது, ஆனால் APK கோப்பைப் பகிருவது மற்றவர்களுக்கும் ஆபத்தானது. நீங்களே echallan.parivahan.gov.in தட்டச்சு செய்து சரிபார்க்கவும்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
        ],
      },
    },
    redFlags: [
      {
        id: 'rf_p11_wa_notice',
        stepId: 's_p11_wa',
        regionKey: 'rf_p11_wa_notice',
        fallbackRegion: { top: 20, left: 6, width: 88, height: 22 },
        title: {
          en: 'Traffic fine sent from an unknown WhatsApp number',
          hi: 'अज्ञात WhatsApp नंबर से आया ट्रैफिक चालान', /* [TRANSLATOR_CHECK] */
          ta: 'தெரியாத WhatsApp எண்ணிலிருந்து வந்த அபராதச் செய்தி', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Do not tap challan links from unknown WhatsApp numbers; type echallan.parivahan.gov.in yourself to verify.',
          hi: 'अज्ञात WhatsApp नंबर से आए चालान लिंक पर टैप न करें; खुद echallan.parivahan.gov.in टाइप करें।', /* [TRANSLATOR_CHECK] */
          ta: 'தெரியாத WhatsApp எண்ணிலிருந்து வரும் லிங்கைத் தட்டாதீர்கள்; echallan.parivahan.gov.in-ஐ நீங்களே தட்டச்சு செய்யுங்கள்.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p11_apk_chip',
        stepId: 's_p11_wa',
        regionKey: 'rf_p11_apk_chip',
        fallbackRegion: { top: 48, left: 6, width: 88, height: 22 },
        title: {
          en: 'Attachment ends in .apk instead of a portal receipt',
          hi: 'रसीद के बजाय .apk ऐप फ़ाइल', /* [TRANSLATOR_CHECK] */
          ta: 'ரசீதுக்குப் பதிலாக .apk செயலி கோப்பு', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'An .apk file is an Android installer, not a document or fine receipt.',
          hi: '.apk फ़ाइल दस्तावेज़ नहीं बल्कि Android ऐप इंस्टॉलर होती है।', /* [TRANSLATOR_CHECK] */
          ta: '.apk கோப்பு என்பது ஆவணம் அல்ல, Android செயலி நிறுவி.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p11_dangerous_perms',
        stepId: 's_p11_install',
        regionKey: 'rf_p11_dangerous_perms',
        fallbackRegion: { top: 34, left: 6, width: 88, height: 34 },
        title: {
          en: 'Requests SMS OTP and Accessibility permissions',
          hi: 'SMS OTP और Accessibility अनुमतियों की माँग', /* [TRANSLATOR_CHECK] */
          ta: 'SMS OTP மற்றும் Accessibility அனுமதி கோரிக்கை', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'A genuine transport notice never needs access to read your SMS OTPs or control your screen.',
          hi: 'किसी भी असली चालान सेवा को आपके SMS OTP या स्क्रीन नियंत्रण की आवश्यकता नहीं होती।', /* [TRANSLATOR_CHECK] */
          ta: 'எந்தவொரு அரசு அபராதச் சேவைக்கும் உங்கள் SMS OTP அல்லது திரை அணுகல் தேவையில்லை.', /* [TRANSLATOR_CHECK] */
        },
      },
    ],
    reveal: {
      giveaways: [
        {
          en: 'Unknown WhatsApp sender attaching an .apk file as a traffic challan notice.',
          hi: 'अज्ञात WhatsApp नंबर से ई-चालान के नाम पर .apk फ़ाइल भेजना।', /* [TRANSLATOR_CHECK] */
          ta: 'தெரியாத WhatsApp எண்ணிலிருந்து ஈ-சலான் என .apk கோப்பு அனுப்புவது.', /* [TRANSLATOR_CHECK] */
        },
        {
          en: 'Install prompt requesting SMS and Accessibility permissions.',
          hi: 'इंस्टॉल के समय SMS और Accessibility अनुमतियाँ माँगना।', /* [TRANSLATOR_CHECK] */
          ta: 'நிறுவும்போது SMS மற்றும் Accessibility அனுமதிகளைக் கோருவது.', /* [TRANSLATOR_CHECK] */
        },
      ],
      nextTime: {
        en: 'Do not tap challan links or install APKs from messages; type echallan.parivahan.gov.in yourself to verify and report on 1930.',
        hi: 'मैसेज में आए चालान लिंक या APK पर टैप न करें; खुद echallan.parivahan.gov.in टाइप करके जाँचें और 1930 पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'செய்திகளில் வரும் சலான் லிங்க் அல்லது APK-ஐத் தட்டாதீர்கள்; echallan.parivahan.gov.in-ஐ நீங்களே தட்டச்சு செய்து சரிபார்த்து 1930-ல் புகாரளிக்கவும்.', /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'PIB / Cyber Advisory',
        label: {
          en: 'Fake Traffic E-Challan WhatsApp APK Warning (PIB Fact Check)',
          hi: 'नकली ट्रैफिक ई-चालान WhatsApp APK चेतावनी (PIB)', /* [TRANSLATOR_CHECK] */
          ta: 'போலி போக்குவரத்து ஈ-சலான் WhatsApp APK எச்சரிக்கை', /* [TRANSLATOR_CHECK] */
        },
        verificationNote: {
          en: 'Portal address echallan.parivahan.gov.in verified on 9 Dec 2026 against PIB Fact Check July 2026 advisory.',
          hi: 'पोर्टल पता echallan.parivahan.gov.in 9 दिसंबर 2026 को PIB फैक्ट चेक जुलाई 2026 सलाह से सत्यापित।', /* [TRANSLATOR_CHECK] */
          ta: 'echallan.parivahan.gov.in தளம் 9 டிசம்பர் 2026 அன்று PIB Fact Check ஜூலை 2026 ஆலோசனையுடன் சரிபார்க்கப்பட்டது.', /* [TRANSLATOR_CHECK] */
        },
      },
    },
  },
  {
    id: 'fake-customer-care-remote-access',
    trackId: 'bills',
    liveSpecId: 'live_fake_customer_care',
    translationStatus: { hi: 'draft', ta: 'draft' },
    teaser: {
      en: 'SMS warns power will be cut tonight unless you call support',
      hi: 'SMS चेतावनी कि आज रात बिजली कट जाएगी, हेल्पलाइन पर कॉल करें',
      ta: 'இன்று இரவு மின்சாரம் துண்டிக்கப்படும் என SMS எச்சரிக்கை',
    },
    learningObjective: {
      en: 'Refuse installing remote-access apps on a caller’s instruction and verify utility bills only via official numbers.',
      hi: 'कॉलर के कहने पर रिमोट-एक्सेस ऐप इंस्टॉल न करें और केवल बिल पर लिखे आधिकारिक नंबर से जाँचें।', /* [TRANSLATOR_CHECK] */
      ta: 'அழைப்பாளர் சொல்வதால் ரிமோட்-அணுகல் செயலியை நிறுவாமல் அதிகாரப்பூர்வ எண்ணில் மட்டுமே சரிபார்க்கப் பழகுதல்.', /* [TRANSLATOR_CHECK] */
    },
    courseModule: '8.5',
    channel: 'sms',
    pressure: 'urgency',
    intensity: 'normal',
    safeSteps: [
      {
        en: 'Never install remote-access apps on a caller’s instruction.',
        hi: 'किसी कॉलर के कहने पर कभी रिमोट-एक्सेस ऐप इंस्टॉल न करें।', /* [TRANSLATOR_CHECK] */
        ta: 'அழைப்பாளர் அறிவுறுத்தலின் பேரில் ரிமோட்-அணுகல் செயலிகளை நிறுவாதீர்கள்.', /* [TRANSLATOR_CHECK] */
      },
      {
        en: 'Use only the customer-care number printed on your electricity bill or your board’s official app.',
        hi: 'केवल अपने बिजली बिल पर छपे नंबर या आधिकारिक बिजली ऐप का उपयोग करें।', /* [TRANSLATOR_CHECK] */
        ta: 'உங்கள் மின் கட்டண ரசீதில் உள்ள அதிகாரப்பூர்வ எண்ணையோ செயலியையோ மட்டுமே பயன்படுத்துங்கள்.', /* [TRANSLATOR_CHECK] */
      },
      {
        en: 'If installed, uninstall the app, turn off internet, call your bank, and report on 1930.',
        hi: 'यदि इंस्टॉल हो जाए तो ऐप हटाएं, इंटरनेट बंद करें, बैंक को कॉल करें और 1930 पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'நிறுவியிருந்தால் செயலியை நீக்கி, இணையத்தை அணைத்து, வங்கிக்கும் 1930-க்கும் தெரிவியுங்கள்.', /* [TRANSLATOR_CHECK] */
      },
    ],
    reportTo: [
      {
        en: '1930 and cybercrime.gov.in',
        hi: '1930 और cybercrime.gov.in', /* [TRANSLATOR_CHECK] */
        ta: '1930 மற்றும் cybercrime.gov.in', /* [TRANSLATOR_CHECK] */
      },
      {
        en: 'Your bank fraud desk',
        hi: 'आपके बैंक की धोखाधड़ी सहायता शाखा', /* [TRANSLATOR_CHECK] */
        ta: 'உங்கள் வங்கியின் மோசடிப் பிரிவு', /* [TRANSLATOR_CHECK] */
      },
    ],
    sources: [
      'https://moneylife.in/article/fraud-alert-from-echallan-gas-bill-updates-to-apk-traps-how-malware-scams-are-draining-bank-accounts/79996.html',
    ],
    verify: [
      'Confirm sample electricity disconnection SMS wording and remote-support app examples against DISCOM / CyberDost advisories.',
      'Confirm no real electricity company name or phone number appears anywhere.',
    ],
    deviceVariants: {
      android: { contextLabel: 'Android SMS', headerTitle: 'Messages' },
      iphone: { contextLabel: 'iPhone SMS', headerTitle: 'Messages' },
      tablet: { contextLabel: 'Tablet SMS', headerTitle: 'Messages' },
      laptop: { contextLabel: 'Desktop Messages', headerTitle: 'SMS Web' },
    },
    base: {
      brand: 'QuickHelp Desk',
      offer: {
        en: 'Urgent Electricity Disconnection Tonight 9:30 PM',
        hi: 'आज रात 9:30 बजे बिजली कनेक्शन कटने की चेतावनी', /* [TRANSLATOR_CHECK] */
        ta: 'இன்று இரவு 9:30 மணிக்கு மின்சார இணைப்பு துண்டிப்பு எச்சரிக்கை', /* [TRANSLATOR_CHECK] */
      },
      url: '842-915-307',
      amount: '₹2,450',
      sender: '+91-98201-44109',
      person: {
        en: 'Rajesh Sharma (Billing Desk)',
        hi: 'राजेश शर्मा (बिलिंग डेस्क)', /* [TRANSLATOR_CHECK] */
        ta: 'ராஜேஷ் சர்மா (பில்லிங் பிரிவு)', /* [TRANSLATOR_CHECK] */
      },
    },
    variant: {
      brand: 'AssistView App',
      offer: {
        en: 'Meter Update Pending: Power Cut Tonight 10:00 PM',
        hi: 'मीटर अपडेट शेष: आज रात 10:00 बजे बिजली कटेगी', /* [TRANSLATOR_CHECK] */
        ta: 'மீட்டர் புதுப்பிப்பு நிலுவை: இன்று இரவு 10:00 மணிக்கு மின்வெட்டு', /* [TRANSLATOR_CHECK] */
      },
      url: '619-402-881',
      amount: '₹3,120',
      sender: '+91-91305-77240',
      person: {
        en: 'Vikas Rao (Power Support)',
        hi: 'विकास राव (बिजली सहायता)', /* [TRANSLATOR_CHECK] */
        ta: 'விகாஸ் ராவ் (மின்சார உதவி)', /* [TRANSLATOR_CHECK] */
      },
    },
    startStep: 's_p10_sms',
    steps: {
      s_p10_sms: {
        uiType: 'care_cutoff_sms',
        prompt: {
          en: 'An SMS warns your power will be cut tonight unless you call {{sender}} immediately. What do you do?',
          hi: 'एक SMS चेतावनी देता है कि तुरंत {{sender}} पर कॉल न करने पर आज रात बिजली काट दी जाएगी। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'உடனே {{sender}} எண்ணுக்கு அழைக்காவிட்டால் இன்று இரவு மின்சாரம் துண்டிக்கப்படும் என SMS வருகிறது. என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p10_sms',
            flagId: 'rf_p10_cutoff_sms',
            label: {
              en: 'Random mobile number + tonight disconnection threat',
              hi: 'व्यक्तिगत मोबाइल नंबर और आज रात बिजली काटने की धमकी', /* [TRANSLATOR_CHECK] */
              ta: 'தனிப்பட்ட மொபைல் எண் + இன்று இரவு மின்வெட்டு மிரட்டல்', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Electricity boards do not ask you to call personal 10-digit mobile numbers at night to stop instant disconnection.',
              hi: 'बिजली विभाग रात में तुरंत कनेक्शन काटने से रोकने के लिए किसी निजी 10-अंकीय मोबाइल नंबर पर कॉल करने को नहीं कहता।', /* [TRANSLATOR_CHECK] */
              ta: 'மின்சார வாரியம் உடனடித் துண்டிப்பைத் தடுக்கத் தனிப்பட்ட 10-இலக்க எண்ணுக்கு அழைக்கச் சொல்லாது.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'c_p10_official_bill',
            label: {
              en: 'Ignore the SMS number and check your account on the official electricity app or bill helpline',
              hi: 'SMS नंबर को अनदेखा करें और अपने बिजली बिल पर लिखे नंबर या आधिकारिक ऐप से जाँचें', /* [TRANSLATOR_CHECK] */
              ta: 'SMS எண்ணைப் புறக்கணித்து மின் ரசீதில் உள்ள அதிகாரப்பூர்வ எண் அல்லது செயலியில் சரிபார்க்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p10_sms',
              summary: {
                en: 'Scammers count on tonight’s cutoff fear to make you dial a fake helpline. Checking your official bill or app stopped the call before it started.',
                hi: 'ठग आज रात बिजली कटने के डर से नकली हेल्पलाइन पर कॉल करवाते हैं। अपने बिल या आधिकारिक ऐप से जाँच करके आप सुरक्षित रहे।', /* [TRANSLATOR_CHECK] */
                ta: 'மின்வெட்டு அச்சத்தைப் பயன்படுத்திப் போலி எண்ணுக்கு அழைக்க வைக்கிறார்கள். அதிகாரப்பூர்வ செயலி அல்லது ரசீதில் சரிபார்த்தது சரியான செயல்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'c_p10_call_check',
            label: {
              en: 'Call {{sender}} quickly to verify if your meter payment bounced',
              hi: 'मीटर भुगतान की स्थिति जानने के लिए तुरंत {{sender}} पर कॉल करें', /* [TRANSLATOR_CHECK] */
              ta: 'கட்டண நிலையை விசாரிக்க உடனே {{sender}} எண்ணுக்கு அழைக்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'risky',
            nextStep: 's_p10_remote',
          },
          {
            id: 'c_p10_reply_consumer',
            label: {
              en: 'Reply with your consumer number so they fix the bill record',
              hi: 'रिकॉर्ड ठीक करवाने के लिए अपना उपभोक्ता नंबर SMS से भेज दें', /* [TRANSLATOR_CHECK] */
              ta: 'பதிவைச் சரிசெய்ய உங்கள் நுகர்வோர் எண்ணை SMS அனுப்பவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'trap',
            nextStep: 's_p10_remote',
          },
        ],
      },
      s_p10_remote: {
        uiType: 'care_remote_app',
        prompt: {
          en: 'The support executive asks you to install {{brand}} and read out the 9-digit session code {{url}} to “update your meter”. What do you do?',
          hi: 'सपोर्ट एजेंट “मीटर अपडेट” के नाम पर {{brand}} इंस्टॉल करने और 9-अंक का कोड {{url}} बताने को कहता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'மீட்டர் புதுப்பிப்பு எனக் கூறி {{brand}} செயலியை நிறுவி 9-இலக்க குறியீடு {{url}}-ஐச் சொல்லக் கேட்கிறார். என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p10_remote',
            flagId: 'rf_p10_remote_code',
            label: {
              en: 'Remote-access app + reading out 9-digit screen code',
              hi: 'रिमोट-एक्सेस ऐप इंस्टॉल और 9-अंक का कोड साझा करना', /* [TRANSLATOR_CHECK] */
              ta: 'ரிமோட்-அணுகல் செயலி + 9-இலக்க திரை குறியீடு பகிர்வு', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Sharing a remote-access code lets the caller view your screen, read bank OTPs, and operate banking apps.',
              hi: 'रिमोट-एक्सेस कोड बताने से कॉलर आपकी स्क्रीन देख सकता है और बैंक OTP या ऐप चला सकता है।', /* [TRANSLATOR_CHECK] */
              ta: 'ரிமோட் குறியீட்டைப் பகிர்ந்தால் அழைப்பாளர் உங்கள் திரையையும் வங்கி OTP-களையும் பார்க்க முடியும்.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'c_p10_hangup_uninstall',
            label: {
              en: 'Hang up immediately, do not install or share the code, and check your official electricity bill number',
              hi: 'तुरंत कॉल काटें, ऐप इंस्टॉल न करें, कोड न बताएं और आधिकारिक बिल नंबर से जाँचें', /* [TRANSLATOR_CHECK] */
              ta: 'உடனே அழைப்பைத் துண்டித்து செயலியை நிறுவாமல் அதிகாரப்பூர்வ மின்சார எண்ணில் சரிபார்க்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p10_remote',
              summary: {
                en: 'Never install remote-access apps on a caller’s instruction. Hanging up kept your screen and bank OTPs private.',
                hi: 'किसी कॉलर के कहने पर कभी रिमोट-एक्सेस ऐप इंस्टॉल न करें। कॉल काटने से आपकी स्क्रीन और बैंक OTP सुरक्षित रहे।', /* [TRANSLATOR_CHECK] */
                ta: 'அழைப்பாளர் சொல்வதால் ரிமோட் செயலியை நிறுவக் கூடாது. அழைப்பைத் துண்டித்தது உங்கள் வங்கிப் பாதுகாப்பைக் காத்தது.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'c_p10_read_code',
            label: {
              en: 'Read out {{url}} so they can clear the disconnection alert',
              hi: 'बिजली कटने से बचाने के लिए उन्हें {{url}} कोड बता दें', /* [TRANSLATOR_CHECK] */
              ta: 'மின்வெட்டைத் தடுக்க {{url}} குறியீட்டைப் படித்துக் காட்டவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's_p10_remote',
              summary: {
                en: 'The caller counted on cutoff panic to gain remote control of your phone. Uninstall any remote app right away, turn off mobile data, call your bank, and report on 1930.',
                hi: 'कॉलर ने बिजली कटने के डर का फायदा उठाकर फ़ोन का रिमोट कंट्रोल लिया। तुरंत ऐप हटाएं, इंटरनेट बंद करें, बैंक को कॉल करें और 1930 पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
                ta: 'மின்வெட்டு அச்சத்தைப் பயன்படுத்தி உங்கள் போனின் கட்டுப்பாட்டை எடுக்கிறார்கள். உடனே செயலியை நீக்கி, இணையத்தை அணைத்து, வங்கிக்கும் 1930-க்கும் தெரிவியுங்கள்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'c_p10_install_no_code',
            label: {
              en: 'Install {{brand}} first, then ask them for an employee ID before sharing the code',
              hi: 'पहले {{brand}} इंस्टॉल करें, फिर कोड देने से पहले उनका कर्मचारी ID पूछें', /* [TRANSLATOR_CHECK] */
              ta: 'முதலில் {{brand}} நிறுவிவிட்டு, பின்னர் ஊழியர் ID கேட்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's_p10_remote',
              summary: {
                en: 'Asking for an ID helped you hesitate, though remote-support apps should never be installed on a stranger’s call. Uninstall it and verify via your official bill.',
                hi: 'ID पूछने से आप रुके, लेकिन अनजान कॉल पर रिमोट ऐप इंस्टॉल ही नहीं करना चाहिए। इसे हटाएं और बिल नंबर से जाँचें।', /* [TRANSLATOR_CHECK] */
                ta: 'ID கேட்டதால் தாமதித்தாலும், அழைப்பாளர் சொல்லி ரிமோட் செயலியை நிறுவக் கூடாது. உடனே நீக்கி அதிகாரப்பூர்வ எண்ணில் சரிபார்க்கவும்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
        ],
      },
    },
    redFlags: [
      {
        id: 'rf_p10_cutoff_sms',
        stepId: 's_p10_sms',
        regionKey: 'rf_p10_cutoff_sms',
        fallbackRegion: { top: 20, left: 6, width: 88, height: 34 },
        title: {
          en: 'Tonight disconnection threat naming a personal mobile number',
          hi: 'आज रात बिजली काटने की धमकी और व्यक्तिगत मोबाइल नंबर', /* [TRANSLATOR_CHECK] */
          ta: 'இன்று இரவு மின்வெட்டு மிரட்டல் மற்றும் தனிப்பட்ட மொபைல் எண்', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Electricity providers use official portal alerts and printed helplines, not sudden calls to 10-digit mobile numbers.',
          hi: 'बिजली विभाग आधिकारिक ऐप और बिल पर छपे नंबर का उपयोग करता है, अनजान मोबाइल नंबर का नहीं।', /* [TRANSLATOR_CHECK] */
          ta: 'மின்சார வாரியம் அதிகாரப்பூர்வ செயலி மற்றும் ரசீது எண்ணையே பயன்படுத்தும்.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p10_remote_code',
        stepId: 's_p10_remote',
        regionKey: 'rf_p10_remote_code',
        fallbackRegion: { top: 34, left: 6, width: 88, height: 34 },
        title: {
          en: 'Instruction to install a remote-access app and read out its code',
          hi: 'रिमोट-एक्सेस ऐप इंस्टॉल कर कोड बताने का निर्देश', /* [TRANSLATOR_CHECK] */
          ta: 'ரிமோட்-அணுகல் செயலியை நிறுவி குறியீட்டைச் சொல்லும் அறிவுறுத்தல்', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Remote-access codes let callers watch your screen and hijack UPI or banking OTPs.',
          hi: 'रिमोट-एक्सेस कोड से कॉलर आपकी स्क्रीन और बैंक OTP देख सकता है।', /* [TRANSLATOR_CHECK] */
          ta: 'ரிமோட் குறியீடு மூலம் அழைப்பாளர் உங்கள் திரையையும் வங்கி OTP-களையும் பார்க்க முடியும்.', /* [TRANSLATOR_CHECK] */
        },
      },
    ],
    reveal: {
      giveaways: [
        {
          en: 'Urgent same-night power cutoff SMS pointing to a personal mobile number.',
          hi: 'उसी रात बिजली काटने का SMS और 10-अंकीय मोबाइल नंबर।', /* [TRANSLATOR_CHECK] */
          ta: 'இன்றிரவு மின்வெட்டு என்ற SMS மற்றும் தனிப்பட்ட மொபைல் எண்.', /* [TRANSLATOR_CHECK] */
        },
        {
          en: 'Support caller instructing you to install a remote-access app and read its 9-digit code.',
          hi: 'रिमोट-एक्सेस ऐप इंस्टॉल कराकर 9-अंक का कोड माँगना।', /* [TRANSLATOR_CHECK] */
          ta: 'ரிமோட் செயலியை நிறுவச் சொல்லி 9-இலக்க குறியீட்டைக் கேட்பது.', /* [TRANSLATOR_CHECK] */
        },
      ],
      nextTime: {
        en: 'Never install remote-access apps on a caller’s instruction; use your official bill number, and if installed, uninstall, turn off internet, call your bank, and report on 1930.',
        hi: 'कॉलर के कहने पर रिमोट ऐप कभी इंस्टॉल न करें; बिल के नंबर का उपयोग करें और गलती से इंस्टॉल हो जाए तो हटाकर इंटरनेट बंद करें, बैंक व 1930 को बताएं।', /* [TRANSLATOR_CHECK] */
        ta: 'அழைப்பாளர் சொல்வதால் ரிமோட் செயலியை நிறுவாதீர்கள்; நிறுவியிருந்தால் நீக்கி இணையத்தை அணைத்து வங்கிக்கும் 1930-க்கும் தெரிவியுங்கள்.', /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'Consumer & Cyber Advisory',
        label: {
          en: 'Electricity Cutoff & Remote-Access Support App Scams (Moneylife)',
          hi: 'बिजली बिल कटौती और रिमोट-एक्सेस ऐप ठगी चेतावनी', /* [TRANSLATOR_CHECK] */
          ta: 'மின் கட்டணத் துண்டிப்பு & ரிமோட் செயலி மோசடி எச்சரிக்கை', /* [TRANSLATOR_CHECK] */
        },
      },
    },
  },
  {
    id: 'whatsapp-ghost-pairing',
    trackId: 'chats',
    liveSpecId: 'live_whatsapp_ghost_pairing',
    translationStatus: { hi: 'draft', ta: 'draft' },
    teaser: {
      en: 'Known contact sends a photo link and asks to enter a code',
      hi: 'जान-पहचान वाले ने फ़ोटो लिंक भेजकर एक कोड डालने को कहा',
      ta: 'தெரிந்த நபர் புகைப்பட லிங்க் அனுப்பி ஒரு குறியீட்டை உள்ளிடச் சொல்கிறார்',
    },
    learningObjective: {
      en: 'Never enter a device-pairing code sent by someone else and check Linked Devices for unknown logins.',
      hi: 'किसी और का भेजा डिवाइस-पेयरिंग कोड कभी दर्ज न करें और Linked Devices में अज्ञात लॉगिन जाँचें।', /* [TRANSLATOR_CHECK] */
      ta: 'மற்றவர்கள் அனுப்பும் சாதன இணைப்பு குறியீட்டை உள்ளிடாமல் Linked Devices-ல் சரிபார்க்கப் பழகுதல்.', /* [TRANSLATOR_CHECK] */
    },
    courseModule: '6.4',
    channel: 'whatsapp',
    pressure: 'urgency',
    intensity: 'normal',
    safeSteps: [
      {
        en: 'Never enter a pairing code because a website says so.',
        hi: 'किसी वेबसाइट के कहने पर कभी पेयरिंग कोड दर्ज न करें।', /* [TRANSLATOR_CHECK] */
        ta: 'ஒரு இணையதளம் சொல்வதால் இணைப்பு குறியீட்டை ஒருபோதும் உள்ளிடாதீர்கள்.', /* [TRANSLATOR_CHECK] */
      },
      {
        en: 'Only link devices you start yourself in WhatsApp.',
        hi: 'WhatsApp में केवल वही डिवाइस लिंक करें जिसे आपने खुद शुरू किया हो।', /* [TRANSLATOR_CHECK] */
        ta: 'WhatsApp-ல் நீங்களே தொடங்கும் சாதனங்களை மட்டுமே இணையுங்கள்.', /* [TRANSLATOR_CHECK] */
      },
      {
        en: 'Open Linked Devices and log out any unknown sessions.',
        hi: 'Linked Devices खोलें और किसी भी अनजान सेशन को लॉग-आउट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'Linked Devices-ஐத் திறந்து தெரியாத அமர்வுகளை Log Out செய்யுங்கள்.', /* [TRANSLATOR_CHECK] */
      },
      {
        en: 'Warn your contact on a phone call that their account may be compromised.',
        hi: 'अपने संपर्क को फ़ोन कॉल पर बताएं कि उनका खाता हैक हो सकता है।', /* [TRANSLATOR_CHECK] */
        ta: 'உங்கள் நண்பருக்கு அழைத்து அவரது கணக்கு திருடப்பட்டிருக்கலாம் என எச்சரியுங்கள்.', /* [TRANSLATOR_CHECK] */
      },
    ],
    reportTo: [
      {
        en: '1930 and cybercrime.gov.in',
        hi: '1930 और cybercrime.gov.in', /* [TRANSLATOR_CHECK] */
        ta: '1930 மற்றும் cybercrime.gov.in', /* [TRANSLATOR_CHECK] */
      },
      {
        en: 'WhatsApp Linked Devices log-out',
        hi: 'WhatsApp Linked Devices लॉग-आउट', /* [TRANSLATOR_CHECK] */
        ta: 'WhatsApp Linked Devices வெளியேற்றம்', /* [TRANSLATOR_CHECK] */
      },
    ],
    sources: [
      'https://www.freepressjournal.in/mumbai/maharashtra-cyber-police-warn-citizens-on-fake-rto-apps-online-job-scams-and-whatsapp-ghost-pairing',
      'https://us.norton.com/blog/research/ghost-pairing',
      'https://www.malwarebytes.com/blog/news/2025/12/the-ghosts-of-whatsapp-how-ghostpairing-hijacks-accounts',
      'https://www.gendigital.com/blog/insights/research/ghostpairing-whatsapp-attack',
    ],
    verify: [
      'Confirm exact Maharashtra Cyber Police advisory wording for WhatsApp Ghost Pairing and photo-link lure examples.',
      'Confirm exact 8-character code format shown during WhatsApp phone-number Ghost Pairing.',
    ],
    deviceVariants: {
      android: { contextLabel: 'Android WhatsApp', headerTitle: 'WhatsApp' },
      iphone: { contextLabel: 'iPhone WhatsApp', headerTitle: 'WhatsApp' },
      tablet: { contextLabel: 'Tablet Chat', headerTitle: 'WhatsApp' },
      laptop: { contextLabel: 'Desktop Web Chat', headerTitle: 'WhatsApp Web' },
    },
    base: {
      brand: 'FaceBook Photo View',
      offer: {
        en: 'Is this you in this photo? Check here fast before it spreads!',
        hi: 'क्या इस फ़ोटो में तुम हो? जल्दी यहाँ क्लिक करके देखो!', /* [TRANSLATOR_CHECK] */
        ta: 'இந்தப் படத்தில் இருப்பது நீங்களா? உடனே இங்கே பாருங்கள்!', /* [TRANSLATOR_CHECK] */
      },
      url: 'faceb00k-photo.example/login',
      amount: 'K7M2-P9Q4',
      sender: 'Priya Menon',
      person: {
        en: 'Priya Menon',
        hi: 'प्रिया मेनन', /* [TRANSLATOR_CHECK] */
        ta: 'பிரியா மேனன்', /* [TRANSLATOR_CHECK] */
      },
    },
    variant: {
      brand: 'FB Album Check',
      offer: {
        en: 'Someone tagged your photo here, check if this is really you!',
        hi: 'किसी ने तुम्हारी फ़ोटो टैग की है, तुरंत यहाँ जाँचो!', /* [TRANSLATOR_CHECK] */
        ta: 'யாரோ உங்கள் படத்தைக் குறியிட்டுள்ளார்கள், உடனே இங்கே சரிபார்க்கவும்!', /* [TRANSLATOR_CHECK] */
      },
      url: 'fb-album-check.example/view',
      amount: 'R4X8-W3N2',
      sender: 'Ankit Joshi',
      person: {
        en: 'Ankit Joshi',
        hi: 'अंकित जोशी', /* [TRANSLATOR_CHECK] */
        ta: 'அங்கித் ஜோஷி', /* [TRANSLATOR_CHECK] */
      },
    },
    startStep: 's_p9_msg',
    steps: {
      s_p9_msg: {
        uiType: 'ghost_pair_dm',
        prompt: {
          en: 'A known contact ({{person}}) sends an urgent “is this you in this photo?” message with an unfamiliar link ({{url}}). What do you do?',
          hi: 'एक परिचित संपर्क ({{person}}) “क्या इस फ़ोटो में तुम हो?” लिखकर अनजान लिंक ({{url}}) भेजता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'தெரிந்த நபர் ({{person}}) “இந்தப் படத்தில் நீங்களா?” எனத் தெரியாத லிங்க் ({{url}}) அனுப்புகிறார். என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p9_lure',
            flagId: 'rf_p9_photo_lure',
            label: {
              en: 'Sudden “is this you?” photo shock from a friend',
              hi: 'दोस्त के नंबर से अचानक “क्या यह तुम हो?” चौंकाने वाला संदेश', /* [TRANSLATOR_CHECK] */
              ta: 'நண்பரிடமிருந்து திடீர் “இது நீங்களா?” அதிர்ச்சிச் செய்தி', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'When a friend’s account is hijacked, attackers send curiosity-bait photo links to all their contacts.',
              hi: 'जब किसी दोस्त का खाता हैक होता है, तो हमलावर उनके सभी संपर्कों को जिज्ञासा जगाने वाले फ़ोटो लिंक भेजते हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'நண்பரின் கணக்கு திருடப்பட்டால், அவரது தொடர்புகளுக்கு இத்தகைய புகைப்பட லிங்குகள் அனுப்பப்படும்.', /* [TRANSLATOR_CHECK] */
            },
          },
          {
            id: 'insp_p9_link',
            flagId: 'rf_p9_lure_link',
            label: {
              en: 'Unfamiliar link asking to confirm your number',
              hi: 'फ़ोटो के नाम पर नंबर कन्फ़र्म करने वाला अनजान लिंक', /* [TRANSLATOR_CHECK] */
              ta: 'எண்ணை உறுதிப்படுத்தக் கேட்கும் தெரியாத லிங்க்', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Entering your phone number on such pages triggers a remote WhatsApp device-link pairing request.',
              hi: 'ऐसे पेज पर फ़ोन नंबर डालने से दूसरे व्यक्ति के लिए WhatsApp डिवाइस-लिंक कोड बनता है।', /* [TRANSLATOR_CHECK] */
              ta: 'இத்தகைய பக்கத்தில் எண்ணை உள்ளிட்டால் உங்கள் WhatsApp-ஐ இணைக்கும் கோரிக்கை உருவாகும்.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'c_p9_call_friend',
            label: {
              en: 'Do not tap the link; call {{person}} on their saved number to check if their account was hacked',
              hi: 'लिंक न खोलें; {{person}} को सहेजे गए नंबर पर कॉल करके पूछें कि क्या उनका खाता सुरक्षित है', /* [TRANSLATOR_CHECK] */
              ta: 'லிங்கைத் தட்டாமல் {{person}}-ன் சேமித்த எண்ணுக்கு அழைத்து கணக்கு பாதுகாப்பாக உள்ளதா எனக் கேட்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p9_msg',
              summary: {
                en: 'Checking with your friend on a phone call stopped the ghost-pairing attempt before any link code was generated.',
                hi: 'दोस्त को कॉल करके जाँचने से पेयरिंग कोड बनने से पहले ही हमला रुक गया।', /* [TRANSLATOR_CHECK] */
                ta: 'நண்பருக்கு அழைத்து விசாரித்ததால் இணைப்பு குறியீடு உருவாகும் முன்பே மோசடி தடுக்கப்பட்டது.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'c_p9_open_link',
            label: {
              en: 'Tap the link and enter your phone number to see the photo',
              hi: 'फ़ोटो देखने के लिए लिंक खोलकर अपना फ़ोन नंबर डालें', /* [TRANSLATOR_CHECK] */
              ta: 'படத்தைப் பார்க்க லிங்கைத் திறந்து உங்கள் எண்ணை உள்ளிடவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'trap',
            nextStep: 's_p9_code',
          },
          {
            id: 'c_p9_reply_msg',
            label: {
              en: 'Reply on WhatsApp asking what photo it is before tapping',
              hi: 'लिंक खोलने से पहले चैट में पूछें कि कौन सी फ़ोटो है', /* [TRANSLATOR_CHECK] */
              ta: 'திறப்பதற்கு முன் அது என்ன படம் என அதே அரட்டையில் கேட்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'risky',
            nextStep: 's_p9_code',
          },
        ],
      },
      s_p9_code: {
        uiType: 'ghost_pair_prompt',
        prompt: {
          en: 'The lookalike page ({{url}}) asks for your mobile number, then shows code {{amount}}: “Enter this in WhatsApp to confirm the login and see the photo.” What do you do?',
          hi: 'नकली जैसा दिखने वाला पेज ({{url}}) मोबाइल नंबर लेकर कोड {{amount}} दिखाता है: “लॉगिन कन्फ़र्म करने और फ़ोटो देखने के लिए इसे WhatsApp में डालें।” आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'போலிப் பக்கம் ({{url}}) உங்கள் எண்ணைக் கேட்டு {{amount}} குறியீட்டைக் காட்டுகிறது: “படத்தைப் பார்க்க இதை WhatsApp-ல் உள்ளிடவும்.” என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p9_code',
            flagId: 'rf_p9_pair_code',
            label: {
              en: 'Website telling you to type a pairing code into WhatsApp',
              hi: 'वेबसाइट का आपसे WhatsApp में पेयरिंग कोड डालने को कहना', /* [TRANSLATOR_CHECK] */
              ta: 'இணையதளம் உங்கள் WhatsApp-ல் குறியீட்டை உள்ளிடச் சொல்வது', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Entering a pairing code shown on a website links their browser to your WhatsApp chats. Only link devices you start yourself.',
              hi: 'वेबसाइट पर दिखाया गया कोड WhatsApp में डालने से उनका ब्राउज़र आपके चैट से जुड़ जाता है। केवल वही डिवाइस जोड़ें जिसे आपने खुद शुरू किया हो।', /* [TRANSLATOR_CHECK] */
              ta: 'இணையதளம் காட்டும் குறியீட்டை WhatsApp-ல் உள்ளிட்டால் அவர்களின் உலாவி உங்கள் அரட்டைகளுடன் இணையும்.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'c_p9_cancel_devices',
            label: {
              en: 'Stop, close the page without typing the code into WhatsApp, check Linked Devices, and warn your contact',
              hi: 'रुकें, WhatsApp में कोड डाले बिना पेज बंद करें, Linked Devices जाँचें और संपर्क को सचेत करें', /* [TRANSLATOR_CHECK] */
              ta: 'நிறுத்தி, WhatsApp-ல் குறியீட்டை உள்ளிடாமல் பக்கத்தை மூடி Linked Devices-ஐச் சரிபார்த்து நண்பரை எச்சரிக்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p9_code',
              summary: {
                en: 'Never enter a pairing code because a website says so. Stopping in time and checking Linked Devices keeps your WhatsApp account yours.',
                hi: 'किसी वेबसाइट के कहने पर कभी पेयरिंग कोड न डालें। समय पर रुकने और Linked Devices जाँचने से आपका खाता सुरक्षित रहा।', /* [TRANSLATOR_CHECK] */
                ta: 'ஒரு இணையதளம் சொல்வதால் இணைப்பு குறியீட்டை உள்ளிடாதீர்கள். Linked Devices-ஐச் சரிபார்த்தது உங்கள் கணக்கைக் காத்தது.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'c_p9_enter_code',
            label: {
              en: 'Type {{amount}} into WhatsApp’s “Link a device” prompt to see the photo',
              hi: 'फ़ोटो देखने के लिए WhatsApp के “Link a device” में {{amount}} दर्ज कर दें', /* [TRANSLATOR_CHECK] */
              ta: 'படத்தைப் பார்க்க WhatsApp “Link a device”-ல் {{amount}} குறியீட்டை உள்ளிடவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's_p9_code',
              summary: {
                en: 'The lookalike Facebook page tricked your WhatsApp into pairing an attacker’s browser. Open Linked Devices now, log out unknown devices, and warn your contacts.',
                hi: 'नकली Facebook पेज ने आपके WhatsApp को हमलावर के ब्राउज़र से जोड़ दिया। तुरंत Linked Devices में जाकर अज्ञात डिवाइस लॉग-आउट करें और संपर्कों को चेतावनी दें।', /* [TRANSLATOR_CHECK] */
                ta: 'போலி Facebook பக்கம் உங்கள் WhatsApp-ஐ வேறொரு உலாவியுடன் இணைத்துவிட்டது. உடனே Linked Devices-ல் தெரியாத சாதனங்களை Log Out செய்து நண்பர்களை எச்சரியுங்கள்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'c_p9_ignore_only',
            label: {
              en: 'Close the website without checking Linked Devices or warning your contact',
              hi: 'Linked Devices जाँचे बिना या दोस्त को बताए बिना वेबसाइट बंद कर दें', /* [TRANSLATOR_CHECK] */
              ta: 'Linked Devices-ஐச் சரிபார்க்காமலும் நண்பரை எச்சரிக்காமலும் பக்கத்தை மூடவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's_p9_code',
              summary: {
                en: 'Not typing the code kept you safe, and checking Linked Devices plus warning your contact closes the loop.',
                hi: 'कोड न डालना सुरक्षित था, लेकिन Linked Devices जाँचकर दोस्त को बताना पूरी सुरक्षा देता है।', /* [TRANSLATOR_CHECK] */
                ta: 'குறியீட்டை உள்ளிடாதது நல்லது; Linked Devices-ஐச் சரிபார்த்து நண்பருக்கும் தகவல் சொல்வது முழுப் பாதுகாப்பைத் தரும்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
        ],
      },
    },
    redFlags: [
      {
        id: 'rf_p9_photo_lure',
        stepId: 's_p9_msg',
        regionKey: 'rf_p9_photo_lure',
        fallbackRegion: { top: 20, left: 6, width: 88, height: 22 },
        title: {
          en: 'Shock photo message from a known contact’s account',
          hi: 'परिचित संपर्क के खाते से चौंकाने वाला फ़ोटो संदेश', /* [TRANSLATOR_CHECK] */
          ta: 'தெரிந்த நபரிடமிருந்து அதிர்ச்சியூட்டும் புகைப்படச் செய்தி', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Compromised accounts blast “is this you?” links to hijack contacts next.',
          hi: 'हैक किए गए खाते दूसरों के संपर्कों को निशाना बनाने के लिए ऐसे लिंक भेजते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'திருடப்பட்ட கணக்குகள் மற்றவர்களின் கணக்குகளைக் கைப்பற்ற இத்தகைய லிங்குகளை அனுப்பும்.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p9_lure_link',
        stepId: 's_p9_code',
        regionKey: 'rf_p9_lure_link',
        fallbackRegion: { top: 6, left: 6, width: 88, height: 14 },
        title: {
          en: 'Facebook-looking login page that is not Facebook ({{url}})',
          hi: 'Facebook जैसा दिखने वाला नकली पेज ({{url}})', /* [TRANSLATOR_CHECK] */
          ta: 'Facebook போலத் தோற்றமளிக்கும் போலிப் பக்கம் ({{url}})', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Lookalike domains steal your WhatsApp session without needing your password.',
          hi: 'नकली डोमेन बिना पासवर्ड जाने आपका WhatsApp सेशन ले लेते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'போலி முகவரிகள் கடவுச்சொல் இல்லாமலேயே உங்கள் WhatsApp அமர்வைத் திருடும்.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p9_pair_code',
        stepId: 's_p9_code',
        regionKey: 'rf_p9_pair_code',
        fallbackRegion: { top: 34, left: 6, width: 88, height: 34 },
        title: {
          en: 'Being told to type a website code into WhatsApp',
          hi: 'वेबसाइट के कोड को WhatsApp में टाइप करने का निर्देश', /* [TRANSLATOR_CHECK] */
          ta: 'இணையதளக் குறியீட்டை WhatsApp-ல் உள்ளிடச் சொல்வது', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Only link devices you start yourself in WhatsApp; never type a code from a website.',
          hi: 'WhatsApp में केवल वही डिवाइस जोड़ें जिसे आपने खुद शुरू किया हो।', /* [TRANSLATOR_CHECK] */
          ta: 'நீங்கள் தொடங்கும் சாதனத்தை மட்டுமே WhatsApp-ல் இணையுங்கள்.', /* [TRANSLATOR_CHECK] */
        },
      },
    ],
    reveal: {
      giveaways: [
        {
          en: '“Is this you in this photo?” lure link coming from a friend’s WhatsApp account.',
          hi: 'दोस्त के WhatsApp से “क्या इस फ़ोटो में तुम हो?” लिंक आना।', /* [TRANSLATOR_CHECK] */
          ta: 'நண்பரின் WhatsApp-ல் “இந்தப் படத்தில் நீங்களா?” லிங்க் வருவது.', /* [TRANSLATOR_CHECK] */
        },
        {
          en: 'Request to enter or approve a Link a Device pairing code you did not initiate.',
          hi: 'ऐसा डिवाइस-लिंक कोड डालने को कहना जिसे आपने शुरू नहीं किया।', /* [TRANSLATOR_CHECK] */
          ta: 'நீங்கள் தொடங்காத சாதன இணைப்பு குறியீட்டை உள்ளிடச் சொல்வது.', /* [TRANSLATOR_CHECK] */
        },
      ],
      nextTime: {
        en: 'Never enter a pairing code someone else gives you, check Linked Devices to log out unknown browsers, and warn your friend by phone call.',
        hi: 'किसी और का दिया पेयरिंग कोड कभी न डालें, Linked Devices में अज्ञात ब्राउज़र लॉग-आउट करें और दोस्त को कॉल करके बताएं।', /* [TRANSLATOR_CHECK] */
        ta: 'மற்றவர்கள் தரும் இணைப்பு குறியீட்டை உள்ளிடாதீர்கள், Linked Devices-ல் தெரியாத உலாவிகளை Log Out செய்து நண்பரை எச்சரியுங்கள்.', /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'State Cyber Police Advisory',
        label: {
          en: 'WhatsApp Ghost Pairing & Photo-Link Hijack Warning (Maharashtra Cyber Police)',
          hi: 'WhatsApp घोस्ट पेयरिंग व फ़ोटो लिंक चेतावनी (महाराष्ट्र साइबर पुलिस)', /* [TRANSLATOR_CHECK] */
          ta: 'WhatsApp கோஸ்ட் பேரிங் எச்சரிக்கை (மகாராஷ்டிரா சைபர் போலீஸ்)', /* [TRANSLATOR_CHECK] */
        },
      },
    },
  },
  {
    id: 'overseas-job-offer',
    trackId: 'careers',
    translationStatus: { hi: 'draft', ta: 'draft' },
    teaser: {
      en: 'Ad offers high-pay data entry abroad with free ticket',
      hi: 'विदेश में डेटा एंट्री नौकरी और मुफ़्त टिकट का विज्ञापन',
      ta: 'வெளிநாட்டில் அதிக சம்பள டேட்டா என்ட்ரி வேலை & இலவச டிக்கெட்',
    },
    learningObjective: {
      en: 'Verify overseas recruiters on emigrate.gov.in and refuse tourist-visa offers, upfront fees, or personal UPI transfers.',
      hi: 'विदेश नौकरी प्रस्तावों की जाँच emigrate.gov.in पर करें और टूरिस्ट वीज़ा या निजी UPI शुल्क से बचें।', /* [TRANSLATOR_CHECK] */
      ta: 'வெளிநாட்டு வேலைகளை emigrate.gov.in-ல் சரிபார்த்து, சுற்றுலா விசா மற்றும் தனிப்பட்ட UPI கட்டணத்தைத் தவிர்க்கப் பழகுதல்.', /* [TRANSLATOR_CHECK] */
    },
    courseModule: '10.2',
    channel: 'whatsapp',
    pressure: 'greed',
    intensity: 'sensitive',
    safeSteps: [
      {
        en: 'Check the recruiter on emigrate.gov.in under “List of active RA”.',
        hi: 'रिक्रूटर की जाँच emigrate.gov.in पर “List of active RA” में करें।', /* [TRANSLATOR_CHECK] */
        ta: 'emigrate.gov.in-ல் “List of active RA” கீழ் ஆட்சேர்ப்பு முகவரைச் சரிபார்க்கவும்.', /* [TRANSLATOR_CHECK] */
      },
      {
        en: 'Confirm a signed contract and genuine work visa (not a tourist visa).',
        hi: 'सुनिश्चित करें कि आपके पास हस्ताक्षरित अनुबंध और वैध वर्क वीज़ा हो, टूरिस्ट वीज़ा नहीं।', /* [TRANSLATOR_CHECK] */
        ta: 'கையொப்பமிடப்பட்ட ஒப்பந்தம் மற்றும் வேலை விசா உள்ளதா என உறுதிப்படுத்தவும், சுற்றுலா விசா அல்ல.', /* [TRANSLATOR_CHECK] */
      },
      {
        en: 'Never pay or send a passport scan to a personal UPI or WhatsApp number.',
        hi: 'कभी भी निजी UPI या WhatsApp नंबर पर पैसे या पासपोर्ट स्कैन न भेजें।', /* [TRANSLATOR_CHECK] */
        ta: 'தனிப்பட்ட UPI அல்லது WhatsApp எண்ணுக்குப் பணமோ பாஸ்போர்ட் நகலோ அனுப்பாதீர்கள்.', /* [TRANSLATOR_CHECK] */
      },
      {
        en: 'Verify the employer through the Indian mission in that country or the nearest Protector of Emigrants office, and tell family before travelling.',
        hi: 'उस देश में भारतीय मिशन या नज़दीकी Protector of Emigrants कार्यालय से नियोक्ता की पुष्टि करें और यात्रा से पहले परिवार को बताएं।', /* [TRANSLATOR_CHECK] */
        ta: 'அந்நாட்டில் உள்ள இந்தியத் தூதரகம் அல்லது Protector of Emigrants அலுவலகம் மூலம் நிறுவனத்தைச் சரிபார்த்து குடும்பத்தாரிடம் தெரிவியுங்கள்.', /* [TRANSLATOR_CHECK] */
      },
      {
        en: 'Report the post and profile on 1930 and cybercrime.gov.in.',
        hi: 'पोस्ट और प्रोफ़ाइल की रिपोर्ट 1930 और cybercrime.gov.in पर करें।', /* [TRANSLATOR_CHECK] */
        ta: 'பதிவு மற்றும் சுயவிவரத்தை 1930 மற்றும் cybercrime.gov.in-ல் புகாரளிக்கவும்.', /* [TRANSLATOR_CHECK] */
      },
    ],
    reportTo: [
      {
        en: '1930 and cybercrime.gov.in',
        hi: '1930 और cybercrime.gov.in', /* [TRANSLATOR_CHECK] */
        ta: '1930 மற்றும் cybercrime.gov.in', /* [TRANSLATOR_CHECK] */
      },
      {
        en: 'emigrate.gov.in / nearest Protector of Emigrants office',
        hi: 'emigrate.gov.in / नज़दीकी Protector of Emigrants कार्यालय', /* [TRANSLATOR_CHECK] */
        ta: 'emigrate.gov.in / Protector of Emigrants அலுவலகம்', /* [TRANSLATOR_CHECK] */
      },
    ],
    sources: [
      'https://www.mea.gov.in/overseas-employment',
      'https://news.careers360.com/dont-fall-prey-fake-employment-offers-ministry-of-external-affairs-job-seekers-abroad/amp',
      'https://www.deccanchronicle.com/amp/world/i4c-warns-of-social-media-job-scams-luring-indians-into-myanmar-cyber-slavery-2008239',
      'https://thenewsmill.com/2026/11/social-media-job-scams-trap-indians-in-myanmar-cybercrime-warns-i4c/',
    ],
    verify: [
      'Confirm the 2023 MEA recruiting agent service charge cap (Rs 30,000 + GST) before referencing any fee cap figure.',
    ],
    deviceVariants: {
      android: { contextLabel: 'Android WhatsApp', headerTitle: 'WhatsApp' },
      iphone: { contextLabel: 'iPhone WhatsApp', headerTitle: 'WhatsApp' },
      tablet: { contextLabel: 'Tablet Chat', headerTitle: 'WhatsApp' },
      laptop: { contextLabel: 'Desktop Web Chat', headerTitle: 'WhatsApp Web' },
    },
    base: {
      brand: 'GlobalData Solutions',
      offer: {
        en: 'Data Entry Abroad (Thailand / Cambodia): ₹95,000/month + free flight ticket',
        hi: 'विदेश डेटा एंट्री (थाईलैंड / कंबोडिया): ₹95,000/माह + मुफ़्त फ़्लाइट टिकट', /* [TRANSLATOR_CHECK] */
        ta: 'வெளிநாட்டு டேட்டா என்ட்ரி (தாய்லாந்து / கம்போடியா): ₹95,000/மாதம் + இலவச டிக்கெட்', /* [TRANSLATOR_CHECK] */
      },
      url: 'overseas-jobs-desk.example',
      amount: '₹25,000',
      sender: 'recruiter99@okaxis',
      person: {
        en: 'Sameer Khanna (HR Desk)',
        hi: 'समीर खन्ना (HR डेस्क)', /* [TRANSLATOR_CHECK] */
        ta: 'சமீர் கன்னா (HR பிரிவு)', /* [TRANSLATOR_CHECK] */
      },
    },
    variant: {
      brand: 'PacificDesk Outsourcing',
      offer: {
        en: 'International Chat Support (Thailand border): ₹1,10,000/month + free stay',
        hi: 'इंटरनेशनल चैट सपोर्ट (थाईलैंड बॉर्डर): ₹1,10,000/माह + मुफ़्त रहना', /* [TRANSLATOR_CHECK] */
        ta: 'சர்வதேச சாட் சப்போர்ட் (தாய்லாந்து எல்லை): ₹1,10,000/மாதம் + இலவச தங்குமிடம்', /* [TRANSLATOR_CHECK] */
      },
      url: 'global-careers-hub.example',
      amount: '₹30,000',
      sender: 'visaagent7@ybl',
      person: {
        en: 'Tarun Mehta (Overseas Desk)',
        hi: 'तरुण मेहता (विदेश डेस्क)', /* [TRANSLATOR_CHECK] */
        ta: 'தருண் மேத்தா (வெளிநாட்டுப் பிரிவு)', /* [TRANSLATOR_CHECK] */
      },
    },
    startStep: 's_p7_post',
    steps: {
      s_p7_post: {
        uiType: 'overseas_job_post',
        prompt: {
          en: 'A social-media post from {{brand}} promises a high-salary data entry job abroad with a free flight. The recruiter hurries you and keeps everything on WhatsApp. What do you do?',
          hi: '{{brand}} का विज्ञापन विदेश में ऊँचे वेतन वाली डेटा एंट्री नौकरी और मुफ़्त टिकट का वादा करता है। रिक्रूटर सिर्फ़ WhatsApp पर बात करके जल्दबाज़ी कर रहा है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: '{{brand}} விளம்பரம் வெளிநாட்டில் அதிக சம்பள வேலை மற்றும் இலவச டிக்கெட் தருவதாகச் சொல்கிறது. ஆட்சேர்ப்பாளர் WhatsApp-ல் மட்டும் அவசரப்படுத்துகிறார். என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p7_lure',
            flagId: 'rf_p7_job_lure',
            label: {
              en: 'High pay abroad + free ticket with no formal interview',
              hi: 'बिना औपचारिक इंटरव्यू विदेश में ऊँचा वेतन और मुफ़्त टिकट', /* [TRANSLATOR_CHECK] */
              ta: 'நேர்முகத் தேர்வின்றி வெளிநாட்டில் அதிக சம்பளம் + இலவச டிக்கெட்', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Unrealistic abroad offers skipping formal contracts and verification are a major red flag.',
              hi: 'बिना औपचारिक अनुबंध और सत्यापन के ऐसे प्रस्ताव बड़े खतरे का संकेत हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'அதிகாரப்பூர்வ ஒப்பந்தமின்றி வரும் இத்தகைய சலுகைகள் ஆபத்தான அறிகுறி.', /* [TRANSLATOR_CHECK] */
            },
          },
          {
            id: 'insp_p7_wa',
            flagId: 'rf_p7_whatsapp_only',
            label: {
              en: 'Rushing everything on WhatsApp only',
              hi: 'पूरी प्रक्रिया सिर्फ़ WhatsApp पर जल्दबाज़ी में करना', /* [TRANSLATOR_CHECK] */
              ta: 'முழு செயல்முறையையும் WhatsApp-ல் மட்டுமே அவசரப்படுத்துவது', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Registered recruiting agents follow documented emigrate.gov.in procedures rather than rushing via WhatsApp.',
              hi: 'पंजीकृत भर्ती एजेंट WhatsApp पर जल्दबाज़ी नहीं करते बल्कि emigrate.gov.in प्रक्रिया का पालन करते हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'பதிவுபெற்ற முகவர்கள் WhatsApp-ல் அவசரப்படுத்தாமல் emigrate.gov.in விதிகளைப் பின்பற்றுவார்கள்.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'c_p7_check_emigrate',
            label: {
              en: 'Stop the chat, check the recruiter on emigrate.gov.in under “List of active RA”, and tell family',
              hi: 'चैट रोकें, emigrate.gov.in पर “List of active RA” में रिक्रूटर की जाँच करें और परिवार को बताएं', /* [TRANSLATOR_CHECK] */
              ta: 'அரட்டையை நிறுத்தி, emigrate.gov.in-ல் “List of active RA” சரிபார்த்து குடும்பத்தாரிடம் தெரிவிக்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p7_post',
              summary: {
                en: 'Checking emigrate.gov.in under “List of active RA” and talking to family before taking any step protects you. People have been trafficked after offers like this to Thailand, Myanmar, and Cambodia.',
                hi: 'emigrate.gov.in पर जाँच करना और परिवार को बताना आपको सुरक्षित रखता है। थाईलैंड, म्यांमार और कंबोडिया से जुड़े ऐसे प्रस्तावों में लोगों को तस्करी का शिकार बनाया गया है।', /* [TRANSLATOR_CHECK] */
                ta: 'emigrate.gov.in-ல் சரிபார்த்து குடும்பத்தாரிடம் தெரிவிப்பது உங்களைக் காக்கும். தாய்லாந்து, மியான்மர் மற்றும் கம்போடியா தொடர்பான இத்தகைய சலுகைகளால் பலர் கடத்தப்பட்டுள்ளனர்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'c_p7_ask_details',
            label: {
              en: 'Continue on WhatsApp to ask what visa and fee they want next',
              hi: 'आगे वीज़ा और शुल्क की जानकारी पूछने के लिए WhatsApp चैट जारी रखें', /* [TRANSLATOR_CHECK] */
              ta: 'அடுத்தகட்ட விசா மற்றும் கட்டணம் பற்றி WhatsApp-ல் தொடரவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'risky',
            nextStep: 's_p7_fee',
          },
          {
            id: 'c_p7_send_cv',
            label: {
              en: 'Send your personal ID and readiness to fly this week',
              hi: 'इसी हफ्ते जाने की सहमति और अपना पहचान पत्र भेज दें', /* [TRANSLATOR_CHECK] */
              ta: 'இந்த வாரமே பயணிக்கத் தயார் என உங்கள் அடையாள அட்டையை அனுப்பவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'trap',
            nextStep: 's_p7_fee',
          },
        ],
      },
      s_p7_fee: {
        uiType: 'overseas_job_upi',
        prompt: {
          en: 'The recruiter asks for a passport scan and {{amount}} to a personal UPI ({{sender}}), adding you will be “transferred to the main office” in another country after arrival on a tourist visa. What do you do?',
          hi: 'रिक्रूटर पासपोर्ट स्कैन और निजी UPI ({{sender}}) पर {{amount}} माँगता है, और कहता है कि टूरिस्ट वीज़ा पर पहुँचने के बाद दूसरे देश के मुख्य कार्यालय भेजा जाएगा। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
          ta: 'ஆட்சேர்ப்பாளர் பாஸ்போர்ட் நகல் மற்றும் தனிப்பட்ட UPI ({{sender}})-க்கு {{amount}} அனுப்பச் சொல்லி, சுற்றுலா விசாவில் வந்தபின் வேறு நாட்டிற்கு மாற்றப்படுவீர்கள் என்கிறார். என்ன செய்வீர்கள்?', /* [TRANSLATOR_CHECK] */
        },
        inspectables: [
          {
            id: 'insp_p7_upi',
            flagId: 'rf_p7_pay_upi',
            label: {
              en: 'Personal UPI payment + passport scan on WhatsApp',
              hi: 'निजी UPI पर शुल्क और WhatsApp पर पासपोर्ट स्कैन', /* [TRANSLATOR_CHECK] */
              ta: 'தனிப்பட்ட UPI கட்டணம் + WhatsApp-ல் பாஸ்போர்ட் நகல்', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'Never pay or send a passport scan to a personal UPI or WhatsApp number.',
              hi: 'कभी भी किसी निजी UPI या WhatsApp नंबर पर पैसे या पासपोर्ट स्कैन न भेजें।', /* [TRANSLATOR_CHECK] */
              ta: 'தனிப்பட்ட UPI அல்லது WhatsApp எண்ணுக்குப் பணமோ பாஸ்போர்ட் நகலோ அனுப்பக் கூடாது.', /* [TRANSLATOR_CHECK] */
            },
          },
          {
            id: 'insp_p7_onward',
            flagId: 'rf_p7_onward_transfer',
            label: {
              en: 'Tourist visa + “transferred to main office” in another country',
              hi: 'टूरिस्ट वीज़ा और पहुँचने के बाद दूसरे देश भेजने की बात', /* [TRANSLATOR_CHECK] */
              ta: 'சுற்றுலா விசா + வந்தபின் வேறு நாட்டிற்கு மாற்றம்', /* [TRANSLATOR_CHECK] */
            },
            detail: {
              en: 'A real overseas job comes with a signed contract and a genuine work visa, never a tourist visa with vague onward transfer.',
              hi: 'असली विदेश नौकरी में हस्ताक्षरित अनुबंध और वर्क वीज़ा होता है, टूरिस्ट वीज़ा नहीं।', /* [TRANSLATOR_CHECK] */
              ta: 'உண்மையான வெளிநாட்டு வேலைக்கு ஒப்பந்தமும் வேலை விசாவும் இருக்கும், சுற்றுலா விசா அல்ல.', /* [TRANSLATOR_CHECK] */
            },
          },
        ],
        choices: [
          {
            id: 'c_p7_stop_verify_report',
            label: {
              en: 'Do not pay or send your passport; verify on emigrate.gov.in / Indian mission or PoE office, tell family, and report on 1930',
              hi: 'पैसे व पासपोर्ट न भेजें; emigrate.gov.in / भारतीय मिशन या PoE कार्यालय से जाँचें, परिवार को बताएं और 1930 पर रिपोर्ट करें', /* [TRANSLATOR_CHECK] */
              ta: 'பணமோ பாஸ்போர்ட்டோ அனுப்பாதீர்கள்; emigrate.gov.in / இந்தியத் தூதரகத்தில் சரிபார்த்து, குடும்பத்திற்குத் தெரிவித்து 1930-ல் புகாரளிக்கவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'safe',
            nextStep: null,
            outcome: {
              score: 2,
              freezeStep: 's_p7_fee',
              summary: {
                en: 'Refusing personal UPI fees, tourist visas, and WhatsApp passport requests kept you safe. People have been trafficked after offers like this to Thailand, Myanmar, and Cambodia.',
                hi: 'निजी UPI शुल्क, टूरिस्ट वीज़ा और WhatsApp पर पासपोर्ट देने से मना करके आप सुरक्षित रहे। थाईलैंड, म्यांमार और कंबोडिया से जुड़े ऐसे प्रस्तावों में लोगों की तस्करी हुई है।', /* [TRANSLATOR_CHECK] */
                ta: 'தனிப்பட்ட UPI கட்டணம், சுற்றுலா விசா மற்றும் பாஸ்போர்ட் பகிர்வைத் தவிர்த்தது உங்களைக் காத்தது. தாய்லாந்து, மியான்மர், கம்போடியா தொடர்பான இத்தகைய சலுகைகளால் பலர் கடத்தப்பட்டுள்ளனர்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'c_p7_pay_and_send',
            label: {
              en: 'Pay {{amount}} to {{sender}} and send your passport scan so they book the ticket',
              hi: 'टिकट बुक करवाने के लिए {{sender}} को {{amount}} और पासपोर्ट स्कैन भेज दें', /* [TRANSLATOR_CHECK] */
              ta: 'டிக்கெட் பதிவு செய்ய {{sender}}-க்கு {{amount}} மற்றும் பாஸ்போர்ட் நகலை அனுப்பவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'trap',
            nextStep: null,
            outcome: {
              score: 0,
              freezeStep: 's_p7_fee',
              summary: {
                en: 'Stop here before any travel or transfer. People have been trafficked after offers like this to Thailand, Myanmar, and Cambodia; verify recruiters on emigrate.gov.in, tell family, and report on 1930 and cybercrime.gov.in.',
                hi: 'यहीं रुकें और कोई यात्रा न करें। थाईलैंड, म्यांमार और कंबोडिया से जुड़े ऐसे प्रस्तावों में लोगों की तस्करी हुई है; emigrate.gov.in पर जाँचें, परिवार को बताएं और 1930 / cybercrime.gov.in पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
                ta: 'பயணத்திற்கு முன் இங்கேயே நிறுத்துங்கள். தாய்லாந்து, மியான்மர், கம்போடியா தொடர்பான இத்தகைய சலுகைகளால் பலர் கடத்தப்பட்டுள்ளனர்; குடும்பத்திற்குத் தெரிவித்து 1930 மற்றும் cybercrime.gov.in-ல் புகாரளிக்கவும்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
          {
            id: 'c_p7_passport_only',
            label: {
              en: 'Send only your passport scan first and ask to pay the fee at the airport',
              hi: 'पहले सिर्फ़ पासपोर्ट स्कैन भेजें और शुल्क एयरपोर्ट पर देने की बात कहें', /* [TRANSLATOR_CHECK] */
              ta: 'முதலில் பாஸ்போர்ட் நகலை மட்டும் அனுப்பி கட்டணத்தை விமான நிலையத்தில் தருவதாகக் கூறவும்', /* [TRANSLATOR_CHECK] */
            },
            actionType: 'cautious',
            nextStep: null,
            outcome: {
              score: 1,
              freezeStep: 's_p7_fee',
              summary: {
                en: 'Holding back money helped, though sending a passport scan to a stranger on WhatsApp is still unsafe. Check active recruiters on emigrate.gov.in and insist on a signed contract and work visa.',
                hi: 'पैसे रोकना अच्छा रहा, लेकिन WhatsApp पर अज्ञात व्यक्ति को पासपोर्ट स्कैन भेजना भी सुरक्षित नहीं है। emigrate.gov.in पर जाँच करें और वर्क वीज़ा की माँग करें।', /* [TRANSLATOR_CHECK] */
                ta: 'பணம் அனுப்பாதது நல்லது, ஆனால் WhatsApp-ல் பாஸ்போர்ட் நகலை அனுப்புவதும் பாதுகாப்பற்றது. emigrate.gov.in-ல் சரிபார்த்து வேலை விசாவை உறுதிப்படுத்தவும்.', /* [TRANSLATOR_CHECK] */
              },
            },
          },
        ],
      },
    },
    redFlags: [
      {
        id: 'rf_p7_job_lure',
        stepId: 's_p7_post',
        regionKey: 'rf_p7_job_lure',
        fallbackRegion: { top: 20, left: 6, width: 88, height: 22 },
        title: {
          en: 'Unsolicited high-pay abroad job with free ticket and no interview',
          hi: 'बिना इंटरव्यू विदेश में ऊँचे वेतन और मुफ़्त टिकट का वादा', /* [TRANSLATOR_CHECK] */
          ta: 'நேர்முகத் தேர்வின்றி வெளிநாட்டில் அதிக சம்பளம் + இலவச டிக்கெட்', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Genuine overseas employers provide a signed contract and work visa through verified channels.',
          hi: 'असली विदेशी नियोक्ता सत्यापित माध्यमों से हस्ताक्षरित अनुबंध और वर्क वीज़ा देते हैं।', /* [TRANSLATOR_CHECK] */
          ta: 'உண்மையான நிறுவனங்கள் ஒப்பந்தம் மற்றும் வேலை விசாவுடன் அதிகாரப்பூர்வமாக நியமிக்கும்.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p7_whatsapp_only',
        stepId: 's_p7_post',
        regionKey: 'rf_p7_whatsapp_only',
        fallbackRegion: { top: 48, left: 6, width: 88, height: 22 },
        title: {
          en: 'Recruiter rushing everything exclusively on WhatsApp',
          hi: 'पूरी भर्ती सिर्फ़ WhatsApp पर जल्दबाज़ी में करना', /* [TRANSLATOR_CHECK] */
          ta: 'WhatsApp-ல் மட்டுமே அவசரமாக ஆட்சேர்ப்பு செய்வது', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Registered recruiting agents can be verified on emigrate.gov.in under “List of active RA”.',
          hi: 'पंजीकृत एजेंटों को emigrate.gov.in पर “List of active RA” में सत्यापित किया जा सकता है।', /* [TRANSLATOR_CHECK] */
          ta: 'பதிவுபெற்ற முகவர்களை emigrate.gov.in-ல் “List of active RA” கீழ் சரிபார்க்கலாம்.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p7_pay_upi',
        stepId: 's_p7_fee',
        regionKey: 'rf_p7_pay_upi',
        fallbackRegion: { top: 52, left: 6, width: 88, height: 18 },
        title: {
          en: 'Asking for a fee to a personal UPI and passport scan on WhatsApp',
          hi: 'निजी UPI पर पैसे और WhatsApp पर पासपोर्ट स्कैन की माँग', /* [TRANSLATOR_CHECK] */
          ta: 'தனிப்பட்ட UPI கட்டணம் & WhatsApp-ல் பாஸ்போர்ட் நகல் கோரிக்கை', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Never pay or send a passport scan to a personal UPI or WhatsApp number.',
          hi: 'निजी UPI या WhatsApp पर कभी शुल्क या पासपोर्ट स्कैन न भेजें।', /* [TRANSLATOR_CHECK] */
          ta: 'தனிப்பட்ட UPI அல்லது WhatsApp-க்குப் பணமோ பாஸ்போர்ட் நகலோ அனுப்பாதீர்கள்.', /* [TRANSLATOR_CHECK] */
        },
      },
      {
        id: 'rf_p7_onward_transfer',
        stepId: 's_p7_fee',
        regionKey: 'rf_p7_onward_transfer',
        fallbackRegion: { top: 34, left: 6, width: 88, height: 18 },
        title: {
          en: 'Tourist visa with promise to transfer to another country after arrival',
          hi: 'टूरिस्ट वीज़ा पर बुलाकर दूसरे देश भेजने की बात', /* [TRANSLATOR_CHECK] */
          ta: 'சுற்றுலா விசாவில் அழைத்து மற்றொரு நாட்டிற்கு மாற்றும் வாக்குறுதி', /* [TRANSLATOR_CHECK] */
        },
        explanation: {
          en: 'Real overseas employment requires a work visa, not a tourist visa or vague onward transfer.',
          hi: 'असली विदेशी नौकरी के लिए वर्क वीज़ा आवश्यक है, टूरिस्ट वीज़ा नहीं।', /* [TRANSLATOR_CHECK] */
          ta: 'வெளிநாட்டு வேலைக்கு வேலை விசா அவசியம், சுற்றுலா விசா அல்ல.', /* [TRANSLATOR_CHECK] */
        },
      },
    ],
    reveal: {
      giveaways: [
        {
          en: 'Social-media job post hurrying everything on WhatsApp with a personal UPI fee.',
          hi: 'सोशल मीडिया विज्ञापन जो WhatsApp पर जल्दबाज़ी करके निजी UPI पर पैसे माँगता है।', /* [TRANSLATOR_CHECK] */
          ta: 'WhatsApp-ல் அவசரப்படுத்தி தனிப்பட்ட UPI-க்குப் பணம் கேட்கும் வேலை விளம்பரம்.', /* [TRANSLATOR_CHECK] */
        },
        {
          en: 'Tourist visa offer promising onward transfer to a “main office” in another country.',
          hi: 'टूरिस्ट वीज़ा देकर दूसरे देश के मुख्य कार्यालय भेजने का वादा।', /* [TRANSLATOR_CHECK] */
          ta: 'சுற்றுலா விசாவில் அழைத்து மற்றொரு நாட்டு அலுவலகத்திற்கு மாற்றும் வாக்குறுதி.', /* [TRANSLATOR_CHECK] */
        },
      ],
      nextTime: {
        en: 'People have been trafficked after offers like this to Thailand, Myanmar, and Cambodia. Check recruiters on emigrate.gov.in under “List of active RA”, verify via the Indian mission or Protector of Emigrants office, insist on a signed contract and work visa, tell family, and report on 1930 and cybercrime.gov.in.',
        hi: 'थाईलैंड, म्यांमार और कंबोडिया से जुड़े ऐसे प्रस्तावों में लोगों को तस्करी का शिकार बनाया गया है। emigrate.gov.in पर “List of active RA” जाँचें, भारतीय मिशन या PoE कार्यालय से पुष्टि करें, परिवार को बताएं और 1930 व cybercrime.gov.in पर रिपोर्ट करें।', /* [TRANSLATOR_CHECK] */
        ta: 'தாய்லாந்து, மியான்மர் மற்றும் கம்போடியா தொடர்பான இத்தகைய சலுகைகளால் பலர் கடத்தப்பட்டுள்ளனர். emigrate.gov.in-ல் “List of active RA” சரிபார்த்து, இந்தியத் தூதரகம் அல்லது PoE அலுவலகத்தில் உறுதிப்படுத்தி, குடும்பத்திற்குத் தெரிவித்து 1930 மற்றும் cybercrime.gov.in-ல் புகாரளிக்கவும்.', /* [TRANSLATOR_CHECK] */
      },
      source: {
        type: 'MEA & I4C Advisory Pattern',
        label: {
          en: 'Fake Overseas Employment & Cyber-Scam Compound Advisories (MEA / I4C)',
          hi: 'नकली विदेशी नौकरी और तस्करी चेतावनी (विदेश मंत्रालय / I4C)', /* [TRANSLATOR_CHECK] */
          ta: 'போலி வெளிநாட்டு வேலை & ஆள்கடத்தல் எச்சரிக்கை (MEA / I4C)', /* [TRANSLATOR_CHECK] */
        },
      },
    },
  },
];

export const SCENARIOS: Scenario[] = [...LEGACY_SCENARIOS, ...PILOT_SCENARIOS, automatedCardAlert, ...scriptedVoiceScenes];
