import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { MotionDurations, MotionSprings } from '@/animations/constants';
import { triggerHaptic } from '@/animations/haptics';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';

export type ToastTone = 'success' | 'info' | 'error';

export interface ToastOptions {
  message: string;
  tone?: ToastTone;
  durationMs?: number;
}

interface ToastContextValue {
  showToast: (options: ToastOptions) => void;
  hideToast: () => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const insets = useSafeAreaInsets();
  const reducedMotion = useReducedMotion();
  const [toast, setToast] = useState<(ToastOptions & { id: number }) | null>(null);
  const translateY = useSharedValue(-120);
  const opacity = useSharedValue(0);

  const dismissNow = useCallback(() => {
    setToast(null);
  }, []);

  const hideToast = useCallback(() => {
    if (reducedMotion) {
      opacity.set(0);
      translateY.set(-120);
      dismissNow();
      return;
    }
    opacity.set(withTiming(0, { duration: MotionDurations.fast }));
    translateY.set(
      withTiming(-120, { duration: MotionDurations.fast }, (finished) => {
        if (finished) {
          runOnJS(dismissNow)();
        }
      }),
    );
  }, [dismissNow, opacity, reducedMotion, translateY]);

  const showToast = useCallback(
    ({ message, tone = 'info', durationMs = MotionDurations.toastAutoHide }: ToastOptions) => {
      const next = { id: Date.now(), message, tone, durationMs };
      setToast(next);
      triggerHaptic(tone === 'error' ? 'error' : tone === 'success' ? 'success' : 'light');

      if (reducedMotion) {
        translateY.set(0);
        opacity.set(1);
      } else {
        translateY.set(-100);
        opacity.set(0);
        translateY.set(withSpring(0, MotionSprings.snappy));
        opacity.set(withTiming(1, { duration: MotionDurations.fast }));
      }
    },
    [opacity, reducedMotion, translateY],
  );

  useEffect(() => {
    if (!toast) return;
    const ms = toast.durationMs ?? MotionDurations.toastAutoHide;
    const timer = setTimeout(() => {
      hideToast();
    }, ms);
    return () => clearTimeout(timer);
  }, [hideToast, toast]);

  const panGesture = useMemo(
    () =>
      Gesture.Pan()
        .onUpdate((e) => {
          if (e.translationY < 0) {
            translateY.set(e.translationY);
          }
        })
        .onEnd((e) => {
          if (e.translationY < -28 || e.velocityY < -400) {
            runOnJS(hideToast)();
          } else {
            translateY.set(withSpring(0, MotionSprings.snappy));
          }
        }),
    [hideToast, translateY],
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  const toneColor =
    toast?.tone === 'error'
      ? Palette.danger
      : toast?.tone === 'success'
        ? Palette.teal
        : Palette.navy;

  return (
    <ToastContext.Provider value={{ showToast, hideToast }}>
      {children}
      {toast && (
        <View
          pointerEvents="box-none"
          style={[styles.overlay, { top: Math.max(insets.top, 12) + 8 }]}>
          <GestureDetector gesture={panGesture}>
            <Animated.View
              style={[
                styles.toastCard,
                { borderRightColor: toneColor },
                animatedStyle,
              ]}>
              <View style={[styles.dot, { backgroundColor: toneColor }]} />
              <Text style={styles.toastText}>{toast.message}</Text>
            </Animated.View>
          </GestureDetector>
        </View>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used inside ToastProvider');
  }
  return ctx;
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    left: 16,
    right: 16,
    alignItems: 'center',
    zIndex: 999,
  },
  toastCard: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    borderRightWidth: 4,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row-reverse',
    alignItems: 'center',
    gap: 10,
    ...Shadows.elevatedCard,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  toastText: {
    flex: 1,
    fontFamily: FontFamily.semiBold,
    fontSize: 13,
    color: Palette.navy,
    textAlign: 'right',
  },
});
