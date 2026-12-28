import type { Viewport } from "next";
import { profile } from "@/data/portfolio";
import { metadataFor } from "@/data/seo";
import "@fontsource-variable/space-grotesk/latin.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./globals.css";
import "./responsive.css";

export const metadata = {
  ...metadataFor("DIMAS.DEV — Dimas Arya Arjuna", profile.introduction),
  icons: { icon: "/icons/daa.svg" },
};
export const viewport: Viewport = { themeColor: "#0A0A0C" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}

