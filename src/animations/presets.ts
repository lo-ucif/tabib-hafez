import {
  FadeIn,
  FadeInDown,
  FadeInUp,
  FadeOut,
  FadeOutDown,
  FadeOutUp,
  LinearTransition,
  ZoomIn,
  ZoomOut,
  useReducedMotion,
} from 'react-native-reanimated';

import {
  MAX_STAGGER_ITEMS,
  MotionDurations,
  MotionEasings,
  STAGGER_STEP_MS,
} from './constants';
import {
  buildSlideInFromEnd,
  buildSlideInFromStart,
  buildSlideOutToEnd,
  buildSlideOutToStart,
} from './rtl';

export const LIST_LAYOUT_TRANSITION = LinearTransition.duration(MotionDurations.ui).easing(
  MotionEasings.standard,
);

export function createFadeIn(delay = 0, duration = MotionDurations.ui) {
  return FadeIn.duration(duration).delay(delay).easing(MotionEasings.decelerate);
}

export function createFadeOut(duration = MotionDurations.fast) {
  return FadeOut.duration(duration).easing(MotionEasings.accelerate);
}

export function createFadeInDown(delay = 0, duration = MotionDurations.medium) {
  return FadeInDown.duration(duration)
    .delay(delay)
    .easing(MotionEasings.decelerate);
}

export function createFadeInUp(delay = 0, duration = MotionDurations.medium) {
  return FadeInUp.duration(duration)
    .delay(delay)
    .easing(MotionEasings.decelerate);
}

export function createFadeOutUp(duration = MotionDurations.fast) {
  return FadeOutUp.duration(duration).easing(MotionEasings.accelerate);
}

export function createFadeOutDown(duration = MotionDurations.fast) {
  return FadeOutDown.duration(duration).easing(MotionEasings.accelerate);
}

export function createZoomIn(delay = 0, duration = MotionDurations.ui) {
  return ZoomIn.duration(duration).delay(delay).easing(MotionEasings.decelerate);
}

export function createZoomOut(duration = MotionDurations.fast) {
  return ZoomOut.duration(duration).easing(MotionEasings.accelerate);
}

export function getStaggerDelay(index: number, baseDelay = 0): number {
  const clampedIndex = Math.min(Math.max(index, 0), MAX_STAGGER_ITEMS - 1);
  return baseDelay + clampedIndex * STAGGER_STEP_MS;
}

export type EntranceDirection = 'up' | 'down' | 'start' | 'end' | 'zoom' | 'fade';

export function getEnteringPreset(
  direction: EntranceDirection,
  delay = 0,
  reducedMotion = false,
) {
  if (reducedMotion) {
    return undefined;
  }
  switch (direction) {
    case 'up':
      return createFadeInUp(delay);
    case 'down':
      return createFadeInDown(delay);
    case 'start':
      return buildSlideInFromStart(MotionDurations.medium, delay);
    case 'end':
      return buildSlideInFromEnd(MotionDurations.medium, delay);
    case 'zoom':
      return createZoomIn(delay);
    case 'fade':
    default:
      return createFadeIn(delay);
  }
}

export function getExitingPreset(
  direction: 'up' | 'down' | 'start' | 'end' | 'fade',
  reducedMotion = false,
) {
  if (reducedMotion) {
    return undefined;
  }
  switch (direction) {
    case 'up':
      return createFadeOutUp();
    case 'down':
      return createFadeOutDown();
    case 'start':
      return buildSlideOutToStart();
    case 'end':
      return buildSlideOutToEnd();
    case 'fade':
    default:
      return createFadeOut();
  }
}

export function useMotionPreference() {
  const reducedMotion = useReducedMotion();
  return {
    reducedMotion,
    layoutTransition: reducedMotion ? undefined : LIST_LAYOUT_TRANSITION,
  };
}
