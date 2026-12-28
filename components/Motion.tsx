"use client";

import { useEffect, useState } from "react";
import { restoreWork } from "./WorkLinks";

export default function Motion() {
  const [paused, pause] = useState(false);
  function toggleMotion() {
    pause(!paused);
    try { sessionStorage.setItem("pause-motion", String(!paused)); }
    catch { /* Private browsing can disable storage. */ }
  }

  useEffect(() => {
    try { pause(sessionStorage.getItem("pause-motion") === "true"); }
    catch { /* The in-page control still works without storage. */ }
    const controller = new AbortController();
    const { signal } = controller;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = matchMedia("(hover:hover) and (pointer:fine)");
    const loops = document.querySelectorAll<HTMLElement>("[data-loop]");
    const sky = document.querySelector<HTMLElement>(".sky");
    const visible = new Set<Element>();
    let disposeTimeline: (() => void) | undefined;
    function updateLoops() {
      loops.forEach(loop => {
        loop.dataset.visible = String(visible.has(loop) && !document.hidden);
      });
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
        if (entry.target === sky && entry.isIntersecting && !disposeTimeline) {
          sky.classList.add("rise");
          observer.unobserve(sky);
        }
      });
      updateLoops();
    });
    document.addEventListener("visibilitychange", updateLoops, { signal });
    loops.forEach(loop => observer.observe(loop));
    if (sky) observer.observe(sky);

    const reset: (() => void)[] = [];
    function track(selector: string, target: string, limit: number) {
      document.querySelectorAll<HTMLElement>(selector).forEach(node => {
        const images = node.querySelectorAll<HTMLElement>(target);
        function clear() { images.forEach(el => el.style.removeProperty("transform")); }
        reset.push(clear);
        node.addEventListener("pointerleave", clear, { signal });
        node.addEventListener("pointercancel", clear, { signal });
        node.addEventListener("blur", clear, { signal });
        node.addEventListener("pointermove", event => {
          if (!pointer.matches || reduce.matches || event.pointerType !== "mouse") return;
          const rect = node.getBoundingClientRect();
          const bounded = (ratio: number) => Math.min(1, Math.max(-1, ratio * 2 - 1)) * limit;
          const x = bounded((event.clientX - rect.left) / rect.width);
          const y = bounded((event.clientY - rect.top) / rect.height);
          images.forEach(el => {
            el.style.transform = `translate(${x}px, ${y}px)`;
          });
        }, { signal });
      });
    }
    track(".talk", "span", 8);
    track(".fields", ".sample", 12);

    let scrolling = 0, parallax = 0;
    const reel = document.querySelector<HTMLElement>(".reel .crop");
    const media = reel?.querySelector<HTMLElement>(".reel-media");
    function shift() {
      parallax = 0;
      if (!reel || !media || disposeTimeline) return;
      if (reduce.matches || !pointer.matches) return media.style.removeProperty("transform");
      const { height, top } = reel.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, (2 * top + height - innerHeight) / (height + innerHeight)));
      media.style.transform = `translateY(${progress * -18}px)`;
    }
    function onScroll() {
      if (!disposeTimeline && !parallax && reel && visible.has(reel)) parallax = requestAnimationFrame(shift);
    }
    if (reel) observer.observe(reel);
    shift();
    if (process.env.NEXT_PUBLIC_GSAP === "true" && reel && media && sky) {
      import("./timeline").then(({ installTimeline }) => {
        if (signal.aborted) return;
        media.style.removeProperty("transform");
        disposeTimeline = installTimeline(reel, media, sky);
        reel.dataset.timeline = "gsap";
      }).catch(() => shift());
    }
    window.addEventListener("scroll", onScroll, { passive: true, signal });
    window.addEventListener("resize", onScroll, { signal });
    function stop() { cancelAnimationFrame(scrolling); }
    function resetMotion() { stop(); reset.forEach(clear => clear()); shift(); }
    reduce.addEventListener("change", resetMotion, { signal });
    pointer.addEventListener("change", resetMotion, { signal });
    for (const event of ["wheel", "touchstart", "pointerdown", "keydown"]) {
      window.addEventListener(event, stop, { passive: true, signal });
    }
    document.addEventListener("click", event => {
      const anchor = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.defaultPrevented) return;
      const target = document.getElementById(anchor.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      stop();
      if (location.hash !== anchor.hash) history.pushState(null, "", anchor.hash);
      target.focus({ preventScroll: true });
      const start = window.scrollY;
      const delta = Math.min(target.getBoundingClientRect().top, document.documentElement.scrollHeight - innerHeight - start);
      if (reduce.matches || !pointer.matches) return window.scrollTo(0, start + delta);
      const time = performance.now();
      function tick(now: number) {
        const t = Math.min(1, (now - time) / 620);
        window.scrollTo(0, start + delta * (1 - Math.pow(1 - t, 3)));
        if (t < 1) scrolling = requestAnimationFrame(tick);
      }
      scrolling = requestAnimationFrame(tick);
    }, { signal });

    if (location.hash === "#projects") {
      document.fonts.ready.then(() => { if (!signal.aborted) restoreWork(); });
    }
    return () => {
      controller.abort();
      observer.disconnect();
      disposeTimeline?.();
      stop();
      cancelAnimationFrame(parallax);
      reset.forEach(clear => clear());
      media?.style.removeProperty("transform");
    };
  }, []);
  return <button type="button" aria-pressed={paused} className="pause"
    aria-label={paused ? "Resume motion" : "Pause motion"} onClick={toggleMotion} />;
}
