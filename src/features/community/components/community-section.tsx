import Image from "next/image";
import type { Locale } from "@/shared/types";
import { communityEvents } from "@/content/portfolio";
import { getMessages } from "@/shared/i18n/messages";
import { SectionHeading } from "@/shared/ui/section-heading";
import { ScrollReveal } from "@/shared/ui/scroll-reveal";
import { withBasePath } from "@/shared/lib/site-paths";

export function CommunitySection({ locale }: { locale: Locale }) {
  const copy = getMessages(locale);

  return (
    <section className="content-section community-section" id="community">
      <div className="section-wrap">
        <ScrollReveal><SectionHeading eyebrow={copy.community.eyebrow} title={copy.community.title} intro={copy.community.intro} /></ScrollReveal>
        <div className="community-grid">
          {communityEvents.map((event, index) => (
            <ScrollReveal className="reveal-fill" delay={index * 110} key={event.slug}>
            <article className="community-card">
              <div className="community-gallery">
                {event.photos.map((photo) => (
                  <div className="community-photo" key={photo.src}>
                    <Image src={withBasePath(photo.src)} alt={photo.alt[locale]} fill sizes="(max-width: 680px) 48vw, (max-width: 1100px) 30vw, 20vw" />
                  </div>
                ))}
              </div>
              <div className="community-card-content">
                <h3>{event.title[locale]}</h3>
              </div>
            </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
