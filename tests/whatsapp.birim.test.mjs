import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mesajKur, waAdresi } from '../src/scripts/whatsapp.ts';

test('her alan ayrı satırda ve madde olarak yazılır', () => {
  const m = mesajKur('Segika CRM iş başvurusu', [
    { etiket: 'Ad soyad', deger: 'Ayşe Yılmaz' },
    { etiket: 'İkna gücü (1-10)', deger: '7' },
  ]);
  const satirlar = m.split('\n');
  assert.ok(satirlar.includes('- Ad soyad: Ayşe Yılmaz'));
  assert.ok(satirlar.includes('- İkna gücü (1-10): 7'));
  assert.equal(satirlar[0], 'Merhaba. Segika CRM iş başvurusu yapıyorum.');
  assert.ok(!m.includes('ortaklığı'));
  assert.equal(satirlar.at(-1), 'CV’mi WhatsApp’tan gönderebilirim.');
});

test('CV yüklendiyse son satır CV kodunu yazar', () => {
  const m = mesajKur('Segika', [{ etiket: 'Ad soyad', deger: 'Ayşe' }], 'K7M2PX');
  assert.equal(m.split('\n').at(-1), 'CV’mi yükledim. CV kodu: K7M2PX');
});

test('alan içindeki satır sonları tek satıra indirilir, boşluklar kırpılır', () => {
  const m = mesajKur('İlan', [{ etiket: 'Ad soyad', deger: '  Ali\nVeli  ' }]);
  assert.ok(m.split('\n').includes('- Ad soyad: Ali Veli'));
});

test('WhatsApp adresi numarayı ve kodlanmış metni taşır', () => {
  const a = waAdresi('+90 532 295 10 80', 'Merhaba\n- Ad: Ç');
  assert.equal(a, 'https://wa.me/905322951080?text=' + encodeURIComponent('Merhaba\n- Ad: Ç'));
});
