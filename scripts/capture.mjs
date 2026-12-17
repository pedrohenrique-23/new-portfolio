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
  // Lojas Shopify (prints da home pública)
  ['loja-mari-maria', 'https://www.marimariamakeup.com/', desktop],
  ['loja-hurley', 'https://hurley.com.br/', desktop],
  ['loja-hang-loose', 'https://hangloose.com.br/', desktop],
  ['loja-iron-studios', 'https://ironstudios.com.br/', desktop],
  ['loja-bandai', 'https://bandaibrasil.com.br/', desktop],
  ['loja-njr-eyewear', 'https://njreyewear.com/', desktop],
  ['loja-montecristo', 'https://montecristo.com.br/', desktop],
  ['loja-scarf-me', 'https://scarfme.com.br/', desktop],
  ['loja-volcom', 'https://volcom.com.br/', desktop],
  ['loja-rusty', 'https://rusty.com.br/', desktop],
];

// Fecha pop-ups antes do print. Em avisos de cookies, escolhe sempre recusar.
async function dismissPopups(page) {
  await page.keyboard.press('Escape').catch(() => {});
  // getByRole também alcança shadow DOM; recusa cookies e notificações
  for (const name of [/^recusar( todos)?$/i, /^rejeitar( opcionais| todos)?$/i, /^agora não$/i, /^depois$/i, /^não,? obrigad[oa]$/i]) {
    const button = page.getByRole('button', { name }).first();
    if (await button.isVisible().catch(() => false)) await button.click({ timeout: 1500 }).catch(() => {});
  }
  await page.evaluate(() => {
    const reject = /^(recusar|rejeitar|rejeitar opcionais|recusar todos|rejeitar todos|reject all|decline)$/i;
    document.querySelectorAll('button, a, [role="button"]').forEach((el) => {
      if (reject.test((el.textContent || '').trim())) el.click();
    });
    // remove camadas fixas grandes (modais, gavetas, roletas de desconto)
    document.querySelectorAll('body *').forEach((el) => {
      const s = getComputedStyle(el);
      if (s.position !== 'fixed') return;
      const r = el.getBoundingClientRect();
      const big = r.width > innerWidth * 0.25 && r.height > innerHeight * 0.25;
      const isHeader = r.top <= 0 && r.height < 200;
      if (big && !isHeader) el.remove();
    });
    // remove avisos de cookie fixos no rodapé
    document.querySelectorAll('[class*="cookie" i], [id*="cookie" i], [class*="consent" i], [id*="consent" i], [class*="lgpd" i]').forEach((el) => {
      if (getComputedStyle(el).position === 'fixed') el.remove();
    });
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    window.scrollTo(0, 0);
  }).catch(() => {});
  await page.waitForTimeout(800);
}

const only = process.argv.slice(2);
await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: CHROME });
for (const [name, url, viewport, scrollY] of shots) {
  if (only.length && !only.some((o) => name.startsWith(o))) continue;
  const context = await browser.newContext({ viewport, deviceScaleFactor: viewport === mobile ? 2 : 1.5, reducedMotion: 'no-preference' });
  const page = await context.newPage();
  try {
    // algumas lojas nunca ficam ociosas (rastreamento constante): cai para "load"
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 }).catch(() => page.waitForLoadState('load'));
    await page.waitForTimeout(1800);
    if (scrollY) {
      // rola em passos para disparar animações de entrada
      for (let y = 0; y <= scrollY; y += 300) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(120); }
      await page.evaluate((v) => window.scrollTo(0, v), scrollY);
      await page.waitForTimeout(1800);
    }
    if (name.startsWith('loja-')) {
      await page.waitForTimeout(2500); // pop-ups costumam aparecer com atraso
      await dismissPopups(page);
    }
    await page.screenshot({ path: `${OUT}/${name}.png` });
    console.log('ok', name);
  } catch (error) {
    console.error('falhou', name, error.message);
  }
  await context.close();
}
await browser.close();
