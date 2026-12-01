import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import type { Locale } from "@/shared/types";
import { profile } from "@/content/portfolio";
import { getMessages } from "@/shared/i18n/messages";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/shared/ui/icons";
import { HolographicOrb } from "@/shared/ui/portfolio-motion";
import { withBasePath } from "@/shared/lib/site-paths";

function AnimatedNameWord({ word, delay }: { word: string; delay: number }) {
  return (
    <span className="hero-name-word" aria-hidden="true">
      {Array.from(word).map((letter, index) => (
        <span
          className="hero-letter"
          key={`${letter}-${index}`}
          style={{ "--letter-index": index, "--word-delay": `${delay}ms` } as CSSProperties}
        >
          {letter}
        </span>
      ))}
    </span>
  );
}

export function HeroSection({ locale }: { locale: Locale }) {
  const copy = getMessages(locale);
  const base = "";

  return (
    <section className="hero-section section-wrap" id="top" aria-labelledby="hero-title">
      <HolographicOrb />
      <div className="hero-copy">
        <h1 id="hero-title" aria-label="Heni Mezni">
          <AnimatedNameWord word="Heni" delay={0} />{" "}
          <AnimatedNameWord word="Mezni" delay={180} />
        </h1>
        <p className="hero-role">{profile.role[locale]}</p>
        <p className="hero-description">{copy.hero.intro}</p>
        <div className="hero-actions">
          <Link className="button button-primary" href={`${base}/#projects`}>
            {copy.hero.primary}
            <ArrowRightIcon />
          </Link>
          <Link className="button button-secondary" href={`${base}/#contact`}>
            {copy.hero.secondary}
            <ArrowUpRightIcon />
          </Link>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-orbit" aria-hidden="true">
        </div>
        <figure className="portrait-frame">
          <div className="portrait-image">
            <Image
              src={withBasePath(profile.photo)}
              alt={copy.hero.photoAlt}
              width={900}
              height={900}
              priority
              unoptimized
              sizes="(max-width: 680px) 90vw, 420px"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
