import { useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import {
  AnimatedList,
  AnimatedPressable,
  FadeInView,
} from '@/components/animated';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';
import {
  HIFZ_RECORDS,
  REVIEW_RECORDS,
  type HifzRecordItem,
} from '@/data/mockData';

export default function RecordsScreen() {
  const { type } = useLocalSearchParams<{ type?: string }>();
  const [activeType, setActiveType] = useState<'hifz' | 'review'>(
    type === 'review' ? 'review' : 'hifz',
  );

  const items = activeType === 'hifz' ? HIFZ_RECORDS : REVIEW_RECORDS;
  const heading =
    activeType === 'hifz' ? 'سجلات الحفظ الجديد' : 'سجلات المراجعة';

  return (
    <AppBackground>
      <AppHeader variant="section" title="المتابعة" />
      <View style={styles.body}>
        <FadeInView index={0} style={styles.switchRow}>
          <AnimatedPressable
            style={[
              styles.switchPill,
              activeType === 'review' && styles.switchPillActive,
            ]}
            haptic="selection"
            onPress={() => setActiveType('review')}>
            <Text
              style={[
                styles.switchText,
                activeType === 'review' && styles.switchTextActive,
              ]}>
              سجلات المراجعة
            </Text>
          </AnimatedPressable>
          <AnimatedPressable
            style={[
              styles.switchPill,
              activeType === 'hifz' && styles.switchPillActive,
            ]}
            haptic="selection"
            onPress={() => setActiveType('hifz')}>
            <Text
              style={[
                styles.switchText,
                activeType === 'hifz' && styles.switchTextActive,
              ]}>
              سجلات الحفظ الجديد
            </Text>
          </AnimatedPressable>
        </FadeInView>

        <FadeInView index={1} style={styles.titlePill}>
          <Text style={styles.titlePillText}>{heading}</Text>
        </FadeInView>

        <View style={styles.card}>
          <View style={styles.tableHeader}>
            <Text style={styles.headerCell}>الصفة</Text>
            <Text style={styles.headerCell}>الموضع</Text>
          </View>

          <AnimatedList<HifzRecordItem>
            key={activeType}
            data={items}
            keyExtractor={(item) => item.id}
            style={styles.listBox}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => (
              <View
                style={[
                  styles.tableRow,
                  index < items.length - 1 && styles.tableDivider,
                ]}>
                <View style={styles.gradeCell}>
                  <View style={styles.gradePill}>
                    <Text style={styles.gradeText}>{item.grade}</Text>
                  </View>
                </View>
                <View style={styles.passageCell}>
                  <Text style={styles.passageText}>{item.passage}</Text>
                </View>
              </View>
            )}
          />
        </View>
      </View>
    </AppBackground>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 24,
    gap: 12,
  },
  switchRow: {
    flexDirection: 'row',
    gap: 8,
  },
  switchPill: {
    flex: 1,
    backgroundColor: Palette.white,
    borderRadius: Radii.xl,
    paddingVertical: 10,
    alignItems: 'center',
  },
  switchPillActive: {
    backgroundColor: Palette.teal,
  },
  switchText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.navy,
  },
  switchTextActive: {
    color: Palette.white,
  },
  titlePill: {
    backgroundColor: Palette.white,
    borderRadius: Radii.xl,
    paddingVertical: 12,
    alignItems: 'center',
    ...Shadows.soft,
  },
  titlePillText: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: Palette.mutedText,
  },
  card: {
    backgroundColor: Palette.white,
    borderRadius: 24,
    padding: 14,
    gap: 10,
    ...Shadows.card,
  },
  tableHeader: {
    backgroundColor: Palette.tealSoftBg,
    borderRadius: 6,
    flexDirection: 'row',
    paddingVertical: 10,
  },
  headerCell: {
    flex: 1,
    fontFamily: FontFamily.bold,
    fontSize: 13,
    color: Palette.navy,
    textAlign: 'center',
  },
  listBox: {
    borderWidth: 1,
    borderColor: Palette.teal,
    borderRadius: 6,
    overflow: 'hidden',
  },
  tableRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tableDivider: {
    borderBottomWidth: 1,
    borderBottomColor: Palette.teal,
  },
  gradeCell: {
    flex: 1,
    padding: 8,
    borderRightWidth: 1,
    borderRightColor: Palette.teal,
  },
  gradePill: {
    backgroundColor: Palette.tealSoftBg,
    borderRadius: 4,
    paddingVertical: 6,
    alignItems: 'center',
  },
  gradeText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.navy,
  },
  passageCell: {
    flex: 1,
    padding: 8,
    alignItems: 'center',
  },
  passageText: {
    fontFamily: FontFamily.medium,
    fontSize: 12,
    color: Palette.mutedText,
  },
});
