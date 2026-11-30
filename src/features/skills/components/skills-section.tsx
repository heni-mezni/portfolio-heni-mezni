import type { Locale } from "@/shared/types";
import { skillGroups } from "@/content/portfolio";
import { getMessages } from "@/shared/i18n/messages";
import { SectionHeading } from "@/shared/ui/section-heading";
import { ScrollReveal } from "@/shared/ui/scroll-reveal";

export function SkillsSection({ locale }: { locale: Locale }) {
  const copy = getMessages(locale);

  return (
    <section className="content-section section-wrap skills-section" id="expertise">
      <ScrollReveal><SectionHeading eyebrow={copy.expertise.eyebrow} title={copy.expertise.title} intro={copy.expertise.intro} /></ScrollReveal>
      <div className="skills-grid">
        {skillGroups.map((group, index) => <ScrollReveal className="reveal-fill" key={group.name.en} delay={index * 100}><article className="skill-group"><div className="skill-group-heading"><h3>{group.name[locale]}</h3></div><ul className="tag-list">{group.skills.map((skill) => <li key={skill.en}>{skill[locale]}</li>)}</ul></article></ScrollReveal>)}
      </div>
    </section>
  );
}
