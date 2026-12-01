import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import { FigmaImages, FigmaSvg } from '@/components/FigmaIcons';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

function ProfileRow({
  label,
  value,
  icon,
  editing,
  onChangeText,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
  editing?: boolean;
  onChangeText?: (v: string) => void;
}) {
  return (
    <View style={styles.row}>
      {editing && onChangeText ? (
        <TextInput
          value={value === '-' ? '' : value}
          onChangeText={onChangeText}
          placeholder="أدخل القيمة"
          placeholderTextColor={Palette.mutedText}
          style={styles.inlineInput}
          textAlign="left"
        />
      ) : (
        <Text style={styles.rowValue}>{value}</Text>
      )}
      <View style={styles.rowRight}>
        <Text style={styles.rowLabel}>{label}</Text>
        <View style={styles.iconBox}>{icon}</View>
      </View>
    </View>
  );
}

export default function ProfileScreen() {
  const router = useRouter();
  const { profile, updateProfile } = useApp();
  const [editing, setEditing] = useState(false);

  return (
    <AppBackground>
      <AppHeader />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.actionsBar}>
          <Pressable style={styles.pillBtn} onPress={() => router.back()}>
            <Text style={styles.pillBtnText}>رجوع</Text>
          </Pressable>
          <Pressable
            style={[styles.pillBtn, editing && styles.pillBtnActive]}
            onPress={() => setEditing((v) => !v)}>
            <Text
              style={[
                styles.pillBtnText,
                editing && styles.pillBtnTextActive,
              ]}>
              {editing ? 'حفظ التعديلات' : 'تعديل الملف الشخصي'}
            </Text>
          </Pressable>
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.summaryText}>
            <Text style={styles.name}>{profile.name}</Text>
            <Text style={styles.role}>{profile.role}</Text>
          </View>
          <View style={styles.avatarRing}>
            <Image
              source={FigmaImages.avatarDoctor}
              style={styles.avatar}
              contentFit="cover"
              contentPosition="top"
            />
          </View>
        </View>

        <View style={styles.groupCard}>
          <ProfileRow
            label="الهاتف"
            value={profile.phone}
            icon={<FigmaSvg.IconPhone width={20} height={20} />}
            editing={editing}
            onChangeText={(phone) => updateProfile({ phone })}
          />
          <ProfileRow
            label="البريد"
            value={profile.email}
            icon={<FigmaSvg.IconEmail width={20} height={20} />}
            editing={editing}
            onChangeText={(email) => updateProfile({ email })}
          />
          <ProfileRow
            label="الجنس"
            value={profile.gender}
            icon={<FigmaSvg.IconPerson width={20} height={20} />}
            editing={editing}
            onChangeText={(gender) => updateProfile({ gender })}
          />
          <ProfileRow
            label="الولاية"
            value={profile.wilaya}
            icon={<FigmaSvg.IconPlace width={20} height={20} />}
            editing={editing}
            onChangeText={(wilaya) => updateProfile({ wilaya })}
          />
        </View>

        <View style={styles.groupCard}>
          <ProfileRow
            label="التخصص"
            value={profile.specialty}
            icon={<FigmaSvg.IconDoctor width={20} height={20} />}
            editing={editing}
            onChangeText={(specialty) => updateProfile({ specialty })}
          />
          <ProfileRow
            label="المستوى"
            value={profile.level}
            icon={<FigmaSvg.IconGraduation width={20} height={20} />}
            editing={editing}
            onChangeText={(level) => updateProfile({ level })}
          />
          <ProfileRow
            label="مقدار الحفظ"
            value={profile.memorizedAmount}
            icon={<FigmaSvg.IconBookFilled width={20} height={20} />}
            editing={editing}
            onChangeText={(memorizedAmount) => updateProfile({ memorizedAmount })}
          />
        </View>

        <View style={styles.groupCard}>
          <ProfileRow
            label="الحالة"
            value={profile.accountStatus}
            icon={<FigmaSvg.IconStatus1 width={19} height={19} />}
          />
          <ProfileRow
            label="آخر دخول"
            value={profile.lastLogin}
            icon={<FigmaSvg.IconStatus2 width={18} height={18} />}
          />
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
    paddingBottom: 50,
    gap: 12,
  },
  actionsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pillBtn: {
    backgroundColor: Palette.white70,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: Radii.lg,
  },
  pillBtnActive: {
    backgroundColor: Palette.teal,
  },
  pillBtnText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.navy,
  },
  pillBtnTextActive: {
    color: Palette.white,
  },
  summaryCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
    paddingHorizontal: 18,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 14,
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
    width: 60,
    height: 60,
    borderRadius: 30,
    overflow: 'hidden',
    backgroundColor: Palette.creamInput,
  },
  avatar: {
    width: 60,
    height: 60,
  },
  groupCard: {
    backgroundColor: Palette.white,
    borderRadius: Radii.lg,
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
  inlineInput: {
    borderBottomWidth: 1,
    borderBottomColor: Palette.teal,
    minWidth: 140,
    fontFamily: FontFamily.regular,
    fontSize: 13,
    color: Palette.navy,
    paddingVertical: 2,
  },
});
