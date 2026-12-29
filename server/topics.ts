/**
 * Conversational answers for the questions visitors ask most, in English and Arabic.
 * Every fact comes from the site's own content (src/content, src/data, contactInfo); lists are read from there, so they stay in step.
 * Questions that none of these cover go to the passage search in answer.ts.
 */
import { en, type Content } from "../src/content/en";
import { ar } from "../src/content/ar";
import { contactInfo } from "../src/lib/contactInfo";
import { R, STUDY_DESTINATIONS } from "../src/lib/routes";
import { areasFor, areaKey } from "../src/data/programmeAreas";
import { contactLines, S } from "./i18n";

export type TopicLang = "en" | "ar";
export interface TopicAnswer { id: string; answer: string; page: string; mode?: "notfound" }

const content: Record<TopicLang, Content> = { en, ar };
const link = (path: string, l: TopicLang) => (l === "ar" ? `/ar${path}` : path);
const bullets = (items: string[]) => items.map((x) => `- ${x}`).join("\n");
const cities = (l: TopicLang) => content[l].cities.map((c) => c.name).join(l === "ar" ? "، " : ", ");
const areas = (l: TopicLang, level: "undergraduate" | "postgraduate") => areasFor(level).map((a) => content[l].programmes.areas[areaKey(a.level, a.slug)].title);
const trainingAreas = (l: TopicLang) => Object.values(content[l].training.items).map((i) => {
  const t = i.title.replace(/\|/g, " ").replace(/\s+/g, " ").trim();
  return /[A-Z]{3}/.test(t) ? t.toLowerCase().replace(/\bskill$/, "skills").replace(/^./, (c) => c.toUpperCase()) : t;
});

const GERMANY = /german|deutsch|ألماني|الماني/i;
const OTHER_COUNTRY = /\b(canada|usa|u\.s\.|united states|america|uk|united kingdom|britain|england|ireland|france|turkey|türkiye|malaysia|australia|italy|spain|netherlands|holland|austria|switzerland|poland|hungary|china|japan|russia|cyprus|sweden|new zealand)\b|كندا|أمريكا|امريكا|الولايات المتحدة|بريطانيا|إنجلترا|انجلترا|المملكة المتحدة|أيرلندا|فرنسا|تركيا|ماليزيا|أستراليا|استراليا|إيطاليا|ايطاليا|إسبانيا|اسبانيا|هولندا|النمسا|سويسرا|بولندا|المجر|الصين|اليابان|روسيا|قبرص|السويد/i;
const STUDY = /stud(y|ies|ying)|universit|degree|bachelor|master|abroad|admission|destination|دراسة|الدراسة|أدرس|ادرس|جامع|بكالوريوس|ماجستير|قبول/i;
const OTHER_LANGUAGE = /\b(french|spanish|italian|turkish|chinese|mandarin|russian|japanese|korean|portuguese|arabic)\b.{0,20}\b(course|courses|class|classes|lesson|lessons)\b|\b(learn|teach|study) (french|spanish|italian|turkish|chinese|mandarin|russian|japanese|korean|portuguese|arabic)\b|(دور[ةه]|دورات|دروس|تعل[مّ]م?|أتعلم|اتعلم|تدر[ّ]?سون)[^؟?]{0,20}(الفرنسية|الإسبانية|الاسبانية|الإيطالية|الايطالية|التركية|الصينية|الروسية|اليابانية|الكورية|العربية)/i;
const ASK = String.raw`^\W*(please |hi,? |hello,? )?(can you |could you )?(tell me (more )?about|what about|i('d| would) like to|i want to|i want|i need|do you (offer|have|teach|provide|give)|(what|which|how)\b[^?]{0,40}|can i|how (do|can) i|info(rmation)? (on|about))?\s*(your |the |an? |some |any )?`;
const re = (tail: string) => new RegExp(ASK + `(${tail})` + String.raw`( please| courses?| do you (offer|have|teach|provide))?\W*$`, "i");

