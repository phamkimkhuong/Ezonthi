import type { CurriculumBundle } from '@/data/schema';
import { g12BiologyCurriculumSources } from './sources';
import { g12BiologyTextbookLessons } from './textbookMap';
import { g12BiologyOfficialRequirements } from './officialRequirements';
import { g12BiologyOutcomeManifest } from './outcomeManifest';

export { g12BiologyTextbookLessons };

export const g12BiologyCurriculum: CurriculumBundle = {
  sources: g12BiologyCurriculumSources,
  lessons: g12BiologyTextbookLessons,
  officialRequirements: g12BiologyOfficialRequirements,
  outcomeManifest: g12BiologyOutcomeManifest
};
