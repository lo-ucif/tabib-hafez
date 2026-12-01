import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';

export function PageBanner({
  title,
  breadcrumbParent,
  icon,
  onPressBreadcrumb,
}: {
  title: string;
  breadcrumbParent?: string;
  icon: React.ReactNode;
  onPressBreadcrumb?: () => void;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.iconWrap}>{icon}</View>
      <View style={styles.titleRow}>
        {breadcrumbParent ? (
          <Pressable
            onPress={onPressBreadcrumb}
            style={styles.breadcrumbWrap}
            disabled={!onPressBreadcrumb}>
            <Text style={styles.parentText}>{breadcrumbParent} / </Text>
            <Text style={styles.titleText}>{title}</Text>
          </Pressable>
        ) : (
          <Text style={styles.titleText}>{title}</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    paddingHorizontal: 20,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    ...Shadows.soft,
  },
  iconWrap: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  breadcrumbWrap: {
    flexDirection: 'row-reverse',
    alignItems: 'center',
  },
  parentText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    color: Palette.teal,
    lineHeight: 24,
  },
  titleText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    color: Palette.teal,
    lineHeight: 24,
  },
});