/** Words that carry no subject of their own: if nothing else is left, the question is a general one. */
const GENERIC = new Set("a an the i i'm we me my you your is are was be do does did can could would will want like need plan planning to in on at of for from about with and or it its there this that what which how where who when tell more please hi hello know give info information good nice best city town place live living study studying studies student students germany german university universities degree degrees program programs programme programmes course courses option options available offer have get apply general any some all list show me's".split(" "));
const GENERIC_AR = /^(و|ف)?(في|عن|من|ما|ماذا|هي|هو|هل|كيف|أي|اي|أريد|اريد|أرغب|ارغب|أود|اود|أن|ان|يمكنني|يمكن|حدثني|حدّثني|أخبرني|اخبرني|معلومات|مدينة|المدينة|جيدة|مناسبة|ال?دراسة|للدراسة|أدرس|ادرس|ألمانيا|المانيا|الألمانية|بألمانيا|ال?برامج|ال?برنامج|ال?جامعات|ال?جامعة|ال?متاحة|ال?تخصصات|درجة|درجات|مرحلة|لديكم|عندكم|تقدمون|لي|المزيد|هناك|توجد)$/;
/** What is left of a question once the general words and `drop` are removed. */
function subject(q: string, drop: RegExp): string[] {
  return (q.toLowerCase().replace(drop, " ").match(/[\p{L}\p{N}'’]+/gu) ?? []).filter((w) => !GENERIC.has(w) && !GENERIC_AR.test(w));
}
const LEVEL = { undergraduate: /\b(undergraduate|bachelor)('?s)?\b|(ال|لل)?بكالوريوس/gi, postgraduate: /\b(postgraduate|graduate|master)('?s)?\b|(ال|لل)?ماجستير|(ال)?دراسات العليا/gi };
const has = (r: RegExp, q: string) => new RegExp(r.source, r.flags.replace("g", "")).test(q);

const plainName = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
/** The city a question is about, when it is about nothing else. */
function cityIn(q: string, alone = true): number {
  const text = plainName(q);
  const i = en.cities.findIndex((c, n) => text.includes(plainName(c.name)) || q.includes(ar.cities[n].name));
  if (i < 0 || (ar.cities[i].name.length < 4 && !new RegExp(`(^|\\s)${ar.cities[i].name}(\\W|$)`).test(q) && !text.includes(plainName(en.cities[i].name)))) return -1;
  return alone && subject(text.replace(plainName(en.cities[i].name), " ").replace(plainName(ar.cities[i].name), " "), /[^\s\S]/).length ? -1 : i;
}
const faq = (l: TopicLang, key: RegExp) => {
  for (const [c, cat] of en.faq.categories.entries()) for (const [i, it] of cat.items.entries()) if (key.test(it.q)) return content[l].faq.categories[c].items[i].a;
  throw new Error(`FAQ entry missing: ${key}`);
};

/** Guaranteed admission applies only to North Rhine-Westphalia (client's instruction, 29 Dec 2026): the listed cities that are in that state. */
const NRW = ["bonn", "cologne", "dusseldorf", "geilenkirchen", "hamm", "leverkusen"];
const nrwCities = (l: TopicLang) => content[l].cities.filter((c) => NRW.includes(c.key)).map((c) => c.name);
/** Opening sentence when the question names a city outside that state. */
const outsideNrw = (q: string) => { const i = cityIn(q, false); return i >= 0 && !NRW.includes(en.cities[i].key) ? i : -1; };

interface Topic { id: string; page: string; when: (q: string) => boolean; en: (q: string) => string; ar: (q: string) => string; notfound?: boolean }

const topics: Topic[] = [
  {
    id: "bot", page: R.contact,
    when: (q) => /\b(are you (a |an )?(human|real|robot|bot|ai|person)|who are you|what are you|your name)\b|هل (أنت|انت) (إنسان|انسان|روبوت|بوت|شخص|حقيقي)|من (أنت|انت)(?!م)|ما اسمك/i.test(q),
    en: () => "I'm the virtual assistant of Cambridge Middle East. I can guide you on studying in Germany, language courses and professional training, and put you in touch with our team whenever you'd like to speak to a person.",
    ar: () => "أنا المساعد الافتراضي لكامبريدج ميدل إيست. يمكنني إرشادك بشأن الدراسة في ألمانيا ودورات اللغة والتدريب المهني، وتوجيهك إلى فريقنا متى رغبت في التحدث إلى أحد مستشارينا.",
  },
  {
    id: "how-are-you", page: R.services,
    when: (q) => /^\W*(hi |hello |hey )?how are you( doing| today)?\W*$|^\W*كيف (حالك|الحال|حالكم)\W*$/i.test(q),
    en: () => "I'm doing well, thank you for asking! How can I help you today?",
    ar: () => "بخير، شكرًا لسؤالك! كيف يمكنني مساعدتك اليوم؟",
  },
  {
    id: "bye", page: R.contact,
    when: (q) => /^\W*(ok(ay)?,? )?(bye|goodbye|good night|see you|that'?s all|no,? thanks?( you)?)\W*$|^\W*(مع السلامة|وداعا|وداعًا|إلى اللقاء|الى اللقاء|لا شكرا|لا شكرًا)\W*$/i.test(q),
    en: () => "Thank you for contacting Cambridge Middle East. We wish you every success, and you're welcome back any time!",
    ar: () => "شكرًا لتواصلك مع كامبريدج ميدل إيست. نتمنى لك كل التوفيق، ونرحّب بك في أي وقت!",
  },
  {
    id: "complaint", page: R.contact,
    when: (q) => /\b(complain(t|ing)?|unhappy|not (happy|satisfied)|disappointed|bad service)\b|شكوى|غير راض|لست راضي/i.test(q),
    en: () => `I'm sorry to hear that. Your feedback matters to us, and our team would like to put things right with you directly:\n${contactLines("en")}`,
    ar: () => `نأسف لسماع ذلك. ملاحظاتك تهمّنا، ويودّ فريقنا متابعة الأمر معك مباشرة:\n${contactLines("ar")}`,
  },
  {
    // subjects visitors often ask about for which no information has been provided: never guess
    id: "unknown", page: R.contact, notfound: true,
    when: (q) => /\bscholarships?\b|\btranslat(e|ion|ions|or)\b|\bweather\b|\b(hot|cold) in\b|\bguarantee\b[^?]{0,20}\b(jobs?|results?|scores?)\b|\bparking\b|\binstal?lments?\b|\b(online|remote|virtual)\b[^?]{0,20}\b(courses?|class(es)?|lessons?|training)\b|\b(courses?|class(es)?|lessons?|training)\b[^?]{0,20}\b(online|remotely|virtual)\b|\bwhen (do|does|is|are|will)\b[^?]{0,45}\b(start|begin|courses?|class(es)?)\b|\b(start|starting) dates?\b|ترجمة|الطقس|منحة|منح دراسية|المنح|مواقف السيارات|موقف سيارات|تقسيط|أقساط|اقساط|أونلاين|اونلاين|متى (تبدأ|يبدأ|موعد)|موعد (بدء|بداية)/i.test(q),
    en: () => "", ar: () => "",
  },
  {
    id: "hours", page: R.contact, notfound: true,
    when: (q) => /\b(opening|working|office|business) (hours|times?|days)\b|\bwhen (are|do) you (open|close)\b|\b(are you )?open (on|today|now|tomorrow)\b|ساعات (العمل|الدوام)|أوقات (العمل|الدوام)|اوقات (العمل|الدوام)|متى تفتحون|مواعيد (العمل|الدوام)/i.test(q),
    en: () => "", ar: () => "",
  },
  {
    id: "other-country", page: R.studyAbroad,
    when: (q) => OTHER_COUNTRY.test(q) && STUDY.test(q) && !GERMANY.test(q) && !/\b(from|diploma|certificate|citizen|nationality)\b|شهادة|جنسي/i.test(q),
    en: () => `The study destinations we currently present are in Germany, with ${en.cities.length} cities to choose from. For any other country, I'd rather let our advisors tell you exactly what is possible:\n${contactLines("en")}`,
    ar: () => `وجهات الدراسة التي نعرضها حاليًا هي في ألمانيا، مع ${ar.cities.length} مدينة يمكنك الاختيار من بينها. أما بالنسبة إلى أي دولة أخرى، فمن الأفضل أن يوضّح لك مستشارونا الخيارات الممكنة بدقة:\n${contactLines("ar")}`,
  },
  {
    id: "other-language", page: R.languages,
    when: (q) => OTHER_LANGUAGE.test(q),
    en: () => `Our language courses are in English and German. For any other language, please check with our team, who will be happy to help:\n${contactLines("en")}`,
    ar: () => `دورات اللغة لدينا هي في الإنجليزية والألمانية. أما بالنسبة إلى أي لغة أخرى، فيسعد فريقنا بالرد على استفسارك:\n${contactLines("ar")}`,
  },
  {
    id: "free-consultation", page: R.contact,
    when: (q) => /consultation[^?]{0,25}\b(free|cost|price|fee|paid|charge)|\bfree\b[^?]{0,20}consultation|(ال)?استشار[ةه][^؟?]{0,20}(مجاني|سعر|رسوم|تكلفة)|سعر الاستشارة|تكلفة الاستشارة/i.test(q),
    en: () => `Yes, you can book a free study abroad consultation with us. Just send the short [enquiry form](${link(R.contact, "en")}) or message us on [WhatsApp](${contactInfo.whatsapp}), and our team will arrange the details with you.`,
    ar: () => `نعم، يمكنك حجز استشارة مجانية حول الدراسة في الخارج. ما عليك سوى إرسال [نموذج الاستفسار](${link(R.contact, "ar")}) القصير أو مراسلتنا عبر [واتساب](${contactInfo.whatsapp})، وسينسّق فريقنا التفاصيل معك.`,
  },
  {
    id: "services", page: R.services,
    when: (q) => /\b((what|which)\b[^?]{0,20}\bservices?\b|your services|services (do )?you (offer|provide)|what (do|can) you (do|offer|provide|help)|what does (cambridge middle east|cme|your company) (do|offer|provide))\b|\bgermany and\b[^?]{0,20}\b(language courses|training)\b|^\W*services?\W*$|خدماتكم|خدماتك\b|ما هي الخدمات|ما الخدمات|ماذا (تقدمون|تقدّمون|تفعلون|تعملون)|خدمات (الشركة|المركز|كامبريدج)|^\W*(ال)?خدمات\W*$/i.test(q),
    en: () => `We support students, professionals and organisations with three main services:\n${bullets([
      `**Study abroad consultancy:** guidance for admission to German universities, from academic assessment to visa support and pre-departure arrangements. [Learn more](${link(R.studyAbroad, "en")})`,
      `**Language courses:** English from A1 to C2 and German from A1 to B2, plus IELTS preparation and help registering for English tests. [Learn more](${link(R.languages, "en")})`,
      `**Professional and corporate training:** 30 practical programmes for individuals and companies. [Learn more](${link(R.training, "en")})`,
    ])}\n\nWhich one are you interested in?`,
    ar: () => `نقدّم للطلاب والمهنيين والمؤسسات ثلاث خدمات رئيسية:\n${bullets([
      `**استشارات الدراسة في الخارج:** إرشاد للقبول في الجامعات الألمانية، من التقييم الأكاديمي إلى دعم التأشيرة وترتيبات ما قبل السفر. [اعرف المزيد](${link(R.studyAbroad, "ar")})`,
      `**دورات اللغة:** الإنجليزية من A1 إلى C2 والألمانية من A1 إلى B2، إضافة إلى التحضير لاختبار IELTS والمساعدة في التسجيل لاختبارات اللغة الإنجليزية. [اعرف المزيد](${link(R.languages, "ar")})`,
      `**التدريب المهني وتدريب الشركات:** 30 برنامجًا عمليًا للأفراد والشركات. [اعرف المزيد](${link(R.training, "ar")})`,
    ])}\n\nأي خدمة تهمّك؟`,
  },
  {
    id: "city", page: R.studyAbroad,
    when: (q) => cityIn(q) >= 0,
    en: (q) => { const c = en.cities[cityIn(q)]; return `${c.name} is one of our study destinations in Germany. It is ${c.text.replace(/^An? /, (a) => a.toLowerCase())}\n\nWould you like to know which programmes are available? If you tell me your field and level, I can point you to the right list.`; },
    ar: (q) => { const c = ar.cities[cityIn(q)]; return `${c.name} من وجهات الدراسة لدينا في ألمانيا، وهي ${c.text}\n\nهل تودّ معرفة البرامج المتاحة؟ أخبرني بتخصصك ومستواك الدراسي وسأوجّهك إلى القائمة المناسبة.`; },
  },
  {
    id: "field-in-city", page: R.programmes,
    when: (q) => !/guarante|مضمون|ضمان|تضمن/i.test(q) && cityIn(q, false) >= 0 && (/\bstud(y|ying)\b|programmes?|programs?|bachelor|master|degree/i.test(q) || /دراسة|أدرس|ادرس|برنامج|برامج|بكالوريوس|ماجستير|تخصص/.test(q)),
    en: (q) => `${en.cities[cityIn(q, false)].name} is one of our study destinations in Germany. Which programmes are open to you there depends on the institution, the language of instruction and the intake, so our advisors check this for your profile before you apply.\n\nYou can browse the fields of study [here](${R.programmes}), or [send us your field and level](/contact?service=studyAbroad) and we will look into it for you.`,
    ar: (q) => `${ar.cities[cityIn(q, false)].name} من وجهات الدراسة لدينا في ألمانيا. ويعتمد توفر البرامج فيها على المؤسسة ولغة التدريس ودورة الالتحاق، لذلك يتحقق مستشارونا من ذلك بحسب ملفك قبل التقديم.\n\nيمكنك تصفّح مجالات الدراسة [هنا](${link(R.programmes, "ar")})، أو [إرسال تخصصك ومستواك إلينا](/ar/contact?service=studyAbroad) وسنبحث الأمر من أجلك.`,
  },
  {
    id: "guaranteed-admission", page: R.programmes,
    when: (q) => /guarantee/i.test(q) && !/visa|\bjobs?\b|result|score|pass\b|money|refund/i.test(q) || /(قبول|القبول)[^؟?]{0,15}مضمون|مضمون[^؟?]{0,15}(قبول|القبول)|تضمنون القبول|ضمان القبول/.test(q),
    en: (q) => (outsideNrw(q) >= 0 ? `Not in ${en.cities[outsideNrw(q)].name}: guaranteed admission is available only in the cities of North Rhine-Westphalia (NRW).` : "Yes, in the cities of North Rhine-Westphalia (NRW), under clear conditions.") + ` There, our designated foundation and preparatory pathway guarantees direct admission to a public university, provided you complete the preparation programme and meet the agreed academic, language and examination requirements.\n\nThe NRW cities among our destinations are ${nrwCities("en").join(", ")}. We first assess your eligibility and explain the conditions to you. For other cities and routes, the decision rests with each university.`,
    ar: (q) => (outsideNrw(q) >= 0 ? `ليس في ${ar.cities[outsideNrw(q)].name}، فالقبول المضمون متاح فقط في مدن ولاية شمال الراين وستفاليا (NRW).` : "نعم، في مدن ولاية شمال الراين وستفاليا (NRW) وضمن شروط واضحة.") + ` فهناك نوفّر مسارًا تأسيسيًا وتحضيريًا محددًا يضمن القبول المباشر في إحدى الجامعات الحكومية، بشرط إكمال برنامج الإعداد بنجاح واستيفاء المتطلبات الأكاديمية واللغوية ومتطلبات الاختبارات المتفق عليها.\n\nومدن هذه الولاية ضمن وجهاتنا هي: ${nrwCities("ar").join("، ")}. نقيّم أهليتك أولًا ونوضّح لك الشروط. أما في المدن والمسارات الأخرى، فيعود القرار إلى كل جامعة.`,
  },
  {
    id: "documents", page: R.faq,
    when: (q) => /\b(documents?|papers|paperwork)\b/i.test(q) && !/training|course|control|manage|visa/i.test(q) || /(المستندات|مستندات|الوثائق|وثائق|الأوراق)/.test(q) && !/تدريب|دورة|ضبط|إدارة|تأشيرة/.test(q),
    en: () => faq("en", /What documents do I need/),
    ar: () => faq("ar", /What documents do I need/),
  },
  {
    id: "private-lessons", page: R.english,
    when: (q) => /\b(private|individual|one[- ](to|on)[- ]one|1[- ]?(to|on)[- ]?1)\b[^?]{0,20}\b(lessons?|class(es)?|sessions?|tutor(ing)?|courses?)\b|(دروس|حصص|جلسات)[^؟?]{0,12}(خصوصية|خاصة|فردية)/i.test(q),
    en: () => "Yes, private English sessions are available if you prefer individual instruction. Our regular English classes are taught in small groups. For individual German lessons, our team will confirm what can be arranged: just [send us your request](/contact?service=languages).",
    ar: () => "نعم، تتوفر جلسات خاصة في اللغة الإنجليزية إذا كنت تفضّل التعليم الفردي. أما الدروس المعتادة فتُقدَّم في مجموعات صغيرة. وبالنسبة إلى دروس الألمانية الفردية، فسيؤكد لك فريقنا ما يمكن ترتيبه: ما عليك سوى [إرسال طلبك](/ar/contact?service=languages).",
  },
  {
    id: "destinations", page: R.studyAbroad,
    when: (q) => /\b((which|what)\b[^?]{0,25}\b(countr(y|ies)|cit(y|ies)|destinations?)|(study )?destinations?|where (can|could) i study|cities (can|do|are))\b/i.test(q) && !/\b(difference|cost|cheap|visa)\b/i.test(q)
      || /وجهات|(أي|اي|ما|ما هي) (ال)?(مدن|دول|مدينة|دولة|بلد|بلدان)|(الدول|المدن) المتاح|أين (يمكنني )?(الدراسة|أدرس|ادرس)|اين (يمكنني )?(الدراسة|ادرس)/.test(q),
    en: () => `Our study destinations are in Germany, and you can choose the city that suits you best: ${cities("en")}.\n\nSome are large international cities, others are quieter and more affordable university towns. You can compare them on our [study destinations](${STUDY_DESTINATIONS}) page. Do you already have a city or a field of study in mind?`,
    ar: () => `وجهات الدراسة لدينا في ألمانيا، ويمكنك اختيار المدينة الأنسب لك: ${cities("ar")}.\n\nبعضها مدن دولية كبرى، وبعضها مدن جامعية أهدأ وأقل تكلفة. يمكنك المقارنة بينها في قسم [وجهات الدراسة](/ar${STUDY_DESTINATIONS}). هل لديك مدينة أو تخصص معيّن في ذهنك؟`,
  },
  {
    id: "study-abroad", page: R.studyAbroad,
    when: (q) => re("stud(y|ying) (abroad|in germany|in german universities|at a german university)( consultancy| programmes?| programs?)?|(study )?(abroad )?consultancy|(the )?(admissions?|application) (process|procedure|steps)|apply (to|for) (a )?(german )?universit(y|ies)|get admission( in germany)?|admissions?").test(q)
      || /^\W*(أريد|اريد|أرغب في|ارغب في|هل يمكنني|كيف يمكنني|كيف|أخبرني عن|معلومات عن|ما هي)?\s*(استشارات )?(الدراسة|أن أدرس|ادرس|أدرس) (في الخارج|في ألمانيا|في المانيا|بالخارج)\W*$|(خطوات|إجراءات|اجراءات|عملية) (القبول|التقديم)( (في|إلى|للجامع).{0,25})?\W*$/i.test(q),
    en: () => `We'd be glad to help you study in Germany. Our advisors support you through every stage:\n${bullets(en.studyAbroad.stages)}\n\nTo get started, tell us about your last qualification, your field of interest and your language level. You can see all the details on our [Study Abroad Consultancy](${R.studyAbroad}) page. Are you planning a bachelor's or a master's degree?`,
    ar: () => `يسعدنا مساعدتك على الدراسة في ألمانيا. يرافقك مستشارونا في جميع المراحل:\n${bullets(ar.studyAbroad.stages)}\n\nللبدء، أخبرنا بآخر مؤهل حصلت عليه والمجال الذي يهمّك ومستواك اللغوي. تجد جميع التفاصيل في صفحة [استشارات الدراسة في الخارج](${link(R.studyAbroad, "ar")}). هل تخطط لدراسة البكالوريوس أم الماجستير؟`,
  },
  {
    id: "visa", page: R.studyAbroad,
    when: (q) => /\bvisas?\b|تأشير|فيزا/i.test(q) && !/guarantee|admission|يضمن|ضمان|مضمون|القبول|\bwork\b/i.test(q),
    en: () => "Yes, we support you with your student visa application. Once you have been admitted, we explain the requirements, book appointments, review your forms, check your documents and help you prepare the supporting evidence.\n\nThe final decision always rests with the German authorities, but we make sure your file is as strong as possible.",
    ar: () => "نعم، ندعمك في طلب تأشيرة الطالب. بعد حصولك على القبول، نشرح لك المتطلبات، ونحجز المواعيد، ونراجع النماذج، ونتحقق من مستنداتك، ونساعدك في إعداد الأدلة الداعمة.\n\nيبقى القرار النهائي للسلطات الألمانية، لكننا نحرص على أن يكون ملفك قويًا قدر الإمكان.",
  },
  {
    id: "programmes", page: R.programmes,
    when: (q) => /\b(what|which|available|list)\b[^?]{0,30}\b(programmes?|programs?|majors?|degrees?|subjects?|fields?|speciali[sz]ations?)\b/i.test(q) && !/train|english|corporate|undergrad|postgrad|bachelor|master|mba|language|taught|\b(in|for) (?!germany)\w+/i.test(q)
      || /(ما|ما هي|أي|اي)( هي)? (ال)?(برامج|تخصصات|البرامج|التخصصات)( (ال)?(دراسية|الدراسية|المتاحة|متاحة))*\W*$/.test(q),
    en: () => `You can study in Germany at both bachelor's and master's level. The main fields are:\n${bullets([`**Bachelor's:** ${areas("en", "undergraduate").join("; ")}; ${en.programmes.psychology}`, `**Master's:** ${areas("en", "postgraduate").join("; ")}; ${en.programmes.psychology}`, "**MBA** programmes"])}\n\nHere are the full lists: [bachelor's](${R.undergraduate}) and [master's](${R.postgraduate}). Which field interests you?`,
    ar: () => `يمكنك الدراسة في ألمانيا في مرحلتي البكالوريوس والماجستير. أبرز المجالات هي:\n${bullets([`**البكالوريوس:** ${areas("ar", "undergraduate").join("؛ ")}؛ ${ar.programmes.psychology}`, `**الماجستير:** ${areas("ar", "postgraduate").join("؛ ")}؛ ${ar.programmes.psychology}`, "برامج **ماجستير إدارة الأعمال (MBA)**"])}\n\nإليك القوائم الكاملة: [البكالوريوس](${link(R.undergraduate, "ar")}) و[الماجستير](${link(R.postgraduate, "ar")}). ما المجال الذي يهمّك؟`,
  },
  ...(["undergraduate", "postgraduate"] as const).map((level): Topic => ({
    id: level, page: R.programmes,
    when: (q) => has(LEVEL[level], q) && !subject(q, LEVEL[level]).length,
    en: () => `${level === "undergraduate" ? "Our bachelor's degree options in Germany cover" : "Our master's degree options in Germany cover"} the following fields:\n${bullets([...areas("en", level), en.programmes.psychology])}\n\nAvailability depends on the city, the language of instruction and the intake. You can browse each field [here](${R[level]}). Which one would you like to explore?`,
    ar: () => `${level === "undergraduate" ? "تشمل خيارات البكالوريوس في ألمانيا" : "تشمل خيارات الماجستير في ألمانيا"} المجالات التالية:\n${bullets([...areas("ar", level), ar.programmes.psychology])}\n\nيعتمد التوفر على المدينة ولغة التدريس ودورة الالتحاق. يمكنك تصفّح كل مجال [هنا](${link(R[level], "ar")}). أي مجال ترغب في استكشافه؟`,
  })),
  {
    id: "placement", page: R.english,
    when: (q) => /\b(placement|level) test|\b(know|check|find out|test) my (english |german )?level|(اختبار )?تحديد (ال)?مستوى/i.test(q),
    en: () => "Yes. Before joining an English course, every student takes a free placement test, so that you start in the class that matches your level. You can request it through our [enquiry form](/contact?service=languages).",
    ar: () => "نعم. قبل الالتحاق بدورة اللغة الإنجليزية، يخضع كل طالب لاختبار تحديد مستوى مجاني حتى تبدأ في الصف المناسب لمستواك. يمكنك طلبه عبر [نموذج الاستفسار](/ar/contact?service=languages).",
  },
  {
    id: "ielts", page: R.english,
    when: (q) => /\bielts\b|ايلتس|آيلتس|الآيلتس|أيلتس/i.test(q) && !/duolingo|celta|german/i.test(q),
    en: () => `Yes, we can help you with IELTS in two ways:\n${bullets(["**Preparation:** our IELTS Academic course covers Listening, Reading, Writing and Speaking, with practice in question types and test techniques.", "**Registration:** through our partnership with the British Council, we help you book your exam, Academic or General Training."])}\n\nThe exam itself and the results are managed by the test provider. When are you planning to take it?`,
    ar: () => `نعم، يمكننا مساعدتك في اختبار IELTS بطريقتين:\n${bullets(["**التحضير:** تغطي دورة IELTS الأكاديمية لدينا الاستماع والقراءة والكتابة والمحادثة، مع التدرّب على أنواع الأسئلة وأساليب أداء الاختبار.", "**التسجيل:** من خلال شراكتنا مع المجلس الثقافي البريطاني، نساعدك على حجز اختبارك، سواء الأكاديمي أو التدريب العام."])}\n\nأما إدارة الاختبار وإصدار النتائج فمن مسؤولية الجهة المنظِّمة. متى تخطط لإجراء الاختبار؟`,
  },
  {
    id: "levels", page: R.languages,
    when: (q) => /^[^?]{0,45}\blevels?\b[^?]{0,30}\W*$/i.test(q) && !/train|excel|bachelor|master|need|require/i.test(q) || /^[^؟?]{0,30}(المستويات|مستويات)[^؟?]{0,25}\W*$/.test(q),
    en: () => "Our English courses cover all six levels, from A1 (beginner) to C2 (proficient). Our German courses go from A1 (beginner) to B2 (upper-intermediate). If you're not sure about your English level, a free placement test will tell you where to start.",
    ar: () => "تغطي دورات اللغة الإنجليزية لدينا المستويات الستة جميعها، من A1 (مبتدئ) إلى C2 (متقن). أما دورات الألمانية فتمتد من A1 (مبتدئ) إلى B2 (فوق المتوسط). وإذا لم تكن متأكدًا من مستواك في الإنجليزية، فسيحدد اختبار المستوى المجاني نقطة البداية المناسبة لك.",
  },
  {
    id: "german", page: R.german,
    when: (q) => re("(learn |study |improve )?(my )?german( language)?( courses?| classes| lessons)?").test(q) || /(دور[ةه]|دورات|دروس|تعل[مّ]+|أتعلم|اتعلم|تدر[ّ]?سون|كورس)[^؟?]{0,22}(ألمانية|الألمانية|الالمانية|المانية)/.test(q) && !/الإنجليزية|الانجليزية/.test(q),
    en: () => `Yes, we offer German courses in Doha from beginner (A1) to upper-intermediate (B2). You'll develop speaking, listening, reading and writing with structured inlingua curricula, whether you need German for university, work or a Goethe-Zertifikat exam.\n\nAre you starting from zero, or have you already studied some German? You can read more about the course [here](${R.german}).`,
    ar: () => `نعم، نقدّم دورات اللغة الألمانية في الدوحة من مستوى المبتدئ (A1) إلى فوق المتوسط (B2). ستطوّر مهارات المحادثة والاستماع والقراءة والكتابة وفق مناهج inlingua المنظمة، سواء كنت تحتاج إلى الألمانية للجامعة أو العمل أو امتحان شهادة غوته.\n\nهل تبدأ من الصفر أم سبق لك دراسة الألمانية؟ يمكنك قراءة المزيد عن الدورة [هنا](${link(R.german, "ar")}).`,
  },
  {
    id: "english", page: R.english,
    when: (q) => re("(learn |study |improve )?(my )?english( language)?( courses?| classes| lessons)?").test(q) || /(دور[ةه]|دورات|دروس|تعل[مّ]+|أتعلم|اتعلم|تدر[ّ]?سون|كورس)[^؟?]{0,22}(إنجليزية|الإنجليزية|الانجليزية|انجليزية)/.test(q) && !/الألمانية|الالمانية/.test(q),
    en: () => `Yes, we offer General English at all six levels, from A1 to C2, following the Cambridge Interchange curriculum. Classes are in small groups, private sessions are available, and you start with a free placement test.\n\nWe also have specialised courses: Conversational English, IELTS Academic preparation and CELTA preparation. What would you like to use English for? More details are [here](${R.english}).`,
    ar: () => `نعم، نقدّم دورات الإنجليزية العامة في المستويات الستة جميعها، من A1 إلى C2، وفق منهج كامبريدج إنترتشينج. الدروس في مجموعات صغيرة، مع إمكانية حجز جلسات خاصة، وتبدأ باختبار تحديد مستوى مجاني.\n\nلدينا أيضًا دورات متخصصة: الإنجليزية للمحادثة، والتحضير لاختبار IELTS الأكاديمي، والتحضير لشهادة CELTA. ما هدفك من تعلّم الإنجليزية؟ تجد المزيد من التفاصيل [هنا](${link(R.english, "ar")}).`,
  },
  {
    id: "languages", page: R.languages,
    when: (q) => /\b(language (courses?|classes|lessons|training)|(which|what) languages|english (and|or) german|german (and|or) english)\b/i.test(q) && !/taught|universit|germany/i.test(q) || /دورات (ال)?لغ(ة|ات)\W*$|(أي|اي|ما) (ال)?لغات|(الإنجليزية|الانجليزية) (أو|او|و) ?(الألمانية|الالمانية)/.test(q),
    en: () => `We teach two languages in Doha:\n${bullets([`**English**, from A1 to C2, with conversation, IELTS Academic and CELTA preparation options. [See English courses](${R.english})`, `**German**, from A1 to B2, suitable for university, work and Goethe-Zertifikat exams. [See German courses](${R.german})`])}\n\nWhich language would you like to learn?`,
    ar: () => `ندرّس لغتين في الدوحة:\n${bullets([`**الإنجليزية** من A1 إلى C2، مع خيارات للمحادثة والتحضير لاختبار IELTS الأكاديمي وشهادة CELTA. [دورات الإنجليزية](${link(R.english, "ar")})`, `**الألمانية** من A1 إلى B2، وهي مناسبة للجامعة والعمل وامتحانات شهادة غوته. [دورات الألمانية](${link(R.german, "ar")})`])}\n\nأي لغة ترغب في تعلّمها؟`,
  },
  {
    id: "training", page: R.training,
    when: (q) => re("(corporate |professional |administrative |company |staff )*training( programmes?| programs?| courses?| topics?| areas?)?( do you (cover|offer|provide)| are available)?( for (my |our )?(company|team|staff|employees))?|my (company|team|staff) needs? training").test(q)
      || /(ما|ما هي|أي|هل)[^؟?]{0,20}(برامج|موضوعات|مواضيع|دورات)? ?(ال)?تدريب(ية)?\W*$|تدريب (الشركات|الموظفين|مهني|لشركتي|لموظفي)|(التدريب|برامج) (المهني|تدريبية|التدريبية)|شركتي تحتاج إلى تدريب/.test(q),
    en: () => `We offer 30 practical training programmes for individuals and companies, in five areas:\n${bullets(trainingAreas("en"))}\n\nCompanies can choose individual programmes, combined packages, in-house sessions or fully customised content. You'll find the full list [here](${R.training}). Is the training for you or for your team?`,
    ar: () => `نقدّم 30 برنامجًا تدريبيًا عمليًا للأفراد والشركات في خمسة مجالات:\n${bullets(trainingAreas("ar"))}\n\nيمكن للشركات اختيار برامج فردية أو حزم مجمّعة أو تدريب داخل المؤسسة أو محتوى مخصص بالكامل. تجد القائمة الكاملة [هنا](${link(R.training, "ar")}). هل التدريب لك أم لفريقك؟`,
  },
  {
    id: "partners", page: R.partners,
    when: (q) => /\b(your partners?|partners? (do|are)|partnerships?|become (a |your )?partner|accredit(ed|ations?))\b|شركاؤكم|شركائكم|شراكات|الاعتماد|اعتمادات|معتمد/i.test(q),
    en: () => `We work with universities, educational institutions and international training providers. These partnerships give our students and clients access to university programmes, language tests such as IELTS and Duolingo, and professional training.\n\nYou can see them on our [Partners & Accreditations](${R.partners}) page, which also has the contact details for organisations that would like to become a partner.`,
    ar: () => `نتعاون مع جامعات ومؤسسات تعليمية وجهات تدريب دولية. وتتيح هذه الشراكات لطلابنا وعملائنا الوصول إلى البرامج الجامعية واختبارات اللغة مثل IELTS وDuolingo والتدريب المهني.\n\nيمكنك الاطلاع عليها في صفحة [الشركاء والاعتمادات](${link(R.partners, "ar")})، وتجد فيها أيضًا بيانات التواصل للمؤسسات الراغبة في الشراكة معنا.`,
  },
  {
    id: "about", page: R.about,
    when: (q) => /\b(who is|what is|tell me (more )?about|about) (cambridge middle east|cme|your (company|centre|center|business)|the company|you)\W*$|^\W*about (us|you)\W*$|(من هي|ما هي|أخبرني عن|اخبرني عن|معلومات عن) (كامبريدج|الشركة|شركتكم|المركز)|^\W*من (أنتم|انتم)\W*$/i.test(q),
    en: () => `Cambridge Middle East is an education consultancy and training provider based in Doha, Qatar. We help students gain admission to German universities, teach English and German, and train professionals and teams.\n\nOur approach is simple: we first understand your goals, then recommend what really suits you. You can read our story [here](${R.about}). What brings you to us today?`,
    ar: () => `كامبريدج ميدل إيست شركة للاستشارات التعليمية والتدريب مقرها الدوحة، قطر. نساعد الطلاب على الالتحاق بالجامعات الألمانية، وندرّس الإنجليزية والألمانية، وندرّب المهنيين وفرق العمل.\n\nنبدأ دائمًا بفهم أهدافك، ثم نوصي بما يناسبك فعلًا. يمكنك التعرّف علينا أكثر [هنا](${link(R.about, "ar")}). كيف يمكننا مساعدتك اليوم؟`,
  },
];

export function topicAnswer(question: string, lang: TopicLang): TopicAnswer | null {
  const t = topics.find((x) => x.when(question));
  if (!t) return null;
  if (t.notfound) return { id: t.id, page: t.page, mode: "notfound", answer: `${S.notFound[lang]}\n${contactLines(lang)}` };
  return { id: t.id, page: t.page, answer: t[lang](question) };
}
