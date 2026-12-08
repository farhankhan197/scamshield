import type { DeviceType } from '../data/scenarios.schema';

export interface DeviceDetectParams {
  platformOS: string;
  width: number;
  height: number;
  userAgent?: string;
  maxTouchPoints?: number;
}

/**
 * Automatically detects the most accurate DeviceType ('android' | 'iphone' | 'tablet' | 'laptop')
 * from runtime OS, viewport dimensions, and browser UA so scenarios adapt responsively
 * without manual device selection.
 */
export function detectDeviceType(params: DeviceDetectParams): DeviceType {
  const { platformOS, width, height, userAgent = '', maxTouchPoints = 0 } = params;
  const shortSide = Math.min(width, height);
  const ua = userAgent.toLowerCase();

  if (platformOS === 'ios') {
    return shortSide >= 650 ? 'tablet' : 'iphone';
  }

  if (platformOS === 'android') {
    return shortSide >= 650 ? 'tablet' : 'android';
  }

  // Web / Desktop responsive sensing
  if (ua.includes('ipad') || (ua.includes('macintosh') && maxTouchPoints > 1)) {
    return 'tablet';
  }
  if (ua.includes('iphone') || ua.includes('ipod')) {
    return 'iphone';
  }
  if (ua.includes('android')) {
    return ua.includes('mobile') && width < 720 ? 'android' : 'tablet';
  }

  // Desktop / resizable browser window breakpoints
  if (width < 540) return 'android';
  if (width < 920) return 'tablet';
  return 'laptop';
}
