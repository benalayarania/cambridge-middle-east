import ugBusiness from "../assets/images/programmes/business.webp";
import ugDual from "../assets/images/programmes/dual.webp";
import ugArts from "../assets/images/programmes/arts.webp";
import ugComputing from "../assets/images/programmes/computing.webp";
import ugHealth from "../assets/images/programmes/health.webp";
import ugPsychology from "../assets/images/programmes/psychology.webp";
// Postgraduate and MBA photos (CC0 / public domain, added Dec 2026; the Figma design had flat gold blocks here)
import pgBusiness from "../assets/images/programmes/pg-business.webp";
import pgArchitecture from "../assets/images/programmes/pg-architecture.webp";
import pgComputing from "../assets/images/programmes/pg-computing.webp";
import pgPartTime from "../assets/images/programmes/pg-part-time.webp";
import pgArts from "../assets/images/programmes/pg-arts.webp";
import pgHealth from "../assets/images/programmes/pg-health.webp";
import pgPsychology from "../assets/images/programmes/pg-psychology.webp";
import mbaExecutive from "../assets/images/programmes/mba-executive.webp";
import mbaGeneral from "../assets/images/programmes/mba-general.webp";
import mbaHealthcare from "../assets/images/programmes/mba-healthcare.webp";
import mbaHr from "../assets/images/programmes/mba-hr.webp";
import mbaMarketing from "../assets/images/programmes/mba-marketing.webp";
import mbaInternational120 from "../assets/images/programmes/mba-international-120.webp";
import mbaInternational60 from "../assets/images/programmes/mba-international-60.webp";
import type { Level } from "../lib/routes";

// Text data lives in programmeAreas.ts (no image imports, so the assistant's server can read it too); pictures are added here.
export * from "./programmeAreas";
export { ugPsychology, pgPsychology };

const photos: Record<string, string> = {
  "undergraduate:business-management-law": ugBusiness,
  "undergraduate:dual-study-specializations": ugDual,
  "undergraduate:arts-design-media-music": ugArts,
  "undergraduate:computing-engineering-architecture": ugComputing,
  "undergraduate:health-education-social-sciences": ugHealth,
  "postgraduate:business-management-finance-law": pgBusiness,
  "postgraduate:architecture-urban-development": pgArchitecture,
  "postgraduate:computing-data-science-technology": pgComputing,
  "postgraduate:part-time-specializations": pgPartTime,
  "postgraduate:arts-design-media-music": pgArts,
  "postgraduate:health-social-sciences": pgHealth,
};
/** One photo per MBA card, same order as mbaPrograms. */
export const mbaImages = [mbaExecutive, mbaGeneral, mbaHealthcare, mbaHr, mbaMarketing, mbaInternational120, mbaInternational60];
export const areaImage = (level: Level, slug: string): string | undefined => photos[`${level}:${slug}`];
