import type { Metadata } from "next";
import { images, type ImageName } from "./images";
import { site } from "./site";

export function pageMeta(title: string, description: string, path: string, image: ImageName = "hero-beach"): Metadata {
  const { alt } = images[image];
  const og = [{ url: `/images/og/${image}.jpg`, width: 1200, height: 630, alt }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_PH", siteName: site.name, title: `${title} | ${site.name}`, description, url: path, images: og },
    twitter: { card: "summary_large_image" },
  };
}
