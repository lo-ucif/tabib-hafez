import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import { FigmaImages, FigmaSvg } from '@/components/FigmaIcons';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function ChatBotScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { profile, botMessages, sendBotPrompt } = useApp();
  const [prompt, setPrompt] = useState('');

  const handleSend = () => {
    if (!prompt.trim()) return;
    sendBotPrompt(prompt);
    setPrompt('');
  };

  const firstName = profile.name.split(' ')[0] || 'أحمد';

  return (
    <AppBackground>
      <AppHeader hideSearch />
      <KeyboardAvoidingView
        style={styles.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.botBannerRow}>
          <Pressable style={styles.botAvatarWrap} onPress={() => router.back()}>
            <Image
              source={FigmaImages.botHafez}
              style={styles.botAvatarSmall}
              contentFit="contain"
            />
          </Pressable>
          <View style={styles.botGreetingCard}>
            <Text style={styles.botGreetingText}>مرحبا انا حافظ</Text>
          </View>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          {botMessages.length <= 1 ? (
            <View style={styles.heroWrap}>
              <Image
                source={FigmaImages.botHafez}
                style={styles.heroBot}
                contentFit="contain"
              />
              <Text style={styles.heroTitle}>السلام عليكم {firstName} ...</Text>
              <Text style={styles.heroSubtitle}>كيف يمكنني مساعدتك اليوم؟</Text>
            </View>
          ) : (
            botMessages.slice(1).map((m) => (
              <View
                key={m.id}
                style={[
                  styles.bubble,
                  m.sender === 'user' ? styles.userBubble : styles.botBubble,
                ]}>
                <Text
                  style={[
                    styles.bubbleText,
                    m.sender === 'user'
                      ? styles.userBubbleText
                      : styles.botBubbleText,
                  ]}>
                  {m.text}
                </Text>
              </View>
            ))
          )}
        </ScrollView>

        <View
          style={[
            styles.composerOuter,
            { paddingBottom: Math.max(insets.bottom, 12) + 6 },
          ]}>
          <View style={styles.composer}>
            <Pressable style={styles.sendBtn} onPress={handleSend}>
              <FigmaSvg.IconSend width={18} height={18} />
              <Text style={styles.sendText}>ارسال</Text>
            </Pressable>

            <TextInput
              value={prompt}
              onChangeText={setPrompt}
              placeholder="اكتب رسالة..."
              placeholderTextColor={Palette.navy}
              style={styles.input}
              textAlign="right"
              onSubmitEditing={handleSend}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  flexOne: { flex: 1 },
  botBannerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: Palette.headerGlass,
  },
  botAvatarWrap: {
    backgroundColor: Palette.white,
    padding: 5,
    borderRadius: 999,
  },
  botAvatarSmall: {
    width: 32,
    height: 32,
  },
  botGreetingCard: {
    flex: 1,
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    paddingHorizontal: 14,
    paddingVertical: 8,
    alignItems: 'flex-end',
  },
  botGreetingText: {
    fontFamily: FontFamily.light,
    fontSize: 15,
    color: Palette.navy,
  },
  scroll: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 14,
    paddingVertical: 16,
    gap: 12,
  },
  heroWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingVertical: 20,
  },
  heroBot: {
    width: 240,
    height: 240,
  },
  heroTitle: {
    fontFamily: FontFamily.regular,
    fontSize: 24,
    color: Palette.teal,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontFamily: FontFamily.regular,
    fontSize: 24,
    color: Palette.navy,
    textAlign: 'center',
  },
  bubble: {
    maxWidth: '84%',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    ...Shadows.soft,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: Palette.navy,
  },
  botBubble: {
    alignSelf: 'flex-start',
    backgroundColor: Palette.white,
  },
  bubbleText: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    lineHeight: 22,
    textAlign: 'right',
  },
  userBubbleText: { color: Palette.white },
  botBubbleText: { color: Palette.navy },
  composerOuter: {
    paddingHorizontal: 14,
    paddingTop: 8,
  },
  composer: {
    backgroundColor: Palette.white,
    borderWidth: 1,
    borderColor: Palette.navy,
    borderRadius: Radii.xl,
    paddingHorizontal: 10,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  sendBtn: {
    backgroundColor: Palette.navy,
    borderRadius: Radii.pill,
    paddingHorizontal: 14,
    paddingVertical: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  sendText: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Palette.white,
  },
  input: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: 13,
    color: Palette.navy,
    paddingHorizontal: 8,
  },
});
