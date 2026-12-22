// Renders the public PDF briefs from scripts/public-briefs/ into public/.
//   npm run render:briefs                 both briefs
//   npm run render:briefs -- --html=DIR   also writes the HTML, for a look in a browser
// Figures come from src/data at render time. Needs network for the web fonts and an
// installed Chrome or Edge (or PUPPETEER_EXECUTABLE_PATH). Look at every page after rendering.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer";
import { MARKET_STATS_PERIOD } from "../src/data/cityMarketStats";
import { BUYER_EDITION, buyerBrief } from "./public-briefs/buyer-brief";
import { spainBrief } from "./public-briefs/spain-brief";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const htmlDir = process.argv.find((a) => a.startsWith("--html="))?.slice("--html=".length);

if (BUYER_EDITION.period !== MARKET_STATS_PERIOD) {
  throw new Error(
    `cityMarketStats.ts now holds ${MARKET_STATS_PERIOD}, but the buyer brief is the ${BUYER_EDITION.period} edition. ` +
      "Update BUYER_EDITION, the file name, and its links in constants.ts and lead-acknowledgment.ts together.",
  );
}

function photo(name: string): string {
  const data = fs.readFileSync(path.join(root, "public/images", name)).toString("base64");
  return `data:image/${path.extname(name).slice(1)};base64,${data}`;
}

const browserPath = [
  process.env.PUPPETEER_EXECUTABLE_PATH,
  "/usr/bin/google-chrome-stable",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
].find((p) => p && fs.existsSync(p));
if (!browserPath) throw new Error("No Chrome or Edge found. Set PUPPETEER_EXECUTABLE_PATH.");

const browser = await puppeteer.launch({ executablePath: browserPath, args: ["--no-sandbox"] });
try {
  for (const brief of [buyerBrief(photo("brickell-bay-sunset.webp")), spainBrief(photo("carlos-miami-river.webp"))]) {
    if (htmlDir) fs.writeFileSync(path.join(htmlDir, brief.file.replace(/\.pdf$/, ".html")), brief.html);
    const page = await browser.newPage();
    await page.setViewport({ width: 816, height: 1056 });
    await page.setContent(brief.html, { waitUntil: "load" });

    // Chrome stores a WebP uncompressed (about 3 MB per cover) but keeps a JPEG as it is.
    await page.evaluate(async () => {
      for (const img of document.querySelectorAll<HTMLImageElement>(".cover img")) {
        const canvas = document.createElement("canvas");
        canvas.width = Math.min(img.naturalWidth, 1700);
        canvas.height = Math.round((canvas.width * img.naturalHeight) / img.naturalWidth);
        canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
        img.src = canvas.toDataURL("image/jpeg", 0.86);
        await img.decode();
      }
    });

    // A missing font or an overfull sheet would ship a broken page without an error, so stop here.
    const problems = (await page.evaluate(async () => {
      await document.fonts.ready;
      const found: string[] = [];
      for (const font of ['500 16px "Raleway"', '700 16px "Raleway"', '500 16px "Playfair Display"']) {
        if ((await document.fonts.load(font)).length === 0) found.push(`font not loaded: ${font}`);
      }
      document.querySelectorAll<HTMLElement>(".page").forEach((sheet, i) => {
        const limit = (sheet.querySelector(".legal") ?? sheet.querySelector(".foot"))!.getBoundingClientRect().top;
        for (const el of sheet.querySelectorAll<HTMLElement>("h1,h2,h3,p,li,td,th,.contact,.figures div")) {
          if (el.closest(".legal, .foot")) continue;
          const box = el.getBoundingClientRect();
          if (box.bottom > limit - 8) found.push(`page ${i + 1} runs into its footer: ${el.textContent?.trim().slice(0, 60)}`);
          if (el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0) found.push(`page ${i + 1} is too wide: ${el.textContent?.trim().slice(0, 60)}`);
        }
      });
      return found;
    })) as string[];
    if (problems.length) throw new Error(`${brief.file}\n  ${problems.join("\n  ")}`);

    // Chrome's own command, because Puppeteer 1.x cannot ask for a tagged (accessible) PDF.
    const session = await page.target().createCDPSession();
    const { data } = (await session.send("Page.printToPDF", {
      printBackground: true,
      preferCSSPageSize: true,
      generateTaggedPDF: true,
      generateDocumentOutline: true,
    })) as { data: string };
    const out = path.join(root, "public", brief.file);
    fs.writeFileSync(out, Buffer.from(data, "base64"));
    console.log(`${path.relative(root, out)}  ${Math.round(fs.statSync(out).size / 1024)} KB`);
    await page.close();
  }
} finally {
  await browser.close();
}
