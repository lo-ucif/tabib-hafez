import { useLocalSearchParams, useRouter } from 'expo-router';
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
import { FigmaSvg } from '@/components/FigmaIcons';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function ChatDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { threads, sendThreadMessage } = useApp();
  const [draft, setDraft] = useState('');

  const thread = threads.find((t) => t.id === id) ?? threads[0];

  const handleSend = () => {
    if (!thread || !draft.trim()) return;
    sendThreadMessage(thread.id, draft);
    setDraft('');
  };

  if (!thread) return null;

  return (
    <AppBackground>
      <AppHeader />
      <KeyboardAvoidingView
        style={styles.flexOne}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.recipientBarWrap}>
          <View style={styles.recipientCard}>
            <Pressable style={styles.backPill} onPress={() => router.back()}>
              <Text style={styles.backText}>رجوع</Text>
            </Pressable>

            <View style={styles.recipientInfo}>
              <Text style={styles.recipientName}>{thread.name}</Text>
              <Text style={styles.recipientRole}>{thread.role}</Text>
            </View>

            <View style={styles.avatarCircle}>
              <Text style={styles.avatarLetter}>{thread.avatarLetter}</Text>
            </View>
          </View>
        </View>

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.messagesList}
          showsVerticalScrollIndicator={false}>
          {thread.messages.map((msg) => (
            <View key={msg.id} style={styles.msgGroup}>
              {msg.dateGroup && (
                <View style={styles.dateChip}>
                  <Text style={styles.dateChipText}>{msg.dateGroup}</Text>
                </View>
              )}
              <View
                style={[
                  styles.bubble,
                  msg.sender === 'me' ? styles.myBubble : styles.otherBubble,
                ]}>
                <Text
                  style={[
                    styles.bubbleText,
                    msg.sender === 'me'
                      ? styles.myBubbleText
                      : styles.otherBubbleText,
                  ]}>
                  {msg.text}
                </Text>
              </View>
            </View>
          ))}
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
              value={draft}
              onChangeText={setDraft}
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
  recipientBarWrap: {
    paddingHorizontal: 10,
    paddingTop: 8,
  },
  recipientCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    ...Shadows.soft,
  },
  backPill: {
    backgroundColor: Palette.tealSoftBg,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: Radii.md,
  },
  backText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 11,
    color: Palette.navy,
  },
  recipientInfo: {
    flex: 1,
    alignItems: 'flex-end',
  },
  recipientName: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Palette.teal,
  },
  recipientRole: {
    fontFamily: FontFamily.regular,
    fontSize: 11,
    color: Palette.mutedText,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Palette.teal,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    fontFamily: FontFamily.bold,
    fontSize: 18,
    color: Palette.white,
  },
  scroll: { flex: 1 },
  messagesList: {
    paddingHorizontal: 12,
    paddingVertical: 14,
    gap: 12,
  },
  msgGroup: {
    gap: 10,
  },
  dateChip: {
    alignSelf: 'center',
    backgroundColor: Palette.teal,
    paddingHorizontal: 14,
    paddingVertical: 3,
    borderRadius: Radii.lg,
  },
  dateChipText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 10,
    color: Palette.white,
  },
  bubble: {
    maxWidth: '82%',
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    ...Shadows.soft,
  },
  myBubble: {
    alignSelf: 'flex-end',
    backgroundColor: Palette.navy,
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    alignSelf: 'flex-start',
    backgroundColor: Palette.white,
    borderBottomLeftRadius: 4,
  },
  bubbleText: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    lineHeight: 22,
    textAlign: 'right',
  },
  myBubbleText: {
    color: Palette.white,
  },
  otherBubbleText: {
    color: Palette.navy,
  },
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
