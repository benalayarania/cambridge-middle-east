import { createContext } from "react";
import type { Content } from "../content/en";

export type Lang = "en" | "ar";

export interface Ctx {
  lang: Lang;
  t: Content;
  isRtl: boolean;
  /** Prefix an English path with /ar when the Arabic site is active. */
  path: (p: string) => string;
  /** Same page in another language. */
  switchPath: (to: Lang) => string;
}

/**
 * Kept in its own module on purpose: this module imports no content and no components, so during development
 * hot updates (content files, i18n.tsx, Layout.tsx) never re-create the context object. A second context object
 * made the provider and the hook disagree and blanked the page with "useLang must be used inside LangProvider".
 */
export const LangContext = createContext<Ctx | null>(null);
