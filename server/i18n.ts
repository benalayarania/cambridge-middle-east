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
  phone: { en: "Phone / WhatsApp", fr: "Téléphone / WhatsApp", ar: "الهاتف / واتساب" } as L,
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

export function contactAnswer(lang: Lang): string {
  return [
    S.contactHead[lang],
    `- ${S.phone[lang]}: ${contactInfo.phone} — [${lang === "ar" ? "واتساب" : "WhatsApp"}](${contactInfo.whatsapp})`,
    `- ${S.email[lang]}: ${contactInfo.email}`,
    `- ${S.address[lang]}: ${S.office[lang]} — [${S.maps[lang]}](${contactInfo.mapsUrl})`,
    `- [${S.form[lang]}](${R.contact})`,
  ].join("\n");
}
