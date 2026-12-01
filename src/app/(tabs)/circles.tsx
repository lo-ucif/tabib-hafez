import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

type CircleFilter = 'available' | 'pending' | 'enrolled';

export default function CirclesScreen() {
  const router = useRouter();
  const { circles, enrollInCircle } = useApp();
  const [filter, setFilter] = useState<CircleFilter>('enrolled');

  const visible = circles.filter((c) => c.status === filter);

  const tabs: { key: CircleFilter; label: string }[] = [
    { key: 'available', label: 'المتاحة للتسجيل' },
    { key: 'pending', label: 'قيد الانتظار' },
    { key: 'enrolled', label: 'المسجل فيها' },
  ];

  return (
    <AppBackground>
      <AppHeader variant="section" title="حلقاتي" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.introCard}>
          <Text style={styles.introTitle}>هنا يمكنك الاطلاع على جميع الحلقات</Text>
          <Text style={styles.introBody}>
            بعض الحلقات لن تُفتح إلا في الوقت المُحدد لها يمكنك الاطلاع على ملاحظات الحلقات السابقة التي نشرها أستاذك
          </Text>
        </View>

        <View style={styles.tabsRow}>
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <Pressable
                key={tab.key}
                style={[styles.tabPill, active && styles.tabPillActive]}
                onPress={() => setFilter(tab.key)}>
                <Text
                  style={[
                    styles.tabPillText,
                    active && styles.tabPillTextActive,
                  ]}>
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {visible.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>لا توجد حلقات في هذا القسم حالياً</Text>
          </View>
        ) : (
          visible.map((circle) => (
            <Pressable
              key={circle.id}
              style={styles.circleCard}
              onPress={() =>
                router.push({
                  pathname: '/circle-detail',
                  params: { id: circle.id },
                })
              }>
              <View style={styles.cardHeaderPill}>
                <Text style={styles.cardTitle}>{circle.title}</Text>
              </View>

              <View style={styles.kvGroup}>
                <View style={styles.kvRow}>
                  <Text style={styles.kvVal}>{circle.teacher}</Text>
                  <Text style={styles.kvLbl}>اسم المعلمة :</Text>
                </View>
                <View style={styles.kvRow}>
                  <Text style={styles.kvVal}>{circle.schedule}</Text>
                  <Text style={styles.kvLbl}>الجدول:</Text>
                </View>
                <View style={styles.kvRow}>
                  <Text style={styles.kvVal}>{circle.date}</Text>
                  <Text style={styles.kvLbl}>تاريخ التسجيل :</Text>
                </View>
              </View>

              {circle.status === 'available' && (
                <Pressable
                  style={styles.enrollBtn}
                  onPress={() => enrollInCircle(circle.id)}>
                  <Text style={styles.enrollBtnText}>طلب التسجيل في الحلقة</Text>
                </Pressable>
              )}
            </Pressable>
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
    paddingBottom: 112,
    gap: 14,
  },
  introCard: {
    backgroundColor: Palette.white,
    borderRadius: 24,
    padding: 18,
    gap: 8,
    alignItems: 'center',
    ...Shadows.soft,
  },
  introTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    color: Palette.navy,
    textAlign: 'center',
  },
  introBody: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Palette.navyMuted60,
    textAlign: 'center',
    lineHeight: 20,
  },
  tabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  tabPill: {
    flex: 1,
    backgroundColor: Palette.white,
    borderRadius: Radii.xl,
    paddingVertical: 11,
    alignItems: 'center',
  },
  tabPillActive: {
    backgroundColor: Palette.teal,
  },
  tabPillText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 11,
    color: Palette.inactiveText,
  },
  tabPillTextActive: {
    color: Palette.white,
  },
  circleCard: {
    backgroundColor: Palette.white,
    borderRadius: 24,
    padding: 14,
    gap: 12,
    ...Shadows.card,
  },
  cardHeaderPill: {
    backgroundColor: Palette.tealSoftBg,
    borderRadius: Radii.lg,
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: 'flex-end',
  },
  cardTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    color: Palette.teal,
  },
  kvGroup: {
    gap: 4,
  },
  kvRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  kvLbl: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.gold,
  },
  kvVal: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Palette.navy,
  },
  enrollBtn: {
    backgroundColor: Palette.navy,
    borderRadius: Radii.md,
    paddingVertical: 10,
    alignItems: 'center',
  },
  enrollBtnText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 13,
    color: Palette.white,
  },
  emptyCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: 24,
    alignItems: 'center',
  },
  emptyText: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: Palette.mutedText,
  },
});
