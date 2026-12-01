import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import { FigmaImages, FigmaSvg } from '@/components/FigmaIcons';
import { AnimatedPressable, FadeInView } from '@/components/animated';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

function InfoRow({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowValue}>{value}</Text>
      <View style={styles.rowRight}>
        <Text style={styles.rowLabel}>{label}</Text>
        <View style={styles.iconBox}>{icon}</View>
      </View>
    </View>
  );
}

export default function AccountScreen() {
  const router = useRouter();
  const { profile, logout } = useApp();

  const scrollY = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler({
    onScroll: (e) => {
      scrollY.value = e.contentOffset.y;
    },
  });

  return (
    <AppBackground>
      <AppHeader variant="centerTitle" title="حسابي" scrollY={scrollY} />
      <Animated.ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}>
        <FadeInView index={0} style={styles.summaryCard}>
          <View style={styles.avatarRing}>
            <Image
              source={FigmaImages.avatarDoctor}
              style={styles.avatar}
              contentFit="cover"
              contentPosition="top"
            />
          </View>
          <View style={styles.summaryText}>
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.role}>{profile.role}</Text>
          </View>
        </FadeInView>

        <FadeInView index={1} style={styles.groupCard}>
          <InfoRow
            label="الهاتف"
            value={profile.phone}
            icon={<FigmaSvg.IconPhone width={20} height={20} />}
          />
          <InfoRow
            label="البريد"
            value={profile.email}
            icon={<FigmaSvg.IconEmail width={20} height={20} />}
          />
          <InfoRow
            label="الجنس"
            value={profile.gender}
            icon={<FigmaSvg.IconPerson width={20} height={20} />}
          />
          <InfoRow
            label="الولاية"
            value={profile.wilaya}
            icon={<FigmaSvg.IconPlace width={20} height={20} />}
          />
        </FadeInView>

        <FadeInView index={2} style={styles.groupCard}>
          <InfoRow
            label="التخصص"
            value={profile.specialty}
            icon={<FigmaSvg.IconDoctor width={20} height={20} />}
          />
          <InfoRow
            label="المستوى"
            value={profile.level}
            icon={<FigmaSvg.IconGraduation width={20} height={20} />}
          />
          <InfoRow
            label="مقدار الحفظ"
            value={profile.memorizedAmount}
            icon={<FigmaSvg.IconBookFilled width={20} height={20} />}
          />
        </FadeInView>

        <FadeInView index={3} style={styles.groupCard}>
          <InfoRow
            label="الحالة"
            value={profile.accountStatus}
            icon={<FigmaSvg.IconStatus1 width={19} height={19} />}
          />
          <InfoRow
            label="آخر دخول"
            value={profile.lastLogin}
            icon={<FigmaSvg.IconStatus2 width={18} height={18} />}
          />
        </FadeInView>

        <FadeInView index={4} style={styles.groupCard}>
          <AnimatedPressable
            style={styles.actionRow}
            onPress={() => router.push('/settings')}>
            <FigmaSvg.IconSettings width={22} height={22} />
            <Text style={styles.actionLabel}>الاعدادات</Text>
          </AnimatedPressable>

          <AnimatedPressable
            style={styles.actionRow}
            onPress={() => router.push('/about')}>
            <FigmaSvg.IconInfo width={22} height={22} />
            <Text style={styles.actionLabel}>معلومات التطبيق</Text>
          </AnimatedPressable>

          <AnimatedPressable
            style={styles.actionRow}
            haptic="medium"
            onPress={logout}>
            <FigmaSvg.IconLogout width={22} height={22} />
            <Text style={styles.actionLabel}>تسجيل الخروج</Text>
          </AnimatedPressable>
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
  summaryCard: {
    backgroundColor: Palette.white,
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...Shadows.card,
  },
  summaryText: {
    alignItems: 'flex-end',
  },
  name: {
    fontFamily: FontFamily.bold,
    fontSize: 17,
    color: Palette.navy,
  },
  role: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Palette.mutedText,
  },
  avatarRing: {
    width: 56,
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: Palette.creamInput,
  },
  avatar: {
    width: 56,
    height: 56,
  },
  groupCard: {
    backgroundColor: Palette.white,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 10,
    ...Shadows.soft,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBox: {
    width: 24,
    alignItems: 'center',
  },
  rowLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Palette.slate,
  },
  rowValue: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    color: Palette.mutedText,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    paddingHorizontal: 4,
    borderRadius: Radii.full,
  },
  actionLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Palette.slate,
  },
});
