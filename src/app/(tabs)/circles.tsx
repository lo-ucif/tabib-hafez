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
import { EpisodesIcon, FigmaSvg } from '@/components/FigmaIcons';
import { PageBanner } from '@/components/PageBanner';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';

export default function CirclesHubScreen() {
  const router = useRouter();

  const cards = [
    {
      id: 'my-circles',
      title: 'حلقاتي',
      subtitle: 'عرض الحلقات المسجلة والمتاحة',
      icon: <EpisodesIcon size={32} />,
      onPress: () => router.push('/circles-list'),
    },
    {
      id: 'sessions',
      title: 'الحصص',
      subtitle: 'عرض الحصص المتاحة والقادمة',
      icon: <FigmaSvg.IconBookFilled width={32} height={32} />,
      onPress: () => router.replace('/'),
    },
    {
      id: 'private',
      title: 'جلساتي الخاصة',
      subtitle: 'جلسات التسميع الفردية مع المعلم',
      icon: <FigmaSvg.IconLiveHelp width={32} height={32} />,
      onPress: () => router.push('/requests'),
    },
    {
      id: 'leaderboard',
      title: 'لوحة الترتيب',
      subtitle: 'عرض ترتيب الطلاب في الحلقات',
      icon: <FigmaSvg.IconRanking width={32} height={32} />,
      onPress: () => router.push('/statistics'),
    },
    {
      id: 'classroom',
      title: 'غرفة الصف',
      subtitle: 'الدخول المباشر لقاعة المعلم',
      icon: <FigmaSvg.IconVideoDark width={32} height={32} />,
      onPress: () =>
        Alert.alert(
          'غرفة الصف',
          'تأكد من السماح للتطبيق باستخدام الكاميرا والميكروفون للدخول إلى قاعة الأستاذ.',
          [{ text: 'دخول الآن' }, { text: 'إلغاء', style: 'cancel' }],
        ),
    },
  ];

  return (
    <AppBackground>
      <AppHeader />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <PageBanner title="الحلقات" icon={<EpisodesIcon size={22} />} />

        <View style={styles.introCard}>
          <Text style={styles.introTitle}>هنا يمكنك الاطلاع على جميع الحلقات</Text>
          <Text style={styles.introBody}>
            بعض الحلقات لن تُفتح إلا في الوقت المُحدد لها، يمكنك الاطلاع على ملاحظات الحلقات السابقة التي نشرها أستاذك.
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
