// Centralized data exports for the portfolio website
export * from './assets';
export * from './education';
export * from './experience';
export * from './projects';
export * from './skills';

// Re-export commonly used types and interfaces
export type { AssetMapping } from './assets';
export type { Skill } from './skills';

// Re-export main data arrays for convenience  
export { EDUCATION_DATA, CERTIFICATIONS_DATA } from './education';
export { SKILLS_DATA, SKILLS_FOR_CAROUSEL } from './skills';
export { PROJECTS_DATA } from './projects';