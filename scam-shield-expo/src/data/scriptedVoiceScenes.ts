import type { ChannelType, LocalizedText, Scenario, ScenarioVariantPack, TrackId } from './scenarios.schema.ts';

// Hindi and Tamil text is draft until reviewed by native speakers.
const copy = (en: string, hi: string, ta: string): LocalizedText => ({ en, hi, ta });

const reportFinancialFraud = copy(
  'For financial cyber fraud, call 1930 or report at cybercrime.gov.in.',
  'ऑनलाइन वित्तीय धोखाधड़ी के लिए 1930 पर कॉल करें या cybercrime.gov.in पर रिपोर्ट करें।',
  'இணைய நிதி மோசடிக்கு 1930-ஐ அழையுங்கள் அல்லது cybercrime.gov.in-ல் புகாரளியுங்கள்.',
);

interface VoiceStory {
  id: string;
  trackId: TrackId;
  courseModule: string;
  channel: Extract<ChannelType, 'call' | 'video_call' | 'whatsapp'>;
  header: string;
  teaser: LocalizedText;
  base: ScenarioVariantPack;
  variant: ScenarioVariantPack;
  opening: LocalizedText;
  request: LocalizedText;
  openingPrompt: LocalizedText;
  requestPrompt: LocalizedText;
  continueLabel: LocalizedText;
  safeLabel: LocalizedText;
  leaveLabel: LocalizedText;
  riskyLabel: LocalizedText;
  identityClue: LocalizedText;
  identityLesson: LocalizedText;
  requestClue: LocalizedText;
  requestLesson: LocalizedText;
  sources: string[];
  verificationNote: string;
}

function voiceStory(story: VoiceStory): Scenario {
  const identityFlag = `${story.id}-identity`;
  const requestFlag = `${story.id}-request`;
  const device = { contextLabel: story.header, headerTitle: story.header };
  const safeOutcome = copy(
    'Checking through a contact you already trust avoids relying on the sender’s claim.',
    'पहले से भरोसेमंद संपर्क से जाँच करने पर आपको भेजने वाले के दावे पर निर्भर नहीं रहना पड़ता।',
    'ஏற்கெனவே நம்பும் தொடர்பு வழியாகச் சரிபார்த்தால் அனுப்புநரின் கூற்றை மட்டும் நம்ப வேண்டியதில்லை.',
  );
  const cautiousOutcome = copy(
    'Stepping away protected you. You can still check the claim through a trusted contact.',
    'बात रोकने से आप सुरक्षित रहे। आप अब भी भरोसेमंद संपर्क से दावे की जाँच कर सकते हैं।',
    'உரையாடலை நிறுத்தியது உங்களைப் பாதுகாத்தது. நம்பகமான தொடர்பு மூலம் கூற்றை இன்னும் சரிபார்க்கலாம்.',
  );
  const choicesToLeave = (stepId: string): Scenario['steps'][string]['choices'] => [
    { id: `verify-${stepId}`, label: story.safeLabel, actionType: 'safe', nextStep: null, outcome: { score: 2, freezeStep: stepId, summary: safeOutcome } },
    { id: `leave-${stepId}`, label: story.leaveLabel, actionType: 'cautious', nextStep: null, outcome: { score: 1, freezeStep: stepId, summary: cautiousOutcome } },
  ];
  return {
    id: story.id,
    trackId: story.trackId,
    courseModule: story.courseModule,
    channel: story.channel,
    pressure: 'authority',
    intensity: 'normal',
    translationStatus: { hi: 'draft', ta: 'draft' },
    teaser: story.teaser,
    learningObjective: story.identityLesson,
    safeSteps: [story.identityLesson, story.requestLesson],
    reportTo: [reportFinancialFraud],
    sources: story.sources,
    verify: [story.verificationNote],
    deviceVariants: { android: device, iphone: device, tablet: device, laptop: device },
    base: story.base,
    variant: story.variant,
    startStep: 'alert',
    steps: {
      alert: {
        uiType: 'scripted_voice_scene',
        prompt: story.openingPrompt,
        audio: { id: 'alert', caption: story.opening },
        inspectables: [{ id: `inspect-${identityFlag}`, flagId: identityFlag, label: story.identityClue, detail: story.identityLesson }],
        choices: [{ id: 'continue-voice-scene', label: story.continueLabel, actionType: 'risky', nextStep: 'verify' }, ...choicesToLeave('alert')],
      },
      verify: {
        uiType: 'scripted_voice_scene',
        prompt: story.requestPrompt,
        audio: { id: 'verify', caption: story.request },
        inspectables: [{ id: `inspect-${requestFlag}`, flagId: requestFlag, label: story.requestClue, detail: story.requestLesson }],
        choices: [
          ...choicesToLeave('verify'),
          { id: 'accept-voice-request', label: story.riskyLabel, actionType: 'trap', nextStep: null, outcome: { score: 0, freezeStep: 'verify', summary: story.requestLesson } },
        ],
      },
    },
    redFlags: [
      { id: identityFlag, stepId: 'alert', regionKey: identityFlag, title: story.identityClue, explanation: story.identityLesson, fallbackRegion: { top: 17, left: 7, width: 86, height: 25 } },
      { id: requestFlag, stepId: 'verify', regionKey: requestFlag, title: story.requestClue, explanation: story.requestLesson, fallbackRegion: { top: 48, left: 7, width: 86, height: 28 } },
    ],
    reveal: {
      giveaways: [story.identityLesson, story.requestLesson],
      nextTime: story.safeLabel,
      source: {
        type: 'Public awareness guidance',
        label: copy('Indian cyber safety advisories', 'भारतीय साइबर सुरक्षा परामर्श', 'இந்திய இணையப் பாதுகாப்பு அறிவுரைகள்'),
      },
    },
  };
}

