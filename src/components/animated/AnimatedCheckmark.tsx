import React, { useEffect } from 'react';
import Animated, {
  useAnimatedProps,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';

import { MotionDurations, MotionEasings } from '@/animations/constants';
import { Palette } from '@/constants/theme';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedPath = Animated.createAnimatedComponent(Path);

const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * 25;
const CHECK_LENGTH = 36;

export interface AnimatedCheckmarkProps {
  size?: number;
  color?: string;
  active?: boolean;
}

export function AnimatedCheckmark({
  size = 64,
  color = Palette.teal,
  active = true,
}: AnimatedCheckmarkProps) {
  const reducedMotion = useReducedMotion();
  const circleOffset = useSharedValue(reducedMotion ? 0 : CIRCLE_CIRCUMFERENCE);
  const checkOffset = useSharedValue(reducedMotion ? 0 : CHECK_LENGTH);

  useEffect(() => {
    if (!active) {
      circleOffset.value = CIRCLE_CIRCUMFERENCE;
      checkOffset.value = CHECK_LENGTH;
      return;
    }
    if (reducedMotion) {
      circleOffset.value = 0;
      checkOffset.value = 0;
      return;
    }
    circleOffset.value = CIRCLE_CIRCUMFERENCE;
    checkOffset.value = CHECK_LENGTH;
    circleOffset.value = withTiming(0, {
      duration: MotionDurations.entrance,
      easing: MotionEasings.decelerate,
    });
    checkOffset.value = withDelay(
      180,
      withTiming(0, {
        duration: MotionDurations.medium,
        easing: MotionEasings.decelerate,
      }),
    );
  }, [active, checkOffset, circleOffset, reducedMotion]);

  const circleProps = useAnimatedProps(() => ({
    strokeDashoffset: circleOffset.value,
  }));

  const checkProps = useAnimatedProps(() => ({
    strokeDashoffset: checkOffset.value,
  }));

  return (
    <Svg width={size} height={size} viewBox="0 0 60 60" fill="none">
      <AnimatedCircle
        cx="30"
        cy="30"
        r="25"
        stroke={color}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeDasharray={CIRCLE_CIRCUMFERENCE}
        animatedProps={circleProps}
      />
      <AnimatedPath
        d="M19 31L26.5 38.5L41.5 22.5"
        stroke={color}
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={CHECK_LENGTH}
        animatedProps={checkProps}
      />
    </Svg>
  );
}
