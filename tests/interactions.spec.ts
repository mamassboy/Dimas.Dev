import { screenshots } from "./support";
import { test, expect, type Page } from "@playwright/test";
import { contact, sections, expertise, projects, experiments } from "../data/portfolio";

async function checkLinks(page: Page) {
  for (const anchor of await page.locator('a[href^="https:"]').all()) {
    await expect(anchor).toHaveAttribute("target", "_blank");
    await expect(anchor).toHaveAttribute("rel", "noopener noreferrer");
  }
  expect(await page.locator("a a").count()).toBe(0);
}

for (const width of [1440, 768, 390, 320]) {
  test.describe(`interactions at ${width}`, () => {
    const touch = width < 1440;
    test.use({ viewport: { width, height: width === 320 ? 720 : width === 390 ? 844 : width === 768 ? 1024 : 950 }, hasTouch: touch, reducedMotion: "reduce" });

    test("menu, focus, anchors and Back to Top", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator("time")).toHaveText(/^\d\d:\d\d WIB$/);
      const trigger = page.getByRole("button", {name:"Open navigation"});
      await trigger.focus();
      await page.keyboard.press("Enter");
      const close = page.getByRole("button", {name:"Close navigation"});
      await expect(close).toBeFocused();
      await page.screenshot({path: `${screenshots}/${width}/menu.png`});
      await page.keyboard.press("Shift+Tab");
      await page.keyboard.press("Shift+Tab");
      await expect(page.locator("#menu .menu-bottom a")).toBeFocused();
      await page.keyboard.press("Escape");
      await expect(trigger).toBeFocused();
      for (const [id] of sections) {
        if (touch) await trigger.tap(); else await trigger.click();
        const target = page.locator(`#menu nav a[href="#${id}"]`);
        await expect(target).toBeVisible();
        if (touch) await target.tap(); else await target.press("Enter");
        await expect(page.locator("dialog")).toBeHidden();
        await expect(page.locator("#" + id)).toBeFocused();
        await expect(page).toHaveURL(new RegExp("#" + id + "$"));
        await expect(page.locator("#" + id)).toBeInViewport();
      }
      await page.locator(".top").click();
      await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    });

    test("four fields and five flow-based research results", async ({page}) => {
      await page.goto("/");
      for (const [i, [,description]] of expertise.entries()) {
        const button = page.locator(".field button").nth(i);
        if (touch) await button.tap();
        else {
          await button.hover();
          await expect(page.locator(".hint")).toHaveText(description);
          await button.press("Enter");
        }
        await expect(page.locator(".hint")).toHaveText(description);
        await expect(button).toHaveAttribute("aria-pressed","true");
        await expect(page.locator(".sample").nth(i)).toHaveCSS("opacity","1");
        if (i === 2) await page.locator("#expertise").screenshot({path: `${screenshots}/${width}/expertise-open.png`});
        if (touch) await button.tap(); else await button.press("Enter");
        await expect(button).toHaveAttribute("aria-pressed","false");
      }
      for (const [i, {result}] of experiments.entries()) {
        const row = page.locator("details").nth(i);
        const before = await page.locator("#experience").evaluate(el => (el as HTMLElement).offsetTop);
        const summary = row.locator("summary");
        if (touch) await summary.tap(); else await summary.press("Space");
        await expect(row.locator(".result")).toBeVisible();
        await expect(row.locator(".result p")).toHaveText(result);
        if (i === 1) await page.locator("#lab").screenshot({path: `${screenshots}/${width}/lab-open.png`});
        expect(await page.locator("#experience").evaluate(el => (el as HTMLElement).offsetTop)).toBeGreaterThan(before);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
        await summary.click();
        await expect(row.locator(".result")).toBeHidden();
      }
      await expect(page.getByRole("button", {name:"Download Resume"})).toBeDisabled();
    });

    test("contact destinations and project targets", async ({page}) => {
      await page.goto("/");
      await checkLinks(page);
      expect(await page.locator(".project").evaluateAll(items => items.map(el => el.getAttribute("href"))))
        .toEqual(projects.map(p => "/projects/" + p.slug));
      for (const selector of ["header .talk","footer .talk","header .address"]) {
        await expect(page.locator(selector)).toHaveAttribute("href",contact.email);
      }
      const destinations = [contact.linkedin, contact.instagram, contact.github, contact.website, contact.services, contact.email];
      expect(contact.website as string).not.toBe(contact.services);
      expect(await page.locator("footer nav a").evaluateAll(items => items.map(el => el.getAttribute("href")))).toEqual(destinations);
      await expect(page.locator("#building h3").first().locator("..")).toHaveAttribute("href",contact.website);
      await expect(page.getByRole("link",{name:/Discuss a project/})).toHaveAttribute("href",contact.services);
      await expect(page.locator("#building article").last().getByRole("link")).toHaveAttribute("href","/projects/ngundang");
      if (touch) {
        for (const anchor of await page.locator("a:visible:not(.skip),button:visible,summary").all()) {
          const box = await anchor.boundingBox();
          expect(box?.height, await anchor.textContent() ?? "").toBeGreaterThanOrEqual(44);
          expect(box!.x).toBeGreaterThanOrEqual(0);
          expect(box!.x + box!.width).toBeLessThanOrEqual(width);
        }
      }
      await page.locator("#work-dc-technologies").click();
      await expect(page).toHaveURL(/projects\/dc-technologies$/);
      await expect(page.getByRole("link",{name:/Visit website/})).toHaveAttribute("href",contact.website);
      await expect(page.getByRole("link",{name:/Explore services/})).toHaveAttribute("href",contact.services);
      await checkLinks(page);
    });
  });
}

