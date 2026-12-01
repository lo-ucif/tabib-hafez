import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import { FigmaImages, FigmaSvg } from '@/components/FigmaIcons';
import {
  AnimatedCounter,
  AnimatedPressable,
  FadeInView,
} from '@/components/animated';
import { FontFamily, Palette, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function FollowUpScreen() {
  const router = useRouter();
  const { stats } = useApp();

  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollY.value = e.contentOffset.y;
    },
  });

  const summaryRows = [
    { label: 'المتقن', value: '5 أحزاب' },
    { label: 'قيد الحفظ', value: '2 حزب' },
    { label: 'حفظ جديد', value: stats.memorizedLabel },
    { label: 'مراجعة', value: stats.reviewLabel },
  ];

  return (
    <AppBackground>
      <AppHeader variant="section" title="المتابعة" scrollY={scrollY} />
      <Animated.ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}>
        {/* Hifz & Review Summary Table Card */}
        <FadeInView index={0} style={styles.card}>
          <Text style={styles.tealHeading}>الحفظ والمراجعة</Text>
          <Text style={styles.mutedSub}>متابعة تفاصيل التقدم في السور والأحزاب</Text>

          <View style={styles.betweenRow}>
            <View style={styles.grayPill}>
              <Text style={styles.grayPillText}>{stats.currentSurah}</Text>
            </View>
            <Text style={styles.navySub}>السورة الحالية:</Text>
          </View>

          <View style={styles.tableBox}>
            {summaryRows.map((row, idx) => (
              <View
                key={row.label}
                style={[
                  styles.tableRow,
                  idx < summaryRows.length - 1 && styles.tableDivider,
                ]}>
                <View style={styles.tableValueBadge}>
                  <Text style={styles.tableValueText}>{row.value}</Text>
                </View>
                <View style={styles.tableLabelCell}>
                  <Text style={styles.tableLabelText}>{row.label}</Text>
                </View>
              </View>
            ))}
          </View>
        </FadeInView>

        {/* New Hifz Card */}
        <FadeInView index={1}>
          <AnimatedPressable
            style={styles.card}
            scaleDown={0.98}
            onPress={() =>
              router.push({ pathname: '/records', params: { type: 'hifz' } })
            }>
            <View style={styles.betweenRow}>
              <Text style={styles.percentHeading}>{stats.newHifzPercent}</Text>
              <View style={styles.bookHeaderRight}>
                <Text style={styles.navyTitle}>الحفظ الجديد</Text>
                <View style={styles.mintBookBox}>
                  <Image
                    source={FigmaImages.quranBook}
                    style={styles.bookIcon}
                    contentFit="contain"
                  />
                </View>
              </View>
            </View>

            <View style={styles.chartRow}>
              <View style={styles.donutWrap}>
                <FigmaSvg.ChartHifzDonut width={80.5} height={80.5} />
                <View style={styles.donutCenter}>
                  <AnimatedCounter
                    value={stats.attendanceTotal}
                    style={styles.donutNum}
                  />
                </View>
              </View>

              <View style={styles.legendCol}>
                <View style={styles.legendItem}>
                  <Text style={styles.legendText}>. الإجمالي: {stats.newHifzTotal}</Text>
                  <View style={[styles.dot, { backgroundColor: Palette.teal }]} />
                </View>
                <View style={styles.legendItem}>
                  <Text style={styles.legendText}>. المتقن : {stats.newHifzMastered}</Text>
                  <View style={[styles.dot, { backgroundColor: Palette.coral }]} />
                </View>
              </View>
            </View>

            <Text style={styles.tapHint}>اضغط لعرض سجلات الحفظ الجديد ←</Text>
          </AnimatedPressable>
        </FadeInView>

        {/* Review Card */}
        <FadeInView index={2}>
          <AnimatedPressable
            style={styles.card}
            scaleDown={0.98}
            onPress={() =>
              router.push({ pathname: '/records', params: { type: 'review' } })
            }>
            <View style={styles.betweenRow}>
              <Text style={styles.percentHeading}>{stats.reviewPercent}</Text>
              <View style={styles.bookHeaderRight}>
                <Text style={styles.navyTitle}>المراجعة</Text>
                <View style={styles.mintBookBox}>
                  <Image
                    source={FigmaImages.quranBook}
                    style={styles.bookIcon}
                    contentFit="contain"
                  />
                </View>
              </View>
            </View>

            <View style={styles.chartRow}>
              <View style={styles.donutWrap}>
                <FigmaSvg.ChartHifzDonut width={80.5} height={80.5} />
                <View style={styles.donutCenter}>
                  <AnimatedCounter
                    value={stats.attendanceTotal}
                    style={styles.donutNum}
                  />
                </View>
              </View>

              <View style={styles.legendCol}>
                <View style={styles.legendItem}>
                  <Text style={styles.legendText}>. الإجمالي: {stats.reviewTotal}</Text>
                  <View style={[styles.dot, { backgroundColor: Palette.teal }]} />
                </View>
                <View style={styles.legendItem}>
                  <Text style={styles.legendText}>. المتقن : {stats.reviewMastered}</Text>
                  <View style={[styles.dot, { backgroundColor: Palette.coral }]} />
                </View>
              </View>
            </View>

            <Text style={styles.tapHint}>اضغط لعرض سجلات المراجعة ←</Text>
          </AnimatedPressable>
        </FadeInView>

        {/* Detailed Completion Plan Card */}
        <FadeInView index={3} style={styles.card}>
          <Text style={styles.tealHeading}>خطة الحفظ التفصيلية</Text>
          <Text style={styles.mutedSub}>تقدير موعد الختمة بناءً على وتيرة حفظك الحالية</Text>
          <View style={styles.betweenRow}>
            <View style={styles.grayPill}>
              <Text style={styles.grayPillText}>{stats.expectedDuration}</Text>
            </View>
            <View style={styles.planRight}>
              <Text style={styles.goldLbl}>التاريخ المتوقع للختمة :</Text>
              <Text style={styles.navyVal}>{stats.expectedCompletionDate}</Text>
            </View>
          </View>
        </FadeInView>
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
    gap: 12,
  },
  card: {
    backgroundColor: Palette.white,
    borderRadius: 24,
    padding: 16,
    gap: 10,
    ...Shadows.card,
  },
  tealHeading: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Palette.teal,
    textAlign: 'right',
  },
  mutedSub: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Palette.navyMuted50,
    textAlign: 'right',
  },
  betweenRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  grayPill: {
    backgroundColor: Palette.badgeGrayBg,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 17,
  },
  grayPillText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 11,
    color: Palette.badgeGrayText,
  },
  navySub: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Palette.navy,
  },
  navyTitle: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Palette.navy,
  },
  tableBox: {
    borderWidth: 1,
    borderColor: Palette.teal,
    borderRadius: 6,
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  tableDivider: {
    borderBottomWidth: 1,
    borderBottomColor: Palette.teal,
  },
  tableValueBadge: {
    flex: 1,
    backgroundColor: Palette.tealSoftBg,
    borderRadius: 4,
    paddingVertical: 6,
    alignItems: 'center',
  },
  tableValueText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 11,
    color: Palette.navy,
  },
  tableLabelCell: {
    flex: 1,
    alignItems: 'center',
  },
  tableLabelText: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Palette.navy,
  },
  bookHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  mintBookBox: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: Palette.tealSoftBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookIcon: {
    width: 38,
    height: 38,
  },
  percentHeading: {
    fontFamily: FontFamily.bold,
    fontSize: 13,
    color: Palette.navy,
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  donutWrap: {
    width: 80.5,
    height: 80.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  donutCenter: { position: 'absolute' },
  donutNum: {
    fontFamily: FontFamily.semiBold,
    fontSize: 15,
    color: Palette.darkText,
    textAlign: 'center',
  },
  legendCol: {
    gap: 6,
    alignItems: 'flex-end',
    flex: 1,
    paddingLeft: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendText: {
    fontFamily: FontFamily.regular,
    fontSize: 11,
    color: Palette.navyMuted60,
  },
  dot: {
    width: 11,
    height: 11,
    borderRadius: 6,
  },
  tapHint: {
    fontFamily: FontFamily.medium,
    fontSize: 11,
    color: Palette.teal,
    textAlign: 'left',
  },
  planRight: {
    alignItems: 'flex-end',
  },
  goldLbl: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.gold,
  },
  navyVal: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Palette.navy,
  },
});
