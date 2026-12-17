import ugBusiness from "../assets/images/programmes/business.webp";
import ugDual from "../assets/images/programmes/dual.webp";
import ugArts from "../assets/images/programmes/arts.webp";
import ugComputing from "../assets/images/programmes/computing.webp";
import ugHealth from "../assets/images/programmes/health.webp";
import ugPsychology from "../assets/images/programmes/psychology.webp";
import type { Level } from "../lib/routes";

// Text data lives in programmeAreas.ts (no image imports, so the assistant's server can read it too); pictures are added here.
export * from "./programmeAreas";
export { ugPsychology };

const photos: Record<string, string> = {
  "undergraduate:business-management-law": ugBusiness,
  "undergraduate:dual-study-specializations": ugDual,
  "undergraduate:arts-design-media-music": ugArts,
  "undergraduate:computing-engineering-architecture": ugComputing,
  "undergraduate:health-education-social-sciences": ugHealth,
};
export const areaImage = (level: Level, slug: string): string | undefined => photos[`${level}:${slug}`];
