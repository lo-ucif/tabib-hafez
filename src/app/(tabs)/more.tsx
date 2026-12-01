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
import { FigmaSvg } from '@/components/FigmaIcons';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

interface MenuItem {
  label: string;
  icon: React.ReactNode;
  onPress: () => void;
}

function MenuGroupCard({ items }: { items: MenuItem[] }) {
  return (
    <View style={styles.groupCard}>
      {items.map((item) => (
        <Pressable
          key={item.label}
          style={styles.menuRow}
          onPress={item.onPress}>
          <View style={styles.iconBox}>{item.icon}</View>
          <Text style={styles.menuLabel}>{item.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export default function MoreScreen() {
  const router = useRouter();
  const { logout } = useApp();

  const group1: MenuItem[] = [
    {
      label: 'حاسبة الختمة',
      icon: <FigmaSvg.IconCalculator width={22} height={22} />,
      onPress: () =>
        Alert.alert(
          'حاسبة الختمة',
          'بمعدل ثُمنين يومياً يمكنك ختم القرآن الكريم خلال 1 سنة و10 أشهر.',
        ),
    },
    {
      label: 'شات بوت',
      icon: <FigmaSvg.IconChatGpt width={20} height={20} />,
      onPress: () => router.push('/chatbot'),
    },
    {
      label: 'النتائج والشهادات',
      icon: <FigmaSvg.IconCertificate width={21} height={21} />,
      onPress: () =>
        Alert.alert('النتائج والشهادات', 'معدل التقييم العام: 74.4% — مستمر في التقدم.'),
    },
    {
      label: 'ندوات مباشرة',
      icon: <FigmaSvg.IconPresentation width={22} height={22} />,
      onPress: () =>
        Alert.alert('ندوات مباشرة', 'الندوة القادمة: أحكام التجويد للمبتدئين — الأستاذ سعيد المعلم.'),
    },
    {
      label: 'الإعلانات',
      icon: <FigmaSvg.IconAnnouncement width={20} height={20} />,
      onPress: () => router.push('/notifications'),
    },
    {
      label: 'التواصل والطلبات',
      icon: <FigmaSvg.IconRequests width={20} height={20} />,
      onPress: () => router.push('/requests'),
    },
  ];

  const group2: MenuItem[] = [
    {
      label: 'تعديل الملف الشخصي',
      icon: <FigmaSvg.IconProfileMenu width={22} height={22} />,
      onPress: () => router.push('/profile'),
    },
    {
      label: 'الاعدادات',
      icon: <FigmaSvg.IconSettings width={22} height={22} />,
      onPress: () =>
        Alert.alert('الاعدادات', 'إشعارات داخل المنصة: مفعّلة\nملخص البريد الدوري: أسبوعي'),
    },
  ];

  const group3: MenuItem[] = [
    {
      label: 'الأسئلة الشائعة',
      icon: <FigmaSvg.IconFaq width={20} height={21} />,
      onPress: () =>
        Alert.alert(
          'الأسئلة الشائعة',
          'كيف أتابع تقدمي في الحفظ؟ من خلال لوحة المتابعة والإحصائيات.',
        ),
    },
    {
      label: 'تواصل معنا',
      icon: <FigmaSvg.IconContact width={22} height={22} />,
      onPress: () => router.push('/requests'),
    },
    {
      label: 'الإبلاغ عن مشكلة',
      icon: <FigmaSvg.IconReport width={22} height={22} />,
      onPress: () => router.push('/requests'),
    },
    {
      label: 'معلومات التطبيق',
      icon: <FigmaSvg.IconInfo width={22} height={22} />,
      onPress: () =>
        Alert.alert(
          'الطبيب الحافظ — نسخة 1.0',
          'منصة تعليمية متكاملة لطلبة الطب لحفظ القرآن الكريم والعلوم الشرعية.',
        ),
    },
  ];

  const group4: MenuItem[] = [
    {
      label: 'تسجيل الخروج',
      icon: <FigmaSvg.IconLogout width={22} height={22} />,
      onPress: logout,
    },
  ];

  return (
    <AppBackground>
      <AppHeader />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <MenuGroupCard items={group1} />
        <MenuGroupCard items={group2} />
        <MenuGroupCard items={group3} />
        <MenuGroupCard items={group4} />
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
    gap: 12,
  },
  groupCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    borderWidth: 1,
    borderColor: Palette.borderSubtle,
    paddingHorizontal: 16,
    paddingVertical: 11,
    gap: 10,
    ...Shadows.soft,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 5,
    paddingVertical: 7,
    borderRadius: Radii.full,
  },
  iconBox: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Palette.slate,
    letterSpacing: 0.3,
  },
});
