import { I18nManager } from 'react-native';
import {
  SlideInLeft,
  SlideInRight,
  SlideOutLeft,
  SlideOutRight,
} from 'react-native-reanimated';

import { MotionDurations, MotionEasings } from './constants';

export function isAppRTL(): boolean {
  return I18nManager.isRTL;
}

/**
 * Worklet-safe horizontal sign helper:
 * In LTR, +1 moves toward the trailing edge (right).
 * In RTL, -1 moves toward the trailing edge (left).
 */
export function getDirectionalSign(isRTL: boolean): 1 | -1 {
  'worklet';
  return isRTL ? -1 : 1;
}

export function directionalSlideOffset(offset: number, isRTL = I18nManager.isRTL): number {
  'worklet';
  return isRTL ? -offset : offset;
}

export function buildSlideInFromStart(duration = MotionDurations.medium, delay = 0) {
  const builder = I18nManager.isRTL ? SlideInRight : SlideInLeft;
  return builder.duration(duration).delay(delay).easing(MotionEasings.decelerate);
}

export function buildSlideInFromEnd(duration = MotionDurations.medium, delay = 0) {
  const builder = I18nManager.isRTL ? SlideInLeft : SlideInRight;
  return builder.duration(duration).delay(delay).easing(MotionEasings.decelerate);
}

export function buildSlideOutToStart(duration = MotionDurations.fast) {
  const builder = I18nManager.isRTL ? SlideOutRight : SlideOutLeft;
  return builder.duration(duration).easing(MotionEasings.accelerate);
}

export function buildSlideOutToEnd(duration = MotionDurations.fast) {
  const builder = I18nManager.isRTL ? SlideOutLeft : SlideOutRight;
  return builder.duration(duration).easing(MotionEasings.accelerate);
}
