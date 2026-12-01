import React, { useEffect } from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TextInput,
  type StyleProp,
  type TextInputProps,
  type TextStyle,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedProps,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { MotionDurations } from '@/animations/constants';

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

export interface AnimatedCounterProps {
  value: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
  style?: StyleProp<TextStyle>;
}

export function AnimatedCounter({
  value,
  duration = MotionDurations.counter,
  suffix = '',
  prefix = '',
  decimals = 0,
  style,
}: AnimatedCounterProps) {
  const reducedMotion = useReducedMotion();
  const progress = useSharedValue(reducedMotion ? value : 0);

  useEffect(() => {
    if (reducedMotion) {
      progress.value = value;
      return;
    }
    progress.value = withTiming(value, {
      duration,
      easing: Easing.out(Easing.cubic),
    });
  }, [duration, progress, reducedMotion, value]);

  const animatedProps = useAnimatedProps(() => {
    const factor = Math.pow(10, decimals);
    const rounded = Math.round(progress.value * factor) / factor;
    const formatted = decimals > 0 ? rounded.toFixed(decimals) : String(Math.round(rounded));
    return {
      text: `${prefix}${formatted}${suffix}`,
      defaultValue: `${prefix}${formatted}${suffix}`,
    } as Partial<TextInputProps>;
  });

  if (Platform.OS === 'web' || reducedMotion) {
    const formatted = decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));
    return (
      <Text style={style}>
        {prefix}
        {formatted}
        {suffix}
      </Text>
    );
  }

  return (
    <AnimatedTextInput
      underlineColorAndroid="transparent"
      editable={false}
      pointerEvents="none"
      animatedProps={animatedProps}
      style={[styles.input, style]}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    padding: 0,
    margin: 0,
  },
});
