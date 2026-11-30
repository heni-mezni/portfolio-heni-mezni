import type { Locale } from "@/shared/types";
import { education } from "@/content/portfolio";
import { getMessages } from "@/shared/i18n/messages";
import { SectionHeading } from "@/shared/ui/section-heading";
import { ScrollReveal } from "@/shared/ui/scroll-reveal";

export function EducationSection({ locale }: { locale: Locale }) {
  const copy = getMessages(locale);

  return (
    <section className="content-section section-wrap education-section" id="education">
      <ScrollReveal><SectionHeading eyebrow={copy.education.eyebrow} title={copy.education.title} /></ScrollReveal>
      <ScrollReveal className="education-list-reveal" delay={80}>
        <ol className="education-list">
          {education.map((item) => <li className="education-item" key={item.degree.en}>
            <span className="education-period">{item.period[locale]}</span>
            <div><p className="education-institution">{item.institution[locale]}<span> · {item.location[locale]}</span></p><h3>{item.degree[locale]}</h3>{item.detail ? <p className="education-detail">{item.detail[locale]}</p> : null}</div>
          </li>)}
        </ol>
      </ScrollReveal>
    </section>
  );
}
