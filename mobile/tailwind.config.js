const { COLORS, FONT_FAMILIES } = require('./constants/themePalette');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        background: COLORS.background,
        foreground: COLORS.foreground,
        card: {
          DEFAULT: COLORS.card,
          foreground: COLORS.foreground,
        },
        secondary: {
          DEFAULT: COLORS.secondary,
          foreground: COLORS.foreground,
        },
        muted: {
          DEFAULT: COLORS.muted,
          foreground: COLORS.mutedForeground,
        },
        primary: {
          DEFAULT: COLORS.primary,
          foreground: COLORS.primaryForeground,
          ink: COLORS.brandInk,
        },
        accent: {
          DEFAULT: COLORS.accent,
          foreground: COLORS.accentForeground,
        },
        info: {
          DEFAULT: COLORS.info,
          foreground: COLORS.infoForeground,
        },
        success: {
          DEFAULT: COLORS.success,
          foreground: COLORS.successForeground,
        },
        warning: {
          DEFAULT: COLORS.warning,
          foreground: COLORS.warningForeground,
        },
        destructive: {
          DEFAULT: COLORS.destructive,
          foreground: COLORS.destructiveForeground,
        },
        border: COLORS.border,
        input: COLORS.input,
        brand: {
          ink: COLORS.brandInk,
          action: COLORS.brandAction,
          learning: COLORS.brandLearning,
          paper: COLORS.background,
          line: COLORS.border,
        },
        subject: {
          math: COLORS.subjectMath,
          physics: COLORS.subjectPhysics,
          chemistry: COLORS.subjectChemistry,
          biology: COLORS.subjectBiology,
          history: COLORS.subjectHistory,
          english: COLORS.subjectEnglish,
        },
      },
      fontFamily: {
        sans: [FONT_FAMILIES.sans],
        medium: [FONT_FAMILIES.sansMedium],
        semibold: [FONT_FAMILIES.sansSemiBold],
        bold: [FONT_FAMILIES.sansBold],
        reading: [FONT_FAMILIES.reading],
        'reading-medium': [FONT_FAMILIES.readingMedium],
        'reading-semibold': [FONT_FAMILIES.readingSemiBold],
        'reading-bold': [FONT_FAMILIES.readingBold],
      },
    },
  },
  plugins: [],
};
