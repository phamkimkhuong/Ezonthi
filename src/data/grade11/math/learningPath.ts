import type { CourseModuleData } from '@/data/schema';

const modules = import.meta.glob<Record<string, unknown>>('./modules/module*/index.ts', { eager: true });

const getCourseModule = (mod: Record<string, unknown>): CourseModuleData | undefined =>
  Object.values(mod).find(
    (value): value is CourseModuleData =>
      value !== null &&
      typeof value === 'object' &&
      'manifest' in value &&
      Array.isArray((value as CourseModuleData).outcomes)
  );

const orderedModules = Object.entries(modules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, mod]) => ({ mod, courseModule: getCourseModule(mod) }));

export const g11MathOutcomes = orderedModules.flatMap(
  ({ mod, courseModule }) => courseModule?.outcomes ?? (Array.isArray(mod.outcomes) ? mod.outcomes : [])
);

export const g11MathMisconceptions = orderedModules.flatMap(
  ({ mod, courseModule }) => courseModule?.misconceptions ?? (Array.isArray(mod.misconceptions) ? mod.misconceptions : [])
);
