import fs from "node:fs";
import path from "node:path";
import puppeteer from "puppeteer-core";

const OUT = path.resolve("docs/phase7-screenshots");
fs.mkdirSync(OUT, { recursive: true });

const BASE = process.env.SHOT_URL || "http://127.0.0.1:3000";
const CHROME = process.env.CHROME_PATH || "/tmp/chromium";

const dests = [
  ["worlds", "dest-worlds"],
  ["books", "dest-stories"],
  ["games", "dest-games"],
  ["focus", "dest-focus"],
  ["playhouse", "dest-playhouse"],
  ["phonics", "dest-phonics"],
  ["counting", "dest-counting"],
  ["avatar-studio", "dest-buddy"],
];

const games = [
  "rainbow-piano",
  "animal-safari",
  "memory-match",
  "rhyme-time",
  "color-magic",
  "bubble-pop",
  "shape-match",
  "bus-stop",
];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function shot(page, name) {
  const file = path.join(OUT, `${name}.png`);
  await sleep(450);
  await page.screenshot({ path: file, fullPage: false });
  console.log("wrote", file);
}

async function clickTestId(page, id, timeout = 8000) {
  const sel = `[data-testid="${id}"]`;
  await page.waitForSelector(sel, { timeout, visible: true });
  await page.click(sel);
}

async function closeOverlays(page) {
  await page.evaluate(() => {
    const buttons = Array.from(document.querySelectorAll("button"));
    const closer = buttons.find((b) => {
      const t = (b.textContent || "").trim();
      return t === "×" || t === "x" || t === "X" || t.toLowerCase() === "close";
    });
    closer?.click();
  });
  await sleep(300);
}

async function goHome(page) {
  await closeOverlays(page);
  const back = await page.$('[data-testid="wonder-home-back"]');
  if (back) {
    await back.click();
    try {
      await page.waitForSelector('[data-testid="toddler-space-nav"]', { timeout: 4000 });
      return;
    } catch {
      /* fall through */
    }
  }
  await page.goto(BASE, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForSelector('[data-testid="toddler-space-nav"]', { timeout: 15000 });
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: [
    "--no-sandbox",
    "--disable-gpu",
    "--disable-dev-shm-usage",
    "--hide-scrollbars",
    "--font-render-hinting=none",
  ],
  defaultViewport: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true },
});

const page = await browser.newPage();
await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);

const emojiFont = process.env.EMOJI_FONT || "/tmp/noto-emoji/package/files/noto-color-emoji-emoji-400-normal.woff2";
if (fs.existsSync(emojiFont)) {
  const b64 = fs.readFileSync(emojiFont).toString("base64");
  await page.evaluateOnNewDocument((css) => {
    document.addEventListener("DOMContentLoaded", () => {
      const style = document.createElement("style");
      style.textContent = css;
      document.head.appendChild(style);
    });
  }, `@font-face{font-family:"Noto Color Emoji";src:url(data:font/woff2;base64,${b64}) format("woff2");}
html,body,button,span,p,div{font-family:Fredoka,Nunito,system-ui,"Noto Color Emoji",sans-serif;}`);
}

await page.goto(BASE, { waitUntil: "networkidle0", timeout: 60000 });
await page.evaluate(() => {
  localStorage.setItem("wonderland_boot_v1", "1");
  localStorage.setItem("my_student_portal_learning_stage", "toddler");
  localStorage.setItem("my_student_portal_gateway_completed", "true");
});
await page.goto(BASE, { waitUntil: "networkidle0", timeout: 60000 });

try {
  await page.waitForSelector('[data-testid="toddler-space-nav"]', { timeout: 20000 });
} catch (err) {
  const html = await page.content();
  fs.writeFileSync(path.join(OUT, "debug.html"), html);
  console.error("home nav missing; dumped debug.html");
  throw err;
}

await shot(page, "home-portrait");
const pipHome = await page.$('[data-testid="wonder-pip"]');
if (pipHome) {
  await pipHome.screenshot({ path: path.join(OUT, "pip-home.png") });
  console.log("wrote", path.join(OUT, "pip-home.png"));
}

await page.setViewport({ width: 844, height: 390, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await sleep(500);
await shot(page, "home-landscape");

await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });

for (const [id, name] of dests) {
  await clickTestId(page, `toddler-tab-${id}`);
  await page.waitForSelector(`[data-testid="wonder-destination-${id}"]`, { timeout: 8000 });
  await shot(page, name);
  if (id === "books") {
    const book = await page.$("button img, img.object-cover, [data-testid^='story-']");
    const cover = await page.$("button:has(img)");
    const target = cover || book;
    if (target) {
      await target.click();
      await sleep(800);
      await shot(page, "stories-open");
    }
  }
  if (id === "playhouse") {
    const show = await page.$('[data-testid^="playhouse-show-"]');
    if (show) {
      await show.click();
      await page.waitForSelector('[data-testid="playhouse-scene-frame"]', { timeout: 8000 }).catch(() => {});
      await shot(page, "playhouse-open");
    }
  }
  if (id === "worlds") {
    await shot(page, "worlds");
  }
  if (id === "avatar-studio") {
    await shot(page, "buddy");
    const pipStudio = await page.$('[data-testid="wonder-pip"]');
    if (pipStudio) {
      await pipStudio.screenshot({ path: path.join(OUT, "pip-studio.png") });
      console.log("wrote", path.join(OUT, "pip-studio.png"));
    }
  }
  await goHome(page);
}

await clickTestId(page, "toddler-tab-games");
await page.waitForSelector('[data-testid="wonder-arcade-board"]', { timeout: 8000 });
await shot(page, "dest-games-arcade");

for (const gameId of games) {
  await clickTestId(page, `arcade-game-${gameId}`);
  await sleep(900);
  await shot(page, `game-${gameId}`);
  const more = await page.$('[data-testid="arcade-more-games"]');
  if (more) await more.click();
  await page.waitForSelector('[data-testid="wonder-arcade-board"]', { timeout: 8000 });
}

await browser.close();
console.log("done");
