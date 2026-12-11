// Buduje public/materialy/Obligacje_KNF_przeglad_zadan.pdf z src/content/przegladZadanKnf.md.
// Uruchomienie: node scripts/build-overview-pdf.mjs (wymaga Playwright z Chromium).
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import katex from 'katex';
import { marked } from 'marked';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = resolve(import.meta.dirname, '..');
const source = readFileSync(join(root, 'src/content/przegladZadanKnf.md'), 'utf8');
const out = join(root, 'public/materialy/Obligacje_KNF_przeglad_zadan.pdf');
const katexCss = pathToFileURL(join(root, 'node_modules/katex/dist/katex.min.css')).href;

// Te same reguły co renderMarkdownWithMath w src/utils/markdownMath.ts
const rendered = [];
const stash = (tex, display) => {
  rendered.push(katex.renderToString(tex.trim(), { displayMode: display, throwOnError: false, strict: false }));
  return `@@MATH${rendered.length - 1}@@`;
};
let text = source.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => `\n\n${stash(tex, true)}\n\n`);
text = text.replace(/(^|[^\\$])\$([^$\n]+?)\$/g, (_, pre, tex) => pre + stash(tex, false));
const body = marked
  .parse(text, { gfm: true })
  .replace(/@@MATH(\d+)@@/g, (_, i) => rendered[Number(i)]);

const html = `<!DOCTYPE html>
<html lang="pl"><head><meta charset="utf-8">
<title>Obligacje – egzaminy KNF: przegląd czterech zadań</title>
<link rel="stylesheet" href="${katexCss}">
<style>
  @page { size: A4; margin: 18mm 16mm 18mm 16mm; }
  body { font-family: "DejaVu Sans", Arial, sans-serif; font-size: 9.7pt; line-height: 1.45; color: #1e293b; }
  header { border-bottom: 2px solid #0369a1; padding-bottom: 8px; margin-bottom: 14px; }
  header .kicker { font-size: 8pt; letter-spacing: .06em; text-transform: uppercase; color: #64748b; }
  header h1 { font-size: 17pt; margin: 4px 0 2px; color: #0f172a; }
  header p { margin: 0; color: #475569; }
  h3 { font-size: 12.5pt; color: #0c4a6e; margin: 14px 0 5px; break-after: avoid; }
  h4 { font-size: 10.5pt; color: #0f172a; margin: 12px 0 4px; break-after: avoid; }
  table { width: 100%; border-collapse: collapse; font-size: 8.8pt; margin: 6px 0; }
  th, td { border: 1px solid #cbd5e1; padding: 5px 6px; vertical-align: top; text-align: left; }
  th { background: #e0f2fe; color: #0c4a6e; }
  tr { break-inside: avoid; }
  ul, ol { padding-left: 18px; margin: 4px 0; }
  li { margin: 3px 0; break-inside: avoid; }
  strong { color: #0f172a; }
  footer { margin-top: 18px; padding-top: 6px; border-top: 1px solid #e2e8f0; font-size: 8pt; color: #64748b; }
</style></head><body>
<header>
  <div class="kicker">Materiał szkoleniowy · Egzamin KNF na doradcę inwestycyjnego, II etap</div>
  <h1>Zadania egzaminacyjne o obligacjach – przegląd</h1>
  <p>Cztery zadania (2004–2011): co je łączy, co wyróżnia i gdzie są trudniejsze elementy.</p>
</header>
${body}
<footer>bondsexam.com · zakładka „Egzaminy KNF” · pełne treści i rozwiązania w osobnym PDF</footer>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'overview-pdf-'));
const htmlPath = join(dir, 'przeglad.html');
writeFileSync(htmlPath, html);

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle' });
await page.pdf({
  path: out,
  format: 'A4',
  printBackground: true,
  displayHeaderFooter: true,
  headerTemplate: '<span></span>',
  footerTemplate:
    '<div style="width:100%;font-size:7pt;color:#94a3b8;text-align:center;"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
  margin: { top: '16mm', bottom: '18mm', left: '16mm', right: '16mm' },
});
await browser.close();
console.log(`Zapisano ${out}`);
