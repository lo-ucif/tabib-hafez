import React, { useCallback, useEffect, useMemo } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector, GestureHandlerRootView } from 'react-native-gesture-handler';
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
import { AnimatedCheckmark } from '@/components/animated/AnimatedCheckmark';
import { AnimatedPressable } from '@/components/animated/AnimatedPressable';
import { FontFamily, Palette, Radii } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export function LoginSuccessModal() {
  const { showLoginSuccess, dismissLoginSuccess } = useApp();
  const reducedMotion = useReducedMotion();
  const backdropOpacity = useSharedValue(0);
  const sheetY = useSharedValue(320);

  useEffect(() => {
    if (showLoginSuccess) {
      triggerHaptic('success');
      if (reducedMotion) {
        backdropOpacity.set(1);
        sheetY.set(0);
      } else {
        backdropOpacity.set(withTiming(1, { duration: MotionDurations.ui }));
        sheetY.set(withSpring(0, MotionSprings.sheet));
      }
    } else {
      backdropOpacity.set(0);
      sheetY.set(320);
    }
  }, [backdropOpacity, reducedMotion, sheetY, showLoginSuccess]);

  const closeAnimated = useCallback(() => {
    if (reducedMotion) {
      dismissLoginSuccess();
      return;
    }
    backdropOpacity.set(withTiming(0, { duration: MotionDurations.fast }));
    sheetY.set(
      withTiming(340, { duration: MotionDurations.fast }, (finished) => {
        if (finished) {
          runOnJS(dismissLoginSuccess)();
        }
      }),
    );
  }, [backdropOpacity, dismissLoginSuccess, reducedMotion, sheetY]);

  const panGesture = useMemo(
    () =>
      Gesture.Pan()
        .onUpdate((e) => {
          if (e.translationY > 0) {
            sheetY.set(e.translationY);
          }
        })
        .onEnd((e) => {
          if (e.translationY > 85 || e.velocityY > 550) {
            runOnJS(closeAnimated)();
          } else {
            sheetY.set(withSpring(0, MotionSprings.sheet));
          }
        }),
    [closeAnimated, sheetY],
  );

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: sheetY.value }],
  }));

  return (
    <Modal
      visible={showLoginSuccess}
      transparent
      animationType="none"
      onRequestClose={closeAnimated}>
      <GestureHandlerRootView style={styles.flexOne}>
        <Animated.View style={[styles.backdrop, backdropStyle]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={closeAnimated} />
          <GestureDetector gesture={panGesture}>
            <Animated.View style={[styles.card, sheetStyle]}>
              <View style={styles.handle} />
              <AnimatedCheckmark size={60} active={showLoginSuccess} />

              <View style={styles.textBlock}>
                <Text style={styles.title}>تم تسجيل الدخول بنجاح</Text>
                <Text style={styles.subtitle}>
                  أهلاً بك مجددًا في منصة الطبيب الحافظ. نسأل الله أن يبارك في رحلتك لحفظ القرآن الكريم.
                </Text>
              </View>

              <AnimatedPressable
                style={styles.button}
                haptic="medium"
                onPress={closeAnimated}>
                <Text style={styles.buttonText}>القائمة الرئيسية</Text>
              </AnimatedPressable>
            </Animated.View>
          </GestureDetector>
        </Animated.View>
      </GestureHandlerRootView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  flexOne: { flex: 1 },
  backdrop: {
    flex: 1,
    backgroundColor: Palette.overlayDark,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 11,
    paddingBottom: 16,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: Palette.white,
    borderRadius: Radii.pill,
    paddingTop: 12,
    paddingBottom: 28,
    paddingHorizontal: 22,
    alignItems: 'center',
    gap: 16,
  },
  handle: {
    width: 44,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D1D5DB',
  },
  textBlock: {
    alignItems: 'center',
    gap: 8,
    width: '100%',
  },
  title: {
    fontFamily: FontFamily.semiBold,
    fontSize: 20,
    color: Palette.teal,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Palette.mutedText,
    textAlign: 'center',
    lineHeight: 20,
  },
  button: {
    backgroundColor: Palette.teal,
    paddingHorizontal: 22,
    paddingVertical: 9,
    borderRadius: Radii.lg,
  },
  buttonText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 13,
    color: Palette.white,
  },
});
