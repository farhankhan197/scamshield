import React, { useEffect, useState } from 'react';
import { MotionPressable } from '@/components/MotionPressable';
import { CallerAudioPlayer, type CallerCallControls } from '@/components/CallerAudioPlayer';
import {
  Animated,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import {
  MagnifierIcon,
  OfficerAvatarIcon,
  QrMockIcon,
} from '@/components/Icons';
import {
  SimChatThread,
  SimEmailInbox,
  SimFileViewer,
  SimInstallPrompt,
  SimMockBrowserPage,
  SimNoticeAlert,
  SimPaymentSheet,
  SimPermissionPrompt,
} from '@/components/SimUIPrimitives';
import {
  loc,
  renderScnText,
  type DeviceType,
  type InspectableClue,
  type Scenario,
  type ScenarioStep,
} from '@/data/scenarios.schema';
import { COLORS as _APP_COLORS, RADII, getBodyFont, getDisplayFont, type LanguageCode } from '@/theme/tokens';

// Authentic light/mobile palette isolated from outer dark arcade theme
const COLORS = {
  ..._APP_COLORS,
  textMain: '#1C1917',
  bgWarm: '#FFF7ED',
  danger: '#B91C1C',
  dangerBg: '#FEF2F2',
  dangerBorder: '#FECACA',
  success: '#15803D',
  accent: '#C2410C',
  accentBright: '#EA580C',
  accentHover: '#9A3412',
  warn: '#B45309',
} as const;

export interface FakeScreenProps {
  scenario: Scenario;
  step: ScenarioStep;
  useVariant: boolean;
  lang: LanguageCode;
  device: DeviceType;
  isFrozen: boolean;
  reducedMotion: boolean;
  inspectedFlagIds: string[];
  activeSpotlightRegionKeys?: Set<string>;
  flagNumberByRegion?: Record<string, number>;
  callerCall?: CallerCallControls;
  onInspectClue?: (clue: InspectableClue) => void;
}

function tr(lang: LanguageCode, en: string, hi: string, ta: string): string {
  return lang === 'hi' ? hi : lang === 'ta' ? ta : en;
}

function VoiceWaveBars({ reducedMotion }: { reducedMotion: boolean }) {
  const [anims] = useState(() => [
    new Animated.Value(0.45),
    new Animated.Value(0.8),
    new Animated.Value(0.55),
    new Animated.Value(0.95),
    new Animated.Value(0.5),
  ]);

  useEffect(() => {
    if (reducedMotion) return;
    const loops = anims.map((val, idx) =>
      Animated.loop(
        Animated.sequence([
          Animated.timing(val, {
            toValue: 1,
            duration: 280 + idx * 75,
            useNativeDriver: true,
          }),
          Animated.timing(val, {
            toValue: 0.3,
            duration: 280 + idx * 75,
            useNativeDriver: true,
          }),
        ])
      )
    );
    loops.forEach((l) => l.start());
    return () => loops.forEach((l) => l.stop());
  }, [anims, reducedMotion]);

  return (
    <View style={styles.voiceWaves} accessibilityElementsHidden>
      {anims.map((val, idx) => (
        <Animated.View
          key={idx}
          style={[
            styles.voiceBar,
            {
              transform: [{ scaleY: reducedMotion ? 0.65 : val }],
            },
          ]}
        />
      ))}
    </View>
  );
}

function InspectableRegion({
  regionKey,
  scenario,
  useVariant = false,
  step,
  lang,
  isFrozen,
  reducedMotion,
  inspectedFlagIds,
  activeSpotlightRegionKeys,
  flagNumberByRegion,
  onInspectClue,
  dark = false,
  style,
  children,
}: {
  regionKey: string;
  scenario?: Scenario;
  useVariant?: boolean;
  step: ScenarioStep;
  lang: LanguageCode;
  isFrozen: boolean;
  reducedMotion: boolean;
  inspectedFlagIds: string[];
  activeSpotlightRegionKeys?: Set<string>;
  flagNumberByRegion?: Record<string, number>;
  onInspectClue?: (clue: InspectableClue) => void;
  dark?: boolean;
  style?: object;
  children: React.ReactNode;
}) {
  const clue = (step.inspectables || []).find((i) => i.flagId === regionKey) || null;
  const isInspected = clue ? inspectedFlagIds.includes(clue.flagId) : false;
  const isSpotlighted = Boolean(isFrozen && activeSpotlightRegionKeys?.has(regionKey));
  const flagNum = flagNumberByRegion?.[regionKey];

  const [pulse] = useState(() => new Animated.Value(1));

  useEffect(() => {
    if (!isSpotlighted || reducedMotion) {
      pulse.setValue(1);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.03, duration: 520, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 520, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [isSpotlighted, pulse, reducedMotion]);

  const highlightStyle = isSpotlighted
    ? styles.spotlightActiveBox
    : !isFrozen && clue
    ? isInspected
      ? styles.clueDoneBox
      : styles.clueReadyBox
    : undefined;

  const badgeOverlay =
    isSpotlighted && flagNum ? (
      <View style={styles.magnifyBadge}>
        <MagnifierIcon color={COLORS.white} size={12} />
        <Text style={[styles.magnifyBadgeText, { fontFamily: getBodyFont(lang, '800') }]}>
          #{flagNum}
        </Text>
      </View>
    ) : null;

  if (!isFrozen && clue) {
    const ariaLabelText = scenario
      ? renderScnText(clue.label, scenario, useVariant, lang)
      : clue.label[lang] || clue.label.en;
    return (
      <MotionPressable
        onPress={() => onInspectClue?.(clue)}
        accessibilityRole="button"
        accessibilityLabel={`${ariaLabelText} (${tr(lang, 'Inspect clue', 'संकेत जाँचें', 'தடயத்தைச் சோதிக்க')})`}
        style={({ pressed }) => [
          styles.inspectableWrap,
          style,
          highlightStyle,
          dark && highlightStyle && styles.darkClueSurface,
          pressed && styles.cluePressed,
        ]}
      >
        {children}
      </MotionPressable>
    );
  }

  return (
    <Animated.View
      style={[
        styles.inspectableWrap,
        style,
        highlightStyle,
        dark && highlightStyle && styles.darkClueSurface,
        isSpotlighted && { transform: [{ scale: pulse }] },
      ]}
    >
      {children}
      {badgeOverlay}
    </Animated.View>
  );
}

function BrowserBar({
  url,
  regionKey,
  sharedProps,
}: {
  url: string;
  regionKey: string;
  sharedProps: Omit<Parameters<typeof InspectableRegion>[0], 'regionKey' | 'children'>;
}) {
  return (
    <View style={styles.browserBar}>
      <InspectableRegion regionKey={regionKey} {...sharedProps} style={styles.urlBox}>
        <Text style={styles.urlWarnBang}>!</Text>
        <Text style={styles.urlText} numberOfLines={2}>
          {url}
        </Text>
      </InspectableRegion>
    </View>
  );
}

function SimInput({
  placeholder,
  secureTextEntry = false,
  isFrozen,
  accessibilityLabel,
}: {
  placeholder: string;
  secureTextEntry?: boolean;
  isFrozen: boolean;
  accessibilityLabel: string;
}) {
  return (
    <TextInput
      style={styles.simInput}
      placeholder={placeholder}
      placeholderTextColor="#94A3B8"
      secureTextEntry={secureTextEntry}
      editable={!isFrozen}
      accessibilityLabel={accessibilityLabel}
    />
  );
}

/**
 * Renders every scam simulation UI inside DeviceFrame without raw HTML/DOM.
 */
export function FakeScreenRenderer(props: FakeScreenProps) {
  const {
    scenario,
    step,
    useVariant,
    lang,
    device,
    isFrozen,
    reducedMotion,
    inspectedFlagIds,
    activeSpotlightRegionKeys,
    flagNumberByRegion,
    callerCall,
    onInspectClue,
  } = props;

  const tBrand = renderScnText('{{brand}}', scenario, useVariant, lang);
  const tOffer = renderScnText('{{offer}}', scenario, useVariant, lang);
  const tUrl = renderScnText('{{url}}', scenario, useVariant, lang);
  const tAmount = renderScnText('{{amount}}', scenario, useVariant, lang);
  const tSender = renderScnText('{{sender}}', scenario, useVariant, lang);
  const tPerson = renderScnText('{{person}}', scenario, useVariant, lang);
  const devMeta = scenario.deviceVariants[device] || scenario.deviceVariants.android;
  const fBody = (w: '400' | '600' | '700' | '800' = '400') => ({ fontFamily: getBodyFont(lang, w) });
  const fDisp = (w: '700' | '800' = '800') => ({ fontFamily: getDisplayFont(lang, w) });

  const sharedInspect = {
    scenario,
    useVariant,
    step,
    lang,
    isFrozen,
    reducedMotion,
    inspectedFlagIds,
    activeSpotlightRegionKeys,
    flagNumberByRegion,
    onInspectClue,
  };

  switch (step.uiType) {
    case 'browser_ad': {
      if (device === 'android' || device === 'iphone') {
        return (
          <View style={styles.sceneFillLight}>
            <View style={styles.smsHeader}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.smsSenderText, fBody('800')]}>{tSender}</Text>
                <Text style={[styles.mutedTiny, fBody('400')]}>
                  {tr(lang, 'Promotional SMS Alert', 'प्रचार SMS संदेश', 'விளம்பர SMS செய்தி')}
                </Text>
              </View>
              <View style={styles.pillWarmTag}>
                <Text style={[styles.pillWarmTagText, fBody('700')]}>SMS</Text>
              </View>
            </View>
            <View style={styles.chatArea}>
              <View style={styles.smsBubble}>
                <InspectableRegion regionKey="rf_1_bait" {...sharedInspect}>
                  <Text style={[styles.bubbleText, fBody('400')]}>
                    <Text style={fBody('800')}>
                      {tr(lang, 'CONGRATULATIONS! ', 'बधाई हो! ', 'வாழ்த்துகள்! ')}
                    </Text>
                    {tBrand}: {tOffer} ({tPerson}).{' '}
                    {tr(lang, 'Expires in 2 mins!', 'ऑफर 2 मिनट में समाप्त!', '2 நிமிடங்களில் முடிகிறது!')}
                  </Text>
                </InspectableRegion>
                <InspectableRegion regionKey="rf_1_url" {...sharedInspect} style={{ marginTop: 8 }}>
                  <Text style={[styles.fakeLinkText, fBody('700')]}>{tUrl}</Text>
                </InspectableRegion>
                <Text style={styles.chatTime}>09:42 AM</Text>
              </View>
            </View>
          </View>
        );
      }
      return (
        <View style={styles.sceneFillLight}>
          <BrowserBar url={tUrl} regionKey="rf_1_url" sharedProps={sharedInspect} />
          <View style={styles.padBody}>
            <Text style={[styles.mutedTiny, fBody('700')]}>{devMeta.headerTitle}</Text>
            <InspectableRegion regionKey="rf_1_bait" {...sharedInspect} style={styles.prizeBanner}>
              <View style={styles.prizePill}>
                <Text style={[styles.prizePillText, fBody('800')]}>
                  {tr(lang, "CONGRATULATIONS! TODAY'S WINNER", 'बधाई हो! आज का विजेता', 'வாழ்த்துகள்! இன்றைய வெற்றியாளர்')}
                </Text>
              </View>
              <Text style={[styles.prizeHeadline, fDisp('800')]}>
                {tBrand}: {tOffer}
              </Text>
              <Text style={[styles.prizeTimer, fBody('700')]}>
                {tr(lang, 'Offer expires in 01:45!', 'ऑफर केवल 01:45 मिनट में समाप्त!', 'சலுகை 01:45 நிமிடத்தில் முடிகிறது!')} ({tPerson})
              </Text>
              <View style={styles.greenMockBtn}>
                <Text style={[styles.whiteBtnText, fBody('800')]}>
                  {tr(lang, `Claim ${tAmount} Now →`, `अभी ${tAmount} क्लेम करें →`, `இப்போதே ${tAmount} பெறுக →`)}
                </Text>
              </View>
            </InspectableRegion>
            <View style={styles.newsCardMock}>
              <Text style={[styles.mutedSmall, fBody('400')]}>
                {tr(
                  lang,
                  'Top Story: Researchers announce new clean-energy storage milestone...',
                  'ताज़ा समाचार: वैज्ञानिकों ने स्वच्छ ऊर्जा भंडारण का नया तरीका विकसित किया...',
                  'முக்கியச் செய்தி: புதிய பசுமை ஆற்றல் சேமிப்பு தொழில்நுட்பம் அறிவிப்பு...'
                )}
              </Text>
            </View>
          </View>
        </View>
      );
    }

    case 'fake_login':
      return (
        <View style={styles.sceneFillWhite}>
          <BrowserBar url={tUrl} regionKey="rf_1_url" sharedProps={sharedInspect} />
          <View style={styles.padBody}>
            <Text style={[styles.pageTitleLg, fDisp('800')]}>{tBrand} Rewards</Text>
            <Text style={[styles.mutedSmall, fBody('400'), { marginBottom: 10 }]}>
              {tr(
                lang,
                `Sign in with your email & password to receive ${tAmount}:`,
                `अपना ${tAmount} वाउचर पाने के लिए ईमेल और पासवर्ड से साइन इन करें:`,
                `${tAmount} வவுச்சர் பெற உங்கள் மின்னஞ்சல் & கடவுச்சொல்லுடன் உள்நுழையவும்:`
              )}
            </Text>
            <InspectableRegion regionKey="rf_1_form" {...sharedInspect} style={styles.formBoxGray}>
              <Text style={[styles.fieldLabel, fBody('700')]}>
                {tr(lang, 'Email Address (simulation)', 'ईमेल पता (सिमुलेशन)', 'மின்னஞ்சல் முகவரி (பயிற்சி)')}
              </Text>
              <SimInput placeholder="name@example.com" isFrozen={isFrozen} accessibilityLabel="Simulated email" />
              <Text style={[styles.fieldLabel, fBody('700'), { marginTop: 8 }]}>
                {tr(lang, 'Account Password', 'अकाउंट पासवर्ड', 'கணக்கு கடவுச்சொல்')}
              </Text>
              <SimInput
                placeholder="••••••••"
                secureTextEntry
                isFrozen={isFrozen}
                accessibilityLabel="Simulated password"
              />
              <View style={styles.accentMockBtn}>
                <Text style={[styles.whiteBtnText, fBody('800')]}>
                  {tr(lang, `Claim ${tAmount} Voucher`, `${tAmount} वाउचर क्लेम करें`, `${tAmount} வவுச்சர் பெறுக`)}
                </Text>
              </View>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'sms_thread': {
      if (scenario.id === 'scn_2_courier_sms') {
        return (
          <View style={styles.sceneFillLight}>
            <View style={styles.smsHeader}>
              <InspectableRegion regionKey="rf_2_sender" {...sharedInspect} style={{ flex: 1 }}>
                <Text style={[styles.smsSenderText, fBody('800')]}>{tSender}</Text>
                <Text style={[styles.mutedTiny, fBody('400')]}>
                  {tr(lang, 'Unknown Mobile Number', 'अज्ञात मोबाइल नंबर', 'அறியப்படாத மொபைல் எண்')}
                </Text>
              </InspectableRegion>
              <View style={styles.pillNeutralTag}>
                <Text style={[styles.pillNeutralText, fBody('700')]}>SMS</Text>
              </View>
            </View>
            <View style={styles.chatArea}>
              <View style={styles.smsBubble}>
                <Text style={[styles.bubbleText, fBody('400')]}>
                  <Text style={fBody('800')}>{tBrand}: </Text>
                  {tOffer}.
                </Text>
                <Text style={[styles.bubbleText, fBody('400'), { marginTop: 6 }]}>
                  {tr(
                    lang,
                    'Update address within 12 hrs or parcel will be returned:',
                    '12 घंटे में पता अपडेट करें अन्यथा पार्सल वापस लौट जाएगा:',
                    '12 மணி நேரத்தில் முகவரியைப் புதுப்பிக்கவும், இல்லையெனில் பார்சல் திரும்பிவிடும்:'
                  )}
                </Text>
                <InspectableRegion regionKey="rf_2_shortlink" {...sharedInspect} style={{ marginTop: 6 }}>
                  <Text style={[styles.fakeLinkText, fBody('700')]}>{tUrl}</Text>
                </InspectableRegion>
                <Text style={styles.chatTime}>10:14 AM</Text>
              </View>
            </View>
          </View>
        );
      }
      return (
        <View style={styles.sceneFillLight}>
          <View style={styles.smsHeader}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.smsSenderText, fBody('800')]}>{tSender}</Text>
              <Text style={[styles.mutedTiny, fBody('400')]}>{tBrand} Alert</Text>
            </View>
            <View style={styles.pillDangerTag}>
              <Text style={[styles.pillDangerText, fBody('700')]}>ALERT</Text>
            </View>
          </View>
          <View style={styles.chatArea}>
            <View style={styles.smsBubble}>
              <InspectableRegion regionKey="rf_3_threat" {...sharedInspect}>
                <Text style={[styles.bubbleText, fBody('400')]}>
                  <Text style={fBody('800')}>ALERT: </Text>
                  {tOffer}.
                </Text>
              </InspectableRegion>
              <InspectableRegion
                regionKey="rf_3_num"
                {...sharedInspect}
                style={{ marginTop: 8, backgroundColor: COLORS.white, borderRadius: 6, padding: 6 }}
              >
                <Text style={[styles.bubbleText, fBody('400')]}>
                  {tr(
                    lang,
                    'Call KYC Helpline immediately: ',
                    'तुरंत KYC हेल्पलाइन पर कॉल करें: ',
                    'உடனே KYC உதவி எண்ணை அழைக்கவும்: '
                  )}
                  <Text style={fBody('800')}>{tUrl}</Text>
                </Text>
              </InspectableRegion>
              <Text style={styles.chatTime}>11:02 AM</Text>
            </View>
          </View>
        </View>
      );
    }

    case 'payment_form':
      return (
        <View style={styles.sceneFillWhite}>
          <BrowserBar url={`http://${tPerson}/pay`} regionKey="rf_2_shortlink" sharedProps={sharedInspect} />
          <View style={styles.padBody}>
            <Text style={[styles.pageTitleMd, fBody('800')]}>{tBrand} Express</Text>
            <Text style={[styles.dangerSmallBold, fBody('700')]}>
              {tr(
                lang,
                `Parcel Held — Re-delivery Fee: ${tAmount}`,
                `पार्सल रुका है — री-डिलीवरी शुल्क: ${tAmount}`,
                `பார்சல் நிறுத்தப்பட்டது — மறு-விநியோகக் கட்டணம்: ${tAmount}`
              )}
            </Text>
            <InspectableRegion regionKey="rf_2_fee" {...sharedInspect} style={styles.formBoxWarm}>
              <Text style={[styles.fieldLabel, fBody('700')]}>
                {tr(
                  lang,
                  `Enter Card Details (${tAmount})`,
                  `कार्ड विवरण दर्ज करें (${tAmount})`,
                  `கார்டு விவரங்களை உள்ளிடவும் (${tAmount})`
                )}
              </Text>
              <SimInput placeholder="4532 •••• •••• 9012" isFrozen={isFrozen} accessibilityLabel="Simulated card" />
              <View style={{ flexDirection: 'row', gap: 8, marginTop: 6 }}>
                <View style={{ flex: 1 }}>
                  <SimInput placeholder="MM/YY" isFrozen={isFrozen} accessibilityLabel="Simulated expiry" />
                </View>
                <View style={{ flex: 1 }}>
                  <SimInput placeholder="CVV" secureTextEntry isFrozen={isFrozen} accessibilityLabel="Simulated CVV" />
                </View>
              </View>
              <View style={styles.accentMockBtn}>
                <Text style={[styles.whiteBtnText, fBody('800')]}>
                  {tr(lang, `Pay ${tAmount} Now`, `${tAmount} भुगतान करें`, `இப்போதே ${tAmount} செலுத்துக`)}
                </Text>
              </View>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'automated_card_call':
    case 'scripted_voice_scene': {
      const video = scenario.channel === 'video_call';
      const voiceNote = scenario.channel === 'whatsapp';
      const followUp = step.audio?.id === 'verify';
      const clues = step.inspectables ?? [];
      const callerRegion = (!followUp && clues[0]?.flagId) || 'caller-identity';
      const captionRegion = (followUp || clues.length > 1) ? clues.at(-1)?.flagId ?? 'caller-caption' : 'caller-caption';
      const answerLabel = voiceNote ? tr(lang, 'Open voice note', 'वॉइस नोट खोलें', 'குரல் செய்தியைத் திறக்கவும்')
        : video ? tr(lang, 'Join video call', 'वीडियो कॉल में जुड़ें', 'வீடியோ அழைப்பில் சேரவும்')
        : undefined;
      const voiceStatus = voiceNote
        ? callerCall?.incoming
          ? tr(lang, 'New voice note', 'नया वॉइस नोट', 'புதிய குரல் செய்தி')
          : tr(lang, 'Voice note opened', 'वॉइस नोट खुला', 'குரல் செய்தி திறக்கப்பட்டது')
        : callerCall?.incoming
          ? video ? tr(lang, 'Incoming video call', 'इनकमिंग वीडियो कॉल', 'வரும் வீடியோ அழைப்பு')
            : tr(lang, 'Incoming call', 'इनकमिंग कॉल', 'வரும் அழைப்பு')
          : tr(lang, 'Call connected', 'कॉल जुड़ गई', 'அழைப்பு இணைக்கப்பட்டது');
      return (
        <View style={styles.callScreenDark}>
          <Text style={[styles.callTagMuted, fBody('700'), { textAlign: 'center' }]}>
            {tr(lang, 'Training simulation · AI-generated voice', 'अभ्यास · AI से बनी आवाज़', 'பயிற்சி · AI உருவாக்கிய குரல்')}
          </Text>
          {callerCall && <Text accessibilityLiveRegion="polite" style={[styles.callSubSlate, fBody('600')]}>{voiceStatus}</Text>}
          <InspectableRegion regionKey={callerRegion} {...sharedInspect} dark style={{ width: '100%', alignItems: 'center' }}>
            {video && (
              <View style={styles.simVideoTile} accessible={false}>
                <Text style={[styles.callTitleWhite, fBody('800')]}>{tBrand.slice(0, 1)}</Text>
              </View>
            )}
            <Text style={[styles.callTitleWhite, fBody('800')]}>{tBrand}</Text>
            <Text style={[styles.callSubSlate, fBody('600')]}>{tSender}</Text>
          </InspectableRegion>
          <Text style={[styles.callSubSlate, fBody('600')]}>{tOffer} · {tAmount}</Text>
          <InspectableRegion
            regionKey={captionRegion}
            {...sharedInspect}
            dark
            style={styles.captionBox}
          >
            <Text style={[styles.captionLabelBlue, fBody('800')]}>
              {voiceNote ? tr(lang, 'Voice note transcript', 'वॉइस नोट का पाठ', 'குரல் செய்தி உரை')
                : tr(lang, 'Call captions', 'कॉल कैप्शन', 'அழைப்பு வரிகள்')}
            </Text>
            <Text style={[styles.captionBodyWhite, fBody('400')]}>
              {loc(step.audio?.caption, lang)}
            </Text>
          </InspectableRegion>
          {!isFrozen && step.audio && callerCall ? (
            <CallerAudioPlayer call={callerCall} audioId={step.audio.id} scenarioId={scenario.id} voiceNote={voiceNote} answerLabel={answerLabel} />
          ) : null}
        </View>
      );
    }

    case 'fake_otp_call':
      return (
        <View style={styles.callScreenDark}>
          <View style={{ width: '100%', alignItems: 'center' }}>
            <Text style={[styles.callTagMuted, fBody('700')]}>
              {tr(lang, 'Active Call', 'कॉल चल रही है', 'அழைப்பு நடக்கிறது')}
            </Text>
            <Text style={[styles.callTitleWhite, fBody('800')]}>{tPerson}</Text>
            <Text style={[styles.callSubSlate, fBody('600')]}>{tUrl}</Text>
          </View>
          <VoiceWaveBars reducedMotion={reducedMotion} />
          <InspectableRegion regionKey="rf_3_otp" {...sharedInspect} style={styles.captionBox}>
            <Text style={[styles.captionLabelBlue, fBody('800')]}>
              {tr(lang, 'CALL CAPTIONS:', 'कॉल कैप्शन:', 'அழைப்பு வரிகள்:')}
            </Text>
            <Text style={[styles.captionBodyWhite, fBody('400')]}>
              {`"${tr(
                lang,
                `Hello, calling from ${tBrand} KYC desk. Please read out the 6-digit SMS code (${tAmount}) we just sent so we don't suspend your account.`,
                `नमस्ते, मैं ${tBrand} KYC डेस्क से बोल रहा हूँ। आपका खाता बंद होने से बचाने के लिए अभी SMS पर आया 6-अंकीय कोड (${tAmount}) बताइए।`,
                `வணக்கம், ${tBrand} KYC பிரிவிலிருந்து பேசுகிறேன். உங்கள் கணக்கு முடங்காமல் இருக்க, இப்போது வந்த 6 இலக்க SMS குறியீட்டை (${tAmount}) சொல்லுங்கள்.`
              )}"`}
            </Text>
            <View style={{ marginTop: 8 }}>
              <SimInput placeholder={tAmount} isFrozen={isFrozen} accessibilityLabel="Simulated OTP input" />
            </View>
          </InspectableRegion>
        </View>
      );

    case 'whatsapp_chat':
    case 'whatsapp_chat_2':
      return (
        <View style={styles.waContainer}>
          <View style={styles.waHeader}>
            <View style={styles.waAvatarGreen}>
              <Text style={styles.waAvatarText}>D</Text>
            </View>
            <InspectableRegion regionKey="rf_4_newnum" {...sharedInspect} style={{ flex: 1 }}>
              <Text style={[styles.waHeaderName, fBody('800')]}>{tPerson}</Text>
              <Text style={[styles.waHeaderSub, fBody('600')]}>{tSender}</Text>
            </InspectableRegion>
          </View>
          <View style={styles.waBody}>
            <InspectableRegion regionKey="rf_4_cantcall" {...sharedInspect} style={styles.waIncomingBubble}>
              <Text style={[styles.bubbleText, fBody('400')]}>
                {tr(
                  lang,
                  `Hi, I am stuck in a confidential ${tUrl} and cannot take calls. Are you at your desk? Need an urgent favour.`,
                  `नमस्ते, मैं अभी एक ज़रूरी ${tUrl} में हूँ और कॉल नहीं ले सकता। क्या आप डेस्क पर हैं? एक तुरंत मदद चाहिए।`,
                  `வணக்கம், நான் முக்கியமான ${tUrl}-ல் இருக்கிறேன், அழைப்பை எடுக்க முடியாது. நீங்கள் இருக்கையில் இருக்கிறீர்களா? அவசர உதவி வேண்டும்.`
                )}
              </Text>
              <Text style={styles.chatTime}>11:18 AM</Text>
            </InspectableRegion>
            {step.uiType === 'whatsapp_chat_2' ? (
              <>
                <View style={styles.waOutgoingBubble}>
                  <Text style={[styles.bubbleText, fBody('400')]}>
                    {tr(lang, "Yes sir/ma'am, how can I help?", 'जी सर/मैम, बताइए क्या मदद करूँ?', 'ஆம் சார்/மேடம், என்ன உதவி செய்ய வேண்டும்?')}
                  </Text>
                  <Text style={styles.chatTime}>11:19 AM</Text>
                </View>
                <InspectableRegion regionKey="rf_4_giftcard" {...sharedInspect} style={styles.waIncomingBubble}>
                  <Text style={[styles.bubbleText, fBody('400')]}>
                    {tr(
                      lang,
                      `Please buy ${tOffer} right now for visiting guests and send the voucher codes here. Lab finance will reimburse you by evening. Keep this confidential.`,
                      `कृपया मेहमानों के लिए अभी ${tOffer} खरीदें और वाउचर कोड यहाँ भेजें। शाम तक लैब से भुगतान वापस हो जाएगा। इसे गोपनीय रखें।`,
                      `விருந்தினர்களுக்காக உடனே ${tOffer} வாங்கி வவுச்சர் குறியீடுகளை இங்கு அனுப்பவும். மாலைக்குள் நிதிப் பிரிவு திருப்பித் தரும். இதை ரகசியமாக வைக்கவும்.`
                    )}
                  </Text>
                  <Text style={styles.chatTime}>11:20 AM</Text>
                </InspectableRegion>
              </>
            ) : null}
          </View>
        </View>
      );

    case 'whatsapp_apk':
      return (
        <View style={styles.waContainer}>
          <View style={styles.waHeader}>
            <View style={[styles.waAvatarGreen, { backgroundColor: COLORS.danger, borderColor: COLORS.dangerBorder }]}>
              <Text style={styles.waAvatarText}>!</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.waHeaderName, fBody('800')]}>{tPerson}</Text>
              <Text style={[styles.waHeaderSub, { color: '#FECACA' }, fBody('600')]}>{tSender}</Text>
            </View>
          </View>
          <View style={styles.waBody}>
            <View style={styles.waIncomingBubble}>
              <Text style={[styles.bubbleText, fBody('400')]}>
                <Text style={fBody('800')}>{tBrand}: </Text>
                {tOffer}.
              </Text>
              <Text style={[styles.bubbleText, fBody('400'), { marginTop: 6 }]}>
                {tr(
                  lang,
                  'Download the attached notice file to view photo evidence and pay:',
                  'फोटो और चालान रसीद देखने के लिए नीचे दी गई फाइल डाउनलोड करें:',
                  'புகைப்பட ஆதாரம் மற்றும் சலானைப் பார்க்க இணைக்கப்பட்ட கோப்பைப் பதிவிறக்கவும்:'
                )}
              </Text>
              <InspectableRegion regionKey="rf_5_apk" {...sharedInspect} style={styles.apkCard}>
                <View style={styles.apkBadge}>
                  <Text style={[styles.apkBadgeText, fBody('800')]}>APK</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.monoBoldSmall, fBody('700')]}>{tUrl}</Text>
                  <Text style={[styles.mutedTiny, fBody('400')]}>4.2 MB • Android Package</Text>
                </View>
              </InspectableRegion>
              <Text style={styles.chatTime}>02:40 PM</Text>
            </View>
          </View>
        </View>
      );

    case 'apk_install':
      return (
        <View style={[styles.sceneFillLight, { justifyContent: 'center', padding: 14 }]}>
          <View style={styles.installModalCard}>
            <Text style={[styles.dangerTinyBold, fBody('800')]}>
              {tr(lang, 'WARNING: App from Unknown Source', 'चेतावनी: अज्ञात स्रोत से ऐप', 'எச்சரிக்கை: அறியப்படாத மூலத்திலிருந்து செயலி')}
            </Text>
            <Text style={[styles.pageTitleMd, fBody('800'), { marginBottom: 10 }]}>{tUrl}</Text>
            <InspectableRegion regionKey="rf_5_perms" {...sharedInspect} style={styles.permsDangerBox}>
              <Text style={[styles.dangerSmallBold, fBody('800'), { marginBottom: 4 }]}>
                {tr(lang, 'This app requests access to:', 'यह ऐप निम्न अनुमतियाँ माँग रहा है:', 'இந்தச் செயலி கீழ்க்காணும் அனுமதிகளைக் கோருகிறது:')}
              </Text>
              <Text style={[styles.permBullet, fBody('400')]}>
                • {tr(lang, 'Read & Send all SMS messages (OTPs)', 'सभी SMS संदेश पढ़ना और भेजना', 'அனைத்து SMS-களையும் (OTP) படிக்கவும் அனுப்பவும்')}
              </Text>
              <Text style={[styles.permBullet, fBody('400')]}>
                • {tr(lang, 'Control Screen & Tap Buttons', 'स्क्रीन नियंत्रण (Accessibility Service)', 'திரையைக் கட்டுப்படுத்தவும் பொத்தான்களை அழுத்தவும்')}
              </Text>
              <Text style={[styles.permBullet, fBody('400')]}>
                • {tr(lang, 'Read Contacts & Device Storage', 'कॉन्टैक्ट्स और स्टोरेज पढ़ना', 'தொடர்புகள் மற்றும் சேமிப்பகத்தைப் படிக்க')}
              </Text>
            </InspectableRegion>
            <View style={styles.modalBtnRow}>
              <Text style={[styles.mutedSmall, fBody('800'), { paddingHorizontal: 10 }]}>
                {tr(lang, 'Cancel', 'रद्द करें', 'ரத்து செய்')}
              </Text>
              <View style={styles.accentSmallBtn}>
                <Text style={[styles.whiteSmallBold, fBody('800')]}>
                  {tr(lang, 'Install', 'इंस्टॉल करें', 'நிறுவு')}
                </Text>
              </View>
            </View>
          </View>
        </View>
      );

    case 'whatsapp_job':
    case 'whatsapp_job_paid':
      return (
        <View style={styles.waContainer}>
          <View style={styles.waHeader}>
            <View style={[styles.waAvatarGreen, { backgroundColor: '#0F766E' }]}>
              <Text style={styles.waAvatarText}>HR</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.waHeaderName, fBody('800')]}>{tPerson}</Text>
              <Text style={[styles.waHeaderSub, fBody('600')]}>{tSender}</Text>
            </View>
          </View>
          <View style={styles.waBody}>
            <InspectableRegion regionKey="rf_6_easy" {...sharedInspect} style={styles.waIncomingBubble}>
              <Text style={[styles.bubbleText, fBody('400')]}>
                <Text style={fBody('800')}>{tBrand}: </Text>
                {tOffer}.{' '}
                {tr(lang, 'Instant UPI payout! Reply YES for your free trial task.', 'तुरंत UPI भुगतान! ट्रायल के लिए YES लिखें।', 'உடனடி UPI பணம்! சோதனைப் பணிக்கு YES எனப் பதிலளிக்கவும்.')}
              </Text>
              <Text style={styles.chatTime}>04:10 PM</Text>
            </InspectableRegion>
            {step.uiType === 'whatsapp_job_paid' ? (
              <>
                <InspectableRegion regionKey="rf_6_bait" {...sharedInspect} style={styles.greenBannerNote}>
                  <Text style={[styles.greenBannerText, fBody('800')]}>
                    ✓ UPI Alert: {tUrl} ({tBrand})
                  </Text>
                </InspectableRegion>
                <InspectableRegion regionKey="rf_6_fee" {...sharedInspect} style={styles.waIncomingBubble}>
                  <Text style={[styles.bubbleText, fBody('400')]}>
                    {tr(
                      lang,
                      `Great job! To unlock the Gold Task Tier (₹800 per set), deposit a refundable ${tAmount} security fee to our task UPI now.`,
                      `बढ़िया काम! अब ₹800 प्रति सेट वाले गोल्ड टास्क खोलने के लिए कृपया ${tAmount} की रिफंडेबल सिक्योरिटी फीस जमा करें।`,
                      `சிறப்பு! ஒரு தொகுப்புக்கு ₹800 தரும் கோல்டு பணிகளைத் திறக்க, திரும்பப் பெறக்கூடிய ${tAmount} பாதுகாப்புக் கட்டணத்தை உடனே செலுத்தவும்.`
                    )}
                  </Text>
                  <Text style={styles.chatTime}>04:22 PM</Text>
                </InspectableRegion>
              </>
            ) : null}
          </View>
        </View>
      );

    case 'voice_call':
    case 'voice_call_2':
      return (
        <View style={styles.callScreenDark}>
          <InspectableRegion regionKey="rf_7_num" {...sharedInspect} style={{ width: '100%', alignItems: 'center' }}>
            <Text style={[styles.callUrgentRed, fBody('800')]}>
              {tr(lang, 'INCOMING CALL (UNKNOWN NUMBER)', 'आपातकालीन कॉल (अज्ञात नंबर)', 'வரும் அழைப்பு (அறியப்படாத எண்)')}
            </Text>
            <Text style={[styles.callTitleWhite, fBody('800')]}>{tSender}</Text>
            <Text style={[styles.callVoiceBlue, fBody('700')]}>
              {tr(lang, `Voice sounds just like ${tPerson}`, `आवाज़ बिल्कुल ${tPerson} जैसी लगती है`, `குரல் அச்சாக ${tPerson} போலவே உள்ளது`)}
            </Text>
          </InspectableRegion>
          <VoiceWaveBars reducedMotion={reducedMotion} />
          <InspectableRegion
            regionKey={step.uiType === 'voice_call' ? 'rf_7_upi' : 'rf_7_dodge'}
            {...sharedInspect}
            style={styles.captionBox}
          >
            <Text style={[styles.captionLabelBlue, fBody('800')]}>
              {tr(lang, 'LIVE VOICE CAPTIONS:', 'कॉल कैप्शन (आवाज़ का पाठ):', 'நேரடி குரல் வரிகள்:')}
            </Text>
            <Text style={[styles.captionBodyWhite, fBody('400')]}>
              {step.uiType === 'voice_call'
                ? `"${tr(
                    lang,
                    `My phone battery died, I'm calling from a stranger's phone. ${tOffer}! Please send ${tAmount} to ${tUrl} right now, don't wait!`,
                    `मेरा फोन बंद हो गया, मैं किसी और के फोन से बोल रहा हूँ। ${tOffer}! कृपया अभी ${tUrl} पर ${tAmount} भेज दो, देर मत करो!`,
                    `என் போன் பேட்டரி தீர்ந்துவிட்டது, வேறொருவர் போனிலிருந்து பேசுகிறேன். ${tOffer}! உடனே ${tUrl}-க்கு ${tAmount} அனுப்பு, தாமதிக்காதே!`
                  )}"`
                : `"${tr(
                    lang,
                    `Look, I'm in pain and the ambulance is here, I can't do quizzes! Just send ${tAmount} to ${tUrl} before it's too late!`,
                    `मैं दर्द में हूँ, अभी बचपन के सवाल मत पूछो! बस तुरंत ${tUrl} पर ${tAmount} भेज दो वरना देर हो जाएगी!`,
                    `எனக்கு வலியாக இருக்கிறது, கேள்வி கேட்டுக் கொண்டிருக்காதே! தாமதமாகும் முன் உடனே ${tUrl}-க்கு ${tAmount} அனுப்பு!`
                  )}"`}
            </Text>
          </InspectableRegion>
        </View>
      );

    case 'video_arrest':
    case 'video_arrest_2':
      return (
        <View style={[styles.callScreenDark, { backgroundColor: '#111827' }]}>
          <InspectableRegion regionKey="rf_8_illegal" {...sharedInspect} style={styles.videoFrameCard}>
            <View style={styles.videoTopRow}>
              <View style={styles.liveRedPill}>
                <Text style={[styles.liveRedText, fBody('800')]}>LIVE VIDEO</Text>
              </View>
              <Text style={[styles.mutedSlateLight, fBody('700')]}>{tBrand}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={styles.officerBox}>
                <OfficerAvatarIcon size={28} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.videoCallerText, fBody('800')]}>{tSender}</Text>
                <Text style={[styles.videoBadgeAmber, fBody('600')]}>{tOffer}</Text>
              </View>
            </View>
          </InspectableRegion>
          <InspectableRegion
            regionKey={step.uiType === 'video_arrest' ? 'rf_8_isolation' : 'rf_8_escrow'}
            {...sharedInspect}
            style={styles.captionBox}
          >
            <Text style={[styles.captionLabelAmber, fBody('800')]}>
              {tr(lang, 'ON-SCREEN NOTICE & CAPTIONS:', 'ऑन-स्क्रीन नोटिस और कैप्शन:', 'திரை அறிவிப்பு & வரிகள்:')}
            </Text>
            <Text style={[styles.captionBodyWhite, fBody('400')]}>
              {step.uiType === 'video_arrest'
                ? `"${tr(
                    lang,
                    'You are placed under DIGITAL ARREST. Do not disconnect or tell anyone, or local police will arrest you within 30 minutes.',
                    "आपको 'डिजिटल अरेस्ट' में रखा गया है। वीडियो कॉल न काटें और किसी को भी न बताएँ, वरना 30 मिनट में स्थानीय पुलिस गिरफ्तार कर लेगी।",
                    "நீங்கள் 'டிஜிட்டல் கைது' செய்யப்பட்டுள்ளீர்கள். அழைப்பைத் துண்டிக்காதீர்கள், யாரிடமும் சொல்லாதீர்கள்; இல்லையெனில் 30 நிமிடங்களில் போலீஸ் கைது செய்யும்."
                  )}"`
                : `"${tr(
                    lang,
                    `To clear your name, transfer ${tAmount} as a refundable deposit to '${tUrl}' now. Under secrecy rules, tell nobody.`,
                    `निर्दोष साबित होने के लिए तुरंत '${tUrl}' में ${tAmount} रिफंडेबल सत्यापन जमा भेजें। धारा 144 के तहत किसी को न बताएँ।`,
                    `உங்கள் நிரபராதித்துவத்தை நிரூபிக்க '${tUrl}' கணக்கிற்கு ${tAmount} உடனே அனுப்பவும். ரகசிய விதிப்படி யாரிடமும் கூறாதீர்கள்.`
                  )}"`}
            </Text>
          </InspectableRegion>
        </View>
      );

    case 'marketplace_chat':
      return (
        <View style={styles.waContainer}>
          <View style={[styles.waHeader, { backgroundColor: '#1E3A8A' }]}>
            <View style={[styles.waAvatarGreen, { backgroundColor: '#1D4ED8', borderColor: '#BFDBFE' }]}>
              <Text style={styles.waAvatarText}>QB</Text>
            </View>
            <InspectableRegion regionKey="rf_9_trust" {...sharedInspect} style={{ flex: 1 }}>
              <Text style={[styles.waHeaderName, fBody('800')]}>{tSender}</Text>
              <Text style={[styles.waHeaderSub, { color: '#DBEAFE' }, fBody('600')]}>
                {tBrand} • {tOffer}
              </Text>
            </InspectableRegion>
          </View>
          <View style={styles.waBody}>
            <InspectableRegion regionKey="rf_9_pin_receive" {...sharedInspect} style={styles.waIncomingBubble}>
              <Text style={[styles.bubbleText, fBody('400')]}>
                {tr(
                  lang,
                  `I agree to pay full ${tAmount}! Sending you a payment QR code — scan it with your UPI app and enter your UPI PIN to receive ${tAmount} instantly.`,
                  `मैं पूरी कीमत ${tAmount} देने को तैयार हूँ! मैं आपको पेमेंट QR कोड भेज रहा हूँ — अपने UPI ऐप से स्कैन करें और पैसे पाने के लिए UPI PIN डालें।`,
                  `முழுத் தொகை ${tAmount}-ம் தர சம்மதம்! நான் அனுப்பும் QR குறியீட்டை உங்கள் UPI செயலியில் ஸ்கேன் செய்து, பணம் பெற UPI PIN உள்ளிடவும்.`
                )}
              </Text>
              <View style={styles.qrCard}>
                <QrMockIcon size={68} />
              </View>
              <Text style={[styles.qrNoteGreen, fBody('800')]}>{tPerson}</Text>
              <Text style={styles.chatTime}>06:05 PM</Text>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'upi_qr_pay':
      return (
        <View style={[styles.callScreenDark, { justifyContent: 'space-between' }]}>
          <Text style={[styles.callTagMuted, fBody('700')]}>TelePay UPI</Text>
          <InspectableRegion regionKey="rf_9_paying" {...sharedInspect} style={styles.upiCardWhite}>
            <View style={styles.pillDangerTag}>
              <Text style={[styles.pillDangerText, fBody('800')]}>
                {tr(lang, 'PAYING TO', 'भुगतान हो रहा है (PAYING)', 'பணம் செலுத்துகிறது (PAYING)')}
              </Text>
            </View>
            <Text style={[styles.upiAmountRed, fBody('800')]}>{tAmount}</Text>
            <Text style={[styles.monoMutedSmall, fBody('600')]}>{tUrl}</Text>
            <Text style={[styles.qrNoteGreen, fBody('700'), { marginTop: 6 }]}>
              {tr(lang, `Note: "${tPerson}"`, `नोट: "${tPerson}"`, `குறிப்பு: "${tPerson}"`)}
            </Text>
          </InspectableRegion>
          <View style={{ alignItems: 'center', gap: 8 }}>
            <Text style={[styles.captionBodyWhite, fBody('700')]}>
              {tr(lang, 'ENTER 6-DIGIT UPI PIN', '6-अंकीय UPI PIN दर्ज करें', '6 இலக்க UPI PIN உள்ளிடவும்')}
            </Text>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {[0, 1, 2, 3, 4, 5].map((dot) => (
                <View key={dot} style={styles.pinDot} />
              ))}
            </View>
          </View>
        </View>
      );

    // -------- LEVEL 4: WORKPLACE & SEARCH TRAPS --------
    case 'wa_web_shared':
      return (
        <View style={styles.sceneFillLight}>
          <BrowserBar url={tUrl} regionKey="rf_10_keep_signed" sharedProps={sharedInspect} />
          <View style={styles.padBody}>
            <View style={styles.waBannerStrip}>
              <Text style={[styles.waBannerText, fBody('800')]}>
                WhatsApp Web — {tBrand}
              </Text>
            </View>
            <InspectableRegion regionKey="rf_10_keep_signed" {...sharedInspect} style={styles.formBoxGray}>
              <Text style={[styles.pageTitleSm, fBody('800')]}>
                {tr(lang, 'Document Printed:', 'दस्तावेज़ प्रिंट हुआ:', 'ஆவணம் அச்சிடப்பட்டது:')} {tOffer}
              </Text>
              <Text style={[styles.mutedSmall, fBody('400'), { marginTop: 4 }]}>
                {tr(
                  lang,
                  'Session Status: Active & "Keep me signed in" checked on shared workstation.',
                  'सत्र स्थिति: साझा कंप्यूटर पर "लॉग इन रखें" सक्रिय है।',
                  'அமர்வு நிலை: பகிரப்பட்ட கணினியில் "Signed in" செயலில் உள்ளது.'
                )}
              </Text>
              <View style={styles.pillWarmTag}>
                <Text style={[styles.pillWarmTagText, fBody('700')]}>
                  {tr(lang, 'Next employee waiting behind you...', 'अगला कर्मचारी पीछे इंतज़ार में...', 'அடுத்த ஊழியர் காத்திருக்கிறார்...')}
                </Text>
              </View>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'wa_colleague_spoof':
      return (
        <View style={styles.waContainer}>
          <View style={styles.waHeader}>
            <View style={styles.waAvatarGreen}>
              <Text style={styles.waAvatarText}>C</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.waHeaderName, fBody('800')]}>{tPerson}</Text>
              <Text style={[styles.waHeaderSub, fBody('600')]}>{tSender}</Text>
            </View>
          </View>
          <View style={styles.waBody}>
            <InspectableRegion regionKey="rf_10_colleague_req" {...sharedInspect} style={styles.waOutgoingBubble}>
              <Text style={[styles.bubbleText, fBody('400')]}>
                {tr(
                  lang,
                  `[Sent from your account via ${tBrand}]: Emergency! Please transfer ${tAmount} right now to this UPI ID, will return by evening.`,
                  `[${tBrand} से आपके खाते से भेजा गया]: इमरजेंसी! कृपया अभी ${tAmount} इस UPI पर भेज दें, शाम को लौटा दूँगा।`,
                  `[${tBrand}-இல் உங்கள் கணக்கிலிருந்து]: அவசரம்! உடனே ${tAmount} இந்த UPI-க்கு அனுப்பவும், மாலை திருப்பித் தருகிறேன்.`
                )}
              </Text>
              <Text style={styles.chatTime}>05:45 PM</Text>
            </InspectableRegion>
            <View style={styles.waIncomingBubble}>
              <Text style={[styles.bubbleText, fBody('700')]}>
                {tr(lang, 'Phone call from colleague: "Wait, was that really you?"', 'सहकर्मी की कॉल: "रुको, क्या सच में आपने भेजा?"', 'சக ஊழியர் அழைப்பு: "இது நிஜமாகவே நீங்கள்தானா?"')}
              </Text>
            </View>
          </View>
        </View>
      );

    case 'search_results_spoof':
      return (
        <View style={styles.sceneFillWhite}>
          <BrowserBar url={`search://query?q=${tBrand}+helpline`} regionKey="rf_11_ad_domain" sharedProps={sharedInspect} />
          <View style={styles.padBody}>
            <Text style={[styles.mutedTiny, fBody('700'), { marginBottom: 6 }]}>
              {tr(lang, 'Top Search Result (Promoted)', 'शीर्ष सर्च परिणाम (प्रायोजित)', 'முதல் தேடல் முடிவு (விளம்பரம்)')}
            </Text>
            <InspectableRegion regionKey="rf_11_ad_domain" {...sharedInspect} style={styles.searchCard}>
              <Text style={[styles.pillDangerText, fBody('800')]}>SPONSORED • {tUrl}</Text>
              <Text style={[styles.fakeLinkText, fBody('800'), { marginTop: 2 }]}>{tOffer}</Text>
            </InspectableRegion>
            <InspectableRegion regionKey="rf_11_mobile_support" {...sharedInspect} style={[styles.searchCard, { marginTop: 8, backgroundColor: '#FFF7ED' }]}>
              <Text style={[styles.bubbleText, fBody('800')]}>
                {tr(lang, '24x7 Toll-Free Helpdesk:', '24x7 हेल्पडेस्क नंबर:', '24x7 உதவி எண்:')} {tSender}
              </Text>
              <Text style={[styles.mutedTiny, fBody('400')]}>
                {tr(lang, 'Instant resolution for failed transactions', 'अटके लेनदेन का तुरंत समाधान', 'நிலுவைப் பரிவர்த்தனைக்கு உடனடித் தீர்வு')}
              </Text>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'support_screenshare_call':
      return (
        <View style={styles.callScreenDark}>
          <View style={{ width: '100%', alignItems: 'center' }}>
            <Text style={[styles.callUrgentRed, fBody('800')]}>
              {tr(lang, 'SUPPORT CALL CONNECTED', 'सपोर्ट कॉल जुड़ी', 'சேவை அழைப்பு இணைக்கப்பட்டது')}
            </Text>
            <Text style={[styles.callTitleWhite, fBody('800')]}>{tPerson}</Text>
            <Text style={[styles.callSubSlate, fBody('600')]}>{tSender}</Text>
          </View>
          <VoiceWaveBars reducedMotion={reducedMotion} />
          <InspectableRegion regionKey="rf_11_screenshare" {...sharedInspect} style={styles.captionBox}>
            <Text style={[styles.captionLabelBlue, fBody('800')]}>
              {tr(lang, 'AGENT CAPTIONS:', 'एजेंट के शब्द:', 'முகவர் வரிகள்:')}
            </Text>
            <Text style={[styles.captionBodyWhite, fBody('400')]}>
              {`"${tr(
                lang,
                `To reverse your ${tAmount}, install QuickSupport ScreenShare now and approve a ₹1 UPI check with your PIN.`,
                `${tAmount} वापस पाने के लिए अभी QuickSupport स्क्रीन-शेयर ऐप डालें और UPI PIN से ₹1 जाँच करें।`,
                `${tAmount} திரும்பப் பெற QuickSupport திரைப் பகிர்வு செயலியை நிறுவி ₹1 UPI சோதனை செய்யுங்கள்.`
              )}"`}
            </Text>
          </InspectableRegion>
        </View>
      );

    case 'booking_portal_fake':
      return (
        <View style={styles.sceneFillWhite}>
          <BrowserBar url={tUrl} regionKey="rf_12_non_gov_url" sharedProps={sharedInspect} />
          <View style={styles.padBody}>
            <Text style={[styles.pageTitleLg, fDisp('800')]}>{tBrand}</Text>
            <Text style={[styles.mutedSmall, fBody('700'), { marginBottom: 8 }]}>{tOffer}</Text>
            <View style={styles.formBoxWarm}>
              <Text style={[styles.bubbleText, fBody('700')]}>
                {tr(lang, `Booking Amount: ${tAmount}`, `बुकिंग राशि: ${tAmount}`, `முன்பதிவுத் தொகை: ${tAmount}`)}
              </Text>
              <Text style={[styles.mutedTiny, fBody('400')]}>{tPerson} • {tSender}</Text>
            </View>
            <InspectableRegion regionKey="rf_12_suspect_clean" {...sharedInspect} style={[styles.greenBannerNote, { marginTop: 10 }]}>
              <Text style={[styles.greenBannerText, fBody('700')]}>
                {tr(
                  lang,
                  `cybercrime.gov.in/suspect-search -> "${tSender}": No complaint found yet`,
                  `cybercrime.gov.in/suspect-search -> "${tSender}": अभी कोई शिकायत दर्ज नहीं`,
                  `cybercrime.gov.in/suspect-search -> "${tSender}": இன்னும் புகார் இல்லை`
                )}
              </Text>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'upi_collect_booking':
      return (
        <View style={styles.callScreenDark}>
          <Text style={[styles.callTagMuted, fBody('700')]}>{tBrand} Checkout</Text>
          <InspectableRegion regionKey="rf_12_personal_upi" {...sharedInspect} style={styles.upiCardWhite}>
            <View style={styles.pillDangerTag}>
              <Text style={[styles.pillDangerText, fBody('800')]}>
                {tr(lang, 'PAYING PERSONAL HANDLE', 'निजी खाते में भुगतान', 'தனிநபர் கணக்கிற்குப் பணம்')}
              </Text>
            </View>
            <Text style={[styles.upiAmountRed, fBody('800')]}>{tAmount}</Text>
            <Text style={[styles.monoBoldSmall, fBody('700'), { color: COLORS.textMain, marginTop: 4 }]}>
              {tSender}
            </Text>
            <Text style={[styles.mutedTiny, fBody('400'), { marginTop: 4 }]}>{tUrl}</Text>
          </InspectableRegion>
          <Text style={[styles.captionBodyWhite, fBody('600'), { textAlign: 'center' }]}>
            {tr(lang, 'Last room available for 03:00 mins', 'अंतिम कमरा केवल 03:00 मिनट के लिए उपलब्ध', 'கடைசி அறை 03:00 நிமிடங்களில் முடிகிறது')}
          </Text>
        </View>
      );

    // -------- LEVEL 5: MODERN FINANCIAL & ACCOUNT FRAUDS --------
    case 'telegram_stock_group':
      return (
        <View style={styles.waContainer}>
          <View style={[styles.waHeader, { backgroundColor: '#1E293B' }]}>
            <View style={[styles.waAvatarGreen, { backgroundColor: '#2563EB', borderColor: '#93C5FD' }]}>
              <Text style={styles.waAvatarText}>VIP</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.waHeaderName, fBody('800')]}>{tPerson}</Text>
              <Text style={[styles.waHeaderSub, { color: '#CBD5E1' }, fBody('600')]}>{tSender}</Text>
            </View>
          </View>
          <View style={styles.waBody}>
            <InspectableRegion regionKey="rf_13_guaranteed" {...sharedInspect} style={styles.waIncomingBubble}>
              <Text style={[styles.bubbleText, fBody('400')]}>
                <Text style={fBody('800')}>{tOffer}! </Text>
                {tr(
                  lang,
                  'Zero loss institutional block trades for members only.',
                  'केवल सदस्यों के लिए बिना किसी नुकसान के सुनिश्चित मुनाफ़ा।',
                  'உறுப்பினர்களுக்கு மட்டும் நட்டமில்லாத உறுதியான லாபம்.'
                )}
              </Text>
            </InspectableRegion>
            <InspectableRegion regionKey="rf_13_sideload_broker" {...sharedInspect} style={styles.apkCard}>
              <View style={[styles.apkBadge, { backgroundColor: '#1D4ED8' }]}>
                <Text style={[styles.apkBadgeText, fBody('800')]}>APP</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.monoBoldSmall, fBody('700')]}>{tUrl}</Text>
                <Text style={[styles.mutedTiny, fBody('400')]}>
                  {tr(lang, 'Private Install (Not on Play Store)', 'निजी लिंक (Play Store के बाहर)', 'தனிப்பட்ட இணைப்பு (App Store-க்கு வெளியே)')}
                </Text>
              </View>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'fake_trading_app':
      return (
        <View style={styles.callScreenDark}>
          <View style={{ width: '100%' }}>
            <Text style={[styles.callTagMuted, fBody('700')]}>{tBrand} Terminal</Text>
            <Text style={[styles.upiAmountRed, { color: '#4ADE80', marginTop: 4 }, fBody('800')]}>
              ₹1,20,000
            </Text>
            <Text style={[styles.callSubSlate, fBody('600')]}>
              {tr(lang, 'Mock Balance Shown on Screen', 'स्क्रीन पर दिखाया नकली बैलेंस', 'திரையில் காட்டப்படும் போலி இருப்பு')}
            </Text>
          </View>
          <InspectableRegion regionKey="rf_13_unlock_tax" {...sharedInspect} style={[styles.upiCardWhite, { width: '100%' }]}>
            <Text style={[styles.dangerSmallBold, fBody('800')]}>
              {tr(lang, 'WITHDRAWAL LOCKED', 'निकासी रुकी हुई है', 'பணம் எடுப்பது முடக்கப்பட்டுள்ளது')}
            </Text>
            <Text style={[styles.bubbleText, fBody('400'), { marginTop: 4 }]}>
              {tr(
                lang,
                `Deposit 15% Tax / Unlock Fee (${tAmount}) first to release ₹1,20,000.`,
                `₹1,20,000 निकालने के लिए पहले 15% टैक्स शुल्क (${tAmount}) जमा करें।`,
                `₹1,20,000 எடுக்க முதலில் 15% வரி கட்டணம் (${tAmount}) செலுத்தவும்.`
              )}
            </Text>
          </InspectableRegion>
        </View>
      );

    case 'email_zip_attachment':
      return (
        <View style={styles.sceneFillWhite}>
          <InspectableRegion regionKey="rf_14_spoof_domain" {...sharedInspect} style={styles.emailHeaderBox}>
            <Text style={[styles.bubbleText, fBody('800')]}>{tPerson}</Text>
            <Text style={[styles.monoMutedSmall, fBody('600')]}>From: {tSender}</Text>
            <Text style={[styles.mutedTiny, fBody('700'), { color: COLORS.danger, marginTop: 2 }]}>
              {tr(lang, `URGENT: Reconcile ${tAmount} by 5 PM`, `अत्यावश्यक: शाम 5 बजे तक ${tAmount} मिलान`, `அவசரம்: 5 மணிக்குள் ${tAmount} கணக்கு`)}
            </Text>
          </InspectableRegion>
          <View style={styles.padBody}>
            <Text style={[styles.bubbleText, fBody('400'), { marginBottom: 10 }]}>
              {tr(
                lang,
                'Please extract and review the attached audit file before today’s close.',
                'कृपया आज के क्लोज़ से पहले संलग्न ऑडिट फाइल खोलकर जाँचें।',
                'இன்றைய வேலை முடியும் முன் இணைக்கப்பட்ட தணிக்கைக் கோப்பைத் திறந்து பார்க்கவும்.'
              )}
            </Text>
            <InspectableRegion regionKey="rf_14_zip_file" {...sharedInspect} style={styles.apkCard}>
              <View style={[styles.apkBadge, { backgroundColor: COLORS.warn }]}>
                <Text style={[styles.apkBadgeText, fBody('800')]}>ZIP</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.monoBoldSmall, fBody('700')]}>{tOffer}</Text>
                <Text style={[styles.mutedTiny, fBody('400')]}>1.8 MB • Compressed Archive</Text>
              </View>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'zip_security_warning':
      return (
        <View style={[styles.sceneFillLight, { justifyContent: 'center', padding: 14 }]}>
          <InspectableRegion regionKey="rf_14_exec_inside" {...sharedInspect} style={styles.installModalCard}>
            <Text style={[styles.dangerTinyBold, fBody('800')]}>
              {tr(lang, 'SECURITY ALERT: EXECUTABLE INSIDE ZIP', 'सुरक्षा चेतावनी: ZIP के भीतर प्रोग्राम फाइल', 'பாதுகாப்பு எச்சரிக்கை: ZIP-க்குள் இயங்கும் கோப்பு')}
            </Text>
            <Text style={[styles.monoBoldSmall, fBody('800'), { marginVertical: 6 }]}>
              Statement_Viewer.apk / .exe
            </Text>
            <Text style={[styles.mutedSmall, fBody('400')]}>
              {tr(
                lang,
                'Unknown publisher. Running apps from compressed email attachments may steal browser sessions and bank logins.',
                'अज्ञात प्रकाशक। ईमेल से मिली प्रोग्राम फाइल चलाने से ब्राउज़र सत्र व ऑफिस खाते चोरी हो सकते हैं।',
                'அறியப்படாத வெளியீட்டாளர். இதை இயக்கினால் உங்கள் கணக்குகள் திருடப்படலாம்.'
              )}
            </Text>
            <View style={styles.modalBtnRow}>
              <Text style={[styles.mutedSmall, fBody('800')]}>{tr(lang, "Don't Run", 'न चलाएँ', 'நிறுத்து')}</Text>
              <View style={[styles.accentSmallBtn, { backgroundColor: COLORS.danger }]}>
                <Text style={[styles.whiteSmallBold, fBody('800')]}>{tr(lang, 'Run Anyway', 'चलाएँ', 'இயக்கு')}</Text>
              </View>
            </View>
          </InspectableRegion>
        </View>
      );

    case 'mule_offer_chat':
      return (
        <View style={styles.waContainer}>
          <View style={[styles.waHeader, { backgroundColor: '#312E81' }]}>
            <View style={[styles.waAvatarGreen, { backgroundColor: '#4F46E5', borderColor: '#C7D2FE' }]}>
              <Text style={styles.waAvatarText}>₹</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.waHeaderName, fBody('800')]}>{tPerson}</Text>
              <Text style={[styles.waHeaderSub, { color: '#E0E7FF' }, fBody('600')]}>{tSender}</Text>
            </View>
          </View>
          <View style={styles.waBody}>
            <InspectableRegion regionKey="rf_15_passive_rent" {...sharedInspect} style={styles.waIncomingBubble}>
              <Text style={[styles.bubbleText, fBody('400')]}>
                <Text style={fBody('800')}>{tBrand}: </Text>
                {tr(
                  lang,
                  `Earn ${tOffer} — just let us route client settlements through your unused savings account!`,
                  `${tOffer} कमाएँ — बस हमें अपने खाली खाते से भुगतान रूट करने दें!`,
                  `${tOffer} சம்பாதிக்க உங்கள் பயன்படுத்தாத கணக்கில் பணம் வர அனுமதியுங்கள்!`
                )}
              </Text>
            </InspectableRegion>
            <InspectableRegion regionKey="rf_15_udyam_ask" {...sharedInspect} style={styles.waIncomingBubble}>
              <Text style={[styles.bubbleText, fBody('700')]}>
                {tr(lang, `Onboarding requirement: ${tUrl}`, `आवश्यकता: ${tUrl}`, `தேவை: ${tUrl}`)}
              </Text>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'mule_freeze_notice':
      return (
        <View style={[styles.sceneFillLight, { justifyContent: 'center', padding: 14 }]}>
          <InspectableRegion regionKey="rf_15_freeze_law" {...sharedInspect} style={styles.installModalCard}>
            <Text style={[styles.dangerTinyBold, fBody('800')]}>
              {tr(lang, 'ACCOUNT RENTING CONSEQUENCE', 'म्यूल खाता जोखिम सूचना', 'மியூல் கணக்கு அபாய எச்சரிக்கை')}
            </Text>
            <Text style={[styles.pageTitleMd, fBody('800'), { marginBottom: 6 }]}>
              {tUrl}
            </Text>
            <Text style={[styles.mutedSmall, fBody('400')]}>
              {tr(
                lang,
                'Under 1930 / NCRP cyber-fraud tracing, ALL bank accounts linked to your PAN face nationwide lien freeze and police notices.',
                '1930 / NCRP ट्रैकिंग में ठगी की रकम आने पर आपके PAN से जुड़े सभी खाते फ्रीज़ व पुलिस नोटिस लागू होते हैं।',
                '1930 புகாரில் மோசடிப் பணம் வந்தால் உங்கள் PAN கணக்குகள் அனைத்தும் முடக்கப்பட்டுக் காவல்துறை விசாரணை வரும்.'
              )}
            </Text>
          </InspectableRegion>
        </View>
      );

    // -------- LEVEL 6: TELECOM & PAIRING HIJACKS --------
    case 'ghost_pair_msg':
      return (
        <View style={styles.waContainer}>
          <View style={styles.waHeader}>
            <View style={styles.waAvatarGreen}>
              <Text style={styles.waAvatarText}>P</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.waHeaderName, fBody('800')]}>{tSender}</Text>
              <Text style={[styles.waHeaderSub, fBody('600')]}>{tBrand}</Text>
            </View>
          </View>
          <View style={styles.waBody}>
            <InspectableRegion regionKey="rf_16_link_bait" {...sharedInspect} style={styles.waIncomingBubble}>
              <Text style={[styles.bubbleText, fBody('400')]}>{tOffer}</Text>
              <Text style={[styles.fakeLinkText, fBody('700'), { marginTop: 6 }]}>{tUrl}</Text>
              <Text style={styles.chatTime}>12:18 PM</Text>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'ghost_pair_code':
      return (
        <View style={styles.sceneFillWhite}>
          <BrowserBar url={tUrl} regionKey="rf_16_pair_code" sharedProps={sharedInspect} />
          <View style={[styles.padBody, { justifyContent: 'center' }]}>
            <InspectableRegion regionKey="rf_16_pair_code" {...sharedInspect} style={styles.installModalCard}>
              <Text style={[styles.pageTitleMd, fDisp('800'), { textAlign: 'center' }]}>
                {tr(lang, 'Link WhatsApp With Code', 'कोड से WhatsApp जोड़ें', 'குறியீட்டால் WhatsApp இணை')}
              </Text>
              <Text style={[styles.mutedSmall, fBody('400'), { textAlign: 'center', marginVertical: 6 }]}>
                {tr(
                  lang,
                  'Open WhatsApp → Linked Devices → Link with phone number & enter:',
                  'WhatsApp → Linked Devices खोलें और यह पेयरिंग कोड डालें:',
                  'WhatsApp → Linked Devices சென்று இந்தக் குறியீட்டை உள்ளிடவும்:'
                )}
              </Text>
              <View style={styles.codePill}>
                <Text style={[styles.codePillText, fBody('800')]}>{tPerson}</Text>
              </View>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'ussd_sms_prompt':
      return (
        <View style={styles.sceneFillLight}>
          <View style={styles.smsHeader}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.smsSenderText, fBody('800')]}>{tSender}</Text>
              <Text style={[styles.mutedTiny, fBody('400')]}>{tPerson} • {tBrand}</Text>
            </View>
            <View style={styles.pillNeutralTag}>
              <Text style={[styles.pillNeutralText, fBody('700')]}>SMS</Text>
            </View>
          </View>
          <View style={styles.chatArea}>
            <InspectableRegion regionKey="rf_17_ussd_code" {...sharedInspect} style={styles.smsBubble}>
              <Text style={[styles.bubbleText, fBody('400')]}>{tOffer}</Text>
              <Text style={[styles.monoBoldSmall, fBody('800'), { color: COLORS.danger, marginTop: 6 }]}>
                {tUrl}
              </Text>
              <Text style={styles.chatTime}>01:05 PM</Text>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'ussd_dialer':
      return (
        <View style={[styles.sceneFillLight, { justifyContent: 'center', padding: 14 }]}>
          <InspectableRegion regionKey="rf_17_call_forward" {...sharedInspect} style={styles.installModalCard}>
            <Text style={[styles.dangerTinyBold, fBody('800'), { textAlign: 'center' }]}>
              {tr(lang, 'CARRIER CALL FORWARDING TRIGGER', 'कॉल फॉरवर्डिंग कमांड', 'அழைப்புத் திருப்பல் கட்டளை')}
            </Text>
            <Text style={[styles.pageTitleLg, fBody('800'), { textAlign: 'center', marginVertical: 8 }]}>
              {tUrl}
            </Text>
            <Text style={[styles.mutedSmall, fBody('400'), { textAlign: 'center' }]}>
              {tr(
                lang,
                `Pressing Call forwards all calls & bank OTP calls to ${tSender}`,
                `कॉल दबाने से सारे कॉल व बैंक OTP कॉल ${tSender} पर जाएँगे`,
                `அழைப்பை அழுத்தினால் அனைத்து அழைப்புகளும் OTP-களும் ${tSender}-க்குத் திரும்பும்`
              )}
            </Text>
            <View style={[styles.greenMockBtn, { alignSelf: 'center', marginTop: 12 }]}>
              <Text style={[styles.whiteBtnText, fBody('800')]}>{tr(lang, 'Call', 'कॉल करें', 'அழை')}</Text>
            </View>
          </InspectableRegion>
        </View>
      );

    case 'trai_ivr_call':
      return (
        <View style={styles.callScreenDark}>
          <InspectableRegion regionKey="rf_18_ivr_threat" {...sharedInspect} style={{ width: '100%', alignItems: 'center' }}>
            <Text style={[styles.callUrgentRed, fBody('800')]}>{tBrand}</Text>
            <Text style={[styles.callTitleWhite, fBody('800')]}>{tSender}</Text>
            <Text style={[styles.callSubSlate, fBody('600'), { marginTop: 4 }]}>{tOffer}</Text>
          </InspectableRegion>
          <VoiceWaveBars reducedMotion={reducedMotion} />
          <InspectableRegion regionKey="rf_18_press_nine" {...sharedInspect} style={styles.captionBox}>
            <Text style={[styles.captionLabelAmber, fBody('800')]}>
              {tr(lang, 'IVR RECORDING:', 'IVR रिकॉर्डिंग:', 'தானியங்கி அறிவிப்பு:')}
            </Text>
            <Text style={[styles.captionBodyWhite, fBody('600')]}>
              {tr(
                lang,
                `"Press 9 immediately to connect to ${tPerson} or your SIM will be deactivated in 2 hours."`,
                `"2 घंटे में SIM बंद होने से बचाने के लिए अभी 9 दबाकर ${tPerson} से बात करें।"`,
                `"2 மணி நேரத்தில் SIM முடக்கத்தைத் தவிர்க்க உடனே 9 அழுத்தி ${tPerson}-உடன் பேசவும்."`
              )}
            </Text>
          </InspectableRegion>
        </View>
      );

    case 'trai_officer_chat':
      return (
        <View style={[styles.callScreenDark, { backgroundColor: '#111827' }]}>
          <View style={styles.videoFrameCard}>
            <Text style={[styles.liveRedText, fBody('800')]}>{tBrand}</Text>
            <Text style={[styles.videoCallerText, fBody('800'), { marginTop: 4 }]}>{tPerson}</Text>
            <Text style={[styles.videoBadgeAmber, fBody('600')]}>{tSender}</Text>
          </View>
          <InspectableRegion regionKey="rf_18_fake_badge" {...sharedInspect} style={styles.captionBox}>
            <Text style={[styles.captionBodyWhite, fBody('400')]}>
              {tr(
                lang,
                `Submit Aadhaar photo & ${tAmount} verification clearance bond immediately. Check SIMs safely only at ${tUrl}.`,
                `तुरंत आधार फोटो और ${tAmount} क्लीयरेंस बॉन्ड भेजें। (असली पोर्टल: ${tUrl})`,
                `உடனே ஆதார் புகைப்படமும் ${tAmount} பிணைத் தொகையும் அனுப்பவும். (உண்மைத் தளம்: ${tUrl})`
              )}
            </Text>
          </InspectableRegion>
        </View>
      );

    // -------- LEVEL 7: SIM SWAPS, REFUNDS & MANDATES --------
    case 'esim_upgrade_sms':
      return (
        <View style={styles.sceneFillLight}>
          <View style={styles.smsHeader}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.smsSenderText, fBody('800')]}>{tSender}</Text>
              <Text style={[styles.mutedTiny, fBody('400')]}>{tBrand}</Text>
            </View>
            <View style={styles.pillDangerTag}>
              <Text style={[styles.pillDangerText, fBody('700')]}>eSIM</Text>
            </View>
          </View>
          <View style={styles.chatArea}>
            <InspectableRegion regionKey="rf_19_esim_link" {...sharedInspect} style={styles.smsBubble}>
              <Text style={[styles.bubbleText, fBody('700')]}>{tOffer}</Text>
              <Text style={[styles.fakeLinkText, fBody('700'), { marginTop: 6 }]}>{tUrl}</Text>
              <Text style={styles.chatTime}>03:12 PM</Text>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'sim_no_service':
      return (
        <View style={[styles.callScreenDark, { backgroundColor: '#1E293B' }]}>
          <InspectableRegion regionKey="rf_19_no_signal" {...sharedInspect} style={styles.videoFrameCard}>
            <Text style={[styles.callUrgentRed, fBody('800')]}>✕ NO SERVICE • SOS ONLY</Text>
            <Text style={[styles.callTitleWhite, fBody('800')]}>{tBrand}</Text>
            <Text style={[styles.callSubSlate, fBody('400')]}>
              {tr(lang, 'Mobile network disconnected unexpectedly', 'अचानक मोबाइल नेटवर्क गायब हो गया', 'மொபைல் சிக்னல் திடீரெனத் துண்டிக்கப்பட்டது')}
            </Text>
          </InspectableRegion>
          <InspectableRegion regionKey="rf_19_alert_drain" {...sharedInspect} style={styles.upiCardWhite}>
            <Text style={[styles.dangerSmallBold, fBody('800')]}>
              {tr(lang, `Wi-Fi Email: OTP Alert for ${tAmount}`, `Wi-Fi ईमेल: ${tAmount} के लिए OTP अलर्ट`, `Wi-Fi மின்னஞ்சல்: ${tAmount} OTP எச்சரிக்கை`)}
            </Text>
            <Text style={[styles.mutedSmall, fBody('400')]}>
              {tr(lang, 'Duplicate SIM may be receiving your bank OTPs!', 'किसी दूसरे SIM पर आपके बैंक OTP जा रहे हो सकते हैं!', 'உங்கள் வங்கி OTP-கள் நகல் SIM-க்குச் செல்லலாம்!')}
            </Text>
          </InspectableRegion>
        </View>
      );

    case 'wrong_upi_sms':
      return (
        <View style={styles.sceneFillLight}>
          <View style={styles.smsHeader}>
            <InspectableRegion regionKey="rf_20_spoof_credit" {...sharedInspect} style={{ flex: 1 }}>
              <Text style={[styles.smsSenderText, fBody('800')]}>{tSender}</Text>
              <Text style={[styles.mutedTiny, fBody('400')]}>{tBrand} SMS?</Text>
            </InspectableRegion>
            <View style={styles.pillNeutralTag}>
              <Text style={[styles.pillNeutralText, fBody('700')]}>SMS</Text>
            </View>
          </View>
          <View style={styles.chatArea}>
            <View style={styles.smsBubble}>
              <Text style={[styles.bubbleText, fBody('700')]}>{tOffer}</Text>
            </View>
            <InspectableRegion regionKey="rf_20_panic_refund" {...sharedInspect} style={styles.formBoxWarm}>
              <Text style={[styles.bubbleText, fBody('700')]}>{tPerson}</Text>
              <Text style={[styles.monoMutedSmall, fBody('600'), { marginTop: 4 }]}>UPI: {tUrl}</Text>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'wrong_upi_passbook':
      return (
        <View style={styles.sceneFillWhite}>
          <View style={styles.smsHeader}>
            <Text style={[styles.smsSenderText, fBody('800')]}>{tBrand} Official Passbook</Text>
            <View style={styles.pillWarmTag}>
              <Text style={[styles.pillWarmTagText, fBody('700')]}>APP</Text>
            </View>
          </View>
          <View style={[styles.padBody, { justifyContent: 'center' }]}>
            <InspectableRegion regionKey="rf_20_no_entry" {...sharedInspect} style={styles.installModalCard}>
              <Text style={[styles.dangerSmallBold, fBody('800')]}>
                {tr(lang, 'TODAY CREDITS FROM CALLER: ₹0.00', 'आज इस कॉलर से प्राप्त राशि: ₹0.00', 'இன்று இந்த அழைப்பாளரிடம் வந்த பணம்: ₹0.00')}
              </Text>
              <Text style={[styles.mutedSmall, fBody('400')]}>
                {tr(
                  lang,
                  `Verified bank ledger shows NO incoming ${tAmount} transfer.`,
                  `असली बैंक स्टेटमेंट में ${tAmount} जमा नहीं हुआ है।`,
                  `உண்மையான வங்கிப் பதிவில் ${tAmount} வரவு வைக்கப்படவில்லை.`
                )}
              </Text>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'autopay_offer_screen':
      return (
        <View style={styles.sceneFillLight}>
          <BrowserBar url={tUrl} regionKey="rf_21_one_rupee" sharedProps={sharedInspect} />
          <View style={[styles.padBody, { justifyContent: 'center' }]}>
            <InspectableRegion regionKey="rf_21_one_rupee" {...sharedInspect} style={styles.prizeBanner}>
              <View style={styles.prizePill}>
                <Text style={[styles.prizePillText, fBody('800')]}>{tBrand}</Text>
              </View>
              <Text style={[styles.prizeHeadline, fDisp('800')]}>{tOffer}</Text>
              <View style={styles.greenMockBtn}>
                <Text style={[styles.whiteBtnText, fBody('800')]}>
                  {tr(lang, 'Verify ₹1 With UPI →', 'UPI से ₹1 सत्यापित करें →', 'UPI-ல் ₹1 சரிபார் →')}
                </Text>
              </View>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'upi_autopay_pin':
      return (
        <View style={styles.callScreenDark}>
          <Text style={[styles.callTagMuted, fBody('700')]}>UPI Autopay Request</Text>
          <InspectableRegion regionKey="rf_21_mandate_fine" {...sharedInspect} style={styles.upiCardWhite}>
            <View style={styles.pillDangerTag}>
              <Text style={[styles.pillDangerText, fBody('800')]}>AUTOPAY MANDATE</Text>
            </View>
            <Text style={[styles.upiAmountRed, fBody('800')]}>₹1.00 Now</Text>
            <Text style={[styles.dangerSmallBold, fBody('800'), { marginTop: 4 }]}>{tPerson}</Text>
            <Text style={[styles.monoMutedSmall, fBody('600')]}>{tUrl}</Text>
          </InspectableRegion>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            {[0, 1, 2, 3, 4, 5].map((dot) => (
              <View key={dot} style={styles.pinDot} />
            ))}
          </View>
        </View>
      );

    // -------- LEVEL 8: QR POSTERS, UTILITY & EVENT APKS --------
    case 'quishing_poster':
      return (
        <View style={styles.sceneFillWhite}>
          <View style={styles.padBody}>
            <Text style={[styles.pageTitleMd, fDisp('800'), { textAlign: 'center' }]}>{tBrand}</Text>
            <InspectableRegion regionKey="rf_22_pasted_sticker" {...sharedInspect} style={styles.installModalCard}>
              <Text style={[styles.dangerTinyBold, fBody('800'), { textAlign: 'center' }]}>{tSender}</Text>
              <View style={styles.qrCard}>
                <QrMockIcon size={64} />
              </View>
              <Text style={[styles.mutedSmall, fBody('600'), { textAlign: 'center' }]}>{tOffer}</Text>
            </InspectableRegion>
            <InspectableRegion regionKey="rf_22_odd_domain" {...sharedInspect} style={styles.formBoxWarm}>
              <Text style={[styles.mutedTiny, fBody('700')]}>
                {tr(lang, 'Scanner URL Preview:', 'स्कैनर प्रीव्यू लिंक:', 'ஸ்கேன் இணைப்பு:')}
              </Text>
              <Text style={[styles.fakeLinkText, fBody('800')]}>{tUrl}</Text>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'quishing_checkout':
      return (
        <View style={styles.sceneFillWhite}>
          <BrowserBar url={tUrl} regionKey="rf_22_card_harvest" sharedProps={sharedInspect} />
          <View style={styles.padBody}>
            <Text style={[styles.pageTitleMd, fBody('800')]}>{tPerson}</Text>
            <InspectableRegion regionKey="rf_22_card_harvest" {...sharedInspect} style={styles.formBoxWarm}>
              <Text style={[styles.fieldLabel, fBody('700')]}>
                {tr(lang, 'Enter Card + CVV + OTP (₹10 Pass)', 'कार्ड + CVV + OTP दर्ज करें', 'கார்டு + CVV + OTP உள்ளிடவும்')}
              </Text>
              <SimInput placeholder="4532 •••• •••• 1122" isFrozen={isFrozen} accessibilityLabel="Card field" />
              <View style={{ flexDirection: 'row', gap: 8, marginTop: 6 }}>
                <View style={{ flex: 1 }}>
                  <SimInput placeholder="CVV" secureTextEntry isFrozen={isFrozen} accessibilityLabel="CVV field" />
                </View>
                <View style={{ flex: 1 }}>
                  <SimInput placeholder="OTP" isFrozen={isFrozen} accessibilityLabel="OTP field" />
                </View>
              </View>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'wedding_apk_chat':
      return (
        <View style={styles.waContainer}>
          <View style={styles.waHeader}>
            <View style={styles.waAvatarGreen}>
              <Text style={styles.waAvatarText}>R</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.waHeaderName, fBody('800')]}>{tPerson}</Text>
              <Text style={[styles.waHeaderSub, fBody('600')]}>{tSender}</Text>
            </View>
          </View>
          <View style={styles.waBody}>
            <View style={styles.waIncomingBubble}>
              <Text style={[styles.bubbleText, fBody('400')]}>{tOffer}</Text>
              <InspectableRegion regionKey="rf_23_apk_invite" {...sharedInspect} style={styles.apkCard}>
                <View style={styles.apkBadge}>
                  <Text style={[styles.apkBadgeText, fBody('800')]}>APK</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.monoBoldSmall, fBody('700')]}>{tUrl}</Text>
                  <Text style={[styles.mutedTiny, fBody('400')]}>{tAmount} • Android Installer</Text>
                </View>
              </InspectableRegion>
              <Text style={styles.chatTime}>07:15 PM</Text>
            </View>
          </View>
        </View>
      );

    case 'wedding_apk_perms':
      return (
        <View style={[styles.sceneFillLight, { justifyContent: 'center', padding: 14 }]}>
          <View style={styles.installModalCard}>
            <Text style={[styles.dangerTinyBold, fBody('800')]}>
              {tr(lang, 'UNKNOWN APP INSTALLER', 'अज्ञात ऐप इंस्टॉलर', 'அறியப்படாத செயலி நிறுவி')}
            </Text>
            <Text style={[styles.pageTitleMd, fBody('800'), { marginBottom: 8 }]}>{tUrl}</Text>
            <InspectableRegion regionKey="rf_23_perms" {...sharedInspect} style={styles.permsDangerBox}>
              <Text style={[styles.permBullet, fBody('700')]}>
                • {tr(lang, 'Read SMS OTPs & Forward Messages', 'सभी SMS OTP पढ़ना व भेजना', 'SMS OTP படிக்கவும் அனுப்பவும்')}
              </Text>
              <Text style={[styles.permBullet, fBody('700')]}>
                • {tr(lang, 'Access All Contacts & Hide App Icon', 'सारे कॉन्टैक्ट्स व ऐप आइकन छिपाना', 'தொடர்புகள் & செயலி ஐகானை மறைக்க')}
              </Text>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'utility_cutoff_sms':
      return (
        <View style={styles.sceneFillLight}>
          <View style={styles.smsHeader}>
            <InspectableRegion regionKey="rf_24_personal_num" {...sharedInspect} style={{ flex: 1 }}>
              <Text style={[styles.smsSenderText, fBody('800')]}>{tSender}</Text>
              <Text style={[styles.mutedTiny, fBody('400')]}>{tBrand} Notice</Text>
            </InspectableRegion>
            <View style={styles.pillDangerTag}>
              <Text style={[styles.pillDangerText, fBody('700')]}>URGENT</Text>
            </View>
          </View>
          <View style={styles.chatArea}>
            <InspectableRegion regionKey="rf_24_cutoff_threat" {...sharedInspect} style={styles.smsBubble}>
              <Text style={[styles.bubbleText, fBody('700'), { color: COLORS.danger }]}>{tOffer}</Text>
              <Text style={[styles.monoBoldSmall, fBody('700'), { marginTop: 6 }]}>{tUrl}</Text>
              <Text style={styles.chatTime}>08:40 PM</Text>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'utility_apk_perms':
      return (
        <View style={[styles.sceneFillLight, { justifyContent: 'center', padding: 14 }]}>
          <InspectableRegion regionKey="rf_24_meter_apk" {...sharedInspect} style={styles.installModalCard}>
            <Text style={[styles.dangerTinyBold, fBody('800')]}>
              {tr(lang, 'SIDELOADED UTILITY APK WARNING', 'चेतावनी: बाहरी बिजली/गैस APK', 'எச்சரிக்கை: வெளிப்புற மீட்டர் APK')}
            </Text>
            <Text style={[styles.pageTitleMd, fBody('800'), { marginBottom: 8 }]}>{tUrl}</Text>
            <View style={styles.permsDangerBox}>
              <Text style={[styles.permBullet, fBody('700')]}>
                • {tr(lang, 'Read Bank SMS OTPs', 'बैंक SMS OTP पढ़ना', 'வங்கி SMS OTP படிக்க')}
              </Text>
              <Text style={[styles.permBullet, fBody('700')]}>
                • {tr(lang, 'Full Accessibility Screen Control', 'स्क्रीन नियंत्रण (Accessibility)', 'முழு திரைக் கட்டுப்பாடு')}
              </Text>
            </View>
          </InspectableRegion>
        </View>
      );

    // -------- LEVEL 9: GRANTS, CARD PHISH & DEEPFAKES --------
    case 'reward_expiry_sms':
      return (
        <View style={styles.sceneFillLight}>
          <View style={styles.smsHeader}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.smsSenderText, fBody('800')]}>{tSender}</Text>
              <Text style={[styles.mutedTiny, fBody('400')]}>{tBrand}</Text>
            </View>
            <View style={styles.pillDangerTag}>
              <Text style={[styles.pillDangerText, fBody('700')]}>MIDNIGHT</Text>
            </View>
          </View>
          <View style={styles.chatArea}>
            <InspectableRegion regionKey="rf_25_short_domain" {...sharedInspect} style={styles.smsBubble}>
              <Text style={[styles.bubbleText, fBody('700')]}>{tOffer}</Text>
              <Text style={[styles.fakeLinkText, fBody('700'), { marginTop: 6 }]}>{tUrl}</Text>
              <Text style={styles.chatTime}>11:32 PM</Text>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'card_cvv_phish':
      return (
        <View style={styles.sceneFillWhite}>
          <BrowserBar url={tUrl} regionKey="rf_25_cvv_otp" sharedProps={sharedInspect} />
          <View style={styles.padBody}>
            <Text style={[styles.pageTitleMd, fDisp('800')]}>{tBrand} — {tPerson}</Text>
            <InspectableRegion regionKey="rf_25_cvv_otp" {...sharedInspect} style={styles.formBoxWarm}>
              <Text style={[styles.dangerSmallBold, fBody('800')]}>
                {tr(lang, `Verify Card to Claim ${tAmount}`, `${tAmount} पाने हेतु कार्ड सत्यापित करें`, `${tAmount} பெற கார்டைச் சரிபார்க்கவும்`)}
              </Text>
              <SimInput placeholder="4532 •••• •••• 7701" isFrozen={isFrozen} accessibilityLabel="Card number" />
              <View style={{ flexDirection: 'row', gap: 8, marginTop: 6 }}>
                <View style={{ flex: 1 }}>
                  <SimInput placeholder="CVV" secureTextEntry isFrozen={isFrozen} accessibilityLabel="CVV" />
                </View>
                <View style={{ flex: 1 }}>
                  <SimInput placeholder="OTP" isFrozen={isFrozen} accessibilityLabel="OTP" />
                </View>
              </View>
            </InspectableRegion>
          </View>
        </View>
      );

    case 'grant_letter_email':
      return (
        <View style={styles.sceneFillWhite}>
          <InspectableRegion regionKey="rf_26_sender_domain" {...sharedInspect} style={styles.emailHeaderBox}>
            <Text style={[styles.bubbleText, fBody('800')]}>{tPerson}</Text>
            <Text style={[styles.monoMutedSmall, fBody('600')]}>From: {tSender}</Text>
            <Text style={[styles.mutedTiny, fBody('700'), { color: COLORS.accent, marginTop: 2 }]}>{tBrand}</Text>
          </InspectableRegion>
          <View style={styles.padBody}>
            <View style={styles.formBoxWarm}>
              <Text style={[styles.bubbleText, fBody('800')]}>{tOffer}</Text>
              <Text style={[styles.mutedSmall, fBody('400'), { marginTop: 4 }]}>
                {tr(
                  lang,
                  'Reply today to lock grant consortium slot before deadline.',
                  'समयसीमा से पहले स्लॉट लॉक करने के लिए आज ही उत्तर दें।',
                  'கெடு முடியும் முன் இடத்தை உறுதிப்படுத்த இன்றே பதிலளிக்கவும்.'
                )}
              </Text>
            </View>
          </View>
        </View>
      );

    case 'grant_deposit_invoice':
      return (
        <View style={[styles.sceneFillLight, { justifyContent: 'center', padding: 14 }]}>
          <InspectableRegion regionKey="rf_26_upfront_fee" {...sharedInspect} style={styles.installModalCard}>
            <Text style={[styles.dangerTinyBold, fBody('800')]}>{tBrand} — PROFORMA INVOICE</Text>
            <Text style={[styles.upiAmountRed, fBody('800'), { marginVertical: 4 }]}>{tAmount}</Text>
            <Text style={[styles.bubbleText, fBody('700')]}>
              {tr(
                lang,
                'Upfront MoU & Equipment Escrow Clearance Deposit (Due 4 PM)',
                'अग्रिम MoU व उपकरण क्लियरेंस जमा (शाम 4 बजे तक देय)',
                'முன்கூட்டிய MoU & கருவி அனுமதி வைப்பு (மாலை 4 மணிக்குள்)'
              )}
            </Text>
            <Text style={[styles.monoMutedSmall, fBody('600'), { marginTop: 4 }]}>{tSender}</Text>
          </InspectableRegion>
        </View>
      );

    case 'deepfake_meet_call':
      return (
        <View style={[styles.callScreenDark, { backgroundColor: '#111827' }]}>
          <InspectableRegion regionKey="rf_27_glitch_cam" {...sharedInspect} style={styles.videoFrameCard}>
            <View style={styles.videoTopRow}>
              <View style={styles.liveRedPill}>
                <Text style={[styles.liveRedText, fBody('800')]}>LOW RES / GLITCH</Text>
              </View>
              <Text style={[styles.mutedSlateLight, fBody('700')]}>{tBrand}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <View style={styles.officerBox}>
                <OfficerAvatarIcon size={28} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.videoCallerText, fBody('800')]}>{tPerson}</Text>
                <Text style={[styles.videoBadgeAmber, fBody('600')]}>{tSender}</Text>
              </View>
            </View>
          </InspectableRegion>
          <InspectableRegion regionKey="rf_27_audio_excuse" {...sharedInspect} style={styles.captionBox}>
            <Text style={[styles.captionLabelBlue, fBody('800')]}>MEET CAPTIONS:</Text>
            <Text style={[styles.captionBodyWhite, fBody('400')]}>{tOffer}</Text>
          </InspectableRegion>
        </View>
      );

    case 'deepfake_meet_chat':
      return (
        <View style={styles.callScreenDark}>
          <Text style={[styles.callTagMuted, fBody('700')]}>{tBrand} — Chat Sidebar</Text>
          <InspectableRegion regionKey="rf_27_bank_change" {...sharedInspect} style={styles.upiCardWhite}>
            <View style={styles.pillDangerTag}>
              <Text style={[styles.pillDangerText, fBody('800')]}>
                {tr(lang, 'URGENT & CONFIDENTIAL', 'अत्यावश्यक व गोपनीय', 'அவசரம் & ரகசியம்')}
              </Text>
            </View>
            <Text style={[styles.upiAmountRed, fBody('800')]}>{tAmount}</Text>
            <Text style={[styles.monoBoldSmall, fBody('700'), { color: COLORS.textMain, marginTop: 4 }]}>
              {tUrl}
            </Text>
            <Text style={[styles.mutedSmall, fBody('400'), { marginTop: 4 }]}>
              {tr(
                lang,
                'Wire before cutoff; tell nobody until audit ends.',
                'कटऑफ से पहले भेजें; ऑडिट समाप्त होने तक किसी को न बताएँ।',
                'தணிக்கை முடியும் வரை யாரிடமும் சொல்லாமல் உடனே அனுப்பவும்.'
              )}
            </Text>
          </InspectableRegion>
        </View>
      );

    case 'linkedin_internship_dm':
      return (
        <SimChatThread
          WrapRegion={InspectableRegion}
          sharedProps={sharedInspect}
          lang={lang}
          themeTone="linkedin"
          platformName={tBrand}
          contactName={tPerson}
          contactSub={tr(lang, 'Talent Partner', 'रिक्रूटर', 'ஆட்சேர்ப்பாளர்')}
          statusPill="DM"
          bubbles={[
            {
              text: `${tOffer} — ${tAmount}`,
              time: '11:18 AM',
            },
            {
              regionKey: 'rf_p1_urgent_liveness',
              accent: true,
              text: tr(
                lang,
                'Fast-track batch closes tonight. Message us on Telegram & finish 15s AI face-ID check to unlock offer letter.',
                'फास्ट-ट्रैक बैच आज रात बंद हो रहा है। ऑफर लेटर के लिए Telegram पर जुड़ें और 15 सेकंड की AI फेस-ID जाँच पूरी करें।',
                'இன்றிரவு தொகுப்பு மூடப்படுகிறது. சலுகை கடிதத்திற்கு Telegram-ல் இணைந்து 15 நொடி AI முகச் சரிபார்ப்பை முடிக்கவும்.'
              ),
              time: '11:19 AM',
            },
          ]}
          embedCard={{
            regionKey: 'rf_p1_off_platform',
            title: tr(lang, 'External AI Screening Portal', 'बाहरी AI स्क्रीनिंग पोर्टल', 'வெளிப்புற AI தேர்வுத் தளம்'),
            subtitle: tSender,
            linkText: tUrl,
          }}
        />
      );

    case 'ai_liveness_camera_prompt':
      return (
        <SimPermissionPrompt
          WrapRegion={InspectableRegion}
          sharedProps={sharedInspect}
          lang={lang}
          appTitle={tBrand}
          originUrl={tUrl}
          originRegionKey="rf_p1_fake_portal"
          heading={tr(
            lang,
            'Automated AI Onboarding & Identity Check',
            'स्वचालित AI ऑनबोर्डिंग और पहचान जाँच',
            'தானியங்கி AI அடையாளச் சரிபார்ப்பு'
          )}
          warningText={tr(
            lang,
            'Complete live camera verification before accessing stipend contract.',
            'स्टाइपेंड अनुबंध देखने से पहले लाइव कैमरा सत्यापन पूरा करें।',
            'ஊக்கத்தொகை ஒப்பந்தத்தைப் பார்க்கும் முன் நேரடி கேமரா சரிபார்ப்பை முடிக்கவும்.'
          )}
          rows={[
            {
              regionKey: 'rf_p1_aadhaar_video',
              danger: true,
              label: tr(
                lang,
                'Allow Camera + blink twice + turn head + hold original Aadhaar card in frame.',
                'कैमरा अनुमति दें + दो बार पलक झपकाएँ + सिर घुमाएँ + असली आधार कार्ड कैमरे में दिखाएँ।',
                'கேமரா அனுமதி + இருமுறை கண் சிமிட்டவும் + தலையைத் திருப்பவும் + அசல் ஆதார் அட்டையைக் காட்டவும்.'
              ),
            },
            {
              label: tr(
                lang,
                'Recruiter contact: ' + tSender,
                'संपर्क: ' + tSender,
                'தொடர்பு: ' + tSender
              ),
            },
          ]}
          actionLabel={tr(lang, 'Start Camera Scan', 'कैमरा स्कैन शुरू करें', 'கேமரா ஸ்கேன் தொடங்கு')}
        />
      );

    case 'dating_venue_insistence':
      return (
        <SimChatThread
          WrapRegion={InspectableRegion}
          sharedProps={sharedInspect}
          lang={lang}
          themeTone="dating"
          platformName={tBrand}
          contactName={tPerson}
          contactSub={tr(lang, 'Matched 4 hrs ago', '4 घंटे पहले मैच', '4 மணி முன் இணைந்தது')}
          bubbles={[
            {
              regionKey: 'rf_p2_quick_switch',
              text: tr(
                lang,
                'Too crowded here, text me on WhatsApp (' + tSender + ') instead. Let us skip video call, meeting directly is better.',
                'यहाँ नेटवर्क धीमा है, WhatsApp (' + tSender + ') पर आओ। वीडियो कॉल छोड़ो, सीधे मिलना बेहतर है।',
                'இங்கே நெட்வொர்க் மெதுவாக உள்ளது, WhatsApp (' + tSender + ')-க்கு வாருங்கள். வீடியோ அழைப்பு வேண்டாம்.'
              ),
              time: '6:15 PM',
            },
            {
              regionKey: 'rf_p2_venue_rigidity',
              accent: true,
              text: `${tOffer} (${tUrl}). ${tr(
                lang,
                'No other cafe please — I already booked VIP table near metro gate 2!',
                'कोई और कैफे नहीं — मैंने मेट्रो गेट 2 के पास इसी लाउंज में टेबल बुक की है!',
                'வேறு கஃபே வேண்டாம் — மெட்ரோ கேட் 2 அருகே இந்த இடத்திலேயே டேபிள் முன்பதிவு செய்துவிட்டேன்!'
              )}`,
              time: '6:17 PM',
            },
          ]}
        />
      );

    case 'cafe_bill_coercion':
      return (
        <View style={[styles.sceneFillLight, { padding: 10, gap: 8 }]}>
          <SimPaymentSheet
            WrapRegion={InspectableRegion}
            sharedProps={sharedInspect}
            lang={lang}
            headerLabel={tBrand}
            partyLine={tr(lang, 'Table 4 · No Prior Printed Menu', 'टेबल 4 · बिना प्रिंट मेन्यू', 'மேசை 4 · அச்சிடப்படாத மெனு')}
            lineItems={[
              {
                label: tr(lang, 'Imported Shots x6 (Guest left early)', 'इम्पोर्टेड शॉट्स x6', 'இறக்குமதி பானம் x6'),
                value: tr(lang, '₹24,000', '₹24,000', '₹24,000'),
              },
              {
                label: tr(lang, 'VIP Cover + Service Charge', 'VIP कवर + सेवा शुल्क', 'VIP கட்டணம் + சேவை'),
                value: tr(lang, '₹14,500', '₹14,500', '₹14,500'),
              },
            ]}
            totalLabel={tr(lang, 'Total Due Now', 'अभी देय कुल राशि', 'இப்போது செலுத்த வேண்டிய தொகை')}
            totalAmount={tAmount}
            totalRegionKey="rf_p2_inflated_bill"
            footnote={tSender}
            actionLabel={tr(lang, 'Swipe Card / Pay UPI', 'कार्ड स्वाइप / UPI भुगतान', 'கார்டு / UPI செலுத்து')}
          />
          <SimNoticeAlert
            WrapRegion={InspectableRegion}
            sharedProps={sharedInspect}
            lang={lang}
            severity="danger"
            regionKey="rf_p2_false_case_threat"
            badgeText={tr(lang, 'STAFF COERCION AT EXIT', 'दरवाज़े पर दबाव', 'வெளியே மிரட்டல்')}
            title={tr(
              lang,
              'Bouncers block doorway',
              'बाउंसर रास्ता रोकते हैं',
              'பாதுகாவலர்கள் வழியை மறிக்கிறார்கள்'
            )}
            body={tr(
              lang,
              '"Pay immediately or we call police and the woman files a harassment complaint against you."',
              '"अभी भुगतान करें वरना हम पुलिस बुलाकर आप पर छेड़छाड़ की झूठी शिकायत दर्ज करवाएँगे।"',
              '"உடனே பணம் கொடு, இல்லையெனில் காவல்துறையை அழைத்து பெண் புகார் அளிப்பதாக மிரட்டுகிறார்கள்."'
            )}
          />
        </View>
      );

    case 'discord_accidental_report_dm':
      return (
        <SimChatThread
          WrapRegion={InspectableRegion}
          sharedProps={sharedInspect}
          lang={lang}
          themeTone="discord"
          platformName={tBrand}
          contactName={tPerson}
          contactSub={tr(lang, 'Friend List', 'मित्र सूची', 'நண்பர் பட்டியல்')}
          statusPill="DM"
          bubbles={[
            {
              regionKey: 'rf_p3_friend_report',
              text: tr(
                lang,
                'Bro sorry!! Someone used a similar username so I accidentally mass-reported your ' +
                  tSender +
                  ' for ' +
                  tOffer +
                  '.',
                'भाई माफ़ करना!! किसी मिलते-जुलते नाम के कारण मैंने गलती से तुम्हारे ' +
                  tSender +
                  ' अकाउंट को ' +
                  tOffer +
                  ' के लिए रिपोर्ट कर दिया।',
                'நண்பா மன்னிக்கவும்!! தவறுதலாக உங்கள் ' +
                  tSender +
                  ' கணக்கை ' +
                  tOffer +
                  ' புகாரில் பதிவிட்டுவிட்டேன்.'
              ),
              time: '10:02 PM',
            },
          ]}
          embedCard={{
            regionKey: 'rf_p3_fake_mod',
            danger: true,
            title: tr(lang, 'PENDING BAN IN 2 HRS', '2 घंटे में स्थायी बैन', '2 மணி நேரத்தில் கணக்கு முடக்கம்'),
            subtitle: tr(
              lang,
              'DM @Support_Admin_Review on ' + tBrand + ' right now to clear the ticket.',
              'टिकट हटाने के लिए अभी ' + tBrand + ' पर @Support_Admin_Review को DM करें।',
              'தடையை நீக்க இப்போதே @Support_Admin_Review-க்கு DM செய்யவும்.'
            ),
            linkText: tUrl,
          }}
        />
      );

    case 'discord_qr_login_approval':
      return (
        <SimPermissionPrompt
          WrapRegion={InspectableRegion}
          sharedProps={sharedInspect}
          lang={lang}
          darkMode
          appTitle={tBrand}
          originUrl={tUrl}
          heading={tr(
            lang,
            'Authorize Login via QR Scan?',
            'QR स्कैन द्वारा लॉगिन मंज़ूर करें?',
            'QR ஸ்கேன் மூலம் உள்நுழைய அனுமதிக்கவா?'
          )}
          warningText={tr(
            lang,
            'Support agent sent a QR code claiming it is only for ticket age-verification.',
            'कथित एजेंट ने दावा किया कि यह QR कोड केवल टिकट सत्यापन के लिए है।',
            'டிக்கெட் சரிபார்ப்புக்காக மட்டுமே எனக் கூறி QR குறியீட்டை அனுப்பியுள்ளார்.'
          )}
          qrSection={{
            regionKey: 'rf_p3_qr_login',
            label: tr(
              lang,
              'WARNING: Scanning logs "Unknown Desktop Chrome (New IP)" directly into your active account!',
              'चेतावनी: इसे स्कैन करते ही "अज्ञात डेस्कटॉप Chrome" सीधे आपके अकाउंट में लॉगिन हो जाएगा!',
              'எச்சரிக்கை: இதை ஸ்கேன் செய்தால் "தெரியாத Chrome உலாவி" உங்கள் கணக்கில் நேரடியாக உள்நுழையும்!'
            ),
          }}
          rows={[
            {
              regionKey: 'rf_p3_wallet_codes',
              danger: true,
              label: tr(
                lang,
                'Ticket also asks to buy ' + tAmount + ' ' + tSender + ' wallet code to confirm ownership.',
                'खाता मालिक साबित करने के लिए ' + tAmount + ' का ' + tSender + ' कोड खरीदने को भी कहा गया।',
                'உரிமையை நிரூபிக்க ' + tAmount + ' மதிப்புள்ள ' + tSender + ' வாலட் கோட் வாங்கவும் கேட்கிறார்.'
              ),
            },
          ]}
          actionLabel={tr(lang, 'Yes, Log This Device In', 'हाँ, लॉगिन मंज़ूर करें', 'ஆம், உள்நுழைய அனுமதி')}
        />
      );

    case 'insta_gaming_trade_dm':
      return (
        <SimChatThread
          WrapRegion={InspectableRegion}
          sharedProps={sharedInspect}
          lang={lang}
          themeTone="insta"
          platformName={tBrand}
          contactName={tPerson}
          contactSub={tr(lang, 'Gamer Trade Page', 'गेम ट्रेड पेज', 'விளையாட்டு வர்த்தகப் பக்கம்')}
          bubbles={[
            {
              regionKey: 'rf_p4_cheap_deal',
              text: `${tOffer} (${tAmount})! ${tr(
                lang,
                'Instant UPI deal for your ' + tSender + '.',
                'आपके ' + tSender + ' के लिए तुरंत UPI डील।',
                'உங்கள் ' + tSender + '-க்கான உடனடி UPI ஒப்பந்தம்.'
              )}`,
              time: '04:10 PM',
            },
            {
              regionKey: 'rf_p4_third_party_upi',
              accent: true,
              text: tr(
                lang,
                'My client will send ' +
                  tAmount +
                  ' directly to your/your parent UPI right now (' +
                  tUrl +
                  '). Keep your cut and forward the rest.',
                'मेरा क्लाइंट अभी सीधे आपके या माता-पिता के UPI (' +
                  tUrl +
                  ') पर ' +
                  tAmount +
                  ' भेजेगा। अपना हिस्सा रखकर बाकी आगे भेज देना।',
                'என் வாடிக்கையாளர் நேரடியாக உங்கள்/பெற்றோர் UPI-க்கு (' +
                  tUrl +
                  ') ' +
                  tAmount +
                  ' அனுப்புவார். உங்கள் பங்கை வைத்து மீதியை அனுப்பவும்.'
              ),
              time: '04:12 PM',
            },
          ]}
        />
      );

    case 'upi_credit_ncrp_notice':
      return (
        <View style={[styles.sceneFillLight, { padding: 10, gap: 8 }]}>
          <SimPaymentSheet
            WrapRegion={InspectableRegion}
            sharedProps={sharedInspect}
            lang={lang}
            headerLabel={tr(lang, 'UPI Credit Alert', 'UPI क्रेडिट सूचना', 'UPI வரவு அறிவிப்பு')}
            partyLine={tr(
              lang,
              'Received from unrelated stranger: ' + tPerson,
              'अज्ञात तीसरे व्यक्ति से प्राप्त: ' + tPerson,
              'தெரியாத மூன்றாம் நபரிடமிருந்து வந்தது: ' + tPerson
            )}
            lineItems={[
              {
                label: tr(lang, 'Credited Amount', 'जमा राशि', 'வரவு தொகை'),
                value: tAmount,
              },
            ]}
            totalLabel={tr(lang, 'Forwarded Request', 'आगे भेजने की माँग', 'திருப்பி அனுப்பக் கோரிக்கை')}
            totalAmount={tUrl}
            totalRegionKey="rf_p4_stranger_credit"
            actionLabel={tr(lang, 'Forward Difference via UPI', 'बाकी राशि आगे भेजें', 'மீதித் தொகையை அனுப்பு')}
          />
          <SimNoticeAlert
            WrapRegion={InspectableRegion}
            sharedProps={sharedInspect}
            lang={lang}
            severity="danger"
            regionKey="rf_p4_ncrp_freeze"
            badgeText={tr(lang, 'BANK SMS · NCRP LAYER HOLD', 'बैंक SMS · NCRP खाता रोक', 'வங்கி SMS · NCRP கணக்கு முடக்கம்')}
            title={tr(
              lang,
              'Debit Freeze / Lien Placed on Linked Account',
              'लिंक किए गए बैंक खाते पर डेबिट फ़्रीज़ लगा',
              'இணைக்கப்பட்ட வங்கிக் கணக்கு தற்காலிகமாக முடக்கப்பட்டது'
            )}
            body={tr(
              lang,
              'Disputed money traced through multi-layer complaint may freeze the receiving student or parent account until Cyber Cell verifies innocence.',
              'शिकायत की मनी-ट्रेल जुड़ने से छात्र या माता-पिता का प्राप्तकर्ता खाता Cyber Cell जाँच तक फ़्रीज़ हो सकता है।',
              'புகார் பணப் பாதையில் இணைந்ததால் சைபர் பிரிவு சரிபார்க்கும் வரை வங்கிக் கணக்கு முடக்கப்படலாம்.'
            )}
          />
        </View>
      );

    case 'dev_linkedin_repo_dm':
      return (
        <SimChatThread
          WrapRegion={InspectableRegion}
          sharedProps={sharedInspect}
          lang={lang}
          themeTone="linkedin"
          platformName={tBrand}
          contactName={tPerson}
          contactSub={tr(lang, 'Founding CTO · Remote AI/Web3', 'CTO · रिमोट AI/Web3', 'CTO · தொலைநிலை AI/Web3')}
          bubbles={[
            {
              regionKey: 'rf_p5_urgency_hook',
              text: `${tOffer} (${tAmount}). ${tr(
                lang,
                'Loved your GitHub profile! Fix one UI bug in our starter test within 90 mins to finalize offer.',
                'आपका GitHub अच्छा लगा! ऑफर पक्का करने के लिए 90 मिनट में हमारे टेस्ट कोड का एक बग ठीक करें।',
                'உங்கள் GitHub நன்றாக உள்ளது! 90 நிமிடத்தில் எங்கள் சோதனைக் குறியீட்டில் உள்ள பிழையைச் சரிசெய்யவும்.'
              )}`,
              time: '02:05 PM',
            },
          ]}
          embedCard={{
            regionKey: 'rf_p5_run_locally',
            danger: true,
            title: tr(lang, 'Starter Test Repository', 'स्टार्टर टेस्ट रिपॉज़िटरी', 'சோதனைக் குறியீட்டுக் களஞ்சியம்'),
            subtitle: tr(
              lang,
              'Clone & run "npm install" directly on your main dev laptop right now before our call.',
              'कॉल से पहले सीधे अपने मुख्य लैपटॉप पर क्लोन करके "npm install" चलाएँ।',
              'அழைப்புக்கு முன் உங்கள் முதன்மை மடிக்கணினியில் கிளோன் செய்து "npm install" இயக்கவும்.'
            ),
            linkText: tUrl,
          }}
        />
      );

    case 'repo_package_viewer':
      return (
        <SimFileViewer
          WrapRegion={InspectableRegion}
          sharedProps={sharedInspect}
          lang={lang}
          repoTitle={`${tSender} / interview-starter`}
          fileTabs={['package.json', '.vscode/tasks.json']}
          files={[
            {
              filename: 'package.json (excerpt)',
              regionKey: 'rf_p5_postinstall',
              lines: [
                { num: 4, code: '"scripts": {' },
                { num: 5, code: '  "dev": "next dev",' },
                {
                  num: 6,
                  flagged: true,
                  code: '  "postinstall": "node ./demo_placeholder_check.js"',
                },
                { num: 7, code: '} // harmless placeholder representing auto-exec hook' },
              ],
            },
            {
              filename: '.vscode/tasks.json (excerpt)',
              regionKey: 'rf_p5_vscode_autostart',
              lines: [
                {
                  num: 2,
                  flagged: true,
                  code: '"runOptions": { "runOn": "folderOpen" },',
                },
                {
                  num: 3,
                  code: '"command": "echo demo-env-check-stand-in"',
                },
              ],
            },
          ]}
          footerWarning={tr(
            lang,
            'In real attacks, hidden preinstall/folderOpen tasks read browser cookies, .env secrets, and wallet extensions silently.',
            'असली हमलों में छिपी postinstall या folderOpen स्क्रिप्ट चुपचाप .env कुंजियाँ, ब्राउज़र कुकीज़ व वॉलेट डेटा चुराती हैं।',
            'நிஜத் தாக்குதல்களில் மறைந்திருக்கும் postinstall மற்றும் folderOpen நிரல்கள் .env ரகசியங்கள் மற்றும் உலாவித் தரவைத் திருடும்.'
          )}
        />
      );

    case 'predatory_journal_email':
      return (
        <SimEmailInbox
          WrapRegion={InspectableRegion}
          sharedProps={sharedInspect}
          lang={lang}
          inboxLabel={tBrand}
          fromName={tr(lang, 'Chief Editorial Board', 'मुख्य संपादकीय बोर्ड', 'தலைமை ஆசிரியர் குழு')}
          fromEmail={tSender}
          fromRegionKey="rf_p6_spoof_domain"
          subject={`${tOffer} — ${tr(lang, 'Urgent Confirmation Required', 'तुरंत पुष्टि आवश्यक', 'உடனடி உறுதிப்படுத்தல் தேவை')}`}
          badges={[
            tr(lang, '48-Hr Express Review', '48-घंटे तेज़ समीक्षा', '48 மணி நேர விரைவு மதிப்பாய்வு'),
            tr(lang, 'Cosmos Impact Factor 9.4', 'कॉसमॉस इम्पैक्ट फैक्टर 9.4', 'போலி தாக்கக் காரணி 9.4'),
          ]}
          badgesRegionKey="rf_p6_fake_review"
          bodyParagraphs={[
            tr(
              lang,
              'Dear ' + tPerson + ', your manuscript/application is pre-approved for this month issue without further revisions.',
              'प्रिय ' + tPerson + ', आपका शोध-पत्र/आवेदन बिना किसी बदलाव के इस माह के अंक के लिए पहले से स्वीकृत है।',
              'அன்புள்ள ' + tPerson + ', உங்கள் ஆய்வுக் கட்டுரை/விண்ணப்பம் எவ்வித மாற்றமுமின்றி ஏற்கப்பட்டுள்ளது.'
            ),
            tr(
              lang,
              'Complete fee verification (' + tAmount + ') before midnight at ' + tUrl + ' to guarantee indexing.',
              'इंडेक्सिंग पक्की करने के लिए आधी रात से पहले ' + tUrl + ' पर ' + tAmount + ' शुल्क जमा करें।',
              'பதிவை உறுதிப்படுத்த நள்ளிரவுக்கு முன் ' + tUrl + '-ல் ' + tAmount + ' செலுத்தவும்.'
            ),
          ]}
          ctaLabel={tr(lang, 'Pay Clearance Fee Now', 'अभी शुल्क जमा करें', 'இப்போது கட்டணம் செலுத்து')}
        />
      );

    case 'journal_apc_invoice':
      return (
        <View style={[styles.sceneFillLight, { padding: 12 }]}>
          <SimPaymentSheet
            WrapRegion={InspectableRegion}
            sharedProps={sharedInspect}
            lang={lang}
            headerLabel={tBrand}
            partyLine={`${tr(lang, 'Ref:', 'संदर्भ:', 'குறிப்பு:')} ${tSender}`}
            lineItems={[
              {
                label: tOffer,
                value: tAmount,
              },
              {
                label: tr(lang, 'Scopus / Official Portal Listing', 'आधिकारिक पोर्टल जाँच', 'அதிகாரப்பூர்வ போர்ட்டல்'),
                value: tr(lang, 'Not Verified Externally', 'सत्यापित नहीं', 'சரிபார்க்கப்படவில்லை'),
              },
            ]}
            totalLabel={tr(lang, 'Express Deposit Before 11:59 PM', 'रात 11:59 से पहले जमा', 'இரவு 11:59 முன் செலுத்த')}
            totalAmount={tAmount}
            totalRegionKey="rf_p6_upfront_apc"
            footnote={`${tr(lang, 'Pay via personal link / UPI:', 'व्यक्तिगत लिंक / UPI द्वारा:', 'தனிப்பட்ட லிங்க் / UPI மூலம்:')} ${tUrl}`}
            actionLabel={tr(lang, 'Pay ' + tAmount + ' Now', 'अभी ' + tAmount + ' भरें', 'இப்போது ' + tAmount + ' செலுத்து')}
            actionRegionKey="rf_p6_personal_upi"
          />
        </View>
      );

    case 'mule_rental_dm':
      return (
        <SimChatThread
          WrapRegion={InspectableRegion}
          sharedProps={sharedInspect}
          lang={lang}
          themeTone="insta"
          platformName={tBrand}
          contactName={tPerson}
          contactSub={tSender}
          statusPill={tr(lang, 'Side Income', 'साइड आय', 'பகுதி நேர வருமானம்')}
          bubbles={[
            {
              regionKey: 'rf_p8_rent_offer',
              text: `${tOffer}. ${tr(
                lang,
                'No work needed. Just share your UPI or bank details so our team can route client payouts.',
                'कोई काम नहीं। बस अपना UPI या बैंक विवरण साझा करें ताकि हमारी टीम भुगतान भेज सके।',
                'வேலை எதுவும் இல்லை. எங்கள் குழு பணத்தை அனுப்ப உங்கள் UPI அல்லது வங்கி விவரத்தை மட்டும் பகிருங்கள்.'
              )}`,
              time: '3:12 PM',
            },
            {
              regionKey: 'rf_p8_commission',
              accent: true,
              text: tr(
                lang,
                'Keep ₹1,500 per transfer as commission and forward the rest immediately. Totally safe, many students do it.',
                'हर ट्रांसफर पर ₹1,500 कमीशन रखें और बाकी तुरंत आगे भेज दें। कई छात्र यह करते हैं।',
                'ஒவ்வொரு பரிமாற்றத்திலும் ₹1,500 கமிஷன் வைத்துக்கொண்டு மீதியை உடனே அனுப்பவும்.'
              ),
              time: '3:14 PM',
            },
          ]}
        />
      );

    case 'mule_rental_credit_alert':
      return (
        <View style={[styles.sceneFillLight, { padding: 12, gap: 10 }]}>
          <SimNoticeAlert
            WrapRegion={InspectableRegion}
            sharedProps={sharedInspect}
            lang={lang}
            severity="danger"
            regionKey="rf_p8_unexpected_credit"
            badgeText={tr(lang, `BANK SMS · +${tAmount}`, `बैंक SMS · +${tAmount}`, `வங்கி SMS · +${tAmount}`)}
            title={tr(
              lang,
              `Unexpected Credit ${tAmount} Received + Runner Request`,
              `अनजान व्यक्ति से ${tAmount} जमा + नकद निकासी अनुरोध`,
              `அறியாத நபரிடமிருந்து ${tAmount} வரவு + பணம் அனுப்பக் கோரிக்கை`
            )}
            body={tr(
              lang,
              'Credit from unknown sender. Your friend messages: “Just keep ₹1,500 and UPI or hand over the rest to the runner at campus gate now.” Notice: account holder is usually traced first and the account can be frozen.',
              'अज्ञात खाते से राशि आई। दोस्त का संदेश: “₹1,500 रखो और बाकी अभी गेट पर एजेंट को दो या UPI करो।” ध्यान दें: सबसे पहले खाताधारक की जाँच होती है और खाता फ़्रीज़ हो सकता है।',
              'தெரியாத கணக்கிலிருந்து பணம் வந்தது. நண்பர் செய்தி: “₹1,500 வைத்துக்கொண்டு மீதியை உடனே அனுப்பவும்.” குறிப்பு: முதலில் கணக்குதாரர் விசாரிக்கப்படுவார்.'
            )}
          />
        </View>
      );

    case 'echallan_wa_apk':
      return (
        <SimChatThread
          WrapRegion={InspectableRegion}
          sharedProps={sharedInspect}
          lang={lang}
          themeTone="linkedin"
          platformName="WhatsApp"
          contactName={tPerson}
          contactSub={tSender}
          statusPill={tr(lang, 'Unknown Number', 'अज्ञात नंबर', 'தெரியாத எண்')}
          bubbles={[
            {
              regionKey: 'rf_p11_wa_notice',
              text: `${tOffer}: ${tAmount}. ${tr(
                lang,
                'Pay or download the attached challan file today to avoid vehicle court notice.',
                'वाहन कोर्ट नोटिस से बचने के लिए आज ही संलग्न चालान फ़ाइल खोलें और भुगतान करें।',
                'நீதிமன்ற நோட்டீஸைத் தவிர்க்க இன்றே இணைக்கப்பட்ட சலான் கோப்பைத் திறக்கவும்.'
              )}`,
              time: '11:08 AM',
            },
          ]}
          embedCard={{
            regionKey: 'rf_p11_apk_chip',
            danger: true,
            title: tBrand,
            subtitle: tr(
              lang,
              'Android App Package (.apk) · 6.4 MB · Open to view receipt',
              'Android ऐप पैकेज (.apk) · 6.4 MB · रसीद देखने के लिए खोलें',
              'Android செயலி (.apk) · 6.4 MB · ரசீதைப் பார்க்கத் திறக்கவும்'
            ),
            linkText: tUrl,
          }}
        />
      );

    case 'echallan_apk_install':
      return (
        <SimInstallPrompt
          WrapRegion={InspectableRegion}
          sharedProps={sharedInspect}
          lang={lang}
          warningTitle={tr(
            lang,
            'Install from Unknown Source (WhatsApp)',
            'अज्ञात स्रोत (WhatsApp) से इंस्टॉल चेतावनी',
            'தெரியாத மூலம் (WhatsApp) நிறுவல் எச்சரிக்கை'
          )}
          appName={tBrand}
          sourceNote={tUrl}
          regionKey="rf_p11_dangerous_perms"
          permissionsHeading={tr(
            lang,
            'Permissions requested:',
            'माँगी गई अनुमतियाँ:',
            'கோரப்படும் அனுமதிகள்:'
          )}
          permissions={[
            tr(
              lang,
              'Read & forward all SMS messages (including bank OTPs)',
              'सभी SMS संदेश पढ़ना और आगे भेजना (बैंक OTP सहित)',
              'அனைத்து SMS-களையும் (வங்கி OTP உட்பட) படித்து அனுப்ப'
            ),
            tr(
              lang,
              'Accessibility Service (view screen & tap buttons remotely)',
              'Accessibility सेवा (स्क्रीन देखना और बटन दबाना)',
              'Accessibility சேவை (திரையைப் பார்த்து பொத்தான்களை இயக்க)'
            ),
          ]}
          cancelLabel={tr(lang, 'Cancel', 'रद्द करें', 'ரத்து செய்')}
          installLabel={tr(lang, 'Install anyway', 'इंस्टॉल करें', 'நிறுவு')}
        />
      );

    case 'care_cutoff_sms':
      return (
        <View style={[styles.sceneFillLight, { padding: 12, gap: 10 }]}>
          <SimNoticeAlert
            WrapRegion={InspectableRegion}
            sharedProps={sharedInspect}
            lang={lang}
            severity="danger"
            regionKey="rf_p10_cutoff_sms"
            badgeText={tr(lang, `SMS · ${tSender}`, `SMS · ${tSender}`, `SMS · ${tSender}`)}
            title={tOffer}
            body={`${tr(
              lang,
              `Your electricity power will be disconnected tonight at 9:30 PM because your last bill is marked unpaid (${tAmount}). Call our helpdesk immediately:`,
              `पिछला बिल बकाया (${tAmount}) होने से आज रात 9:30 बजे बिजली काट दी जाएगी। तुरंत हमारे हेल्पडेस्क नंबर पर कॉल करें:`,
              `கடந்த மின் கட்டணம் (${tAmount}) நிலுவையில் உள்ளதால் இன்று இரவு 9:30 மணிக்கு மின்சாரம் துண்டிக்கப்படும். உடனே அழைக்கவும்:`
            )} ${tSender} (${tUrl})`}
          />
        </View>
      );

    case 'care_remote_app':
      return (
        <SimInstallPrompt
          WrapRegion={InspectableRegion}
          sharedProps={sharedInspect}
          lang={lang}
          warningTitle={tr(
            lang,
            'Caller instructs: Install Support App & Share Code',
            'कॉलर का निर्देश: सहायता ऐप इंस्टॉल करें और कोड बताएं',
            'அழைப்பாளர் அறிவுறுத்தல்: உதவிச் செயலியை நிறுவி குறியீட்டைப் பகிரவும்'
          )}
          appName={tBrand}
          sourceNote={`${tr(lang, '9-digit session code:', '9-अंक का सेशन कोड:', '9-இலக்க அமர்வு குறியீடு:')} ${tUrl}`}
          regionKey="rf_p10_remote_code"
          permissionsHeading={tr(
            lang,
            'Permissions this app requests:',
            'यह ऐप निम्न अनुमतियाँ माँगता है:',
            'இந்தச் செயலி கோரும் அனுமதிகள்:'
          )}
          permissions={[
            tr(
              lang,
              'Full screen view & remote tap control while session code is active',
              'सेशन कोड सक्रिय रहने तक पूरी स्क्रीन देखना और दूर से फ़ोन चलाना',
              'அமர்வு குறியீடு செயலில் இருக்கும்போது முழுத் திரையையும் கட்டுப்படுத்தல்'
            ),
            tr(
              lang,
              'Read notifications & OTP popups shown on your display',
              'स्क्रीन पर दिखने वाले सभी नोटिफिकेशन और बैंक OTP पढ़ना',
              'திரையில் வரும் அறிவிப்புகள் மற்றும் வங்கி OTP-களைப் படிக்க'
            ),
          ]}
          cancelLabel={tr(lang, 'Decline & Uninstall', 'मना करें', 'மறுத்து நீக்கவும்')}
          installLabel={tr(lang, 'Allow & Share Code', 'कोड साझा करें', 'குறியீட்டைப் பகிர்')}
        />
      );

    case 'ghost_pair_dm':
      return (
        <SimChatThread
          WrapRegion={InspectableRegion}
          sharedProps={sharedInspect}
          lang={lang}
          themeTone="linkedin"
          platformName="WhatsApp"
          contactName={tPerson}
          contactSub={tr(lang, 'Saved Contact · Last seen 10m ago', 'सहेजा गया संपर्क', 'சேமிக்கப்பட்ட தொடர்பு')}
          statusPill={tr(lang, 'Message', 'संदेश', 'செய்தி')}
          bubbles={[
            {
              regionKey: 'rf_p9_photo_lure',
              text: `${tOffer}`,
              time: '4:18 PM',
            },
          ]}
          embedCard={{
            regionKey: 'rf_p9_lure_link',
            danger: true,
            title: tBrand,
            subtitle: tr(
              lang,
              'Tap to open shared album & confirm your number',
              'फ़ोटो देखने और अपना नंबर कन्फ़र्म करने के लिए खोलें',
              'பகிரப்பட்ட புகைப்படத்தைப் பார்க்கத் திறக்கவும்'
            ),
            linkText: tUrl,
          }}
        />
      );

    case 'ghost_pair_prompt':
      return (
        <View style={styles.sceneFillLight}>
          <SimMockBrowserPage
            WrapRegion={InspectableRegion}
            sharedProps={sharedInspect}
            lang={lang}
            url={tUrl}
            urlRegionKey="rf_p9_lure_link"
            title={tr(
              lang,
              'FaceBook Photo Check',
              'FaceBook फ़ोटो जाँच',
              'FaceBook புகைப்பட சரிபார்ப்பு'
            )}
            subtitle={tr(
              lang,
              'Enter your mobile number, then enter the pairing code below in WhatsApp to confirm your login and see the photo.',
              'अपना मोबाइल नंबर डालें, फिर लॉगिन की पुष्टि करने और फ़ोटो देखने के लिए नीचे दिया कोड WhatsApp में दर्ज करें।',
              'உங்கள் எண்ணை உள்ளிட்டு, உள்நுழைவை உறுதிப்படுத்தி படத்தைப் பார்க்க கீழே உள்ள குறியீட்டை WhatsApp-ல் உள்ளிடவும்.'
            )}
            noticeText={`${tr(
              lang,
              'Code to enter in WhatsApp:',
              'WhatsApp में डालने का कोड:',
              'WhatsApp-ல் உள்ளிட வேண்டிய குறியீடு:'
            )} ${tAmount}\n\n${tr(
              lang,
              'WhatsApp “Link a device” warning: Only link a device you started yourself. Entering this code lets another browser view your chats.',
              'WhatsApp “Link a device” चेतावनी: केवल वही डिवाइस जोड़ें जिसे आपने खुद शुरू किया हो। यह कोड डालने से दूसरा ब्राउज़र आपके चैट पढ़ सकता है।',
              'WhatsApp “Link a device” எச்சரிக்கை: நீங்கள் தொடங்கிய சாதனத்தை மட்டுமே இணையுங்கள். இந்தக் குறியீட்டை உள்ளிட்டால் பிறர் உங்கள் அரட்டைகளைப் பார்க்கலாம்.'
            )}`}
            noticeRegionKey="rf_p9_pair_code"
            fields={[
              {
                label: tr(lang, 'Mobile Number', 'मोबाइल नंबर', 'மொபைல் எண்'),
                placeholder: '+91 98••• ••210',
              },
            ]}
            ctaLabel={tr(
              lang,
              'Open WhatsApp & Enter Code',
              'WhatsApp खोलें और कोड डालें',
              'WhatsApp திறந்து குறியீட்டை உள்ளிடு'
            )}
          />
        </View>
      );

    case 'overseas_job_post':
      return (
        <SimChatThread
          WrapRegion={InspectableRegion}
          sharedProps={sharedInspect}
          lang={lang}
          themeTone="linkedin"
          platformName="WhatsApp"
          contactName={tPerson}
          contactSub={`${tBrand} · ${tSender}`}
          statusPill={tr(lang, 'Urgent Hiring', 'तुरंत भर्ती', 'அவசர வேலை')}
          bubbles={[
            {
              regionKey: 'rf_p7_job_lure',
              text: `${tOffer}. ${tr(
                lang,
                'Free flight ticket and stay included. Reply fast on WhatsApp only before seats close today!',
                'मुफ़्त फ़्लाइट टिकट और रहना शामिल है। आज सीट भरने से पहले सिर्फ़ WhatsApp पर तुरंत जवाब दें!',
                'இலவச விமான டிக்கெட் மற்றும் தங்குமிடம் உண்டு. இன்று இடம் நிரம்பும் முன் WhatsApp-ல் உடனே பதிலளிக்கவும்!'
              )}`,
              time: '10:05 AM',
            },
          ]}
          embedCard={{
            regionKey: 'rf_p7_whatsapp_only',
            danger: true,
            title: tBrand,
            subtitle: tr(
              lang,
              'Overseas Data Entry Desk · No formal interview needed',
              'विदेश डेटा एंट्री कार्य · बिना औपचारिक इंटरव्यू',
              'வெளிநாட்டு டேட்டா என்ட்ரி பணி · நேரடித் தேர்வு'
            ),
            linkText: tUrl,
          }}
        />
      );

    case 'overseas_job_upi':
      return (
        <View style={[styles.sceneFillLight, { padding: 12, gap: 10 }]}>
          <SimPaymentSheet
            WrapRegion={InspectableRegion}
            sharedProps={sharedInspect}
            lang={lang}
            headerLabel={tr(lang, 'Personal UPI Processing Request', 'व्यक्तिगत UPI शुल्क अनुरोध', 'தனிப்பட்ட UPI கட்டணக் கோரிக்கை')}
            partyLine={`${tPerson} (${tSender})`}
            lineItems={[
              {
                label: tr(lang, 'Passport Scan + Tourist Visa Ticket Fee', 'पासपोर्ट स्कैन + टूरिस्ट वीज़ा शुल्क', 'பாஸ்போர்ட் நகல் + சுற்றுலா விசா கட்டணம்'),
                value: tAmount,
              },
              {
                label: tr(lang, 'Onward Transfer Note', 'आगे भेजने की शर्त', 'பயண விவரம்'),
                value: tr(lang, 'Transferred to main office abroad after arrival', 'पहुँचने के बाद दूसरे देश के मुख्य कार्यालय भेजा जाएगा', 'வந்த பிறகு மற்றொரு நாட்டு தலைமை அலுவலகத்திற்கு மாற்றப்படும்'),
              },
            ]}
            totalLabel={tr(lang, 'Pay via Personal UPI Now', 'व्यक्तिगत UPI पर अभी भरें', 'தனிப்பட்ட UPI-ல் இப்போது செலுத்து')}
            totalAmount={tAmount}
            totalRegionKey="rf_p7_pay_upi"
            footnote={`${tr(lang, 'Send passport scan on WhatsApp before flight.', 'फ़्लाइट से पहले WhatsApp पर पासपोर्ट स्कैन भेजें।', 'பயணத்திற்கு முன் WhatsApp-ல் பாஸ்போர்ட் நகலை அனுப்பவும்.')}`}
            actionLabel={tr(lang, 'Send Passport & Pay', 'पासपोर्ट और पैसे भेजें', 'பாஸ்போர்ட் & பணம் அனுப்பு')}
            actionRegionKey="rf_p7_onward_transfer"
          />
        </View>
      );
  }
}

