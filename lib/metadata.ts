import type { Metadata } from "next";
import { site } from "@/data/site";

type BuildMetaParams = {
  title: string;
  description: string;
  path: string;
  image?: string;
};

export const buildMetadata = ({
  title,
  description,
  path,
  image,
}: BuildMetaParams): Metadata => {
  const url = `${site.url}${path}`;
  const ogImage = image || site.defaultOgImage;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "fr_FR",
      url,
      siteName: site.name,
      title,
      description,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
};
