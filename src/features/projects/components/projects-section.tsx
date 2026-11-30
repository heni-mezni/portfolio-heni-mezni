import type { Locale } from "@/shared/types";
import { projects } from "@/content/portfolio";
import { getMessages } from "@/shared/i18n/messages";
import { SectionHeading } from "@/shared/ui/section-heading";
import { ScrollReveal } from "@/shared/ui/scroll-reveal";
import { ProjectCard } from "@/features/projects/components/project-card";

export function ProjectsSection({ locale }: { locale: Locale }) {
  const copy = getMessages(locale);

  return (
    <section className="content-section section-wrap projects-section" id="projects">
      <ScrollReveal><SectionHeading eyebrow={copy.projects.eyebrow} title={copy.projects.title} intro={copy.projects.intro} /></ScrollReveal>
      <div className="project-grid">{projects.map((project, index) => <ScrollReveal key={project.slug} delay={index * 80}><ProjectCard project={project} locale={locale} /></ScrollReveal>)}</div>
    </section>
  );
}
