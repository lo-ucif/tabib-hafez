import { Easing, type WithSpringConfig, type WithTimingConfig } from 'react-native-reanimated';

export const MotionDurations = {
  instant: 120,
  fast: 150,
  ui: 220,
  medium: 300,
  entrance: 420,
  screen: 450,
  counter: 750,
  shimmer: 1150,
  toastAutoHide: 2800,
} as const;

export const MotionEasings = {
  standard: Easing.bezier(0.25, 0.1, 0.25, 1),
  decelerate: Easing.bezier(0, 0, 0.2, 1),
  accelerate: Easing.bezier(0.4, 0, 1, 1),
  linear: Easing.linear,
} as const;

export const MotionSprings: Record<
  'snappy' | 'gentle' | 'bouncy' | 'tab' | 'sheet',
  WithSpringConfig
> = {
  snappy: {
    damping: 18,
    stiffness: 280,
    mass: 0.8,
  },
  gentle: {
    damping: 20,
    stiffness: 170,
    mass: 1,
  },
  bouncy: {
    damping: 12,
    stiffness: 250,
    mass: 0.85,
  },
  tab: {
    damping: 17,
    stiffness: 260,
    mass: 0.78,
  },
  sheet: {
    damping: 22,
    stiffness: 220,
    mass: 0.9,
  },
};

export const MotionTiming: Record<'fast' | 'ui' | 'medium', WithTimingConfig> = {
  fast: {
    duration: MotionDurations.fast,
    easing: MotionEasings.standard,
  },
  ui: {
    duration: MotionDurations.ui,
    easing: MotionEasings.decelerate,
  },
  medium: {
    duration: MotionDurations.medium,
    easing: MotionEasings.standard,
  },
};

export const MotionScale = {
  pressDown: 0.96,
  pressSubtle: 0.98,
  iconBounce: 1.14,
} as const;

/**
 * Cap staggered entrance animations so low-end Android devices never animate
 * an unbounded number of list items simultaneously.
 */
export const MAX_STAGGER_ITEMS = 8;
export const STAGGER_STEP_MS = 45;
