import React, { useCallback } from 'react';
import {
  Pressable,
  type PressableProps,
  type PressableStateCallbackType,
} from 'react-native';
import Animated, {
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { useGame } from '@/engine/gameStore';

export function MotionPressable({
  children,
  onPressIn,
  onPressOut,
  reducedMotion: reducedMotionOverride,
  style,
  ...props
}: PressableProps & { reducedMotion?: boolean }) {
  const { reducedMotion: appReducedMotion } = useGame();
  const reduceMotion = reducedMotionOverride ?? appReducedMotion;
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = useCallback<NonNullable<PressableProps['onPressIn']>>(
    (event) => {
      scale.set(withTiming(reduceMotion ? 1 : 0.975, {
        duration: 90,
        reduceMotion: reduceMotion ? ReduceMotion.Always : ReduceMotion.System,
      }));
      onPressIn?.(event);
    },
    [onPressIn, reduceMotion, scale]
  );

  const handlePressOut = useCallback<NonNullable<PressableProps['onPressOut']>>(
    (event) => {
      scale.set(withTiming(1, {
        duration: 120,
        reduceMotion: reduceMotion ? ReduceMotion.Always : ReduceMotion.System,
      }));
      onPressOut?.(event);
    },
    [onPressOut, reduceMotion, scale]
  );

  const renderChildren = useCallback(
    (state: PressableStateCallbackType) => {
      const content = typeof children === 'function' ? children(state) : children;
      return React.Children.count(content) === 1 ? (
        <Animated.View style={animatedStyle}>{content}</Animated.View>
      ) : (
        content
      );
    },
    [animatedStyle, children]
  );

  return (
    <Pressable
      {...props}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={style}
    >
      {renderChildren}
    </Pressable>
  );
}
