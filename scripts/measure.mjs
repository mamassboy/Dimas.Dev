// Local lab measurements from Chromium. No Lighthouse score is estimated.
import { chromium } from "@playwright/test";
import { writeFile, mkdir } from "node:fs/promises";

const baseURL = "http://127.0.0.1:3000";
const channel = process.env.PW_CHANNEL ?? (process.platform === "win32" ? "chrome" : undefined);
const browser = await chromium.launch({ channel });
const results = [];
try {
  for (const width of [390, 1440]) {
    for (const url of ["/", "/projects/dc-technologies"]) {
      const runs = [];
      for (let i = 0; i < 3; i++) {
        const page = await browser.newPage({ baseURL, viewport: {width, height: width === 390 ? 844 : 950}, hasTouch: width === 390 });
        await page.addInitScript(() => {
          window.renderStats = { lcp: 0, cls: 0 };
          let start = 0, previous = 0, sum = 0;
          new PerformanceObserver(list => {
            for (const entry of list.getEntries()) {
              if (entry.hadRecentInput) continue;
              if (entry.startTime - previous > 1000 || entry.startTime - start > 5000) {
                start = entry.startTime;
                sum = 0;
              }
              previous = entry.startTime;
              sum += entry.value;
              window.renderStats.cls = Math.max(window.renderStats.cls, sum);
            }
          }).observe({type:"layout-shift", buffered:true});
          new PerformanceObserver(list => {
            for (const entry of list.getEntries()) window.renderStats.lcp = Math.round(entry.startTime);
          }).observe({type:"largest-contentful-paint", buffered:true});
        });
        await page.goto(url);
        await page.evaluate(()=> document.fonts.ready);
        await page.waitForTimeout(1500);
        runs.push(await page.evaluate(() => {
          const resources = performance.getEntriesByType("resource");
          return {
            lcpMs: window.renderStats.lcp,
            cls: Number(window.renderStats.cls.toFixed(5)),
            fcpMs: Math.round(performance.getEntriesByName("first-contentful-paint")[0].startTime),
            transferKiB: Math.round([...resources,...performance.getEntriesByType("navigation")].reduce((n, resource)=>n+resource.transferSize,0)/1024),
          };
        }));
        await page.close();
      }
      const stats = Object.fromEntries(Object.keys(runs[0]).map(key => [key,runs.map(r=>r[key]).sort((a,b)=>a-b)[1]]));
      results.push({width, url, ...stats, runs});
      console.log(width, url, JSON.stringify(stats));
    }
  }
  await mkdir("screenshots", {recursive:true});
  const filename = process.argv.includes("--baseline") ? "baseline" : "performance";
  await writeFile("screenshots/"+filename+".json", JSON.stringify({
    browser: channel, version: browser.version(), environment: "Localhost, fresh browser contexts, no network or CPU throttling, three runs per viewport, median", results
  },null,2)+"\n");
} finally {
  await browser.close();
}
