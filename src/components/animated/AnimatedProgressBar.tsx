import React, { useEffect, useState } from 'react';
import { StyleSheet, View, type LayoutChangeEvent, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { MotionDurations, MotionEasings } from '@/animations/constants';
import { Palette } from '@/constants/theme';

export interface AnimatedProgressBarProps {
  progress: number; // 0..1
  height?: number;
  trackColor?: string;
  fillColor?: string;
  borderColor?: string;
  rtlAlign?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function AnimatedProgressBar({
  progress,
  height = 12,
  trackColor = Palette.tealTrackBg,
  fillColor = Palette.teal,
  borderColor = 'rgba(72, 166, 167, 0.42)',
  rtlAlign = true,
  style,
}: AnimatedProgressBarProps) {
  const reducedMotion = useReducedMotion();
  const clamped = Math.max(0, Math.min(1, progress));
  const [trackWidth, setTrackWidth] = useState(0);
  const animatedRatio = useSharedValue(reducedMotion ? clamped : 0);

  useEffect(() => {
    if (reducedMotion) {
      animatedRatio.value = clamped;
      return;
    }
    animatedRatio.value = withTiming(clamped, {
      duration: MotionDurations.counter,
      easing: MotionEasings.decelerate,
    });
  }, [animatedRatio, clamped, reducedMotion]);

  const handleLayout = (e: LayoutChangeEvent) => {
    setTrackWidth(e.nativeEvent.layout.width);
  };

  const fillStyle = useAnimatedStyle(() => {
    if (trackWidth <= 0) {
      return { width: `${Math.round(animatedRatio.value * 100)}%` };
    }
    const targetW = trackWidth * animatedRatio.value;
    return {
      width: targetW,
    };
  });

  return (
    <View
      onLayout={handleLayout}
      style={[
        styles.track,
        {
          height,
          backgroundColor: trackColor,
          borderColor,
          alignItems: rtlAlign ? 'flex-end' : 'flex-start',
        },
        style,
      ]}>
      <Animated.View
        style={[
          styles.fill,
          { backgroundColor: fillColor },
          fillStyle,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    borderRadius: 4,
    borderWidth: 1,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: 4,
  },
});
