// English content. Arabic lives in ar.ts and must satisfy the same `Content` type.
// Items marked "draft" in the README were not readable in the Figma file and are
// clearly flagged in the UI (see siteConfig.showDraftNotices).

export interface TrainCard { title: string; skills?: string; value?: string }
export interface TrainPage { title: string; titleA: string; titleRed: string; titleB: string; cards: TrainCard[] }

export const en = {
  lang: "en",
  dir: "ltr",
  siteName: "Cambridge Middle East",
  legalName: "Cambridge Middle East Training & Consultations W.L.L",
  skip: "Skip to main content",
  draftNotice: "Draft content – to be confirmed",

  nav: {
    home: "Home",
    about: "About us",
    services: "Our services",
    partners: "Partners & Accreditations",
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
  },

  home: {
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
        text: "Individual counselling on programmes, universities and admission requirements in Germany, with support through the application process.",
      },
      {
        key: "training",
        title: "ADMINISTRATIVE TRAINING",
        text: "Professional training for individuals, companies and institutions, focused on practical administrative skills.",
      },
      {
        key: "languages",
        title: "LANGUAGE TRAINING",
        text: "Structured language programmes in English & German that prepare students and professionals for study, work and international environments.",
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
      { key: "cologne", label: "GERMANY – COLOGNE", text: "Guaranteed Admission in public universities" },
    ],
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
        "Cambridge Middle East provides study abroad counseling and application support to students and families exploring international higher education opportunities.",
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
        text: "To be a trusted guide for students and professionals in the Middle East who want to study, train and grow internationally.",
      },
      {
        title: "WHAT IS OUR MISSION?",
        text: "To give clear, honest and personalised guidance on education, language learning and professional development.",
      },
      {
        title: "HOW DO WE WORK?",
        text: "We begin with a one-to-one consultation, agree a plan with you and support each step until your goals are met.",
      },
    ],
    valuesTitle: "Our values",
    values: [
      { title: "Integrity", text: "We give honest advice, including when it is not what you hoped to hear." },
      { title: "Personal attention", text: "Every learner and every organisation has different needs." },
      { title: "Clarity", text: "Plain information on options, steps and requirements." },
      { title: "Respect", text: "For your time, your culture and your decisions." },
    ],
    advantagesTitle: "What you can expect",
    advantages: [
      "One-to-one counselling in English or Arabic",
      "A clear step-by-step process for study applications",
      "Language and professional training under one roof",
      "A Doha-based team available for in-person meetings",
    ],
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
    heroLink: "DETAILED BELOW (CLICKABLE)",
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
          text: "Selected study routes allow students to begin their academic studies in English while improving their German.",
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

  // Order matters: Arabic list must follow the same order. Descriptions are the text visible in the Figma cards (Figma clips them with an ellipsis).
  cities: [
    { key: "berlin", name: "Berlin", text: "A multicultural capital with a wide…" },
    { key: "bonn", name: "Bonn", text: "An international city with a welcoming s…" },
    { key: "bremen", name: "Bremen", text: "A historic port city offering a lively stu…" },
    { key: "cologne", name: "Cologne", text: "A popular student destination known…" },
    { key: "dresden", name: "Dresden", text: "A city combining historic architectur…" },
    { key: "dusseldorf", name: "Düsseldorf", text: "An international city with excellent tran…" },
    { key: "furth", name: "Fürth", text: "A quieter city with convenient access…" },
    { key: "geilenkirchen", name: "Geilenkirchen", text: "A smaller city suited to students who pr…" },
    { key: "gera", name: "Gera", text: "A more affordable alternative to large…" },
    { key: "hamburg", name: "Hamburg", text: "A major international city offering a dive…" },
    { key: "hamm", name: "Hamm", text: "A smaller city with a residential atmosp…" },
    { key: "heide", name: "Heide", text: "A small northern German town offer…" },
    { key: "heidelberg", name: "Heidelberg", text: "A historic academic city with an interna…" },
    { key: "karlsruhe", name: "Karlsruhe", text: "A student-friendly city known for tech…" },
    { key: "leipzig", name: "Leipzig", text: "A dynamic student city with a growing…" },
    { key: "leverkusen", name: "Leverkusen", text: "A well-connected city in the Rhine-R…" },
    { key: "munich", name: "Munich", text: "A major international destination with a…" },
    { key: "stuttgart", name: "Stuttgart", text: "An important center for engineering an…" },
    { key: "tubingen", name: "Tübingen", text: "A picturesque university town wit…" },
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
        "Cambridge Middle East provides **General English courses at all six CEFR levels**, from A1 (Beginner) to C2 (Proficient), following the Cambridge Interchange curriculum. The lessons cover grammar, vocabulary, speaking, listening, reading and writing, with opportunities to use English in practical situations.",
        "Before joining a course, each student takes a **FREE PLACEMENT TEST** to establish their current level and ensure they are placed in a suitable class. Lessons are delivered in small groups, combining explanations and language exercises with practical activities. Students who prefer individual instruction can also book private sessions. At the end of each level, an assessment measures their progress and helps determine whether they are ready to move to the next level.",
      ],
      programmesTitleA: "SPECIALIZED",
      programmesTitleGold: "ENGLISH PROGRAMS",
      programmesIntro:
        "Alongside General English, Cambridge Middle East offers the following programs for learners with specific language and professional development goals:",
      programmes: [
        { key: "conversational", title: "CONVERSATIONAL ENGLISH", text: "Develop speaking fluency, pronunciation and listening skills through guided discussion." },
        { key: "ieltsAcademic", title: "IELTS ACADEMIC PREPARATION", text: "Preparation for all four IELTS components: Listening, Reading, Writing and Speaking." },
        { key: "celta", title: "CELTA PREPARATION", text: "Preparation for candidates intending to undertake the Certificate in Teaching English to Speakers of Other Languages." },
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
        "Cambridge Middle East offers **German language courses from beginner (A1) to upper-intermediate (B2)**, following structured bilingual curricula. Each level builds on the previous one, developing speaking, listening, reading and writing alongside grammar, vocabulary and sentence structure. Lessons combine language instruction with practical exercises to help learners use German in everyday conversations and more formal academic or professional situations.",
        "Courses are suitable for students preparing to meet German language requirements for university admission, candidates working towards **Goethe-Zertifikat examinations** and individuals who wish to develop German language skills for work, study or personal purposes. Instruction is structured according to the learner's level, with progression assessed throughout the course.",
      ],
      instructorsTitleGold: "OUR",
      instructorsTitleWhite: "GERMAN INSTRUCTORS",
      instructorsText:
        "Our German teaching team consists of university graduates in German Language and Literature, with specialized pedagogical training from the Goethe-Institut's DLL (Deutsch Lehren Lernen) programs. They are trained in the delivery of bilingual German curricula from A1 to B2 and in preparing students for Goethe-Zertifikat examinations. Their teaching covers the language skills required at each level, including speaking, listening, reading, writing, grammar and vocabulary. The team's professional achievements also include Goethe-Institut recognition for teaching excellence and contributions to student workshops.",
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
    delivery: [
      { title: "INDIVIDUAL PROGRAMS", text: "Focused training in a specific professional or technical area." },
      { title: "COMBINED TRAINING PACKAGES", text: "A selection of related programs for departments or employee groups." },
      { title: "IN-HOUSE TRAINING", text: "Training sessions arranged for an organization's employees at an agreed location." },
      { title: "CUSTOMIZED CORPORATE PROGRAMS", text: "Course content and practical exercises adapted to the organization's operations and staff." },
    ],
    skillsLabel: "Key skills:",
    valueLabel: "Added value:",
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
          { title: "BUSINESS COMMUNICATION AND PROFESSIONAL WRITING", skills: "Workplace communication, professional email writing, report writing, business correspondence, written clarity and communication etiquette.", value: "Enables participants to communicate information accurately, write professional docume…" },
          { title: "TIME MANAGEMENT AND WORKPLACE PRODUCTIVITY" },
          { title: "TEAMWORK AND COLLABORATION", skills: "Team communication, collaborative problem-solving, role allocation, coordination, active listening and accountability.", value: "Improves coordination between colleagues, supports shared responsibility and helps teams work towards common objectives.…" },
          { title: "EMOTIONAL INTELLIGENCE IN THE WORKPLACE", skills: "Self-awareness, emotional regulation, empathy, interpersonal communication, relationship management and professional conduct.", value: "Helps participants manage workplace interactions, respond constructively to difficult situations and maintain effective professional relati…" },
          { title: "PROBLEM-SOLVING AND DECISION-MAKING", skills: "Problem identification, root-cause analysis, critical thinking, evaluation of alternatives, risk assessment and decision-making.", value: "Equips participants with a structured approach to workplace challenges and helps them make informed decisions. …" },
          { title: "CUSTOMER SERVICE EXCELLENCE", skills: "Customer communication, active listening, handling complaints, service recovery, customer needs assessment and professional interaction.", value: "Strengthens the quality and consistency of customer interactions and helps or…" },
        ],
      },
      "office-administration-digital-skills": {
        title: "OFFICE ADMINISTRATION AND DIGITAL SKILLS",
        titleA: "OFFICE ADMINISTRATION AND", titleRed: "DIGITAL SKILLS", titleB: "",
        cards: [
          { title: "OFFICE ADMINISTRATION AND EXECUTIVE SECRETARIAL SKILLS" },
          { title: "MICROSOFT EXCEL ESSENTIALS" },
          { title: "ADVANCED MICROSOFT EXCEL" },
          { title: "POWER BI AND BUSINESS REPORTING" },
          { title: "ARTIFICIAL INTELLIGENCE IN THE WORKPLACE" },
          { title: "DIGITAL OFFICE MANAGEMENT AND DOCUMENT CONTROL" },
        ],
      },
      "hr-business-operations": {
        title: "HUMAN RESOURCES AND BUSINESS OPERATIONS",
        titleA: "HUMAN RESOURCES AND BUSINESS", titleRed: "OPERATIONS", titleB: "",
        cards: [
          { title: "HUMAN RESOURCES MANAGEMENT" },
          { title: "RECRUITMENT AND SELECTION" },
          { title: "DIGITAL MARKETING" },
          { title: "SALES MANAGEMENT AND CUSTOMER RELATIONSHIP MANAGEMENT (CRM)" },
          { title: "BUSINESS OPERATIONS AND PROCESS IMPROVEMENT" },
          { title: "MARKETING STRATEGY AND BRAND MANAGEMENT" },
        ],
      },
      "leadership-management": {
        title: "LEADERSHIP AND MANAGEMENT",
        titleA: "", titleRed: "LEADERSHIP", titleB: "AND MANAGEMENT",
        cards: [
          { title: "LEADERSHIP AND TEAM MANAGEMENT" },
          { title: "NEGOTIATION, INFLUENCE AND CONFLICT RESOLUTION" },
          { title: "STRATEGIC THINKING AND DECISION-MAKING" },
          { title: "PERFORMANCE MANAGEMENT AND EFFECTIVE FEEDBACK" },
          { title: "CHANGE MANAGEMENT AND ORGANIZATIONAL ADAPTABILITY" },
          { title: "EFFECTIVE MEETING MANAGEMENT" },
        ],
      },
      "project-management-career-development": {
        title: "PROJECT MANAGEMENT AND CAREER DEVELOPMENT",
        titleA: "PROJECT MANAGEMENT AND CAREER", titleRed: "DEVELOPMENT", titleB: "",
        cards: [
          { title: "PROJECT MANAGEMENT FUNDAMENTALS" },
          { title: "ENTREPRENEURSHIP AND BUSINESS PLANNING" },
          { title: "PUBLIC SPEAKING AND PRESENTATION SKILLS" },
          { title: "CV WRITING AND JOB INTERVIEW TECHNIQUES" },
          { title: "TRAIN THE TRAINER" },
          { title: "CAREER READINESS AND PROFESSIONAL WORKPLACE ETIQUETTE" },
        ],
      },
    } as Record<string, TrainPage>,
  },

  partners: {
    heroTitle: "OUR PARTNERS AND ACCREDITATIONS",
    text: "Cambridge Middle East Training & Consultations W.L.L. has established partnerships and institutional relationships with universities, educational institutions and international training providers to expand the opportunities available to its students and clients. Through these collaborations, we facilitate access to university programs, language assessments, professional training and educational opportunities abroad. Our partnerships also support coordination with partner institutions and provide clients with direct access to relevant information, application procedures and available programs. We continue to build relationships with reputable institutions to broaden our service offerings and strengthen our educational and professional network.",
    logosLabel: "Partner and accreditation logos",
  },


  faq: {
    heroTitle: "FREQUENTLY ASKED QUESTIONS",
    subtitle: "Common questions about services, applications and courses.",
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
            q: "What does study abroad consultancy include?",
            a: "Support covers academic assessment, university and programme selection, application preparation and submission, the admission process, student visa application support and pre-departure arrangements.",
          },
          {
            q: "Do you guarantee admission?",
            a: "No. Admission and visa decisions are made by universities and the relevant authorities. We help you prepare the strongest and most complete application possible.",
          },
          {
            q: "Which country do you advise on?",
            a: "Our study abroad consultancy focuses on universities in Germany.",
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
      service: "How can we help you?",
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
    devNotice: "Development mode: no form endpoint is configured, so this enquiry was NOT sent.",
  },

  confirmation: {
    thanks: "Thanks",
    thanksGeneric: "Thank you!",
    booked: "Your appointment is booked.",
    body1: "Thank you for booking an education consultation with us.",
    body2: "In a short time, our academic advisor looks forward to speaking with you.",
    dateLabel: "Consultation date",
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
