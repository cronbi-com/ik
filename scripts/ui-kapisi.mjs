// Arayüz kapısı. Kaynak dosyalarda kural ihlali varsa çıkış kodu 1 olur.
// Kurallar: renkler yalnız tokens.css içinde, hareket yalnız merkezi eğri ve sürelerle,
// çevreleyen odak halkası yok, 16 px altı yazı yok, tek kenara vurgu çizgisi yok.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const dosyalar = [];
const gez = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? gez(p) : /\.(astro|css)$/.test(p) && dosyalar.push(p); });
gez('src');

const ihlal = [];
const ekle = (f, n, mesaj, satir) => ihlal.push(`${f}:${n} ${mesaj}\n    ${satir.trim().slice(0, 160)}`);

for (const f of dosyalar) {
  const metin = readFileSync(f, 'utf8');
  const stil = f.endsWith('.css') ? metin : [...metin.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n');
  const tokenDosyasi = f.endsWith('tokens.css');
  stil.split('\n').forEach((satir, i) => {
    const n = i + 1;
    const s = satir.replace(/\/\*.*?\*\//g, '');
    if (!tokenDosyasi && /#[0-9a-fA-F]{3,8}\b/.test(s) && !/url\(/.test(s)) ekle(f, n, 'Renk tokenı yerine sabit renk', satir);
    if (!tokenDosyasi && /\b(rgb|hsl)a?\(\s*\d/.test(s) && !/--golge/.test(s)) ekle(f, n, 'Renk tokenı yerine sabit renk', satir);
    if (/transition\s*:\s*all/.test(s)) ekle(f, n, '“transition: all” yasak', satir);
    if (/(transition|animation)[^;]*\b(linear|ease-in-out|ease-in|ease-out|ease|steps\()/.test(s.replace(/linear-gradient/g, ''))) ekle(f, n, 'Merkezi eğri yerine başka eğri', satir);
    if (/(transition|animation)[^;]*\b\d+m?s\b/.test(s) && !tokenDosyasi) ekle(f, n, 'Süre tokenı yerine sabit süre', satir);
    if (/\boutline\s*:\s*(?!\s|none|0\b|2px solid CanvasText)/.test(s)) ekle(f, n, 'Çevreleyen odak halkası yasak', satir);
    if (/box-shadow\s*:\s*0 0 0 \d+px var\(--renk-odak/.test(s)) ekle(f, n, 'Çevreleyen odak gölgesi yasak', satir);
    const px = s.match(/font-size\s*:\s*(\d+(?:\.\d+)?)px/);
    if (px && Number(px[1]) < 16) ekle(f, n, '16 px altı yazı', satir);
    const rem = s.match(/font-size\s*:\s*(\d*\.?\d+)rem/);
    if (rem && Number(rem[1]) < 1) ekle(f, n, '16 px altı yazı', satir);
    // Yarıçap yalnız --r-* tokenıyla yazılır. Ham değer yasaktır.
    if (!tokenDosyasi) for (const yaricap of s.matchAll(/border(?:-(?:top|bottom|start|end)-(?:left|right|start|end))?-radius\s*:\s*([^;}]+)/g)) {
      const parcalar = yaricap[1].replace('!important', '').trim().split(/\s+/);
      if (parcalar.some((x) => !/^(var\(--r-[a-z-]+\)|0|inherit)$/.test(x))) ekle(f, n, 'Ham yarıçap yasak. --r-* tokenı kullanın', satir);
    }
    if (/border-(left|right|top|bottom)\s*:\s*\d+px\s+solid\s+var\(--renk-/.test(s)) ekle(f, n, 'Tek kenara renkli vurgu çizgisi', satir);
  });
  // Yerel açılır liste yasaktır. Markalı ve erişilebilir bileşen kullanılır.
  if (f.endsWith('.astro') && /<select[\s>]/.test(metin)) ihlal.push(`${f} yerel <select> kullanılmış`);
  // Yarıçap tokenları yalnız izinli basamaklardan değer alır.
  if (tokenDosyasi) {
    const izinli = [0, 3, 5, 7, 9, 13, 17, 21, 25, 29];
    for (const m of metin.matchAll(/--r-([a-z-]+):\s*(\d+)px/g)) {
      if (m[1] !== 'tam' && !izinli.includes(Number(m[2]))) ihlal.push(`${f} --r-${m[1]}: ${m[2]}px izinli basamak değil`);
    }
  }
  // Hareketli öğelerde azaltılmış hareket dalı bulunmalı.
  if (/@keyframes/.test(stil) && !/prefers-reduced-motion/.test(stil)) ihlal.push(`${f} @keyframes var ama azaltılmış hareket dalı yok`);
}

if (ihlal.length) {
  console.error(`Arayüz kapısı: ${ihlal.length} ihlal\n` + ihlal.join('\n'));
  process.exit(1);
}
console.log(`Arayüz kapısı: ${dosyalar.length} dosya, ihlal yok.`);
