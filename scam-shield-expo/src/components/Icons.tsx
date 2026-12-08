import React from 'react';
import Svg, {
  Circle,
  Defs,
  Line,
  LinearGradient,
  Path,
  Rect,
  Stop,
} from 'react-native-svg';

import type { DeviceType } from '@/data/scenarios.schema';
import { TOKENS } from '@/theme/tokens';

/**
 * Single clean civic shield emblem in deep ink + saffron-marigold check.
 */
export function ShieldLogoIcon({ size = 24 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2.5L4.5 5.6V11.6C4.5 16.7 7.7 21.1 12 22.5C16.3 21.1 19.5 16.7 19.5 11.6V5.6L12 2.5Z"
        fill={TOKENS.heroBg}
      />
      <Path
        d="M8.8 12.2L11 14.4L15.6 9.6"
        stroke={TOKENS.accent}
        strokeWidth={2.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function DeviceIcon({ type, size = 24 }: { type: DeviceType; size?: number }) {
  switch (type) {
    case 'android':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Rect x={6} y={2.5} width={12} height={19} rx={2.5} stroke={TOKENS.ink} strokeWidth={1.8} fill={TOKENS.surface} />
          <Circle cx={12} cy={5} r={0.9} fill={TOKENS.muted} />
          <Line x1={10} y1={19} x2={14} y2={19} stroke={TOKENS.muted} strokeWidth={1.8} strokeLinecap="round" />
        </Svg>
      );
    case 'iphone':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Rect x={6} y={2.5} width={12} height={19} rx={3} stroke={TOKENS.ink} strokeWidth={1.8} fill={TOKENS.surface} />
          <Line x1={10} y1={5} x2={14} y2={5} stroke={TOKENS.muted} strokeWidth={1.8} strokeLinecap="round" />
          <Line x1={10} y1={19} x2={14} y2={19} stroke={TOKENS.muted} strokeWidth={1.8} strokeLinecap="round" />
        </Svg>
      );
    case 'tablet':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Rect x={3.5} y={4} width={17} height={16} rx={2} stroke={TOKENS.ink} strokeWidth={1.8} fill={TOKENS.surface} />
          <Circle cx={12} cy={17.5} r={0.9} fill={TOKENS.muted} />
        </Svg>
      );
    case 'laptop':
      return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <Rect x={3.5} y={4.5} width={17} height={11.5} rx={1.5} stroke={TOKENS.ink} strokeWidth={1.8} fill={TOKENS.surface} />
          <Path d="M2 18.5H22L20.5 20H3.5L2 18.5Z" fill={TOKENS.ink} />
        </Svg>
      );
  }
}

export function SoundIcon({
  muted,
  color = TOKENS.muted,
  size = 16,
}: {
  muted: boolean;
  color?: string;
  size?: number;
}) {
  if (muted) {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d="M11 5L6 9H2V15H6L11 19V5Z" stroke={color} strokeWidth={1.8} strokeLinejoin="round" />
        <Path d="M22 9L16 15M16 9L22 15" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      </Svg>
    );
  }
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M11 5L6 9H2V15H6L11 19V5Z" stroke={color} strokeWidth={1.8} strokeLinejoin="round" />
      <Path d="M15.5 8.5C16.8 9.8 16.8 14.2 15.5 15.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
      <Path d="M18.5 5.5C21.2 8.2 21.2 15.8 18.5 18.5" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
  );
}

export function LockIcon({ color = TOKENS.muted, size = 14 }: { color?: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x={5} y={11} width={14} height={10} rx={2} stroke={color} strokeWidth={1.8} />
      <Path d="M8 11V7C8 4.8 9.8 3 12 3C14.2 3 16 4.8 16 7V11" stroke={color} strokeWidth={1.8} />
    </Svg>
  );
}

export function StarIcon({ kind, size = 20 }: { kind: 'full' | 'half' | 'empty'; size?: number }) {
  if (kind === 'full') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path
          d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z"
          fill={TOKENS.accent}
          stroke={TOKENS.accentLip}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
      </Svg>
    );
  }
  if (kind === 'half') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Defs>
          <LinearGradient id="halfStarGrad" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="50%" stopColor={TOKENS.accent} />
            <Stop offset="50%" stopColor={TOKENS.surfaceSubtle} />
          </LinearGradient>
        </Defs>
        <Path
          d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z"
          fill="url(#halfStarGrad)"
          stroke={TOKENS.ruleStrong}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
      </Svg>
    );
  }
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path
        d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z"
        fill={TOKENS.surfaceSubtle}
        stroke={TOKENS.ruleStrong}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export function MagnifierIcon({ color = TOKENS.heroBg, size = 16 }: { color?: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={11} cy={11} r={7} stroke={color} strokeWidth={2} />
      <Path d="M16.5 16.5L21 21" stroke={color} strokeWidth={2} strokeLinecap="round" />
    </Svg>
  );
}

export function ClockIcon({ color = TOKENS.warn, size = 15 }: { color?: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={1.9} />
      <Path d="M12 7V12L15.5 14" stroke={color} strokeWidth={1.9} strokeLinecap="round" />
    </Svg>
  );
}

export function WarnIcon({ color = TOKENS.warn, size = 20 }: { color?: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M12 3L2 20H22L12 3Z" stroke={color} strokeWidth={1.9} strokeLinejoin="round" />
      <Path d="M12 9V13.5" stroke={color} strokeWidth={1.9} strokeLinecap="round" />
      <Circle cx={12} cy={17} r={1} fill={color} />
    </Svg>
  );
}

export function QrMockIcon({ size = 72 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Rect x={2} y={2} width={7} height={7} stroke={TOKENS.ink} strokeWidth={2} />
      <Rect x={4.5} y={4.5} width={2} height={2} fill={TOKENS.ink} />
      <Rect x={15} y={2} width={7} height={7} stroke={TOKENS.ink} strokeWidth={2} />
      <Rect x={17.5} y={4.5} width={2} height={2} fill={TOKENS.ink} />
      <Rect x={2} y={15} width={7} height={7} stroke={TOKENS.ink} strokeWidth={2} />
      <Rect x={4.5} y={17.5} width={2} height={2} fill={TOKENS.ink} />
      <Path
        d="M11 3H13V7H11V3ZM11 11H15V13H11V11ZM17 11H21V15H17V11ZM11 15H15V21H11V15ZM17 17H22V22H17V17Z"
        fill={TOKENS.ink}
      />
    </Svg>
  );
}

export function OfficerAvatarIcon({ size = 28 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <Path d="M6 8L12 5L18 8V10H6V8Z" fill="#1E3A8A" stroke="#0F172A" strokeWidth={1.3} />
      <Circle cx={12} cy={13.5} r={3.5} fill="#CBD5E1" stroke="#334155" strokeWidth={1.3} />
      <Path d="M6.5 21C7.3 18.2 9.4 17 12 17C14.6 17 16.7 18.2 17.5 21" stroke="#1E3A8A" strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
  );
}
