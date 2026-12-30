import { screenshots } from "./support";
import { test, expect, Page } from "@playwright/test";
import { projects } from "../data/portfolio";

async function ready(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(image => {
      image.loading = "eager";
      return image.decode();
    }));
  });
}

test.describe.configure({mode:"parallel"});
const widths = [1440, 768, 390, 1920, 1280, 1024, 430, 375, 320];
for (const width of widths) {
  test(`layout ${width}px`, async ({ browser, baseURL }) => {
    const height = width <= 430 ? 844 : width === 768 ? 1024 : 950;
    const page = await browser.newPage({
      baseURL, viewport: { width, height }, reducedMotion: "no-preference", hasTouch: width <= 768,
    });
    const errors: string[] = [];
    page.on("console", msg => { if (msg.type() === "error" || msg.type() === "warning") errors.push(msg.text()); });
    page.on("pageerror", error => errors.push(error.message));
    page.on("response", response => { if (response.status() >= 400) errors.push(response.url()); });
    page.on("requestfailed", request => errors.push(request.url()));
    for (const slug of ["", ...projects.map(p => p.slug)]) {
      const url = slug ? "/projects/" + slug : "/";
      const response = await page.goto(url);
      expect(response?.status()).toBe(200);
      await ready(page);
      const overflow = await page.evaluate(() => {
        const outside = [...document.querySelectorAll("h1,h2,h3,a,button,summary,table,.display,.intro,.project,.story > p")]
          .filter(node => {
            const rect = node.getBoundingClientRect();
            return rect.width && (rect.left < -1 || rect.right > innerWidth + 1 || node.scrollWidth > node.clientWidth + 2);
          });
        return [document.documentElement.scrollWidth - innerWidth,
          ...outside.map(el => el.tagName + " " + el.className + " " + el.textContent?.slice(0,40))];
      });
      expect.soft(overflow, url).toEqual([0]);
      if (slug === "mcdonalds-3d") {
        const lines = await page.locator("h1").evaluate(heading =>
          heading.getBoundingClientRect().height / parseFloat(getComputedStyle(heading).lineHeight));
        expect(Math.round(lines)).toBe(1);
      }
      expect(await page.locator('a:not([href]),a[href=""],a[href="#"],a a').count()).toBe(0);
      if (!slug) {
        const covers = await page.locator(".project .crop").evaluateAll(items => items.map(el => {
          const {top, bottom} = el.getBoundingClientRect();
          return {top, bottom};
        }));
        for (let i = 1; i < covers.length; i++) {
          const previous = covers[i - 1], current = covers[i];
          if (width >= 700 && i % 2 === 1) {
            expect(Math.abs(current.top - previous.top)).toBeLessThan(1);
            expect(Math.abs(current.bottom - previous.bottom)).toBeLessThan(1);
          } else {
            expect(current.top).toBeGreaterThan(previous.bottom);
          }
        }
        await page.waitForTimeout(750);
        await page.getByRole("button", {name:"Pause motion"}).click();
        await page.evaluate(() => window.scrollTo(0,0));
        await page.screenshot({ path: `${screenshots}/${width}/home.png`, fullPage: true, animations:"disabled" });
        if ([1440,768,390].includes(width)) {
          for (const id of ["hero", "expertise", "projects", "about", "lab", "experience", "building", "contact"]) {
            const section = page.locator(id === "hero" ? ".hero" : "#" + id);
            await section.scrollIntoViewIfNeeded();
            await page.waitForTimeout(id === "contact" ? 800 : 100);
            await section.screenshot({ path: `${screenshots}/${width}/${id}.png`, animations:"disabled" });
          }
        }
      } else if ([1440,768,390,320].includes(width)) {
        await page.screenshot({ path: `${screenshots}/${width}/${slug}.png`, fullPage: true });
      }
    }
    expect(errors).toEqual([]);
    await page.close();
  });
}
