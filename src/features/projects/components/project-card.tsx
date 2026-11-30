"use client";

import Image from "next/image";
import type { PointerEvent as ReactPointerEvent } from "react";
import type { Locale, Project } from "@/shared/types";
import { withBasePath } from "@/shared/lib/site-paths";

export function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const tiltCard = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty("--card-rotate-x", `${(-y * 5).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--card-rotate-y", `${(x * 7).toFixed(2)}deg`);
  };

  const resetCard = (event: ReactPointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--card-rotate-x", "0deg");
    event.currentTarget.style.setProperty("--card-rotate-y", "0deg");
  };

  return (
    <article className="project-card" onPointerMove={tiltCard} onPointerLeave={resetCard}>
      <div className="project-image-wrap">
        <Image src={withBasePath(project.image)} alt={project.imageAlt[locale]} width={1672} height={941} unoptimized sizes="(max-width: 1100px) 92vw, 1200px" />
      </div>
      <div className="project-card-content">
        <h3>{project.title[locale]}</h3>
        <div className="project-meta">
          {project.organization ? <p className="project-organization">{project.organization[locale]}</p> : null}
          <span>{project.period[locale]}</span>
        </div>
        <ul className="project-approach">{project.details.map((detail) => <li key={detail[locale]}>{detail[locale]}</li>)}</ul>
      </div>
    </article>
  );
}
