// İki iş ortaklığı programının içeriği.
// Kaynak: 19ekim-politikalar deposu, segika.com ve ana oturumdaki Meta kampanyası ("bolunmus").
// Kampanya kararları bu sayfanın ilk isteğinin önüne geçer. Kullanıcının sözü: "burası geçerlidir."
// Ücret ve kazanç yazılmaz. Yaş ve cinsiyet hiçbir yerde yazılmaz.
// Ayrıntılı kaynak listesi docs/kaynaklar.md dosyasındadır.

export type Secenek = { ad: string; etiket: string; secenekler: string[] };
export type Rol = { kod: string; ad: string; ozet: string; gun: { baslik: string; metin: string }[] };

export type Program = {
  kod: 'segika' | 'istoc-crm' | 'istoc-saha';
  vurgu: 'segika' | 'istoc';
  marka: string;
  programAdi: string; // WhatsApp mesajında yazar
  sayfaBasligi: string;
  aciklama: string;
  etiket: string;
  baslik: string; // *yıldızlı* kısım vurgulanır
  giris: string;
  bilgiler: { ad: string; deger: string; ikon: string }[];
  urun: { baslik: string; giris: string; vitrin: { deger: string; metin: string }[] };
  degerler: { baslik: string; metin: string; ikon: string }[];
  roller: Rol[];
  test: { s: string; beklenen: 'evet' | 'hayir'; neden: string }[];
  deneyim: string[];
  sss: { s: string; c: string }[];
};

// Reklamlarda geçen iki cümle. Sayfada aynen kullanılır.
export const modelCumlesi = 'Çalışma modelini ilk görüşmede birlikte seçiyoruz.';
export const sigortaCumlesi = 'Sigortalı çalışma seçeneği de görüşülür.';

const saatler = 'Hafta içi 08:30 ile 18:30 arası. Cumartesi 08:30 ile 13:30 arası.';
const yer = 'Ofis Öksüzoğulları Plaza’da, İSTOÇ’un yanında.';

// Ortak form alanları. Meta formuyla aynıdır.
export const ulasim: Secenek = {
  ad: 'ulasim',
  etiket: 'İSTOÇ’a tek yön ulaşım süreniz',
  secenekler: ['30 dakikaya kadar', '60 dakikaya kadar', 'Henüz bilmiyorum'],
};

const crmGunu = (kimi: string) => [
  { baslik: 'Telefonla ararsınız.', metin: `${kimi} telefonla ararsınız.` },
  { baslik: 'İhtiyacını dinlersiniz.', metin: 'Karşınızdaki kişiye işindeki ihtiyacı sorarsınız. Sonra ürünün bu ihtiyacı nasıl karşıladığını anlatırsınız.' },
  { baslik: 'Tanıtım randevusu ayarlarsınız.', metin: 'İlgilenen kişiye tanıtım randevusu ayarlarsınız.' },
  { baslik: 'Her şeyi kayda yazarsınız.', metin: 'Her aramanın sonucunu her gün müşteri kayıt programına (CRM) yazarsınız. Bu iş yalnız veri girişi değildir.' },
];

