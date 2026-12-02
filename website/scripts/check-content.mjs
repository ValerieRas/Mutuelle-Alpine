import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import sidebars from '../sidebars.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(root);
const flatten = items => items.flatMap(item => {
  if (typeof item === 'string') return [item];
  if (item.type === 'link') return [];
  return flatten(item.items);
});
const menu = flatten(sidebars.guide);
const walk = dir => fs.readdirSync(dir, {withFileTypes: true}).flatMap(entry => {
  const name = path.join(dir, entry.name);
  return entry.isDirectory() ? walk(name) : [name];
});
const pages = walk('docs').filter(name => /\.mdx?$/.test(name));
const ids = pages.map(name => name.replaceAll('\\', '/').replace(/^docs\//, '').replace(/\.mdx?$/, ''));
if (new Set(menu).size !== menu.length || menu.length !== ids.length || ids.some(id => !menu.includes(id))) {
  throw new Error('Le menu doit référencer chaque page exactement une fois.');
}
let diagrams = 0;
let sourceLinks = 0;
for (const name of pages) {
  // Un clone Windows peut appliquer CRLF : le contrôle doit lire les deux formes.
  const content = fs.readFileSync(name, 'utf8').replace(/\r\n/g, '\n');
  if (!/^---\ntitle: .+\n---\n/.test(content)) throw new Error(`Titre manquant : ${name}`);
  if ((content.match(/^```/gm) || []).length % 2) throw new Error(`Bloc de code non fermé : ${name}`);
  diagrams += (content.match(/^```mermaid/gm) || []).length;
  for (const match of content.matchAll(/\]\(https:\/\/github\.com\/ValerieRas\/Mutuelle-Alpine\/(?:blob|tree)\/[0-9a-f]{7,40}\/([^#)]+)(?:#[^)]*)?\)/g)) {
    const target = path.resolve(root, '..', decodeURIComponent(match[1]));
    if (!target.startsWith(path.resolve(root, '..') + path.sep) || !fs.existsSync(target)) {
      throw new Error(`Chemin source absent : ${name} : ${match[1]}`);
    }
    sourceLinks++;
  }
}
if (diagrams < 3) throw new Error('Schémas attendus absents.');
console.log(`${pages.length} pages au menu ; ${diagrams} schémas ; ${sourceLinks} chemins source présents.`);
