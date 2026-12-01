import type { Locale } from "@/shared/types";
import { skillGroups } from "@/content/portfolio";
import { getMessages } from "@/shared/i18n/messages";
import { SectionHeading } from "@/shared/ui/section-heading";
import { ScrollReveal } from "@/shared/ui/scroll-reveal";

function SkillCategoryIcon({ index }: { index: number }) {
  return (
    <span className="skill-icon" aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none">
        {index === 0 ? (
          <>
            <path d="m18 16-8 8 8 8M30 16l8 8-8 8M27 12l-6 24" />
          </>
        ) : index === 1 ? (
          <>
            <path d="M11 34h10l7-8 7-2 4 4-9 4-7 8H11z" />
            <circle cx="21" cy="34" r="3" />
            <circle cx="29" cy="26" r="3" />
            <circle cx="36" cy="24" r="2" />
            <path d="M12 34V19h9l5 5M16 19v-4h5" />
          </>
        ) : index === 2 ? (
          <>
            <path d="M24 9a7 7 0 0 0-7 7 7 7 0 0 0-4 12 7 7 0 0 0 7 11h4M24 9a7 7 0 0 1 7 7 7 7 0 0 1 4 12 7 7 0 0 1-7 11h-4M24 9v30" />
            <path d="M17 18h5m-8 10h8m9-10h-5m8 10h-8" />
            <circle cx="17" cy="18" r="1.5" />
            <circle cx="31" cy="18" r="1.5" />
          </>
        ) : (
          <>
            <rect x="14" y="14" width="20" height="20" rx="4" />
            <rect x="20" y="20" width="8" height="8" rx="1.5" />
            <path d="M19 8v6m10-6v6M19 34v6m10-6v6M8 19h6m-6 10h6m20-10h6m-6 10h6" />
          </>
        )}
      </svg>
    </span>
  );
}

export function SkillsSection({ locale }: { locale: Locale }) {
  const copy = getMessages(locale);

  return (
    <section className="content-section section-wrap skills-section" id="expertise">
      <ScrollReveal><SectionHeading eyebrow={copy.expertise.eyebrow} title={copy.expertise.title} intro={copy.expertise.intro} /></ScrollReveal>
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <ScrollReveal className="reveal-fill" key={group.name.en} delay={index * 100}>
            <article className={`skill-group skill-group--${index + 1}`}>
              <div className="skill-group-heading">
                <SkillCategoryIcon index={index} />
                <div className="skill-group-title">
                  <h3>{group.name[locale]}</h3>
                </div>
              </div>
              <ul className="tag-list">
                {group.skills.map((skill) => (
                  <li key={skill.en}>{skill[locale]}</li>
                ))}
              </ul>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
