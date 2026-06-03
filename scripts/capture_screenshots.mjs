import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const imageDir = path.join(root, "docs", "images");
const baseUrl = process.env.ARTIFACT_URL || "http://127.0.0.1:4174";

await mkdir(imageDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  deviceScaleFactor: 1,
});

await page.goto(baseUrl, { waitUntil: "networkidle" });

async function screenshot(buttonName, fileName) {
  if (buttonName) {
    await page.getByRole("button", { name: buttonName, exact: true }).click();
  }
  await page.screenshot({
    path: path.join(imageDir, fileName),
    fullPage: false,
  });
}

await screenshot(null, "prd-command-center.png");
await screenshot("AI Eval", "ai-eval-lab.png");
await screenshot("Rollout", "experiment-rollout.png");
await screenshot("Governance", "metric-governance.png");

await browser.close();
