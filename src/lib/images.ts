import skyline from "../assets/images/doha-skyline.webp";
import skyline640 from "../assets/images/doha-skyline-640.webp";
import berlin from "../assets/images/berlin.webp";
import berlin640 from "../assets/images/berlin-640.webp";
import celebration from "../assets/images/graduate-celebration.webp";
import celebration640 from "../assets/images/graduate-celebration-640.webp";
import cologne from "../assets/images/cologne.webp";
import cologne640 from "../assets/images/cologne-640.webp";
import plane from "../assets/images/plane-only.webp";
import portrait from "../assets/images/graduate-portrait.webp";
import portrait640 from "../assets/images/graduate-portrait-640.webp";
import gradRed from "../assets/images/graduate-red.webp";
import gradRed640 from "../assets/images/graduate-red-640.webp";
import nrw from "../assets/images/nrw.webp";
import nrw640 from "../assets/images/nrw-640.webp";
import aboutStudents from "../assets/images/about-students.webp";
import aboutConsultant from "../assets/images/about-consultant.webp";
import city_berlin_city from "../assets/images/cities/berlin-city.webp";
import city_bonn from "../assets/images/cities/bonn.webp";
import city_bremen from "../assets/images/cities/bremen.webp";
import city_cologne_city from "../assets/images/cities/cologne-city.webp";
import city_dresden from "../assets/images/cities/dresden.webp";
import city_dusseldorf from "../assets/images/cities/dusseldorf.webp";
import city_furth from "../assets/images/cities/furth.webp";
import city_geilenkirchen from "../assets/images/cities/geilenkirchen.webp";
import city_gera from "../assets/images/cities/gera.webp";
import city_hamburg from "../assets/images/cities/hamburg.webp";
import city_hamm from "../assets/images/cities/hamm.webp";
import city_heide from "../assets/images/cities/heide.webp";
import city_heidelberg from "../assets/images/cities/heidelberg.webp";
import city_karlsruhe from "../assets/images/cities/karlsruhe.webp";
import city_leipzig from "../assets/images/cities/leipzig.webp";
import city_leverkusen from "../assets/images/cities/leverkusen.webp";
import city_munich from "../assets/images/cities/munich.webp";
import city_stuttgart from "../assets/images/cities/stuttgart.webp";
import city_tubingen from "../assets/images/cities/tubingen.webp";
import bannerGraduates from "../assets/images/banner-graduates.webp";
import bannerGlobe from "../assets/images/banner-globe.webp";
import langConversational from "../assets/images/lang/conversational.webp";
import langIeltsAcademic from "../assets/images/lang/ielts-academic.webp";
import langCelta from "../assets/images/lang/celta.webp";
import langBannerEn from "../assets/images/lang/banner-english.webp";
import langBannerDe from "../assets/images/lang/banner-german.webp";
import logoIelts from "../assets/images/lang/logo-ielts.webp";
import logoDuolingo from "../assets/images/lang/logo-duolingo.webp";
import trainCardBusiness from "../assets/images/training/card-business.webp";
import trainCardTablet from "../assets/images/training/card-tablet.webp";
import trainCardHands from "../assets/images/training/card-hands.webp";
import trainCardColleagues from "../assets/images/training/card-colleagues.webp";
import trainCardMan from "../assets/images/training/card-businessman.webp";
import trainCardCafe from "../assets/images/training/card-cafe.webp";
import trainHubOffice from "../assets/images/training/hub-office.webp";
import trainHubBusiness from "../assets/images/training/hub-business.webp";
import trainHubHr from "../assets/images/training/hub-hr.webp";
import trainHubLeadership from "../assets/images/training/hub-leadership.webp";
import trainHubProject from "../assets/images/training/hub-project.webp";
import heroGraduate from "../assets/images/hero-graduate.webp";
import heroGraduate900 from "../assets/images/hero-graduate-900.webp";

export const img = { skyline, berlin, celebration, cologne, plane, portrait, gradRed, nrw, heroGraduate, aboutStudents, aboutConsultant };
export { heroGraduate900 };
export const destImage: Record<string, string> = { nrw, berlin, cologne };
export const serviceImage: Record<string, string> = {
  studyAbroad: celebration,
  training: skyline,
  english: portrait,
  german: berlin,
  languages: portrait,
};

