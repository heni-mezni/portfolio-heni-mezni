import type { Metadata } from "next";
import type { Locale } from "@/shared/types";
import { getMessages } from "@/shared/i18n/messages";
import { profile } from "@/content/portfolio";
import { withBasePath } from "@/shared/lib/site-paths";

const siteUrl = new URL(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/`, "https://heni-mezni.github.io");

export function portfolioMetadata(locale: Locale): Metadata {
  const copy = getMessages(locale);
  return {
    metadataBase: siteUrl,
    title: copy.metadata.title,
    description: copy.metadata.description,
    applicationName: "Heni Mezni Portfolio",
    authors: [{ name: profile.name }],
    openGraph: {
      type: "website",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      title: copy.metadata.title,
      description: copy.metadata.description,
    },
    icons: { icon: withBasePath("/favicon.svg"), shortcut: withBasePath("/favicon.svg") },
  };
}