export const segika: Program = {
  kod: 'segika',
  marka: 'Segika',
  vurgu: 'segika',
  programAdi: 'Segika iş ortaklığı programı',
  sayfaBasligi: 'Segika iş ortaklığı programı',
  aciklama: 'Segika iş ortaklığı programı: işverenleri telefonla arayıp tanıtım randevusu ayarlarsınız. Başvurmadan önce işi bu sayfadan öğrenin.',
  etiket: 'Telefonla CRM rolü',
  baslik: 'İşverenleri arayın, *Segika’yı* anlatın.',
  giris: 'Segika bir SGK yazılımıdır. Siz işverenleri telefonla arar, tanıtım randevusu ayarlarsınız. Başvurmadan önce bu sayfayı okuyun.',
  bilgiler: [
    { ad: 'Çalışma yeri', deger: yer, ikon: 'konum' },
    { ad: 'Çalışma saatleri', deger: saatler, ikon: 'saat' },
  ],
  urun: {
    baslik: 'Ne anlatıyoruz?',
    giris: 'Segika, işverenlerin SGK işlerinin çoğunu kendiliğinden yapan bir programdır. Anlatmak için önce işverenin ihtiyacını anlamanız gerekir.',
    vitrin: [
      { deger: '20 bin+', metin: 'firma için her ay işlem. Bu sayı Segika’nın kendi beyanıdır.' },
      { deger: '1,7 milyon+', metin: 'çalışan için her ay işlem. Bu sayı da Segika’nın kendi beyanıdır.' },
    ],
  },
  degerler: [
    { baslik: 'Sağlık raporunu SMS kodu beklemeden onaylar.', metin: 'Elle onayda SMS kodu yöneticinin telefonuna gider. Çalışan bu kodu bekler. Segika raporu kendiliğinden onaylar.', ikon: 'hiz' },
    { baslik: 'İŞKUR çizelgesini tek tuşla gönderir.', metin: 'Çizelge tek tuşla hazırlanır ve gönderilir. İşveren İŞKUR sitesine girip şifre yazmaz.', ikon: 'belge' },
    { baslik: 'Kimlik bildirimini her gece yapar.', metin: 'İşe giren ve çıkan çalışan Emniyete ya da Jandarmaya kendiliğinden bildirilir. Otel ve fabrikalarda bu iş çok zaman alır.', ikon: 'kisi' },
    { baslik: 'Teşviki dakikalar içinde hesaplar.', metin: 'Segika her çalışan için teşvik hesabını yapar. Kaçan teşvik, fazladan ödenen primdir.', ikon: 'grafik' },
    { baslik: 'Yeni iş kazası kaydını haber verir.', metin: 'Yeni iş kazası kaydı çıkınca yetkiliye e-posta gider. İş kazası SGK’ya en geç 3 iş günü içinde bildirilir.', ikon: 'kalkan' },
  ],
  roller: [
    { kod: 'crm', ad: 'Telefonla CRM', ozet: 'İşverenleri telefonla arar, tanıtım randevusu ayarlarsınız.', gun: crmGunu('İşverenleri, mali müşavirleri ve İK yöneticilerini') },
  ],
  test: [
    { s: 'Telefonla tanımadığınız kişileri arayıp konuşabilir misiniz?', beklenen: 'evet', neden: 'Bu işin çoğu telefonla tanımadığınız kişileri aramaktır.' },
    { s: 'Günde çok sayıda arama yapabilir misiniz?', beklenen: 'evet', neden: 'Bu işte her gün çok sayıda arama yapılır.' },
    { s: 'Bilgisayarda her aramayı kayda yazabilir misiniz?', beklenen: 'evet', neden: 'Her aramanın sonucu her gün kayıt programına yazılır.' },
    { s: '“Hayır” cevabı alınca uzun süre toparlanamaz mısınız?', beklenen: 'hayir', neden: 'Satışta çok sayıda “hayır” cevabı alınır. Bu işte hemen toparlanmak gerekir.' },
    { s: 'Hafta içi 08:30 ile 18:30 arası, cumartesi 08:30 ile 13:30 arası çalışabilir misiniz?', beklenen: 'evet', neden: 'Çalışma saatleri bunlardır.' },
    { s: 'Her gün Öksüzoğulları Plaza’daki ofise gelebilir misiniz?', beklenen: 'evet', neden: 'Bu iş Öksüzoğulları Plaza’daki ofiste yapılır. Plaza İSTOÇ’un yanındadır.' },
    { s: 'Müşteriye kesin teşvik tutarı söz vermemeyi kabul ediyor musunuz?', beklenen: 'evet', neden: 'Bu işte kesin teşvik tutarı söz vermek yasaktır.' },
  ],
  deneyim: ['Çağrı merkezi', 'Telefonla satış', 'Randevu ya da satış destek', 'Deneyimim yok'],
  sss: [
    { s: 'Çalışma modeli nedir?', c: `${modelCumlesi} ${sigortaCumlesi}` },
    { s: 'Ne kadar kazanırım?', c: 'Kazanç ilk görüşmede konuşulur. Kazanç garantisi verilmez.' },
    { s: 'SGK konusunu bilmiyorum. Başvurabilir miyim?', c: 'Evet. Başlarken eğitim verilir. Ama öğrenmeye istekli olmanız gerekir.' },
    { s: 'CV’mi nasıl gönderirim?', c: 'Formu doldurup WhatsApp’tan gönderin. CV’nizi WhatsApp’tan isteriz.' },
  ],
};

