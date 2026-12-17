// Contorna um defeito do export estático do Next 16: os arquivos de prefetch de
// rotas dinâmicas são gravados em pastas (__next.projetos/$d$slug/__PAGE__.txt),
// mas o navegador os pede com nome "achatado" (__next.projetos.$d$slug.__PAGE__.txt).
// Este script cria as cópias achatadas; sem ele, só a pré-busca falha (404 no console).
import { copyFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const OUT = 'out';
let count = 0;

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith('__next.')) await flatten(full, dir, entry.name);
    else await walk(full);
  }
}

async function flatten(dir, target, prefix) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const name = `${prefix}.${entry.name}`;
    if (entry.isDirectory()) await flatten(full, target, name);
    else {
      await copyFile(full, path.join(target, name));
      count += 1;
    }
  }
}

await walk(OUT);
console.log(`prefetch: ${count} arquivo(s) achatado(s)`);
