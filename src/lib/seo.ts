import type { Metadata } from "next";
import { imageDimensions } from "./images";
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://haloworks.ae"
).replace(/\/$/, "");
export const absoluteUrl = (path = "/") => `${siteUrl}${path}`;
export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image = "hero-natural",
  article = false,
): Metadata {
  const fullTitle = `${title} | Halo Works`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      title: fullTitle,
      description,
      url: absoluteUrl(path),
      siteName: "Halo Works",
      locale: "en_AE",
      type: article ? "article" : "website",
      images: [
        {
          url: absoluteUrl(`/images/${image}.webp`),
          ...imageDimensions(image),
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [absoluteUrl(`/images/${image}.webp`)],
    },
  };
}
export const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": absoluteUrl("/#organization"),
  name: "Halo Works",
  legalName: "Halo Works LLC-FZ",
  url: siteUrl,
  logo: absoluteUrl("/halo-works-wordmark.webp"),
  image: absoluteUrl("/images/hero-courtyard.webp"),
  description:
    "Affordable renovation company in Dubai for apartment renovation, room upgrades, flat refreshes, fitted storage and small office, shop and café interiors. Part of the Halo group; Halo Interiors handles villa renovation, luxury homes and full fit-out.",
  email: "info@haloworks.ae",
  telephone: "+971566442008",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  areaServed: { "@type": "City", name: "Dubai" },
  sameAs: [
    "https://www.youtube.com/@haloworksllc",
    "https://www.instagram.com/haloworksllc/",
    "https://www.pinterest.com/haloworksuae/",
    "https://www.tiktok.com/@haloworkllc",
    "https://www.facebook.com/profile.php?id=61589612106010",
  ],
  parentOrganization: {
    "@type": "Organization",
    name: "Halo Interiors",
    url: "https://halo.ae/",
  },
};
