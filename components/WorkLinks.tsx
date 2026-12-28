"use client";

import { ReactNode } from "react";

const key = "work-position";

export function WorkLink({ slug, children }: { slug: string; children: ReactNode }) {
  return <a id={`work-${slug}`} href={`/projects/${slug}`} className="project"
    onClick={event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      try {
        sessionStorage.setItem(key, JSON.stringify({ slug, width: innerWidth,
          offset: event.currentTarget.getBoundingClientRect().top }));
      } catch { /* Storage may be blocked. The gallery anchor still works. */ }
    }}>{children}</a>;
}

export function BackToWork() {
  return <a className="pill" href="/#projects" onClick={event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    try {
      if (sessionStorage.getItem(key)) sessionStorage.setItem("return-to-work", "yes");
    } catch { /* Fall through to native navigation. */ }
  }}>Back to Work</a>;
}

export function restoreWork() {
  try {
    if (location.hash !== "#projects" || !sessionStorage.getItem("return-to-work")) return;
    const { slug, offset, width } = JSON.parse(sessionStorage.getItem(key) || "{}");
    sessionStorage.removeItem("return-to-work");
    sessionStorage.removeItem(key);
    const card = document.getElementById("work-" + slug);
    if (!card) return;
    card.focus({ preventScroll: true });
    window.scrollBy(0, card.getBoundingClientRect().top - (width === innerWidth ? offset : 30));
  } catch { /* Keep the standard #projects destination. */ }
}
