import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import { FontFamily, Palette, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function NotificationsScreen() {
  const { notifications, markNotificationRead, markAllNotificationsRead } = useApp();

  return (
    <AppBackground>
      <AppHeader
        variant="centerTitle"
        title="الإشعارات"
        notificationsActive
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.topActions}>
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
    paddingTop: 10,
    paddingBottom: 50,
    gap: 10,
  },
  topActions: {
    alignItems: 'flex-start',
    paddingHorizontal: 6,
  },
  markAllText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.navy,
    textDecorationLine: 'underline',
  },
  card: {
    backgroundColor: Palette.white,
    borderRadius: 20,
    borderWidth: 0.9,
    borderColor: '#E1E3E4',
    paddingHorizontal: 18,
    paddingVertical: 12,
    gap: 4,
    alignItems: 'flex-end',
    ...Shadows.soft,
  },
  cardUnread: {
    borderColor: Palette.teal,
    borderWidth: 1.4,
  },
  title: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: '#191C1D',
    textAlign: 'right',
  },
  body: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Palette.mutedText,
    textAlign: 'right',
  },
  timestamp: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.teal,
  },
});