// iStoc için ortak bilgiler. İki rol sayfası bu bilgileri paylaşır ama birbirini anmaz.
const istocOrtak = {
  marka: 'iStoc',
  vurgu: 'istoc' as const,
  bilgiler: [
    { ad: 'Çalışma yeri', deger: yer, ikon: 'konum' },
    { ad: 'Çalışma saatleri', deger: saatler, ikon: 'saat' },
  ],
  urun: {
    baslik: 'Ne anlatıyoruz?',
    giris: 'Toptancı aylık abonelik öder. Satıştan komisyon alınmaz. Toptancı ürünlerini internette satar.',
    vitrin: [
      { deger: 'Komisyon yok', metin: 'Toptancı aylık abonelik öder. Satışından pay verilmez.' },
      { deger: '4 dil', metin: 'Katalog Arapça, Rusça, Fransızca ve İngilizce hazırlanır.' },
    ],
  },
  degerler: [
    { baslik: 'Satıştan komisyon alınmaz.', metin: 'Toptancı aylık abonelik öder. Kendi müşterisini de getirebilir. Müşterisi kendisinde kalır.', ikon: 'yildiz' },
    { baslik: 'WhatsApp siparişleri tek ekranda toplanır.', metin: 'Alıcı katalog bağlantısını açar. Siparişini kendisi yazar. Toptancı siparişleri tek ekranda görür.', ikon: 'mesaj' },
    { baslik: 'Fiyatlar tek dokunuşla güncellenir.', metin: 'Bütün fiyatlar yüzdeyle bir kerede artırılır ya da azaltılır.', ikon: 'hiz' },
    { baslik: 'Teklif 2 dakikada hazırlanır.', metin: 'Toptancı alıcıya PDF teklifi 2 dakikada gönderir.', ikon: 'belge' },
    { baslik: 'Stok telefonda görünür.', metin: 'Toptancı stoğunu telefonundan görür.', ikon: 'liste' },
    { baslik: 'Cari hesap WhatsApp’tan gider.', metin: 'Hesap özeti ve ödeme hatırlatması alıcıya WhatsApp’tan gönderilir.', ikon: 'whatsapp' },
    { baslik: 'Mağaza bir günde açılır.', metin: 'Kurulum ekibi ürün fotoğraflarını mağazada çeker. Mağaza bir günde açılır.', ikon: 'magaza' },
  ],
  ortakTest: [
    { s: '“Hayır” cevabı alınca uzun süre toparlanamaz mısınız?', beklenen: 'hayir' as const, neden: 'Satışta çok sayıda “hayır” cevabı alınır. Bu işte hemen toparlanmak gerekir.' },
    { s: 'Hafta içi 08:30 ile 18:30 arası, cumartesi 08:30 ile 13:30 arası çalışabilir misiniz?', beklenen: 'evet' as const, neden: 'Çalışma saatleri bunlardır.' },
    { s: 'Her gün Öksüzoğulları Plaza’daki ofise gelebilir misiniz?', beklenen: 'evet' as const, neden: 'Ofis Öksüzoğulları Plaza’dadır. Plaza İSTOÇ’un yanındadır.' },
    { s: 'Toptancıya satış garantisi vermemeyi kabul ediyor musunuz?', beklenen: 'evet' as const, neden: 'Bu işte satış garantisi vermek yasaktır.' },
  ],
  sss: (ek: { s: string; c: string }[]) => [
    { s: 'Çalışma modeli nedir?', c: `${modelCumlesi} ${sigortaCumlesi}` },
    { s: 'Ne kadar kazanırım?', c: 'Kazanç ilk görüşmede konuşulur. Kazanç garantisi verilmez.' },
    ...ek,
    { s: 'iStoc ile İSTOÇ aynı şey mi?', c: 'Hayır. İSTOÇ bir ticaret merkezidir. iStoc ayrı bir hizmettir. Ofisimiz İSTOÇ’un yanındaki Öksüzoğulları Plaza’dadır.' },
    { s: 'CV’mi nasıl gönderirim?', c: 'Formu doldurup WhatsApp’tan gönderin. CV’nizi WhatsApp’tan isteriz.' },
  ],
};

export const istocCrm: Program = {
  kod: 'istoc-crm',
  marka: istocOrtak.marka,
  vurgu: istocOrtak.vurgu,
  programAdi: 'iStoc iş ortaklığı programı, telefonla CRM',
  sayfaBasligi: 'iStoc iş ortaklığı programı: telefonla CRM',
  aciklama: 'iStoc iş ortaklığı programı: toptancıları telefonla arar, tanıtım randevusu ayarlarsınız. Başvurmadan önce işi bu sayfadan öğrenin.',
  etiket: 'Telefonla CRM rolü',
  baslik: 'Toptancıları arayın, *iStoc’u* anlatın.',
  giris: 'Toptancı thoptan.com ile istoc.com ağına katılır. Siz toptancıları ve üreticileri telefonla arar, tanıtım randevusu ayarlarsınız. Başvurmadan önce bu sayfayı okuyun.',
  bilgiler: istocOrtak.bilgiler,
  urun: istocOrtak.urun,
  degerler: istocOrtak.degerler,
  roller: [
    { kod: 'crm', ad: 'Telefonla CRM', ozet: 'Satıcı adaylarını telefonla arar, tanıtım randevusu ayarlarsınız.', gun: crmGunu('Toptancıları ve üreticileri, yani satıcı adaylarını') },
  ],
  test: [
    { s: 'Telefonla tanımadığınız kişileri arayıp konuşabilir misiniz?', beklenen: 'evet', neden: 'Bu işin çoğu telefonla tanımadığınız kişileri aramaktır.' },
    { s: 'Günde çok sayıda arama yapabilir misiniz?', beklenen: 'evet', neden: 'Bu işte her gün çok sayıda arama yapılır.' },
    { s: 'Bilgisayarda her aramayı kayda yazabilir misiniz?', beklenen: 'evet', neden: 'Her aramanın sonucu her gün kayıt programına yazılır.' },
    ...istocOrtak.ortakTest,
  ],
  deneyim: ['Çağrı merkezi', 'Telefonla satış', 'Randevu ya da satış destek', 'Toptan ticaret', 'Deneyimim yok'],
  sss: istocOrtak.sss([{ s: 'Toptan ticareti bilmiyorum. Başvurabilir miyim?', c: 'Evet. Başlarken eğitim verilir. Ama öğrenmeye istekli olmanız gerekir.' }]),
};

