import type { Question } from '@/types';
import type { CourseModuleData } from '@/data/schema';
import { normalizeMath11PracticeModules } from './practiceChoiceNormalizer';

const modules = import.meta.glob<Record<string, unknown>>('./modules/module*/index.ts', { eager: true });

const courseModules: CourseModuleData[] = Object.entries(modules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, mod]) =>
    Object.values(mod).find(
      (value): value is CourseModuleData =>
        value !== null &&
        typeof value === 'object' &&
        'manifest' in value &&
        Array.isArray((value as CourseModuleData).practiceQuestions)
    )
  )
  .filter((value): value is CourseModuleData => Boolean(value));

export const g11MathQuestions: Question[] = normalizeMath11PracticeModules(courseModules).flatMap(
  module => module.practiceQuestions
);
