export type ChatLang = "en" | "fr" | "ar";

export const chatText = {
  en: {
    open: "Open the chat assistant", close: "Close chat", title: "CME Assistant", status: "Ask about our services", clear: "Clear conversation", clearDone: "Conversation cleared",
    welcome: "Hello! Welcome to Cambridge Middle East. Whether you're planning to study in Germany, learn a language or train your team, I'm here to help. What would you like to know?",
    suggestionsTitle: "Try asking", placeholder: "Type your question…", send: "Send", copy: "Copy answer", copied: "Copied", sources: "Learn more", you: "You", assistant: "Assistant",
    typing: "The assistant is typing", disclaimer: "AI assistant. For important decisions, please confirm with our team.",
    retry: "Try again", errNetwork: "I couldn't reach the assistant. Please check your connection and try again, or contact the team directly.", errRate: "You're sending questions very quickly. Please wait a few seconds and try again.",
    errLong: "That message is too long. Please shorten it (maximum 1,000 characters).", errGeneric: "Something went wrong. Please try again in a moment.", contactUs: "Contact the team", whatsapp: "WhatsApp", chars: "characters left",
    suggestions: ["What services do you offer?", "Which study programmes are available?", "Do you offer IELTS preparation?", "How can I contact you?"],
  },
  fr: {
    open: "Ouvrir l'assistant", close: "Fermer le chat", title: "Assistant CME", status: "Posez vos questions", clear: "Effacer la conversation", clearDone: "Conversation effacée",
    welcome: "Bonjour ! Bienvenue chez Cambridge Middle East. Études en Allemagne, langues ou formation de votre équipe : je suis là pour vous aider. Que souhaitez-vous savoir ?",
    suggestionsTitle: "Essayez de demander", placeholder: "Écrivez votre question…", send: "Envoyer", copy: "Copier la réponse", copied: "Copié", sources: "En savoir plus", you: "Vous", assistant: "Assistant",
    typing: "L'assistant écrit", disclaimer: "Assistant IA. Pour une décision importante, confirmez avec notre équipe.",
    retry: "Réessayer", errNetwork: "Impossible de joindre l'assistant. Vérifiez votre connexion et réessayez, ou contactez directement l'équipe.", errRate: "Vous envoyez des questions très vite. Patientez quelques secondes puis réessayez.",
    errLong: "Ce message est trop long. Raccourcissez-le (1 000 caractères maximum).", errGeneric: "Une erreur est survenue. Réessayez dans un instant.", contactUs: "Contacter l'équipe", whatsapp: "WhatsApp", chars: "caractères restants",
    suggestions: ["Quels services proposez-vous ?", "Quels programmes d'études existent ?", "Proposez-vous des cours d'allemand ?", "Comment vous contacter ?"],
  },
  ar: {
    open: "فتح المساعد الذكي", close: "إغلاق المحادثة", title: "مساعد CME", status: "اسأل عن خدماتنا", clear: "مسح المحادثة", clearDone: "تم مسح المحادثة",
    welcome: "مرحبًا بك في كامبريدج ميدل إيست! سواء كنت تخطط للدراسة في ألمانيا أو تعلّم لغة أو تدريب فريقك، يسعدني مساعدتك. ماذا تودّ أن تعرف؟",
    suggestionsTitle: "جرّب أن تسأل", placeholder: "اكتب سؤالك…", send: "إرسال", copy: "نسخ الإجابة", copied: "تم النسخ", sources: "اعرف المزيد", you: "أنت", assistant: "المساعد",
    typing: "المساعد يكتب", disclaimer: "مساعد ذكاء اصطناعي. للقرارات المهمة يرجى التأكد من فريقنا.",
    retry: "حاول مرة أخرى", errNetwork: "تعذّر الوصول إلى المساعد. تحقق من اتصالك وحاول مجددًا، أو تواصل مع الفريق مباشرة.", errRate: "ترسل الأسئلة بسرعة كبيرة. انتظر بضع ثوانٍ ثم حاول مجددًا.",
    errLong: "الرسالة طويلة جدًا. يرجى اختصارها (الحد الأقصى 1000 حرف).", errGeneric: "حدث خطأ ما. حاول مرة أخرى بعد قليل.", contactUs: "تواصل مع الفريق", whatsapp: "واتساب", chars: "حرفًا متبقيًا",
    suggestions: ["ما هي خدماتكم؟", "ما هي البرامج الدراسية المتاحة؟", "هل تقدمون التحضير لاختبار IELTS؟", "كيف يمكنني التواصل معكم؟"],
  },
} as const;
