import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';

import { FigmaSvg } from '@/components/FigmaIcons';
import { FontFamily, Palette, Radii } from '@/constants/theme';
import { useApp } from '@/context/AppContext';

export function LoginSuccessModal() {
  const { showLoginSuccess, dismissLoginSuccess } = useApp();

  return (
    <Modal
      visible={showLoginSuccess}
      transparent
      animationType="fade"
      onRequestClose={dismissLoginSuccess}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <FigmaSvg.IconSuccessCircle width={60} height={60} />

          <View style={styles.textBlock}>
            <Text style={styles.title}>تم تسجيل الدخول بنجاح</Text>
            <Text style={styles.subtitle}>
              أهلاً بك مجددًا في منصة الطبيب الحافظ. نسأل الله أن يبارك في رحلتك لحفظ القرآن الكريم.
            </Text>
          </View>

          <Pressable style={styles.button} onPress={dismissLoginSuccess}>
            <Text style={styles.buttonText}>القائمة الرئيسية</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: Palette.overlayDark,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 11,
    paddingBottom: 16,
  },
  card: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: Palette.white,
    borderRadius: Radii.pill,
    paddingTop: 22,
    paddingBottom: 28,
    paddingHorizontal: 22,
    alignItems: 'center',
    gap: 18,
  },
  textBlock: {
    alignItems: 'center',
    gap: 8,
    width: '100%',
  },
  title: {
    fontFamily: FontFamily.semiBold,
    fontSize: 20,
    color: Palette.teal,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: FontFamily.regular,
    fontSize: 12,
    color: Palette.mutedText,
    textAlign: 'center',
    lineHeight: 20,
  },
  button: {
    backgroundColor: Palette.teal,
    paddingHorizontal: 22,
    paddingVertical: 8,
    borderRadius: Radii.lg,
  },
  buttonText: {
    fontFamily: FontFamily.semiBold,
    fontSize: 13,
    color: Palette.white,
  },
});
