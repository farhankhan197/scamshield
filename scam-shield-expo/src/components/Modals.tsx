import React from 'react';
import { MotionPressable } from '@/components/MotionPressable';
import { Modal, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ArcadeButton } from '@/components/GameUI';
import { interpolate, loc, type LevelNumber, type TrackId } from '@/data/scenarios.schema';
import { TRACK_IDS } from '@/data/tracks';
import { useGame } from '@/engine/gameStore';
import { getMissedFlagsRanked, LEVEL_NUMBERS } from '@/engine/scoring';
import { SoundFX } from '@/engine/sound';
import { RADII, SHADOWS, SPACING, TOKENS, getBodyFont, getDisplayFont } from '@/theme/tokens';

export function ModalsHost({
  onJumpLevel,
  onJumpTrack,
  onJumpSummary,
  onExitToMap,
}: {
  onJumpLevel?: (lvl: LevelNumber) => void;
  onJumpTrack?: (trackId: TrackId) => void;
  onJumpSummary?: () => void;
  onExitToMap?: () => void;
}) {
  const {
    lang,
    t,
    scenarios,
    modal,
    projectorMode,
    reducedMotion,
    missedFlagCounts,
    trainerLiveEnabled,
    closeModal,
    openModal,
    toggleProjector,
    toggleTrainerLive,
    resetSession,
  } = useGame();

  if (modal === 'none') return null;

  if (modal === 'pause') {
    return (
      <Modal visible transparent animationType="fade" onRequestClose={closeModal}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={[styles.modalTitle, { fontFamily: getDisplayFont(lang, '700') }]}>
              {t.pauseModalTitle}
            </Text>
            <Text style={[styles.modalSub, { fontFamily: getBodyFont(lang, '400'), marginTop: 6 }]}>
              {t.pauseModalBody}
            </Text>
            <View style={styles.actionRow}>
              <ArcadeButton
                label={t.resumeBtn}
                variant="primary"
                lang={lang}
                reducedMotion={reducedMotion}
                onPress={() => {
                  SoundFX.play('click');
                  closeModal();
                }}
              />
              <ArcadeButton
                label={t.exitToMapBtn}
                variant="secondary"
                lang={lang}
                reducedMotion={reducedMotion}
                onPress={() => {
                  SoundFX.play('click');
                  closeModal();
                  onExitToMap?.();
                }}
              />
            </View>
          </View>
        </View>
      </Modal>
    );
  }

  if (modal === 'discuss') {
    return (
      <Modal visible transparent animationType="fade" onRequestClose={closeModal}>
        <View style={styles.discussBackdrop}>
          <View style={styles.discussCard}>
            <View style={styles.pillBadge}>
              <Text style={[styles.pillText, { fontFamily: getBodyFont(lang, '800') }]}>
                {t.facilitatorBtn}
              </Text>
            </View>
            <Text style={[styles.discussTitle, { fontFamily: getDisplayFont(lang, '800') }]}>
              {t.discussTitle}
            </Text>
            <Text style={[styles.discussPrompt, { fontFamily: getBodyFont(lang, '400') }]}>
              {t.discussPrompt}
            </Text>
            <ArcadeButton
              label={t.discussResumeBtn}
              variant="primary"
              lang={lang}
              reducedMotion={reducedMotion}
              onPress={() => {
                SoundFX.play('click');
                closeModal();
              }}
            />
          </View>
        </View>
      </Modal>
    );
  }

  if (modal === 'facilitator') {
    const missedList = getMissedFlagsRanked(missedFlagCounts);
    const maxCount = missedList[0]?.[1].count || 1;
    return (
      <Modal visible transparent animationType="fade" onRequestClose={closeModal}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.modalHeader}>
                <Text style={[styles.modalTitle, { fontFamily: getDisplayFont(lang, '800') }]}>
                  {t.facTitle}
                </Text>
                <MotionPressable
                  onPress={closeModal}
                  accessibilityRole="button"
                  accessibilityLabel={t.closeFacAria}
                  style={({ pressed }) => [styles.closeBtn, pressed && styles.pressed]}
                >
                  <Text style={styles.closeBtnText}>✕</Text>
                </MotionPressable>
              </View>
              <Text style={[styles.modalSub, { fontFamily: getBodyFont(lang, '400') }]}>
                {t.facSub}
              </Text>

              <View style={styles.facActions}>
                <ArcadeButton
                  label={`${t.facProjectorLabel}: ${projectorMode ? t.onText : t.offText}`}
                  variant={projectorMode ? 'primary' : 'secondary'}
                  compact
                  lang={lang}
                  reducedMotion={reducedMotion}
                  onPress={toggleProjector}
                />

                <ArcadeButton
                  label={`${t.facLiveToggle}: ${trainerLiveEnabled ? t.onText : t.offText}`}
                  variant={trainerLiveEnabled ? 'primary' : 'secondary'}
                  compact
                  lang={lang}
                  reducedMotion={reducedMotion}
                  onPress={toggleTrainerLive}
                />

                <ArcadeButton
                  label={t.facDiscussBtn}
                  variant="secondary"
                  compact
                  lang={lang}
                  reducedMotion={reducedMotion}
                  onPress={() => {
                    SoundFX.play('click');
                    openModal('discuss');
                  }}
                />
              </View>

              <View style={styles.sectionBlock}>
                <Text style={[styles.sectionLabel, { fontFamily: getBodyFont(lang, '800') }]}>
                  {t.facTracksLabel}
                </Text>
                <View style={styles.jumpRow}>
                  {TRACK_IDS.map((tid) => (
                    <MotionPressable
                      key={tid}
                      onPress={() => {
                        SoundFX.play('click');
                        closeModal();
                        onJumpTrack?.(tid);
                      }}
                      style={({ pressed }) => [styles.jumpChipHighlight, pressed && styles.pressed]}
                    >
                      <Text style={[styles.jumpChipHighlightText, { fontFamily: getBodyFont(lang, '700') }]}>
                        {t.tracks[tid].title}
                      </Text>
                    </MotionPressable>
                  ))}
                </View>
              </View>

              <View style={styles.sectionBlock}>
                <Text style={[styles.sectionLabel, { fontFamily: getBodyFont(lang, '800') }]}>
                  {t.facSkipLabel}
                </Text>
                <View style={styles.jumpRow}>
                  {LEVEL_NUMBERS.map((lvl) => (
                    <MotionPressable
                      key={lvl}
                      onPress={() => {
                        SoundFX.play('click');
                        closeModal();
                        onJumpLevel?.(lvl);
                      }}
                      style={({ pressed }) => [styles.jumpChip, pressed && styles.pressed]}
                    >
                      <Text style={[styles.jumpChipText, { fontFamily: getBodyFont(lang, '700') }]}>
                        {t.levelWord} {lvl}
                      </Text>
                    </MotionPressable>
                  ))}
                  <MotionPressable
                    onPress={() => {
                      SoundFX.play('click');
                      closeModal();
                      onJumpSummary?.();
                    }}
                    style={({ pressed }) => [styles.jumpChipHighlight, pressed && styles.pressed]}
                  >
                    <Text style={[styles.jumpChipHighlightText, { fontFamily: getBodyFont(lang, '800') }]}>
                      {t.facJumpSummary}
                    </Text>
                  </MotionPressable>
                </View>
              </View>

              <View style={styles.analyticsBox}>
                <Text style={[styles.analyticsTitle, { fontFamily: getDisplayFont(lang, '700') }]}>
                  {t.facSourcesTitle}
                </Text>
                {scenarios
                  .filter((s) => Boolean(s.trackId || s.sources?.length || s.verify?.length))
                  .map((scn) => (
                    <View key={scn.id} style={styles.analyticsItem}>
                      <Text style={[styles.analyticsRow, { fontFamily: getBodyFont(lang, '700') }]}>
                        [{scn.id}] {loc(scn.reveal.source.label, lang)} ({scn.reveal.source.type})
                      </Text>
                      {scn.sources && scn.sources.length > 0 ? (
                        <Text style={[styles.analyticsEmpty, { fontFamily: getBodyFont(lang, '400') }]}>
                          {t.facSourceVerified}: {scn.sources.join(' · ')}
                        </Text>
                      ) : null}
                      {scn.verify && scn.verify.length > 0 ? (
                        <Text style={[styles.analyticsEmpty, { color: TOKENS.danger, fontFamily: getBodyFont(lang, '600') }]}>
                          {t.facSourcePending}: {scn.verify.join(' | ')}
                        </Text>
                      ) : null}
                      {scn.reveal.source.verificationNote ? (
                        <Text style={[styles.analyticsEmpty, { fontFamily: getBodyFont(lang, '400') }]}>
                          {loc(scn.reveal.source.verificationNote, lang)}
                        </Text>
                      ) : null}
                    </View>
                  ))}
              </View>

              <View style={styles.analyticsBox}>
                <Text style={[styles.analyticsTitle, { fontFamily: getDisplayFont(lang, '700') }]}>
                  {t.facAnalyticsTitle}
                </Text>
                {missedList.length === 0 ? (
                  <Text style={[styles.analyticsEmpty, { fontFamily: getBodyFont(lang, '400') }]}>
                    {t.facNoData}
                  </Text>
                ) : (
                  missedList.map(([id, info]) => {
                    const barPct = Math.max(12, Math.round((info.count / maxCount) * 100));
                    return (
                      <View key={id} style={styles.analyticsItem}>
                        <Text
                          style={[styles.analyticsRow, { fontFamily: getBodyFont(lang, '600') }]}
                        >
                          • [{info.module}] {loc(info.title, lang)} —{' '}
                          {interpolate(t.facMissedTimes, { count: info.count })}
                        </Text>
                        <View style={styles.analyticsBarTrack}>
                          <View style={[styles.analyticsBarFill, { width: `${barPct}%` }]} />
                        </View>
                      </View>
                    );
                  })
                )}
              </View>

              <ArcadeButton
                label={t.facResetBtn}
                variant="danger"
                compact
                lang={lang}
                reducedMotion={reducedMotion}
                onPress={() => {
                  SoundFX.play('click');
                  resetSession();
                  onExitToMap?.();
                }}
              />
            </ScrollView>
          </View>
        </View>
      </Modal>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(18, 17, 16, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  modalCard: {
    width: '100%',
    maxWidth: 580,
    maxHeight: '88%',
    backgroundColor: TOKENS.surface,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    padding: SPACING.xxl,
    overflow: 'hidden',
    ...(SHADOWS.md as object),
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  modalTitle: {
    fontSize: 26,
    letterSpacing: -0.5,
    textTransform: 'lowercase',
    color: TOKENS.ink,
  },
  modalSub: {
    fontSize: 13.5,
    color: TOKENS.muted,
    marginBottom: 14,
  },
  closeBtn: {
    minWidth: 36,
    minHeight: 36,
    borderRadius: RADII.xs,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    backgroundColor: TOKENS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    fontSize: 14,
    color: TOKENS.ink,
    fontWeight: '700',
  },
  actionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 8,
  },
  facActions: {
    gap: 10,
    marginBottom: 16,
  },
  sectionBlock: {
    marginBottom: 16,
  },
  sectionLabel: {
    fontSize: 10.5,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: TOKENS.muted,
    marginBottom: 8,
  },
  jumpRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
  },
  jumpChip: {
    minHeight: 34,
    paddingHorizontal: 11,
    borderRadius: RADII.xs,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    backgroundColor: TOKENS.surface,
    justifyContent: 'center',
  },
  jumpChipText: {
    fontSize: 12.5,
    color: TOKENS.ink,
  },
  jumpChipHighlight: {
    minHeight: 34,
    paddingHorizontal: 11,
    borderRadius: RADII.xs,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    backgroundColor: TOKENS.accent,
    justifyContent: 'center',
  },
  jumpChipHighlightText: {
    fontSize: 12.5,
    color: TOKENS.ink,
  },
  analyticsBox: {
    backgroundColor: TOKENS.surfaceSubtle,
    borderRadius: RADII.sm,
    borderWidth: 1,
    borderColor: TOKENS.rule,
    padding: 12,
    marginBottom: 16,
    gap: 8,
  },
  analyticsTitle: {
    fontSize: 16,
    letterSpacing: -0.2,
    color: TOKENS.ink,
  },
  analyticsEmpty: {
    fontSize: 12.5,
    color: TOKENS.muted,
  },
  analyticsItem: {
    gap: 4,
  },
  analyticsRow: {
    fontSize: 12.5,
    color: TOKENS.ink,
  },
  analyticsBarTrack: {
    height: 6,
    borderRadius: 0,
    backgroundColor: TOKENS.surface,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    overflow: 'hidden',
  },
  analyticsBarFill: {
    height: '100%',
    backgroundColor: TOKENS.danger,
  },
  discussBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(18, 17, 16, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  discussCard: {
    maxWidth: 660,
    backgroundColor: TOKENS.surface,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    padding: 30,
    alignItems: 'center',
    gap: 15,
    ...(SHADOWS.md as object),
  },
  pillBadge: {
    backgroundColor: TOKENS.accent,
    borderColor: TOKENS.ink,
    borderWidth: 1,
    borderRadius: 4,
    paddingHorizontal: 9,
    paddingVertical: 3,
    transform: [{ rotate: '-2deg' }],
  },
  pillText: {
    color: TOKENS.ink,
    fontSize: 9.5,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  discussTitle: {
    color: TOKENS.ink,
    fontSize: 36,
    letterSpacing: -0.9,
    textTransform: 'lowercase',
    textAlign: 'center',
  },
  discussPrompt: {
    color: TOKENS.muted,
    fontSize: 16,
    lineHeight: 25,
    textAlign: 'center',
    marginBottom: 8,
  },
  pressed: {
    opacity: 0.78,
  },
});