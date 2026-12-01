import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FigmaImages, FigmaSvg } from '@/components/FigmaIcons';
import { FontFamily, Palette, Radii } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export function AppHeader({
  notificationsActive = false,
  hideSearch = false,
}: {
  notificationsActive?: boolean;
  hideSearch?: boolean;
}) {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { profile, unreadCount, searchQuery, setSearchQuery } = useApp();

  return (
    <View style={[styles.wrapper, { paddingTop: Math.max(insets.top, 14) + 6 }]}>
      <View style={styles.topRow}>
        <Pressable
          style={styles.userPill}
          onPress={() => router.push('/profile')}
          accessibilityRole="button"
          accessibilityLabel="الملف الشخصي">
          <View style={styles.avatarWrap}>
            <Image
              source={FigmaImages.avatarDoctor}
              style={styles.avatarImg}
              contentFit="cover"
              contentPosition="top"
            />
          </View>
          <Text style={styles.userName} numberOfLines={1}>
            {profile.name}
          </Text>
        </Pressable>

        <Pressable onPress={() => router.replace('/')} accessibilityRole="button">
          <Image
            source={FigmaImages.logoHeader}
            style={styles.logo}
            contentFit="contain"
          />
        </Pressable>
      </View>

      {!hideSearch && (
        <View style={styles.searchRow}>
          <Pressable
            style={[
              styles.bellButton,
              notificationsActive && styles.bellButtonActive,
            ]}
            onPress={() => router.push('/notifications')}
            accessibilityRole="button"
            accessibilityLabel="الإشعارات">
            {notificationsActive ? (
              <FigmaSvg.IconBellWhite width={25} height={24.75} />
            ) : (
              <FigmaSvg.IconBell width={25} height={24.75} />
            )}
            {unreadCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{unreadCount}</Text>
              </View>
            )}
          </Pressable>

          <View style={styles.searchBox}>
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="ابحث هنا عن أي شيء"
              placeholderTextColor={Palette.tealMuted}
              style={styles.searchInput}
              textAlign="right"
              returnKeyType="search"
            />
            <FigmaSvg.IconSearch width={24} height={24} />
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: Palette.headerGlass,
    paddingBottom: 8,
    paddingHorizontal: 10,
    gap: 6,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 4,
  },
  userPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: Palette.white70,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radii.xl,
  },
  avatarWrap: {
    width: 26,
    height: 26,
    borderRadius: 13,
    overflow: 'hidden',
    backgroundColor: Palette.creamInput,
  },
  avatarImg: {
    width: 26,
    height: 26,
  },
  userName: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Palette.navy,
    lineHeight: 24,
  },
  logo: {
    width: 117,
    height: 42,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 4,
  },
  bellButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Palette.white,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  bellButtonActive: {
    backgroundColor: Palette.navy,
  },
  badge: {
    position: 'absolute',
    right: -1,
    top: -3,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: Palette.navy,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Palette.white,
  },
  badgeText: {
    fontFamily: FontFamily.regular,
    fontSize: 9,
    color: Palette.white,
    lineHeight: 13,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    paddingHorizontal: 12,
    height: 46,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontFamily: FontFamily.light,
    fontSize: 15,
    color: Palette.navy,
    paddingVertical: 0,
  },
});
