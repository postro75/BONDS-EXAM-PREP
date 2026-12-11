// Buduje public/materialy/Obligacje_sciaga_jak_korzystac.pdf (1 strona A4) z src/data/usageGuide.ts.
// Uruchomienie: node scripts/build-cheatsheet-pdf.mjs (Node 22.18+ wczytuje pliki .ts; wymaga Playwright z Chromium).
import { createRequire } from 'node:module';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = resolve(import.meta.dirname, '..');
const { GUIDE_LOOP, GUIDE_SCREEN_LEGEND, GUIDE_TIPS, GUIDE_PLANS } = await import(
  pathToFileURL(join(root, 'src/data/usageGuide.ts')).href
);
const { TAB_LABELS } = await import(pathToFileURL(join(root, 'src/data/navigation.ts')).href);
const out = join(root, 'public/materialy/Obligacje_sciaga_jak_korzystac.pdf');

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const loop = GUIDE_LOOP.map(
  (s, i) => `
  <div class="step">
    <div class="step-head"><span class="num">${s.n}</span><span class="where">${esc(s.where)}</span></div>
    <h3>${esc(s.title)}</h3>
    <p>${esc(s.what)}</p>
    <div class="chips">${s.tabs.map((t) => `<span>${esc(TAB_LABELS[t])}</span>`).join('')}</div>
    ${i < GUIDE_LOOP.length - 1 ? '<span class="arrow">›</span>' : ''}
  </div>`
).join('');

const legend = GUIDE_SCREEN_LEGEND.map(
  (l) => `<li><span class="num sm">${l.n}</span><span><strong>${esc(l.title)}.</strong> ${esc(l.text)}</span></li>`
).join('');

const tips = GUIDE_TIPS.map(
  (t, i) => `<li class="${i === 0 ? 'hl' : ''}"><strong>${esc(t.title)}</strong><br>${esc(t.text)}</li>`
).join('');

const plans = GUIDE_PLANS.map(
  (p) => `
  <div class="plan">
    <h3>${esc(p.title)} <small>${esc(p.subtitle)}</small></h3>
    ${p.steps.map((s) => `<div class="row"><b>${esc(s.when)}</b><span>${esc(s.what)}</span></div>`).join('')}
  </div>`
).join('');

