import React, { useEffect } from 'react';
import { I18nManager, Pressable, StyleSheet } from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { MotionSprings } from '@/animations/constants';
import { triggerHaptic } from '@/animations/haptics';
import { Palette } from '@/constants/theme';

export interface AnimatedSwitchProps {
  value: boolean;
  onValueChange: (next: boolean) => void;
  activeColor?: string;
  inactiveColor?: string;
  accessibilityLabel?: string;
}

const TRACK_WIDTH = 46;
const THUMB_SIZE = 20;
const PADDING = 3;
const TRAVEL = TRACK_WIDTH - THUMB_SIZE - PADDING * 2;

export function AnimatedSwitch({
  value,
  onValueChange,
  activeColor = Palette.teal,
  inactiveColor = '#CBD5E1',
  accessibilityLabel,
}: AnimatedSwitchProps) {
  const reducedMotion = useReducedMotion();
  const progress = useSharedValue(value ? 1 : 0);

  useEffect(() => {
    if (reducedMotion) {
      progress.value = value ? 1 : 0;
      return;
    }
    progress.value = withSpring(value ? 1 : 0, MotionSprings.snappy);
  }, [progress, reducedMotion, value]);

  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      [inactiveColor, activeColor],
    ),
  }));

  const thumbStyle = useAnimatedStyle(() => {
    const dir = I18nManager.isRTL ? -1 : 1;
    return {
      transform: [{ translateX: progress.value * TRAVEL * dir }],
    };
  });

  const handleToggle = () => {
    triggerHaptic('selection');
    onValueChange(!value);
  };

  return (
    <Pressable
      onPress={handleToggle}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={accessibilityLabel}>
      <Animated.View style={[styles.track, trackStyle]}>
        <Animated.View style={[styles.thumb, thumbStyle]} />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: {
    width: TRACK_WIDTH,
    height: THUMB_SIZE + PADDING * 2,
    borderRadius: 999,
    padding: PADDING,
    justifyContent: 'center',
  },
  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: Palette.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 2,
    elevation: 2,
  },
});
