import React, { useRef, useState } from 'react';
import { MotionPressable } from '@/components/MotionPressable';
import { PageScrollView } from '@/components/PageScrollView';
import {
  Platform,
  type ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';

import { FakeScreenRenderer } from '@/components/FakeScreenRenderer';
import { AnimatedXPBar, ArcadeButton, MiniLabel } from '@/components/GameUI';
import { StarIcon } from '@/components/Icons';
import { SCENARIOS } from '@/data/scenarios';
import { interpolate, loc, type LevelNumber, type TrackId } from '@/data/scenarios.schema';
import { getLiveSpecByScriptedId } from '@/data/liveSpecs';
import { getTrackScenarios, TRACKS } from '@/data/tracks';
import { canPlayScenarioLive, isLiveFeatureFlagOn } from '@/engine/liveFeature';
import { useGame } from '@/engine/gameStore';
import { computeMaxScore, getBadgeKey, LEVEL_NUMBERS } from '@/engine/scoring';
import { SoundFX } from '@/engine/sound';
import {
  MONO_FONT,
  RADII,
  SHADOWS,
  SPACING,
  TOKENS,
  TRACKING,
  getBodyFont,
  getDisplayFont,
  useSafeWidth,
} from '@/theme/tokens';

const EMPTY_FLAG_IDS: string[] = [];
const EMPTY_FLAG_SET = new Set<string>();
const EMPTY_FLAG_NUMS: Record<string, number> = {};
const VOICE_PRACTICE_ID = 'voice-practice';

export default function WelcomeScreen() {
  const router = useRouter();
  const {
    lang,
    t,
    device,
    projectorMode,
    reducedMotion,
    scenarios,
    selectedPersona,
    setSelectedPersona,
    completedLevels,
    completedTracks,
    results,
    totalScore,
    liveAvailable,
    trainerLiveEnabled,
    prepareLevelQueue,
    prepareTrackQueue,
  } = useGame();
  const width = useSafeWidth();

  const isWide = width >= 900;
  const isTwoCol = width >= 720;
  const maxWidth = projectorMode ? 1320 : 1120;
  const scale = projectorMode ? 1.08 : 1;

  const [basicsExpanded, setBasicsExpanded] = useState(false);
  const nativeScrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const voicePracticeY = useRef(0);

  const activeScenarios = scenarios.length > 0 ? scenarios : SCENARIOS;
  const interactiveScenarios = TRACKS.flatMap((track) => track.id === 'basics' ? [] :
    getTrackScenarios(track.id, activeScenarios).map((scenario) => ({ trackId: track.id, scenario }))
  );
  const voicedScenarios = interactiveScenarios.filter(({ scenario }) => scenario.steps[scenario.startStep]?.audio);
  const liveScenarios = interactiveScenarios.filter(({ scenario }) => {
    const spec = getLiveSpecByScriptedId(scenario.id);
    return spec && canPlayScenarioLive({
      scenario, featureFlagOn: true, trainerLiveEnabled: true, serverHealthy: true,
      lang, liveLanguages: spec.liveLanguages,
    });
  });
  const completedCount = Object.keys(results).length;
  const hasProgress = completedCount > 0;
  const maxScore = Math.max(1, computeMaxScore(activeScenarios));
  const rankKey = getBadgeKey(totalScore, maxScore);

  const heroTargetTrack: TrackId = selectedPersona ?? 'chats';

  // Show the realistic courier SMS (or first scenario of active set) right in the hero
  const heroArtifactScenario =
    activeScenarios.find((s) => s.id === 'scn_2_courier_sms') ?? activeScenarios[0];
  const heroArtifactStep = heroArtifactScenario
    ? heroArtifactScenario.steps[heroArtifactScenario.startStep]
    : null;

  const handleStartLevel = (lvl: LevelNumber) => {
    SoundFX.play('click');
    prepareLevelQueue(lvl);
    const hasTimer = activeScenarios.some(
      (s) => s.level === lvl && Boolean(s.timedSeconds)
    );
    router.push(hasTimer ? '/briefing' : `/play/${lvl}`);
  };

  const handleStartTrack = (trackId: TrackId, startScenarioId?: string) => {
    if (trackId === 'basics' && !startScenarioId) {
      const nextBasicsLvl: LevelNumber =
        LEVEL_NUMBERS.find((lvl) => !completedLevels[lvl]) ?? 1;
      handleStartLevel(nextBasicsLvl);
      return;
    }
    SoundFX.play('click');
    prepareTrackQueue(trackId, startScenarioId);
    router.push(
      startScenarioId ? `/play/${trackId}?scenario=${startScenarioId}` : `/play/${trackId}`
    );
  };

  const handleShowVoicePractice = () => {
    SoundFX.play('click');
    if (Platform.OS === 'web') {
      document.getElementById(VOICE_PRACTICE_ID)?.scrollIntoView({
        behavior: reducedMotion ? 'instant' : 'smooth',
        block: 'start',
      });
    } else {
      nativeScrollRef.current?.scrollTo({ y: voicePracticeY.current, animated: !reducedMotion });
    }
  };

  const visibleTracks = TRACKS.filter(
    (tr) => getTrackScenarios(tr.id, activeScenarios).length > 0
  );
  // Order tracks smoothly when user taps a persona chip (matching card comes first without hiding any track)
  const orderedTracks = [...visibleTracks].sort((a, b) => {
    if (selectedPersona && a.id === selectedPersona && b.id !== selectedPersona) return -1;
    if (selectedPersona && b.id === selectedPersona && a.id !== selectedPersona) return 1;
    return a.order - b.order;
  });

  return (
    <PageScrollView contentContainerStyle={styles.scrollOuter} nativeScrollRef={nativeScrollRef}>
      {/* Editorial hero: evidence sheet + live artifact, no dark band */}
      <View style={styles.heroSection}>
        <View
          style={[
            styles.heroInner,
            {
              maxWidth,
              flexDirection: isWide ? 'row' : 'column',
              alignItems: isWide ? 'center' : 'stretch',
            },
          ]}
        >
          <View style={styles.heroCopyCol}>
            <View style={styles.eyebrowRow}>
              <View style={styles.eyebrowMark} />
              <MiniLabel lang={lang}>{t.heroBadge3}</MiniLabel>
            </View>

            <Text
              style={[
                styles.heroTitle,
                {
                  fontFamily: getDisplayFont(lang, '700'),
                  fontSize: (isWide ? 58 : 36) * scale,
                  lineHeight: (isWide ? 60 : 38) * scale,
                  letterSpacing: lang === 'en' ? (isWide ? TRACKING.display : -0.7) : 0,
                  ...(Platform.OS === 'web' && lang === 'en'
                    ? { textTransform: 'lowercase' as const }
                    : { textTransform: 'none' as const }),
                },
              ]}
            >
              {t.heroTitle}
            </Text>

            <Text
              style={[
                styles.heroLead,
                {
                  fontFamily: getBodyFont(lang, '400'),
                  fontSize: (isWide ? 17 : 15.5) * scale,
                  lineHeight: (isWide ? 28 : 24) * scale,
                },
              ]}
            >
              {t.heroLead}
            </Text>

            <View style={styles.heroActionsRow}>
              <ArcadeButton
                label={`${t.startLevelBtn} →`}
                variant="primary"
                lang={lang}
                reducedMotion={reducedMotion}
                onPress={() => handleStartTrack(heroTargetTrack)}
                style={styles.heroPrimaryBtn}
              />
              {voicedScenarios.length > 0 ? (
                <ArcadeButton
                  label={t.voicePracticeTitle}
                  variant="secondary"
                  lang={lang}
                  reducedMotion={reducedMotion}
                  onPress={handleShowVoicePractice}
                />
              ) : null}

              {hasProgress ? (
                <MotionPressable
                  onPress={() => {
                    SoundFX.play('click');
                    router.push('/summary');
                  }}
                  accessibilityRole="button"
                  style={({ pressed }) => [
                    styles.heroLinkBtn,
                    pressed && { opacity: 0.7 },
                  ]}
                >
                  <Text
                    style={[
                      styles.heroLinkText,
                      { fontFamily: getBodyFont(lang, '500') },
                    ]}
                  >
                    {t.viewSummaryBtn} ↗
                  </Text>
                </MotionPressable>
              ) : null}
            </View>

            {/* Progress only renders once the learner has answered at least 1 scenario */}
            {hasProgress ? (
              <View style={styles.progressQuietRow}>
                <View style={styles.progressMetaRow}>
                  <Text
                    style={[
                      styles.progressBadgeText,
                      { fontFamily: getBodyFont(lang, '600') },
                    ]}
                  >
                    {t.badgeTitles[rankKey]}
                  </Text>
                  <Text style={[styles.progressCountText, { fontFamily: MONO_FONT }]}>
                    {String(totalScore).padStart(2, '0')} / {String(maxScore).padStart(2, '0')}
                  </Text>
                </View>
                <AnimatedXPBar
                  progress={totalScore / maxScore}
                  color={TOKENS.ink}
                  height={6}
                  reducedMotion={reducedMotion}
                />
              </View>
            ) : null}
          </View>

          {/* Live phone preview */}
          {heroArtifactScenario && heroArtifactStep ? (
            <View style={styles.heroArtifactCol}>
              <View style={styles.artifactPanel}>
                <View style={styles.artifactPanelBody}>
                  <View style={styles.heroPhoneStage} accessible={false} pointerEvents="none">
                    <View style={styles.heroPhoneVolUp} />
                    <View style={styles.heroPhoneVolDown} />
                    <View style={styles.heroPhonePower} />
                    <View style={styles.artifactPhoneShell}>
                      <View style={styles.heroPhoneTopBezel}>
                        {device === 'iphone' ? (
                          <View style={styles.heroDynamicIsland} />
                        ) : (
                          <View style={styles.heroCameraRow}>
                            <View style={styles.heroSpeakerSlot} />
                            <View style={styles.heroCameraLens} />
                          </View>
                        )}
                      </View>

                      <View style={styles.artifactScreen}>
                        <View style={styles.artifactStatusBar}>
                          <Text style={styles.artifactStatusText}>10:24</Text>
                          <View style={styles.statusIconsRow}>
                            <Text style={styles.artifactStatusText}>5G</Text>
                            <View style={styles.batteryOutline}>
                              <View style={styles.batteryFill} />
                            </View>
                          </View>
                        </View>

                        <View style={styles.artifactViewportFill}>
                          <FakeScreenRenderer
                            scenario={heroArtifactScenario}
                            step={heroArtifactStep}
                            useVariant={false}
                            lang={lang}
                            device={device === 'laptop' ? 'android' : device}
                            isFrozen
                            reducedMotion
                            inspectedFlagIds={EMPTY_FLAG_IDS}
                            activeSpotlightRegionKeys={EMPTY_FLAG_SET}
                            flagNumberByRegion={EMPTY_FLAG_NUMS}
                          />
                        </View>

                        <View style={styles.heroSmsComposeRow}>
                          <View style={styles.heroSmsComposePill}>
                            <Text style={styles.heroSmsComposeText}>Text message · SMS</Text>
                          </View>
                          <View style={styles.heroSmsSendDot} />
                        </View>
                      </View>

                      <View style={styles.heroHomeBarWrap}>
                        <View style={styles.heroHomeBar} />
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          ) : null}
        </View>
      </View>

      <View
        nativeID={VOICE_PRACTICE_ID}
        onLayout={({ nativeEvent }) => { voicePracticeY.current = nativeEvent.layout.y; }}
        style={[styles.practiceModes, { maxWidth, flexDirection: isTwoCol ? 'row' : 'column' }]}
      >
        {voicedScenarios.length > 0 && (
          <View style={[styles.practiceMode, isTwoCol && styles.practiceModeColumn]}>
            <Text accessibilityRole="header" style={[styles.practiceModeTitle, { fontFamily: getDisplayFont(lang, '700') }]}>
              {t.voicePracticeTitle}
            </Text>
            <Text style={[styles.practiceModeDescription, { fontFamily: getBodyFont(lang, '400') }]}>
              {t.voicePracticeDescription}
            </Text>
            {voicedScenarios.map(({ scenario, trackId }) => (
              <MotionPressable key={scenario.id} accessibilityRole="button"
                onPress={() => handleStartTrack(trackId, scenario.id)}
                style={({ pressed }) => [styles.practiceModeAction, pressed && { opacity: 0.75 }]}>
                <Text style={[styles.practiceModeActionText, { fontFamily: getBodyFont(lang, '600') }]}>
                  {loc(scenario.teaser ?? scenario.learningObjective, lang)}
                </Text>
                <Text accessible={false} style={styles.practiceModeArrow}>→</Text>
              </MotionPressable>
            ))}
          </View>
        )}
        <View style={[styles.practiceMode, isTwoCol && styles.practiceModeColumn, styles.practiceModeLive]}>
          <Text accessibilityRole="header" style={[styles.practiceModeTitle, { fontFamily: getDisplayFont(lang, '700') }]}>
            {t.livePracticeTitle}
          </Text>
          <Text style={[styles.practiceModeDescription, { fontFamily: getBodyFont(lang, '400') }]}>
            {t.livePracticeDescription}
          </Text>
          {liveScenarios.length === 0 || !liveAvailable ? (
            <Text style={[styles.practiceModeStatus, { fontFamily: getBodyFont(lang, '600') }]}>
              {liveScenarios.length === 0 ? t.livePracticeLanguageUnavailable : t.livePracticeUnavailable}
            </Text>
          ) : liveScenarios.map(({ scenario }) => (
            <MotionPressable key={scenario.id} accessibilityRole="button"
              onPress={() => {
                SoundFX.play('click');
                router.push({ pathname: '/live/[scenarioId]', params: { scenarioId: scenario.id } });
              }}
              style={({ pressed }) => [styles.practiceModeAction, pressed && { opacity: 0.75 }]}>
              <Text style={[styles.practiceModeActionText, { fontFamily: getBodyFont(lang, '600') }]}>
                {loc(scenario.teaser ?? scenario.learningObjective, lang)}
              </Text>
              <Text accessible={false} style={styles.practiceModeArrow}>→</Text>
            </MotionPressable>
          ))}
        </View>
      </View>

      {/* Tracks catalog */}
      <View style={[styles.catalogSection, { maxWidth }]}>
        <View style={styles.catalogHeaderBlock}>
          <Text
            style={[
              styles.sectionHeading,
              {
                fontFamily: getDisplayFont(lang, '700'),
                fontSize: (isWide ? 34 : 26) * scale,
                lineHeight: (isWide ? 40 : 32) * scale,
                letterSpacing: lang === 'en' ? (isWide ? -0.9 : -0.3) : 0,
                ...(Platform.OS === 'web' && lang === 'en'
                  ? { textTransform: 'lowercase' as const }
                  : { textTransform: 'none' as const }),
              },
            ]}
          >
            {t.tracksTitle}
          </Text>

          <View style={styles.personaWrap}>
            <MiniLabel lang={lang}>{t.personaPrompt}</MiniLabel>
            <View style={styles.personaChipsRow}>
              {visibleTracks.map((tr) => {
                const active = selectedPersona === tr.id;
                return (
                  <MotionPressable
                    key={tr.id}
                    onPress={() => setSelectedPersona(active ? null : tr.id)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    style={[styles.personaChip, active && styles.personaChipActive]}
                  >
                    <Text
                      style={[
                        styles.personaChipText,
                        active && styles.personaChipTextActive,
                        { fontFamily: getBodyFont(lang, active ? '600' : '400') },
                      ]}
                    >
                      {t.tracks[tr.id].persona}
                    </Text>
                  </MotionPressable>
                );
              })}
            </View>
          </View>
        </View>

        <View style={styles.levelGrid}>
          {orderedTracks.map((tr, trIdx) => {
            const trackScns = getTrackScenarios(tr.id, activeScenarios);
            const hasPlayedInTrack = trackScns.some((s) => Boolean(results[s.id]));
            const completed =
              tr.id === 'basics'
                ? LEVEL_NUMBERS.every((l) => Boolean(completedLevels[l]))
                : Boolean(completedTracks[tr.id]) ||
                  (trackScns.length > 0 && trackScns.every((s) => Boolean(results[s.id])));
            const isMatched = selectedPersona === tr.id;
            const isHighlightedCta = isMatched || (!selectedPersona && tr.id === 'chats');
            const cardWidth = isTwoCol ? '48.2%' : '100%';
            const countLabel =
              trackScns.length === 1
                ? t.scenarioSingular
                : interpolate(t.scenariosPlural, { count: trackScns.length });

            return (
              <View
                key={tr.id}
                style={[
                  styles.levelCard,
                  { width: cardWidth },
                  styles.levelCardUnlocked,
                  isMatched && styles.trackCardMatched,
                ]}
              >
                <View style={styles.levelTopRow}>
                  <View style={styles.levelMetaGroup}>
                    <Text style={[styles.levelMetaText, { fontFamily: getBodyFont(lang, '400') }]}>
                      {countLabel}
                    </Text>
                  </View>

                  <View style={styles.levelIconsRow}>
                    {isMatched ? (
                      <View style={styles.recommendedChip}>
                        <Text
                          style={[
                            styles.recommendedChipText,
                            { fontFamily: getBodyFont(lang, '600') },
                            lang !== 'en' && { letterSpacing: 0, textTransform: 'none' },
                          ]}
                        >
                          {t.recommendedBadge}
                        </Text>
                      </View>
                    ) : null}

                    {tr.id !== 'basics' ? (
                      <MiniLabel lang={lang} style={styles.pilotMetaTag}>{t.pilotTag}</MiniLabel>
                    ) : null}

                    {hasPlayedInTrack && tr.id !== 'basics' ? (
                      <View style={styles.miniStarsRow}>
                        {trackScns.map((s) => {
                          const r = results[s.id];
                          const kind = !r
                            ? 'empty'
                            : r.finalScore === 2
                            ? 'full'
                            : r.finalScore === 1
                            ? 'half'
                            : 'empty';
                          return <StarIcon key={s.id} kind={kind} size={14} />;
                        })}
                      </View>
                    ) : null}
                  </View>
                </View>

                <View style={styles.levelBodyCopy}>
                  <Text
                    style={[
                      styles.levelTitle,
                      {
                        fontFamily: getDisplayFont(lang, '700'),
                        fontSize: 22 * scale,
                        lineHeight: 28 * scale,
                        letterSpacing: lang === 'en' ? -0.4 : 0,
                        ...(Platform.OS === 'web' && lang === 'en'
                          ? { textTransform: 'lowercase' as const }
                          : { textTransform: 'none' as const }),
                      },
                    ]}
                  >
                    {t.tracks[tr.id].title}
                  </Text>
                  <Text
                    style={[
                      styles.levelDesc,
                      {
                        fontFamily: getBodyFont(lang, '400'),
                        fontSize: 14 * scale,
                        lineHeight: 21 * scale,
                      },
                    ]}
                  >
                    {t.tracks[tr.id].desc}
                  </Text>

                  {tr.id === 'basics' ? (
                    <View style={styles.basicsDrawerWrap}>
                      <MotionPressable
                        onPress={() => {
                          SoundFX.play('click');
                          setBasicsExpanded((prev) => !prev);
                        }}
                        accessibilityRole="button"
                        accessibilityState={{ expanded: basicsExpanded }}
                        style={styles.basicsToggleBtn}
                      >
                        <Text
                          style={[
                            styles.basicsToggleText,
                            { fontFamily: getBodyFont(lang, '500') },
                          ]}
                        >
                          {basicsExpanded ? t.hideBasicsBtn : t.browseBasicsBtn}
                        </Text>
                      </MotionPressable>

                      {basicsExpanded ? (
                        <View style={styles.basicsLevelsGrid}>
                          {LEVEL_NUMBERS.map((lvl) => (
                            <MotionPressable
                              key={lvl}
                              onPress={() => handleStartLevel(lvl)}
                              accessibilityRole="button"
                              style={({ pressed }) => [
                                styles.basicsLvlChip,
                                completedLevels[lvl] && styles.basicsLvlChipDone,
                                pressed && { opacity: 0.75 },
                              ]}
                            >
                              <Text
                                style={[
                                  styles.basicsLvlChipText,
                                  { fontFamily: getBodyFont(lang, '600') },
                                ]}
                              >
                                {lvl}. {t.levels[lvl].title}
                                {lvl === 1 ? ` · ${t.startHereTag}` : ''}
                              </Text>
                            </MotionPressable>
                          ))}
                        </View>
                      ) : null}
                    </View>
                  ) : trackScns.length > 0 ? (
                    <View style={styles.trackScenariosList}>
                      {trackScns.map((scn, sIdx) => {
                        const done = Boolean(results[scn.id]);
                        const liveSpec = getLiveSpecByScriptedId(scn.id);
                        const isLiveScenario = Boolean(
                          scn.liveSpecId &&
                            liveSpec &&
                            scn.intensity !== 'sensitive' &&
                            scn.level === undefined &&
                            (!liveSpec.liveLanguages || liveSpec.liveLanguages.includes(lang))
                        );
                        const canPlayLive = canPlayScenarioLive({
                          scenario: scn,
                          featureFlagOn: isLiveFeatureFlagOn(),
                          trainerLiveEnabled,
                          serverHealthy: liveAvailable,
                          lang,
                          liveLanguages: getLiveSpecByScriptedId(scn.id)?.liveLanguages,
                        });
                        return (
                          <View
                            key={scn.id}
                            style={[
                              styles.trackScenarioRow,
                              done && styles.trackScenarioRowDone,
                            ]}
                          >
                            <MotionPressable
                              onPress={() => handleStartTrack(tr.id, scn.id)}
                              accessibilityRole="button"
                              style={({ pressed }) => [
                                styles.trackScenarioMain,
                                pressed && { opacity: 0.78 },
                              ]}
                            >
                              <View style={styles.trackScenarioTextWrap}>
                                <Text
                                  style={[
                                    styles.trackScenarioTitle,
                                    { fontFamily: getBodyFont(lang, '600') },
                                  ]}
                                >
                                  {loc(scn.teaser ?? scn.learningObjective, lang)}
                                </Text>
                                {scn.steps[scn.startStep]?.audio && (
                                  <Text style={[styles.liveScenarioTagText, { fontFamily: getBodyFont(lang, '700') }]}>
                                    {t.voicePracticeTag}
                                  </Text>
                                )}
                              </View>
                              {!canPlayLive && sIdx === 0 ? (
                                <View style={styles.startHerePill}>
                                  <Text
                                    style={[
                                      styles.startHerePillText,
                                      { fontFamily: getBodyFont(lang, '700') },
                                    ]}
                                  >
                                    {t.startHereTag}
                                  </Text>
                                </View>
                              ) : !canPlayLive && done ? (
                                <Text
                                  style={[
                                    styles.trackScenarioDoneMark,
                                    { fontFamily: getBodyFont(lang, '700') },
                                  ]}
                                >
                                  ✓
                                </Text>
                              ) : null}
                            </MotionPressable>
                            {canPlayLive ? (
                              <MotionPressable
                                onPress={() => {
                                  SoundFX.play('click');
                                  router.push({ pathname: '/live/[scenarioId]', params: { scenarioId: scn.id } });
                                }}
                                accessibilityRole="button"
                                style={styles.recommendedChip}
                              >
                                <Text
                                  style={[
                                    styles.startHerePillText,
                                    { fontFamily: getBodyFont(lang, '700') },
                                  ]}
                                >
                                  {t.playLiveBtn}
                                </Text>
                              </MotionPressable>
                            ) : isLiveScenario ? (
                              <View style={styles.liveScenarioTag} accessibilityLabel={t.liveTag}>
                                <Text
                                  style={[
                                    styles.liveScenarioTagText,
                                    { fontFamily: getBodyFont(lang, '700') },
                                  ]}
                                >
                                  {t.liveTag}
                                </Text>
                              </View>
                            ) : null}
                          </View>
                        );
                      })}
                    </View>
                  ) : null}
                </View>

                {tr.id === 'basics' ? (
                  <View style={styles.levelFooterRow}>
                    <Text
                      style={[
                        styles.statusDoneText,
                        !completed && styles.statusHidden,
                        { fontFamily: getBodyFont(lang, '600') },
                      ]}
                    >
                      {completed ? `✓ ${t.levelCompleted}` : ''}
                    </Text>
                    <ArcadeButton
                      label={completed ? t.replayLevelBtn : t.startLevelBtn}
                      variant={isHighlightedCta && !completed ? 'primary' : 'secondary'}
                      compact
                      lang={lang}
                      reducedMotion={reducedMotion}
                      onPress={() => handleStartTrack(tr.id)}
                    />
                  </View>
                ) : completed ? (
                  <View style={styles.levelFooterRow}>
                    <Text
                      style={[
                        styles.statusDoneText,
                        { fontFamily: getBodyFont(lang, '600') },
                      ]}
                    >
                      {`✓ ${t.levelCompleted}`}
                    </Text>
                  </View>
                ) : null}
              </View>
            );
          })}
        </View>
      </View>
    </PageScrollView>
  );
}

const styles = StyleSheet.create({
  scrollOuter: {
    paddingBottom: SPACING.s64,
  },
  heroSection: {
    width: '100%',
    paddingVertical: SPACING.s48,
    paddingHorizontal: SPACING.lg,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(18, 17, 16, 0.16)',
  },
  heroInner: {
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'space-between',
    gap: SPACING.s40,
  },
  heroCopyCol: {
    flex: 1.15,
    maxWidth: 620,
    gap: SPACING.lg,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
  },
  eyebrowMark: {
    width: 7,
    height: 7,
    backgroundColor: TOKENS.accent,
    transform: [{ rotate: '45deg' }],
  },
  eyebrowSep: {
    color: TOKENS.rule,
    fontSize: 11,
  },
  heroTitle: {
    color: TOKENS.ink,
  },
  heroLead: {
    color: TOKENS.muted,
    maxWidth: 560,
  },
  heroActionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    gap: SPACING.lg,
    marginTop: SPACING.xs,
  },
  heroPrimaryBtn: {
    paddingHorizontal: 30,
    minHeight: 50,
  },
  heroLinkBtn: {
    paddingVertical: 8,
    paddingHorizontal: 2,
  },
  heroLinkText: {
    color: TOKENS.ink,
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  progressQuietRow: {
    gap: 7,
    maxWidth: 320,
    marginTop: SPACING.xs,
  },
  progressMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressBadgeText: {
    color: TOKENS.ink,
    fontSize: 12.5,
  },
  progressCountText: {
    color: TOKENS.muted,
    fontSize: 12,
    letterSpacing: 0.4,
  },
  heroArtifactCol: {
    width: '100%',
    maxWidth: 372,
    alignSelf: 'center',
  },
  artifactPanel: {
    width: '100%',
    backgroundColor: TOKENS.surface,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    borderRadius: RADII.md,
    overflow: 'hidden',
    ...(SHADOWS.md as object),
  },
  artifactPanelHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: TOKENS.ink,
  },
  artifactPanelHeadLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 999,
    backgroundColor: TOKENS.accent,
    borderWidth: 1,
    borderColor: TOKENS.ink,
  },
  artifactPanelLabel: {
    fontSize: 10.5,
    color: TOKENS.muted,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  artifactPanelCase: {
    fontSize: 10.5,
    color: TOKENS.ink,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  artifactPanelBody: {
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 18,
    backgroundColor: TOKENS.bg,
  },
  heroPhoneStage: {
    position: 'relative',
    width: '100%',
    maxWidth: 262,
    alignSelf: 'center',
    paddingHorizontal: 3,
  },
  heroPhoneVolUp: {
    position: 'absolute',
    left: 0,
    top: 74,
    width: 3,
    height: 26,
    borderTopLeftRadius: 2,
    borderBottomLeftRadius: 2,
    backgroundColor: '#3A3733',
  },
  heroPhoneVolDown: {
    position: 'absolute',
    left: 0,
    top: 108,
    width: 3,
    height: 26,
    borderTopLeftRadius: 2,
    borderBottomLeftRadius: 2,
    backgroundColor: '#3A3733',
  },
  heroPhonePower: {
    position: 'absolute',
    right: 0,
    top: 88,
    width: 3,
    height: 40,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
    backgroundColor: '#3A3733',
  },
  artifactPhoneShell: {
    width: '100%',
    backgroundColor: TOKENS.ink,
    borderRadius: 30,
    padding: 7,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    ...(SHADOWS.card as object),
  },
  heroPhoneTopBezel: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 2,
    paddingBottom: 7,
  },
  heroDynamicIsland: {
    width: 60,
    height: 13,
    borderRadius: 999,
    backgroundColor: '#020202',
    borderWidth: 1,
    borderColor: '#2C2926',
  },
  heroCameraRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  heroSpeakerSlot: {
    width: 34,
    height: 4,
    borderRadius: 999,
    backgroundColor: '#2C2926',
  },
  heroCameraLens: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#57534C',
    borderWidth: 1,
    borderColor: '#7A746B',
  },
  artifactScreen: {
    backgroundColor: TOKENS.white,
    borderRadius: 22,
    overflow: 'hidden',
    minHeight: 378,
    justifyContent: 'space-between',
  },
  artifactStatusBar: {
    backgroundColor: '#171614',
    paddingHorizontal: 14,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusIconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  batteryOutline: {
    width: 17,
    height: 9,
    borderRadius: 2.5,
    borderWidth: 1,
    borderColor: '#9C968C',
    padding: 1,
  },
  batteryFill: {
    flex: 1,
    width: '82%',
    backgroundColor: '#E7E2D9',
    borderRadius: 1,
  },
  artifactStatusText: {
    color: '#E7E2D9',
    fontSize: 10.5,
    fontWeight: '700',
  },
  artifactViewportFill: {
    flex: 1,
  },
  heroSmsComposeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 9,
    backgroundColor: '#F3F0EA',
    borderTopWidth: 1,
    borderTopColor: '#DCD7CD',
  },
  heroSmsComposePill: {
    flex: 1,
    backgroundColor: TOKENS.white,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#CFC9BE',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  heroSmsComposeText: {
    fontSize: 11,
    color: '#6B665E',
  },
  heroSmsSendDot: {
    width: 24,
    height: 24,
    borderRadius: 999,
    backgroundColor: '#CFC9BE',
  },
  heroHomeBarWrap: {
    alignItems: 'center',
    paddingTop: 7,
    paddingBottom: 2,
  },
  heroHomeBar: {
    width: 74,
    height: 4,
    borderRadius: 999,
    backgroundColor: '#57534C',
  },
  artifactCaptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: TOKENS.ink,
  },
  artifactCaptionText: {
    fontSize: 10.5,
    color: TOKENS.muted,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  inspectStamp: {
    width: 11,
    height: 11,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    backgroundColor: TOKENS.accent,
    transform: [{ rotate: '45deg' }],
  },
  catalogSection: {
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.s48,
    gap: SPACING.xxl,
  },
  practiceModes: {
    width: '100%',
    alignSelf: 'center',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.s32,
    alignItems: 'flex-start',
    gap: SPACING.md,
  },
  practiceMode: {
    alignSelf: 'stretch',
    minWidth: 0,
    padding: SPACING.lg,
    gap: SPACING.sm,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: TOKENS.rule,
    backgroundColor: TOKENS.surface,
  },
  practiceModeColumn: { flex: 1 },
  practiceModeLive: {
    backgroundColor: TOKENS.accentTint,
  },
  practiceModeTitle: { color: TOKENS.ink, fontSize: 21, lineHeight: 29 },
  practiceModeDescription: { color: TOKENS.muted, fontSize: 14, lineHeight: 20 },
  practiceModeStatus: { color: TOKENS.accentText, fontSize: 13, lineHeight: 19 },
  practiceModeAction: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADII.sm,
    borderWidth: 1,
    borderColor: TOKENS.rule,
    backgroundColor: TOKENS.surface,
  },
  practiceModeActionText: { flex: 1, color: TOKENS.ink, fontSize: 13.5, lineHeight: 19 },
  practiceModeArrow: { color: TOKENS.accentText, fontSize: 17 },
  catalogHeaderBlock: {
    gap: SPACING.sm,
  },
  sectionHeading: {
    color: TOKENS.ink,
    marginTop: 2,
  },
  personaWrap: {
    gap: 8,
    marginTop: 4,
  },
  personaChipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  personaChip: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: RADII.sm,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    backgroundColor: TOKENS.surface,
  },
  personaChipActive: {
    backgroundColor: TOKENS.ink,
    borderColor: TOKENS.ink,
  },
  personaChipText: {
    fontSize: 12.5,
    color: TOKENS.ink,
  },
  personaChipTextActive: {
    color: TOKENS.heroInk,
  },
  liveScenarioTag: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: RADII.sm,
    borderWidth: 1,
    borderColor: TOKENS.accentText,
    backgroundColor: TOKENS.accentTint,
  },
  liveScenarioTagText: {
    color: TOKENS.accentText,
    fontSize: 10,
  },
  levelGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: SPACING.xl,
  },
  levelCard: {
    borderRadius: RADII.md,
    borderWidth: 1,
    padding: SPACING.xl,
    justifyContent: 'space-between',
    gap: SPACING.md,
  },
  levelCardUnlocked: {
    backgroundColor: TOKENS.surface,
    borderColor: TOKENS.ink,
    ...(SHADOWS.card as object),
  },
  trackCardMatched: {
    borderColor: TOKENS.accent,
    borderWidth: 2,
  },
  levelTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    flexWrap: 'wrap',
  },
  levelMetaGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 1,
  },
  caseNumber: {
    fontSize: 10.5,
    color: TOKENS.accentText,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  levelMetaText: {
    fontSize: 12.5,
    color: TOKENS.muted,
  },
  pilotMetaTag: {
    fontSize: 9.5,
    letterSpacing: 1.1,
  },
  levelIconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  miniStarsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  levelBodyCopy: {
    gap: 7,
    flex: 1,
  },
  levelTitle: {
    color: TOKENS.ink,
  },
  levelDesc: {
    color: TOKENS.muted,
  },
  recommendedChip: {
    backgroundColor: TOKENS.accent,
    borderColor: TOKENS.ink,
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 7,
    paddingVertical: 2,
    transform: [{ rotate: '-2deg' }],
  },
  trackScenariosList: {
    marginTop: 8,
    gap: 6,
  },
  trackScenarioRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: RADII.xs,
    borderWidth: 1,
    borderColor: TOKENS.rule,
    backgroundColor: TOKENS.surfaceSubtle,
  },
  trackScenarioRowDone: {
    borderColor: TOKENS.success,
    backgroundColor: TOKENS.successBg,
  },
  trackScenarioTextWrap: {
    flex: 1,
  },
  trackScenarioMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  trackScenarioTitle: {
    fontSize: 12.5,
    lineHeight: 17,
    color: TOKENS.ink,
  },
  startHerePill: {
    backgroundColor: TOKENS.warnBg,
    borderWidth: 1,
    borderColor: TOKENS.accent,
    borderRadius: RADII.xs,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  startHerePillText: {
    fontSize: 10.5,
    color: TOKENS.accentText,
  },
  trackScenarioDoneMark: {
    fontSize: 12,
    color: TOKENS.success,
  },
  recommendedChipText: {
    fontSize: 10,
    color: TOKENS.ink,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  basicsDrawerWrap: {
    marginTop: 6,
    gap: 8,
  },
  basicsToggleBtn: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
  },
  basicsToggleText: {
    fontSize: 12.5,
    color: TOKENS.accentText,
    textDecorationLine: 'underline',
  },
  basicsLevelsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  basicsLvlChip: {
    backgroundColor: TOKENS.surfaceSubtle,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    borderRadius: RADII.xs,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  basicsLvlChipDone: {
    backgroundColor: TOKENS.successBg,
    borderColor: TOKENS.ink,
  },
  basicsLvlChipText: {
    fontSize: 11.5,
    color: TOKENS.ink,
  },
  levelFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: TOKENS.rule,
  },
  statusDoneText: {
    fontSize: 12.5,
    color: TOKENS.success,
  },
  statusHidden: {
    opacity: 0,
  },
});
