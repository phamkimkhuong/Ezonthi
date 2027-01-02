/**
 * NGUỒN SỰ THẬT DUY NHẤT cho toàn bộ bảng màu & font Mobile (đồng bộ 1:1 với src/index.css trên Web).
 * Khi muốn đổi màu thương hiệu, màu môn học hoặc font, chỉ cần sửa duy nhất file này.
 */
const COLORS = {
  // Surfaces (Light paper aesthetic)
  background: '#f6f8fb',
  card: '#ffffff',
  secondary: '#eef2f7',
  muted: '#eef2f7',
  border: '#dce5f0',
  input: '#cbd5e1',

  // Typography
  foreground: '#0f172a',
  mutedForeground: '#526277',
  subtleForeground: '#64748b',

  // Brand & Actions
  primary: '#0b5cc4',
  primaryForeground: '#ffffff',
  brandInk: '#0a4696',
  accent: '#fff7ed',
  accentForeground: '#c2410c',
  brandAction: '#c2410c',
  brandLearning: '#047857',

  // Semantic Status
  info: '#0b5cc4',
  infoForeground: '#ffffff',
  success: '#047857',
  successForeground: '#ffffff',
  warning: '#b45309',
  warningForeground: '#ffffff',
  destructive: '#dc2626',
  destructiveForeground: '#ffffff',

  // Subject Tokens
  subjectMath: '#1d4ed8',
  subjectPhysics: '#0e7490',
  subjectChemistry: '#0f766e',
  subjectBiology: '#15803d',
  subjectHistory: '#a16207',
  subjectEnglish: '#c2410c',
};

const FONT_FAMILIES = {
  sans: 'IBMPlexSans_400Regular',
  sansMedium: 'IBMPlexSans_500Medium',
  sansSemiBold: 'IBMPlexSans_600SemiBold',
  sansBold: 'IBMPlexSans_700Bold',
  reading: 'SourceSerif4_400Regular',
  readingMedium: 'SourceSerif4_500Medium',
  readingSemiBold: 'SourceSerif4_600SemiBold',
  readingBold: 'SourceSerif4_700Bold',
};

module.exports = { COLORS, FONT_FAMILIES };
