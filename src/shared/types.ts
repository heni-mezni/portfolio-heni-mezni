export type Locale = "en" | "fr";

export type LocalizedText = Record<Locale, string>;

export type Project = {
  slug: string;
  title: LocalizedText;
  organization?: LocalizedText;
  period: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  details: LocalizedText[];
};

export type CommunityEvent = {
  slug: string;
  title: LocalizedText;
  photos: { src: string; alt: LocalizedText }[];
};

export type SkillGroup = {
  name: LocalizedText;
  skills: LocalizedText[];
};

export type Education = {
  degree: LocalizedText;
  institution: LocalizedText;
  location: LocalizedText;
  period: LocalizedText;
  detail?: LocalizedText;
};
