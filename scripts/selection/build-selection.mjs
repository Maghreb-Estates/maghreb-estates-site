// Bouwt een versleutelde klantselectie voor /selection/.
//
// Gebruik:
//   node scripts/selection/build-selection.mjs <map-met-selection.json> <selectie-id> <toegangscode>
//
// De map bevat selection.json en de afbeeldingen waar die naar verwijst (bv. img/foto.jpg).
// Afbeeldingen worden als data-URI in de selectie gezet, waarna alles met de toegangscode
// wordt versleuteld (PBKDF2-SHA256 + AES-256-GCM). Alleen het versleutelde bestand komt in
// public/selection/data/<id>.json; zonder code is er niets van de inhoud te lezen.
// Zet de bronmap (met klantnaam en cijfers) dus nooit in deze repository.
//
// Een listing met "gallery": ["img/...", ...] krijgt een eigen versleuteld bestand in
// public/selection/data/<id>/, dat de pagina pas ophaalt als iemand die listing opent.
import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { randomBytes, pbkdf2Sync, createCipheriv, createHmac } from 'node:crypto';
import path from 'node:path';

const [srcDir, id, code] = process.argv.slice(2);
if (!srcDir || !id || !code) {
  console.error('Gebruik: node scripts/selection/build-selection.mjs <bronmap> <selectie-id> <toegangscode>');
  process.exit(1);
}
const ITER = 310000;
const norm = (s) => s.normalize('NFKC').toUpperCase().replace(/[^A-Z0-9]/g, '');
const mime = { '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };

const data = JSON.parse(readFileSync(path.join(srcDir, 'selection.json'), 'utf8'));
let bytes = 0;
const inline = (v) => {
  if (typeof v === 'string' && /^img\//.test(v)) {
    const f = path.join(srcDir, v);
    if (!existsSync(f)) throw new Error(`Afbeelding ontbreekt: ${f}`);
    const buf = readFileSync(f); bytes += buf.length;
    return `data:${mime[path.extname(f).toLowerCase()] || 'application/octet-stream'};base64,${buf.toString('base64')}`;
  }
  if (Array.isArray(v)) return v.map(inline);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, inline(x)]));
  return v;
};
// The salt is kept in the source folder, so the key stays the same between builds and
// unchanged photo galleries come out byte-for-byte identical (no needless git changes).
const saltFile = path.join(srcDir, 'SALT.txt');
if (!existsSync(saltFile)) writeFileSync(saltFile, randomBytes(16).toString('base64'));
const salt = Buffer.from(readFileSync(saltFile, 'utf8').trim(), 'base64');
const key = pbkdf2Sync(norm(code), salt, ITER, 32, 'sha256');
const ivKey = createHmac('sha256', key).update('selection-iv').digest();
// fixed=true: IV derived from the content (same content, same file); otherwise random
const enc = (buf, fixed = false) => {
  const iv = fixed ? createHmac('sha256', ivKey).update(buf).digest().subarray(0, 12) : randomBytes(12), c = createCipheriv('aes-256-gcm', key, iv);
  return { iv: iv.toString('base64'), ct: Buffer.concat([c.update(buf), c.final(), c.getAuthTag()]).toString('base64') };
};
const dataDir = path.join(path.dirname(new URL(import.meta.url).pathname), '..', '..', 'public', 'selection', 'data');
const sel = id.toLowerCase(), gDir = path.join(dataDir, sel);
rmSync(gDir, { recursive: true, force: true });

// photo galleries: one encrypted file per listing, same key as the selection itself
let gi = 0, gBytes = 0;
const allComps = [...(data.projects || []).flatMap((p) => p.comps || []), ...Object.values(data.compGroups || {}).flat()];
for (const c of allComps) {
  if (!Array.isArray(c.gallery) || !c.gallery.length) continue;
  const before = bytes, imgs = inline(c.gallery); gBytes += bytes - before; bytes = before;
  mkdirSync(gDir, { recursive: true });
  gi++;
  const file = createHmac('sha256', ivKey).update('gallery:' + (c.url || c.title)).digest('hex').slice(0, 16) + '.json';
  writeFileSync(path.join(gDir, file), JSON.stringify({ v: 1, ...enc(Buffer.from(JSON.stringify(imgs), 'utf8'), true) }));
  c.gallery = { file: `${sel}/${file}`, n: imgs.length };
}

const payload = Buffer.from(JSON.stringify(inline(data)), 'utf8');
const main = enc(payload);
const out = path.join(dataDir, `${sel}.json`);
writeFileSync(out, JSON.stringify({ v: 1, kdf: 'PBKDF2-SHA256', iter: ITER, salt: salt.toString('base64'), ...main }));
console.log(`Geschreven: ${out} (${(main.ct.length * 0.75 / 1024).toFixed(0)} KB, waarvan afbeeldingen ${(bytes / 1024).toFixed(0)} KB)`);
if (gi) console.log(`Galerijen: ${gi} bestanden in ${gDir} (${(gBytes / 1024).toFixed(0)} KB aan foto's)`);
