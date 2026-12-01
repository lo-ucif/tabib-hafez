import React, { useEffect, useState } from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type LayoutChangeEvent,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withSpring,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MotionScale, MotionSprings } from '@/animations/constants';
import { triggerHaptic } from '@/animations/haptics';
import { FigmaSvg } from '@/components/FigmaIcons';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';

interface TabBarProps {
  state: {
    index: number;
    routes: { key: string; name: string }[];
  };
  emitter: {
    emit: (options: {
      type: 'tabPress';
      target: string;
      canPreventDefault: true;
    }) => { defaultPrevented: boolean };
  };
  navigateToTab: (routeKey: string) => void;
}

const TAB_ORDER = [
  { name: 'account', label: 'حسابي' },
  { name: 'attendance', label: 'الحضور' },
  { name: 'followup', label: 'المتابعة' },
  { name: 'circles', label: 'حلقاتي' },
  { name: 'index', label: 'الرئيسية' },
] as const;

type TabName = (typeof TAB_ORDER)[number]['name'];

function TabButtonItem({
  name,
  label,
  isFocused,
  onPress,
  onMeasured,
}: {
  name: TabName;
  label: string;
  isFocused: boolean;
  onPress: () => void;
  onMeasured: (name: TabName, x: number, width: number) => void;
}) {
  const reducedMotion = useReducedMotion();
  const iconScale = useSharedValue(1);

  useEffect(() => {
    if (isFocused && !reducedMotion) {
      iconScale.value = withSequence(
        withSpring(MotionScale.iconBounce, MotionSprings.bouncy),
        withSpring(1, MotionSprings.tab),
      );
    } else {
      iconScale.value = 1;
    }
  }, [iconScale, isFocused, reducedMotion]);

  const iconAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: iconScale.value }],
  }));

  const handleLayout = (e: LayoutChangeEvent) => {
    onMeasured(name, e.nativeEvent.layout.x, e.nativeEvent.layout.width);
  };

  const renderIcon = () => {
    switch (name) {
      case 'index':
        return isFocused ? (
          <FigmaSvg.TabNewHomeActive width={22} height={22} />
        ) : (
          <FigmaSvg.TabNewHomeInactive width={22} height={22} />
        );
      case 'circles':
        return isFocused ? (
          <FigmaSvg.TabNewCirclesActive width={22} height={22} />
        ) : (
          <FigmaSvg.TabNewCirclesInactive width={22} height={22} />
        );
      case 'followup':
        return isFocused ? (
          <FigmaSvg.TabNewFollowupActive width={22} height={22} />
        ) : (
          <FigmaSvg.TabNewFollowupInactive width={22} height={22} />
        );
      case 'attendance':
        return isFocused ? (
          <FigmaSvg.TabNewAttendanceActive width={22} height={22} />
        ) : (
          <FigmaSvg.TabNewAttendanceInactive width={22} height={22} />
        );
      case 'account':
        return isFocused ? (
          <FigmaSvg.TabNewAccountActive width={22} height={22} />
        ) : (
          <FigmaSvg.TabNewAccountInactive width={22} height={22} />
        );
    }
  };

  return (
    <Pressable
      onLayout={handleLayout}
      onPress={onPress}
      style={styles.tabBtn}
      accessibilityRole="tab"
      accessibilityState={{ selected: isFocused }}>
      <Animated.View style={iconAnimatedStyle}>{renderIcon()}</Animated.View>
      <Text
        style={[
          styles.label,
          { color: isFocused ? Palette.teal : Palette.slate },
        ]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function FloatingTabBar({ state, emitter, navigateToTab }: TabBarProps) {
  const insets = useSafeAreaInsets();
  const reducedMotion = useReducedMotion();
  const activeRouteName = (state.routes[state.index]?.name ?? 'index') as TabName;
  const [layouts, setLayouts] = useState<Partial<Record<TabName, { x: number; width: number }>>>({});

  const indicatorX = useSharedValue(0);
  const indicatorWidth = useSharedValue(52);
  const indicatorVisible = useSharedValue(0);

  const handleMeasured = (name: TabName, x: number, width: number) => {
    setLayouts((prev) => {
      const existing = prev[name];
      if (existing && existing.x === x && existing.width === width) {
        return prev;
      }
      return { ...prev, [name]: { x, width } };
    });
  };

  useEffect(() => {
    const activeLayout = layouts[activeRouteName];
    if (!activeLayout) return;
    if (indicatorVisible.value === 0 || reducedMotion) {
      indicatorX.value = activeLayout.x;
      indicatorWidth.value = activeLayout.width;
      indicatorVisible.value = 1;
      return;
    }
    indicatorX.value = withSpring(activeLayout.x, MotionSprings.tab);
    indicatorWidth.value = withSpring(activeLayout.width, MotionSprings.tab);
  }, [activeRouteName, indicatorVisible, indicatorWidth, indicatorX, layouts, reducedMotion]);

  const indicatorStyle = useAnimatedStyle(() => ({
    opacity: indicatorVisible.value,
    width: indicatorWidth.value,
    transform: [{ translateX: indicatorX.value }],
  }));

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.outer,
        { bottom: Math.max(insets.bottom, 12) + 4 },
      ]}>
      <View style={styles.pill}>
        <Animated.View style={[styles.activeIndicator, indicatorStyle]} />

        {TAB_ORDER.map((tab) => {
          const route = state.routes.find((r) => r.name === tab.name);
          if (!route) return null;
          const isFocused = activeRouteName === tab.name;

          const onPress = () => {
            triggerHaptic('selection');
            const event = emitter.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });
            if (!isFocused && !event.defaultPrevented) {
              navigateToTab(route.key);
            }
          };

          return (
            <TabButtonItem
              key={tab.name}
              name={tab.name}
              label={tab.label}
              isFocused={isFocused}
              onPress={onPress}
              onMeasured={handleMeasured}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    position: 'absolute',
    left: 16,
    right: 16,
    alignItems: 'center',
  },
  pill: {
    width: '100%',
    maxWidth: 420,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: Radii.pill,
    backgroundColor: Platform.OS === 'web' ? 'rgba(255,255,255,0.8)' : Palette.tabGlass,
    borderWidth: 1,
    borderColor: Palette.borderSubtle,
    position: 'relative',
    ...Shadows.card,
  },
  activeIndicator: {
    position: 'absolute',
    left: 0,
    top: 7,
    bottom: 7,
    borderRadius: Radii.xl,
    backgroundColor: Palette.tealSoftBg,
    borderWidth: 1,
    borderColor: 'rgba(72, 166, 167, 0.25)',
  },
  tabBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
    minWidth: 52,
    paddingVertical: 4,
    paddingHorizontal: 4,
    zIndex: 2,
  },
  label: {
    fontFamily: FontFamily.semiBold,
    fontSize: 9,
    letterSpacing: 0.2,
  },
});
