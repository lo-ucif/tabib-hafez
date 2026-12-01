import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import { FigmaSvg } from '@/components/FigmaIcons';
import {
  AnimatedCounter,
  AnimatedPressable,
  FadeInView,
} from '@/components/animated';
import { FontFamily, Palette, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function AttendanceScreen() {
  const router = useRouter();
  const { stats } = useApp();

  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollY.value = e.contentOffset.y;
    },
  });

  const summaryRows = [
    { label: 'إجمالي الحصص', value: stats.totalSessionsCount },
    { label: 'حاضر', value: stats.presentCount },
    { label: 'غائب', value: stats.absentCount },
    { label: 'معذور', value: stats.excusedCount },
  ];

  return (
    <AppBackground>
      <AppHeader variant="section" title="الحضور و الغياب" scrollY={scrollY} />
      <Animated.ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}>
        {/* Attendance Donut Card */}
        <FadeInView index={0} style={styles.card}>
          <Text style={styles.tealHeading}>الحضور</Text>
          <Text style={styles.mutedSub}>متابعة سجل حضورك وانضباطك</Text>

          <View style={styles.betweenRow}>
            <View style={styles.grayPill}>
              <Text style={styles.grayPillText}>{stats.attendancePercent}</Text>
            </View>
            <Text style={styles.navySub}>نسبة الحضور</Text>
          </View>

          <View style={styles.chartRow}>
            <View style={styles.donutWrap}>
              <FigmaSvg.ChartAttendanceDonut width={80.5} height={80.5} />
              <View style={styles.donutCenter}>
                <AnimatedCounter
                  value={stats.attendanceTotal}
                  style={styles.donutNum}
                />
              </View>
            </View>

            <View style={styles.legendCol}>
              <View style={styles.legendItem}>
                <Text style={styles.legendText}>. الحضور</Text>
                <View style={[styles.dot, { backgroundColor: Palette.teal }]} />
              </View>
              <View style={styles.legendItem}>
                <Text style={styles.legendText}>. غياب مبرر</Text>
                <View style={[styles.dot, { backgroundColor: Palette.coral }]} />
              </View>
              <View style={styles.legendItem}>
                <Text style={styles.legendText}>. غياب غير مبرر</Text>
                <View style={[styles.dot, { backgroundColor: Palette.tealMuted }]} />
              </View>
            </View>

            <View style={styles.totalMetric}>
              <Text style={styles.navySub}>الإجمالي</Text>
              <AnimatedCounter
                value={stats.attendanceTotal}
                style={styles.bigTeal}
              />
            </View>
          </View>
        </FadeInView>

        {/* Attendance Summary Table */}
        <FadeInView index={1} style={styles.card}>
          <Text style={styles.centerNavyHeading}>ملخص الحضور</Text>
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

        {/* Logs Link Card */}
        <FadeInView index={2}>
          <AnimatedPressable
            style={styles.logsCard}
            scaleDown={0.97}
            onPress={() => router.push('/attendance-logs')}>
            <FigmaSvg.IconAttendance width={34} height={34} />
            <Text style={styles.logsTitle}>الحضور</Text>
            <Text style={styles.logsSub}>تابع اخر سجلات الحضور والغياب</Text>
          </AnimatedPressable>
        </FadeInView>

        {/* Colors Legend Card */}
        <FadeInView index={3} style={styles.card}>
          <Text style={styles.centerNavyHeading}>الألوان !</Text>
          <View style={styles.colorsList}>
            <View style={styles.legendItem}>
              <Text style={styles.legendText}>. الحضور</Text>
              <View style={[styles.dot, { backgroundColor: Palette.teal }]} />
            </View>
            <View style={styles.legendItem}>
              <Text style={styles.legendText}>. الغياب بدون مبرر</Text>
              <View style={[styles.dot, { backgroundColor: Palette.coral }]} />
            </View>
            <View style={styles.legendItem}>
              <Text style={styles.legendText}>. غياب مع مبرر</Text>
              <View style={[styles.dot, { backgroundColor: Palette.tealMuted }]} />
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
  centerNavyHeading: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Palette.navy,
    textAlign: 'center',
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
    paddingHorizontal: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  legendText: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Palette.navyMuted60,
  },
  dot: {
    width: 11,
    height: 11,
    borderRadius: 6,
  },
  totalMetric: {
    alignItems: 'center',
  },
  bigTeal: {
    fontFamily: FontFamily.semiBold,
    fontSize: 32,
    color: Palette.teal,
    lineHeight: 38,
    textAlign: 'center',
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
  logsCard: {
    backgroundColor: Palette.white,
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    gap: 4,
    ...Shadows.card,
  },
  logsTitle: {
    fontFamily: FontFamily.bold,
    fontSize: 14,
    color: Palette.navy,
    marginTop: 4,
  },
  logsSub: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Palette.navyMuted60,
  },
  colorsList: {
    alignItems: 'flex-end',
    gap: 8,
    paddingHorizontal: 6,
  },
});