test("McDonald’s preview switches between both views by touch and keyboard without JavaScript", async ({browser, baseURL}) => {
  const page = await browser.newPage({baseURL, javaScriptEnabled: false, hasTouch: true, viewport: {width: 320, height: 690}});
  await page.goto("/");
  await page.locator("#work-mcdonalds-3d").tap();
  await expect(page.getByRole("heading", {level: 1})).toHaveText("McDonald’s 3D");
  const preview = page.getByRole("group", {name: "Product preview"});
  const live = preview.getByRole("link", {name: /Live demo/});
  await expect(live).toHaveAttribute("href", "https://clonemcd.vercel.app/");
  await expect(page.getByRole("link", {name: /Live demo/})).toHaveCount(1);
  const layers = preview.getByText("Layers", {exact: true});
  const controls = await Promise.all([layers.boundingBox(), live.boundingBox()]);
  expect(controls[0]!.y).toBeCloseTo(controls[1]!.y, 0);
  const visibleImage = preview.getByRole("img");
  await expect(visibleImage).toHaveAttribute("src", "/art/case-mcdonalds-3d.webp");
  await layers.tap();
  await expect(visibleImage).toHaveAttribute("src", "/art/case-mcdonalds-3d-layers.webp");
  await preview.getByRole("radio", {name: "Layers"}).press("ArrowLeft");
  await expect(visibleImage).toHaveAttribute("src", "/art/case-mcdonalds-3d.webp");
  await page.close();
});

test("case studies, refresh, next and return position", async ({page}) => {
  await page.goto("/");
  const first = page.locator(".project").first();
  await first.evaluate(el=>el.scrollIntoView({block:"center"}));
  const initial = (await first.boundingBox())!.y;
  await first.click();
  for (const [i,p] of projects.entries()) {
    await expect(page).toHaveURL(new RegExp(p.slug + "$"));
    expect((await page.reload())?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(p.title);
    await expect(page.locator(".story")).toHaveCount(p.views ? 5 : 8);
    for (const text of [p.overview, p.role, p.problem, p.process, p.result, p.learnings]) {
      await expect(page.getByText(text, {exact:true})).toBeVisible();
    }
    if (p.views) await expect(page.locator(".case-title .stack li")).toHaveText(p.stack);
    await checkLinks(page);
    for (const {target,label} of p.actions) {
      await expect(page.locator(".case-actions a").filter({hasText:label})).toHaveAttribute("href",contact[target]);
    }
    const next = page.locator(".next-project");
    await expect(next).toHaveAttribute("href","/projects/" + projects[(i+1)%projects.length].slug);
    await next.click();
  }
  await expect(page).toHaveURL("/projects/" + projects[0].slug);
  await page.getByRole("link",{name:/back to work/i}).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect.poll(async () => Math.abs((await first.boundingBox())!.y - initial)).toBeLessThan(6);
  expect((await page.goto("/projects/invalid"))?.status()).toBe(404);
  await expect(page.locator("h1")).toContainText("missing");
});

test("pause, viewport, hover limits and native navigation",async({page})=>{
  await page.goto("/");
  const pause = page.locator(".pause");
  const seal = page.locator(".seal img");
  await page.setViewportSize({width:1280,height:950});
  await pause.evaluate(el => el.scrollIntoView({block:"end"}));
  await expect(seal).toBeInViewport();
  await expect(pause).toBeInViewport();
  await expect(seal).toHaveCSS("animation-play-state","running");
  await pause.click();
  await expect(seal).toHaveCSS("animation-play-state","paused");
  await pause.click();
  await expect(page.locator(".track")).toHaveCSS("animation-play-state","running");
  await page.locator(".scroll-link").click();
  await expect(page.locator("#expertise")).toBeInViewport();
  await expect(seal).toHaveCSS("animation-play-state","paused");
  await page.locator("footer .talk").hover({position:{x:10,y:15}});
  await page.waitForTimeout(400);
  const x = await page.locator("footer .talk span").evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).e);
  expect(x).toBeLessThan(0);
  expect(Math.abs(x)).toBeLessThanOrEqual(8);
  await page.emulateMedia({reducedMotion:"reduce"});
  await expect(page.locator("footer .talk span")).toHaveCSS("transform","none");
});

test("static content and lab without JavaScript", async ({browser,baseURL}) => {
  const page = await browser.newPage({baseURL,javaScriptEnabled:false});
  await page.goto("/");
  await expect(page.locator("h1 img")).toHaveCount(2);
  await expect(page.locator(".static-nav a")).toHaveCount(7);
  await expect(page.locator(".static-skill:visible")).toHaveCount(4);
  await expect(page.locator(".menu-toggle")).toBeHidden();
  await page.locator('.static-nav a[href="#expertise"]').click();
  await expect(page.locator("#expertise")).toBeInViewport();
  await expect(page.locator(".project")).toHaveCount(projects.length);
  await page.locator("summary").first().click();
  await expect(page.locator(".result").first()).toBeVisible();
  await page.close();
});

test("WCAG checks on home, menu and projects",async({page})=>{
  for(const path of ["/", "menu", ...projects.map(p=>"/projects/"+p.slug)]) {
    if(path === "menu") await page.locator(".menu-toggle").click();
    else {
      await page.goto(path);
      await page.addScriptTag({path:require.resolve("axe-core/axe.min.js")});
    }
    await page.evaluate(()=>document.fonts.ready);
    const violations = await page.evaluate(async ()=>{
      const axe = (window as unknown as {axe: typeof import("axe-core")}).axe;
      const {violations} = await axe.run({ runOnly: ["wcag2a","wcag2aa","wcag21a","wcag21aa"] });
      return violations.map(v=>[v.id,v.nodes.slice(0,3).map(n=>n.target)]);
    });
    expect.soft(violations,path).toEqual([]);
  }
});
