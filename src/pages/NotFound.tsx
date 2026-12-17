import { CTA, Section } from "../components/ui";
import { useLang } from "../lib/i18n";
import { usePageTitle } from "../lib/usePageTitle";
import { R } from "../lib/routes";

export default function NotFound() {
  const { t } = useLang();
  usePageTitle(t.notFound.title);
  return (
    <Section className="text-center">
      <p className="text-6xl font-extrabold text-gold-500">404</p>
      <h1 className="mt-2 text-3xl font-extrabold text-navy-900">{t.notFound.title}</h1>
      <p className="mx-auto mt-3 max-w-md text-navy-900/75">{t.notFound.text}</p>
      <div className="mt-6"><CTA to={R.home}>{t.buttons.backHome}</CTA></div>
    </Section>
  );
}
