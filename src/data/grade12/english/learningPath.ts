import type { LearningOutcome, LearningMisconception } from '@/types';

const modules = import.meta.glob('./modules/module*/index.ts', { eager: true });

export const g12EnglishOutcomes: LearningOutcome[] = Object.values(modules).flatMap(
  (mod: any) => mod.outcomes || []
);

export const g12EnglishMisconceptions: LearningMisconception[] = Object.values(modules).flatMap(
  (mod: any) => mod.misconceptions || []
);
