import { expect,test } from "@playwright/test";
import { projects } from "../data/portfolio";

test("SEO metadata, icon, crawler rules and sitemap URLs", async ({request,page}) => {
  const paths = ["/", ...projects.map(project => "/projects/" + project.slug)];
  const xml = await (await request.get("/sitemap.xml")).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]));
  expect(urls.map(url=>url.pathname)).toEqual(paths);
  const robots = await (await request.get("/robots.txt")).text();
  const configured = process.env.SITE_URL?.trim();
  const productionHost = process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (configured) {
    expect(urls[0].origin).toBe(new URL(configured).origin);
    expect(robots).toContain(urls[0].origin + "/sitemap.xml");
  } else {
    expect(robots).toContain("Disallow: /");
    if (productionHost) expect(urls[0].origin).toBe(`https://${productionHost}`);
  }
  for (const path of paths) {
    await page.goto(path);
    await expect(page).toHaveTitle(/DIMAS\.DEV/);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.+/);
    const image = new URL((await page.locator('meta[property="og:image"]').getAttribute("content"))!);
    expect(image.origin).toBe(urls[0].origin);
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute("content", image.href);
    expect((await request.get(image.pathname)).ok()).toBeTruthy();
    const icon = await page.locator('link[rel="icon"]').getAttribute("href");
    expect(icon).toBe("/icons/daa.svg");
    expect((await request.get(icon!)).headers()["content-type"]).toMatch(/svg/);
  }
  for (const missing of ["/projects/not-a-project","/nothing-here"]) {
    expect((await page.goto(missing))?.status()).toBe(404);
    await expect(page.getByRole("link",{name:/back to work/i})).toHaveAttribute("href","/#projects");
  }
});

test("all cards open their own study and restore the gallery on touch", async ({browser,baseURL}) => {
  const page = await browser.newPage({ baseURL, hasTouch:true, viewport:{width:320,height:690}, reducedMotion:"reduce" });
  await page.goto("/");
  for(const [index,project] of projects.entries()){
    const card = page.locator(".project").nth(index);
    await card.tap();
    await expect(page.locator("h1")).toHaveText(project.title);
    await expect(page).toHaveURL(new RegExp("/projects/" + project.slug + "$"));
    const actions = page.locator(".case-actions a");
    for (const action of await actions.all()) {
      const bounds = (await action.boundingBox())!;
      expect(bounds.height).toBeGreaterThanOrEqual(44);
      expect(bounds.x + bounds.width).toBeLessThanOrEqual(320);
    }
    await page.getByRole("link",{name:/back to work/i}).tap();
    await expect(card).toBeInViewport();
  }
  await page.close();
});
