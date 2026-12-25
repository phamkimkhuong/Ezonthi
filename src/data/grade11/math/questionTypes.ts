import type { QuestionType } from '@/types';
import type { CourseModuleData } from '@/data/schema';

const modules = import.meta.glob<Record<string, unknown>>('./modules/module*/index.ts', { eager: true });

const getCourseModule = (mod: Record<string, unknown>): CourseModuleData | undefined =>
  Object.values(mod).find(
    (value): value is CourseModuleData =>
      value !== null &&
      typeof value === 'object' &&
      'manifest' in value &&
      Array.isArray((value as CourseModuleData).questionTypes)
  );

export const g11MathQuestionTypes: QuestionType[] = Object.entries(modules)
  .sort(([a], [b]) => a.localeCompare(b))
  .flatMap(([, mod]) =>
    getCourseModule(mod)?.questionTypes ?? (Array.isArray(mod.questionTypes) ? (mod.questionTypes as QuestionType[]) : [])
  );
