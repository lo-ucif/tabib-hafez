import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import { EpisodesIcon, FigmaSvg } from '@/components/FigmaIcons';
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
  const { circles, sessions, setSessionRsvp, stats, searchQuery } = useApp();
  const [activeSlide, setActiveSlide] = useState(0);

  const query = searchQuery.trim();
  const enrolledCircles = circles.filter(
    (c) =>
      c.status === 'enrolled' &&
      (!query || c.title.includes(query) || c.teacher.includes(query)),
  );
  const availableNowSessions = sessions.filter(
    (s) =>
      s.availableNow &&
      (!query || s.circleTitle.includes(query) || s.teacher.includes(query)),
  );
  const upcomingSessions = sessions.filter(
    (s) =>
      !s.availableNow &&
      (!query || s.circleTitle.includes(query) || s.teacher.includes(query)),
  );

  const openClassroom = (title: string) => {
    Alert.alert('غرفة الصف الافتراضية', `جاري فتح قاعة: ${title}`, [
      { text: 'حسناً', style: 'default' },
    ]);
  };

  return (
    <AppBackground>
      <AppHeader />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {/* Virtual Classrooms Card */}
        <View style={styles.card}>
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

        {/* Memorization Progress Card */}
        <View style={styles.elevatedCard}>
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
        </View>

        {/* Attendance Analytics Card */}
        <Pressable
          style={styles.analyticsCard}
          onPress={() => router.push('/statistics')}>
          <View style={styles.cardHeaderRight}>
            <Text style={styles.sectionTitle}>الحضور</Text>
            <Text style={styles.sectionSubtitle}>
              متابعة سجل حضورك وانضباطك في الحلقات
            </Text>
          </View>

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
                <Text style={styles.legendText}>الحضور</Text>
                <View style={[styles.legendDot, { backgroundColor: Palette.teal }]} />
              </View>
              <View style={styles.legendItem}>
                <Text style={styles.legendText}>غياب مبرر</Text>
                <View style={[styles.legendDot, { backgroundColor: Palette.coral }]} />
              </View>
              <View style={styles.legendItem}>
                <Text style={styles.legendText}>غياب غير مبرر</Text>
                <View style={[styles.legendDot, { backgroundColor: Palette.tealMuted }]} />
              </View>
            </View>

            <View style={styles.totalMetric}>
              <Text style={styles.totalLabel}>الإجمالي</Text>
              <Text style={styles.totalNumber}>{stats.attendanceTotal}</Text>
            </View>
          </View>
        </Pressable>

        {/* Registered Circles Carousel */}
        <View style={styles.carouselSection}>
          <Pressable onPress={() => router.push('/circles-list')}>
            <Text style={styles.carouselHeading}>حلقاتي المسجلة</Text>
          </Pressable>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.carouselList}
            onScroll={(e) => {
              const idx = Math.round(e.nativeEvent.contentOffset.x / 180);
              setActiveSlide(Math.max(0, Math.min(3, idx)));
            }}
            scrollEventThrottle={16}>
            {enrolledCircles.map((circle, idx) => (
              <Pressable
                key={circle.id}
                style={styles.scheduleCard}
                onPress={() => router.push('/circles-list')}>
                <View style={styles.scheduleBadge}>
                  {idx < 2 && <EpisodesIcon size={20} />}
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
                style={[
                  styles.dot,
                  dot === activeSlide && styles.dotActive,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Available Sessions Now */}
        <View style={styles.elevatedCard}>
          <View style={styles.cardHeaderRight}>
            <Text style={styles.sectionTitle}>الحصص المتاحة الآن</Text>
            <Text style={styles.sectionSubtitle}>
              ادخل قاعة أستاذك مباشرة — نفس الرابط في كل حصة
            </Text>
          </View>

          {availableNowSessions.map((session) => (
            <View key={session.id} style={styles.subSessionCard}>
              <Pressable
                style={styles.joinBtn}
                onPress={() => openClassroom(session.circleTitle)}>
                <Text style={styles.joinBtnText}>الدخول للحصة</Text>
              </Pressable>

              <View style={styles.subSessionInfo}>
                <KeyValueRow label="اسم الحلقة :" value={session.circleTitle} />
                <KeyValueRow label="التاريخ :" value={session.date} />
                <KeyValueRow label="الوقت :" value={session.time} />
              </View>
            </View>
          ))}
        </View>

        {/* Upcoming Sessions */}
        <View style={styles.elevatedCard}>
          <View style={styles.cardHeaderRight}>
            <Text style={styles.sectionTitle}>الحصص القادمة</Text>
            <Text style={styles.sectionSubtitle}>
              ادخل قاعة أستاذك مباشرة — نفس الرابط في كل حصة
            </Text>
          </View>

          {upcomingSessions.map((session) => (
            <View key={session.id} style={styles.upcomingCard}>
              <View style={styles.upcomingHeaderPill}>
                <Text style={styles.upcomingHeaderTitle}>
                  {session.circleTitle}
                </Text>
              </View>

              <View style={styles.kvGroup}>
                <KeyValueRow label="اسم المعلمة :" value={session.teacher} />
                <KeyValueRow label="التاريخ :" value={session.date} />
                <KeyValueRow label="الوقت :" value={session.time} />
                <KeyValueRow label="النوع :" value={session.mode} />
                <KeyValueRow
                  label="المكان / الرابط :"
                  value={session.locationLabel}
                />
              </View>

              <Pressable
                style={styles.classroomRow}
                onPress={() => openClassroom(session.circleTitle)}>
                <Text style={styles.classroomText}>غرفة الصف</Text>
                <FigmaSvg.IconVideoDark width={22} height={22} />
              </Pressable>

              <View style={styles.rsvpRow}>
                <Pressable
                  style={[
                    styles.attendBtn,
                    session.rsvp === 'attending' && styles.attendBtnSelected,
                  ]}
                  onPress={() => setSessionRsvp(session.id, 'attending')}>
                  <Text style={styles.attendBtnText}>
                    {session.rsvp === 'attending' ? '✓ سأحضر' : 'سأحضر'}
                  </Text>
                </Pressable>

                <Pressable
                  style={[
                    styles.absentBtn,
                    session.rsvp === 'absent' && styles.absentBtnSelected,
                  ]}
                  onPress={() => setSessionRsvp(session.id, 'absent')}>
                  <Text style={styles.absentBtnText}>
                    {session.rsvp === 'absent' ? '✓ سأغيب' : 'سأغيب'}
                  </Text>
                </Pressable>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: 10,
    paddingTop: 12,
    paddingBottom: 110,
    gap: 12,
  },
  card: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    paddingHorizontal: 14,
    paddingVertical: 15,
    gap: 16,
    ...Shadows.card,
  },
  elevatedCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    padding: 12,
    gap: 12,
    ...Shadows.elevatedCard,
  },
  analyticsCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Palette.borderLight,
    padding: 12,
    gap: 10,
    ...Shadows.soft,
  },
  cardHeaderRight: {
    alignItems: 'flex-end',
    gap: 4,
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
    height: 38,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 300,
  },
  tealActionText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.white,
  },
  cardCenterTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    color: Palette.navy,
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
    paddingVertical: 6,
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
    alignItems: 'center',
    justifyContent: 'center',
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
  carouselSection: {
    gap: 10,
    alignItems: 'center',
  },
  carouselHeading: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Palette.teal,
    paddingVertical: 4,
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
    gap: 10,
    ...Shadows.card,
  },
  scheduleBadge: {
    backgroundColor: Palette.tealSoftBg,
    borderRadius: Radii.lg,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  scheduleBadgeText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Palette.teal,
    flex: 1,
    textAlign: 'right',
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
  dotActive: {
    backgroundColor: Palette.teal,
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  subSessionCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    paddingHorizontal: 12,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 10,
    ...Shadows.card,
  },
  joinBtn: {
    backgroundColor: Palette.navy,
    borderRadius: Radii.sm,
    paddingHorizontal: 18,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  joinBtnText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 11,
    color: Palette.white,
  },
  subSessionInfo: {
    flex: 1,
    gap: 4,
  },
  upcomingCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    paddingHorizontal: 12,
    paddingVertical: 14,
    gap: 10,
    ...Shadows.card,
  },
  upcomingHeaderPill: {
    backgroundColor: Palette.tealSoftBg,
    borderRadius: Radii.lg,
    paddingVertical: 8,
    alignItems: 'center',
    width: '100%',
  },
  upcomingHeaderTitle: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    color: Palette.teal,
  },
  classroomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 12,
    paddingVertical: 4,
  },
  classroomText: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Palette.navy,
  },
  rsvpRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  attendBtn: {
    backgroundColor: Palette.successBg,
    borderWidth: 1,
    borderColor: Palette.success,
    borderRadius: Radii.lg,
    paddingHorizontal: 28,
    paddingVertical: 9,
  },
  attendBtnSelected: {
    borderWidth: 2,
  },
  attendBtnText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.success,
  },
  absentBtn: {
    backgroundColor: Palette.dangerBg,
    borderWidth: 1,
    borderColor: Palette.danger,
    borderRadius: Radii.lg,
    paddingHorizontal: 28,
    paddingVertical: 9,
  },
  absentBtnSelected: {
    borderWidth: 2,
  },
  absentBtnText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.danger,
  },
});
