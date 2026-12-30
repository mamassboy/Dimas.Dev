import type { Metadata } from "next";

const configured = process.env.SITE_URL?.trim();
const productionHost = process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL;
// Keep indexing opt-in via SITE_URL while sharing public URLs on Vercel.
export const site = configured ? new URL(configured) : undefined;
export const origin = site ?? new URL(productionHost ? `https://${productionHost}` : "http://127.0.0.1:3000");

export function metadataFor(title: string, description: string, path = "/", image = "/art/reel.webp"): Metadata {
  return {
    title, description,
    metadataBase: origin,
    ...(site && { alternates: { canonical: path } }),
    openGraph: {
      type: "website", siteName: "DIMAS.DEV", title, description, locale: "en_US",
      url: new URL(path, origin), images: [{ url: new URL(image, origin), alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [new URL(image, origin)] },
  };
}
