import { physicsMidterm1Blueprint } from './midterm1';
import { physicsFinal1Blueprint } from './final1';
import { physicsMidterm2Blueprint } from './midterm2';
import { physicsFinal2Blueprint } from './final2';
import { physicsProvincialBlueprints } from '../provincial/blueprints';

export { physicsMidterm1Blueprint } from './midterm1';
export { physicsFinal1Blueprint } from './final1';
export { physicsMidterm2Blueprint } from './midterm2';
export { physicsFinal2Blueprint } from './final2';
export { physicsProvincialBlueprints } from '../provincial/blueprints';

export const g10PhysicsAssessmentBlueprints = [
  physicsMidterm1Blueprint,
  physicsFinal1Blueprint,
  physicsMidterm2Blueprint,
  physicsFinal2Blueprint,
  ...physicsProvincialBlueprints
];
