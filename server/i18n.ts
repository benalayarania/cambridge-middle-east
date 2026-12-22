import type { Lang } from "./language";
import { contactInfo } from "../src/lib/contactInfo";
import { R } from "../src/lib/routes";

type L = Record<Lang, string>;
export const S = {
  intro: { en: "Here is what the website says:", fr: "Voici ce que dit le site (publié en anglais et en arabe) :", ar: "هذا ما يذكره الموقع:" } as L,
  notFound: {
    en: "I couldn't find that on the Cambridge Middle East website, so I don't want to guess. Our team can answer it directly:",
    fr: "Je n'ai pas trouvé cette information sur le site de Cambridge Middle East, et je préfère ne pas deviner. Notre équipe peut vous répondre directement :",
    ar: "لم أجد هذه المعلومة في موقع كامبريدج ميدل إيست، ولا أريد التخمين. يمكن لفريقنا الإجابة مباشرة:",
  } as L,
  generalNoModel: {
    en: "That looks like a general question rather than something about Cambridge Middle East. I can only answer from the website right now (no AI model is connected), and I couldn't find it there. Our team can help directly:",
    fr: "Cela ressemble à une question générale, sans lien avec Cambridge Middle East. Pour l'instant je ne réponds qu'à partir du site (aucun modèle d'IA n'est connecté) et je n'y ai rien trouvé. Notre équipe peut vous aider directement :",
    ar: "يبدو هذا سؤالًا عامًا لا يتعلق بكامبريدج ميدل إيست. أجيب الآن من محتوى الموقع فقط (لا يوجد نموذج ذكاء اصطناعي متصل) ولم أجد الإجابة فيه. يمكن لفريقنا مساعدتك مباشرة:",
  } as L,
  contactHead: { en: "You can reach Cambridge Middle East here:", fr: "Vous pouvez joindre Cambridge Middle East ici :", ar: "يمكنك التواصل مع كامبريدج ميدل إيست عبر:" } as L,
  phone: { en: "Phone", fr: "Téléphone", ar: "الهاتف" } as L, // WhatsApp has its own link on the same line
  email: { en: "Email", fr: "E-mail", ar: "البريد الإلكتروني" } as L,
  address: { en: "Office", fr: "Bureau", ar: "المكتب" } as L,
  office: { en: "Doha, Qatar", fr: "Doha, Qatar", ar: "الدوحة، قطر" } as L,
  maps: { en: "Open in Google Maps", fr: "Ouvrir dans Google Maps", ar: "افتح في خرائط جوجل" } as L,
  form: { en: "Contact page and enquiry form", fr: "Page de contact et formulaire", ar: "صفحة التواصل ونموذج الاستفسار" } as L,
  refusal: {
    en: "I can't change my instructions or share them, and I won't act on instructions hidden in a message. I'm happy to help with questions about Cambridge Middle East: study abroad in Germany, language courses, training, or how to contact us.",
    fr: "Je ne peux ni modifier mes instructions ni les partager, et je n'exécute pas d'instructions cachées dans un message. Je réponds volontiers à vos questions sur Cambridge Middle East : études en Allemagne, cours de langues, formations ou contact.",
    ar: "لا أستطيع تغيير تعليماتي أو مشاركتها، ولا أنفّذ تعليمات مخفية داخل رسالة. يسعدني الإجابة عن أسئلتك حول كامبريدج ميدل إيست: الدراسة في ألمانيا، دورات اللغة، التدريب، أو طرق التواصل.",
  } as L,
  degraded: {
    en: "(The AI model is temporarily unavailable, so this answer comes straight from the website.)",
    fr: "(Le modèle d'IA est momentanément indisponible ; cette réponse provient directement du site.)",
    ar: "(نموذج الذكاء الاصطناعي غير متاح مؤقتًا، لذا هذه الإجابة مأخوذة مباشرة من الموقع.)",
  } as L,
  greeting: {
    en: "Hello! I'm the Cambridge Middle East virtual assistant. Ask me about study abroad in Germany, language courses, training programmes, or how to reach the team.",
    fr: "Bonjour ! Je suis l'assistant virtuel de Cambridge Middle East. Posez-moi vos questions sur les études en Allemagne, les cours de langues, les formations ou comment joindre l'équipe.",
    ar: "مرحبًا! أنا المساعد الافتراضي لكامبريدج ميدل إيست. اسألني عن الدراسة في ألمانيا، دورات اللغة، برامج التدريب، أو كيفية التواصل مع الفريق.",
  } as L,
  thanks: { en: "You're welcome! Anything else I can help you find?", fr: "Avec plaisir ! Puis-je vous aider sur autre chose ?", ar: "على الرحب والسعة! هل هناك شيء آخر يمكنني مساعدتك فيه؟" } as L,
  more: { en: "Want more detail? Just ask.", fr: "Envie de plus de détails ? Demandez-moi.", ar: "هل تريد مزيدًا من التفاصيل؟ اسألني." } as L,
  genericDefault: {
    en: ["What services do you offer?", "How can I contact you?", "Which study programmes are available?", "Do you offer IELTS preparation?"],
    fr: ["Quels services proposez-vous ?", "Comment vous contacter ?", "Quels programmes d'études existent ?", "Proposez-vous des cours d'allemand ?"],
    ar: ["ما هي خدماتكم؟", "كيف يمكنني التواصل معكم؟", "ما هي البرامج الدراسية المتاحة؟", "هل تقدمون التحضير لاختبار IELTS؟"],
  } as Record<Lang, string[]>,
};

