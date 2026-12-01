import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';

import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';

export interface AnimatedEmptyStateProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
}

export function AnimatedEmptyState({
  title,
  subtitle,
  icon,
}: AnimatedEmptyStateProps) {
  const reducedMotion = useReducedMotion();
  const floatY = useSharedValue(0);

  useEffect(() => {
    if (reducedMotion) return;
    floatY.value = withRepeat(
      withSequence(
        withTiming(-6, { duration: 1400, easing: Easing.inOut(Easing.sin) }),
        withTiming(0, { duration: 1400, easing: Easing.inOut(Easing.sin) }),
      ),
      -1,
      true,
    );
  }, [floatY, reducedMotion]);

  const floatStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: floatY.value }],
  }));

  return (
    <View style={styles.card}>
      {icon && <Animated.View style={floatStyle}>{icon}</Animated.View>}
      <Text style={styles.title}>{title}</Text>
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: 26,
    alignItems: 'center',
    gap: 8,
    ...Shadows.card,
  },
  title: {
    fontFamily: FontFamily.bold,
    fontSize: 15,
    color: Palette.navy,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Palette.mutedText,
    textAlign: 'center',
  },
});
