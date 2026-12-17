import { useEffect } from "react";
import { useLang } from "./i18n";

export function usePageTitle(title?: string) {
  const { t } = useLang();
  useEffect(() => {
    document.title = title ? `${title} | ${t.siteName}` : `${t.siteName} | ${t.home.titleA.toLowerCase()}`;
  }, [title, t]);
}