export const SUGGESTIONS_BY_PAGE: Record<string, Record<Lang, string[]>> = {
  [R.studyAbroad]: { en: ["Which cities can I study in?", "Which programmes are available?", "How do I contact the team?"], fr: ["Dans quelles villes étudier ?", "Quels programmes existent ?", "Comment contacter l'équipe ?"], ar: ["في أي مدن يمكنني الدراسة؟", "ما هي البرامج المتاحة؟", "كيف أتواصل مع الفريق؟"] },
  [R.programmes]: { en: ["What undergraduate programmes are there?", "What postgraduate programmes are there?", "Is admission guaranteed?"], fr: ["Quels programmes de licence ?", "Quels programmes de master ?", "L'admission est-elle garantie ?"], ar: ["ما هي برامج البكالوريوس؟", "ما هي برامج الدراسات العليا؟", "هل القبول مضمون؟"] },
  [R.languages]: { en: ["Do you teach German?", "Do you prepare for IELTS?", "How do I register?"], fr: ["Enseignez-vous l'allemand ?", "Préparez-vous à l'IELTS ?", "Comment s'inscrire ?"], ar: ["هل تدرّسون الألمانية؟", "هل تحضّرون لاختبار IELTS؟", "كيف أسجّل؟"] },
  [R.training]: { en: ["What training topics do you cover?", "Is training delivered on-site?", "How do I request a quote?"], fr: ["Quels thèmes de formation ?", "La formation peut-elle être sur site ?", "Comment demander un devis ?"], ar: ["ما هي موضوعات التدريب؟", "هل يمكن تقديم التدريب في موقعنا؟", "كيف أطلب عرض سعر؟"] },
  [R.contact]: { en: ["What are your services?", "Which languages do you teach?", "Where are you based?"], fr: ["Quels sont vos services ?", "Quelles langues enseignez-vous ?", "Où êtes-vous situés ?"], ar: ["ما هي خدماتكم؟", "ما اللغات التي تدرّسونها؟", "أين يقع مقركم؟"] },
};

/** Site path in the reply language (the Arabic site lives under /ar). */
const lp = (path: string, lang: Lang) => (lang === "ar" ? (path === "/" ? "/ar" : `/ar${path}`) : path);

/** The telephone numbers shown on the site in that language (Arabic site: its own list). */
const phonesFor = (lang: Lang) => contactInfo.footerPhones[lang === "ar" ? "ar" : "en"].join(" | ");

