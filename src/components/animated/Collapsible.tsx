import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { MotionDurations, MotionEasings } from '@/animations/constants';

export interface CollapsibleProps {
  expanded: boolean;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function Collapsible({ expanded, children, style }: CollapsibleProps) {
  const reducedMotion = useReducedMotion();
  const [measuredHeight, setMeasuredHeight] = useState(0);
  const animatedHeight = useSharedValue(0);
  const opacity = useSharedValue(expanded ? 1 : 0);

  const handleMeasure = (e: LayoutChangeEvent) => {
    const nextHeight = e.nativeEvent.layout.height;
    if (nextHeight > 0 && nextHeight !== measuredHeight) {
      setMeasuredHeight(nextHeight);
      if (expanded) {
        animatedHeight.value = nextHeight;
      }
    }
  };

  useEffect(() => {
    if (measuredHeight <= 0) return;
    if (reducedMotion) {
      animatedHeight.value = expanded ? measuredHeight : 0;
      opacity.value = expanded ? 1 : 0;
      return;
    }
    animatedHeight.value = withTiming(expanded ? measuredHeight : 0, {
      duration: MotionDurations.ui,
      easing: MotionEasings.standard,
    });
    opacity.value = withTiming(expanded ? 1 : 0, {
      duration: MotionDurations.fast,
      easing: MotionEasings.standard,
    });
  }, [animatedHeight, expanded, measuredHeight, opacity, reducedMotion]);

  const containerStyle = useAnimatedStyle(() => ({
    height: measuredHeight === 0 && expanded ? undefined : animatedHeight.value,
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.clip, containerStyle, style]}>
      <View style={styles.measureLayer} onLayout={handleMeasure}>
        {children}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  clip: {
    overflow: 'hidden',
  },
  measureLayer: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
  },
});