const html = `<!DOCTYPE html>
<html lang="pl"><head><meta charset="utf-8">
<title>Obligacje – ściąga: jak korzystać ze strony</title>
<style>
  @page { size: A4; margin: 12mm 13mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: "DejaVu Sans", Arial, sans-serif; font-size: 9.2pt; line-height: 1.42; color: #1e293b; }
  header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #0369a1; padding-bottom: 6px; }
  header .kicker { font-size: 7pt; letter-spacing: .06em; text-transform: uppercase; color: #64748b; }
  header h1 { font-size: 16pt; margin: 2px 0 0; color: #0f172a; }
  header .url { font-size: 9pt; font-weight: 700; color: #0369a1; }
  h2 { font-size: 11pt; margin: 14px 0 6px; color: #0c4a6e; }
  h3 { font-size: 9pt; margin: 0 0 2px; color: #0f172a; }
  .loop { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
  .step { position: relative; border: 1px solid #cbd5e1; border-radius: 7px; background: #f8fafc; padding: 7px 8px; }
  .step p { margin: 0 0 5px; color: #475569; font-size: 8.4pt; }
  .step-head { display: flex; align-items: center; gap: 6px; margin-bottom: 3px; }
  .where { font-size: 6.8pt; text-transform: uppercase; letter-spacing: .05em; color: #64748b; }
  .num { display: inline-flex; width: 17px; height: 17px; border-radius: 50%; background: #0369a1; color: #fff; font-weight: 700; font-size: 8pt; align-items: center; justify-content: center; flex: none; }
  .num.sm { width: 15px; height: 15px; font-size: 7.4pt; margin-top: 1px; }
  .chips { display: flex; flex-wrap: wrap; gap: 3px; }
  .chips span { border: 1px solid #cbd5e1; background: #fff; border-radius: 4px; padding: 0 4px; font-size: 7.6pt; color: #334155; }
  .arrow { position: absolute; right: -7px; top: 50%; transform: translateY(-50%); color: #94a3b8; font-size: 12pt; line-height: 1; }
  .screen { display: grid; grid-template-columns: 1.05fr 1fr; gap: 14px; align-items: start; }
  .mock { position: relative; border: 1px solid #cbd5e1; border-radius: 8px; background: #f1f5f9; padding: 9px; }
  .bar { position: relative; display: flex; justify-content: space-between; align-items: center; background: #fff; border: 1px solid #e2e8f0; border-radius: 5px; padding: 5px 8px; font-size: 7pt; }
  .bar b { color: #0f172a; }
  .nav { position: relative; display: flex; gap: 8px; color: #475569; }
  .ico { position: relative; display: flex; gap: 4px; }
  .ico i { display: block; width: 9px; height: 9px; border: 1.5px solid #94a3b8; border-radius: 50%; }
  .body { position: relative; background: #fff; border: 1px solid #e2e8f0; border-radius: 5px; margin-top: 9px; padding: 9px; }
  .ln { height: 5px; border-radius: 3px; background: #e2e8f0; margin-bottom: 5px; }
  .ln.t { height: 8px; width: 40%; background: #cbd5e1; }
  .lnk { position: relative; display: inline-block; font-size: 7pt; color: #0369a1; font-weight: 600; }
  .rings { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-top: 9px; }
  .ring { position: relative; display: flex; align-items: center; gap: 5px; background: #fff; border: 1px solid #e2e8f0; border-radius: 5px; padding: 4px 5px; }
  .ring i { width: 13px; height: 13px; border-radius: 50%; border: 3px solid; border-right-color: #e2e8f0; flex: none; }
  .ring s { display: block; height: 4px; flex: 1; background: #e2e8f0; border-radius: 2px; }
  .mk { position: absolute; z-index: 2; display: flex; width: 15px; height: 15px; border-radius: 50%; background: #0369a1; color: #fff; font-weight: 700; font-size: 7.4pt; align-items: center; justify-content: center; border: 1.5px solid #fff; }
  ol.legend { list-style: none; margin: 0; padding: 0; }
  ol.legend li { display: flex; gap: 6px; margin-bottom: 5px; font-size: 8.4pt; color: #475569; }
  ol.legend strong { color: #0f172a; }
  ul.tips { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  ul.tips li { border: 1px solid #e2e8f0; border-radius: 6px; padding: 6px 8px; font-size: 8.2pt; color: #475569; break-inside: avoid; }
  ul.tips li strong { color: #0f172a; font-size: 8.6pt; }
  ul.tips li.hl { background: #e0f2fe; border-color: #7dd3fc; }
  .plans { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .plan { border: 1px solid #cbd5e1; border-radius: 7px; background: #f8fafc; padding: 6px 8px; }
  .plan small { font-weight: 400; color: #64748b; font-size: 7.4pt; margin-left: 4px; }
  .plan .row { display: flex; gap: 8px; font-size: 8.4pt; margin-top: 3px; }
  .plan .row b { width: 64px; flex: none; color: #0369a1; }
  footer { margin-top: 10px; padding-top: 5px; border-top: 1px solid #e2e8f0; font-size: 7pt; color: #64748b; display: flex; justify-content: space-between; }
</style></head><body>
<header>
  <div><div class="kicker">Ściąga · 1 strona</div><h1>Jak korzystać z bondsexam.com</h1></div>
  <div class="url">bondsexam.com</div>
</header>

<h2>Cztery kroki: poznaj, przećwicz, sprawdź się, utrwal</h2>
<div class="loop">${loop}</div>

<h2>Mapa ekranu</h2>
<div class="screen">
  <div class="mock">
    <div class="bar">
      <b>Obligacje</b>
      <div class="nav"><span>Start</span><span>Nauka ▾</span><span>Ćwiczenia ▾</span><span>Powtórka ▾</span><span class="mk" style="top:-17px;left:50%">1</span></div>
      <div class="ico"><i></i><i></i><span class="mk" style="top:-17px;right:-14px">2</span></div>
    </div>
    <div class="body">
      <div class="ln t"></div><div class="ln"></div><div class="ln" style="width:80%"></div><div class="ln" style="width:60%"></div>
      <span class="lnk">Przejdź do teorii →<span class="mk" style="top:-2px;right:-20px">3</span></span>
    </div>
    <div class="rings">
      <div class="ring"><i style="border-color:#0284c7;border-right-color:#e2e8f0"></i><s></s><span class="mk" style="top:-10px;left:-8px">4</span></div>
      <div class="ring"><i style="border-color:#059669;border-right-color:#e2e8f0"></i><s></s></div>
      <div class="ring"><i style="border-color:#d97706;border-right-color:#e2e8f0"></i><s></s><span class="mk" style="top:-10px;right:-8px">5</span></div>
    </div>
  </div>
  <ol class="legend">${legend}</ol>
</div>

<h2>Pięć wskazówek</h2>
<ul class="tips">${tips}</ul>

<h2>Propozycje planów nauki</h2>
<div class="plans">${plans}</div>

<footer><span>Plany to propozycje, nie wymagania. Dopasuj tempo do terminu egzaminu.</span><span>Pełny przewodnik: ekran Start → „Jak korzystać ze strony”</span></footer>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'cheatsheet-pdf-'));
const htmlPath = join(dir, 'sciaga.html');
writeFileSync(htmlPath, html);

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle' });
await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
await browser.close();
console.log(`Zapisano ${out}`);
