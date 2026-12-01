import {
  Changa_300Light,
  Changa_400Regular,
  Changa_500Medium,
  Changa_600SemiBold,
  Changa_700Bold,
  useFonts,
} from '@expo-google-fonts/changa';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { isAppRTL } from '@/animations/rtl';
import { AuthFlow } from '@/components/AuthFlow';
import { LoginSuccessModal } from '@/components/LoginSuccessModal';
import { ToastProvider } from '@/components/animated/AnimatedToast';
import { AppProvider, useApp } from '@/context/AppContext';

SplashScreen.preventAutoHideAsync();

function RootNavigator() {
  const { authStage } = useApp();
  const detailAnimation = isAppRTL() ? 'slide_from_left' : 'slide_from_right';

  if (authStage !== 'authenticated') {
    return (
      <View style={styles.flexOne}>
        <StatusBar style={authStage === 'splash' ? 'dark' : 'light'} />
        <AuthFlow />
      </View>
    );
  }

  return (
    <View style={styles.flexOne}>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: detailAnimation,
          animationDuration: 260,
        }}>
        <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
        <Stack.Screen
          name="notifications"
          options={{
            animation: 'slide_from_bottom',
            presentation: 'modal',
          }}
        />
        <Stack.Screen name="circle-detail" />
        <Stack.Screen name="records" />
        <Stack.Screen name="attendance-logs" />
        <Stack.Screen name="settings" />
        <Stack.Screen name="about" />
      </Stack>
      <LoginSuccessModal />
    </View>
  );
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Changa_300Light,
    Changa_400Regular,
    Changa_500Medium,
    Changa_600SemiBold,
    Changa_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <GestureHandlerRootView style={styles.flexOne}>
      <AppProvider>
        <ToastProvider>
          <RootNavigator />
        </ToastProvider>
      </AppProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  flexOne: { flex: 1 },
});
