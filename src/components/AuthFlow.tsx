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
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { MotionDurations, MotionSprings } from '@/animations/constants';
import { triggerHaptic } from '@/animations/haptics';
import { getEnteringPreset, getExitingPreset } from '@/animations/presets';
import { FigmaImages, FigmaSvg } from '@/components/FigmaIcons';
import {
  AnimatedButton,
  AnimatedPressable,
  AnimatedProgressBar,
  FadeInView,
} from '@/components/animated';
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
    <FadeInView direction="zoom" style={styles.doctorHeroWrap}>
      <Image
        source={FigmaImages.doctorQuran}
        style={styles.doctorHeroImg}
        contentFit="contain"
      />
    </FadeInView>
  );
}

function AnimatedInputField({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  keyboardType,
  hasError,
  icon,
}: {
  label: string;
  value: string;
  onChangeText: (v: string) => void;
  placeholder: string;
  secureTextEntry?: boolean;
  keyboardType?: 'default' | 'email-address';
  hasError?: boolean;
  icon: React.ReactNode;
}) {
  const reducedMotion = useReducedMotion();
  const focusProgress = useSharedValue(0);
  const labelShift = useSharedValue(0);

  const handleFocus = () => {
    if (reducedMotion) {
      focusProgress.value = 1;
      return;
    }
    focusProgress.value = withTiming(1, { duration: MotionDurations.fast });
    labelShift.value = withSpring(-2, MotionSprings.snappy);
  };

  const handleBlur = () => {
    if (reducedMotion) {
      focusProgress.value = 0;
      return;
    }
    focusProgress.value = withTiming(0, { duration: MotionDurations.fast });
    labelShift.value = withSpring(0, MotionSprings.snappy);
  };

  const rowStyle = useAnimatedStyle(() => ({
    borderColor: hasError
      ? Palette.danger
      : interpolateColor(
          focusProgress.value,
          [0, 1],
          ['rgba(255,255,255,0)', Palette.tealLight],
        ),
  }));

  const labelStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: labelShift.value }],
  }));

  return (
    <View style={styles.fieldGroup}>
      <Animated.Text style={[styles.fieldLabel, labelStyle]}>{label}</Animated.Text>
      <Animated.View style={[styles.inputRow, rowStyle]}>
        <View style={styles.inputIconBadge}>
          <View style={StyleSheet.absoluteFill}>
            <FigmaSvg.InputBadgeBg width={50} height={50} />
          </View>
          {icon}
        </View>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
          placeholderTextColor={Palette.mutedText}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize="none"
          style={styles.textInput}
          textAlign="right"
        />
      </Animated.View>
    </View>
  );
}

