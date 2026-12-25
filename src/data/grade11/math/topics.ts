import type { Topic } from '@/types';
import type { CourseModuleData } from '@/data/schema';

const modules = import.meta.glob<Record<string, unknown>>('./modules/module*/index.ts', { eager: true });

const getCourseModule = (mod: Record<string, unknown>): CourseModuleData | undefined =>
  Object.values(mod).find(
    (value): value is CourseModuleData =>
      value !== null &&
      typeof value === 'object' &&
      'manifest' in value &&
      Array.isArray((value as CourseModuleData).topics)
  );

export const g11MathTopics: Topic[] = Object.entries(modules)
  .sort(([a], [b]) => a.localeCompare(b))
  .flatMap(([, mod]) => getCourseModule(mod)?.topics ?? (Array.isArray(mod.topics) ? (mod.topics as Topic[]) : []))
  .sort((a, b) => a.orderIndex - b.orderIndex);