const assetPack = (brand: string, sender: string, amount: string, offer: LocalizedText, domain: string): ScenarioVariantPack =>
  ({ brand, sender, amount, offer, url: `${domain}.example`, person: offer });

const i4c = 'https://mrm-ncrp.mha.gov.in/restoration/';
const certIn = 'https://www.cert-in.org.in/s2cMainServlet?VLCODE=CIAD-2026-0020&pageid=PUBVLNOTES02';
const refund = copy('Policy refund', 'पॉलिसी का रिफंड', 'காப்பீட்டுத் தொகை மீளளிப்பு');
const scholarship = copy('Scholarship review', 'छात्रवृत्ति की समीक्षा', 'உதவித்தொகை பரிசீலனை');
const contribution = copy('Family group contribution', 'परिवार समूह का योगदान', 'குடும்பக் குழு பங்களிப்பு');

export const scriptedVoiceScenes: Scenario[] = [
  voiceStory({
    id: 'scripted-policy-refund',
    trackId: 'bills',
    courseModule: '2.1',
    channel: 'call',
    header: 'Policy refund call',
    teaser: copy('An insurance caller offers a refund for a duplicate payment', 'बीमा कॉलर दोहरे भुगतान का रिफंड देने की बात कहता है', 'இருமுறை செலுத்திய தொகையைத் திருப்பித் தருவதாகக் காப்பீட்டு அழைப்பு கூறுகிறது'),
    base: assetPack('Merivanta Cover', '+91 8XXXX XX13X', '₹1,240', refund, 'merivanta'),
    variant: assetPack('Sovenric Cover', '+91 7XXXX XX52X', '₹2,160', refund, 'sovenric'),
    opening: copy(
      'Hello, this is the policy support desk. I’m calling about a payment that appears twice on your policy. There’s a refund notice for the second charge.',
      'नमस्ते, मैं पॉलिसी सहायता केंद्र से बोल रहा हूँ। आपकी पॉलिसी का एक भुगतान दो बार दर्ज हुआ है। दूसरी बार लिए गए पैसे के लिए रिफंड की सूचना है।', /* [TRANSLATOR_CHECK] */
      'வணக்கம், காப்பீட்டு உதவி மையத்திலிருந்து பேசுகிறேன். உங்கள் காப்பீட்டுத் தொகை இருமுறை வசூலிக்கப்பட்டதாகத் தெரிகிறது. இரண்டாவது கட்டணத்தைத் திருப்பித் தருவது குறித்து ஓர் அறிவிப்பு உள்ளது.', /* [TRANSLATOR_CHECK] */
    ),
    request: copy(
      'The refund is still pending. To finish the request, please read the security code printed on your card.',
      'रिफंड अभी बाकी है। इसे पूरा करने के लिए अपने कार्ड पर छपा सुरक्षा कोड पढ़कर बताइए।', /* [TRANSLATOR_CHECK] */
      'பணம் இன்னும் திருப்பித் தரப்படவில்லை. கோரிக்கையை முடிக்க, உங்கள் அட்டையில் அச்சிடப்பட்ட பாதுகாப்புக் குறியீட்டைப் படித்துச் சொல்லுங்கள்.', /* [TRANSLATOR_CHECK] */
    ),
    openingPrompt: copy('The caller says a policy payment was charged twice. What do you do?', 'कॉलर कहता है कि पॉलिसी का भुगतान दो बार लिया गया। आप क्या करेंगे?', 'காப்பீட்டுப் பணம் இருமுறை வசூலிக்கப்பட்டதாக அழைப்பவர் சொல்கிறார். என்ன செய்வீர்கள்?'),
    requestPrompt: copy('The caller asks for the card security code. What do you do?', 'कॉलर कार्ड का सुरक्षा कोड माँगता है। आप क्या करेंगे?', 'அழைப்பவர் அட்டையின் பாதுகாப்புக் குறியீட்டைக் கேட்கிறார். என்ன செய்வீர்கள்?'),
    continueLabel: copy('Ask about the refund', 'रिफंड के बारे में पूछें', 'பணத்தைத் திருப்பித் தருவது பற்றிக் கேளுங்கள்'),
    safeLabel: copy('End the call and check through my insurer’s app or policy documents.', 'कॉल काटकर बीमा ऐप या पॉलिसी दस्तावेज़ में जाँचें।', 'அழைப்பைத் துண்டித்து காப்பீட்டு செயலி அல்லது ஆவணத்தில் சரிபாருங்கள்.'),
    leaveLabel: copy('End the call without checking', 'बिना जाँच किए कॉल काटें', 'சரிபார்க்காமல் அழைப்பைத் துண்டியுங்கள்'),
    riskyLabel: copy('Share the card security code in the simulation', 'अभ्यास में कार्ड का सुरक्षा कोड बताएं', 'பயிற்சியில் அட்டையின் பாதுகாப்புக் குறியீட்டைப் பகிருங்கள்'),
    identityClue: copy('Unsolicited refund call', 'अचानक आया रिफंड कॉल', 'எதிர்பாராத மீளளிப்பு அழைப்பு'),
    identityLesson: copy('Verify a surprise refund through your insurer’s official contact.', 'अचानक बताए गए रिफंड की जाँच बीमा कंपनी के आधिकारिक संपर्क से करें।', 'எதிர்பாராத மீளளிப்பை காப்பீட்டு நிறுவனத்தின் அதிகாரப்பூர்வ தொடர்பு வழியில் சரிபாருங்கள்.'),
    requestClue: copy('Request for a card security code', 'कार्ड सुरक्षा कोड की माँग', 'அட்டைப் பாதுகாப்புக் குறியீட்டைக் கேட்பது'),
    requestLesson: copy('Keep the card security code private, even when the caller offers money back.', 'रिफंड का वादा होने पर भी कार्ड का सुरक्षा कोड किसी को न बताएं।', 'பணம் திரும்பத் தருவதாகச் சொன்னாலும், அட்டைப் பாதுகாப்புக் குறியீட்டைப் பகிராதீர்கள்.'),
    sources: ['https://www.rbi.org.in/commonman/Upload/english/Content/PDFs/English%20BEAWARE.pdf#page=7', certIn, i4c],
    verificationNote: 'The insurance refund setup illustrates vishing guidance. The exact sequence is fictional.',
  }),
  voiceStory({
    id: 'scripted-scholarship-video',
    trackId: 'campus',
    courseModule: '12.1',
    channel: 'video_call',
    header: 'Scholarship video call',
    teaser: copy('A video caller claims to be from the scholarship office', 'वीडियो कॉलर खुद को छात्रवृत्ति कार्यालय से बताता है', 'உதவித்தொகை அலுவலகத்திலிருந்து அழைப்பதாக ஒருவர் வீடியோ அழைப்பில் சொல்கிறார்'),
    base: assetPack('Nelvora Campus Awards', '+91 8XXXX XX32X', '₹1,650', scholarship, 'nelvora-awards'),
    variant: assetPack('Talvessa Campus Awards', '+91 7XXXX XX25X', '₹2,200', scholarship, 'talvessa-awards'),
    opening: copy(
      'Hello, I’m calling from the scholarship office about your application. There’s an update on your file, and I can walk you through the notice on this call.',
      'नमस्ते, मैं छात्रवृत्ति कार्यालय से आपके आवेदन के बारे में बात कर रहा हूँ। आपके आवेदन पर नई जानकारी है। इस कॉल पर मैं आपको नोटिस समझा सकता हूँ।', /* [TRANSLATOR_CHECK] */
      'வணக்கம், உங்கள் விண்ணப்பம் குறித்து உதவித்தொகை அலுவலகத்திலிருந்து அழைக்கிறேன். விண்ணப்பத்தில் புதிய தகவல் உள்ளது. இந்த அழைப்பிலேயே அறிவிப்பை விளக்குகிறேன்.', /* [TRANSLATOR_CHECK] */
    ),
    request: copy(
      'The notice lists a processing fee for this stage of the application. We can move your file to the next step once the fee is paid.',
      'आवेदन के इस चरण के लिए नोटिस में प्रोसेसिंग फ़ीस लिखी है। फ़ीस जमा होने के बाद ही हम आपका आवेदन आगे भेज सकते हैं।', /* [TRANSLATOR_CHECK] */
      'விண்ணப்பத்தின் இந்தக் கட்டத்துக்கான செயலாக்கக் கட்டணம் அறிவிப்பில் உள்ளது. கட்டணத்தைச் செலுத்திய பிறகுதான் உங்கள் விண்ணப்பத்தை அடுத்த கட்டத்துக்கு அனுப்ப முடியும்.', /* [TRANSLATOR_CHECK] */
    ),
    openingPrompt: copy('The video caller has an official-looking title. How do you check the update?', 'वीडियो कॉलर का पद आधिकारिक लगता है। आप इस जानकारी की जाँच कैसे करेंगे?', 'வீடியோ அழைப்பவரின் பதவி அதிகாரப்பூர்வமாகத் தெரிகிறது. இந்தத் தகவலை எவ்வாறு சரிபார்ப்பீர்கள்?'),
    requestPrompt: copy('The caller says your application needs a fee. What do you do?', 'कॉलर कहता है कि आवेदन के लिए शुल्क देना होगा। आप क्या करेंगे?', 'விண்ணப்பத்திற்குக் கட்டணம் செலுத்த வேண்டுமென அழைப்பவர் சொல்கிறார். என்ன செய்வீர்கள்?'),
    continueLabel: copy('Ask what comes next', 'अगला कदम पूछें', 'அடுத்த படி என்னவென்று கேளுங்கள்'),
    safeLabel: copy('Check with the scholarship office through the campus directory.', 'कैंपस की निर्देशिका में दिए छात्रवृत्ति कार्यालय से जाँच करें।', 'வளாகத் தொடர்புப் பட்டியலில் உள்ள உதவித்தொகை அலுவலகம் வழியாகச் சரிபாருங்கள்.'),
    leaveLabel: copy('Leave the video call', 'वीडियो कॉल छोड़ दें', 'வீடியோ அழைப்பிலிருந்து வெளியேறுங்கள்'),
    riskyLabel: copy('Approve the fee in the simulation', 'अभ्यास में शुल्क को मंज़ूरी दें', 'பயிற்சியில் கட்டணத்தை அங்கீகரியுங்கள்'),
    identityClue: copy('Office title on a video call', 'वीडियो कॉल पर कार्यालय का नाम', 'வீடியோ அழைப்பில் அலுவலகப் பெயர்'),
    identityLesson: copy('An office title on a call can be copied. Use the campus directory to reach the office yourself.', 'कॉल पर दिखा कार्यालय का नाम कॉपी किया जा सकता है। कार्यालय तक खुद पहुँचने के लिए कैंपस की निर्देशिका देखें।', 'அழைப்பில் காட்டும் அலுவலகப் பெயரை நகலெடுக்கலாம். வளாகத் தொடர்புப் பட்டியல் வழியாக அலுவலகத்தை நீங்களே அணுகுங்கள்.'),
    requestClue: copy('Fee tied to a decision', 'फैसले से जुड़ा शुल्क', 'முடிவுடன் இணைக்கப்பட்ட கட்டணம்'),
    requestLesson: copy('Verify any fee through the institution’s usual process before paying.', 'शुल्क देने से पहले संस्था की सामान्य प्रक्रिया से उसकी जाँच करें।', 'செலுத்தும் முன் நிறுவனத்தின் வழக்கமான நடைமுறை மூலம் கட்டணத்தைச் சரிபாருங்கள்.'),
    sources: ['https://www.ugc.gov.in/pdfnews/4226506_Promotion-of-Cyber-Safety-Awareness-and-Cyber-Crime-Prevention-Initiatives-in-HEIs.pdf#page=1', certIn, i4c],
    verificationNote: 'UGC lists fake scholarships as a risk. The video and fee sequence is a fictional teaching example.',
  }),
  voiceStory({
    id: 'scripted-relative-voice-note',
    trackId: 'chats',
    courseModule: '2.3',
    channel: 'whatsapp',
    header: 'Message from a new number',
    teaser: copy('A voice note from a new number claims to be your cousin', 'नए नंबर से आया वॉइस नोट खुद को आपका रिश्तेदार बताता है', 'புதிய எண்ணிலிருந்து வந்த குரல் செய்தி உங்கள் உறவினர் என்று கூறுகிறது'),
    base: assetPack('Cousin · new number', '+91 8XXXX XX68X', '₹850', contribution, 'family-note'),
    variant: assetPack('Family group · new number', '+91 7XXXX XX09X', '₹1,350', contribution, 'group-note'),
    opening: copy(
      'Hey, it’s me. My usual phone is in for repair, so I’m using this number for now. I sent you a voice note about the family contribution.',
      'अरे, मैं बोल रहा हूँ। मेरा फ़ोन मरम्मत के लिए दिया है, इसलिए अभी इस नंबर से बात कर रहा हूँ। परिवार के चंदे के बारे में एक वॉइस नोट भेजा है।', /* [TRANSLATOR_CHECK] */
      'ஹேய், நான்தான். என் கைபேசி பழுது பார்க்கக் கொடுத்திருக்கிறேன். அதனால் இப்போதைக்கு இந்த எண்ணைப் பயன்படுத்துகிறேன். குடும்பப் பங்களிப்பு பற்றி ஒரு குரல் செய்தி அனுப்பியிருக்கிறேன்.', /* [TRANSLATOR_CHECK] */
    ),
    request: copy(
      'Someone else is collecting the family contribution this time. I’ve put their payment details in this chat so you can see who it’s going to.',
      'इस बार परिवार का चंदा कोई और जमा कर रहा है। किसे पैसे भेजने हैं, उसकी जानकारी मैंने इसी चैट में डाल दी है।', /* [TRANSLATOR_CHECK] */
      'இந்த முறை குடும்பப் பங்களிப்பை வேறொருவர் சேகரிக்கிறார். யாருக்குப் பணம் அனுப்ப வேண்டும் என்ற விவரத்தை இந்த உரையாடலிலேயே போட்டிருக்கிறேன்.', /* [TRANSLATOR_CHECK] */
    ),
    openingPrompt: copy('A new number claims to be your cousin. The message mentions a family contribution.', 'नए नंबर से कोई खुद को आपका रिश्तेदार बताता है। संदेश में परिवार के योगदान की बात है।', 'புதிய எண்ணிலிருந்து ஒருவர் உங்கள் உறவினர் என்கிறார். குடும்பப் பங்களிப்பு பற்றி செய்தி குறிப்பிடுகிறது.'),
    requestPrompt: copy('The sender asks you to pay a different person. What do you do?', 'भेजने वाला किसी और को भुगतान करने को कहता है। आप क्या करेंगे?', 'அனுப்புநர் வேறொருவருக்குப் பணம் செலுத்தச் சொல்கிறார். என்ன செய்வீர்கள்?'),
    continueLabel: copy('Read the next message', 'अगला संदेश पढ़ें', 'அடுத்த செய்தியைப் படியுங்கள்'),
    safeLabel: copy('Verify with my cousin or another relative using a number I already know.', 'अपने रिश्तेदार या परिवार के किसी अन्य सदस्य से पहले से ज्ञात नंबर पर जाँच करें।', 'ஏற்கெனவே தெரிந்த எண்ணில் என் உறவினரையோ மற்றொரு குடும்ப உறுப்பினரையோ தொடர்புகொண்டு சரிபாருங்கள்.'),
    leaveLabel: copy('Close the chat without paying', 'भुगतान किए बिना चैट बंद करें', 'பணம் செலுத்தாமல் உரையாடலை மூடுங்கள்'),
    riskyLabel: copy('Send the contribution in the simulation', 'अभ्यास में योगदान भेजें', 'பயிற்சியில் பங்களிப்பை அனுப்புங்கள்'),
    identityClue: copy('A relative using a new number', 'नए नंबर का इस्तेमाल करता रिश्तेदार', 'புதிய எண்ணைப் பயன்படுத்தும் உறவினர்'),
    identityLesson: copy('Anyone can claim to be a relative in a message. Check through a number you already know.', 'संदेश में कोई भी खुद को रिश्तेदार बता सकता है। पहले से ज्ञात नंबर से जाँच करें।', 'செய்தியில் யார் வேண்டுமானாலும் உறவினர் எனக் கூறலாம். ஏற்கெனவே தெரிந்த எண்ணில் சரிபாருங்கள்.'),
    requestClue: copy('Changed payment recipient', 'बदला हुआ भुगतान प्राप्तकर्ता', 'மாறிய பணம் பெறுபவர்'),
    requestLesson: copy('Check who should receive the money with your family before paying.', 'पैसे भेजने से पहले परिवार से पूछें कि भुगतान किसे करना है।', 'பணம் அனுப்பும் முன் அதை யார் பெற வேண்டும் எனக் குடும்பத்திடம் சரிபாருங்கள்.'),
    sources: ['https://cyber.delhipolice.gov.in/FaceBookSOS.html', 'https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=2011383&lang=2&reg=48', certIn, i4c],
    verificationNote: 'A fictional family contribution illustrates the official warning about relatives impersonated over messaging.',
  }),
];