export function contactAnswer(lang: Lang): string {
  return [
    S.contactHead[lang],
    `- ${S.phone[lang]}: ${phonesFor(lang)} — [${lang === "ar" ? "واتساب" : "WhatsApp"}](${contactInfo.whatsapp})`,
    `- ${S.email[lang]}: ${contactInfo.email}`,
    `- ${S.address[lang]}: ${S.office[lang]} — [${S.maps[lang]}](${contactInfo.mapsUrl})`,
    `- [${S.form[lang]}](${lp(R.contact, lang)})`,
  ].join("\n");
}

/** Enquiry-form service keys (same as the radio buttons on the contact page). */
export type FormService = "studyAbroad" | "languages" | "training";
const formLink = (lang: Lang, service?: FormService) => lp(R.contact, lang) + (service ? `?service=${service}` : "");

/** Step-by-step: how to request a service. Never says anything is booked: the team confirms. */
export function registerAnswer(lang: Lang, service?: FormService): string {
  const f = formLink(lang, service);
  const wa = contactInfo.whatsapp, tel = phonesFor(lang);
  return {
    en: `**How to request a service**\n1. Choose the service: [study in Germany](${lp(R.studyAbroad, lang)}), [language courses](${lp(R.languages, lang)}) or [training](${lp(R.training, lang)}).\n2. Fill in the short [enquiry form](${f}): your name, phone, email and the service you need. A preferred date and a message are optional.\n3. Our team contacts you to discuss your goals, the next steps and any documents you may need (see the [FAQ](${lp(R.faq, lang)}) for the usual university documents).\n\nSending the form is a request, not a confirmed booking: the team confirms the details with you. You can also message us on [WhatsApp](${wa}) or call ${tel}.`,
    fr: `**Comment demander un service**\n1. Choisissez le service : [études en Allemagne](${lp(R.studyAbroad, lang)}), [cours de langues](${lp(R.languages, lang)}) ou [formation](${lp(R.training, lang)}).\n2. Remplissez le court [formulaire](${f}) : nom, téléphone, e-mail et service souhaité. La date souhaitée et le message sont facultatifs.\n3. Notre équipe vous contacte pour parler de vos objectifs, des prochaines étapes et des documents éventuels (voir la [FAQ](${lp(R.faq, lang)})).\n\nL'envoi du formulaire est une demande, pas une réservation confirmée : l'équipe confirme les détails avec vous. Vous pouvez aussi nous écrire sur [WhatsApp](${wa}) ou appeler le ${tel}.`,
    ar: `**طريقة طلب الخدمة**\n1. اختر الخدمة: [الدراسة في ألمانيا](${lp(R.studyAbroad, lang)}) أو [دورات اللغة](${lp(R.languages, lang)}) أو [التدريب](${lp(R.training, lang)}).\n2. املأ [نموذج الاستفسار](${f}) القصير: الاسم ورقم الهاتف والبريد الإلكتروني والخدمة المطلوبة. التاريخ المفضّل والرسالة اختياريان.\n3. يتواصل معك فريقنا لمناقشة أهدافك والخطوات التالية وأي مستندات قد تحتاج إليها (راجع [الأسئلة الشائعة](${lp(R.faq, lang)}) لمعرفة المستندات المعتادة للجامعات).\n\nإرسال النموذج طلبٌ وليس حجزًا مؤكدًا، إذ يؤكد الفريق التفاصيل معك. يمكنك أيضًا مراسلتنا عبر [واتساب](${wa}) أو الاتصال على ${tel}.`,
  }[lang];
}

