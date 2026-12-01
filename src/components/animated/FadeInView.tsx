import React from 'react';
import { type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import {
  type EntranceDirection,
  LIST_LAYOUT_TRANSITION,
  getEnteringPreset,
  getExitingPreset,
  getStaggerDelay,
} from '@/animations/presets';

export interface FadeInViewProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  delay?: number;
  index?: number;
  direction?: EntranceDirection;
  animateLayout?: boolean;
}

export function FadeInView({
  children,
  style,
  delay = 0,
  index = 0,
  direction = 'up',
  animateLayout = false,
}: FadeInViewProps) {
  const reducedMotion = useReducedMotion();
  const computedDelay = getStaggerDelay(index, delay);

  return (
    <Animated.View
      entering={getEnteringPreset(direction, computedDelay, reducedMotion)}
      exiting={getExitingPreset('fade', reducedMotion)}
      layout={animateLayout && !reducedMotion ? LIST_LAYOUT_TRANSITION : undefined}
      style={style}>
      {children}
    </Animated.View>
  );
}
