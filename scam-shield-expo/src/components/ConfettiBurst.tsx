import React, { useEffect, useMemo, useState } from 'react';
import { Animated, StyleSheet, View, useWindowDimensions } from 'react-native';

import { COLORS } from '@/theme/tokens';

const PARTICLE_COLORS = [
  COLORS.accentBright,
  COLORS.success,
  '#F59E0B',
  '#2563EB',
  '#EC4899',
];

interface PieceSpec {
  leftPct: number;
  size: number;
  color: string;
  delay: number;
  driftX: number;
  rotateDeg: number;
}

/**
 * Pure React Native animated celebration burst (Web + Android, respects reducedMotion).
 */
export function ConfettiBurst({
  visible,
  reducedMotion,
}: {
  visible: boolean;
  reducedMotion: boolean;
}) {
  const { height } = useWindowDimensions();
  const [progress] = useState(() => new Animated.Value(0));

  const pieces = useMemo<PieceSpec[]>(() => {
    return Array.from({ length: 24 }, (_, idx) => ({
      leftPct: 6 + ((idx * 37) % 88),
      size: 7 + (idx % 4) * 2,
      color: PARTICLE_COLORS[idx % PARTICLE_COLORS.length],
      delay: (idx % 6) * 0.06,
      driftX: ((idx % 2 === 0 ? 1 : -1) * (16 + (idx % 5) * 10)),
      rotateDeg: (idx % 2 === 0 ? 1 : -1) * (180 + (idx % 4) * 90),
    }));
  }, []);

  useEffect(() => {
    if (!visible || reducedMotion) return;
    progress.setValue(0);
    Animated.timing(progress, {
      toValue: 1,
      duration: 1450,
      useNativeDriver: true,
    }).start();
  }, [progress, reducedMotion, visible]);

  if (!visible || reducedMotion) return null;

  return (
    <View pointerEvents="none" style={styles.overlay}>
      {pieces.map((p, idx) => {
        const translateY = progress.interpolate({
          inputRange: [0, p.delay, 1],
          outputRange: [-20, -20, Math.min(height * 0.72, 520)],
          extrapolate: 'clamp',
        });
        const translateX = progress.interpolate({
          inputRange: [0, 1],
          outputRange: [0, p.driftX],
        });
        const opacity = progress.interpolate({
          inputRange: [0, 0.1, 0.75, 1],
          outputRange: [0, 1, 1, 0],
        });
        const rotate = progress.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', `${p.rotateDeg}deg`],
        });

        return (
          <Animated.View
            key={idx}
            style={[
              styles.piece,
              {
                left: `${p.leftPct}%`,
                width: p.size,
                height: p.size * 1.4,
                backgroundColor: p.color,
                opacity,
                transform: [{ translateY }, { translateX }, { rotate }],
              },
            ]}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
    zIndex: 999,
  },
  piece: {
    position: 'absolute',
    top: 0,
    borderRadius: 2,
  },
});
