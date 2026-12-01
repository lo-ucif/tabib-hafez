import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import { EpisodesIcon } from '@/components/FigmaIcons';
import { PageBanner } from '@/components/PageBanner';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

type CircleFilter = 'available' | 'pending' | 'enrolled';

export default function CirclesListScreen() {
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
      <AppHeader />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <PageBanner
          title="حلقاتي"
          breadcrumbParent="الحلقات"
          icon={<EpisodesIcon size={22} />}
          onPressBreadcrumb={() => router.back()}
        />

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
            <View key={circle.id} style={styles.circleCard}>
              <View style={styles.cardHeader}>
                <EpisodesIcon size={22} />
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
                <View style={styles.kvRow}>
                  <Text style={styles.kvVal}>{circle.type}</Text>
                  <Text style={styles.kvLbl}>نوع الحلقة :</Text>
                </View>
                <View style={styles.kvRow}>
                  <Text style={styles.kvVal}>{circle.location}</Text>
                  <Text style={styles.kvLbl}>المكان :</Text>
                </View>
                <View style={styles.kvRow}>
                  <Text style={styles.kvVal}>{circle.currentSurah}</Text>
                  <Text style={styles.kvLbl}>السورة القادمة :</Text>
                </View>
                <View style={styles.kvRow}>
                  <Text style={styles.kvVal}>
                    {circle.date} / {circle.time}
                  </Text>
                  <Text style={styles.kvLbl}>الحصص القادمة :</Text>
                </View>
              </View>

              {circle.status === 'available' && (
                <Pressable
                  style={styles.enrollBtn}
                  onPress={() => enrollInCircle(circle.id)}>
                  <Text style={styles.enrollBtnText}>طلب الانضمام للحلقة</Text>
                </Pressable>
              )}
            </View>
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
    paddingTop: 14,
    paddingBottom: 50,
    gap: 14,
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
    paddingVertical: 10,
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
    borderRadius: Radii.lg,
    padding: 14,
    gap: 12,
    ...Shadows.card,
  },
  cardHeader: {
    backgroundColor: Palette.tealSoftBg,
    borderRadius: Radii.lg,
    paddingHorizontal: 16,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
