import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// GSAP owns the synchronized scroll sequence when installed. The CSS entrance
// still works independently during hydration and if the animation chunk fails.
export function installTimeline(reel, media, sky) {
  gsap.registerPlugin(ScrollTrigger);
  const motion = gsap.matchMedia();
  motion.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: reel, start: "top bottom", end: "bottom top",
        scrub: 0.48, invalidateOnRefresh: true,
      },
    });
    timeline.fromTo(media, { y: -18 }, { y: 18, ease: "none" });
  });
  motion.add("(prefers-reduced-motion: no-preference)", () => {
    if (!sky.classList.contains("rise")) {
      gsap.from(sky, {
        yPercent: 80, duration: 0.72, ease: "power2.out", clearProps: "transform",
        scrollTrigger: { trigger: sky.parentElement, start: "top bottom", once: true },
      });
    }
  });
  const resize = new ResizeObserver(() => ScrollTrigger.refresh());
  resize.observe(document.querySelector("main"));
  return () => {
    resize.disconnect();
    motion.revert();
  };
}
