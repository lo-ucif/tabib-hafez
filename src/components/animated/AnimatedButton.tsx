import React, { useEffect } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { MotionDurations, MotionSprings } from '@/animations/constants';
import { type HapticFeedbackType } from '@/animations/haptics';
import { AnimatedPressable } from '@/components/animated/AnimatedPressable';
import { FontFamily, Palette, Radii } from '@/constants/theme';

export interface AnimatedButtonProps {
  label: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  spinnerColor?: string;
  haptic?: HapticFeedbackType | false;
}

export function AnimatedButton({
  label,
  onPress,
  loading = false,
  disabled = false,
  icon,
  style,
  textStyle,
  spinnerColor = Palette.white,
  haptic = 'light',
}: AnimatedButtonProps) {
  const reducedMotion = useReducedMotion();
  const isDisabled = disabled || loading;
  const contentOpacity = useSharedValue(1);
  const morphScale = useSharedValue(1);

  useEffect(() => {
    if (reducedMotion) {
      contentOpacity.value = 1;
      morphScale.value = 1;
      return;
    }
    contentOpacity.value = withTiming(loading ? 0.92 : 1, {
      duration: MotionDurations.fast,
    });
    morphScale.value = withSpring(loading ? 0.98 : 1, MotionSprings.snappy);
  }, [contentOpacity, loading, morphScale, reducedMotion]);

  const innerStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
    transform: [{ scale: morphScale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      disabled={isDisabled}
      haptic={haptic}
      style={[styles.button, isDisabled && styles.disabled, style]}>
      <Animated.View style={[styles.row, innerStyle]}>
        {loading ? (
          <Animated.View
            entering={reducedMotion ? undefined : FadeIn.duration(MotionDurations.fast)}
            exiting={reducedMotion ? undefined : FadeOut.duration(MotionDurations.instant)}>
            <ActivityIndicator size="small" color={spinnerColor} />
          </Animated.View>
        ) : (
          <>
            {icon}
            <Text style={[styles.label, textStyle]}>{label}</Text>
          </>
        )}
      </Animated.View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Palette.teal,
    borderRadius: Radii.xl,
    paddingHorizontal: 22,
    paddingVertical: 11,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 44,
  },
  disabled: {
    opacity: 0.72,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  label: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Palette.white,
  },
});
