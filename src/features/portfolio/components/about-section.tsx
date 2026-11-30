import type { Locale } from "@/shared/types";
import { getMessages } from "@/shared/i18n/messages";
import { SectionHeading } from "@/shared/ui/section-heading";
import { ScrollReveal } from "@/shared/ui/scroll-reveal";

export function AboutSection({ locale }: { locale: Locale }) {
  const copy = getMessages(locale);

  return (
    <section className="content-section section-wrap about-section" id="about">
      <ScrollReveal><SectionHeading eyebrow={copy.about.eyebrow} title={copy.about.title} /></ScrollReveal>
      <ScrollReveal delay={90}>
        <div className="about-grid">
          <p className="about-lead">{copy.about.body}</p>
          <div className="about-aside">
            <div className="spoken-languages">
              <p className="mini-label">{copy.about.languagesTitle}</p>
              <ul className="spoken-language-list">{copy.about.languages.map((language) => <li key={language}>{language}</li>)}</ul>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
