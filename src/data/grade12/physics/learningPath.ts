const modules = import.meta.glob('./modules/module*/index.ts', { eager: true });

export const g12PhysicsOutcomes = Object.values(modules).flatMap(
  (mod: any) => mod.outcomes || []
);

export const g12PhysicsMisconceptions = Object.values(modules).flatMap(
  (mod: any) => mod.misconceptions || []
);