export const istocSaha: Program = {
  kod: 'istoc-saha',
  marka: istocOrtak.marka,
  vurgu: istocOrtak.vurgu,
  programAdi: 'iStoc iş ortaklığı programı, saha pazarlama',
  sayfaBasligi: 'iStoc iş ortaklığı programı: saha pazarlama',
  aciklama: 'iStoc iş ortaklığı programı: toptancıları ve üreticileri ziyaret eder, iStoc’u gösterirsiniz. Başvurmadan önce işi bu sayfadan öğrenin.',
  etiket: 'Saha pazarlama rolü',
  baslik: 'Toptancıları ziyaret edin, *iStoc’u* gösterin.',
  giris: 'Toptancı thoptan.com ile istoc.com ağına katılır. Siz toptancıları ve üreticileri yerinde ziyaret eder, iStoc’u gösterirsiniz. Başvurmadan önce bu sayfayı okuyun.',
  bilgiler: istocOrtak.bilgiler,
  urun: istocOrtak.urun,
  degerler: istocOrtak.degerler,
  roller: [
    {
      kod: 'saha', ad: 'Saha pazarlama', ozet: 'Toptancıları ve üreticileri ziyaret eder, iStoc’u gösterirsiniz.',
      gun: [
        { baslik: 'Ziyaret edersiniz.', metin: 'Size verilen listedeki toptancıları ve üreticileri ziyaret edersiniz.' },
        { baslik: 'iStoc’u gösterirsiniz.', metin: 'Hizmeti toptancının kendi ürünleriyle telefonda gösterirsiniz.' },
        { baslik: 'Sözleşmeyi imzalatırsınız.', metin: 'Toptancı onaylı teklifi ve sözleşmeyi imzalar. Böylece satış tamamlanır. Kurulum işini kurulum ekibine verirsiniz.' },
        { baslik: 'Her şeyi kayda yazarsınız.', metin: 'Her ziyaretin sonucunu her gün müşteri kayıt programına (CRM) yazarsınız.' },
      ],
    },
  ],
  test: [
    { s: 'Tanımadığınız bir mağazaya girip sahibiyle konuşabilir misiniz?', beklenen: 'evet', neden: 'Bu işin çoğu tanımadığınız toptancılarla yüz yüze konuşmaktır.' },
    { s: 'Gün boyu yürüyerek ziyaret yapabilir misiniz?', beklenen: 'evet', neden: 'Bu iş sahada, yürüyerek yapılır.' },
    { s: 'Telefonda bir uygulamayı açıp müşteriye gösterebilir misiniz?', beklenen: 'evet', neden: 'Hizmet müşteriye telefonda gösterilir.' },
    ...istocOrtak.ortakTest,
  ],
  deneyim: ['Saha satışı', 'Emlak danışmanlığı', 'Toptan ticaret', 'Mağaza satışı', 'Başka bir iş', 'Deneyimim yok'],
  sss: istocOrtak.sss([{ s: 'Saha satışı deneyimim yok. Başvurabilir miyim?', c: 'Evet, başvurabilirsiniz. Ama gün boyu sahada çalışmaya hazır olmanız gerekir.' }]),
};

export const basvuruSonrasi = [
  { baslik: 'Formu doldurursunuz.', metin: '“WhatsApp ile gönderin” düğmesine dokunursunuz. WhatsApp açılır. Mesajı siz gönderirsiniz.' },
  { baslik: 'CV’nizi isteriz.', metin: 'Mesajınızı okuruz. CV’nizi WhatsApp’tan isteriz.' },
  { baslik: 'Uygun bulursak sizi ararız.', metin: 'Uygun bulursak sizi ararız. Sonra sizi görüşmeye çağırırız.' },
  { baslik: 'Çalışma modelini birlikte seçeriz.', metin: `İlk görüşme Öksüzoğulları Plaza’daki ofiste olur. ${modelCumlesi} ${sigortaCumlesi}` },
];
