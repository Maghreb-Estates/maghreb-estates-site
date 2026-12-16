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
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { randomBytes, pbkdf2Sync, createCipheriv } from 'node:crypto';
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
const payload = Buffer.from(JSON.stringify(inline(data)), 'utf8');

const salt = randomBytes(16), iv = randomBytes(12);
const key = pbkdf2Sync(norm(code), salt, ITER, 32, 'sha256');
const c = createCipheriv('aes-256-gcm', key, iv);
const ct = Buffer.concat([c.update(payload), c.final(), c.getAuthTag()]);
const out = path.join(path.dirname(new URL(import.meta.url).pathname), '..', '..', 'public', 'selection', 'data', `${id.toLowerCase()}.json`);
writeFileSync(out, JSON.stringify({ v: 1, kdf: 'PBKDF2-SHA256', iter: ITER, salt: salt.toString('base64'), iv: iv.toString('base64'), ct: ct.toString('base64') }));
console.log(`Geschreven: ${out} (${(ct.length / 1024).toFixed(0)} KB, waarvan afbeeldingen ${(bytes / 1024).toFixed(0)} KB)`);
