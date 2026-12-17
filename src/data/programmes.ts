import type { Level } from "../lib/routes";
import ugBusiness from "../assets/images/programmes/business.webp";
import ugDual from "../assets/images/programmes/dual.webp";
import ugArts from "../assets/images/programmes/arts.webp";
import ugComputing from "../assets/images/programmes/computing.webp";
import ugHealth from "../assets/images/programmes/health.webp";
import ugPsychology from "../assets/images/programmes/psychology.webp";

/** One subject entry; `sub` renders as the expandable bullet list from the Figma frames. */
export interface ProgrammeItem {
  label: string;
  sub?: string[];
}

export interface ProgrammeArea {
  level: Level;
  slug: string;
  image?: string;
  /** Subject names are published programme names (English / German) and are shown unchanged in both languages. */
  items: ProgrammeItem[];
}

const I = (label: string, sub?: string[]): ProgrammeItem => (sub ? { label, sub } : { label });

/**
 * Subject lists transcribed from the Figma frames 03.02.01.01–05 (undergraduate) and 03.02.02.01–06 (postgraduate).
 * Reading order = left column top to bottom, then right column top to bottom.
 */
export const programmeAreas: ProgrammeArea[] = [
  {
    level: "undergraduate",
    slug: "business-management-law",
    image: ugBusiness,
    items: [
      I("Global Hospitality Management"),
      I("Law, Economics and Governance"),
      I("Finance and Management"),
      I("Business & AI"),
      I("International Business Administration", [
        "Automotive Technology and Management",
        "Business Psychology",
        "Digital Marketing",
        "Finance and Accounting",
        "Healthcare Management",
        "Sports Management",
        "Supply Chain Management",
      ]),
      I("Business Psychology"),
      I("International Business"),
      I("General Management"),
    ],
  },
  {
    level: "undergraduate",
    slug: "dual-study-specializations",
    image: ugDual,
    items: [
      I("Specialization: Wirtschaftsingenieurwesen (Industrial Engineering)"),
      I("Specialization: Data Analytics"),
      I("Specialization: Hotelmanagement (Hotel Management)"),
      I("Specialization: Brand Management"),
      I("Specialization: Digital Marketing und E-Commerce (Digital Marketing and E-Commerce)"),
      I("Specialization: Finance und Controlling (Finance and Controlling)"),
      I("Specialization: Handelsmanagement (Retail Management)"),
      I("Specialization: International Management"),
    ],
  },
  {
    level: "undergraduate",
    slug: "arts-design-media-music",
    image: ugArts,
    items: [
      I("Advertising & Brand Design"),
      I("Audio Design"),
      I("Classical Music"),
      I("Communication Design"),
      I("Creative Industries Management"),
      I("Event Engineering"),
      I("Fashion Design"),
      I("Film & Motion Design"),
      I("Illustration"),
      I("Interior Design & Scenography"),
      I("Music Production"),
      I("Photography"),
      I("Popular Music"),
      I("Product Design", ["Car Design", "Industrial Design"]),
      I("User Experience Design and Content Creation"),
      I("Virtual Reality & Game Development", ["Game Art", "Game Design", "Virtual & Mixed Reality / Game Programming"]),
      I("Web Development"),
      I("World Music"),
    ],
  },
  {
    level: "undergraduate",
    slug: "computing-engineering-architecture",
    image: ugComputing,
    items: [
      I("Applied Artificial Intelligence"),
      I("Applied Mechatronic Systems"),
      I("Architecture", ["Medical Engineering"]),
      I("Biotechnology"),
      I("Business Engineering"),
      I("Climate Change Management & Engineering"),
      I("Computer Science"),
      I("Construction Management"),
      I("Electrical Engineering"),
      I("Mechanical Engineering"),
    ],
  },
  {
    level: "undergraduate",
    slug: "health-education-social-sciences",
    image: ugHealth,
    items: [
      I("Nursing"),
      I("Nutrition & Technology"),
      I("Occupational Therapy"),
      I("Physiotherapy"),
      I("Social Work"),
    ],
  },
  {
    level: "postgraduate",
    slug: "business-management-finance-law",
    items: [
      I("Artificial Intelligence (AI) in Business"),
      I("Digital Transformation Management"),
      I("Finance", ["Accounting and Reporting", "Financial Analytics", "Financial Technology / FinTech"]),
      I("Global Business and Leadership"),
      I("Hospitality Management and Leadership"),
      I("International Business and Leadership", ["Healthcare Management", "Sustainability Management"]),
      I("International Management", ["Creative Leadership", "Entrepreneurship and Intrapreneurship"]),
      I("Master of Laws: Law & Technology"),
      I("Supply Chain Management", ["Digital Supply Chain Management", "Sustainable Supply Chain Management"]),
      I("Sustainability and Circular Economy Management"),
      I("Business Psychology and Management"),
      I("Digital Marketing"),
      I("Global Finance"),
      I("Supply Chain & Logistics"),
      I("International Business & Management"),
      I("Strategy & Consulting"),
      I("Strategisches Management & Transformation (Strategic Management and Transformation)"),
      I("Wirtschaftspsychologie (Business Psychology)"),
      I("Business Development Management"),
      I("Digitales Projektmanagement (Digital Project Management)"),
      I("Strategic Management"),
      I("Management und Unternehmensführung (Management and Business Administration)"),
      I("Sales Management und Vertriebspsychologie (Sales Management and Sales Psychology)"),
      I("Pädagogik und Erwachsenenbildung (Education and Adult Learning)"),
    ],
  },
  {
    level: "postgraduate",
    slug: "architecture-urban-development",
    items: [I("Architecture: Design for the Built Environment"), I("Urbanism: Concepts for the Built Environment")],
  },
  {
    level: "postgraduate",
    slug: "computing-data-science-technology",
    items: [
      I("Applied Data Science and Artificial Intelligence", [
        "AI-Driven Bioinformatics & Life Sciences",
        "Business Analytics",
        "Creative AI & Media Analytics",
        "Supply Chain & Logistics Analytics",
      ]),
      I("Applied Computer Science"),
      I("Bioinformatics"),
      I("Business Transformation and Architecture"),
      I("Computer Science", ["Big Data and Artificial Intelligence", "Cyber Security"]),
      I("Digital Engineering"),
      I("Engineering and Sustainable Technology Management", [
        "Industry 4.0: Automation, Robotics & 3D Manufacturing",
        "Mobility and Automotive Industry",
        "Smart Building Technologies",
      ]),
      I("Engineering for Renewable Energy, Water and Waste Management"),
      I("Enterprise Architecture"),
      I("Health Informatics", [
        "Advanced AI & Data Analytics in Healthcare",
        "Advanced Health Information Systems",
        "Entrepreneurship & Digital Transformation",
      ]),
      I("Information Technology", ["Artificial Intelligence", "Blockchain Technology"]),
      I("International Business and Engineering"),
      I("Smart Energy"),
      I("Water Technology"),
    ],
  },
  {
    level: "postgraduate",
    slug: "part-time-specializations",
    items: [
      I("Specialization: Nachhaltigkeitsmanagement (Sustainability Management)"),
      I("Specialization: Business Technology"),
      I("Specialization: Logistik und Supply Chain Management (Logistics and Supply Chain Management)"),
    ],
  },
  {
    level: "postgraduate",
    slug: "arts-design-media-music",
    items: [
      I("Classical Music"),
      I("Film, Television and Digital Narratives"),
      I("Photography"),
      I("Social Design and Sustainable Innovation"),
      I("Strategic Design"),
      I("User Experience and Data-Driven Design"),
      I("World Music"),
    ],
  },
  {
    level: "postgraduate",
    slug: "health-social-sciences",
    items: [
      I("Dance Movement Therapy"),
      I("Digital Health – Data Analytics"),
      I("Dysphagia Management"),
      I("Music Therapy"),
      I("Nutrition"),
      I("Regulatory Affairs – Medical Devices"),
    ],
  },
];

/** MBA cards in the Figma catalogue (no detail frames exist for them). */
export const mbaPrograms = [
  "Executive MBA General Management",
  "General Management | MBA",
  "Healthcare Management | MBA",
  "Human Resource Management | MBA",
  "Marketing Intelligence | MBA",
  "International Management MBA – 120 ECTS",
  "International Management MBA – 60 ECTS",
];

export { ugPsychology };

export const areaKey = (level: Level, slug: string) => `${level}:${slug}`;
export const areasFor = (level: Level) => programmeAreas.filter((a) => a.level === level);
export const findArea = (level: Level, slug: string) => programmeAreas.find((a) => a.level === level && a.slug === slug);

export const trainingSlugs = [
  "business-workplace-skills",
  "office-administration-digital-skills",
  "hr-business-operations",
  "leadership-management",
  "project-management-career-development",
] as const;
