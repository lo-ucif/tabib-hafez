import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeInDown,
  FadeOutDown,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { MotionDurations, MotionSprings } from '@/animations/constants';
import { AnimatedPressable } from '@/components/animated/AnimatedPressable';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';

export interface FabActionItem {
  id: string;
  label: string;
  onPress: () => void;
}

export interface AnimatedFloatingMenuProps {
  actions: FabActionItem[];
  bottomOffset?: number;
}

export function AnimatedFloatingMenu({
  actions,
  bottomOffset = 94,
}: AnimatedFloatingMenuProps) {
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const rotation = useSharedValue(0);
  const entryScale = useSharedValue(reducedMotion ? 1 : 0.7);

  useEffect(() => {
    if (!reducedMotion) {
      entryScale.value = withSpring(1, MotionSprings.bouncy);
    }
  }, [entryScale, reducedMotion]);

  useEffect(() => {
    if (reducedMotion) {
      rotation.value = open ? 45 : 0;
      return;
    }
    rotation.value = withSpring(open ? 45 : 0, MotionSprings.snappy);
  }, [open, reducedMotion, rotation]);

  const plusStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const fabEntryStyle = useAnimatedStyle(() => ({
    transform: [{ scale: entryScale.value }],
  }));

  return (
    <View
      pointerEvents="box-none"
      style={[styles.container, { bottom: bottomOffset }]}>
      {open && (
        <View style={styles.menuList}>
          {actions.map((action, index) => (
            <Animated.View
              key={action.id}
              entering={
                reducedMotion
                  ? undefined
                  : FadeInDown.duration(MotionDurations.fast).delay(index * 40)
              }
              exiting={
                reducedMotion
                  ? undefined
                  : FadeOutDown.duration(MotionDurations.instant)
              }>
              <AnimatedPressable
                style={styles.menuItem}
                haptic="selection"
                onPress={() => {
                  setOpen(false);
                  action.onPress();
                }}>
                <Text style={styles.menuLabel}>{action.label}</Text>
              </AnimatedPressable>
            </Animated.View>
          ))}
        </View>
      )}

      <Animated.View style={fabEntryStyle}>
        <AnimatedPressable
          style={styles.fab}
          haptic="medium"
          onPress={() => setOpen((prev) => !prev)}
          accessibilityRole="button"
          accessibilityLabel="إجراءات سريعة">
          <Animated.Text style={[styles.plus, plusStyle]}>+</Animated.Text>
        </AnimatedPressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 16,
    alignItems: 'flex-start',
    gap: 8,
    zIndex: 40,
  },
  menuList: {
    gap: 8,
    alignItems: 'flex-start',
  },
  menuItem: {
    backgroundColor: Palette.white,
    borderWidth: 1,
    borderColor: Palette.teal,
    borderRadius: Radii.xl,
    paddingHorizontal: 14,
    paddingVertical: 8,
    ...Shadows.card,
  },
  menuLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.navy,
  },
  fab: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Palette.navy,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.elevatedCard,
  },
  plus: {
    fontFamily: FontFamily.bold,
    fontSize: 24,
    color: Palette.white,
    lineHeight: 28,
  },
});
