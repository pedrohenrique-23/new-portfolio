// Captura prints reais dos projetos publicados usando o Chrome instalado.
// Uso: npm run capture  (gera PNGs em .raw/captures, depois rode npm run images)
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const OUT = '.raw/captures';
const CHROME = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p));

const desktop = { width: 1440, height: 900 };
const mobile = { width: 390, height: 844 };

/** name, url, viewport, scrollY (px ou seletor) */
const shots = [
  ['aurafit-home', 'https://aurafit-olive.vercel.app/', desktop],
  ['aurafit-categorias', 'https://aurafit-olive.vercel.app/', desktop, 1800],
  ['aurafit-produtos', 'https://aurafit-olive.vercel.app/produtos', desktop],
  ['aurafit-produto', 'https://aurafit-olive.vercel.app/produto/legging-essential-sculpt', desktop],
  ['aurafit-sobre', 'https://aurafit-olive.vercel.app/sobre', desktop],
  ['aurafit-mobile', 'https://aurafit-olive.vercel.app/', mobile],
  ['auren-home', 'https://pedrohenrique-23.github.io/lp-auren/', desktop],
  ['auren-visao', 'https://pedrohenrique-23.github.io/lp-auren/', desktop, 900],
  ['auren-colecao', 'https://pedrohenrique-23.github.io/lp-auren/', desktop, 1900],
  ['auren-detalhe', 'https://pedrohenrique-23.github.io/lp-auren/', desktop, 4200],
  ['auren-mobile', 'https://pedrohenrique-23.github.io/lp-auren/', mobile],
  ['cine-react-home', 'https://projeto-cine-react.vercel.app/', desktop],
  ['devburguer-home', 'https://dev-burguer-pedrosilva.vercel.app/', desktop],
  ['devburguer-cardapio', 'https://dev-burguer-pedrosilva.vercel.app/', desktop, 700],
  ['mercatto-home', 'https://mercantil-app.vercel.app/', desktop],
];

const only = process.argv.slice(2);
await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: CHROME });
for (const [name, url, viewport, scrollY] of shots) {
  if (only.length && !only.some((o) => name.startsWith(o))) continue;
  const context = await browser.newContext({ viewport, deviceScaleFactor: viewport === mobile ? 2 : 1.5, reducedMotion: 'no-preference' });
  const page = await context.newPage();
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForTimeout(1800);
    if (scrollY) {
      // rola em passos para disparar animações de entrada
      for (let y = 0; y <= scrollY; y += 300) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(120); }
      await page.evaluate((v) => window.scrollTo(0, v), scrollY);
      await page.waitForTimeout(1800);
    }
    await page.screenshot({ path: `${OUT}/${name}.png` });
    console.log('ok', name);
  } catch (error) {
    console.error('falhou', name, error.message);
  }
  await context.close();
}
await browser.close();
