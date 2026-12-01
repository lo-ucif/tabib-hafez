import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect } from 'react';
import {
  StyleSheet,
  View,
  type DimensionValue,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { MotionDurations } from '@/animations/constants';
import { Palette, Radii } from '@/constants/theme';

export interface SkeletonProps {
  width?: DimensionValue;
  height?: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
}

export function Skeleton({
  width = '100%',
  height = 16,
  borderRadius = Radii.md,
  style,
}: SkeletonProps) {
  const reducedMotion = useReducedMotion();
  const translateX = useSharedValue(-160);

  useEffect(() => {
    if (reducedMotion) {
      return;
    }
    translateX.value = -160;
    translateX.value = withRepeat(
      withTiming(260, {
        duration: MotionDurations.shimmer,
        easing: Easing.linear,
      }),
      -1,
      false,
    );
  }, [reducedMotion, translateX]);

  const shimmerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View
      style={[
        styles.container,
        { width, height, borderRadius },
        style,
      ]}>
      {!reducedMotion && (
        <Animated.View style={[styles.shimmerTrack, shimmerStyle]}>
          <LinearGradient
            colors={[
              'rgba(255,255,255,0)',
              'rgba(255,255,255,0.55)',
              'rgba(255,255,255,0)',
            ]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
            style={styles.gradient}
          />
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Palette.tealSoftBg,
    overflow: 'hidden',
  },
  shimmerTrack: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 140,
  },
  gradient: {
    flex: 1,
  },
});
