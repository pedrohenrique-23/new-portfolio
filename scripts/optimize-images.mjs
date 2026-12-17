// Converte as imagens-fonte para WebP otimizado em src/assets.
// Fontes: .raw/captures (gerado por npm run capture) e assets/ (prints enviados manualmente).
import sharp from 'sharp';
import { mkdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const OUT = 'src/assets/projects';
const C = '.raw/captures';
const M = 'assets/Projects';

/** [origem, destino, largura máxima] */
const jobs = [
  [`${C}/aurafit-home.png`, 'aurafit-home'],
  [`${C}/aurafit-categorias.png`, 'aurafit-categorias'],
  [`${C}/aurafit-produtos.png`, 'aurafit-produtos'],
  [`${C}/aurafit-produto.png`, 'aurafit-produto'],
  [`${C}/aurafit-sobre.png`, 'aurafit-sobre'],
  [`${C}/aurafit-mobile.png`, 'aurafit-mobile', 780],
  [`${C}/auren-home.png`, 'auren-home'],
  [`${C}/auren-visao.png`, 'auren-visao'],
  [`${C}/auren-colecao.png`, 'auren-colecao'],
  [`${C}/auren-detalhe.png`, 'auren-detalhe'],
  [`${C}/auren-mobile.png`, 'auren-mobile', 780],
  [`${C}/cine-react-home.png`, 'cine-react-login'],
  [`${C}/devburguer-home.png`, 'devburguer-home'],
  [`${C}/devburguer-cardapio.png`, 'devburguer-cardapio'],
  [`${C}/mercatto-home.png`, 'mercatto-login'],
  [`${M}/caderno-digital-habits.png`, 'mindora-habitos'],
  [`${M}/caderno-digital-sono.png`, 'mindora-sono'],
  [`${M}/caderno-digital-anotations.png`, 'mindora-anotacoes'],
  [`${M}/caderno-digital-metas.png`, 'mindora-metas'],
  [`${M}/caderno-digital-new-task.png`, 'mindora-nova-tarefa'],
  [`${M}/caderno-digital-login.png`, 'mindora-login'],
  [`${M}/caderno-digital-register.png`, 'mindora-cadastro'],
];

// Lojas Shopify: só aparecem em cards, então 1200px basta
for (const name of ['mari-maria', 'hurley', 'hang-loose', 'iron-studios', 'bandai', 'njr-eyewear', 'montecristo', 'scarf-me', 'volcom', 'rusty']) {
  jobs.push([`${C}/loja-${name}.png`, `../stores/${name}`, 1200]);
}

await mkdir(OUT, { recursive: true });
await mkdir('src/assets/stores', { recursive: true });
let total = 0;
for (const [src, name, width = 1600] of jobs) {
  if (!existsSync(src)) { console.warn('ausente', src); continue; }
  const dest = path.join(OUT, `${name}.webp`);
  await sharp(src).resize({ width, withoutEnlargement: true }).webp({ quality: 78, effort: 6 }).toFile(dest);
  const { size } = await stat(dest);
  total += size;
  console.log(`${name}.webp ${(size / 1024).toFixed(0)} KB`);
}

// Retrato da hero (PNG com transparência)
await mkdir('src/assets', { recursive: true });
if (existsSync('assets/profile-cutout-full.png')) {
  await sharp('assets/profile-cutout-full.png').resize({ width: 900 }).webp({ quality: 82, alphaQuality: 90 }).toFile('src/assets/profile.webp');
  const { size } = await stat('src/assets/profile.webp');
  total += size;
  console.log(`profile.webp ${(size / 1024).toFixed(0)} KB`);
}
console.log(`total ${(total / 1024 / 1024).toFixed(2)} MB`);
