export const Palette = {
  teal: '#48A6A7',
  tealLight: '#9ACBD0',
  tealMuted: '#7CA3B7',
  tealSoftBg: '#ECF4F5',
  tealTrackBg: '#EFF7F7',
  tealNoteBg: '#F1FAF8',
  navy: '#1A5A81',
  navyMuted50: 'rgba(26, 90, 129, 0.5)',
  navyMuted60: 'rgba(26, 90, 129, 0.6)',
  navyMuted75: 'rgba(26, 90, 129, 0.75)',
  slate: '#394958',
  gold: '#E2A72B',
  authBlue: '#367BB6',
  authBlueLogin: '#3B7EB8',
  creamInput: '#F2EFE7',
  white: '#FFFFFF',
  white70: 'rgba(255, 255, 255, 0.7)',
  headerGlass: 'rgba(255, 254, 254, 0.26)',
  tabGlass: 'rgba(255, 255, 255, 0.82)',
  borderSubtle: 'rgba(0, 0, 0, 0.15)',
  borderLight: '#E5E7EB',
  borderChip: '#EFEFEF',
  badgeGrayBg: 'rgba(136, 141, 167, 0.1)',
  badgeGrayText: '#888DA7',
  darkText: '#27272E',
  mutedText: '#6B7280',
  inactiveText: 'rgba(28, 29, 34, 0.5)',
  coral: '#E78E8F',
  success: '#34C759',
  successBg: 'rgba(52, 199, 89, 0.26)',
  danger: '#FF3B30',
  dangerBg: 'rgba(255, 59, 48, 0.19)',
  overlayDark: 'rgba(0, 0, 0, 0.5)',
} as const;

export const AppGradient = {
  colors: ['rgb(153, 202, 207)', 'rgb(241, 238, 230)'] as const,
  start: { x: 0.1, y: 0 },
  end: { x: 0.9, y: 1 },
};

export const FontFamily = {
  light: 'Changa_300Light',
  regular: 'Changa_400Regular',
  medium: 'Changa_500Medium',
  semiBold: 'Changa_600SemiBold',
  bold: 'Changa_700Bold',
} as const;

export const Radii = {
  sm: 6,
  md: 10,
  lg: 20,
  xl: 30,
  pill: 40,
  full: 999,
} as const;

export const Shadows = {
  card: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  elevatedCard: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.09,
    shadowRadius: 12,
    elevation: 5,
  },
  soft: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
} as const;
