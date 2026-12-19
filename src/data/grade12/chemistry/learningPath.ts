const modules = import.meta.glob('./modules/module*/index.ts', { eager: true });

export const g12ChemistryOutcomes = Object.values(modules).flatMap(
  (mod: any) => mod.outcomes || []
);

export const g12ChemistryMisconceptions = Object.values(modules).flatMap(
  (mod: any) => mod.misconceptions || []
);
