import type { Lang } from "./language";
import { contactInfo } from "../src/lib/contactInfo";
import { R } from "../src/lib/routes";

type L = Record<Lang, string>;
export const S = {
  notFound: {
    en: "I'm sorry, I don't have the exact information regarding this request. Our team will be happy to assist you directly. You can contact us through the following channels:",
    fr: "Je suis désolé, je n'ai pas l'information exacte concernant cette demande. Notre équipe se fera un plaisir de vous aider directement. Vous pouvez nous contacter par les moyens suivants :",
    ar: "عذرًا، لا تتوفر لديّ المعلومة الدقيقة بخصوص هذا الطلب. يسعد فريقنا بمساعدتك مباشرة. يمكنك التواصل معنا عبر القنوات التالية:",
  } as L,
  /** When the visitor asks the same thing again: no copy of the previous answer. */
  repeat: {
    en: "That is the information I have on this point. For details about your own situation, our team will gladly go further with you:",
    fr: "C'est l'information dont je dispose sur ce point. Pour votre situation personnelle, notre équipe ira volontiers plus loin avec vous :",
    ar: "هذه هي المعلومات المتوفرة لديّ حول هذه النقطة. وللحصول على تفاصيل تخص حالتك، يسعد فريقنا بمتابعتها معك:",
  } as L,
  /** Closing lines, used in turn so that replies do not all end the same way. */
  closers: {
    en: ["Is there anything else you would like to know about this?", "If you tell me a little about your goals, I can point you to the right option.", "", "Our advisors can also look at your situation personally: just [send us your enquiry](/contact)."],
    fr: ["Souhaitez-vous en savoir plus ?", ""],
    ar: ["هل ترغب في معرفة المزيد حول هذا الموضوع؟", "إذا أخبرتني قليلًا عن أهدافك، يمكنني توجيهك إلى الخيار المناسب.", "", "يمكن لمستشارينا أيضًا دراسة حالتك شخصيًا: ما عليك سوى [إرسال استفسارك](/ar/contact)."],
  } as Record<Lang, string[]>,
  contactHead: { en: "Our team will be happy to help you. You can reach us here:", fr: "Notre équipe se fera un plaisir de vous aider. Vous pouvez nous joindre ici :", ar: "يسعد فريقنا بمساعدتك. يمكنك التواصل معنا عبر:" } as L,
  phone: { en: "Phone", fr: "Téléphone", ar: "الهاتف" } as L, // WhatsApp has its own link on the same line
  email: { en: "Email", fr: "E-mail", ar: "البريد الإلكتروني" } as L,
  address: { en: "Office", fr: "Bureau", ar: "المكتب" } as L,
  office: { en: "Doha, Qatar", fr: "Doha, Qatar", ar: "الدوحة، قطر" } as L,
  maps: { en: "Open in Google Maps", fr: "Ouvrir dans Google Maps", ar: "افتح في خرائط جوجل" } as L,
  form: { en: "Contact page and enquiry form", fr: "Page de contact et formulaire", ar: "صفحة التواصل ونموذج الاستفسار" } as L,
  refusal: {
    en: "I'm not able to help with that request, but I'd be glad to assist you with studying in Germany, language courses, professional training or contacting our team.",
    fr: "Je ne peux pas répondre à cette demande, mais je vous aiderai volontiers pour les études en Allemagne, les cours de langues, les formations ou pour joindre notre équipe.",
    ar: "لا يمكنني المساعدة في هذا الطلب، لكن يسعدني مساعدتك بشأن الدراسة في ألمانيا أو دورات اللغة أو التدريب المهني أو التواصل مع فريقنا.",
  } as L,
  greeting: {
    en: "Hello and welcome to Cambridge Middle East! How can I help you today? I can guide you on studying in Germany, language courses or professional training.",
    fr: "Bonjour et bienvenue chez Cambridge Middle East ! Comment puis-je vous aider ? Études en Allemagne, cours de langues ou formations professionnelles : je suis là pour vous guider.",
    ar: "مرحبًا بك في كامبريدج ميدل إيست! كيف يمكنني مساعدتك اليوم؟ يمكنني إرشادك بشأن الدراسة في ألمانيا أو دورات اللغة أو التدريب المهني.",
  } as L,
  thanks: { en: "You're welcome! Anything else I can help you find?", fr: "Avec plaisir ! Puis-je vous aider sur autre chose ?", ar: "على الرحب والسعة! هل هناك شيء آخر يمكنني مساعدتك فيه؟" } as L,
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

/** The telephone numbers shown on the site, each one a link that opens the dialler. */
const tel = (n: string) => `[${n}](tel:${n.replace(/[^+\d]/g, "")})`;
const phonesFor = (lang: Lang) => contactInfo.footerPhones[lang === "ar" ? "ar" : "en"].map(tel).join(" | ");
/** The number behind the WhatsApp link, as the site writes it. */
const whatsappNumber = contactInfo.phoneLines.flat().find((n) => n.replace(/\D/g, "") === contactInfo.whatsapp.replace(/\D/g, "")) ?? contactInfo.phone;

/** Email, telephone and WhatsApp: all clickable, all from contactInfo. */
export function contactLines(lang: Lang): string {
  return [
    `- ${S.email[lang]}: [${contactInfo.email}](mailto:${contactInfo.email})`,
    `- ${S.phone[lang]}: ${phonesFor(lang)}`,
    `- ${lang === "ar" ? "واتساب" : "WhatsApp"}: [${whatsappNumber}](${contactInfo.whatsapp})`,
  ].join("\n");
}

export function contactAnswer(lang: Lang): string {
  return [
    S.contactHead[lang],
    contactLines(lang),
    `- ${S.address[lang]}: ${S.office[lang]} ([${S.maps[lang]}](${contactInfo.mapsUrl}))`,
    `- [${S.form[lang]}](${lp(R.contact, lang)})`,
  ].join("\n");
}

/** Enquiry-form service keys (same as the radio buttons on the contact page). */
export type FormService = "studyAbroad" | "languages" | "training";
const formLink = (lang: Lang, service?: FormService) => lp(R.contact, lang) + (service ? `?service=${service}` : "");

/** Step-by-step: how to request a service. Never says anything is booked: the team confirms. */
export function registerAnswer(lang: Lang, service?: FormService): string {
  const f = formLink(lang, service);
  const wa = contactInfo.whatsapp, phones = phonesFor(lang);
  return {
    en: `**How to request a service**\n1. Choose the service: [study in Germany](${lp(R.studyAbroad, lang)}), [language courses](${lp(R.languages, lang)}) or [training](${lp(R.training, lang)}).\n2. Fill in the short [enquiry form](${f}): your name, phone, email and the service you need. A preferred date and a message are optional.\n3. Our team contacts you to discuss your goals, the next steps and any documents you may need (see the [FAQ](${lp(R.faq, lang)}) for the usual university documents).\n\nSending the form is a request, not a confirmed booking: the team confirms the details with you. You can also message us on [WhatsApp](${wa}) or call ${phones}.`,
    fr: `**Comment demander un service**\n1. Choisissez le service : [études en Allemagne](${lp(R.studyAbroad, lang)}), [cours de langues](${lp(R.languages, lang)}) ou [formation](${lp(R.training, lang)}).\n2. Remplissez le court [formulaire](${f}) : nom, téléphone, e-mail et service souhaité. La date souhaitée et le message sont facultatifs.\n3. Notre équipe vous contacte pour parler de vos objectifs, des prochaines étapes et des documents éventuels (voir la [FAQ](${lp(R.faq, lang)})).\n\nL'envoi du formulaire est une demande, pas une réservation confirmée : l'équipe confirme les détails avec vous. Vous pouvez aussi nous écrire sur [WhatsApp](${wa}) ou appeler le ${phones}.`,
    ar: `**طريقة طلب الخدمة**\n1. اختر الخدمة: [الدراسة في ألمانيا](${lp(R.studyAbroad, lang)}) أو [دورات اللغة](${lp(R.languages, lang)}) أو [التدريب](${lp(R.training, lang)}).\n2. املأ [نموذج الاستفسار](${f}) القصير: الاسم ورقم الهاتف والبريد الإلكتروني والخدمة المطلوبة. التاريخ المفضّل والرسالة اختياريان.\n3. يتواصل معك فريقنا لمناقشة أهدافك والخطوات التالية وأي مستندات قد تحتاج إليها (راجع [الأسئلة الشائعة](${lp(R.faq, lang)}) لمعرفة المستندات المعتادة للجامعات).\n\nإرسال النموذج طلبٌ وليس حجزًا مؤكدًا، إذ يؤكد الفريق التفاصيل معك. يمكنك أيضًا مراسلتنا عبر [واتساب](${wa}) أو الاتصال على ${phones}.`,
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

/** No fees are given on the site: say what they depend on and hand over to the team (never guess a price). */
export function priceAnswer(lang: Lang, service?: FormService): string {
  const head = {
    en: `Our fees depend on the service, programme, level and format you choose, so our team will give you an exact quote for your needs. You can ask through the [enquiry form](${formLink(lang, service)}) or directly:`,
    fr: `Nos tarifs dépendent du service, du programme, du niveau et du format choisis : notre équipe vous donnera un devis adapté. Demandez-les via le [formulaire](${formLink(lang, service)}) ou directement :`,
    ar: `تختلف رسومنا بحسب الخدمة والبرنامج والمستوى وطريقة التقديم التي تختارها، لذلك سيزوّدك فريقنا بعرض دقيق يناسب احتياجك. يمكنك السؤال عبر [نموذج الاستفسار](${formLink(lang, service)}) أو مباشرة:`,
  }[lang];
  return `${head}\n${contactLines(lang)}`;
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
