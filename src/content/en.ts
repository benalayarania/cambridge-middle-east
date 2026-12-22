// English content. Arabic lives in ar.ts and must satisfy the same `Content` type.
// Items marked "draft" in the README were not readable in the Figma file and are
// clearly flagged in the UI (see siteConfig.showDraftNotices).

export interface TrainCard { title: string; skills?: string; value?: string; audience?: string }
export interface TrainPage { title: string; titleA: string; titleRed: string; titleB: string; cards: TrainCard[] }

export type AboutExtra = {
  training: { titleA: string; titleRed: string; subtitle: string; intro: string[]; items: { title: string; text: string }[]; outro: string[]; cta1: string; cta2: string };
  language: {
    titleA: string; titleRed: string; subtitle: string; intro: string[];
    english: { title: string; paragraphs: string[] }; german: { title: string; paragraphs: string[] };
    cta1: string; cta2: string;
  };
  mission: { title: string; text: string };
  vision: { title: string; text: string };
  approach: { title: string; intro: string; items: { title: string; text: string }[] };
};

export const en = {
  lang: "en",
  dir: "ltr",
  siteName: "Cambridge Middle East",
  legalName: "Cambridge Middle East Training & Consultations W.L.L.",
  skip: "Skip to main content",
  draftNotice: "Draft content – to be confirmed",

  nav: {
    home: "Home",
    about: "About us",
    services: "Our services",
    partners: "Partners & Accreditations",
    destinations: "Destinations",
    faq: "FAQs",
    contact: "Contact us",
    menu: "Open menu",
    close: "Close menu",
    language: "Language",
    backToTop: "Back to top",
    loading: "Loading page…",
    main: "Main navigation",
  },
  serviceMenu: {
    overview: "All services",
    studyAbroad: "Study Abroad Consultancy",
    destinations: "Study Destinations",
    english: "English Language Courses",
    german: "German Language Courses",
    training: "Professional & Corporate Training",
  },
  buttons: {
    explore: "Explore services",
    contact: "Contact us",
    enquire: "Enquire Now",
    learnMore: "Learn more",
    viewAll: "View all destinations",
    back: "Back",
    submit: "Confirm",
    sending: "Sending…",
    close: "Close",
    requestConsult: "Request a consultation",
    viewSubjects: "View subjects",
    viewDetails: "View details",
    backHome: "Back to home",
    askUs: "Ask us a question",
  },
    carousel: { prev: "Previous destination", next: "Next destination", pause: "Pause automatic movement", play: "Resume automatic movement" },
  footer: {
    contactTitle: "Contact us",
    telephone: "Telephone:",
    requestA: "REQUEST A",
    consultation: "CONSULTATION",
    requestText: "Submit your enquiry and an advisor from Cambridge Middle East will contact you.",
    rights: "All Rights Reserved.",
    address: "Doha, Qatar",
    mapsOpen: "Open in Google Maps",
    mapsHint: "Tap to see the exact office location",
    mapsLabel: "Office location",
    legal: ["Terms", "Privacy", "Disclaimer"],
    quickLinks: "Explore",
    follow: "Follow us",
    followTitle: "Follow us",
    whatsappCommunity: "Join our WhatsApp Community",
    whatsappChat: "Chat with us on WhatsApp",
    social: { whatsapp: "WhatsApp Community Group", facebook: "Facebook", instagram: "Instagram", tiktok: "TikTok", linkedin: "LinkedIn", youtube: "YouTube" },
    opensNewTab: "(opens in a new tab)",
  },

  home: {
    /** Title tag and meta description from the client's "Home Page Content" document. */
    seoTitle: "Education Consultancy in Doha | German University Admission",
    seoDescription: "Education consultancy in Doha managing university selection, applications and visa preparation for Germany, providing German and English language courses to prepare students for their journey.",
    kicker: "Looking for a better future?",
    contactCta: "Contact us",
    titleA: "EDUCATION CONSULTANCY|IN DOHA FOR",
    titleGold: "ADMISSION",
    titleB: "TO GERMAN UNIVERSITIES",
    text: "Cambridge Middle East Training & Consultations W.L.L guides students and parents through every stage of admission to German universities: programme selection, application, visa preparation and language training.",
    cards: [
      {
        key: "studyAbroad",
        title: "STUDY ABROAD CONSULTANCY",
        text: "Individual counselling on programmes, universities and admission requirements in Germany, with support through application and visa preparation.",
      },
      {
        key: "training",
        title: "ADMINISTRATIVE TRAINING",
        text: "Professional training for individuals, companies and institutions, focused on practical administrative skills.",
      },
      {
        key: "languages",
        title: "LANGUAGE TRAINING",
        text: "Structured language programmes in English & German that prepare students and professionals for university admission, employment and international environments.",
      },
    ],
    destKickerA: "EXPLORE",
    destKickerGold: "STUDY",
    destKickerB: "DESTINATIONS",
    destSubtitle: "Discover countries, universities and study options",
    destText:
      "Germany offers internationally recognised universities and a wide range of academic programmes. We recommend options according to the student's academic profile, budget and language level.",
    destCards: [
      { key: "nrw", label: "GERMANY – NRW", text: "Guaranteed Admission in public universities" },
      { key: "berlin", label: "GERMANY – BERLIN", text: "Guaranteed Admission in public universities" },
      { key: "cologne", label: "GERMANY – COLOGNE", text: "Guaranteed Admission in public universities", alt: "Cologne Cathedral and Hohenzollern Bridge, Germany." },
    ],
    beginCta: "Contact Us to Begin",
    whyTitle: "Why choose Cambridge Middle East",
    whySubtitle: "Clear guidance, from the first conversation to departure.",
    why: [
      { title: "Individual counselling", text: "Advice built around your studies, goals and background, not a generic package." },
      { title: "Support at every stage", text: "From academic assessment to pre-departure arrangements, we stay with you." },
      { title: "English and Arabic", text: "Information and support available in both English and Arabic." },
      { title: "Based in Doha", text: "A local team you can meet, call or message before you commit." },
    ],
    featuresTitle: "Everything under one roof",
    features: [
      {
        key: "languages",
        title: "English and German Language Courses",
        text: "Build the language skills you need for university, exams and the workplace.",
        cta: "View language courses",
      },
      {
        key: "training",
        title: "Professional & Corporate Training",
        text: "Practical programmes for individuals, teams and organisations.",
        cta: "View training",
      },
    ],
    partnersTitle: "Partners & Accreditations",
    partnersText: "See the organisations and accreditations associated with Cambridge Middle East.",
    partnersCta: "View partners",
  },

  about: {
    /** Title tag from the client's "About us Page" document. */
    seoTitle: "About Cambridge Middle East | Education Consultancy Doha",
    heroTitle: "ABOUT CAMBRIDGE MIDDLE EAST",
    heroTitleA: "ABOUT",
    heroTitleGold: "CAMBRIDGE MIDDLE EAST",
    heroTitleB: "EDUCATION CONSULTANCY DOHA",
    heroText:
      "Cambridge Middle East Training & Consultations W.L.L. is an educational consultancy and training provider based in Doha, Qatar. It serves students, parents, professionals, companies and institutions through three services: counselling for admission to German universities, corporate and administrative training, and language courses in German and English, with registration for internationally recognized English examinations.",
    heroCta: "Explore services",
    tabs: [
      { key: "study", label: "Study Abroad Counselling and Application Support" },
      { key: "training", label: "Corporate and Professional Training" },
      { key: "language", label: "Language Training" },
    ] as { key: string; label: string }[],
    consult: {
      titleA: "CONSULTANCY",
      titleRed: "SERVICE",
      paragraphs: [
        "Cambridge Middle East provides study abroad counselling and application support to students and families exploring international higher education opportunities.",
        "The process begins with an individual assessment of the student's academic qualifications, preferred field of study, destination, and budget. Based on this assessment, CME helps identify suitable universities and academic programs, explains admission requirements, and provides information on tuition fees, application deadlines, and available study pathways.",
        "Through its international education network, CME connects students with universities and educational institutions and assists them throughout the application process. This includes guidance on preparing application documents, completing university applications, communicating with institutions, and following up on admission decisions.",
        "Once an offer is received, students can also receive guidance on the next steps, including understanding student visa procedures, preparing the required documentation, and arranging their application in accordance with the relevant embassy or immigration authority requirements.",
        "Our objective is to make international education more accessible by helping students make informed decisions and navigate each stage of their study abroad journey.",
      ] as string[],
      cta1: "Explore Study Destinations",
      cta2: "Book your free consultation",
    },
    cards: [
      {
        title: "WHAT IS OUR VISION?",
        text: "To establish Cambridge Middle East as a trusted name in education consultancy and professional training in Qatar, building lasting international relationships and contributing to a more skilled, globally connected community.",
      },
      {
        title: "WHAT IS OUR MISSION?",
        text: "To bridge the gap between ambition and opportunity by connecting students with international higher education, learners with language education, and organisations with professional training that advances their goals.",
      },
      {
        title: "HOW DO WE WORK?",
        text: "We begin by understanding the academic, professional or organisational requirements behind every enquiry. This allows us to identify relevant options rather than offer one-size-fits-all solutions.",
      },
    ],
    /** English-only blocks taken verbatim from Figma 02.01-02.03 (Arabic frame has none of them). */
    extra: {
      training: {
        titleA: "CORPORATE AND PROFESSIONAL",
        titleRed: "TRAINING",
        subtitle: "Training and development",
        intro: [
          "Cambridge Middle East supports individuals, companies, and institutions in identifying and accessing professional training and development opportunities that respond to their learning and workplace requirements.",
          "Our approach begins with understanding the organisation's objectives or the individual's professional development goals. Based on these needs, CME helps identify relevant training areas and suitable programs from its training portfolio and partner network.",
          "Our training portfolio covers a broad range of professional and administrative disciplines, including:",
        ],
        items: [
          { title: "BUSINESS AND MANAGEMENT", text: "Leadership, strategic management, business communication, negotiation, and decision-making." },
          { title: "OFFICE ADMINISTRATION", text: "Office management, executive secretarial skills, business correspondence, and document management." },
          { title: "DIGITAL AND IT SKILLS", text: "Microsoft Office, Excel, Power BI, digital productivity, and the use of AI tools in the workplace." },
          { title: "HUMAN RESOURCES", text: "Recruitment, talent management, performance evaluation, and HR administration." },
          { title: "MARKETING AND SALES", text: "Digital marketing, customer relationship management, sales techniques, and marketing strategy." },
          { title: "PROJECT MANAGEMENT", text: "Project planning, execution, monitoring, and risk management." },
          { title: "SPECIALISED PROFESSIONAL FIELDS", text: "Supply chain management, education, healthcare administration, occupational health and safety, hospitality, tourism, and other professional disciplines." },
        ],
        outro: [
          "Through collaborations with external training providers, including Cambridge Training College Britain (CTC Britain), CME can facilitate access to additional specialised training programs.",
          "Training opportunities can be explored by individuals seeking to strengthen their professional skills or by organisations looking for development solutions for their employees.",
        ],
        cta1: "Explore Training Programs",
        cta2: "Request Training Information",
      },
      language: {
        titleA: "LANGUAGE",
        titleRed: "TRAINING",
        subtitle: "Language training and examination support",
        intro: [
          "Cambridge Middle East supports learners seeking to develop their German and English language proficiency for academic, professional, and personal purposes.",
          "Whether preparing for university admission, pursuing international career opportunities, or working towards an internationally recognised language certificate, CME helps learners identify suitable learning pathways based on their current proficiency and objectives.",
        ],
        english: {
          title: "ENGLISH LANGUAGE",
          paragraphs: [
            "English language learning opportunities include General English, Conversational English, and preparation for internationally recognised English proficiency examinations including CELTA and IELTS.",
            "Through its affiliate registration arrangements with the British Council and Duolingo, CME also facilitates student registration for IELTS and the Duolingo English Test.",
            "Students planning to study abroad can receive guidance on identifying the appropriate examination based on the language requirements of their chosen university and academic program.",
          ],
        },
        german: {
          title: "GERMAN LANGUAGE",
          paragraphs: [
            "German language learning pathways cover different proficiency levels, from beginner to advanced, with a focus on developing the skills needed for higher education, employment, and everyday communication in German-speaking environments.",
            "For students planning to study in Germany, CME helps identify the language proficiency requirements of their selected institutions and provides guidance on the appropriate learning and examination pathway, including preparation for recognised German language examinations.",
          ],
        },
        cta1: "Enquire About Language Courses",
        cta2: "IELTS and Duolingo Registration",
      },
      mission: {
        title: "OUR MISSION",
        text: "To bridge the gap between ambition and opportunity by connecting students with international higher education, learners with language education, and organisations with professional training that advances their goals.",
      },
      vision: {
        title: "OUR VISION",
        text: "To establish Cambridge Middle East as a trusted name in education consultancy and professional training in Qatar, building lasting international relationships and contributing to a more skilled, globally connected community.",
      },
      approach: {
        title: "OUR APPROACH",
        intro: "",
        items: [
          { title: "Understanding Before Recommending", text: "We begin by understanding the academic, professional or organisational requirements behind every enquiry. This allows us to identify relevant options rather than offer one-size-fits-all solutions." },
          { title: "A Network Built on Relationships", text: "We develop partnerships with universities, educational institutions and training providers to connect our clients with established institutions and recognised learning pathways." },
          { title: "Information You Can Rely On", text: "We refer to official university admission criteria, examination requirements and training provider information, giving clients a clearer understanding of their available options." },
          { title: "Honest and Clear Communication", text: "We explain what our services cover, how each process works and what clients can expect, without making promises beyond our responsibility." },
        ],
      },
    } as AboutExtra | undefined,
    valuesTitle: "",
    values: [] as { title: string; text: string }[],
    advantagesTitle: "",
    advantages: [] as string[],
    speak: {
      title: "Speak with Our Team",
      text: "Whether you are considering a university degree abroad, looking to improve your German or English, or exploring training for your workforce, Cambridge Middle East is ready to discuss your next step.",
      cta1: "Contact Us",
      cta2: "Discover Our Services",
    },
    ctaTitle: "Ready to talk about your plans?",
    ctaText: "Explore our services or request a consultation with an advisor.",
  },

  services: {
    heroTitle: "OUR SERVICES",
    intro: "Study abroad guidance, language courses and professional training, all in one place.",
    cards: [
      {
        key: "studyAbroad",
        title: "Study Abroad Consultancy",
        text: "End-to-end guidance for admission to German universities.",
        points: [
          "Academic assessment and programme selection",
          "Application preparation and submission",
          "Visa application support and pre-departure arrangements",
        ],
      },
      {
        key: "training",
        title: "Administrative Training",
        text: "Practical professional training for individuals and organisations.",
        points: [
          "Programmes in business, office, HR and leadership skills",
          "Individual, in-house and customised corporate options",
          "Focus on skills you can apply at work",
        ],
      },
      {
        key: "english",
        title: "English Language Courses",
        text: "Structured English programmes for study, exams and work.",
        points: [
          "Specialised English programmes",
          "Support with English proficiency test registration",
          "Taught with a focus on practical communication",
        ],
      },
      {
        key: "german",
        title: "German Language Courses",
        text: "German language programmes for study and career plans in Germany.",
        points: [
          "Structured programmes from beginner level",
          "Preparation for life and study in Germany",
          "Guidance on the right level for your goals",
        ],
      },
    ],
    viewMore: "View more",
    overlayClose: "Close details",
    overlayCta: "Go to full page",
  },

  studyAbroad: {
    heroTitle: "STUDY ABROAD CONSULTANCY",
    heroTitleA: "STUDY ABROAD",
    heroGold: "CONSULTANCY",
    heroText: "Our services cover the practical requirements of applying to international universities.",
    heroLink: "SEE THE DETAILS BELOW",
    titleA: "STUDY",
    titleRed: "ABROAD",
    intro:
      "We provide study abroad consultancy in Qatar, guiding students who plan to pursue undergraduate or postgraduate studies abroad.",
    introBold: "Our support covers the following stages:",
    stages: [
      "Academic assessment",
      "University and programme selection",
      "University application preparation and submission",
      "Admission process",
      "Student visa application support",
      "Pre-departure arrangements",
    ],
    /** One description per stage, same order (client's "Study abroad consultancy" document). */
    stageText: [
      "We review students' academic certificates, transcripts, grades and educational backgrounds to determine their eligibility for higher education abroad. This assessment helps establish which study destinations and admission routes are suitable for their qualifications.",
      "Based on the student's academic profile, preferred destination, budget and interests, we identify suitable universities and degree programs. We provide details of admission requirements, required subjects and grades, language proficiency, tuition fees and application deadlines.",
      "We handle applications on behalf of students, including completing application forms, organizing and checking academic documents, preparing CVs and motivation letters where required, and submitting applications to the selected universities.",
      "We communicate with universities regarding submitted applications, follow up on their progress and handle requests for additional documents or information. We also keep students informed about application updates and admission decisions. Where entrance examinations or interviews are required, we explain the process and provide preparation guidance.",
      "Following admission, we guide students through the student visa application process. This includes explaining visa requirements, booking appointments, reviewing application forms, checking required documents and helping prepare supporting evidence for submission.",
      "We assist students with practical preparations for studying abroad, including accommodation searches, university tuition deposits, required payments and other arrangements related to starting their studies overseas.",
    ],
    notice: "Admission and visa decisions remain the responsibility of the relevant institutions and immigration authorities",
    destinationsCta: "Study Destinations in Germany",
    programmesCta: "Study Programs in Germany",
    destTitleA: "STUDY",
    destTitleRed: "DESTINATIONS",
    destTitleB: "IN GERMANY",
    destIntro:
      "Germany offers international students a variety of study environments, from major international cities and business centers to smaller university towns with a quieter pace of life. Through our study abroad services, students can explore opportunities across the following destinations:",
    chooseTitleA: "CHOOSING THE",
    chooseTitleRed: "RIGHT DESTINATION",
    chooseText:
      "When selecting a city, students should consider the location of their chosen program, tuition and living costs, accommodation availability, language requirements and transport connections. Program availability and admission conditions vary by institution and intake.",
    programmesTitle: "Study programmes",
    programmesIntro: "Browse subject areas at undergraduate and postgraduate level.",
    askCity: "Ask about {city}",
    cityMessage: "I would like information about studying in {city}.",
    cityPhotoAlt: "View of {city}, Germany",
    applicationTitle: "Application guidance and admission support",
    applicationText:
      "Your advisor helps you understand what each university asks for, prepare your documents and keep track of deadlines, so that your application is complete and on time.",
  },

  programmes: {
    heroTitle: "STUDY PROGRAMS IN GERMANY",
    levels: {
      undergraduate: {
        title: "Undergraduate Programs – Bachelor's Degrees",
        short: "Bachelor's degrees",
      },
      postgraduate: {
        title: "Postgraduate Programs – Master's Degrees",
        short: "Master's degrees",
      },
    },
    page: {
      titleA: "STUDY",
      titleRed: "PROGRAMS",
      titleB: "IN GERMANY",
      intro:
        "Germany offers international students opportunities to pursue higher education at both public and private institutions, with degree options across a wide range of academic disciplines. Through our institutional partnerships, Cambridge Middle East helps students identify suitable study pathways based on their academic qualifications, preferred field of study, language proficiency and future plans.",
      pathTitleA: "STUDY",
      pathTitleRed: "LANGUAGES AND PATHWAYS",
      pathIntro: "Depending on the institution and degree program, students can choose from three language pathways:",
      pathways: [
        {
          title: "ENGLISH-TAUGHT PROGRAMS",
          text: "Complete degree programs delivered in English, subject to the relevant academic and language admission requirements.",
        },
        {
          title: "GERMAN-TAUGHT PROGRAMS",
          text: "Degree programs delivered in German, requiring the level of German proficiency specified by the institution.",
        },
        {
          title: "ENGLISH-TO-GERMAN PATHWAYS",
          text: "Selected study routes allow students to begin their academic studies in English while improving their German proficiency, before transitioning to German-taught instruction during their studies.",
        },
      ],
      degreesTitleA: "AVAILABLE",
      degreesTitleRed: "DEGREE PROGRAMS",
      degreesText:
        "Our institutional partnerships provide access to undergraduate and postgraduate programs in fields including business and management, engineering, computer science, health sciences, psychology, architecture, design, media and the arts. The catalogue below presents degree options published by our private institutional partners. The availability of each program depends on the selected study location, language of instruction, study format, admission requirements and application cycle.",
      mbaTitle: "MBA PROGRAMS",
      explore: "Explore Programs",
      foundationTitleRed: "FOUNDATION AND PREPARATORY YEAR",
      foundationTitleB: "PROGRAMS",
      foundationText:
        "Students whose secondary school qualifications do not meet the direct entry requirements for a bachelor's degree in Germany may need to complete a foundation or preparatory year before starting university. Through our institutional partnerships, Cambridge Middle East provides access to structured preparatory programs for international students. These programs combine academic instruction with the language preparation required for the intended university pathway, helping students meet the conditions for undergraduate admission.",
      guaranteeTitleRed: "GUARANTEED DIRECT ADMISSION",
      guaranteeTitleB: "TO PUBLIC UNIVERSITIES",
      guarantee: [
        "Through our institutional partners, students who successfully complete the designated preparation pathway and meet its academic, language and examination requirements are guaranteed direct admission to a public university in Germany. This provides a defined progression route from preparatory studies to undergraduate education, rather than leaving students to independently seek admission after completing their preparation.",
        "Cambridge Middle East assesses students' eligibility, identifies the appropriate pathway, submits applications and coordinates with its partners throughout the process leading to university enrollment.",
        "Degree availability varies according to study location, language of instruction, entry qualifications and admission cycle. Our team reviews each student's academic profile and study preferences to identify suitable programs and explain the applicable admission requirements.",
      ],
    },
    psychology: "Psychology",
    areas: {
      "undergraduate:business-management-law": { title: "Business, Management and Law" },
      "undergraduate:dual-study-specializations": { title: "Dual-Study Options and Specializations" },
      "undergraduate:arts-design-media-music": { title: "Arts, Design, Media and Music" },
      "undergraduate:computing-engineering-architecture": { title: "Computing, Engineering and Architecture" },
      "undergraduate:health-education-social-sciences": { title: "Health, Education and Social Sciences" },
      "postgraduate:business-management-finance-law": { title: "Business, Management, Finance and Law" },
      "postgraduate:architecture-urban-development": { title: "Architecture and Urban Development" },
      "postgraduate:computing-data-science-technology": { title: "Computing, Data Science and Technology" },
      "postgraduate:part-time-specializations": { title: "Part-Time Specializations" },
      "postgraduate:arts-design-media-music": { title: "Arts, Design, Media and Music" },
      "postgraduate:health-social-sciences": { title: "Health and Social Sciences" },
    } as Record<string, { title: string }>,
    common: { expand: "Show sub-programs", noDetail: "Details on request" },
  },


  destinations: {
    heroTitle: "STUDY DESTINATIONS",
    titleA: "CHOOSE YOUR DESTINATION",
    titleB: "BEGIN YOUR NEXT CHAPTER",
    uniLabel: "UNIVERSITIES AVAILABLE",
    uniPending: "University list to be confirmed",
    nextDest: "Next destination",
    intro:
      "Germany offers international students a wide choice of cities and regions. Here are the destinations we advise on, with the studying options in each.",
    featured: [
      {
        key: "nrw",
        title: "North Rhine-Westphalia",
        text: "A densely populated region of large cities and university towns, including Cologne, Bonn, Düsseldorf and Aachen.",
      },
      {
        key: "berlin",
        title: "Berlin",
        text: "Germany's capital, with a broad range of universities, research institutes and a large international community.",
      },
      {
        key: "cologne",
        title: "Cologne",
        text: "A major city on the Rhine, known for its cathedral, its student life and its location in North Rhine-Westphalia.",
      },
    ],
    optionsTitle: "STUDY OPTIONS",
    optionsText:
      "Study options differ by city and university. Tell us your subject and level and we will help you find suitable programmes in your preferred destinations.",
    optionsCta: "Browse study programmes",
    allTitle: "More study cities in Germany",
    regionLabel: "Region",
  },

  // Order matters: Arabic list must follow the same order. Texts from the client's "Study abroad consultancy" document (Dec 2026).
  cities: [
    { key: "berlin", name: "Berlin", text: "A multicultural capital with a wide range of cultural activities, international communities and career opportunities." },
    { key: "bonn", name: "Bonn", text: "An international city with a welcoming student environment and access to cultural, academic and professional networks." },
    { key: "bremen", name: "Bremen", text: "A historic port city offering a lively student atmosphere and a relatively compact urban environment." },
    { key: "cologne", name: "Cologne", text: "A popular student destination known for its cultural diversity, active social life and strong transport connections." },
    { key: "dresden", name: "Dresden", text: "A city combining historic architecture with modern technology, research and cultural opportunities." },
    { key: "dusseldorf", name: "Düsseldorf", text: "An international city with excellent transport links, a diverse population and access to a major business region." },
    { key: "furth", name: "Fürth", text: "A quieter city with convenient access to Nuremberg and the wider metropolitan area." },
    { key: "geilenkirchen", name: "Geilenkirchen", text: "A smaller city suited to students who prefer a quieter residential setting and access to nearby towns." },
    { key: "gera", name: "Gera", text: "A more affordable alternative to larger German cities, with a calmer environment for student life." },
    { key: "hamburg", name: "Hamburg", text: "A major international city offering a diverse cultural scene, extensive transport connections and opportunities in several industries." },
    { key: "hamm", name: "Hamm", text: "A smaller city with a residential atmosphere and convenient rail connections to other parts of North Rhine-Westphalia." },
    { key: "heide", name: "Heide", text: "A small northern German town offering a peaceful setting for students who prefer life away from major urban centers." },
    { key: "heidelberg", name: "Heidelberg", text: "A historic academic city with an international atmosphere, attractive surroundings and a strong research culture." },
    { key: "karlsruhe", name: "Karlsruhe", text: "A student-friendly city known for technology and innovation, with good connections to other parts of southwestern Germany." },
    { key: "leipzig", name: "Leipzig", text: "A dynamic student city with a growing cultural scene, relatively relaxed urban atmosphere and diverse communities." },
    { key: "leverkusen", name: "Leverkusen", text: "A well-connected city in the Rhine-Ruhr region, offering access to nearby commercial centers and larger neighboring cities." },
    { key: "munich", name: "Munich", text: "A major international destination with a high standard of living, extensive cultural opportunities and a strong employment market." },
    { key: "stuttgart", name: "Stuttgart", text: "An important center for engineering and technology, with access to professional opportunities and surrounding towns." },
    { key: "tubingen", name: "Tübingen", text: "A picturesque university town with a close-knit student community and a strong academic atmosphere." },
  ],

  languages: {
    heroTitle: "ENGLISH AND GERMAN LANGUAGE COURSES",
    intro:
      "Language skills open doors to university, exams and careers. Choose the language you need and speak to us about the right programme and level.",
    english: {
      title: "English Language Courses",
      text: "Structured English programmes for study, exams and the workplace.",
    },
    german: {
      title: "German Language Courses",
      text: "German programmes for students and professionals planning to study or work in Germany.",
    },
    benefitsTitle: "Learning benefits",
    benefits: [
      "Structured programmes with clear progression",
      "A focus on practical communication",
      "Preparation for study, exams and work",
      "Guidance on the right level for your goals",
    ],
    audienceTitle: "Who the courses are for",
    audience: [
      "Students planning to study in Germany or in English",
      "Professionals who need language skills at work",
      "Anyone preparing for a language proficiency test",
    ],
    infoTitle: "Course information",
    infoText:
      "Course formats, schedules and fees depend on the programme and level. Contact us for current details and to register your interest.",
    ctaTitle: "Register your interest",
    ctaText: "Speak to an advisor about the right course for you.",
    page: {
      titleA: "ENGLISH AND GERMAN",
      titleRed: "LANGUAGE COURSES",
      intro:
        "CME offers English and German language courses in Doha for learners preparing for academic study, language examinations, professional communication or personal development.",
      tabEnglish: "English Language Course",
      tabGerman: "German Language Course",
      icons: ["Speak German", "Learn Grammar", "Improve Listening", "Build Fluency"],
    },
    englishPage: {
      heroTitle: "ENGLISH AND GERMAN LANGUAGE COURSES",
      paragraphs: [
        "CME provides **General English courses at all six CEFR levels**, from A1 (Beginner) to C2 (Proficient), following the Cambridge Interchange curriculum. The lessons cover grammar, vocabulary, speaking, listening, reading and writing, with opportunities to use English in practical situations.",
        "Before joining a course, each student takes a **FREE PLACEMENT TEST** to establish their current level and ensure they are placed in a suitable class. Lessons are delivered in small groups, combining explanations and language exercises with practical activities. Students who prefer individual instruction can also book private sessions. At the end of each level, an assessment measures their progress and helps determine whether they are ready to move to the next level.",
      ],
      programmesTitleA: "SPECIALIZED",
      programmesTitleGold: "ENGLISH PROGRAMS",
      programmesIntro:
        "Alongside General English, Cambridge Middle East offers the following programs for learners with specific language and professional development goals:",
      programmes: [
        { key: "conversational", title: "CONVERSATIONAL ENGLISH", text: "Develop speaking fluency, pronunciation and listening skills through guided discussions, interactive exercises and everyday communication scenarios." },
        { key: "ieltsAcademic", title: "IELTS ACADEMIC PREPARATION", text: "Preparation for all four IELTS components (Listening, Reading, Writing and Speaking), with practice in examination question types, task requirements and test-taking techniques." },
        { key: "celta", title: "CELTA PREPARATION", text: "Preparation for candidates intending to undertake the Certificate in Teaching English to Speakers of Other Languages (CELTA). The course covers teaching methodology, lesson planning and classroom practice. Cambridge Middle East provides preparation only; registration, assessment and certification are handled by an authorized CELTA provider." },
      ],
      instructorsTitleA: "OUR ENGLISH",
      instructorsTitleRed: "INSTRUCTORS",
      instructorsText:
        "Our English teaching team comprises university graduates in English Language and Literature, with CELTA certification. Their areas of specialization include English language instruction and communicative language development, delivered through General English and Conversational English courses at different proficiency levels, as well as IELTS Academic preparation. Their instructional approach combines structured language teaching, practical exercises, guided communication and targeted examination practice, in line with the objectives of each program.",
      testsTitleA: "ENGLISH PROFICIENCY",
      testsTitleRed: "TEST REGISTRATION",
      testsText:
        "Through our partnerships with the British Council and Duolingo, we aim to make registration for internationally recognized English proficiency tests more accessible to students applying for academic programs abroad.",
      tests: [
        {
          key: "ielts",
          lead: "IELTS",
          text: "Through our registration partnership with the British Council, we assist candidates in booking IELTS examinations. IELTS offers Academic and General Training formats, with results widely used for university admission, professional registration and migration purposes. Candidates can select the test format that meets the requirements of their intended institution or destination.",
        },
        {
          key: "duolingo",
          lead: "Duolingo English Test",
          text: "Through our Duolingo membership, we facilitate registration for the Duolingo English Test, an online English proficiency assessment that can be taken remotely. Its computer-adaptive format assesses reading, writing, listening and speaking, and its results can be shared electronically with institutions that accept the test. It offers a flexible assessment option for students applying to universities internationally.",
        },
      ],
      testsNote:
        "Our role is to guide candidates through the registration process. Test administration, assessment and the issuance of results remain the responsibility of the respective providers.",
    },
    germanPage: {
      heroTitle: "ENGLISH AND GERMAN LANGUAGE COURSES",
      paragraphs: [
        "Cambridge Middle East offers **German language courses from beginner (A1) to upper-intermediate (B2)**, following structured inlingua curricula. Each level builds on the previous one, developing speaking, listening, reading and writing alongside grammar, vocabulary and sentence structure. Lessons combine language instruction with practical exercises to help learners use German in everyday conversations and more formal academic or professional situations.",
        "Courses are suitable for students preparing to meet German language requirements for university admission, candidates working towards **Goethe-Zertifikat examinations** and individuals who wish to develop German language skills for work, study or personal purposes. Instruction is structured according to the learner's level, with progression assessed throughout the course.",
      ],
      instructorsTitleGold: "OUR",
      instructorsTitleWhite: "GERMAN INSTRUCTORS",
      instructorsText:
        "Our German teaching team consists of university graduates in German Language and Literature, with specialized pedagogical training through the Goethe-Institut's DLL (Deutsch Lehren Lernen) programs. They are trained in the delivery of bilingual German curricula from A1 to B2 and in preparing students for Goethe-Zertifikat examinations. Their teaching covers the language skills required at each level, including speaking, listening, reading, writing, grammar and vocabulary. The team's professional achievements also include Goethe-Institut recognition for teaching excellence and contributions to student workshops.",
    },
  },

  training: {
    heroTitle: "PROFESSIONAL AND CORPORATE TRAINING",
    heroA: "PROFESSIONAL AND CORPORATE",
    heroRed: "TRAINING",
    paragraphs: [
      "Our company offers a portfolio of **30 professional training programs** covering business communication, office administration, digital tools, human resources, leadership, project management and career development. Each program focuses on practical workplace competencies that participants can apply in their current roles or future careers.",
      "Training is available to **individuals and corporate groups.** Programs can be arranged according to participants' professional responsibilities, existing skills and organizational training objectives.",
    ],
    explore: "Explore the Courses",
    deliveryTitleA: "CORPORATE",
    deliveryTitleRed: "TRAINING DELIVERY",
    deliveryText:
      "Corporate training can be arranged for individual departments or mixed employee groups, depending on the organization's requirements. Before delivery, the training objectives, participant profiles and expected outcomes can be discussed to identify the most relevant programs.",
    requestLabel: "Organizations can request:",
    deliveryOutro: "For course details, schedules and corporate training proposals, contact Cambridge Middle East.",
    delivery: [
      { title: "INDIVIDUAL PROGRAMS", text: "Focused training in a specific professional or technical area." },
      { title: "COMBINED TRAINING PACKAGES", text: "A selection of related programs for departments or employee groups." },
      { title: "IN-HOUSE TRAINING", text: "Training sessions arranged for an organization's employees at an agreed location." },
      { title: "CUSTOMIZED CORPORATE PROGRAMS", text: "Course content and practical exercises adapted to the organization's operations, staff responsibilities and training priorities." },
    ],
    skillsLabel: "Key skills:",
    valueLabel: "Added value:",
    audienceLabel: "Designed for:",
    back: "Back",
    cardsPending: "Course details to be supplied.",
    common: {
      ctaTitle: "Talk to us about this programme",
      ctaText: "Tell us about your team or your goals and we will suggest the right format.",
    },
    items: {
      "business-workplace-skills": {
        title: "BUSINESS AND WORKPLACE SKILL",
        titleA: "BUSINESS AND WORKPLACE", titleRed: "SKILL", titleB: "",
        cards: [
          { title: "BUSINESS COMMUNICATION AND PROFESSIONAL WRITING", skills: "Workplace communication, professional email writing, report writing, business correspondence, written clarity and communication etiquette.", value: "Enables participants to communicate information accurately, write professional documents and handle routine business correspondence more effectively.", audience: "Administrative staff, office employees, team members, fresh graduates and professionals in client-facing roles." },
          { title: "TIME MANAGEMENT AND WORKPLACE PRODUCTIVITY", skills: "Task prioritization, workload planning, goal setting, deadline management, scheduling and productivity techniques.", value: "Helps participants organize competing responsibilities, reduce avoidable delays and manage their working time more effectively.", audience: "Employees, supervisors, administrative professionals, team leaders and managers." },
          { title: "TEAMWORK AND COLLABORATION", skills: "Team communication, collaborative problem-solving, role allocation, coordination, active listening and accountability.", value: "Improves coordination between colleagues, supports shared responsibility and helps teams work towards common objectives.", audience: "Employees, project teams, supervisors and professionals working in collaborative environments." },
          { title: "EMOTIONAL INTELLIGENCE IN THE WORKPLACE", skills: "Self-awareness, emotional regulation, empathy, interpersonal communication, relationship management and professional conduct.", value: "Helps participants manage workplace interactions, respond constructively to difficult situations and maintain effective professional relationships.", audience: "Employees, supervisors, customer-facing staff, team leaders and managers." },
          { title: "PROBLEM-SOLVING AND DECISION-MAKING", skills: "Problem identification, root-cause analysis, critical thinking, evaluation of alternatives, risk assessment and decision-making.", value: "Equips participants with a structured approach to workplace challenges and helps them make informed decisions.", audience: "Professionals, supervisors, department coordinators, team leaders and managers." },
          { title: "CUSTOMER SERVICE EXCELLENCE", skills: "Customer communication, active listening, handling complaints, service recovery, customer needs assessment and professional interaction.", value: "Strengthens the quality and consistency of customer interactions and helps organizations improve service delivery and customer satisfaction.", audience: "Customer service representatives, receptionists, sales staff, front-office employees and service managers." },
        ],
      },
      "office-administration-digital-skills": {
        title: "OFFICE ADMINISTRATION AND DIGITAL SKILLS",
        titleA: "OFFICE ADMINISTRATION AND", titleRed: "DIGITAL SKILLS", titleB: "",
        cards: [
          { title: "OFFICE ADMINISTRATION AND EXECUTIVE SECRETARIAL SKILLS", skills: "Office coordination, document management, appointment scheduling, meeting arrangements, correspondence, filing and administrative procedures.", value: "Improves the organization of daily office operations and prepares participants to handle administrative responsibilities efficiently.", audience: "Administrative assistants, secretaries, office coordinators, executive assistants and aspiring administrative professionals." },
          { title: "MICROSOFT EXCEL ESSENTIALS", skills: "Spreadsheet creation, data entry, formatting, basic formulas, functions, sorting, filtering and simple charts.", value: "Enables participants to organize information, perform routine calculations and prepare clear spreadsheets for everyday business tasks.", audience: "Beginners, administrative staff, office employees, students and professionals who use spreadsheets in their work." },
          { title: "ADVANCED MICROSOFT EXCEL", skills: "Advanced formulas, lookup functions, conditional formatting, PivotTables, data validation, data analysis and spreadsheet automation techniques.", value: "Helps participants process larger datasets, automate repetitive calculations and produce more detailed business reports.", audience: "Finance and accounting staff, analysts, administrators, reporting officers and Excel users with basic working knowledge." },
          { title: "POWER BI AND BUSINESS REPORTING", skills: "Data importing, data transformation, data modelling, report development, dashboard creation, data visualization and interpreting business indicators.", value: "Enables participants to turn business data into visual reports that support performance monitoring and management decisions.", audience: "Business analysts, reporting officers, managers, finance professionals and employees responsible for monitoring performance." },
          { title: "ARTIFICIAL INTELLIGENCE IN THE WORKPLACE", skills: "Using AI productivity tools, prompt writing, document drafting, information summarization, content generation, research assistance and responsible AI use.", value: "Introduces practical ways to use AI tools for routine work, improve task efficiency and support content and information management while considering accuracy and data privacy.", audience: "Administrative professionals, managers, educators, business owners, marketing staff and employees interested in workplace AI applications." },
          { title: "DIGITAL OFFICE MANAGEMENT AND DOCUMENT CONTROL", skills: "Electronic filing, document classification, version control, records management, digital collaboration tools and information organization.", value: "Helps organizations maintain accessible, organized and traceable records while reducing time spent searching for documents.", audience: "Office administrators, document controllers, executive assistants, records officers and administrative teams." },
        ],
      },
      "hr-business-operations": {
        title: "HUMAN RESOURCES AND BUSINESS OPERATIONS",
        titleA: "HUMAN RESOURCES AND BUSINESS", titleRed: "OPERATIONS", titleB: "",
        cards: [
          { title: "HUMAN RESOURCES MANAGEMENT", skills: "HR functions, workforce planning, employee records, HR policies, employee relations, performance administration and HR procedures.", value: "Provides a practical understanding of core HR operations and the administrative processes that support effective workforce management.", audience: "HR assistants, HR officers, administrative professionals, supervisors and individuals pursuing an HR career." },
          { title: "RECRUITMENT AND SELECTION", skills: "Job description preparation, candidate sourcing, CV screening, interview planning, competency-based interviewing and candidate evaluation.", value: "Helps participants structure recruitment activities and assess applicants against job requirements more consistently.", audience: "HR professionals, recruitment officers, hiring managers, business owners and department heads." },
          { title: "DIGITAL MARKETING", skills: "Digital marketing planning, audience targeting, social media marketing, content strategy, search engine optimization (SEO), online advertising and campaign performance measurement.", value: "Develops the ability to plan and assess digital campaigns, reach relevant audiences and measure marketing results.", audience: "Marketing professionals, social media coordinators, entrepreneurs, business owners and communication teams." },
          { title: "SALES MANAGEMENT AND CUSTOMER RELATIONSHIP MANAGEMENT (CRM)", skills: "Sales planning, lead management, customer profiling, sales pipeline monitoring, CRM systems, sales reporting and customer retention.", value: "Helps participants organize sales activities, maintain customer records and monitor opportunities throughout the sales process.", audience: "Sales representatives, account managers, business development officers, sales supervisors and entrepreneurs." },
          { title: "BUSINESS OPERATIONS AND PROCESS IMPROVEMENT", skills: "Business process mapping, workflow analysis, operational planning, resource coordination, performance monitoring and process improvement.", value: "Helps participants identify operational inefficiencies, improve workflows and coordinate routine business activities.", audience: "Operations officers, department coordinators, supervisors, business owners and operations managers." },
          { title: "MARKETING STRATEGY AND BRAND MANAGEMENT", skills: "Market research, competitor analysis, customer segmentation, brand positioning, marketing objectives, campaign planning and brand communication.", value: "Helps participants connect marketing activities with business objectives and maintain consistent brand positioning across communication channels.", audience: "Marketing officers, brand coordinators, entrepreneurs, business development professionals and marketing managers." },
        ],
      },
      "leadership-management": {
        title: "LEADERSHIP AND MANAGEMENT",
        titleA: "", titleRed: "LEADERSHIP", titleB: "AND MANAGEMENT",
        cards: [
          { title: "LEADERSHIP AND TEAM MANAGEMENT", skills: "Leadership styles, delegation, team coordination, motivation, accountability, communication and team performance monitoring.", value: "Prepares participants to manage team responsibilities, guide employees and maintain focus on departmental objectives.", audience: "Team leaders, supervisors, department heads, managers and professionals preparing for leadership roles." },
          { title: "NEGOTIATION, INFLUENCE AND CONFLICT RESOLUTION", skills: "Negotiation planning, persuasive communication, stakeholder management, conflict analysis, mediation techniques and reaching agreements.", value: "Helps participants handle disagreements, negotiate professional arrangements and manage challenging workplace discussions constructively.", audience: "Managers, supervisors, HR professionals, sales representatives, procurement staff and business development teams." },
          { title: "STRATEGIC THINKING AND DECISION-MAKING", skills: "Strategic analysis, objective setting, business environment assessment, scenario planning, risk evaluation and decision frameworks.", value: "Develops the ability to assess business challenges, evaluate opportunities and contribute to longer-term organizational planning.", audience: "Senior professionals, department heads, business owners, managers and emerging leaders." },
          { title: "PERFORMANCE MANAGEMENT AND EFFECTIVE FEEDBACK", skills: "Performance objectives, key performance indicators (KPIs), performance reviews, feedback techniques, performance monitoring and development planning.", value: "Helps managers evaluate employee performance, communicate expectations and identify areas for improvement and professional development.", audience: "HR professionals, line managers, supervisors, team leaders and department heads." },
          { title: "CHANGE MANAGEMENT AND ORGANIZATIONAL ADAPTABILITY", skills: "Change planning, stakeholder communication, resistance management, employee engagement, transition planning and monitoring implementation.", value: "Helps managers guide teams through organizational changes and address practical challenges during implementation.", audience: "Managers, HR professionals, project managers, department heads and organizational development teams." },
          { title: "EFFECTIVE MEETING MANAGEMENT", skills: "Meeting planning, agenda preparation, time management, facilitation, discussion management, minute-taking and action-point follow-up.", value: "Improves meeting structure, keeps discussions focused and ensures decisions and assigned responsibilities are documented.", audience: "Executive assistants, secretaries, administrative staff, project coordinators, supervisors and managers." },
        ],
      },
      "project-management-career-development": {
        title: "PROJECT MANAGEMENT AND CAREER DEVELOPMENT",
        titleA: "PROJECT MANAGEMENT AND CAREER", titleRed: "DEVELOPMENT", titleB: "",
        cards: [
          { title: "PROJECT MANAGEMENT FUNDAMENTALS", skills: "Project planning, scope definition, scheduling, resource allocation, budgeting fundamentals, risk identification and progress monitoring.", value: "Gives participants a structured approach to organizing project activities, tracking progress and managing resources against agreed objectives.", audience: "Project coordinators, team leaders, administrators, supervisors, entrepreneurs and professionals involved in project work." },
          { title: "ENTREPRENEURSHIP AND BUSINESS PLANNING", skills: "Business idea evaluation, market research, customer identification, business model development, financial planning, marketing strategy and business plan preparation.", value: "Helps aspiring entrepreneurs assess business opportunities and prepare a structured plan before launching or developing a venture.", audience: "Aspiring entrepreneurs, startup founders, small business owners, freelancers and professionals planning a business venture." },
          { title: "PUBLIC SPEAKING AND PRESENTATION SKILLS", skills: "Presentation planning, speech structure, audience engagement, verbal communication, visual presentation, voice control and handling questions.", value: "Builds participants' ability to present information clearly and communicate ideas confidently in professional settings.", audience: "Students, graduates, trainers, sales professionals, managers and employees who deliver presentations." },
          { title: "CV WRITING AND JOB INTERVIEW TECHNIQUES", skills: "CV structuring, achievement-based writing, tailoring applications to job descriptions, interview preparation, answering competency-based questions and professional self-presentation.", value: "Helps job seekers prepare relevant application documents and approach recruitment interviews with a clearer understanding of employer expectations.", audience: "University students, fresh graduates, job seekers, career changers and professionals seeking new opportunities." },
          { title: "TRAIN THE TRAINER", skills: "Training needs analysis, learning objectives, session planning, instructional techniques, learner engagement, assessment methods and training evaluation.", value: "Prepares participants to design and deliver structured training sessions and assess whether learning objectives have been achieved.", audience: "Aspiring trainers, in-house trainers, HR and learning and development professionals, supervisors and subject-matter specialists." },
          { title: "CAREER READINESS AND PROFESSIONAL WORKPLACE ETIQUETTE", skills: "Workplace conduct, professional communication, business etiquette, workplace adaptability, teamwork, personal responsibility and professional networking.", value: "Helps participants understand employer expectations and prepare for the practical and interpersonal demands of entering or progressing in the workplace.", audience: "University students, fresh graduates, interns, entry-level employees and individuals returning to employment." },
        ],
      },
    } as Record<string, TrainPage>,
  },

  partners: {
    heroTitle: "OUR PARTNERS AND ACCREDITATIONS",
    text: "Cambridge Middle East Training & Consultations W.L.L. has established partnerships and institutional relationships with universities, educational institutions and international training providers to expand the opportunities available to its students and clients. Through these collaborations, we facilitate access to university programs, language assessments, professional training and educational opportunities abroad. Our partnerships also support coordination with partner institutions and provide clients with direct access to relevant information, application procedures and available programs. We continue to build relationships with reputable institutions to broaden our service offerings and strengthen our educational and professional network.",
    logosLabel: "Partner and accreditation logos",
    becomeTitle: "Become Our Partner",
    emailLabel: "Email",
    phoneLabel: "Phone",
  },


  faq: {
    heroTitle: "FREQUENTLY ASKED QUESTIONS",
    subtitle: "Common questions about services, applications and courses.",
    studyHeading: "Studying in Germany",
    categories: [
      {
        name: "Our services",
        items: [
          {
            q: "Which services does Cambridge Middle East offer?",
            a: "We offer study abroad consultancy for admission to German universities, English and German language courses, and professional and corporate training.",
          },
          { q: "Where are you based?", a: "Our office is in Doha, Qatar." },
          {
            q: "How do I request a consultation?",
            a: "Use the consultation form on our Contact page. An advisor will get in touch after receiving your request.",
          },
        ],
      },
      {
        name: "Study abroad",
        items: [
          {
            q: "Can I study in Germany with a Qatari high school diploma?",
            a: "Yes. Students holding a Qatari high school qualification can pursue higher education in Germany, depending on their diploma type, academic results and subjects studied. Cambridge Middle East reviews each student's qualifications against the relevant admission requirements, determines their eligibility and identifies suitable options, including direct university entry or a foundation and preparatory year where necessary.",
          },
          {
            q: "Can I study in Germany without speaking German?",
            a: "Yes. Germany offers degree programs taught entirely in English, allowing students to apply without prior German proficiency if they meet the academic and English-language requirements. Cambridge Middle East identifies suitable English-taught programs and explains the language requirements for each option. For students interested in studying in German, we also provide guidance on German-language preparation and available English-to-German study pathways.",
          },
          {
            q: "What is a foundation or preparatory year?",
            a: "A foundation or preparatory year is intended for students whose secondary school qualifications do not meet the direct entry requirements for undergraduate studies in Germany. Cambridge Middle East evaluates whether this pathway is necessary and identifies suitable preparation options based on the student's academic background, intended degree and language proficiency. We also explain the progression requirements before the student applies.",
          },
          {
            q: "Can a preparatory year lead to guaranteed admission to a public university?",
            a: "Yes. Through our institutional partnerships, Cambridge Middle East offers access to a designated foundation and preparatory pathway that guarantees direct admission to a public university in Germany, provided students successfully complete the preparation program and meet the agreed academic, language and examination requirements. We assess eligibility, explain the progression conditions and coordinate the application process through our partners.",
          },
          {
            q: "What is the difference between public and private universities in Germany?",
            a: "Public and private universities differ in tuition fees, admission requirements, available programs and study arrangements. Public universities generally have lower tuition costs, although semester contributions and living expenses still apply. Private universities charge tuition fees that vary by institution and degree program. Cambridge Middle East helps students compare suitable options according to their academic qualifications, preferred field of study and budget before deciding where to apply.",
          },
          {
            q: "Are all degree programs available in English?",
            a: "No. The language of instruction depends on the individual degree program. Some are delivered entirely in English, while others require German proficiency. Cambridge Middle East checks the available language options and admission requirements for the programs under consideration, helping students select a study route that matches their current language level and academic plans.",
          },
          {
            q: "What documents do I need to apply to a German university?",
            a: "Document requirements vary according to the institution, program and applicant's educational background. Common requirements include:\n• Passport copy\n• High school certificate or previous degree\n• Academic transcripts\n• CV or résumé, where required\n• Proof of language proficiency\n• Motivation letter, where required\nSome programs may also require entrance examinations, interviews, portfolios, certified translations or other supporting documents. Cambridge Middle East reviews the applicable requirements, prepares the necessary application documents and checks the file before submission.",
          },
          {
            q: "How much does it cost to study and live in Germany?",
            a: "The total cost depends on the institution, degree program, study location and accommodation arrangements. Students should consider tuition fees, semester contributions where applicable, accommodation, health insurance, food, transportation and personal expenses. Cambridge Middle East provides guidance on tuition fees and expected living costs, helping students compare study options and identify pathways that are consistent with their available budget.",
          },
          {
            q: "Does Cambridge Middle East handle university applications?",
            a: "Yes. We manage the university application process on behalf of students. This includes identifying suitable programs, completing application forms, preparing academic documents, CVs and motivation letters where required, submitting applications through the relevant channels and following up with institutions. Students are kept informed of application progress and any additional requirements.",
          },
          {
            q: "Does university admission guarantee a German student visa?",
            a: "No. University admission and visa approval are separate procedures. Cambridge Middle East provides visa support that includes appointment booking, document preparation, application review and the organization of relevant supporting evidence. We guarantee a thorough review and strengthening of each student's visa file, addressing potential weaknesses and maximizing their chances of receiving visa approval. The final decision rests with the German authorities.",
          },
          {
            q: "Can international students work while studying in Germany?",
            a: "International students may work alongside their studies, subject to the conditions of their residence permit and the employment regulations in force in Germany. As part of our study-abroad guidance, Cambridge Middle East helps students understand the importance of checking the applicable work conditions and planning their employment commitments around their studies.",
          },
          {
            q: "Does Cambridge Middle East assist with accommodation?",
            a: "Yes. Cambridge Middle East assists students in searching for suitable accommodation according to their study location, budget and expected arrival date. We provide guidance on available housing options, rental arrangements and the practical considerations students should review before committing to accommodation.",
          },
          {
            q: "Can Cambridge Middle East assist with the entire study-abroad process?",
            a: "Yes. Cambridge Middle East provides support from the initial academic assessment through to the student's preparation for departure. Our services include study pathway selection, university applications and follow-up, admission guidance, visa appointment arrangements, visa-file preparation, tuition payment guidance and accommodation assistance. We coordinate the relevant steps according to each student's qualifications, chosen program and individual requirements.",
          },
        ],
      },
      {
        name: "Language courses",
        items: [
          { q: "Which languages can I study?", a: "We offer English and German language courses." },
          {
            q: "Can you help me register for an English test?",
            a: "Yes. We can help with registration for tests such as IELTS and the Duolingo English Test. Ask our team for current options.",
          },
        ],
      },
      {
        name: "Training",
        items: [
          {
            q: "Can training be arranged for my company?",
            a: "Yes. Corporate training can be delivered as individual programmes, corporate packages, in-house training or customised programmes.",
          },
          {
            q: "Which topics are covered?",
            a: "Our programmes cover business and workplace skills, office administration and digital skills, HR and business operations, leadership and management, and project management and career development.",
          },
        ],
      },
    ],
    moreTitle: "Do you have more questions?",
    submit: "Submit Questions",
    moreText: "Send us your question and an advisor will get back to you.",
    ctaTitle: "HAVE QUESTIONS ABOUT STUDYING IN GERMANY?",
    ctaLead: "Leave your question in the comments below or",
    ctaPlaceholder: "Write a question.",
    ctaButton: "Book your free consultation",
    ctaTail: "with Cambridge Middle East. We'll be happy to guide you through your study options and application process.",
  },

  contact: {
    heroTitle: "ENQUIRY FORM",
    title: "Request a consultation",
    subtitle: "We will contact you as soon as possible.",
    infoTitle: "Get in touch",
    heroGold: "CONTACT",
    heroWhite: "CAMBRIDGE MIDDLE EAST TRAINING & CONSULTATIONS",
    heroText:
      "Have a question or need guidance about our services? Get in touch with Cambridge Middle East. Complete the enquiry form below, and our team will contact you to discuss your needs and the appropriate next steps.",
    sendA: "SEND US",
    sendRed: "AN ENQUIRY",
    sendText: "Please provide your contact details and select the service you are interested in.",
    infoA: "CONTACT",
    infoGold: "INFORMATION",
    infoText: "Our team will be happy to answer your questions and provide further information about our services.",
    emailLabel: "Email :",
    phoneLabel: "Phone/ WhatsApp :",
    form: {
      fullName: "Full Name",
      fullNamePlaceholder: "Enter Full Name",
      phone: "Phone Number",
      email: "Email address",
      service: "Area of Interest",
      servicePlaceholder: "Select a service",
      services: {
        training: "Training Program",
        languages: "Language Courses",
        studyAbroad: "Study Abroad Program",
        other: "Other",
      },
      date: "Preferred consultation date",
      message: "Message",
      messagePlaceholder: "Tell us briefly how we can help",
      optional: "optional",
    },
    errors: {
      fullName: "Please enter your full name.",
      phone: "Please enter a valid phone number.",
      email: "Please enter a valid email address.",
      service: "Please select a service.",
      date: "Please choose a date that is today or later.",
      summary: "Please correct the highlighted fields.",
      notConfigured:
        "Online submission has not been set up on this website yet, so your request was not sent. Please contact us directly.",
      failed: "We could not send your request. Please try again or contact us directly.",
    },
    manual: {
      title: "Online sending is not available yet",
      text: "Your request is ready. Send it to our team in one step, by WhatsApp or by email:",
      whatsapp: "Send on WhatsApp",
      email: "Send by email",
      note: "Your WhatsApp or email app opens with the request filled in. It is only sent when you press send there.",
      heading: "Consultation request – Cambridge Middle East website",
    },
    devNotice: "Development mode: no form endpoint is configured, so this enquiry was NOT sent.",
  },

  confirmation: {
    thanks: "Thanks",
    thanksGeneric: "Thank you!",
    booked: "Your request has been received.",
    body1: "Thank you for requesting an education consultation with us.",
    body2: "Our academic advisor will contact you shortly to confirm the details.",
    dateLabel: "Preferred date",
    dateNone: "To be agreed with your advisor",
    close: "Close",
    devNotice: "Development mode: no form endpoint is configured, so this enquiry was NOT sent.",
  },

  notFound: {
    title: "Page not found",
    text: "The page you are looking for does not exist or has moved.",
  },
};

export type Content = typeof en;
