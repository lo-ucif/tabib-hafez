import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

export type HapticFeedbackType = 'light' | 'medium' | 'selection' | 'success' | 'error';

export function triggerHaptic(type: HapticFeedbackType = 'light'): void {
  if (Platform.OS === 'web') {
    return;
  }
  switch (type) {
    case 'selection':
      void Haptics.selectionAsync();
      break;
    case 'medium':
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      break;
    case 'success':
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      break;
    case 'error':
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      break;
    case 'light':
    default:
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      break;
  }
}
