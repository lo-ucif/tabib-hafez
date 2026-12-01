import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import { FigmaImages, FigmaSvg } from '@/components/FigmaIcons';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

function KeyValueRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.kvRow}>
      <Text style={styles.kvValue}>{value}</Text>
      <Text style={styles.kvLabel}>{label}</Text>
    </View>
  );
}

export default function HomeScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { circles, sessions, setSessionRsvp, stats } = useApp();
  const [heroSlide, setHeroSlide] = useState(0);
  const [circleSlide, setCircleSlide] = useState(0);

  const slideWidth = Math.max(width - 20, 300);
  const enrolledCircles = circles.filter((c) => c.status === 'enrolled');
  const nextSession = sessions[0];

  const openClassroom = (title: string) => {
    Alert.alert('غرفة الصف الافتراضية', `جاري فتح قاعة: ${title}`, [
      { text: 'حسناً', style: 'default' },
    ]);
  };

  return (
    <AppBackground>
      <AppHeader variant="home" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {/* Top 5-Slide Interactive Carousel */}
        <View style={styles.carouselBlock}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const idx = Math.round(e.nativeEvent.contentOffset.x / slideWidth);
              setHeroSlide(Math.max(0, Math.min(4, idx)));
            }}>
            {/* Slide 1: Virtual Classrooms */}
            <View style={[styles.heroCard, { width: slideWidth }]}>
              <View style={styles.cardHeaderRight}>
                <Text style={styles.sectionTitle}>القاعات الافتراضية</Text>
                <Text style={styles.sectionSubtitle}>
                  ادخل قاعة أستاذك مباشرة — نفس الرابط في كل حصة
                </Text>
              </View>
              <Pressable
                style={styles.tealActionBtn}
                onPress={() => openClassroom('الأستاذ سعيد المعلم')}>
                <Text style={styles.tealActionText}>دخول قاعة الأستاذ سعيد المعلم</Text>
                <FigmaSvg.IconVideoWhite width={22} height={22} />
              </Pressable>
            </View>

            {/* Slide 2: Hadith */}
            <View style={[styles.heroCardCentered, { width: slideWidth }]}>
              <Text style={styles.sectionTitle}>قال رسول الله ﷺ</Text>
              <Text style={styles.heroCenterBody}>
                ( الماهر بالقرآن مع السفرة الكرام البررة، والذي يقرأ القرآن ويتعتع فيه وهو عليه شاق له أجران )
              </Text>
              <Text style={styles.heroTealFooter}>متفق عليه</Text>
            </View>

            {/* Slide 3: Tabib Al-Hafez Mission */}
            <View style={[styles.heroCardCentered, { width: slideWidth }]}>
              <Text style={styles.sectionTitle}>الطبيب الحافظ</Text>
              <Text style={styles.heroCenterBody}>
                نحن أكثر من مجرد منصة، نحن رحلة يقودها الإيمان والعلم، نصنع من طلاب الطب أطباء يحملون بين أيديهم المعرفة وفي قلوبهم القرآن.
              </Text>
              <Text style={styles.heroTealFooter}>“ سماعة في العنق قران في القلب “</Text>
            </View>

            {/* Slide 4: Shifaa Club */}
            <View style={[styles.heroCardRow, { width: slideWidth }]}>
              <View style={styles.shifaaLogoBox}>
                <Image
                  source={FigmaImages.shifaaTop}
                  style={styles.shifaaTop}
                  contentFit="contain"
                />
                <Image
                  source={FigmaImages.shifaaHand}
                  style={styles.shifaaHand}
                  contentFit="contain"
                />
                <Text style={styles.shifaaText}>نادي شفاء</Text>
              </View>
              <View style={styles.heroSideText}>
                <Text style={styles.sectionTitle}>نادي الشفاء</Text>
                <Text style={styles.heroSideBody}>
                  مشروع الطبيب الحافظ{'\n'}تابع لمديرية الانشطة الثقافية والعلمية والرياضية جامعة قسنطينة 3
                </Text>
              </View>
            </View>

            {/* Slide 5: Hafez Platform */}
            <View style={[styles.heroCardRow, { width: slideWidth }]}>
              <FigmaSvg.HafezPlatformLogo width={88} height={74} />
              <View style={styles.heroSideText}>
                <Text style={styles.navyTitle}>من إنجاز منصة حافظ</Text>
                <Text style={styles.heroSideBody}>
                  حافظ، منصة رقمية لتنظيم حفظ القرآن الكريم ومراجعته، ومتابعة التقدم وفق منهجية فعّالة ومستدامة.
                </Text>
              </View>
            </View>
          </ScrollView>

          <View style={styles.dotsRow}>
            {[0, 1, 2, 3, 4].map((dot) => (
              <View
                key={dot}
                style={[styles.dot, dot === heroSlide && styles.dotPillActive]}
              />
            ))}
          </View>
        </View>

        {/* Memorization Progress Card */}
        <Pressable
          style={styles.elevatedCard}
          onPress={() => router.push('/(tabs)/followup')}>
          <Text style={styles.cardCenterTitle}>شريط تقدّم الحفظ</Text>

          <View style={styles.kvGroup}>
            <KeyValueRow
              label="الحفظ (حزب/ثمن)  :"
              value={stats.memorizedLabel}
            />
            <KeyValueRow
              label="المراجعة (حزب/ثمن)  :"
              value={stats.reviewLabel}
            />
            <KeyValueRow label="معدل التقييم  :" value={stats.evaluationAvg} />
          </View>

          <View style={styles.progressSection}>
            <View style={styles.tooltipWrap}>
              <View style={styles.tooltipBox}>
                <Text style={styles.tooltipText}>30 حزب</Text>
              </View>
              <View style={styles.tooltipArrowWrap}>
                <FigmaSvg.TooltipArrow width={16} height={11} />
              </View>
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
        </Pressable>

        {/* Attendance & Absence Card */}
        <Pressable
          style={styles.analyticsCard}
          onPress={() => router.push('/(tabs)/attendance')}>
          <Text style={styles.cardCenterTitle}>الحضور و الغياب</Text>
          <Text style={styles.centerMutedSubtitle}>
            متابعة سجل حضورك وانضباطك في الحلقات
          </Text>

          <View style={styles.attendancePercentRow}>
            <View style={styles.percentPill}>
              <Text style={styles.percentPillText}>{stats.attendancePercent}</Text>
            </View>
            <Text style={styles.navySubHeading}>نسبة الحضور</Text>
          </View>

          <View style={styles.chartRow}>
            <View style={styles.donutWrap}>
              <FigmaSvg.ChartAttendanceDonut width={80.5} height={80.5} />
              <View style={styles.donutCenter}>
                <Text style={styles.donutCenterNum}>{stats.attendanceTotal}</Text>
              </View>
            </View>

            <View style={styles.legendCol}>
              <View style={styles.legendItem}>
                <Text style={styles.legendText}>. الحضور</Text>
                <View style={[styles.legendDot, { backgroundColor: Palette.teal }]} />
              </View>
              <View style={styles.legendItem}>
                <Text style={styles.legendText}>. غياب مبرر</Text>
                <View style={[styles.legendDot, { backgroundColor: Palette.coral }]} />
              </View>
              <View style={styles.legendItem}>
                <Text style={styles.legendText}>. غياب غير مبرر</Text>
                <View
                  style={[styles.legendDot, { backgroundColor: Palette.tealMuted }]}
                />
              </View>
            </View>

            <View style={styles.totalMetric}>
              <Text style={styles.totalLabel}>الإجمالي</Text>
              <Text style={styles.totalNumber}>{stats.attendanceTotal}</Text>
            </View>
          </View>
        </Pressable>

        {/* Registered Circles Section Header Pill */}
        <Pressable
          style={styles.sectionHeaderPill}
          onPress={() => router.push('/(tabs)/circles')}>
          <Text style={styles.sectionHeaderPillText}>حلقاتي المسجلة</Text>
        </Pressable>

        {/* Registered Circles Horizontal Carousel */}
        <View style={styles.carouselBlock}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carouselList}
            onScroll={(e) => {
              const idx = Math.round(e.nativeEvent.contentOffset.x / 180);
              setCircleSlide(Math.max(0, Math.min(3, idx)));
            }}
            scrollEventThrottle={16}>
            {enrolledCircles.map((circle) => (
              <Pressable
                key={circle.id}
                style={styles.scheduleCard}
                onPress={() =>
                  router.push({
                    pathname: '/circle-detail',
                    params: { id: circle.id },
                  })
                }>
                <View style={styles.scheduleBadge}>
                  <Text style={styles.scheduleBadgeText}>{circle.title}</Text>
                </View>

                <View style={styles.kvGroupTight}>
                  <KeyValueRow label="اسم المعلمة :" value={circle.teacher} />
                  <KeyValueRow label="التاريخ :" value={circle.date} />
                  <KeyValueRow label="الوقت :" value={circle.time} />
                  <KeyValueRow label="السورة الحالية :" value={circle.currentSurah} />
                </View>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.dotsRow}>
            {[0, 1, 2, 3].map((dot) => (
              <View
                key={dot}
                style={[styles.dot, dot === circleSlide && styles.dotPillActive]}
              />
            ))}
          </View>
        </View>

        {/* Next Session Card */}
        {nextSession && (
          <View style={styles.nextSessionCard}>
            <View style={styles.nextSessionPill}>
              <Text style={styles.nextSessionPillText}>الحصة القادمة</Text>
            </View>

            <View style={styles.kvGroup}>
              <KeyValueRow label="التاريخ :" value={nextSession.date} />
              <KeyValueRow label="الوقت :" value={nextSession.time} />
              <KeyValueRow
                label="اسم الحلقة :"
                value={nextSession.circleTitle}
              />
            </View>

            <View style={styles.rsvpRow}>
              <Pressable
                style={[
                  styles.attendBtn,
                  nextSession.rsvp === 'attending' && styles.selectedBorder,
                ]}
                onPress={() => setSessionRsvp(nextSession.id, 'attending')}>
                <Text style={styles.attendBtnText}>
                  {nextSession.rsvp === 'attending' ? '✓ سأحضر' : 'سأحضر'}
                </Text>
              </Pressable>

              <Pressable
                style={[
                  styles.absentBtn,
                  nextSession.rsvp === 'absent' && styles.selectedBorder,
                ]}
                onPress={() => setSessionRsvp(nextSession.id, 'absent')}>
                <Text style={styles.absentBtnText}>
                  {nextSession.rsvp === 'absent' ? '✓ سأغيب' : 'سأغيب'}
                </Text>
              </Pressable>
            </View>
          </View>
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
    gap: 12,
  },
  carouselBlock: {
    gap: 10,
    alignItems: 'center',
  },
  heroCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    paddingHorizontal: 14,
    paddingVertical: 15,
    gap: 14,
    justifyContent: 'center',
    ...Shadows.card,
  },
  heroCardCentered: {
    backgroundColor: Palette.white,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 15,
    gap: 6,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.card,
  },
  heroCardRow: {
    backgroundColor: Palette.white,
    borderRadius: 24,
    paddingHorizontal: 14,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    ...Shadows.card,
  },
  heroCenterBody: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Palette.navyMuted50,
    textAlign: 'center',
    lineHeight: 20,
  },
  heroTealFooter: {
    fontFamily: FontFamily.bold,
    fontSize: 12,
    color: Palette.teal,
    textAlign: 'center',
  },
  shifaaLogoBox: {
    width: 96,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  shifaaTop: {
    width: 34,
    height: 30,
  },
  shifaaHand: {
    width: 58,
    height: 26,
  },
  shifaaText: {
    fontFamily: FontFamily.bold,
    fontSize: 11,
    color: '#2E6876',
  },
  heroSideText: {
    flex: 1,
    alignItems: 'flex-end',
    gap: 6,
  },
  navyTitle: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Palette.navy,
    textAlign: 'right',
  },
  heroSideBody: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Palette.navyMuted75,
    textAlign: 'right',
    lineHeight: 19,
  },
  cardHeaderRight: {
    alignItems: 'flex-end',
    gap: 4,
    width: '100%',
  },
  sectionTitle: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Palette.teal,
    textAlign: 'right',
  },
  sectionSubtitle: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Palette.navyMuted50,
    textAlign: 'right',
  },
  tealActionBtn: {
    backgroundColor: Palette.teal,
    borderRadius: Radii.sm,
    height: 36,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 290,
  },
  tealActionText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.white,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: Palette.tealLight,
  },
  dotPillActive: {
    width: 16,
    height: 5,
    borderRadius: 3,
    backgroundColor: Palette.teal,
  },
  elevatedCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: 12,
    gap: 10,
    ...Shadows.elevatedCard,
  },
  analyticsCard: {
    backgroundColor: Palette.white,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: Palette.borderLight,
    padding: 14,
    gap: 8,
    ...Shadows.soft,
  },
  cardCenterTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    color: Palette.navy,
    textAlign: 'center',
  },
  centerMutedSubtitle: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Palette.navyMuted50,
    textAlign: 'center',
  },
  kvGroup: {
    gap: 4,
    width: '100%',
  },
  kvGroupTight: {
    gap: 2,
    width: '100%',
  },
  kvRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 8,
    width: '100%',
  },
  kvLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.gold,
    lineHeight: 22,
  },
  kvValue: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Palette.navy,
    lineHeight: 22,
  },
  progressSection: {
    width: '100%',
    alignItems: 'center',
    gap: 4,
  },
  tooltipWrap: {
    alignItems: 'center',
  },
  tooltipBox: {
    backgroundColor: Palette.white,
    borderWidth: 0.75,
    borderColor: Palette.borderChip,
    borderRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 2,
    ...Shadows.soft,
  },
  tooltipText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 10.5,
    color: Palette.teal,
  },
  tooltipArrowWrap: {
    transform: [{ rotate: '180deg' }],
    marginTop: -2,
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
    borderRadius: 4,
  },
  attendancePercentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  percentPill: {
    backgroundColor: Palette.badgeGrayBg,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 17,
  },
  percentPillText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.badgeGrayText,
  },
  navySubHeading: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Palette.navy,
  },
  chartRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  donutWrap: {
    width: 80.5,
    height: 80.5,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  donutCenter: {
    position: 'absolute',
  },
  donutCenterNum: {
    fontFamily: FontFamily.semiBold,
    fontSize: 15,
    color: Palette.darkText,
  },
  legendCol: {
    gap: 6,
    alignItems: 'flex-end',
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
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  totalMetric: {
    alignItems: 'center',
  },
  totalLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 15,
    color: Palette.navy,
  },
  totalNumber: {
    fontFamily: FontFamily.semiBold,
    fontSize: 34,
    color: Palette.teal,
    lineHeight: 40,
  },
  sectionHeaderPill: {
    backgroundColor: Palette.white,
    borderRadius: 18,
    paddingVertical: 10,
    alignItems: 'center',
    ...Shadows.soft,
  },
  sectionHeaderPillText: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Palette.navy,
  },
  carouselList: {
    gap: 10,
    paddingHorizontal: 2,
  },
  scheduleCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: 10,
    width: 175,
    gap: 8,
    ...Shadows.card,
  },
  scheduleBadge: {
    backgroundColor: Palette.tealSoftBg,
    borderRadius: Radii.lg,
    padding: 9,
    alignItems: 'center',
  },
  scheduleBadgeText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Palette.teal,
  },
  nextSessionCard: {
    backgroundColor: Palette.white,
    borderRadius: 24,
    padding: 14,
    gap: 10,
    ...Shadows.card,
  },
  nextSessionPill: {
    alignSelf: 'flex-end',
    backgroundColor: Palette.tealSoftBg,
    borderRadius: Radii.lg,
    paddingHorizontal: 18,
    paddingVertical: 7,
  },
  nextSessionPillText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 15,
    color: Palette.teal,
  },
  rsvpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginTop: 4,
  },
  attendBtn: {
    backgroundColor: Palette.successBg,
    borderWidth: 1,
    borderColor: Palette.success,
    borderRadius: Radii.lg,
    paddingHorizontal: 30,
    paddingVertical: 9,
  },
  absentBtn: {
    backgroundColor: Palette.dangerBg,
    borderWidth: 1,
    borderColor: Palette.danger,
    borderRadius: Radii.lg,
    paddingHorizontal: 30,
    paddingVertical: 9,
  },
  selectedBorder: {
    borderWidth: 2,
  },
  attendBtnText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.success,
  },
  absentBtnText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.danger,
  },
});
