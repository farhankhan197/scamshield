import React from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ArcadeButton } from '@/components/GameUI';
import { interpolate, loc, type LevelNumber } from '@/data/scenarios.schema';
import { useGame } from '@/engine/gameStore';
import { getMissedFlagsRanked, LEVEL_NUMBERS } from '@/engine/scoring';
import { SoundFX } from '@/engine/sound';
import { RADII, SHADOWS, SPACING, TOKENS, getBodyFont, getDisplayFont } from '@/theme/tokens';

export function ModalsHost({
  onJumpLevel,
  onJumpSummary,
  onExitToMap,
}: {
  onJumpLevel?: (lvl: LevelNumber) => void;
  onJumpSummary?: () => void;
  onExitToMap?: () => void;
}) {
  const {
    lang,
    t,
    modal,
    projectorMode,
    reducedMotion,
    missedFlagCounts,
    closeModal,
    openModal,
    toggleProjector,
    unlockAllLevels,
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
                <Pressable
                  onPress={closeModal}
                  accessibilityRole="button"
                  accessibilityLabel={t.closeFacAria}
                  style={({ pressed }) => [styles.closeBtn, pressed && styles.pressed]}
                >
                  <Text style={styles.closeBtnText}>✕</Text>
                </Pressable>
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
                  {t.facSkipLabel}
                </Text>
                <View style={styles.jumpRow}>
                  {LEVEL_NUMBERS.map((lvl) => (
                    <Pressable
                      key={lvl}
                      onPress={() => {
                        SoundFX.play('click');
                        unlockAllLevels();
                        closeModal();
                        onJumpLevel?.(lvl);
                      }}
                      style={({ pressed }) => [styles.jumpChip, pressed && styles.pressed]}
                    >
                      <Text style={[styles.jumpChipText, { fontFamily: getBodyFont(lang, '700') }]}>
                        {t.levelWord} {lvl}
                      </Text>
                    </Pressable>
                  ))}
                  <Pressable
                    onPress={() => {
                      SoundFX.play('click');
                      unlockAllLevels();
                      closeModal();
                      onJumpSummary?.();
                    }}
                    style={({ pressed }) => [styles.jumpChipHighlight, pressed && styles.pressed]}
                  >
                    <Text style={[styles.jumpChipHighlightText, { fontFamily: getBodyFont(lang, '800') }]}>
                      {t.facJumpSummary}
                    </Text>
                  </Pressable>
                </View>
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
    backgroundColor: 'rgba(22, 35, 59, 0.65)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.lg,
  },
  modalCard: {
    width: '100%',
    maxWidth: 560,
    maxHeight: '88%',
    backgroundColor: TOKENS.surface,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: TOKENS.rule,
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
    fontSize: 22,
    color: TOKENS.ink,
  },
  modalSub: {
    fontSize: 14,
    color: TOKENS.muted,
    marginBottom: 14,
  },
  closeBtn: {
    minWidth: 36,
    minHeight: 36,
    borderRadius: RADII.sm,
    borderWidth: 1,
    borderColor: TOKENS.ruleStrong,
    backgroundColor: TOKENS.surfaceSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: {
    fontSize: 15,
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
    fontSize: 13.5,
    color: TOKENS.ink,
    marginBottom: 8,
  },
  jumpRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  jumpChip: {
    minHeight: 36,
    paddingHorizontal: 12,
    borderRadius: RADII.sm,
    borderWidth: 1,
    borderColor: TOKENS.ruleStrong,
    backgroundColor: TOKENS.surface,
    justifyContent: 'center',
  },
  jumpChipText: {
    fontSize: 13,
    color: TOKENS.ink,
  },
  jumpChipHighlight: {
    minHeight: 36,
    paddingHorizontal: 12,
    borderRadius: RADII.sm,
    borderWidth: 1,
    borderColor: TOKENS.ink,
    backgroundColor: TOKENS.accentTint,
    justifyContent: 'center',
  },
  jumpChipHighlightText: {
    fontSize: 13,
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
    fontSize: 15,
    color: TOKENS.ink,
  },
  analyticsEmpty: {
    fontSize: 13.5,
    color: TOKENS.muted,
  },
  analyticsItem: {
    gap: 4,
  },
  analyticsRow: {
    fontSize: 13,
    color: TOKENS.ink,
  },
  analyticsBarTrack: {
    height: 6,
    borderRadius: 999,
    backgroundColor: TOKENS.surface,
    overflow: 'hidden',
  },
  analyticsBarFill: {
    height: '100%',
    backgroundColor: TOKENS.danger,
    borderRadius: 999,
  },
  discussBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(22, 35, 59, 0.92)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  discussCard: {
    maxWidth: 640,
    backgroundColor: TOKENS.surface,
    borderRadius: RADII.md,
    borderWidth: 1,
    borderColor: TOKENS.rule,
    padding: 28,
    alignItems: 'center',
    gap: 14,
    ...(SHADOWS.md as object),
  },
  pillBadge: {
    backgroundColor: TOKENS.accentTint,
    borderColor: TOKENS.ruleStrong,
    borderWidth: 1,
    borderRadius: RADII.sm,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  pillText: {
    color: TOKENS.ink,
    fontSize: 12.5,
  },
  discussTitle: {
    color: TOKENS.ink,
    fontSize: 28,
    textAlign: 'center',
  },
  discussPrompt: {
    color: TOKENS.muted,
    fontSize: 17,
    lineHeight: 26,
    textAlign: 'center',
    marginBottom: 8,
  },
  pressed: {
    opacity: 0.78,
  },
});