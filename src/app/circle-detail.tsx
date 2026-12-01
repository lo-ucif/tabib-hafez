import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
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
import { FigmaImages, FigmaSvg } from '@/components/FigmaIcons';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { CIRCLE_LEADERBOARD } from '@/data/mockData';

function Row({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.kvRow}>
      <Text style={styles.kvVal}>{value}</Text>
      <Text style={styles.kvLbl}>{label}</Text>
    </View>
  );
}

export default function CircleDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { circles, sessions, setSessionRsvp } = useApp();
  const [viewMode, setViewMode] = useState<'overview' | 'queue'>('overview');

  const circle = circles.find((c) => c.id === id) ?? circles[0];
  const nextSession = sessions[0];

  if (!circle) return null;

  return (
    <AppBackground>
      <AppHeader variant="section" title="معلومات الحلقة" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {/* Mode Switcher */}
        <View style={styles.modeRow}>
          <Pressable
            style={[styles.modePill, viewMode === 'queue' && styles.modePillActive]}
            onPress={() => setViewMode('queue')}>
            <Text
              style={[
                styles.modePillText,
                viewMode === 'queue' && styles.modePillTextActive,
              ]}>
              ترتيب التسميع والحضور
            </Text>
          </Pressable>
          <Pressable
            style={[
              styles.modePill,
              viewMode === 'overview' && styles.modePillActive,
            ]}
            onPress={() => setViewMode('overview')}>
            <Text
              style={[
                styles.modePillText,
                viewMode === 'overview' && styles.modePillTextActive,
              ]}>
              نظرة عامة
            </Text>
          </Pressable>
        </View>

        {viewMode === 'overview' ? (
          <>
            {/* Circle Info Hero Card */}
            <View style={styles.card}>
              <View style={styles.heroHeaderRow}>
                <View style={styles.goldIconBox}>
                  <Image
                    source={FigmaImages.quranBook}
                    style={styles.bookImg}
                    contentFit="contain"
                  />
                </View>

                <View style={styles.heroHeaderTitle}>
                  <Text style={styles.heroTitle}>{circle.title}</Text>
                  <Text style={styles.heroSubtitle}>حلقة نشطة</Text>
                </View>
              </View>

              <View style={styles.kvGroup}>
                <Row label="اسم المعلمة :" value={circle.teacher} />
                <Row label="الجدول:" value={circle.schedule} />
                <Row label="المكان :" value={circle.location} />
                <Row label="الجنس :" value={circle.gender} />
                <Row label="المسجلون :" value={circle.capacity} />
                <Row label="نوع الحلقة :" value={circle.type} />
              </View>

              <Pressable
                style={styles.callBtn}
                onPress={() =>
                  Alert.alert('الاتصال بالمعلم', `جاري التواصل مع ${circle.teacher}`)
                }>
                <FigmaSvg.IconCall width={16} height={16} />
                <Text style={styles.callBtnText}>الاتصال بالمعلم</Text>
              </Pressable>
            </View>

            {/* Next Session Card */}
            {nextSession && (
              <View style={styles.card}>
                <View style={styles.mintPill}>
                  <Text style={styles.mintPillText}>الحصة القادمة</Text>
                </View>
                <Row label="التاريخ :" value={nextSession.date} />
                <Row label="الوقت :" value={nextSession.time} />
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

            {/* Previous Session Card */}
            <View style={styles.card}>
              <View style={styles.mintPill}>
                <Text style={styles.mintPillText}>الحصة السابقة</Text>
              </View>
              <Row label="التاريخ :" value="2026-07-12" />
              <Row label="الوقت :" value="18:00" />
              <View style={styles.statusBox}>
                <Text style={styles.statusBoxValue}>مؤكد</Text>
                <Text style={styles.kvLbl}>الحالة :</Text>
              </View>
            </View>

            {/* Leaderboard Summary Card */}
            <View style={styles.card}>
              <View style={styles.mintPill}>
                <Text style={styles.mintPillText}>لوحة ترتيبي الحلقة</Text>
              </View>
              <Row label="الترتيب :" value="1" />
              <Row label="الدرجات :" value="30/100" />
              <Row label="الحضور :" value="70 %" />
            </View>

            {/* How Ranking Works */}
            <View style={styles.card}>
              <Text style={styles.howTitle}>كيف يحسب الترتيب؟</Text>
              <Text style={styles.howBody}>
                يعتمد الترتيب على مجموع النقاط التالية:{'\n'}
                آيات الحفظ المتقنة: كل آية متقنة = نقطة واحدة{'\n'}
                الحضور: كل حصة حضور = 10 نقاط{'\n'}
                معدل درجات التسميع: يضاف مباشرة للنقاط
              </Text>
            </View>
          </>
        ) : (
          <>
            {/* Live Queue Banner (740:4672) */}
            <View style={styles.card}>
              <View style={styles.mintPill}>
                <Text style={styles.mintPillText}>الحصة القادمة</Text>
              </View>
              <Row label="التاريخ :" value="2026-07-12" />
              <Row label="الوقت :" value="18:00" />
            </View>

            <View style={styles.card}>
              <View style={styles.queueTopRow}>
                <View style={styles.tealTag}>
                  <Text style={styles.tealTagText}>تسجيل دوري / مسجل</Text>
                </View>
                <Row label="عدد الطلاب :" value="20" />
              </View>
              <View style={styles.statusBox}>
                <Text style={styles.statusBoxValue}>
                  لم يسجل أي طالب دوره بعد / 15 مسجل
                </Text>
                <Text style={styles.kvLbl}>الحالة :</Text>
              </View>
            </View>

            {CIRCLE_LEADERBOARD.map((student) => (
              <View
                key={student.rank}
                style={[
                  styles.studentCard,
                  student.isCurrentUser && styles.studentCardHighlight,
                ]}>
                <View style={styles.studentAvatarWrap}>
                  <Image
                    source={FigmaImages.avatarDoctor}
                    style={styles.studentAvatar}
                    contentFit="cover"
                    contentPosition="top"
                  />
                </View>
                <View style={styles.studentInfo}>
                  <Text style={styles.studentRank}>الترتيب :{student.rank}</Text>
                  <Text style={styles.studentName}>{student.name}</Text>
                </View>
              </View>
            ))}
          </>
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
    gap: 12,
  },
  modeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  modePill: {
    flex: 1,
    backgroundColor: Palette.white,
    borderRadius: Radii.xl,
    paddingVertical: 10,
    alignItems: 'center',
  },
  modePillActive: {
    backgroundColor: Palette.teal,
  },
  modePillText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.navy,
  },
  modePillTextActive: {
    color: Palette.white,
  },
  card: {
    backgroundColor: Palette.white,
    borderRadius: 24,
    padding: 16,
    gap: 10,
    ...Shadows.card,
  },
  heroHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  goldIconBox: {
    width: 78,
    height: 78,
    borderRadius: 18,
    backgroundColor: '#E5BF69',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookImg: {
    width: 56,
    height: 56,
  },
  heroHeaderTitle: {
    alignItems: 'flex-end',
  },
  heroTitle: {
    fontFamily: FontFamily.bold,
    fontSize: 19,
    color: Palette.navy,
  },
  heroSubtitle: {
    fontFamily: FontFamily.medium,
    fontSize: 13,
    color: Palette.tealMuted,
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
  callBtn: {
    alignSelf: 'flex-start',
    backgroundColor: Palette.teal,
    borderRadius: Radii.xl,
    paddingHorizontal: 16,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  callBtnText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.white,
  },
  mintPill: {
    alignSelf: 'flex-end',
    backgroundColor: Palette.tealSoftBg,
    borderRadius: Radii.lg,
    paddingHorizontal: 18,
    paddingVertical: 7,
  },
  mintPillText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 15,
    color: Palette.teal,
  },
  rsvpRow: {
    flexDirection: 'row',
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
  selectedBorder: { borderWidth: 2 },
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
  statusBox: {
    borderWidth: 1,
    borderColor: Palette.teal,
    borderRadius: 12,
    backgroundColor: Palette.tealNoteBg,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusBoxValue: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Palette.mutedText,
  },
  howTitle: {
    fontFamily: FontFamily.bold,
    fontSize: 15,
    color: Palette.navy,
    textAlign: 'right',
  },
  howBody: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Palette.mutedText,
    textAlign: 'right',
    lineHeight: 22,
  },
  queueTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  tealTag: {
    backgroundColor: Palette.teal,
    borderRadius: Radii.lg,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  tealTagText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 11,
    color: Palette.white,
  },
  studentCard: {
    backgroundColor: Palette.white,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...Shadows.soft,
  },
  studentCardHighlight: {
    backgroundColor: Palette.tealLight,
  },
  studentAvatarWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: Palette.creamInput,
  },
  studentAvatar: {
    width: 48,
    height: 48,
  },
  studentInfo: {
    alignItems: 'flex-end',
  },
  studentRank: {
    fontFamily: FontFamily.regular,
    fontSize: 11,
    color: Palette.navyMuted75,
  },
  studentName: {
    fontFamily: FontFamily.bold,
    fontSize: 16,
    color: Palette.navy,
  },
});
