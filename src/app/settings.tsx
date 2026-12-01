import { useRouter } from 'expo-router';
import React from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import { FigmaSvg } from '@/components/FigmaIcons';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';
import { DigestFrequency, useApp } from '@/context/AppContext';

export default function SettingsScreen() {
  const router = useRouter();
  const { profile, updateProfile, settings, updateSettings } = useApp();

  const digestOptions: DigestFrequency[] = ['أسبوعي', 'يومي', 'أبدا'];

  return (
    <AppBackground>
      <AppHeader variant="section" title="الاعدادات" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          {/* Notifications Checkboxes */}
          <Text style={styles.sectionHeading}>الإشعارات</Text>

          <Pressable
            style={styles.checkRow}
            onPress={() =>
              updateSettings({ inAppNotifications: !settings.inAppNotifications })
            }>
            <Text style={styles.checkLabel}>إشعارات داخل المنصة</Text>
            <View
              style={[
                styles.checkbox,
                settings.inAppNotifications && styles.checkboxChecked,
              ]}>
              {settings.inAppNotifications && (
                <Text style={styles.checkMark}>✓</Text>
              )}
            </View>
          </Pressable>

          <Pressable
            style={styles.checkRow}
            onPress={() =>
              updateSettings({
                emailNotifications: !settings.emailNotifications,
              })
            }>
            <Text style={styles.checkLabel}>إشعارات البريد الإلكتروني</Text>
            <View
              style={[
                styles.checkbox,
                settings.emailNotifications && styles.checkboxChecked,
              ]}>
              {settings.emailNotifications && (
                <Text style={styles.checkMark}>✓</Text>
              )}
            </View>
          </Pressable>

          <View style={styles.divider} />

          {/* Periodic Digest */}
          <Text style={styles.sectionHeading}>ملخص البريد الدوري</Text>
          <View style={styles.digestList}>
            {digestOptions.map((opt) => {
              const active = settings.digestFrequency === opt;
              return (
                <Pressable
                  key={opt}
                  style={[styles.digestPill, active && styles.digestPillActive]}
                  onPress={() => updateSettings({ digestFrequency: opt })}>
                  <Text
                    style={[
                      styles.digestText,
                      active && styles.digestTextActive,
                    ]}>
                    {opt}
                  </Text>
                  <View
                    style={[
                      styles.digestDot,
                      active && styles.digestDotActive,
                    ]}
                  />
                </Pressable>
              );
            })}
          </View>

          <View style={styles.divider} />

          {/* Editable Profile Fields */}
          <View style={styles.fieldRow}>
            <TextInput
              value={profile.phone}
              onChangeText={(phone) => updateProfile({ phone })}
              style={styles.fieldInput}
              textAlign="left"
            />
            <View style={styles.fieldRight}>
              <Text style={styles.fieldLabel}>الهاتف</Text>
              <FigmaSvg.IconPhone width={20} height={20} />
            </View>
          </View>

          <View style={styles.fieldRow}>
            <TextInput
              value={profile.email}
              onChangeText={(email) => updateProfile({ email })}
              style={styles.fieldInput}
              textAlign="left"
              autoCapitalize="none"
            />
            <View style={styles.fieldRight}>
              <Text style={styles.fieldLabel}>البريد</Text>
              <FigmaSvg.IconEmail width={20} height={20} />
            </View>
          </View>

          <View style={styles.fieldRow}>
            <TextInput
              value={profile.wilaya === '-' ? '' : profile.wilaya}
              onChangeText={(wilaya) =>
                updateProfile({ wilaya: wilaya || '-' })
              }
              placeholder="-"
              placeholderTextColor={Palette.mutedText}
              style={styles.fieldInput}
              textAlign="left"
            />
            <View style={styles.fieldRight}>
              <Text style={styles.fieldLabel}>الولاية</Text>
              <FigmaSvg.IconPlace width={20} height={20} />
            </View>
          </View>

          <View style={styles.fieldRow}>
            <TextInput
              value={profile.level === '-' ? '' : profile.level}
              onChangeText={(level) => updateProfile({ level: level || '-' })}
              placeholder="-"
              placeholderTextColor={Palette.mutedText}
              style={styles.fieldInput}
              textAlign="left"
            />
            <View style={styles.fieldRight}>
              <Text style={styles.fieldLabel}>المستوى</Text>
              <FigmaSvg.IconGraduation width={20} height={20} />
            </View>
          </View>

          <View style={styles.fieldRow}>
            <TextInput
              value={
                profile.memorizedAmount === '-' ? '' : profile.memorizedAmount
              }
              onChangeText={(memorizedAmount) =>
                updateProfile({ memorizedAmount: memorizedAmount || '-' })
              }
              placeholder="-"
              placeholderTextColor={Palette.mutedText}
              style={styles.fieldInput}
              textAlign="left"
            />
            <View style={styles.fieldRight}>
              <Text style={styles.fieldLabel}>مقدار الحفظ</Text>
              <FigmaSvg.IconBookFilled width={20} height={20} />
            </View>
          </View>

          <View style={styles.divider} />

          <Pressable
            style={styles.saveBtn}
            onPress={() => {
              Alert.alert('تم الحفظ', 'تم حفظ إعداداتك بنجاح.');
              router.back();
            }}>
            <FigmaSvg.IconSaveSolid width={18} height={18} />
            <Text style={styles.saveBtnText}>حفظ إعداداتي</Text>
          </Pressable>
        </View>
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
  },
  card: {
    backgroundColor: Palette.white,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#E1E3E4',
    padding: 18,
    gap: 12,
    ...Shadows.card,
  },
  sectionHeading: {
    fontFamily: FontFamily.semiBold,
    fontSize: 15,
    color: Palette.teal,
    textAlign: 'center',
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 10,
    paddingHorizontal: 8,
  },
  checkLabel: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    color: Palette.mutedText,
  },
  checkbox: {
    width: 16,
    height: 16,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: Palette.teal,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Palette.white,
  },
  checkboxChecked: {
    backgroundColor: Palette.teal,
  },
  checkMark: {
    color: Palette.white,
    fontSize: 10,
    lineHeight: 12,
  },
  divider: {
    height: 1,
    backgroundColor: Palette.tealLight,
    opacity: 0.5,
    marginVertical: 2,
  },
  digestList: {
    gap: 8,
  },
  digestPill: {
    backgroundColor: '#F9FAFB',
    borderRadius: Radii.full,
    paddingHorizontal: 14,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  digestPillActive: {
    backgroundColor: Palette.navy,
  },
  digestText: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Palette.mutedText,
  },
  digestTextActive: {
    color: Palette.white,
  },
  digestDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Palette.navy,
  },
  digestDotActive: {
    backgroundColor: Palette.white,
  },
  fieldRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F9FAFB',
  },
  fieldRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  fieldLabel: {
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: Palette.slate,
  },
  fieldInput: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: 13,
    color: Palette.mutedText,
    paddingRight: 12,
  },
  saveBtn: {
    alignSelf: 'center',
    backgroundColor: Palette.teal,
    borderRadius: Radii.xl,
    paddingHorizontal: 22,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  saveBtnText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Palette.white,
  },
});
