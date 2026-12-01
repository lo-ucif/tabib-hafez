import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import { FigmaSvg } from '@/components/FigmaIcons';
import { PageBanner } from '@/components/PageBanner';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function NotificationsScreen() {
  const router = useRouter();
  const { notifications, markNotificationRead, markAllNotificationsRead } = useApp();

  return (
    <AppBackground>
      <AppHeader notificationsActive />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <PageBanner
          title="الاشعارات"
          icon={<FigmaSvg.IconBell width={22} height={22} />}
        />

        <View style={styles.controlsRow}>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>رجوع</Text>
          </Pressable>
          <Pressable onPress={markAllNotificationsRead}>
            <Text style={styles.markAllText}>تحديد الكل كمقروء</Text>
          </Pressable>
        </View>

        {notifications.map((item) => (
          <Pressable
            key={item.id}
            style={[styles.card, !item.read && styles.cardUnread]}
            onPress={() => markNotificationRead(item.id)}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.body}>{item.body}</Text>
            <Text style={styles.timestamp}>{item.timestamp}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: 10,
    paddingTop: 14,
    paddingBottom: 50,
    gap: 12,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
  },
  backBtn: {
    backgroundColor: Palette.white70,
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: Radii.lg,
  },
  backBtnText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.navy,
  },
  markAllText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.navy,
    textDecorationLine: 'underline',
  },
  card: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: 16,
    gap: 6,
    alignItems: 'flex-end',
    ...Shadows.card,
  },
  cardUnread: {
    borderWidth: 1.5,
    borderColor: Palette.teal,
  },
  title: {
    fontFamily: FontFamily.bold,
    fontSize: 15,
    color: Palette.darkText,
    textAlign: 'right',
  },
  body: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    color: Palette.mutedText,
    textAlign: 'right',
  },
  timestamp: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.teal,
  },
});
