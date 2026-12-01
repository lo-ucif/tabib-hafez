import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';
import { ATTENDANCE_LOGS } from '@/data/mockData';

export default function AttendanceLogsScreen() {
  return (
    <AppBackground>
      <AppHeader variant="section" title="اخر السجلات" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        {ATTENDANCE_LOGS.map((log) => (
          <View key={log.id} style={styles.card}>
            <View style={styles.circlePill}>
              <Text style={styles.circlePillText}>{log.circle}</Text>
            </View>

            <View style={styles.statusRow}>
              <View style={styles.statusBadge}>
                <Text style={styles.statusBadgeText}>{log.status}</Text>
                <View
                  style={[
                    styles.statusDot,
                    log.status === 'غائب' && { backgroundColor: Palette.coral },
                    log.status === 'مغيب' && {
                      backgroundColor: Palette.tealMuted,
                    },
                  ]}
                />
              </View>
              <Text style={styles.boldLabel}>الحالة :</Text>
            </View>

            <View style={styles.excuseRow}>
              <Text style={styles.excuseVal}>{log.excuse}</Text>
              <Text style={styles.excuseLbl}>التبرير :</Text>
            </View>

            <View style={styles.timeRow}>
              <Text style={styles.timeVal}>{log.timestamp}</Text>
              <Text style={styles.timeLbl}>التاريخ :</Text>
            </View>
          </View>
        ))}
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
  card: {
    backgroundColor: Palette.white,
    borderRadius: 24,
    padding: 16,
    gap: 8,
    ...Shadows.card,
  },
  circlePill: {
    alignSelf: 'center',
    backgroundColor: Palette.tealSoftBg,
    borderRadius: Radii.xl,
    paddingHorizontal: 20,
    paddingVertical: 6,
  },
  circlePillText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 13,
    color: Palette.navy,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Palette.badgeGrayBg,
    borderRadius: Radii.xl,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  statusBadgeText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 11,
    color: Palette.mutedText,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Palette.teal,
  },
  boldLabel: {
    fontFamily: FontFamily.bold,
    fontSize: 13,
    color: Palette.darkText,
  },
  excuseRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  excuseLbl: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Palette.mutedText,
  },
  excuseVal: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Palette.mutedText,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timeVal: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.teal,
  },
  timeLbl: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.teal,
  },
});
