import type { CurriculumBundle } from '@/data/schema';
import { g12MathCurriculumSources } from './sources';
import { g12MathTextbookLessons } from './textbookMap';
import { g12MathOfficialRequirements } from './officialRequirements';
import { g12MathOutcomeManifest } from './outcomeManifest';

export { g12MathTextbookLessons };

export const g12MathCurriculum: CurriculumBundle = {
  sources: g12MathCurriculumSources,
  lessons: g12MathTextbookLessons,
  officialRequirements: g12MathOfficialRequirements,
  outcomeManifest: g12MathOutcomeManifest
};
