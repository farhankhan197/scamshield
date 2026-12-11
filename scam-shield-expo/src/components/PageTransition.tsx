import React from 'react';
import { Platform, StyleSheet } from 'react-native';
import Animated, { FadeInDown, FadeOut, ReduceMotion } from 'react-native-reanimated';
import './PageTransition.css';

export interface PageTransitionProps {
  children: React.ReactNode;
  reducedMotion: boolean;
  routeKey: string;
}

const pageEnter = FadeInDown.duration(160).withInitialValues({ translateY: 4 });
const pageExit = FadeOut.duration(100);

export function PageTransition({ children, reducedMotion, routeKey }: PageTransitionProps) {
  // Keep the web page in the scroll layout throughout the entrance animation.
  if (Platform.OS === 'web') {
    return (
      <div key={routeKey} className="route-page" data-animate={reducedMotion ? undefined : 'true'}>
        {children}
      </div>
    );
  }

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
    flex: 1,
    flexDirection: 'column',
    minHeight: 0,
    width: '100%',
  },
});
