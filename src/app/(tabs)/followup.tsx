import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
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
import { PageBanner } from '@/components/PageBanner';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';

export default function FollowUpHubScreen() {
  const router = useRouter();

  const cards = [
    {
      id: 'tasks',
      title: 'المهام',
      subtitle: 'المهام والواجبات',
      icon: <FigmaSvg.IconTasks width={32} height={32} />,
      onPress: () =>
        Alert.alert('المهام والواجبات', 'جميع مهامك الأسبوعية مكتملة بنسبة 100%.'),
    },
    {
      id: 'stats',
      title: 'الاحصائيات',
      subtitle: 'عرض تحليلات أدائك',
      icon: <FigmaSvg.IconStats width={32} height={32} />,
      onPress: () => router.push('/statistics'),
    },
    {
      id: 'attendance',
      title: 'الحضور',
      subtitle: 'سجل حضورك للحصص',
      icon: <FigmaSvg.IconAttendance width={32} height={32} />,
      onPress: () => router.push('/statistics'),
    },
    {
      id: 'excuses',
      title: 'تبريرات الغياب',
      subtitle: 'تقديم طلب تبرير غياب',
      icon: <FigmaSvg.IconExcuse width={32} height={32} />,
      onPress: () => router.push('/requests'),
    },
    {
      id: 'new-hifz',
      title: 'سجلات الحفظ الجديد',
      subtitle: 'ما هو من الحفظ الجديد',
      icon: (
        <Image
          source={FigmaImages.quranBook}
          style={{ width: 32, height: 32 }}
          contentFit="contain"
        />
      ),
      onPress: () => router.push('/statistics'),
    },
    {
      id: 'review',
      title: 'سجلات المراجعة',
      subtitle: 'مراجعة ما حفظ سابقا',
      icon: (
        <Image
          source={FigmaImages.quranBook}
          style={{ width: 32, height: 32 }}
          contentFit="contain"
        />
      ),
      onPress: () => router.push('/statistics'),
    },
  ];

  return (
    <AppBackground>
      <AppHeader />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <PageBanner
          title="المتابعة"
          icon={<FigmaSvg.TabFollowupActive width={22} height={22} />}
        />

        <View style={styles.introCard}>
          <Text style={styles.introTitle}>من هنا يمكنك متابعة مسيرتك في الحفظ</Text>
          <Text style={styles.introBody}>
            الاطلاع على إحصائياتك وأدائك، ومعرفة المهام المطلوبة منك، ومتابعة سجل حضورك وغيابك، وتقديم تبريرات الغياب، بالإضافة إلى الاطلاع على نتائجك وتحميل شهاداتك.
          </Text>
        </View>

        <View style={styles.grid}>
          {cards.map((card) => (
            <Pressable
              key={card.id}
              style={styles.gridCard}
              onPress={card.onPress}>
              <View style={styles.iconWrap}>{card.icon}</View>
              <Text style={styles.cardTitle}>{card.title}</Text>
              <Text style={styles.cardSubtitle}>{card.subtitle}</Text>
            </Pressable>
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
    paddingTop: 14,
    paddingBottom: 110,
    gap: 18,
  },
  introCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.md,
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
  grid: {
    flexDirection: 'row-reverse',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
  },
  gridCard: {
    width: '48%',
    minHeight: 126,
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Palette.white,
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    ...Shadows.card,
  },
  iconWrap: {
    marginBottom: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontFamily: FontFamily.bold,
    fontSize: 13,
    color: Palette.navy,
    textAlign: 'center',
  },
  cardSubtitle: {
    fontFamily: FontFamily.regular,
    fontSize: 11,
    color: Palette.navyMuted60,
    textAlign: 'center',
  },
});
