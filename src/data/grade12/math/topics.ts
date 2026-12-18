import type { Topic } from '@/types';

const modules = import.meta.glob('./modules/module*/index.ts', { eager: true });

export const g12MathTopics: Topic[] = Object.values(modules).flatMap(
  (mod: any) => mod.topics || []
);
