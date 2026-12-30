import { readFile, mkdir, mkdtemp, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'social', 'instagram-menu');
const compiledDir = await mkdtemp(path.join(tmpdir(), 'route86-menu-'));
execFileSync(path.join(root, 'node_modules/.bin/tsc'), [path.join(root, 'src/content.ts'), '--ignoreConfig', '--module', 'commonjs', '--target', 'ES2022', '--skipLibCheck', '--outDir', compiledDir]);
const { categories } = createRequire(import.meta.url)(path.join(compiledDir, 'content.js'));
await rm(compiledDir, { recursive: true, force: true });

const escapeXml = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const splitText = (text, limit) => {
  const words = text.split(' ');
  const lines = [''];
  for (const word of words) {
    const current = lines.at(-1);
    if (current && `${current} ${word}`.length > limit) lines.push(word);
    else lines[lines.length - 1] = current ? `${current} ${word}` : word;
  }
  return lines;
};

const names = ['cafe', 'promotion', 'hot-drinks', 'juices', 'soda', 'water', 'wine', 'beers', 'spirits'];
const accents = ['#9d3034', '#b43631', '#95627b', '#e68f4e', '#288188', '#4e91b6', '#9b3146', '#c18a34', '#77739d'];
const logo = (await sharp(path.join(root, 'src/assets/media/route86-logo-transparent.png'))
  .resize(92, 92, { fit: 'contain' }).negate({ alpha: false }).png().toBuffer()).toString('base64');

await mkdir(output, { recursive: true });
const manifest = [];

for (let categoryIndex = 0; categoryIndex < categories.length; categoryIndex++) {
  const category = categories[categoryIndex];
  const art = (await readFile(path.join(root, 'src/assets/menu-posters', `${names[categoryIndex]}.jpg`))).toString('base64');
  const pages = Math.ceil(category.items.length / 10);
  for (let page = 0; page < pages; page++) {
    const items = category.items.slice(page * 10, (page + 1) * 10);
    const titleLines = splitText(category.names[1], 21);
    const title = titleLines.map((line, index) => `<tspan x="64" y="${228 + index * 76}">${escapeXml(line)}</tspan>`).join('');
    const rows = items.map((item, index) => {
      const y = 460 + index * 71;
      const lines = splitText(item.names[1], 27);
      const label = lines.map((line, lineIndex) => `<tspan x="444" y="${y + lineIndex * 27}">${escapeXml(line)}</tspan>`).join('');
      return `<text font-family="Arial, Helvetica, sans-serif" font-size="25" fill="#f4eee3">${label}</text>
        <text x="1012" y="${y}" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="24" fill="#d4b47c">${item.price} ден</text>
        <path d="M444 ${y + 46}H1016" stroke="#6b625a" stroke-opacity=".65"/>`;
    }).join('');
    const part = pages > 1 ? ` · ${page + 1}/${pages}` : '';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">
      <defs><clipPath id="artClip"><rect x="64" y="374" width="340" height="425" rx="18"/></clipPath></defs>
      <rect width="1080" height="1350" fill="#090909"/>
      <rect width="1080" height="16" fill="${accents[categoryIndex]}"/>
      <image x="64" y="54" width="92" height="92" href="data:image/png;base64,${logo}"/>
      <text x="184" y="101" font-family="Arial, Helvetica, sans-serif" font-size="25" font-weight="700" fill="#f4eee3" letter-spacing="4">МЕНИ</text>
      <text x="184" y="133" font-family="Arial, Helvetica, sans-serif" font-size="19" fill="#bd9b64" letter-spacing="2">КУМАНОВО · МАКЕДОНИЈА</text>
      <text font-family="Arial, Helvetica, sans-serif" font-size="70" font-weight="900" fill="#f4eee3" letter-spacing="-3">${title}</text>
      <rect x="64" y="374" width="340" height="425" rx="18" fill="${accents[categoryIndex]}"/>
      <image x="64" y="374" width="340" height="425" href="data:image/jpeg;base64,${art}" clip-path="url(#artClip)" preserveAspectRatio="xMidYMid slice"/>
      <text x="64" y="849" font-family="Arial, Helvetica, sans-serif" font-size="21" font-weight="700" fill="#bd9b64" letter-spacing="2">ROUTE86 / ${String(categoryIndex + 1).padStart(2, '0')}${part}</text>
      <text x="444" y="401" font-family="Arial, Helvetica, sans-serif" font-size="19" font-weight="700" fill="#bd9b64" letter-spacing="3">ПИЈАЛАЦИ · ЦЕНИ</text>
      ${rows}
      <path d="M64 1222H1016" stroke="#6b625a"/>
      <text x="64" y="1280" font-family="Arial, Helvetica, sans-serif" font-size="23" fill="#f4eee3">09:00–24:00 · Kumanovo, Macedonia</text>
      <text x="1016" y="1280" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="700" fill="#bd9b64">@route86.kumanovo</text>
    </svg>`;
    const filename = `${String(categoryIndex + 1).padStart(2, '0')}-${names[categoryIndex]}${pages > 1 ? `-${page + 1}-of-${pages}` : ''}.png`;
    await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(path.join(output, filename));
    manifest.push({ filename, category: category.names[1], itemCount: items.length, firstItem: page * 10 + 1, lastItem: page * 10 + items.length });
  }
}

console.log(`Generated ${manifest.length} Instagram menu posters in ${output}`);
console.log(manifest.map(item => `${item.filename}: ${item.category} (${item.firstItem}–${item.lastItem})`).join('\n'));