/** Intrinsic size and a small variant per photo, so the browser reserves space (no layout shift) and phones download the light file. */
const meta = new Map<string, { size: [number, number]; small?: [string, number] }>([
  [skyline, { size: [805, 381], small: [skyline640, 640] }],
  [berlin, { size: [767, 575], small: [berlin640, 640] }],
  [celebration, { size: [1600, 914], small: [celebration640, 640] }],
  [cologne, { size: [990, 554], small: [cologne640, 640] }],
  [plane, { size: [420, 237] }],
  [portrait, { size: [1280, 731], small: [portrait640, 640] }],
  [gradRed, { size: [1600, 1066], small: [gradRed640, 640] }],
  [langConversational, { size: [856, 546] }],
  [langIeltsAcademic, { size: [858, 572] }],
  [langCelta, { size: [858, 568] }],
  [langBannerEn, { size: [1280, 480] }],
  [langBannerDe, { size: [1280, 480] }],
  [trainCardBusiness, { size: [1158, 767] }],
  [trainHubOffice, { size: [686, 457] }],
  [trainHubBusiness, { size: [1157, 771] }],
  [trainHubHr, { size: [343, 229] }],
  [trainHubLeadership, { size: [306, 204] }],
  [trainHubProject, { size: [1158, 772] }],
  [nrw, { size: [1400, 882], small: [nrw640, 640] }],
  [aboutStudents, { size: [1258, 800] }],
  [aboutConsultant, { size: [679, 452] }],
  [heroGraduate, { size: [1600, 1066], small: [heroGraduate900, 900] }],
]);

/** Spread onto an <img>: width, height, srcSet and a sensible default `sizes` (override with sizes="100vw" for full-bleed photos). */
export const wh = (src: string) => {
  const m = meta.get(src);
  if (!m) return {};
  return {
    width: m.size[0],
    height: m.size[1],
    ...(m.small ? { srcSet: `${m.small[0]} ${m.small[1]}w, ${src} ${m.size[0]}w`, sizes: "(max-width: 700px) 100vw, 600px" } : {}),
  };
};

/** City card photos: the first ten are the original Figma photographs; the others are public-domain / CC0 photos (no credit required). */
export const cityImages: Record<string, string> = {
  berlin: city_berlin_city,
  bonn: city_bonn,
  bremen: city_bremen,
  cologne: city_cologne_city,
  dresden: city_dresden,
  dusseldorf: city_dusseldorf,
  furth: city_furth,
  geilenkirchen: city_geilenkirchen,
  gera: city_gera,
  hamburg: city_hamburg,
  hamm: city_hamm,
  heide: city_heide,
  heidelberg: city_heidelberg,
  karlsruhe: city_karlsruhe,
  leipzig: city_leipzig,
  leverkusen: city_leverkusen,
  munich: city_munich,
  stuttgart: city_stuttgart,
  tubingen: city_tubingen,
};
/**
 * The only two photos on the site whose licence requires a credit (no public-domain photo of these towns was found).
 * Shown as a small line on the photo itself. Replace the photo with your own and delete the entry to remove it.
 */
export const cityPhotoCredits: Record<string, { text: string; href: string }> = {
  hamm: { text: "Photo: Greeny69, CC BY-SA 3.0", href: "https://commons.wikimedia.org/wiki/File:Marktplatz_Hamm.jpg" },
  heide: { text: "Photo: RaumplanungTV, CC BY 4.0", href: "https://commons.wikimedia.org/wiki/File:Georgsbrunnen_mit_J%C3%BCrgenkirche_in_Heide.jpg" },
};
export const banner = { graduates: bannerGraduates, globe: bannerGlobe };

export const lang = { conversational: langConversational, ieltsAcademic: langIeltsAcademic, celta: langCelta, bannerEn: langBannerEn, bannerDe: langBannerDe, logoIelts, logoDuolingo };

/** Photos for the training pages (Figma originals). Card photos repeat in the same order on every training sub-page, as in the design. */
export const trainingCards = [trainCardBusiness, trainCardTablet, trainCardHands, trainCardColleagues, trainCardMan, trainCardCafe];
export const trainingHub: Record<string, string> = {
  "business-workplace-skills": trainHubBusiness,
  "office-administration-digital-skills": trainHubOffice,
  "hr-business-operations": trainHubHr,
  "leadership-management": trainHubLeadership,
  "project-management-career-development": trainHubProject,
};
