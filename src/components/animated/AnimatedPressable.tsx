import React from 'react';
import {
  Pressable,
  type GestureResponderEvent,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { MotionDurations, MotionScale, MotionSprings } from '@/animations/constants';
import { type HapticFeedbackType, triggerHaptic } from '@/animations/haptics';

const AnimatedPressableBase = Animated.createAnimatedComponent(Pressable);

export interface AnimatedPressableProps extends Omit<PressableProps, 'style'> {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  scaleDown?: number;
  pressedOpacity?: number;
  haptic?: HapticFeedbackType | false;
}

export function AnimatedPressable({
  children,
  style,
  scaleDown = MotionScale.pressDown,
  pressedOpacity = 0.92,
  haptic = 'light',
  disabled,
  onPressIn,
  onPressOut,
  onPress,
  ...rest
}: AnimatedPressableProps) {
  const reducedMotion = useReducedMotion();
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const handlePressIn = (e: GestureResponderEvent) => {
    if (!disabled && !reducedMotion) {
      scale.set(withSpring(scaleDown, MotionSprings.snappy));
      opacity.set(withTiming(pressedOpacity, { duration: MotionDurations.instant }));
    }
    onPressIn?.(e);
  };

  const handlePressOut = (e: GestureResponderEvent) => {
    if (!reducedMotion) {
      scale.set(withSpring(1, MotionSprings.snappy));
      opacity.set(withTiming(1, { duration: MotionDurations.fast }));
    }
    onPressOut?.(e);
  };

  const handlePress = (e: GestureResponderEvent) => {
    if (!disabled && haptic !== false) {
      triggerHaptic(haptic);
    }
    onPress?.(e);
  };

  return (
    <AnimatedPressableBase
      disabled={disabled}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={handlePress}
      style={[style, animatedStyle]}
      {...rest}>
      {children}
    </AnimatedPressableBase>
  );
}
