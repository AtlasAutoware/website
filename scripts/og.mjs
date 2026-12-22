// Turn scripts/og.html into public/og.jpg (1200 by 630), the picture shown when someone shares a link.
// Usage: npm i --no-save playwright && npx playwright install chromium && node scripts/og.mjs
// Set CHROMIUM_PATH to use a Chromium you already have.
import { chromium } from "playwright";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "..", "public", "og.jpg");

const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
);
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(pathToFileURL(join(here, "og.html")).href, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: out, type: "jpeg", quality: 90 });
await browser.close();
console.log(`wrote ${out}`);
