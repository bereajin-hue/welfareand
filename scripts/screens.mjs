// 사용법: node scripts/screens.mjs [baseUrl] [outDir] [paths...]
// 360 / 768 / 1280 폭 전체 페이지 스크린샷 (Playwright 필요)
import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";

const base = process.argv[2] || "http://localhost:3000";
const out = process.argv[3] || "reports/screens";
const paths = process.argv.slice(4).length
  ? process.argv.slice(4)
  : [
      "/",
      "/why",
      "/service",
      "/types",
      "/system",
      "/cases",
      "/process",
      "/contact",
      "/partner",
      "/privacy",
    ];
const widths = [360, 768, 1280];
const scale = Number(process.env.SCALE || 1);

mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
for (const w of widths) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: 900 },
    deviceScaleFactor: scale,
    reducedMotion: "reduce",
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  for (const p of paths) {
    await page.goto(base + p, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    const name = (p === "/" ? "home" : p.slice(1).replaceAll("/", "_")) + `-${w}.png`;
    await page.screenshot({ path: `${out}/${name}`, fullPage: true });
    console.log(`${w}px ${p} → ${name}${overflow > 0 ? `  ⚠️ 가로 스크롤 ${overflow}px` : ""}`);
  }
  if (errors.length) console.log(`콘솔 에러 (${w}px):`, errors);
  await ctx.close();
}
await browser.close();
