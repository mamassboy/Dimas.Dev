import { test, expect } from "@playwright/test";
import { projects } from "../data/portfolio";

test("the clock uses Jakarta even for visitors outside Indonesia", async ({browser,baseURL}) => {
  const page = await browser.newPage({baseURL, timezoneId: "America/New_York"});
  await page.clock.install({time: new Date("2026-12-28T16:59:15Z")});
  await page.goto("/");
  await expect(page.locator(".location time")).toHaveText("23:59 WIB");
  await page.clock.fastForward(60000);
  await expect(page.locator(".location time")).toHaveText("00:00 WIB");
  await page.close();
});

test("pause survives reload and the dialog suspends background motion", async ({page}) => {
  await page.setViewportSize({width:1440, height:1620});
  await page.goto("/");
  const track = page.locator(".track");
  const pause = page.locator(".pause");
  await expect(track).toHaveCSS("animation-play-state","running");
  await page.locator(".menu-toggle").click();
  await expect(track).toHaveCSS("animation-play-state","paused");
  await page.keyboard.press("Escape");
  await expect(track).toHaveCSS("animation-play-state","running");
  await pause.click();
  await page.reload();
  await expect(pause).toHaveAccessibleName("Resume motion");
  await expect(track).toHaveCSS("animation-play-state","paused");
  await pause.press("Space");
  await expect(track).toHaveCSS("animation-play-state","running");
  await page.emulateMedia({ reducedMotion:"reduce" });
  await expect(pause).toBeHidden();
  await expect(track).toHaveCSS("animation-name","none");
});

test("art direction, continuous marquee and collage bounds across breakpoints", async ({page}) => {
  await page.goto("/");
  for (const width of [1440, 1100, 1099, 768, 700, 699, 390, 320]) {
    await page.setViewportSize({width,height:860});
    const size = width <= 699 ? "-mobile" : width <= 1099 ? "-tablet" : "";
    const images = page.locator(".building .crop img");
    await images.first().scrollIntoViewIfNeeded();
    await expect.poll(() => images.evaluateAll(nodes => nodes.map(node =>
      new URL((node as HTMLImageElement).currentSrc || location.href).pathname)))
      .toEqual(["/art/agency"+size+".svg","/art/invitations"+size+".webp"]);
    const reel = page.locator(".reel .crop");
    await reel.scrollIntoViewIfNeeded();
    const art = await reel.locator("img").evaluateAll(async elements => {
      const nodes = elements as HTMLImageElement[];
      // Some bleed tiles sit fully outside the crop at this scroll position.
      await Promise.all(nodes.map(n => { n.loading = "eager"; return n.decode(); }));
      return nodes.map(n => new URL(n.currentSrc).pathname.split("/").pop()!.split(".")[0]);
    });
    expect(art.length).toBe(9);
    expect([...new Set(art)].sort()).toEqual(projects.map(p=>p.slug).sort());
    const geometry = await page.evaluate(() => {
      const bounds = (query: string) => document.querySelector(query)!.getBoundingClientRect();
      const first = bounds(".track ul"), second = bounds(".track ul + ul");
      const center = bounds(".strip:nth-child(2) .tile:nth-child(2)");
      const reel = bounds(".reel .crop");
      return {
        gap:Math.abs(second.left - first.right),
        distance:Math.abs(first.width - bounds(".track").width),
        offset:Math.abs((center.left + center.width / 2 - reel.left) / reel.width - .5),
      };
    });
    expect(geometry.distance).toBeLessThan(1);
    expect(geometry.gap).toBeLessThan(1);
    expect(geometry.offset).toBeLessThan(.05);
  }
});

test("reduced motion shows every message at 320px without clipping", async ({page}) => {
  await page.setViewportSize({width:320,height:740});
  await page.emulateMedia({reducedMotion:"reduce"});
  await page.goto("/");
  const marquee = page.locator(".marquee");
  await expect(marquee.locator("li:visible")).toHaveCount(4);
  expect(await marquee.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
});
