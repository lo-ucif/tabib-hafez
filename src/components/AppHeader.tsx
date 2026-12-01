import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  type SharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FigmaImages, FigmaSvg } from '@/components/FigmaIcons';
import { AnimatedPressable } from '@/components/animated/AnimatedPressable';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export type HeaderVariant = 'home' | 'section' | 'centerTitle' | 'about';

export function AppHeader({
  variant = 'section',
  title,
  notificationsActive = false,
  scrollY,
}: {
  variant?: HeaderVariant;
  title?: string;
  notificationsActive?: boolean;
  scrollY?: SharedValue<number>;
}) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const { unreadCount } = useApp();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const parallaxStyle = useAnimatedStyle(() => {
    if (!scrollY || reducedMotion) {
      return {};
    }
    const y = scrollY.value;
    return {
      transform: [
        {
          translateY: interpolate(y, [0, 80], [0, -4], Extrapolation.CLAMP),
        },
        {
          scale: interpolate(y, [0, 80], [1, 0.96], Extrapolation.CLAMP),
        },
      ],
      opacity: interpolate(y, [0, 120], [1, 0.92], Extrapolation.CLAMP),
    };
  });

  const renderBellButton = () => (
    <AnimatedPressable
      style={styles.circleBtn}
      onPress={() => router.push('/notifications')}
      accessibilityRole="button"
      accessibilityLabel="الإشعارات">
      {notificationsActive ? (
        <FigmaSvg.IconNotifFilled width={22} height={22} />
      ) : (
        <FigmaSvg.IconNotifPro width={22} height={22} />
      )}
      {unreadCount > 0 && !notificationsActive && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{unreadCount}</Text>
        </View>
      )}
    </AnimatedPressable>
  );

  const renderLeftBackButton = () => (
    <AnimatedPressable
      style={styles.circleBtn}
      onPress={handleBack}
      accessibilityRole="button"
      accessibilityLabel="رجوع">
      <FigmaSvg.IconArrowLeft width={24} height={24} />
    </AnimatedPressable>
  );

  return (
    <View style={[styles.wrapper, { paddingTop: Math.max(insets.top, 14) + 10 }]}>
      <Animated.View style={parallaxStyle}>
        {variant === 'home' && (
          <View style={styles.row}>
            {renderBellButton()}
            <Image
              source={FigmaImages.logoHeader}
              style={styles.logo}
              contentFit="contain"
            />
          </View>
        )}

        {variant === 'about' && (
          <View style={styles.row}>
            {renderLeftBackButton()}
            <Image
              source={FigmaImages.logoHeader}
              style={styles.logo}
              contentFit="contain"
            />
          </View>
        )}

        {variant === 'section' && (
          <View style={styles.row}>
            {renderLeftBackButton()}
            <View style={styles.titlePill}>
              <Text style={styles.titlePillText}>{title}</Text>
            </View>
          </View>
        )}

        {variant === 'centerTitle' && (
          <View style={styles.row}>
            {renderBellButton()}
            <Text style={styles.centerTitleText}>{title}</Text>
            <AnimatedPressable
              style={styles.circleBtn}
              onPress={handleBack}
              accessibilityRole="button"
              accessibilityLabel="رجوع">
              <FigmaSvg.IconArrowCircleRight width={22} height={22} />
            </AnimatedPressable>
          </View>
        )}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Palette.headerGlass,
    paddingBottom: 12,
    paddingHorizontal: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 46,
  },
  circleBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: Palette.white,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    ...Shadows.soft,
  },
  badge: {
    position: 'absolute',
    right: 0,
    top: -2,
    width: 17,
    height: 17,
    borderRadius: 9,
    backgroundColor: Palette.navy,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Palette.white,
  },
  badgeText: {
    fontFamily: FontFamily.regular,
    fontSize: 9,
    color: Palette.white,
    lineHeight: 12,
  },
  logo: {
    width: 132,
    height: 46,
  },
  titlePill: {
    backgroundColor: Palette.white,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: Radii.pill,
    ...Shadows.soft,
  },
  titlePillText: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Palette.navy,
    lineHeight: 24,
  },
  centerTitleText: {
    fontFamily: FontFamily.bold,
    fontSize: 17,
    color: Palette.darkText,
  },
});
