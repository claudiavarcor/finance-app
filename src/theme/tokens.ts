export const colors = {
  // Primary brand greens (inspired by Acorns & Truebill)
  primary: '#2EAD4B',
  primaryDark: '#238A3B',
  primaryLight: '#E8F7EC',
  heroGreen: '#4BB543',

  // Backgrounds & surfaces
  background: '#F7FAF8',
  surface: '#FFFFFF',
  surfaceSecondary: '#F1F5F3',

  // Text
  textPrimary: '#1A2530',
  textSecondary: '#64748B',
  textMuted: '#94A3B8',
  textOnPrimary: '#FFFFFF',

  // Semantic
  success: '#2EAD4B',
  warning: '#F59E0B',
  danger: '#EF4444',
  info: '#38BDF8',

  // Borders & shadows
  border: '#E2E8F0',
  shadow: '#0F172A',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const radius = {
  sm: 8,
  md: 16,
  lg: 24,
  pill: 9999,
};

export const shadows = {
  card: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  floating: {
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
};
