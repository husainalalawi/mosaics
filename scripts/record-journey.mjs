// Records the landing journey as a video: `npm run record` (with the site running on :3100, or set URL).
import { chromium } from "@playwright/test";
import { mkdirSync, renameSync } from "node:fs";

const url = process.env.URL ?? "http://localhost:3100";
const mobile = process.argv.includes("--mobile");
const size = mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 };
mkdirSync("recordings", { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: size, deviceScaleFactor: 1, recordVideo: { dir: "recordings", size } });
const page = await context.newPage();
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(2500);
const total = await page.evaluate(() => document.querySelector(".journey").offsetHeight - innerHeight);
const steps = 420; // about 14 seconds of scrolling
for (let i = 0; i <= steps; i++) {
  const t = i / steps;
  const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  await page.evaluate((y) => window.scrollTo(0, y), Math.round(total * eased));
  await page.waitForTimeout(33);
}
await page.waitForTimeout(2500);
const video = page.video();
await context.close();
await browser.close();
const out = `recordings/journey-${mobile ? "mobile" : "desktop"}.webm`;
renameSync(await video.path(), out);
console.log(`Saved ${out}`);
