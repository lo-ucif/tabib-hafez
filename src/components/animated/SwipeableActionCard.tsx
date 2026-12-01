import React, { useMemo } from 'react';
import { StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { MotionDurations, MotionSprings } from '@/animations/constants';
import { triggerHaptic } from '@/animations/haptics';
import { LIST_LAYOUT_TRANSITION, getExitingPreset } from '@/animations/presets';
import { FontFamily, Palette, Radii } from '@/constants/theme';

export interface SwipeableActionCardProps {
  children: React.ReactNode;
  onSwipeDismiss: () => void;
  actionLabel?: string;
  actionColor?: string;
  style?: StyleProp<ViewStyle>;
}

const SWIPE_THRESHOLD = 95;

export function SwipeableActionCard({
  children,
  onSwipeDismiss,
  actionLabel = 'تمت المراجعة',
  actionColor = Palette.teal,
  style,
}: SwipeableActionCardProps) {
  const reducedMotion = useReducedMotion();
  const translateX = useSharedValue(0);

  const handleDismiss = () => {
    triggerHaptic('medium');
    onSwipeDismiss();
  };

  const pan = useMemo(
    () =>
      Gesture.Pan()
        .activeOffsetX([-16, 16])
        .failOffsetY([-12, 12])
        .onUpdate((e) => {
          translateX.set(e.translationX);
        })
        .onEnd((e) => {
          if (Math.abs(e.translationX) > SWIPE_THRESHOLD || Math.abs(e.velocityX) > 650) {
            const target = e.translationX > 0 ? 420 : -420;
            translateX.set(
              withTiming(target, { duration: MotionDurations.fast }, (finished) => {
                if (finished) {
                  runOnJS(handleDismiss)();
                }
              }),
            );
          } else {
            translateX.set(withSpring(0, MotionSprings.snappy));
          }
        }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [translateX],
  );

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const bgOpacity = useAnimatedStyle(() => ({
    opacity: Math.min(1, Math.abs(translateX.value) / 60),
  }));

  return (
    <Animated.View
      layout={reducedMotion ? undefined : LIST_LAYOUT_TRANSITION}
      exiting={getExitingPreset('fade', reducedMotion)}
      style={[styles.wrapper, style]}>
      <Animated.View
        style={[
          styles.actionBackdrop,
          { backgroundColor: actionColor },
          bgOpacity,
        ]}>
        <Text style={styles.actionText}>{actionLabel}</Text>
      </Animated.View>

      <GestureDetector gesture={pan}>
        <Animated.View style={cardStyle}>{children}</Animated.View>
      </GestureDetector>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
    borderRadius: 24,
    overflow: 'hidden',
  },
  actionBackdrop: {
    ...StyleSheet.absoluteFill,
    borderRadius: 24,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  actionText: {
    fontFamily: FontFamily.bold,
    fontSize: 13,
    color: Palette.white,
    backgroundColor: 'rgba(0,0,0,0.12)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: Radii.md,
  },
});
