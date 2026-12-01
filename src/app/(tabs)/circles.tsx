import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import { EpisodesIcon } from '@/components/FigmaIcons';
import {
  AnimatedEmptyState,
  AnimatedPressable,
  FadeInView,
  useToast,
} from '@/components/animated';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

type CircleFilter = 'available' | 'pending' | 'enrolled';

export default function CirclesScreen() {
  const router = useRouter();
  const { showToast } = useToast();
  const { circles, enrollInCircle } = useApp();
  const [filter, setFilter] = useState<CircleFilter>('enrolled');

  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollY.value = e.contentOffset.y;
    },
  });

  const visible = circles.filter((c) => c.status === filter);

  const tabs: { key: CircleFilter; label: string }[] = [
    { key: 'available', label: 'المتاحة للتسجيل' },
    { key: 'pending', label: 'قيد الانتظار' },
    { key: 'enrolled', label: 'المسجل فيها' },
  ];

  return (
    <AppBackground>
      <AppHeader variant="section" title="حلقاتي" scrollY={scrollY} />
      <Animated.ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}>
        <FadeInView index={0} style={styles.introCard}>
          <Text style={styles.introTitle}>هنا يمكنك الاطلاع على جميع الحلقات</Text>
          <Text style={styles.introBody}>
            بعض الحلقات لن تُفتح إلا في الوقت المُحدد لها يمكنك الاطلاع على ملاحظات الحلقات السابقة التي نشرها أستاذك
          </Text>
        </FadeInView>

        <FadeInView index={1} style={styles.tabsRow}>
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <AnimatedPressable
                key={tab.key}
                style={[styles.tabPill, active && styles.tabPillActive]}
                haptic="selection"
                onPress={() => setFilter(tab.key)}>
                <Text
                  style={[
                    styles.tabPillText,
                    active && styles.tabPillTextActive,
                  ]}>
                  {tab.label}
                </Text>
              </AnimatedPressable>
            );
          })}
        </FadeInView>

        {visible.length === 0 ? (
          <AnimatedEmptyState
            title="لا توجد حلقات في هذا القسم حالياً"
            subtitle="جرّب استعراض الحلقات المتاحة للتسجيل"
            icon={<EpisodesIcon size={36} />}
          />
        ) : (
          visible.map((circle, idx) => (
            <FadeInView key={circle.id} index={idx + 2} animateLayout>
              <AnimatedPressable
                style={styles.circleCard}
                scaleDown={0.98}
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
                  <AnimatedPressable
                    style={styles.enrollBtn}
                    haptic="success"
                    onPress={() => {
                      enrollInCircle(circle.id);
                      showToast({
                        message: `تم إرسال طلب التسجيل في ${circle.title}`,
                        tone: 'success',
                      });
                    }}>
                    <Text style={styles.enrollBtnText}>طلب التسجيل في الحلقة</Text>
                  </AnimatedPressable>
                )}
              </AnimatedPressable>
            </FadeInView>
          ))
        )}
      </Animated.ScrollView>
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
});
