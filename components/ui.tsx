import Image from "next/image";
import type { ReactNode } from "react";
import { contact, profile } from "@/data/portfolio";

export function Icon({ name = "arrow" }: { name?: "arrow" | "menu" | "close" | "globe" }) {
  const [width, height] = { arrow: [24, 24], menu: [46, 46], close: [48, 48], globe: [92, 62] }[name];
  return <Image src={`/icons/${name}.svg`} width={width} height={height} alt="" className={name} />;
}

export function Brand({ href = "/#home" }: { href?: string }) {
  return <a className="brand" href={href} aria-label="Dimas Arya Arjuna, home">
    <Image src="/icons/daa.svg" alt="DAA" width={92} height={35} priority />
  </a>;
}

export function Outbound({ href, children, className }: {
  href: string; children: ReactNode; className?: string;
}) {
  const external = href.startsWith("https://");
  return <a href={href} className={className}
    {...external && { target: "_blank", rel: "noopener noreferrer" }}>
    {children}{external && <span className="sr-only"> (opens in a new tab)</span>}
  </a>;
}

export function Talk() {
  return <a href={contact.email} className="pill talk" aria-label={`Let's talk, email ${profile.name}`}>
    <span>Let&apos;s talk <Icon /></span>
  </a>;
}

export function Index({ children }: { children: ReactNode }) {
  return <h2 className="index"><span aria-hidden="true">{"//"}</span><span>{children}</span><span aria-hidden="true">{"//"}</span></h2>;
}

export function Stack({ items }: { items: string[] }) {
  return <ul className="stack" aria-label="Technology stack">
    {items.map(item => <li key={item}>{item}</li>)}
  </ul>;
}

const vectors = new Set(["dc-technologies", "seal", "agency"]);

export function Art({ name, alt, priority = false }: { name: string; alt: string; priority?: boolean }) {
  const ext = vectors.has(name) ? "svg" : "webp";
  const image = <Image src={`/art/${name}.${ext}`} alt={alt} fill priority={priority} />;
  if (name !== "agency" && name !== "invitations") return image;
  return <picture>
    <source media="(max-width: 699px)" srcSet={`/art/${name}-mobile.${ext}`} />
    <source media="(max-width: 1099px)" srcSet={`/art/${name}-tablet.${ext}`} />
    {image}
  </picture>;
}

// In an offline preview the three fixed signature lines use Figma's original
// letterforms. Keep their HTML equivalents for assistive technology and print.
export function Signature({ name, children }: { name: "place" | "roles" | "contact"; children: ReactNode }) {
  if (process.env.NEXT_PUBLIC_DISPLAY_FONT === "true") return <>{children}</>;
  const [width, height] = { place: [503,201], roles: [647,207], contact: [660,210] }[name];
  return <span className="signature">
    <span className="signature-copy">{children}</span>
    <Image src={`/art/${name}.svg`} alt="" width={width} height={height} />
  </span>;
}
