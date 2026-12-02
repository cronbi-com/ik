# Proje talimatları

Bu dosya bu depoda çalışan herkes içindir. Ajanlar da bu dosyaya uyar.

## Amaç

Sayfalar Segika ve iStoc iş başvurularını anlatır. Amaç, uygun olmayan adayın yola çıkmadan kendisini elemesidir. Sayfalar Meta kampanyasının (bolunmus) bitiş adresleridir. Metin, okurken desteğe ihtiyaç duyan kişinin anlayacağı kadar yalın yazılır.

## Kararlar

- Kampanya kararları ilk isteğin önüne geçer. Kullanıcının sözü: "burası geçerlidir."
- Sayfalarda "iş ortaklığı" yazılmaz. Bu, kullanıcının 2 Aralık 2026 Çarşamba günkü kararıdır.
- Başlıklar "Segika CRM iş başvurusu", "iStoc CRM iş başvurusu" ve "iStoc saha satış iş başvurusu"dur.
- WhatsApp mesajının ilk satırı bu adı yazar. Örneğin "Merhaba. iStoc saha satış iş başvurusu yapıyorum."
- CV yükleme ucuna giden program adı (programAdi) eski adıyla kalır. Apps Script bu adı denetler.
- Şu iki cümle sayfada aynen yer alır: "Çalışma modelini ilk görüşmede birlikte seçiyoruz." ve "Sigortalı çalışma seçeneği de görüşülür."
- Yaş ve cinsiyet sayfada hiçbir yerde yazılmaz.
- Maaş reklamdaki gibi yazılır. CRM rolleri: asgari ücret, yol ücreti ve harçlık. Saha satışı: 50.000 TL maaş, yol ücreti ve harçlık. Bu, kullanıcının 2 Aralık 2026 Çarşamba günkü kararıdır.
- Performansa göre prim alındığı yazılır. Primin tutarı yazılmaz. Prim garantisi verilmez.
- Form alanları Meta formuyla aynıdır. Adres ve kimlik numarası istenmez.
- CV dosyası zorunludur. Bu, kullanıcının 2 Aralık 2026 Çarşamba günkü kararıdır.
  - Aday CV'yi ik sayfasındaki formda yükler. Meta formu dosya almaz.
  - Kabul edilen türler PDF, DOC, DOCX, ODT ve RTF'dir. Dosya en çok 5 MB olur.
  - Dosya Google Apps Script ucuyla turksab.yonetim hesabının Drive'ına gider. Klasörün adı "bolunmus CV"dir.
  - Her CV için "bolunmus - basvurular" tablosunun "CV" sayfasına bir satır yazılır.
  - Ucun kodu `apps-script/cv-yukle.gs` dosyasındadır. Uç adresi `src/data/ortak.ts` dosyasındadır.
  - WhatsApp mesajı CV kodunu taşır. Kod, mesajı Drive'daki dosyayla eşleştirir.
- Çalışma saatleri hafta içi 08:30 ile 18:30, cumartesi 08:30 ile 13:30 arasıdır.
- WhatsApp numarası ve harita adresi kullanıcının verdiği değerlerdir.
- İSTOÇ bir ticaret merkezidir ve yalnız yer adıdır. Program adı kampanyadaki gibi iStoc’tur.
- Satış garantisi, kesin teşvik tutarı ve kazanç sözü yazılmaz.
- Yazı tipi Outfit’tir. Okunabilir metin en az 16 px’tir. İçerik genişliği en çok 640 px’tir.

## Kaynaklar

Kaynak listesi `docs/kaynaklar.md` dosyasındadır.
