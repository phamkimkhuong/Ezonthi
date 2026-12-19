import type { CurriculumBundle } from '@/data/schema';
import { g12PhysicsCurriculumSources } from './sources';
import { g12PhysicsTextbookLessons } from './textbookMap';
import { g12PhysicsOfficialRequirements } from './officialRequirements';
import { g12PhysicsOutcomeManifest } from './outcomeManifest';

export { g12PhysicsTextbookLessons };

export const g12PhysicsCurriculum: CurriculumBundle = {
  sources: g12PhysicsCurriculumSources,
  lessons: g12PhysicsTextbookLessons,
  officialRequirements: g12PhysicsOfficialRequirements,
  outcomeManifest: g12PhysicsOutcomeManifest
};
