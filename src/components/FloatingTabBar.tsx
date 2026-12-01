import React from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FigmaSvg, TabCirclesIcon } from '@/components/FigmaIcons';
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
  { name: 'index', label: 'الرئيسية' },
  { name: 'circles', label: 'حلقاتي' },
  { name: 'messages', label: 'المراسلات' },
  { name: 'followup', label: 'المتابعة' },
  { name: 'more', label: 'المزيد' },
] as const;

export function FloatingTabBar({ state, emitter, navigateToTab }: TabBarProps) {
  const insets = useSafeAreaInsets();
  const activeRouteName = state.routes[state.index]?.name ?? 'index';

  const renderIcon = (name: string, active: boolean) => {
    switch (name) {
      case 'index':
        return active ? (
          <FigmaSvg.TabHomeActive width={22} height={22} />
        ) : (
          <FigmaSvg.TabHomeInactive width={22} height={22} />
        );
      case 'circles':
        return <TabCirclesIcon active={active} />;
      case 'messages':
        return active ? (
          <FigmaSvg.TabMessagesActive width={22} height={22} />
        ) : (
          <FigmaSvg.TabMessagesInactive width={22} height={22} />
        );
      case 'followup':
        return active ? (
          <FigmaSvg.TabFollowupActive width={22} height={22} />
        ) : (
          <FigmaSvg.TabFollowupInactive width={22} height={22} />
        );
      case 'more':
        return active ? (
          <FigmaSvg.TabMoreActive width={22} height={22} />
        ) : (
          <FigmaSvg.TabMoreInactive width={22} height={22} />
        );
      default:
        return null;
    }
  };

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.outer,
        { bottom: Math.max(insets.bottom, 12) + 4 },
      ]}>
      <View style={styles.pill}>
        {TAB_ORDER.map((tab) => {
          const route = state.routes.find((r) => r.name === tab.name);
          if (!route) return null;
          const isFocused = activeRouteName === tab.name;

          const onPress = () => {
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
            <Pressable
              key={tab.name}
              onPress={onPress}
              style={styles.tabBtn}
              accessibilityRole="tab"
              accessibilityState={{ selected: isFocused }}>
              {renderIcon(tab.name, isFocused)}
              <Text
                style={[
                  styles.label,
                  { color: isFocused ? Palette.teal : Palette.slate },
                ]}>
                {tab.label}
              </Text>
            </Pressable>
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
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: Radii.pill,
    backgroundColor: Platform.OS === 'web' ? 'rgba(255,255,255,0.75)' : Palette.tabGlass,
    borderWidth: 1,
    borderColor: Palette.borderSubtle,
    ...Shadows.card,
  },
  tabBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    minWidth: 48,
  },
  label: {
    fontFamily: FontFamily.semiBold,
    fontSize: 9,
    letterSpacing: 0.2,
  },
});
