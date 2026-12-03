import { chromium } from "playwright";
import { readFile, mkdir, rename, rm } from "node:fs/promises";
import { join } from "node:path";

const projects = JSON.parse(
  await readFile(new URL("../data/projects.json", import.meta.url), "utf8")
);
const directory = new URL("../public/previews/", import.meta.url);
await mkdir(directory, { recursive: true });
const { fileURLToPath } = await import("node:url");
const output = fileURLToPath(directory);
const browser = await chromium.launch();
let failures = 0;
try {
  for (const project of projects) {
    if (!project.link) continue;
    if (
      !/^[a-z0-9-]+$/.test(project.id) ||
      !URL.canParse(project.link) ||
      new URL(project.link).protocol !== "https:"
    ) {
      console.error("Projeto inválido:", project.id);
      failures++;
      continue;
    }
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
      reducedMotion: "reduce"
    });
    const temp = join(output, project.id + ".tmp.png");
    try {
      const page = await context.newPage();
      const response = await page.goto(project.link, {
        waitUntil: "domcontentloaded",
        timeout: 35000
      });
      if (!response?.ok()) throw new Error("HTTP " + response?.status());
      await page.waitForLoadState("load", { timeout: 10000 }).catch(() => {});
      await page.evaluate(() => document.fonts.ready);
      if (project.previewWaitForHidden) {
        await page.locator(project.previewWaitForHidden).waitFor({
          state: "hidden",
          timeout: 15000
        });
      }
      await page.waitForTimeout(1000);
      await page.screenshot({
        path: temp,
        animations: "disabled",
        timeout: 15000
      });
      await rename(temp, join(output, project.id + ".png"));
      console.log("OK:", project.title);
    } catch (error) {
      failures++;
      console.error("Falha:", project.title, error.message);
      await rm(temp, { force: true });
    } finally {
      await context.close();
    }
  }
} finally {
  await browser.close();
}
if (failures) process.exitCode = 1;