export function AuthFlow() {
  const { authStage, setAuthStage, login } = useApp();
  const reducedMotion = useReducedMotion();

  const [email, setEmail] = useState('student1@hafez.com');
  const [password, setPassword] = useState('12345678');
  const [fullName, setFullName] = useState('');
  const [verifyCode, setVerifyCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const splashScale = useSharedValue(reducedMotion ? 1 : 0.84);
  const splashOpacity = useSharedValue(reducedMotion ? 1 : 0);
  const shakeX = useSharedValue(0);

  useEffect(() => {
    if (authStage === 'splash') {
      if (!reducedMotion) {
        splashOpacity.value = withTiming(1, { duration: MotionDurations.entrance });
        splashScale.value = withSpring(1, MotionSprings.gentle);
      }
      const timer = setTimeout(() => setAuthStage('welcome'), 1550);
      return () => clearTimeout(timer);
    }
  }, [authStage, reducedMotion, setAuthStage, splashOpacity, splashScale]);

  const triggerShake = (message: string) => {
    setErrorMsg(message);
    triggerHaptic('error');
    if (reducedMotion) return;
    shakeX.value = withSequence(
      withTiming(-9, { duration: 55 }),
      withTiming(9, { duration: 55 }),
      withTiming(-6, { duration: 50 }),
      withTiming(6, { duration: 50 }),
      withTiming(0, { duration: 45 }),
    );
  };

  const handleLoginSubmit = () => {
    if (!email.trim() || !email.includes('@')) {
      triggerShake('يرجى إدخال بريد إلكتروني صحيح');
      return;
    }
    if (password.trim().length < 4) {
      triggerShake('كلمة المرور يجب أن تحتوي على 4 أحرف على الأقل');
      return;
    }
    setErrorMsg(null);
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      login(email);
    }, 320);
  };

  const splashLogoStyle = useAnimatedStyle(() => ({
    opacity: splashOpacity.value,
    transform: [{ scale: splashScale.value }],
  }));

  const shakeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shakeX.value }],
  }));

  if (authStage === 'splash') {
    return (
      <Pressable
        style={styles.splashContainer}
        onPress={() => setAuthStage('welcome')}>
        <Animated.View style={splashLogoStyle}>
          <Image
            source={FigmaImages.logoMain}
            style={styles.splashLogo}
            contentFit="contain"
          />
        </Animated.View>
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
            <FadeInView direction="zoom" index={0}>
              <Image
                source={FigmaImages.quraanStand}
                style={styles.quraanImg}
                contentFit="contain"
              />
            </FadeInView>

            <FadeInView direction="up" index={1}>
              <Text style={styles.welcomeHeading}>
                {'"الطبيب الحافظ" منصة تعليمية لطلبة الطب، تُمكّنهم من حفظ القرآن الكريم ودراسة العلوم الشرعية، مع مراعاة خصوصية دراستهم الطبية وجدولهم المكثف.'}
              </Text>
            </FadeInView>

            <FadeInView direction="up" index={2} style={styles.buttonStack}>
              <AnimatedPressable
                style={styles.primaryAuthBtn}
                haptic="medium"
                onPress={() => setAuthStage('login')}>
                <Text style={styles.primaryAuthBtnText}>سجّل الآن</Text>
              </AnimatedPressable>

              <AnimatedPressable
                style={styles.outlineAuthBtn}
                onPress={() => setAuthStage('login')}>
                <Text style={styles.outlineAuthBtnText}>إنشاء حساب</Text>
              </AnimatedPressable>
            </FadeInView>
          </ScrollView>
        </SafeAreaView>
      </View>
    );
  }

  if (authStage === 'forgot' || authStage === 'reset') {
    const stepRatio = authStage === 'forgot' ? 0.5 : 1;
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

              <View style={styles.stepBarWrap}>
                <Text style={styles.stepLabel}>
                  {authStage === 'forgot' ? 'الخطوة 1 من 2' : 'الخطوة 2 من 2'}
                </Text>
                <AnimatedProgressBar
                  progress={stepRatio}
                  height={8}
                  trackColor="rgba(255,255,255,0.22)"
                  fillColor={Palette.tealLight}
                  borderColor="rgba(255,255,255,0.35)"
                />
              </View>

              <Text style={styles.formHeading}>
                نسيت كلمة المرور لا مشكلة نحن هنا للمساعدة
              </Text>

              {authStage === 'forgot' ? (
                <Animated.View
                  key="step-forgot"
                  entering={getEnteringPreset('end', 0, reducedMotion)}
                  exiting={getExitingPreset('start', reducedMotion)}
                  style={styles.fieldsStack}>
                  <AnimatedInputField
                    label="الاسم الكامل :"
                    value={fullName}
                    onChangeText={setFullName}
                    placeholder="أحمد لوصيف"
                    icon={<FigmaSvg.IconUser width={19.25} height={22} />}
                  />
                  <AnimatedInputField
                    label="البريد الإلكتروني :"
                    value={email}
                    onChangeText={setEmail}
                    placeholder="student1@hafez.com"
                    keyboardType="email-address"
                    icon={<FigmaSvg.IconEmail width={22} height={22} />}
                  />
                </Animated.View>
              ) : (
                <Animated.View
                  key="step-reset"
                  entering={getEnteringPreset('end', 0, reducedMotion)}
                  exiting={getExitingPreset('start', reducedMotion)}
                  style={styles.fieldsStack}>
                  <AnimatedInputField
                    label="رمز التحقق المرسل:"
                    value={verifyCode}
                    onChangeText={setVerifyCode}
                    placeholder="123456"
                    icon={<FigmaSvg.IconEmail width={22} height={22} />}
                  />
                  <AnimatedInputField
                    label="كلمة المرور الجديدة:"
                    value={newPassword}
                    onChangeText={setNewPassword}
                    placeholder="••••••••"
                    secureTextEntry
                    icon={<FigmaSvg.IconPassword width={22} height={22} />}
                  />
                  <AnimatedInputField
                    label="تأكيد كلمة المرور الجديدة:"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    placeholder="••••••••"
                    secureTextEntry
                    icon={<FigmaSvg.IconPassword width={22} height={22} />}
                  />
                </Animated.View>
              )}

              <View style={styles.buttonStack}>
                <AnimatedPressable
                  style={styles.primaryAuthBtn}
                  haptic="medium"
                  onPress={() => {
                    if (authStage === 'forgot') {
                      setAuthStage('reset');
                    } else {
                      login(email);
                    }
                  }}>
                  <Text style={styles.primaryAuthBtnText}>
                    {authStage === 'forgot' ? 'تأكيد' : 'تأكيد الهوية'}
                  </Text>
                </AnimatedPressable>
                <AnimatedPressable
                  style={styles.outlineAuthBtn}
                  onPress={() =>
                    setAuthStage(authStage === 'forgot' ? 'login' : 'forgot')
                  }>
                  <Text style={styles.outlineAuthBtnText}>السابق</Text>
                </AnimatedPressable>
              </View>
            </ScrollView>
          </KeyboardAvoidingView>
        </SafeAreaView>
      </View>
    );
  }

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

            <FadeInView direction="up" index={1}>
              <Text style={styles.formHeading}>
                لقد اشتقنا إليك! سجّل الدخول واستأنف رحلتك القرآنية
              </Text>
            </FadeInView>

            <Animated.View style={[styles.fieldsStack, shakeStyle]}>
              <AnimatedInputField
                label="البريد الإلكتروني :"
                value={email}
                onChangeText={(v) => {
                  setEmail(v);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="student1@hafez.com"
                keyboardType="email-address"
                hasError={Boolean(errorMsg)}
                icon={<FigmaSvg.IconEmail width={22} height={22} />}
              />
              <AnimatedInputField
                label="كلمة المرور:"
                value={password}
                onChangeText={(v) => {
                  setPassword(v);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="••••••••"
                secureTextEntry
                hasError={Boolean(errorMsg)}
                icon={<FigmaSvg.IconPassword width={22} height={22} />}
              />
            </Animated.View>

            {errorMsg && (
              <Animated.View
                entering={getEnteringPreset('down', 0, reducedMotion)}
                exiting={getExitingPreset('fade', reducedMotion)}
                style={styles.errorBanner}>
                <Text style={styles.errorText}>{errorMsg}</Text>
              </Animated.View>
            )}

            <Pressable onPress={() => setAuthStage('forgot')}>
              <Text style={styles.forgotLine}>
                هل نسيت كلمة السر لا مشكلة{' '}
                <Text style={styles.forgotLink}>اضغط هنا</Text>
              </Text>
            </Pressable>

            <View style={styles.buttonStack}>
              <AnimatedButton
                label="سجّل الآن"
                loading={submitting}
                onPress={handleLoginSubmit}
                style={styles.primaryAuthBtn}
                textStyle={styles.primaryAuthBtnText}
                haptic="medium"
              />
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
    width: 320,
    height: 260,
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
    gap: 20,
  },
  doctorHeroWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  doctorHeroImg: {
    width: 173,
    height: 245,
  },
  stepBarWrap: {
    width: '100%',
    paddingHorizontal: 18,
    gap: 6,
    alignItems: 'flex-end',
  },
  stepLabel: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.creamInput,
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
    borderWidth: 2,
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
  errorBanner: {
    backgroundColor: 'rgba(255, 59, 48, 0.22)',
    borderWidth: 1,
    borderColor: '#FCA5A5',
    borderRadius: Radii.md,
    paddingHorizontal: 14,
    paddingVertical: 8,
    width: '92%',
  },
  errorText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 12,
    color: Palette.white,
    textAlign: 'center',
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
    gap: 14,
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
