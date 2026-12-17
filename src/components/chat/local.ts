/**
 * Runs the assistant in the visitor's browser, for hosts without a server such as GitHub Pages (VITE_CHAT_LOCAL=true).
 * Same checks, search and answers as the server in website-only mode. No model and no key are involved, and nothing is sent.
 */
import { answer } from "../../../server/answer";
import { validateBody } from "../../../server/security";
import type { ChatMessage, ChatReply } from "../../../server/types";

export async function answerInBrowser(history: ChatMessage[], lang: string): Promise<ChatReply> {
  const { messages, uiLang } = validateBody({ messages: history, lang });
  return answer(messages, uiLang, { provider: null });
}
