import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import Animated, { FadeInDown, FadeOut, ReduceMotion } from 'react-native-reanimated';

export interface PageTransitionProps {
  children: React.ReactNode;
  reducedMotion: boolean;
  routeKey: string;
}

const pageEnter = FadeInDown.duration(160).withInitialValues({ translateY: 4 });
const pageExit = FadeOut.duration(100);

export function PageTransition({ children, reducedMotion, routeKey }: PageTransitionProps) {
  const motionSetting = reducedMotion ? ReduceMotion.Always : ReduceMotion.System;

  return (
    <Animated.View
      key={routeKey}
      entering={pageEnter.reduceMotion(motionSetting)}
      exiting={pageExit.reduceMotion(motionSetting)}
      style={styles.page}
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  page: {
    display: 'flex',
    flex: Platform.OS === 'web' ? undefined : 1,
    flexGrow: Platform.OS === 'web' ? 1 : 0,
    flexDirection: 'column',
    minHeight: Platform.OS === 'web' ? undefined : 0,
    width: '100%',
  },
});
