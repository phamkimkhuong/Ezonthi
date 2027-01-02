import { COLORS, FONT_FAMILIES } from './themePalette';

/**
 * Single Source of Truth cho Design Tokens Mobile (Light Paper Theme — đồng bộ với Web src/index.css).
 * Khi đổi màu hoặc font, sửa trực tiếp tại mobile/constants/themePalette.js.
 */
export const THEME_COLORS = {
  background: COLORS.background,
  card: COLORS.card,
  cardLight: COLORS.secondary,
  secondary: COLORS.secondary,
  muted: COLORS.muted,
  border: COLORS.border,
  borderLight: COLORS.input,
  input: COLORS.input,

  primary: COLORS.primary,
  primaryHover: COLORS.brandInk,
  brandInk: COLORS.brandInk,
  primaryLight: '#3b82f6',
  primaryForeground: COLORS.primaryForeground,

  accent: COLORS.accent,
  accentForeground: COLORS.accentForeground,
  brandAction: COLORS.brandAction,
  brandLearning: COLORS.brandLearning,

  success: COLORS.success,
  successLight: '#10b981',
  warning: COLORS.warning,
  warningLight: '#d97706',
  danger: COLORS.destructive,
  dangerLight: '#ef4444',
  info: COLORS.info,

  textPrimary: COLORS.foreground,
  textSecondary: COLORS.mutedForeground,
  textMuted: COLORS.subtleForeground,

  subjects: {
    math: COLORS.subjectMath,
    physics: COLORS.subjectPhysics,
    chemistry: COLORS.subjectChemistry,
    biology: COLORS.subjectBiology,
    history: COLORS.subjectHistory,
    english: COLORS.subjectEnglish,
  },
} as const;

export const THEME_FONTS = FONT_FAMILIES;

export function getSubjectColor(subjectId?: string): string {
  switch (subjectId) {
    case 'math':
      return THEME_COLORS.subjects.math;
    case 'physics':
      return THEME_COLORS.subjects.physics;
    case 'chemistry':
      return THEME_COLORS.subjects.chemistry;
    case 'biology':
      return THEME_COLORS.subjects.biology;
    case 'history':
      return THEME_COLORS.subjects.history;
    case 'english':
      return THEME_COLORS.subjects.english;
    default:
      return THEME_COLORS.primary;
  }
}
