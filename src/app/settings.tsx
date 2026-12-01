import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { AppBackground } from '@/components/AppBackground';
import { AppHeader } from '@/components/AppHeader';
import { FigmaSvg } from '@/components/FigmaIcons';
import {
  AnimatedButton,
  AnimatedPressable,
  AnimatedSwitch,
  FadeInView,
  useToast,
} from '@/components/animated';
import { FontFamily, Palette, Radii, Shadows } from '@/constants/theme';
import { DigestFrequency, useApp } from '@/context/AppContext';

export default function SettingsScreen() {
  const router = useRouter();
  const { showToast } = useToast();
  const { profile, updateProfile, settings, updateSettings } = useApp();
  const [saving, setSaving] = useState(false);

  const digestOptions: DigestFrequency[] = ['أسبوعي', 'يومي', 'أبدا'];

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      showToast({ message: 'تم حفظ إعداداتك بنجاح', tone: 'success' });
      router.back();
    }, 350);
  };

  return (
    <AppBackground>
      <AppHeader variant="section" title="الاعدادات" />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <FadeInView index={0} style={styles.card}>
          <Text style={styles.sectionHeading}>الإشعارات</Text>

          <View style={styles.switchRow}>
            <AnimatedSwitch
              value={settings.inAppNotifications}
              onValueChange={(inAppNotifications) =>
                updateSettings({ inAppNotifications })
              }
              accessibilityLabel="إشعارات داخل المنصة"
            />
            <Text style={styles.checkLabel}>إشعارات داخل المنصة</Text>
          </View>

          <View style={styles.switchRow}>
            <AnimatedSwitch
              value={settings.emailNotifications}
              onValueChange={(emailNotifications) =>
                updateSettings({ emailNotifications })
              }
              accessibilityLabel="إشعارات البريد الإلكتروني"
            />
            <Text style={styles.checkLabel}>إشعارات البريد الإلكتروني</Text>
          </View>

          <View style={styles.divider} />

          <Text style={styles.sectionHeading}>ملخص البريد الدوري</Text>
          <View style={styles.digestList}>
            {digestOptions.map((opt) => {
              const active = settings.digestFrequency === opt;
              return (
                <AnimatedPressable
                  key={opt}
                  style={[styles.digestPill, active && styles.digestPillActive]}
                  haptic="selection"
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
                </AnimatedPressable>
              );
            })}
          </View>

          <View style={styles.divider} />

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

          <AnimatedButton
            label="حفظ إعداداتي"
            loading={saving}
            onPress={handleSave}
            haptic="success"
            icon={<FigmaSvg.IconSaveSolid width={18} height={18} />}
            style={styles.saveBtn}
            textStyle={styles.saveBtnText}
          />
        </FadeInView>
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
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  checkLabel: {
    fontFamily: FontFamily.regular,
    fontSize: 13,
    color: Palette.mutedText,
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
    paddingHorizontal: 24,
    marginTop: 4,
  },
  saveBtnText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 14,
    color: Palette.white,
  },
});
