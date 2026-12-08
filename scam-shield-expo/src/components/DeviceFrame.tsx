import React, { useEffect, useState } from 'react';
import {
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import {
  FakeScreenRenderer,
  type FakeScreenProps,
} from '@/components/FakeScreenRenderer';
import { loc, renderScnText, type InspectableClue } from '@/data/scenarios.schema';
import type { TranslationBundle } from '@/i18n/strings';
import { RADII, SHADOWS, TOKENS, getBodyFont } from '@/theme/tokens';

interface DeviceFrameProps extends Omit<FakeScreenProps, 'onInspectClue'> {
  t: TranslationBundle;
  shake?: boolean;
  activeClue?: InspectableClue | null;
  onInspectClue?: (clue: InspectableClue) => void;
  onCloseClue?: () => void;
}

/**
 * Responsive Android / iPhone / Tablet / Laptop device frame housing FakeScreenRenderer,
 * inline Clue Inspector popover, and gentle shake animation on trap outcomes.
 */
export function DeviceFrame(props: DeviceFrameProps) {
  const {
    scenario,
    step,
    useVariant,
    lang,
    device,
    t,
    isFrozen,
    reducedMotion,
    shake = false,
    activeClue = null,
    inspectedFlagIds,
    activeSpotlightRegionKeys,
    flagNumberByRegion,
    onInspectClue,
    onCloseClue,
  } = props;

  const { width } = useWindowDimensions();
  const devMeta = scenario.deviceVariants[device] || scenario.deviceVariants.android;
  const [shakeX] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (!shake || reducedMotion) {
      shakeX.setValue(0);
      return;
    }
    Animated.sequence([
      Animated.timing(shakeX, { toValue: -8, duration: 55, useNativeDriver: true }),
      Animated.timing(shakeX, { toValue: 8, duration: 55, useNativeDriver: true }),
      Animated.timing(shakeX, { toValue: -6, duration: 55, useNativeDriver: true }),
      Animated.timing(shakeX, { toValue: 6, duration: 55, useNativeDriver: true }),
      Animated.timing(shakeX, { toValue: 0, duration: 55, useNativeDriver: true }),
    ]).start();
  }, [reducedMotion, shake, shakeX]);

  const maxFrameWidth =
    device === 'laptop'
      ? Math.min(width - 32, 480)
      : device === 'tablet'
      ? Math.min(width - 32, 430)
      : Math.min(width - 24, 380);

  const minScreenHeight = device === 'laptop' ? 310 : device === 'tablet' ? 340 : 370;

  return (
    <View style={styles.stageWrap}>
      <View style={styles.contextBadge}>
        <Text style={[styles.contextNote, { fontFamily: getBodyFont(lang, '700') }]}>
          {devMeta.contextLabel}
        </Text>
      </View>

      <Animated.View
        style={[
          styles.deviceShell,
          device === 'iphone' && styles.iphoneShell,
          device === 'laptop' && styles.laptopShell,
          { width: maxFrameWidth, transform: [{ translateX: shakeX }] },
        ]}
      >
        {/* Top Bezel */}
        <View style={styles.topBezel}>
          {device === 'iphone' ? (
            <View style={styles.dynamicIsland} />
          ) : (
            <View style={styles.cameraDot} />
          )}
        </View>

        {/* Inner Viewport Screen */}
        <View style={[styles.screenBox, { minHeight: minScreenHeight }]}>
          <View style={styles.statusBar}>
            <Text style={[styles.statusTime, { fontFamily: getBodyFont(lang, '800') }]}>
              10:24
            </Text>
            <Text
              style={[styles.statusTitle, { fontFamily: getBodyFont(lang, '700'), flexShrink: 1 }]}
              numberOfLines={1}
            >
              {devMeta.headerTitle}
            </Text>
            <Text style={[styles.statusSignal, { fontFamily: getBodyFont(lang, '700') }]}>
              {device === 'laptop' ? 'Wi-Fi • 88%' : '5G • 88%'}
            </Text>
          </View>

          <ScrollView
            style={styles.viewportScroll}
            contentContainerStyle={styles.viewportContent}
            nestedScrollEnabled
          >
            <FakeScreenRenderer
              scenario={scenario}
              step={step}
              useVariant={useVariant}
              lang={lang}
              device={device}
              isFrozen={isFrozen}
              reducedMotion={reducedMotion}
              inspectedFlagIds={inspectedFlagIds}
              activeSpotlightRegionKeys={activeSpotlightRegionKeys}
              flagNumberByRegion={flagNumberByRegion}
              onInspectClue={onInspectClue}
            />
          </ScrollView>

          {!isFrozen && activeClue ? (
            <View style={styles.cluePopover}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.clueLabelTitle, { fontFamily: getBodyFont(lang, '800') }]}>
                  {t.clueInspectorTitle}: {loc(activeClue.label, lang)}
                </Text>
                <Text style={[styles.clueDetailText, { fontFamily: getBodyFont(lang, '400') }]}>
                  {renderScnText(activeClue.detail, scenario, useVariant, lang)}
                </Text>
              </View>
              <Pressable
                onPress={onCloseClue}
                accessibilityRole="button"
                style={({ pressed }) => [styles.closeClueBtn, pressed && { opacity: 0.75 }]}
              >
                <Text style={[styles.closeClueText, { fontFamily: getBodyFont(lang, '700') }]}>
                  {t.closeClueBtn}
                </Text>
              </Pressable>
            </View>
          ) : null}
        </View>

        {/* Bottom Home Bar */}
        {device !== 'laptop' ? (
          <View style={styles.homeBarWrap}>
            <View style={styles.homePill} />
          </View>
        ) : null}
      </Animated.View>

      {device === 'laptop' ? <View style={[styles.laptopBase, { width: maxFrameWidth + 24 }]} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  stageWrap: {
    alignItems: 'center',
    width: '100%',
  },
  contextBadge: {
    backgroundColor: TOKENS.surface,
    borderWidth: 1,
    borderColor: TOKENS.rule,
    borderRadius: RADII.sm,
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginBottom: 10,
  },
  contextNote: {
    fontSize: 12.5,
    color: TOKENS.muted,
    textAlign: 'center',
  },
  deviceShell: {
    backgroundColor: TOKENS.heroBg,
    borderRadius: 30,
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 10,
    borderWidth: 1.5,
    borderColor: '#2B3B59',
    ...(SHADOWS.md as object),
  },
  iphoneShell: {
    borderRadius: 34,
  },
  laptopShell: {
    borderRadius: 14,
    paddingBottom: 12,
  },
  topBezel: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 8,
  },
  cameraDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#64748B',
  },
  dynamicIsland: {
    width: 64,
    height: 14,
    borderRadius: 999,
    backgroundColor: '#0B1324',
  },
  screenBox: {
    backgroundColor: TOKENS.white,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
  },
  statusBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    backgroundColor: '#0F172A',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  statusTime: {
    color: '#FAF8F4',
    fontSize: 11.5,
  },
  statusTitle: {
    color: '#CBD5E1',
    fontSize: 11,
  },
  statusSignal: {
    color: '#CBD5E1',
    fontSize: 11,
  },
  viewportScroll: {
    flexGrow: 1,
    maxHeight: 420,
  },
  viewportContent: {
    flexGrow: 1,
  },
  cluePopover: {
    position: 'absolute',
    left: 8,
    right: 8,
    bottom: 8,
    backgroundColor: TOKENS.heroBg,
    borderRadius: 10,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    borderWidth: 1.5,
    borderColor: TOKENS.accent,
  },
  clueLabelTitle: {
    color: TOKENS.accent,
    fontSize: 12.5,
    marginBottom: 2,
  },
  clueDetailText: {
    color: TOKENS.heroInk,
    fontSize: 13,
    lineHeight: 19,
  },
  closeClueBtn: {
    backgroundColor: TOKENS.surface,
    borderRadius: RADII.sm,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  closeClueText: {
    color: TOKENS.ink,
    fontSize: 12.5,
  },
  homeBarWrap: {
    alignItems: 'center',
    paddingTop: 8,
  },
  homePill: {
    width: 84,
    height: 4,
    borderRadius: 999,
    backgroundColor: '#64748B',
  },
  laptopBase: {
    height: 10,
    backgroundColor: '#334155',
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
    marginTop: 1,
  },
});
