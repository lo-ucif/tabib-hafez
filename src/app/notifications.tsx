import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import { FigmaSvg } from '@/components/FigmaIcons';
import {
  AnimatedEmptyState,
  AnimatedPressable,
  FadeInView,
  SwipeableActionCard,
  useToast,
} from '@/components/animated';
import { FontFamily, Palette, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function NotificationsScreen() {
  const { showToast } = useToast();
  const { notifications, markNotificationRead, markAllNotificationsRead } = useApp();
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);

  const visibleNotifications = notifications.filter(
    (n) => !dismissedIds.includes(n.id),
  );

  const handleDismiss = (id: string) => {
    markNotificationRead(id);
    setDismissedIds((prev) => [...prev, id]);
    showToast({ message: 'تم إخفاء الإشعار', tone: 'info' });
  };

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
          <AnimatedPressable
            onPress={() => {
              markAllNotificationsRead();
              showToast({ message: 'تم تحديد جميع الإشعارات كمقروءة', tone: 'success' });
            }}>
            <Text style={styles.markAllText}>تحديد الكل كمقروء</Text>
          </AnimatedPressable>
        </View>

        {visibleNotifications.length === 0 ? (
          <AnimatedEmptyState
            title="لا توجد إشعارات جديدة"
            subtitle="تمت قراءة جميع التنبيهات الخاصة بحلقاتك"
            icon={<FigmaSvg.IconNotifPro width={34} height={34} />}
          />
        ) : (
          visibleNotifications.map((item, idx) => (
            <FadeInView key={item.id} index={idx} animateLayout>
              <SwipeableActionCard
                actionLabel="تمت القراءة"
                onSwipeDismiss={() => handleDismiss(item.id)}>
                <AnimatedPressable
                  style={[styles.card, !item.read && styles.cardUnread]}
                  scaleDown={0.98}
                  onPress={() => markNotificationRead(item.id)}>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.body}>{item.body}</Text>
                  <Text style={styles.timestamp}>{item.timestamp}</Text>
                </AnimatedPressable>
              </SwipeableActionCard>
            </FadeInView>
          ))
        )}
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
