import { Image } from 'expo-image';
import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FigmaImages, FigmaSvg } from '@/components/FigmaIcons';
import { FontFamily, Palette, Radii } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

function AuthPatternBackdrop({ bgColor }: { bgColor: string }) {
  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: bgColor }]}>
      <Image
        source={FigmaImages.authPattern}
        style={[StyleSheet.absoluteFill, { opacity: 0.4 }]}
        contentFit="cover"
      />
    </View>
  );
}

function DoctorHeroIllustration() {
  return (
    <View style={styles.doctorHeroWrap}>
      <Image
        source={FigmaImages.doctorQuran}
        style={styles.doctorHeroImg}
        contentFit="contain"
      />
    </View>
  );
}

function IconInputField({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  keyboardType,
  icon,
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address';
  icon: React.ReactNode;
}) {
  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={styles.inputRow}>
        <View style={styles.inputIconBadge}>
          <View style={StyleSheet.absoluteFill}>
            <FigmaSvg.InputBadgeBg width={50} height={50} />
          </View>
          {icon}
        </View>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={Palette.mutedText}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize="none"
          style={styles.textInput}
          textAlign="right"
        />
      </View>
    </View>
  );
}

export function AuthFlow() {
  const { authStage, setAuthStage, login } = useApp();
  const [email, setEmail] = useState('student1@hafez.com');
  const [password, setPassword] = useState('12345678');
  const [fullName, setFullName] = useState('');
  const [verifyCode, setVerifyCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    if (authStage === 'splash') {
      const timer = setTimeout(() => setAuthStage('welcome'), 1600);
      return () => clearTimeout(timer);
    }
  }, [authStage, setAuthStage]);

  if (authStage === 'splash') {
    return (
      <Pressable
        style={styles.splashContainer}
        onPress={() => setAuthStage('welcome')}>
        <Image
          source={FigmaImages.logoMain}
          style={styles.splashLogo}
          contentFit="contain"
        />
      </Pressable>
    );
  }

  if (authStage === 'welcome') {
    return (
      <View style={styles.authRoot}>
        <AuthPatternBackdrop bgColor={Palette.authBlue} />
        <SafeAreaView style={styles.safeArea}>
          <ScrollView
            contentContainerStyle={styles.welcomeScroll}
            showsVerticalScrollIndicator={false}>
            <Image
              source={FigmaImages.quraanStand}
              style={styles.quraanImg}
              contentFit="contain"
            />

            <Text style={styles.welcomeHeading}>
              {'"الطبيب الحافظ" منصة تعليمية لطلبة الطب، تُمكّنهم من حفظ القرآن الكريم ودراسة العلوم الشرعية، مع مراعاة خصوصية دراستهم الطبية وجدولهم المكثف.'}
            </Text>

            <View style={styles.buttonStack}>
              <Pressable
                style={styles.primaryAuthBtn}
                onPress={() => setAuthStage('login')}>
                <Text style={styles.primaryAuthBtnText}>سجّل الآن</Text>
              </Pressable>

              <Pressable
                style={styles.outlineAuthBtn}
                onPress={() => setAuthStage('login')}>
                <Text style={styles.outlineAuthBtnText}>تسجيل الدخول</Text>
              </Pressable>
            </View>
          </ScrollView>
        </SafeAreaView>
      </View>
    );
  }

  if (authStage === 'forgot') {
    return (
      <View style={styles.authRoot}>
        <AuthPatternBackdrop bgColor={Palette.authBlue} />
        <SafeAreaView style={styles.safeArea}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={styles.flexOne}>
            <ScrollView
              contentContainerStyle={styles.formScroll}
              showsVerticalScrollIndicator={false}>
              <DoctorHeroIllustration />

              <Text style={styles.formHeading}>
                نسيت كلمة المرور لا مشكلة نحن هنا للمساعدة
              </Text>

              <View style={styles.fieldsStack}>
                <IconInputField
                  label="الاسم الكامل :"
                  value={fullName}
                  onChangeText={setFullName}
                  placeholder="أحمد لوصيف"
                  icon={<FigmaSvg.IconUser width={19.25} height={22} />}
                />
                <IconInputField
                  label="البريد الإلكتروني :"
                  value={email}
                  onChangeText={setEmail}
                  placeholder="student1@hafez.com"
                  keyboardType="email-address"
                  icon={<FigmaSvg.IconEmail width={22} height={22} />}
                />
              </View>

              <View style={styles.buttonStack}>
                <Pressable
                  style={styles.primaryAuthBtn}
                  onPress={() => setAuthStage('reset')}>
                  <Text style={styles.primaryAuthBtnText}>تأكيد</Text>
                </Pressable>
                <Pressable
                  style={styles.outlineAuthBtn}
                  onPress={() => setAuthStage('login')}>
                  <Text style={styles.outlineAuthBtnText}>السابق</Text>
                </Pressable>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </View>
    );
  }

  if (authStage === 'reset') {
    return (
      <View style={styles.authRoot}>
        <AuthPatternBackdrop bgColor={Palette.authBlue} />
        <SafeAreaView style={styles.safeArea}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            style={styles.flexOne}>
            <ScrollView
              contentContainerStyle={styles.formScroll}
              showsVerticalScrollIndicator={false}>
              <DoctorHeroIllustration />

              <Text style={styles.formHeading}>
                نسيت كلمة المرور لا مشكلة نحن هنا للمساعدة
              </Text>

              <View style={styles.fieldsStack}>
                <IconInputField
                  label="رمز التحقق المرسل:"
                  value={verifyCode}
                  onChangeText={setVerifyCode}
                  placeholder="123456"
                  icon={<FigmaSvg.IconEmail width={22} height={22} />}
                />
                <IconInputField
                  label="كلمة المرور الجديدة:"
                  value={newPassword}
                  onChangeText={setNewPassword}
                  placeholder="••••••••"
                  secureTextEntry
                  icon={<FigmaSvg.IconPassword width={22} height={22} />}
                />
                <IconInputField
                  label="تأكيد كلمة المرور الجديدة:"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="••••••••"
                  secureTextEntry
                  icon={<FigmaSvg.IconPassword width={22} height={22} />}
                />
              </View>

              <View style={styles.buttonStack}>
                <Pressable
                  style={styles.primaryAuthBtn}
                  onPress={() => login(email)}>
                  <Text style={styles.primaryAuthBtnText}>تأكيد الهوية</Text>
                </Pressable>
                <Pressable
                  style={styles.outlineAuthBtn}
                  onPress={() => setAuthStage('forgot')}>
                  <Text style={styles.outlineAuthBtnText}>السابق</Text>
                </Pressable>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </View>
    );
  }

  // login
  return (
    <View style={styles.authRoot}>
      <AuthPatternBackdrop bgColor={Palette.authBlueLogin} />
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.flexOne}>
          <ScrollView
            contentContainerStyle={styles.formScroll}
            showsVerticalScrollIndicator={false}>
            <DoctorHeroIllustration />

            <Text style={styles.formHeading}>
              لقد اشتقنا إليك! سجّل الدخول واستأنف رحلتك القرآنية
            </Text>

            <View style={styles.fieldsStack}>
              <IconInputField
                label="البريد الإلكتروني :"
                value={email}
                onChangeText={setEmail}
                placeholder="student1@hafez.com"
                keyboardType="email-address"
                icon={<FigmaSvg.IconEmail width={22} height={22} />}
              />
              <IconInputField
                label="كلمة المرور:"
                value={password}
                onChangeText={setPassword}
                placeholder="••••••••"
                secureTextEntry
                icon={<FigmaSvg.IconPassword width={22} height={22} />}
              />
            </View>

            <Pressable onPress={() => setAuthStage('forgot')}>
              <Text style={styles.forgotLine}>
                هل نسيت كلمة السر لا مشكلة{' '}
                <Text style={styles.forgotLink}>اضغط هنا</Text>
              </Text>
            </Pressable>

            <View style={styles.buttonStack}>
              <Pressable
                style={styles.primaryAuthBtn}
                onPress={() => login(email)}>
                <Text style={styles.primaryAuthBtnText}>تسجيل الدخول</Text>
              </Pressable>

              <Pressable
                style={styles.outlineAuthBtn}
                onPress={() => login(email)}>
                <Text style={styles.outlineAuthBtnText}>الرئيسية</Text>
              </Pressable>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  flexOne: { flex: 1 },
  splashContainer: {
    flex: 1,
    backgroundColor: Palette.white,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  splashLogo: {
    width: 238,
    height: 86,
  },
  authRoot: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  welcomeScroll: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 40,
    gap: 28,
  },
  quraanImg: {
    width: '100%',
    maxWidth: 360,
    height: 280,
  },
  welcomeHeading: {
    fontFamily: FontFamily.regular,
    fontSize: 22,
    lineHeight: 32,
    color: Palette.white,
    textAlign: 'center',
    paddingHorizontal: 12,
  },
  formScroll: {
    flexGrow: 1,
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 28,
    gap: 22,
  },
  doctorHeroWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  doctorHeroImg: {
    width: 173,
    height: 259,
  },
  formHeading: {
    fontFamily: FontFamily.regular,
    fontSize: 22,
    lineHeight: 32,
    color: Palette.white,
    textAlign: 'center',
    paddingHorizontal: 14,
  },
  fieldsStack: {
    width: '100%',
    gap: 14,
    paddingHorizontal: 8,
  },
  fieldGroup: {
    width: '100%',
    gap: 8,
    alignItems: 'flex-end',
  },
  fieldLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 16,
    color: Palette.creamInput,
  },
  inputRow: {
    width: '100%',
    height: 50,
    backgroundColor: Palette.creamInput,
    borderRadius: Radii.md,
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  inputIconBadge: {
    width: 50,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  textInput: {
    flex: 1,
    height: '100%',
    paddingHorizontal: 14,
    fontFamily: FontFamily.medium,
    fontSize: 14,
    color: Palette.slate,
  },
  forgotLine: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.creamInput,
    textAlign: 'center',
  },
  forgotLink: {
    color: Palette.tealLight,
    textDecorationLine: 'underline',
  },
  buttonStack: {
    width: '100%',
    alignItems: 'center',
    gap: 16,
  },
  primaryAuthBtn: {
    width: 180,
    height: 46,
    backgroundColor: Palette.slate,
    borderRadius: Radii.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryAuthBtnText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 18,
    color: Palette.white,
  },
  outlineAuthBtn: {
    width: 180,
    height: 46,
    borderRadius: Radii.md,
    borderWidth: 1.8,
    borderColor: Palette.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineAuthBtnText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 18,
    color: Palette.white,
  },
});