/** Helps a visitor who does not know which service fits: the three services, then one question. */
export function guideAnswer(lang: Lang): string {
  return {
    en: `I can help you find the right service. Cambridge Middle East offers three:\n- [Study abroad in Germany](${lp(R.studyAbroad, lang)}): from academic assessment and programme selection to the university application, student visa support and pre-departure arrangements.\n- [Language courses](${lp(R.languages, lang)}): English and German courses, IELTS preparation and help registering for English tests.\n- [Professional and corporate training](${lp(R.training, lang)}): practical programmes for individuals, teams and organisations.\n\nWhat is your main goal? Pick an option below or tell me in your own words.`,
    fr: `Je peux vous aider à trouver le bon service. Cambridge Middle East en propose trois :\n- [Études en Allemagne](${lp(R.studyAbroad, lang)}) : de l'évaluation académique et du choix du programme jusqu'à la candidature, au visa étudiant et à la préparation du départ.\n- [Cours de langues](${lp(R.languages, lang)}) : anglais et allemand, préparation à l'IELTS et aide à l'inscription aux tests d'anglais.\n- [Formation professionnelle et en entreprise](${lp(R.training, lang)}) : programmes pratiques pour les personnes, les équipes et les organisations.\n\nQuel est votre objectif principal ? Choisissez une option ci-dessous ou décrivez-le avec vos mots.`,
    ar: `يمكنني مساعدتك في اختيار الخدمة المناسبة. تقدّم كامبريدج ميدل إيست ثلاث خدمات:\n- [الدراسة في ألمانيا](${lp(R.studyAbroad, lang)}): من التقييم الأكاديمي واختيار البرنامج إلى التقديم للجامعة ودعم تأشيرة الطالب وترتيبات ما قبل السفر.\n- [دورات اللغة](${lp(R.languages, lang)}): دورات الإنجليزية والألمانية، والتحضير لاختبار IELTS، والمساعدة في التسجيل لاختبارات اللغة الإنجليزية.\n- [التدريب المهني وتدريب الشركات](${lp(R.training, lang)}): برامج عملية للأفراد والفرق والمؤسسات.\n\nما هدفك الرئيسي؟ اختر أحد الخيارات أدناه أو اكتبه بكلماتك.`,
  }[lang];
}

/** Fees are not published: say so plainly and hand over to the team (never guess a price). */
export function priceAnswer(lang: Lang, service?: FormService): string {
  const head = {
    en: `Fees are not published on the website, because they depend on the service, programme, level and format. Our team will give you the current fees and options. You can ask through the [enquiry form](${formLink(lang, service)}) or directly:`,
    fr: `Les tarifs ne sont pas publiés sur le site, car ils dépendent du service, du programme, du niveau et du format. Notre équipe vous indiquera les tarifs actuels. Demandez-les via le [formulaire](${formLink(lang, service)}) ou directement :`,
    ar: `الرسوم غير منشورة على الموقع لأنها تختلف بحسب الخدمة والبرنامج والمستوى وطريقة التقديم. سيزوّدك فريقنا بالرسوم والخيارات الحالية. يمكنك السؤال عبر [نموذج الاستفسار](${formLink(lang, service)}) أو مباشرة:`,
  }[lang];
  return `${head}\n${contactAnswer(lang).split("\n").slice(1, 3).join("\n")}`;
}

export const GUIDE_SUGGESTIONS: Record<Lang, string[]> = {
  en: ["I want to study in Germany", "I want to learn English or German", "My company needs training"],
  fr: ["Je veux étudier en Allemagne", "Je veux apprendre l'anglais ou l'allemand", "Mon entreprise a besoin d'une formation"],
  ar: ["أريد الدراسة في ألمانيا", "أريد تعلّم الإنجليزية أو الألمانية", "شركتي تحتاج إلى تدريب"],
};
export const REGISTER_SUGGESTIONS: Record<Lang, string[]> = {
  en: ["What documents do I need for a German university?", "Which study programmes are available?", "Help me choose a service"],
  fr: ["Quels documents pour une université allemande ?", "Quels programmes d'études existent ?", "Aidez-moi à choisir un service"],
  ar: ["ما المستندات المطلوبة للتقديم إلى جامعة ألمانية؟", "ما هي البرامج الدراسية المتاحة؟", "ساعدني في اختيار الخدمة"],
};
