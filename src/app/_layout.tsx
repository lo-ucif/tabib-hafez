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
import { View } from 'react-native';

import { AuthFlow } from '@/components/AuthFlow';
import { LoginSuccessModal } from '@/components/LoginSuccessModal';
import { AppProvider, useApp } from '@/context/AppContext';

SplashScreen.preventAutoHideAsync();

function RootNavigator() {
  const { authStage } = useApp();

  if (authStage !== 'authenticated') {
    return (
      <View style={{ flex: 1 }}>
        <StatusBar style={authStage === 'splash' ? 'dark' : 'light'} />
        <AuthFlow />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="notifications" />
        <Stack.Screen name="profile" />
        <Stack.Screen name="requests" />
        <Stack.Screen name="chatbot" />
        <Stack.Screen name="statistics" />
        <Stack.Screen name="circles-list" />
        <Stack.Screen name="chat/[id]" />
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
    <AppProvider>
      <RootNavigator />
    </AppProvider>
  );
}
