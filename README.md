# İş ortaklığı programı sayfaları

Bu site iki iş ortaklığı programını anlatır. Okur işi başvurmadan önce öğrenir. İş ona uymuyorsa yola çıkmadan karar verir.

- Canlı adres: https://cronbi-com.github.io/ik/
- Segika iş ortaklığı programı: `/segika/`. Telefonla CRM rolü.
- Kök adres hiçbir programı anmaz. İki sayfa birbirine bağlantı ya da bilgi içermez.
- iStoc iş ortaklığı programı: `/istoc/`. Telefonla CRM ve saha pazarlama rolleri.

Sayfalar Meta reklam kampanyasının bitiş adresleridir. Çalışma modeli ilk görüşmede birlikte seçilir.

## Sayfada neler var?

1. Çalışma modeli, yeri ve saatleri.
2. Satılan ürün ve müşterinin onu neden aldığı.
3. Günlük iş.
4. Bu iş kime uygun, kime uygun değil.
5. Müşteriye verilmeyecek sözler.
6. Kısa uygunluk testi.
7. Başvurudan sonraki adımlar ve yol tarifi.
8. WhatsApp başvuru formu.

## Başvuru formu

Form alanları Meta başvuru formuyla aynıdır. Alanlar şunlardır: ad soyad, rol (yalnız iStoc), ikna gücü puanı, deneyim, ulaşım süresi ve arama saati.

Form sunucuya veri göndermez. Mesaj tarayıcıda hazırlanır. Her alan mesajda ayrı satırda ve madde olarak yazılır. Düğmeye dokununca WhatsApp açılır. Mesajı başvuran kişi gönderir.

WhatsApp numarası ve harita adresi `src/data/ortak.ts` dosyasındadır. İlan metinleri `src/data/ilanlar.ts` dosyasındadır.

## Komutlar

```bash
npm ci
npm run verify
```

`verify` şunları çalıştırır: tip denetimi, arayüz kapısı, birim testleri, derleme ve Playwright testleri.

## Arayüz kuralları

- Tasarım 320 px’ten başlar. İçerik genişliği en çok 640 px’tir.
- Okunabilir metin en az 16 px’tir.
- Renk, boşluk, yarıçap ve hareket yalnız `src/styles/tokens.css` tokenlarından gelir.
- Çevreleyen odak halkası yoktur. Klavye odağı alt çizgiyle görünür.
- `scripts/ui-kapisi.mjs` bu kuralları denetler.

## Lisans

Kod MIT, içerik CC BY 4.0 lisanslıdır. Ayrıntı `LICENSE-ICERIK.md` dosyasındadır.
