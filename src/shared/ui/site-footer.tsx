import type { Locale } from "@/shared/types";
import { profile } from "@/content/portfolio";
import { getMessages } from "@/shared/i18n/messages";
import { withBasePath } from "@/shared/lib/site-paths";
import { ScrollReveal } from "@/shared/ui/scroll-reveal";

export function SiteFooter({ locale }: { locale: Locale }) {
  const copy = getMessages(locale);
  const home = withBasePath("/");

  return (
    <footer className="site-footer">
      <ScrollReveal><div className="footer-inner">
          <div><a href={`${home}#top`} className="footer-brand">Heni Mezni</a><p>{profile.role[locale]}</p></div>
          <a href={`mailto:${profile.email}`} className="footer-email">{profile.email}</a>
        </div></ScrollReveal>
    </footer>
  );
}
