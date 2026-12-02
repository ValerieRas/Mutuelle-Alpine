import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../build');
const walk = dir => fs.readdirSync(dir, {withFileTypes: true}).flatMap(entry => {
  const name = path.join(dir, entry.name);
  return entry.isDirectory() ? walk(name) : [name];
});
const html = walk(root).filter(name => name.endsWith('.html'));
const pages = new Map(html.map(name => [name, fs.readFileSync(name, 'utf8')]));
const entities = text => text.replaceAll('&amp;', '&').replaceAll('&#x27;', "'").replaceAll('&quot;', '"');
const errors = [];
let checked = 0;
for (const [file, content] of pages) {
  const relative = path.relative(root, file).replaceAll('\\', '/');
  const route = '/' + relative.replace(/index\.html$/, '');
  const base = new URL(route, 'http://local.invalid');
  for (const match of content.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const href = entities(match[1]);
    const url = new URL(href, base);
    if (url.origin !== base.origin || !['http:', 'https:'].includes(url.protocol)) continue;
    const localPath = decodeURIComponent(url.pathname).replace(/^\//, '');
    let target = path.resolve(root, localPath);
    if (target !== root && !target.startsWith(root + path.sep)) throw new Error('Lien sortant du build');
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, 'index.html');
    if (!fs.existsSync(target) && !path.extname(target)) target = path.join(target, 'index.html');
    checked++;
    if (!fs.existsSync(target)) {
      errors.push(`${route} : ${href}`);
      continue;
    }
    if (url.hash && pages.has(target)) {
      const id = decodeURIComponent(url.hash.slice(1));
      const ids = [...pages.get(target).matchAll(/\bid="([^"]+)"/g)].map(item => entities(item[1]));
      if (!ids.includes(id)) errors.push(`${route} : ancre ${href}`);
    }
  }
}
if (errors.length) throw new Error(errors.join('\n'));
console.log(`${html.length} fichiers HTML ; ${checked} liens, ancres et ressources internes valides.`);