const styles = StyleSheet.create({
  sceneFillLight: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  sceneFillWhite: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  padBody: {
    flex: 1,
    padding: 12,
    gap: 8,
  },
  browserBar: {
    backgroundColor: '#F1F5F9',
    borderBottomWidth: 1,
    borderBottomColor: '#CBD5E1',
    padding: 8,
  },
  urlBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.white,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  urlWarnBang: {
    color: COLORS.danger,
    fontWeight: '800',
    fontSize: 13,
  },
  urlText: {
    flex: 1,
    fontSize: 11.5,
    color: COLORS.slate800,
    fontWeight: '600',
  },
  smsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  smsSenderText: {
    fontSize: 13.5,
    color: COLORS.textMain,
  },
  chatArea: {
    flex: 1,
    padding: 12,
    gap: 10,
  },
  smsBubble: {
    backgroundColor: '#E2E8F0',
    borderRadius: 12,
    padding: 10,
    alignSelf: 'flex-start',
    maxWidth: '94%',
  },
  bubbleText: {
    fontSize: 12.5,
    lineHeight: 18,
    color: COLORS.textMain,
  },
  chatTime: {
    fontSize: 10,
    color: COLORS.slate600,
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  fakeLinkText: {
    color: '#1D4ED8',
    textDecorationLine: 'underline',
    fontSize: 12.5,
  },
  pillWarmTag: {
    backgroundColor: COLORS.bgWarm,
    borderRadius: RADII.pill,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: 'flex-start',
  },
  pillWarmTagText: {
    fontSize: 11,
    color: COLORS.accent,
  },
  pillNeutralTag: {
    backgroundColor: '#F1F5F9',
    borderRadius: RADII.pill,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  pillNeutralText: {
    fontSize: 11,
    color: COLORS.textMain,
  },
  pillDangerTag: {
    backgroundColor: COLORS.dangerBg,
    borderRadius: RADII.pill,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  pillDangerText: {
    fontSize: 11,
    color: COLORS.danger,
  },
  prizeBanner: {
    backgroundColor: COLORS.bgWarm,
    borderColor: COLORS.accentBright,
    borderWidth: 2,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    gap: 6,
  },
  prizePill: {
    backgroundColor: COLORS.accent,
    borderRadius: RADII.pill,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  prizePillText: {
    color: COLORS.white,
    fontSize: 10.5,
  },
  prizeHeadline: {
    fontSize: 15,
    color: COLORS.textMain,
    textAlign: 'center',
  },
  prizeTimer: {
    fontSize: 12,
    color: COLORS.accentHover,
    textAlign: 'center',
  },
  greenMockBtn: {
    backgroundColor: COLORS.success,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  accentMockBtn: {
    backgroundColor: COLORS.accent,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
    alignItems: 'center',
    marginTop: 10,
  },
  whiteBtnText: {
    color: COLORS.white,
    fontSize: 12.5,
  },
  newsCardMock: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    padding: 10,
  },
  pageTitleLg: {
    fontSize: 18,
    color: COLORS.slate900,
    marginBottom: 4,
  },
  pageTitleMd: {
    fontSize: 15.5,
    color: COLORS.slate900,
  },
  pageTitleSm: {
    fontSize: 13.5,
    color: COLORS.slate900,
  },
  mutedTiny: {
    fontSize: 11,
    color: COLORS.slate600,
  },
  mutedSmall: {
    fontSize: 12,
    color: COLORS.slate600,
  },
  dangerSmallBold: {
    fontSize: 12.5,
    color: COLORS.danger,
    marginBottom: 6,
  },
  dangerTinyBold: {
    fontSize: 11,
    color: COLORS.danger,
    marginBottom: 4,
  },
  formBoxGray: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    padding: 10,
  },
  formBoxWarm: {
    backgroundColor: COLORS.bgWarm,
    borderWidth: 1,
    borderColor: '#FED7AA',
    borderRadius: 10,
    padding: 10,
  },
  fieldLabel: {
    fontSize: 11.5,
    color: COLORS.textMain,
    marginBottom: 4,
  },
  simInput: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
    fontSize: 12.5,
    color: COLORS.textMain,
  },
  callScreenDark: {
    flex: 1,
    backgroundColor: COLORS.slate900,
    padding: 14,
    justifyContent: 'space-around',
    alignItems: 'center',
    gap: 10,
  },
  callTagMuted: {
    fontSize: 11.5,
    color: '#94A3B8',
  },
  callUrgentRed: {
    fontSize: 11,
    color: '#FCA5A5',
  },
  callTitleWhite: {
    fontSize: 17,
    color: COLORS.white,
    marginTop: 2,
    textAlign: 'center',
  },
  callSubSlate: {
    fontSize: 12,
    color: '#CBD5E1',
    textAlign: 'center',
  },
  simVideoTile: {
    width: '100%',
    minHeight: 76,
    marginBottom: 8,
    borderRadius: RADII.sm,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#334155',
  },
  callVoiceBlue: {
    fontSize: 12.5,
    color: '#38BDF8',
    marginTop: 2,
    textAlign: 'center',
  },
  voiceWaves: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    height: 36,
  },
  voiceBar: {
    width: 5,
    height: 28,
    borderRadius: 999,
    backgroundColor: '#38BDF8',
  },
  captionBox: {
    width: '100%',
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    borderColor: 'rgba(255,255,255,0.2)',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
  },
  captionLabelBlue: {
    fontSize: 10.5,
    color: '#38BDF8',
    marginBottom: 4,
  },
  captionLabelAmber: {
    fontSize: 10.5,
    color: '#F59E0B',
    marginBottom: 4,
  },
  captionBodyWhite: {
    fontSize: 12,
    lineHeight: 18,
    color: '#F8FAFC',
  },
  waContainer: {
    flex: 1,
    backgroundColor: '#E7DDD3',
  },
  waHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#075E54',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  waAvatarGreen: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.success,
    borderWidth: 1.5,
    borderColor: '#BBF7D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  waAvatarText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '800',
  },
  waHeaderName: {
    color: COLORS.white,
    fontSize: 13.5,
  },
  waHeaderSub: {
    color: '#D1FAE5',
    fontSize: 11,
  },
  waBody: {
    flex: 1,
    padding: 12,
    gap: 10,
  },
  waIncomingBubble: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 10,
    maxWidth: '92%',
    alignSelf: 'flex-start',
  },
  waOutgoingBubble: {
    backgroundColor: '#DCF8C6',
    borderRadius: 12,
    padding: 10,
    maxWidth: '88%',
    alignSelf: 'flex-end',
  },
  apkCard: {
    marginTop: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 8,
  },
  apkBadge: {
    backgroundColor: COLORS.success,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  apkBadgeText: {
    color: COLORS.white,
    fontSize: 11,
  },
  monoBoldSmall: {
    fontSize: 12,
    color: COLORS.textMain,
  },
  monoMutedSmall: {
    fontSize: 11.5,
    color: COLORS.slate600,
  },
  installModalCard: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 14,
    padding: 14,
  },
  permsDangerBox: {
    backgroundColor: COLORS.dangerBg,
    borderWidth: 1,
    borderColor: COLORS.dangerBorder,
    borderRadius: 10,
    padding: 10,
    gap: 3,
  },
  permBullet: {
    fontSize: 11.5,
    color: '#7F1D1D',
  },
  modalBtnRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
  },
  accentSmallBtn: {
    backgroundColor: COLORS.accent,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  whiteSmallBold: {
    color: COLORS.white,
    fontSize: 12,
  },
  greenBannerNote: {
    backgroundColor: '#DCFCE7',
    borderWidth: 1,
    borderColor: '#86EFAC',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  greenBannerText: {
    color: '#14532D',
    fontSize: 11.5,
    textAlign: 'center',
  },
  videoFrameCard: {
    width: '100%',
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 10,
    padding: 10,
  },
  videoTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  liveRedPill: {
    backgroundColor: COLORS.danger,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  liveRedText: {
    color: COLORS.white,
    fontSize: 10,
  },
  mutedSlateLight: {
    color: '#CBD5E1',
    fontSize: 11.5,
  },
  officerBox: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: '#334155',
    borderWidth: 2,
    borderColor: '#F59E0B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  videoCallerText: {
    color: COLORS.white,
    fontSize: 13.5,
  },
  videoBadgeAmber: {
    color: '#FDE68A',
    fontSize: 11.5,
  },
  qrCard: {
    alignSelf: 'center',
    marginVertical: 8,
    padding: 8,
    borderWidth: 2,
    borderColor: COLORS.textMain,
    borderRadius: 8,
    backgroundColor: COLORS.white,
  },
  qrNoteGreen: {
    color: COLORS.success,
    fontSize: 11.5,
    textAlign: 'center',
  },
  upiCardWhite: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  upiAmountRed: {
    fontSize: 22,
    color: COLORS.danger,
    marginTop: 4,
  },
  pinDot: {
    width: 13,
    height: 13,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: '#94A3B8',
  },
  waBannerStrip: {
    backgroundColor: '#075E54',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  waBannerText: {
    color: COLORS.white,
    fontSize: 12,
  },
  searchCard: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    padding: 10,
    backgroundColor: COLORS.white,
  },
  emailHeaderBox: {
    backgroundColor: '#F8FAFC',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    padding: 12,
  },
  inspectableWrap: {
    position: 'relative',
    borderRadius: 8,
    padding: 4,
  },
  clueReadyBox: {
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: COLORS.accentBright,
    backgroundColor: 'rgba(255, 247, 237, 0.72)',
  },
  clueDoneBox: {
    borderWidth: 1.5,
    borderStyle: 'solid',
    borderColor: COLORS.success,
    backgroundColor: 'rgba(240, 253, 244, 0.8)',
  },
  cluePressed: {
    opacity: 0.75,
  },
  darkClueSurface: {
    backgroundColor: '#202632',
  },
  spotlightActiveBox: {
    borderWidth: 3,
    borderColor: COLORS.accentBright,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 237, 213, 0.94)',
    zIndex: 20,
  },
  magnifyBadge: {
    position: 'absolute',
    top: -11,
    right: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: COLORS.accentBright,
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 2,
    zIndex: 30,
  },
  magnifyBadgeText: {
    color: COLORS.white,
    fontSize: 11,
  },
  codePill: {
    alignSelf: 'center',
    backgroundColor: COLORS.bgWarm,
    borderWidth: 2,
    borderColor: COLORS.accentBright,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  codePillText: {
    fontSize: 18,
    letterSpacing: 1.5,
    color: COLORS.accentHover,
  },
});
