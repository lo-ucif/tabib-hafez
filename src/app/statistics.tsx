import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import { FigmaImages, FigmaSvg } from '@/components/FigmaIcons';
import { PageBanner } from '@/components/PageBanner';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export default function StatisticsScreen() {
  const router = useRouter();
  const { stats } = useApp();

  const summaryRows = [
    { label: 'المتقن', value: '5 أحزاب' },
    { label: 'قيد الحفظ', value: '2 حزب' },
    { label: 'حفظ جديد', value: stats.memorizedLabel },
    { label: 'مراجعة', value: stats.reviewLabel },
  ];

  return (
    <AppBackground>
      <AppHeader />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <PageBanner
          title="الاحصائيات"
          breadcrumbParent="المتابعة"
          icon={<FigmaSvg.TabFollowupActive width={22} height={22} />}
          onPressBreadcrumb={() => router.back()}
        />

        {/* Progress Overview Card */}
        <View style={styles.card}>
          <View style={styles.progressTopRow}>
            <View style={styles.attendanceSide}>
              <Text style={styles.mutedSmall}>نسبة الحضور</Text>
              <Text style={styles.tealMetric}>{stats.attendancePercent}</Text>
            </View>
            <Text style={styles.navyHeading}>شريط تقدّم الحفظ</Text>
          </View>

          <View style={styles.kvGroup}>
            <View style={styles.kvRow}>
              <Text style={styles.kvVal}>{stats.memorizedLabel}</Text>
              <Text style={styles.kvLbl}>الحفظ (حزب/ثمن) :</Text>
            </View>
            <View style={styles.kvRow}>
              <Text style={styles.kvVal}>{stats.reviewLabel}</Text>
              <Text style={styles.kvLbl}>المراجعة (حزب/ثمن) :</Text>
            </View>
            <View style={styles.kvRow}>
              <Text style={styles.kvVal}>{stats.evaluationAvg}</Text>
              <Text style={styles.kvLbl}>معدل التقييم :</Text>
            </View>
          </View>

          <View style={styles.tooltipPill}>
            <Text style={styles.tooltipText}>{stats.memorizedLabel}</Text>
          </View>
          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${Math.round(stats.memorizedProgressRatio * 100)}%` },
              ]}
            />
          </View>
        </View>

        {/* Attendance Card */}
        <View style={styles.card}>
          <Text style={styles.tealTitle}>الحضور</Text>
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
                <Text style={styles.donutNum}>{stats.attendanceTotal}</Text>
              </View>
            </View>

            <View style={styles.legendCol}>
              <View style={styles.legendItem}>
                <Text style={styles.legendText}>الحضور</Text>
                <View style={[styles.dot, { backgroundColor: Palette.teal }]} />
              </View>
              <View style={styles.legendItem}>
                <Text style={styles.legendText}>غياب مبرر</Text>
                <View style={[styles.dot, { backgroundColor: Palette.coral }]} />
              </View>
              <View style={styles.legendItem}>
                <Text style={styles.legendText}>غياب غير مبرر</Text>
                <View style={[styles.dot, { backgroundColor: Palette.tealMuted }]} />
              </View>
            </View>

            <View style={styles.totalMetric}>
              <Text style={styles.navySub}>الإجمالي</Text>
              <Text style={styles.bigTeal}>{stats.attendanceTotal}</Text>
            </View>
          </View>
        </View>

        {/* Hifz & Review Table Card */}
        <View style={styles.card}>
          <Text style={styles.tealTitle}>الحفظ والمراجعة</Text>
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
        </View>

        {/* New Hifz Card */}
        <View style={styles.card}>
          <View style={styles.betweenRow}>
            <View style={styles.bookHeaderRight}>
              <Text style={styles.navyHeading}>الحفظ الجديد</Text>
              <Image
                source={FigmaImages.quranBook}
                style={styles.bookIcon}
                contentFit="contain"
              />
            </View>
            <Text style={styles.percentHeading}>{stats.newHifzPercent}</Text>
          </View>

          <View style={styles.chartRow}>
            <View style={styles.donutWrap}>
              <FigmaSvg.ChartHifzDonut width={80.5} height={80.5} />
              <View style={styles.donutCenter}>
                <Text style={styles.donutNum}>{stats.attendanceTotal}</Text>
              </View>
            </View>

            <View style={styles.legendCol}>
              <View style={styles.legendItem}>
                <Text style={styles.legendText}>الإجمالي: {stats.newHifzTotal}</Text>
                <View style={[styles.dot, { backgroundColor: Palette.teal }]} />
              </View>
              <View style={styles.legendItem}>
                <Text style={styles.legendText}>المتقن : {stats.newHifzMastered}</Text>
                <View style={[styles.dot, { backgroundColor: Palette.coral }]} />
              </View>
            </View>
          </View>
        </View>

        {/* Review Card */}
        <View style={styles.card}>
          <View style={styles.betweenRow}>
            <View style={styles.bookHeaderRight}>
              <Text style={styles.navyHeading}>المراجعة</Text>
              <Image
                source={FigmaImages.quranBook}
                style={styles.bookIcon}
                contentFit="contain"
              />
            </View>
            <Text style={styles.percentHeading}>{stats.reviewPercent}</Text>
          </View>

          <View style={styles.chartRow}>
            <View style={styles.donutWrap}>
              <FigmaSvg.ChartHifzDonut width={80.5} height={80.5} />
              <View style={styles.donutCenter}>
                <Text style={styles.donutNum}>{stats.attendanceTotal}</Text>
              </View>
            </View>

            <View style={styles.legendCol}>
              <View style={styles.legendItem}>
                <Text style={styles.legendText}>الإجمالي: {stats.reviewTotal}</Text>
                <View style={[styles.dot, { backgroundColor: Palette.teal }]} />
              </View>
              <View style={styles.legendItem}>
                <Text style={styles.legendText}>المتقن : {stats.reviewMastered}</Text>
                <View style={[styles.dot, { backgroundColor: Palette.coral }]} />
              </View>
            </View>
          </View>
        </View>

        {/* Detailed Completion Plan Card */}
        <View style={styles.card}>
          <Text style={styles.tealTitle}>خطة الحفظ التفصيلية</Text>
          <View style={styles.betweenRow}>
            <View style={styles.grayPill}>
              <Text style={styles.grayPillText}>{stats.expectedDuration}</Text>
            </View>
            <View style={styles.planRight}>
              <Text style={styles.kvLbl}>التاريخ المتوقع للختمة :</Text>
              <Text style={styles.kvVal}>{stats.expectedCompletionDate}</Text>
            </View>
          </View>
        </View>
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
  card: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: 14,
    gap: 10,
    ...Shadows.card,
  },
  progressTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  attendanceSide: {
    alignItems: 'center',
  },
  mutedSmall: {
    fontFamily: FontFamily.regular,
    fontSize: 10,
    color: Palette.mutedText,
  },
  tealMetric: {
    fontFamily: FontFamily.bold,
    fontSize: 13,
    color: Palette.teal,
  },
  navyHeading: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    color: Palette.navy,
  },
  tealTitle: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Palette.teal,
    textAlign: 'right',
  },
  kvGroup: { gap: 4 },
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
  tooltipPill: {
    alignSelf: 'center',
    backgroundColor: Palette.white,
    borderWidth: 1,
    borderColor: Palette.borderChip,
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  tooltipText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 10,
    color: Palette.teal,
  },
  progressTrack: {
    width: '100%',
    height: 12,
    borderRadius: 4,
    backgroundColor: Palette.tealTrackBg,
    borderWidth: 1,
    borderColor: 'rgba(72, 166, 167, 0.42)',
    overflow: 'hidden',
    alignItems: 'flex-end',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Palette.teal,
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
  donutCenter: {
    position: 'absolute',
  },
  donutNum: {
    fontFamily: FontFamily.semiBold,
    fontSize: 15,
    color: Palette.darkText,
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
    fontSize: 11,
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
  bookIcon: {
    width: 44,
    height: 44,
  },
  percentHeading: {
    fontFamily: FontFamily.bold,
    fontSize: 13,
    color: Palette.navy,
  },
  planRight: {
    alignItems: 'flex-end',
  },
});
