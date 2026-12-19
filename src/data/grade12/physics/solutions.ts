import type { Solution } from '@/types';

const modules = import.meta.glob('./modules/module*/index.ts', { eager: true });

export const g12PhysicsSolutions: Solution[] = Object.values(modules).flatMap(
  (mod: any) => mod.solutions || []
);
