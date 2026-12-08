import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useGame } from '@/engine/gameStore';
import { SPACING, TOKENS, getBodyFont } from '@/theme/tokens';

export function AppFooter() {
  const { lang, t, projectorMode } = useGame();
  const maxWidth = projectorMode ? 1200 : 1040;
  const fontSize = projectorMode ? 15 : 13.5;

  return (
    <View style={styles.footerOuter} accessibilityRole="summary">
      <View style={[styles.footerInner, { maxWidth }]}>
        <Text
          style={[
            styles.privacyText,
            { fontFamily: getBodyFont(lang, '400'), fontSize },
          ]}
        >
          {t.footerPrivacy}
        </Text>
        <Text
          style={[
            styles.helplineText,
            { fontFamily: getBodyFont(lang, '700'), fontSize },
          ]}
        >
          {t.footerHelpline}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footerOuter: {
    backgroundColor: TOKENS.surface,
    borderTopWidth: 1,
    borderTopColor: TOKENS.rule,
    paddingHorizontal: SPACING.lg,
    paddingVertical: 14,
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
    lineHeight: 20,
  },
  helplineText: {
    color: TOKENS.ink,
    lineHeight: 20,
  },
});
