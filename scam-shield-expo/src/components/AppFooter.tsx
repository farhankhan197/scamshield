import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { usePathname } from 'expo-router';

import { useGame } from '@/engine/gameStore';
import { SPACING, TOKENS, getBodyFont } from '@/theme/tokens';

export function AppFooter() {
  const { lang, t, projectorMode } = useGame();
  const pathname = usePathname();
  const isLiveRoute = pathname?.startsWith('/live');
  const maxWidth = projectorMode ? 1320 : 1120;

  return (
    <View style={styles.footerOuter} accessibilityRole="summary">
      <View style={[styles.footerInner, { maxWidth }]}>
        <Text
          style={[
            styles.privacyText,
            { fontFamily: getBodyFont(lang, '400'), fontSize: projectorMode ? 13.5 : 12.5 },
          ]}
        >
          {isLiveRoute ? t.liveFooterText : t.footerPrivacy}
        </Text>
        <View style={styles.helplineRow}>
          <View style={styles.helplineMark} />
          <Text
            style={[
              styles.helplineText,
              { fontFamily: getBodyFont(lang, '600'), fontSize: projectorMode ? 13.5 : 12.5 },
            ]}
          >
            {t.footerHelpline}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footerOuter: {
    backgroundColor: TOKENS.bg,
    borderTopWidth: 1,
    borderTopColor: 'rgba(18, 17, 16, 0.18)',
    paddingHorizontal: SPACING.lg,
    paddingVertical: 16,
  },
  footerInner: {
    width: '100%',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  privacyText: {
    color: TOKENS.muted,
    lineHeight: 18,
    flexShrink: 1,
  },
  helplineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  helplineMark: {
    width: 7,
    height: 7,
    backgroundColor: TOKENS.accent,
    transform: [{ rotate: '45deg' }],
  },
  helplineText: {
    color: TOKENS.ink,
    lineHeight: 18,
  },
});
