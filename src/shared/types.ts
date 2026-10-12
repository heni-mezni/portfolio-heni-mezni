export type Locale = "en" | "fr";

export type LocalizedText = Record<Locale, string>;

export type Project = {
  slug: string;
  title: LocalizedText;
  category: LocalizedText;
  organization?: LocalizedText;
  period?: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  summary: LocalizedText;
  context: LocalizedText;
  approach: LocalizedText[];
  outcome: LocalizedText;
  technologies: string[];
  featured: boolean;
};

export type CommunityEvent = {
  slug: string;
  title: LocalizedText;
  photos: { src: string; alt: LocalizedText }[];
};

export type SkillGroup = {
  name: LocalizedText;
  skills: string[];
};
