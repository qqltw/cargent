// Собирает PDF юридических документов из страниц сайта.
// Запуск: npm run build && npm start (в другом окне), затем: node scripts/legal-pdf.mjs [http://localhost:3000]
// Нужен Playwright: npx playwright install chromium (или установленный Chromium).
import { chromium } from "playwright";

const base = process.argv[2] ?? "http://localhost:3000";
const DOCS = [
  ["/privacy", "public/docs/cargent-privacy-policy.pdf", "Политика конфиденциальности"],
  ["/offer", "public/docs/cargent-offer.pdf", "Публичная оферта"],
];

const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
);
const page = await browser.newPage();
for (const [path, out, name] of DOCS) {
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.emulateMedia({ media: "print" });
  await page.pdf({
    path: out,
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: true,
    headerTemplate: "<span></span>",
    footerTemplate:
      `<div style="width:100%;font-size:8px;color:#7a7974;padding:0 16mm;display:flex;justify-content:space-between;font-family:sans-serif"><span>Cargent · ${name}</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>`,
  });
  console.log("готово:", out);
}
await browser.close();
