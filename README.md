# İş ortaklığı programı sayfaları

Bu site iki iş ortaklığı programını anlatır. Okur işi başvurmadan önce öğrenir. İş ona uymuyorsa yola çıkmadan karar verir.

- Canlı adres: https://cronbi-com.github.io/ik/
- Segika, telefonla CRM: `/segika/`
- iStoc: `/istoc/`. Tek sayfa, iki rol. Reklam bağlantıları `/istoc/?rol=crm` ve `/istoc/?rol=saha` biçimindedir. Parametresiz gelen kişi önce rolünü seçer. Seçince adres değişir ve seçim ekranı kaybolur.
- Kök adres hiçbir programı anmaz. Segika ve iStoc sayfaları birbirine bağlantı ya da bilgi içermez.

Sayfalar Meta reklam kampanyasının bitiş adresleridir. Çalışma modeli ilk görüşmede birlikte seçilir.

## Sayfada neler var?

1. Çalışma yeri ve saatleri.
2. Satılan ürün ve müşterinin onu neden aldığı.
3. Günlük iş.
4. Kısa uygunluk testi.
5. Başvurudan sonraki adımlar ve yol tarifi.
6. WhatsApp başvuru formu.
7. Sık sorulan sorular.

## Başvuru formu

Form alanları Meta başvuru formuyla aynıdır. Alanlar şunlardır: ad soyad, ikna gücü (5 yıldız), deneyim ve ulaşım süresi.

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
