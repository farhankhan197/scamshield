import type { Scenario } from '../../../../scam-shield-expo/src/data/scenarios.schema';

/**
 * Copy-ready Scenario skeleton adhering to Scam Shield schema, tone,
 * fictional branding, token interpolation, and trilingual rules.
 *
 * Replace placeholders, pick an unused `id`, verify `uiType` + `regionKey`
 * in references/schema-and-ui-catalog.md, then add to SCENARIOS and run
 * `npm.cmd test`, `npx.cmd tsc --noEmit`, and `npx.cmd expo lint`.
 */
export const SAMPLE_SCENARIO: Scenario = {
  id: 'scn_example_refund_sms',
  level: 1,
  learningObjective: {
    en: 'Recognize fake refund SMS links trying to collect UPI PIN or card details.',
    hi: 'UPI पिन या कार्ड विवरण माँगने वाले नकली रिफंड SMS लिंक को पहचानना।', /* [TRANSLATOR_CHECK] */
    ta: 'UPI PIN அல்லது அட்டை விவரங்களைக் கேட்கும் போலி பணம் திரும்பப் பெறும் SMS இணைப்புகளை அடையாளம் காணுதல்.' /* [TRANSLATOR_CHECK] */
  },
  courseModule: '1.2',
  channel: 'sms',
  deviceVariants: {
    android: { contextLabel: 'Android Messages', headerTitle: 'SMS Inbox' },
    iphone: { contextLabel: 'iPhone Messages', headerTitle: 'Messages' },
    tablet: { contextLabel: 'Tablet Messaging', headerTitle: 'Messages' },
    laptop: { contextLabel: 'SMS via Phone Link', headerTitle: 'Messages' }
  },
  base: {
    brand: 'IndiPost',
    offer: {
      en: 'Pending Customs/Tax Refund',
      hi: 'लंबित रिफंड राशि', /* [TRANSLATOR_CHECK] */
      ta: 'நிலுவையில் உள்ள பணம் திரும்பப் பெறல்' /* [TRANSLATOR_CHECK] */
    },
    url: 'bit.ly/indipost-refund-99',
    amount: '₹1,850',
    sender: 'VM-INDPST-X',
    person: {
      en: 'Parcel #IP-4491',
      hi: 'पार्सल #IP-4491', /* [TRANSLATOR_CHECK] */
      ta: 'பார்சல் #IP-4491' /* [TRANSLATOR_CHECK] */
    }
  },
  variant: {
    brand: 'BlueDrat',
    offer: {
      en: 'Duplicate Charge Reversal',
      hi: 'अतिरिक्त शुल्क वापसी', /* [TRANSLATOR_CHECK] */
      ta: 'கூடுதல் கட்டணத் திரும்பப் பெறல்' /* [TRANSLATOR_CHECK] */
    },
    url: 'tinyurl.com/bd-claim-now',
    amount: '₹2,400',
    sender: 'AX-BLUDRT-Q',
    person: {
      en: 'Order #BD-7730',
      hi: 'ऑर्डर #BD-7730', /* [TRANSLATOR_CHECK] */
      ta: 'ஆர்டர் #BD-7730' /* [TRANSLATOR_CHECK] */
    }
  },
  startStep: 's_msg',
  steps: {
    s_msg: {
      uiType: 'sms_thread',
      prompt: {
        en: 'You receive this SMS about {{offer}} of {{amount}} from {{sender}}. What do you do?',
        hi: 'आपको {{sender}} से {{amount}} के {{offer}} का यह SMS मिलता है। आप क्या करेंगे?', /* [TRANSLATOR_CHECK] */
        ta: '{{sender}}-இலிருந்து {{amount}} {{offer}} பற்றிய இந்த SMS வருகிறது. நீங்கள் என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
      },
      inspectables: [
        {
          id: 'insp_sender',
          flagId: 'rf_sender',
          label: { en: 'Sender Header', hi: 'भेजने वाला आईडी', /* [TRANSLATOR_CHECK] */ ta: 'அனுப்புநர் முகவரி' /* [TRANSLATOR_CHECK] */ },
          detail: {
            en: 'Unknown alphanumeric code {{sender}} rather than verified official alerts.',
            hi: 'आधिकारिक अलर्ट के बजाय अज्ञात कोड {{sender}} से आया संदेश।', /* [TRANSLATOR_CHECK] */
            ta: 'அதிகாரப்பூர்வ அறிவிப்பு போலல்லாமல் {{sender}} என்ற அறியப்படாத குறியீட்டிலிருந்து வந்துள்ளது.' /* [TRANSLATOR_CHECK] */
          }
        },
        {
          id: 'insp_link',
          flagId: 'rf_shortlink',
          label: { en: 'Shortened Link', hi: 'छोटा (शॉर्ट) लिंक', /* [TRANSLATOR_CHECK] */ ta: 'சுருக்கப்பட்ட இணைப்பு' /* [TRANSLATOR_CHECK] */ },
          detail: {
            en: 'Link "{{url}}" hides the true destination website.',
            hi: 'लिंक "{{url}}" असली वेबसाइट का पता छुपाता है।', /* [TRANSLATOR_CHECK] */
            ta: '"{{url}}" என்ற இணைப்பு உண்மையான இணையதள முகவரியை மறைக்கிறது.' /* [TRANSLATOR_CHECK] */
          }
        }
      ],
      choices: [
        {
          id: 'c_tap',
          label: {
            en: 'Tap {{url}} to see how to receive {{amount}}',
            hi: '{{amount}} पाने के लिए {{url}} पर टैप करें', /* [TRANSLATOR_CHECK] */
            ta: '{{amount}} பெற {{url}}-ஐத் தட்டவும்' /* [TRANSLATOR_CHECK] */
          },
          actionType: 'risky',
          nextStep: 's_form'
        },
        {
          id: 'c_verify',
          label: {
            en: 'Ignore the link and check only the official {{brand}} website or app',
            hi: 'लिंक अनदेखा करें और केवल आधिकारिक {{brand}} वेबसाइट या ऐप पर जाँच करें', /* [TRANSLATOR_CHECK] */
            ta: 'இணைப்பைப் புறக்கணித்து அதிகாரப்பூர்வ {{brand}} செயலி அல்லது தளத்தில் மட்டும் சரிபார்க்கவும்' /* [TRANSLATOR_CHECK] */
          },
          actionType: 'safe',
          nextStep: null,
          outcome: {
            score: 2,
            freezeStep: 's_msg',
            summary: {
              en: 'Great habit! Checking directly on the official site keeps you safe from lookalike refund links.',
              hi: 'बढ़िया आदत! सीधे आधिकारिक साइट पर जाँच करने से आप नकली रिफंड लिंक से सुरक्षित रहते हैं।', /* [TRANSLATOR_CHECK] */
              ta: 'சிறந்த பழக்கம்! அதிகாரப்பூர்வ தளத்தில் நேரடியாகச் சரிபார்ப்பது போலி இணைப்புகளிலிருந்து பாதுகாக்கும்.' /* [TRANSLATOR_CHECK] */
            }
          }
        },
        {
          id: 'c_delete',
          label: {
            en: 'Delete the SMS without tapping the link',
            hi: 'लिंक पर टैप किए बिना SMS हटा दें', /* [TRANSLATOR_CHECK] */
            ta: 'இணைப்பைத் தட்டாமல் SMS-ஐ நீக்கவும்' /* [TRANSLATOR_CHECK] */
          },
          actionType: 'cautious',
          nextStep: null,
          outcome: {
            score: 1,
            freezeStep: 's_msg',
            summary: {
              en: 'Safe choice — not tapping kept you out of trouble. Checking the official app or reporting the SMS adds extra protection.',
              hi: 'सुरक्षित कदम — लिंक न खोलने से आप बचे रहे। आधिकारिक ऐप से जाँच या रिपोर्ट करना और भी बेहतर है।', /* [TRANSLATOR_CHECK] */
              ta: 'பாதுகாப்பான முடிவு — இணைப்பைத் தட்டாததால் தப்பினீர்கள். அதிகாரப்பூர்வ செயலியில் சரிபார்ப்பது இன்னும் சிறந்தது.' /* [TRANSLATOR_CHECK] */
            }
          }
        }
      ]
    },
    s_form: {
      uiType: 'payment_form',
      prompt: {
        en: 'The page asks for a small verification fee or card/UPI details to release {{amount}}. What next?',
        hi: 'यह पेज {{amount}} जारी करने के लिए छोटा शुल्क या कार्ड/UPI विवरण माँग रहा है। अब क्या करेंगे?', /* [TRANSLATOR_CHECK] */
        ta: '{{amount}} வழங்க சிறிய கட்டணம் அல்லது அட்டை/UPI விவரங்களை இந்தப் பக்கம் கேட்கிறது. அடுத்து என்ன செய்வீர்கள்?' /* [TRANSLATOR_CHECK] */
      },
      choices: [
        {
          id: 'c_pay',
          label: {
            en: 'Enter details and approve the request to get {{amount}}',
            hi: '{{amount}} पाने के लिए विवरण भरें और अनुरोध स्वीकृत करें', /* [TRANSLATOR_CHECK] */
            ta: '{{amount}} பெற விவரங்களை உள்ளிட்டு ஒப்புதல் அளிக்கவும்' /* [TRANSLATOR_CHECK] */
          },
          actionType: 'trap',
          nextStep: null,
          outcome: {
            score: 0,
            freezeStep: 's_form',
            summary: {
              en: 'Watch out — genuine refunds never require paying a fee or entering your PIN/OTP. This pattern will return later for practice.',
              hi: 'सावधान — असली रिफंड के लिए कभी शुल्क या पिन/OTP नहीं माँगते। अभ्यास के लिए यह पैटर्न बाद में फिर आएगा।', /* [TRANSLATOR_CHECK] */
              ta: 'கவனம் — உண்மையான பணம் திரும்பப் பெறலுக்குக் கட்டணமோ PIN/OTP-யோ தேவையில்லை. பயிற்சிக்காக இந்த முறை மீண்டும் வரும்.' /* [TRANSLATOR_CHECK] */
            }
          }
        },
        {
          id: 'c_leave',
          label: {
            en: 'Close the page right away without entering anything',
            hi: 'कुछ भी भरे बिना तुरंत पेज बंद करें', /* [TRANSLATOR_CHECK] */
            ta: 'எதையும் உள்ளிடாமல் உடனே பக்கத்தை மூடவும்' /* [TRANSLATOR_CHECK] */
          },
          actionType: 'cautious',
          nextStep: null,
          outcome: {
            score: 1,
            freezeStep: 's_form',
            summary: {
              en: 'Good save! Stopping before typing financial details protected your money.',
              hi: 'अच्छा बचाव! वित्तीय विवरण भरने से पहले रुक जाने से आपका पैसा सुरक्षित रहा।', /* [TRANSLATOR_CHECK] */
              ta: 'நல்ல தப்பிப்பு! வங்கி விவரங்களை உள்ளிடும் முன் நிறுத்தியதால் பணம் பாதுகாக்கப்பட்டது.' /* [TRANSLATOR_CHECK] */
            }
          }
        },
        {
          id: 'c_report',
          label: {
            en: 'Close it, verify with {{brand}} directly, and report the SMS on 1930 / Chakshu',
            hi: 'बंद करें, {{brand}} से सीधे पुष्टि करें और 1930 / चक्षु पर SMS रिपोर्ट करें', /* [TRANSLATOR_CHECK] */
            ta: 'மூடிவிட்டு {{brand}}-இல் நேரடியாக உறுதிப்படுத்தி, 1930 / சக்ஷு-வில் புகாரளிக்கவும்' /* [TRANSLATOR_CHECK] */
          },
          actionType: 'safe',
          nextStep: null,
          outcome: {
            score: 2,
            freezeStep: 's_form',
            summary: {
              en: 'Strong recovery! You refused to enter payment info and chose official verification + reporting.',
              hi: 'बढ़िया सुधार! आपने भुगतान जानकारी नहीं दी और आधिकारिक जाँच व रिपोर्टिंग चुनी।', /* [TRANSLATOR_CHECK] */
              ta: 'சிறந்த மீட்சி! பண விவரங்களைத் தராமல் அதிகாரப்பூர்வ சரிபார்ப்பு மற்றும் புகாரளிப்பைத் தேர்ந்தெடுத்தீர்கள்.' /* [TRANSLATOR_CHECK] */
            }
          }
        }
      ]
    }
  },
  redFlags: [
    {
      id: 'rf_sender',
      stepId: 's_msg',
      regionKey: 'rf_2_sender',
      fallbackRegion: { top: 8, left: 6, width: 75, height: 14 },
      title: { en: 'Unverified SMS Sender', hi: 'असत्यापित SMS प्रेषक', /* [TRANSLATOR_CHECK] */ ta: 'சரிபார்க்கப்படாத SMS அனுப்புநர்' /* [TRANSLATOR_CHECK] */ },
      explanation: {
        en: 'Scammers use lookalike SMS headers to imitate courier and refund desks.',
        hi: 'ठग कूरियर या रिफंड विभाग की नकल करने के लिए मिलते-जुलते हेडर इस्तेमाल करते हैं।', /* [TRANSLATOR_CHECK] */
        ta: 'மோசடியாளர்கள் கூரியர் மற்றும் பணத் திரும்பப் பெறல் பிரிவுகளைப் போலப் போலி தலைப்புகளைப் பயன்படுத்துகிறார்கள்.' /* [TRANSLATOR_CHECK] */
      }
    },
    {
      id: 'rf_shortlink',
      stepId: 's_msg',
      regionKey: 'rf_2_shortlink',
      fallbackRegion: { top: 44, left: 10, width: 72, height: 12 },
      title: { en: 'Shortened Tracking/Refund Link', hi: 'छोटा (शॉर्ट) रिफंड लिंक', /* [TRANSLATOR_CHECK] */ ta: 'சுருக்கப்பட்ட இணைப்பு' /* [TRANSLATOR_CHECK] */ },
      explanation: {
        en: 'Short links hide the real domain so you cannot spot a fake website before tapping.',
        hi: 'शॉर्ट लिंक असली डोमेन छुपा देते हैं ताकि क्लिक करने से पहले नकली साइट न दिखे।', /* [TRANSLATOR_CHECK] */
        ta: 'சுருக்கப்பட்ட இணைப்புகள் தட்டுவதற்கு முன் போலி இணையதளத்தைக் கண்டறிய விடாமல் மறைக்கும்.' /* [TRANSLATOR_CHECK] */
      }
    }
  ],
  reveal: {
    giveaways: [
      { en: 'Shortened URL "{{url}}" instead of an official {{brand}} domain.', hi: 'आधिकारिक {{brand}} डोमेन के बजाय छोटा लिंक "{{url}}"।', /* [TRANSLATOR_CHECK] */ ta: 'அதிகாரப்பூர்வ {{brand}} தளத்திற்குப் பதிலாக சுருக்கப்பட்ட "{{url}}" இணைப்பு.' /* [TRANSLATOR_CHECK] */ },
      { en: 'Asking for a fee or card/PIN to receive {{amount}}.', hi: '{{amount}} पाने के लिए शुल्क या कार्ड/पिन माँगना।', /* [TRANSLATOR_CHECK] */ ta: '{{amount}} பெற கட்டணம் அல்லது அட்டை/PIN கேட்பது.' /* [TRANSLATOR_CHECK] */ }
    ],
    nextTime: {
      en: 'Check refunds only inside the official app; report scam texts on Sanchar Saathi (Chakshu) or 1930 / cybercrime.gov.in.',
      hi: 'रिफंड केवल आधिकारिक ऐप में जाँचें; संदिग्ध SMS की रिपोर्ट संचार साथी (चक्षु) या 1930 / cybercrime.gov.in पर करें।', /* [TRANSLATOR_CHECK] */
      ta: 'அதிகாரப்பூர்வ செயலியில் மட்டும் சரிபார்க்கவும்; சந்தேக SMS-களை சஞ்சார் சாத்தி (Chakshu) அல்லது 1930 / cybercrime.gov.in-ல் புகாரளிக்கவும்.' /* [TRANSLATOR_CHECK] */
    },
    source: {
      type: 'CERT-In / I4C',
      label: { en: 'CERT-In & I4C Advisory on Fake Courier/Refund SMS Phishing', hi: 'नकली कूरियर/रिफंड SMS फ़िशिंग पर CERT-In व I4C परामर्श', /* [TRANSLATOR_CHECK] */ ta: 'போலி கூரியர்/பணத் திரும்பப் பெறல் SMS குறித்து CERT-In மற்றும் I4C எச்சரிக்கை' /* [TRANSLATOR_CHECK] */ }
    }
  }
};
