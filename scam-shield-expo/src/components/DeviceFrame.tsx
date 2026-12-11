import React, { useEffect, useState } from 'react';
import { MotionPressable } from '@/components/MotionPressable';
import {
  Animated,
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
import { MiniLabel } from '@/components/GameUI';
import { renderScnText, type InspectableClue } from '@/data/scenarios.schema';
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
    callerCall,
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

  const isPhone = device === 'android' || device === 'iphone';
  const maxFrameWidth =
    device === 'laptop'
      ? Math.min(width - 32, 520)
      : device === 'tablet'
      ? Math.min(width - 32, 380)
      : Math.min(width - 32, 294);

  const minScreenHeight = device === 'laptop' ? 320 : device === 'tablet' ? 470 : 464;
  const maxViewportHeight = device === 'laptop' ? 380 : 485;

  return (
    <View style={styles.stageWrap}>
      <View style={styles.contextBadge}>
        <MiniLabel style={styles.contextNote} numberOfLines={1}>
          {devMeta.contextLabel}
        </MiniLabel>
      </View>

      <Animated.View
        style={[
          styles.deviceOuterWrap,
          { width: maxFrameWidth + (isPhone ? 6 : 0), transform: [{ translateX: shakeX }] },
        ]}
      >
        {isPhone ? (
          <>
            <View pointerEvents="none" style={styles.sideKeyVolUp} />
            <View pointerEvents="none" style={styles.sideKeyVolDown} />
            <View pointerEvents="none" style={styles.sideKeyPower} />
          </>
        ) : null}

        <View
          style={[
            styles.deviceShell,
            device === 'iphone' && styles.iphoneShell,
            device === 'laptop' && styles.laptopShell,
            { width: maxFrameWidth },
          ]}
        >
          {/* Top Bezel */}
          <View style={styles.topBezel}>
            {device === 'iphone' ? (
              <View style={styles.dynamicIsland} />
            ) : device === 'android' ? (
              <View style={styles.androidCameraBar}>
                <View style={styles.speakerSlit} />
                <View style={styles.cameraDot} />
              </View>
            ) : (
              <View style={styles.cameraDot} />
            )}
          </View>

          {/* Inner Viewport Screen */}
          <View
            style={[
              styles.screenBox,
              device === 'laptop' && styles.laptopScreenBox,
              { minHeight: minScreenHeight },
            ]}
          >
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
              <View style={styles.signalGroup}>
                <Text style={[styles.statusSignal, { fontFamily: getBodyFont(lang, '700') }]}>
                  {device === 'laptop' ? 'Wi-Fi' : '5G'}
                </Text>
                <View style={styles.batteryShell}>
                  <View style={styles.batteryBar} />
                </View>
              </View>
            </View>

            <ScrollView
              style={[styles.viewportScroll, { maxHeight: maxViewportHeight }]}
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
                callerCall={callerCall}
                onInspectClue={onInspectClue}
              />
            </ScrollView>

            {!isFrozen && activeClue ? (
              <View style={styles.cluePopover}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.clueLabelTitle, { fontFamily: getBodyFont(lang, '800') }]}>
                    {t.clueInspectorTitle}: {renderScnText(activeClue.label, scenario, useVariant, lang)}
                  </Text>
                  <Text style={[styles.clueDetailText, { fontFamily: getBodyFont(lang, '400') }]}>
                    {renderScnText(activeClue.detail, scenario, useVariant, lang)}
                  </Text>
                </View>
                <MotionPressable
                  onPress={onCloseClue}
                  accessibilityRole="button"
                  style={({ pressed }) => [styles.closeClueBtn, pressed && { opacity: 0.75 }]}
                >
                  <Text style={[styles.closeClueText, { fontFamily: getBodyFont(lang, '700') }]}>
                    {t.closeClueBtn}
                  </Text>
                </MotionPressable>
              </View>
            ) : null}
          </View>

          {/* Bottom Home Bar */}
          {device !== 'laptop' ? (
            <View style={styles.homeBarWrap}>
              <View style={styles.homePill} />
            </View>
          ) : null}
        </View>
      </Animated.View>

      {device === 'laptop' ? (
        <View style={[styles.laptopBase, { width: maxFrameWidth + 36 }]}>
          <View style={styles.laptopNotch} />
        </View>
      ) : null}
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
    borderColor: TOKENS.ink,
    borderRadius: RADII.xs,
    paddingHorizontal: 9,
    paddingVertical: 3,
    marginBottom: 12,
  },
  contextNote: {
    fontSize: 9.5,
    letterSpacing: 1.1,
    color: TOKENS.muted,
    textAlign: 'center',
  },
  deviceOuterWrap: {
    position: 'relative',
    alignItems: 'center',
  },
  sideKeyVolUp: {
    position: 'absolute',
    left: 0,
    top: 100,
    width: 3,
    height: 32,
    borderTopLeftRadius: 2,
    borderBottomLeftRadius: 2,
    backgroundColor: '#3A3733',
  },
  sideKeyVolDown: {
    position: 'absolute',
    left: 0,
    top: 140,
    width: 3,
    height: 32,
    borderTopLeftRadius: 2,
    borderBottomLeftRadius: 2,
    backgroundColor: '#3A3733',
  },
  sideKeyPower: {
    position: 'absolute',
    right: 0,
    top: 118,
    width: 3,
    height: 46,
    borderTopRightRadius: 2,
    borderBottomRightRadius: 2,
    backgroundColor: '#3A3733',
  },
  deviceShell: {
    backgroundColor: '#121110',
    borderRadius: 34,
    paddingHorizontal: 9,
    paddingTop: 9,
    paddingBottom: 9,
    borderWidth: 2,
    borderColor: '#2C2926',
    ...(SHADOWS.md as object),
  },
  iphoneShell: {
    borderRadius: 38,
  },
  laptopShell: {
    borderRadius: 14,
    paddingBottom: 11,
  },
  topBezel: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 1,
    paddingBottom: 8,
  },
  androidCameraBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  speakerSlit: {
    width: 36,
    height: 4,
    borderRadius: 999,
    backgroundColor: '#2C2926',
  },
  cameraDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#57534C',
    borderWidth: 1,
    borderColor: '#7A746B',
  },
  dynamicIsland: {
    width: 68,
    height: 15,
    borderRadius: 999,
    backgroundColor: '#050505',
    borderWidth: 1,
    borderColor: '#2C2926',
  },
  screenBox: {
    backgroundColor: TOKENS.white,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
  },
  laptopScreenBox: {
    borderRadius: 8,
  },
  statusBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    backgroundColor: '#171614',
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  statusTime: {
    color: '#FAF8F4',
    fontSize: 11,
  },
  statusTitle: {
    color: '#C9C3B8',
    fontSize: 11,
  },
  signalGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  statusSignal: {
    color: '#C9C3B8',
    fontSize: 10.5,
  },
  batteryShell: {
    width: 17,
    height: 9,
    borderRadius: 2.5,
    borderWidth: 1,
    borderColor: '#9C968C',
    padding: 1,
  },
  batteryBar: {
    flex: 1,
    width: '82%',
    backgroundColor: '#E7E2D9',
    borderRadius: 1,
  },
  viewportScroll: {
    flexGrow: 1,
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
    backgroundColor: '#7A746B',
  },
  laptopBase: {
    height: 12,
    backgroundColor: '#57534C',
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    marginTop: 1,
    alignItems: 'center',
  },
  laptopNotch: {
    width: 64,
    height: 4,
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
    backgroundColor: '#7A746B',
  },
});
