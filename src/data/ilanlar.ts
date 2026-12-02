// Segika ve iStoc iş başvurusu sayfalarının içeriği.
// Kaynak: 19ekim-politikalar deposu, segika.com ve ana oturumdaki Meta kampanyası ("bolunmus").
// Kampanya kararları bu sayfanın ilk isteğinin önüne geçer. Kullanıcının sözü: "burası geçerlidir."
// Maaş reklamdaki gibi yazılır. Primin tutarı yazılmaz. Yaş ve cinsiyet hiçbir yerde yazılmaz.
// Ayrıntılı kaynak listesi docs/kaynaklar.md dosyasındadır.

export type Secenek = { ad: string; etiket: string; secenekler: string[] };
export type Rol = { kod: string; ad: string; ozet: string; gun: { baslik: string; metin: string }[] };

export type Program = {
  kod: 'segika' | 'istoc-crm' | 'istoc-saha';
  vurgu: 'segika' | 'istoc';
  marka: string;
  programAdi: string; // CV yükleme ucu bu adı denetler. Apps Script değişmeden bu ad değişmez.
  basvuruAdi: string; // WhatsApp mesajının ilk satırında yazar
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
// Reklamdaki maaş bilgisi. Kaynak: bolunmus kampanyası, 2 Aralık 2026 kararı.
const primCumlesi = 'Performansınıza göre prim de alırsınız. Primin tutarı ilk görüşmede konuşulur.';
const crmKazanc = `Maaşınız asgari ücrettir. Yol ücreti ve harçlık da ödenir. ${primCumlesi}`;
const sahaKazanc = `Maaşınız 50.000 TL’dir. Yol ücreti ve harçlık da ödenir. ${primCumlesi}`;
export const sigortaCumlesi = 'Sigortalı çalışma seçeneği de görüşülür.';

const saatler = 'Hafta içi 08:30 ile 18:30 arası. Cumartesi 08:30 ile 13:30 arası.';
const yer = 'Ofis Öksüzoğulları Plaza’da, İSTOÇ’un yanında.';

// Ortak form alanları. Meta formuyla aynıdır.
export const ulasim: Secenek = {
  ad: 'ulasim',
  etiket: 'İSTOÇ’a tek yön ulaşım süreniz',
  secenekler: ['30 dakikaya kadar', '31 ile 60 dakika', '60 dakikadan fazla'],
};

const crmGunu = (kimi: string) => [
  { baslik: 'Telefonla ararsınız.', metin: `${kimi} telefonla ararsınız.` },
  { baslik: 'Tanıtım randevusu ayarlarsınız.', metin: 'İlgilenen kişiye tanıtım randevusu ayarlarsınız.' },
  { baslik: 'Her şeyi kayda yazarsınız.', metin: 'Her aramanın sonucunu her gün müşteri kayıt programına (CRM) yazarsınız. Bu iş yalnız veri girişi değildir.' },
];

export const segika: Program = {
  kod: 'segika',
  marka: 'Segika',
  vurgu: 'segika',
  programAdi: 'Segika iş ortaklığı programı',
  basvuruAdi: 'Segika CRM iş başvurusu',
  sayfaBasligi: 'Segika CRM iş başvurusu',
  aciklama: 'Segika CRM iş başvurusu: işverenleri telefonla arayıp tanıtım randevusu ayarlarsınız. Başvurmadan önce işi bu sayfadan öğrenin.',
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
    { s: 'Ne kadar kazanırım?', c: crmKazanc },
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
  sss: (kazanc: string, ek: { s: string; c: string }[]) => [
    { s: 'Çalışma modeli nedir?', c: `${modelCumlesi} ${sigortaCumlesi}` },
    { s: 'Ne kadar kazanırım?', c: kazanc },
    ...ek,
    { s: 'iStoc ile İSTOÇ aynı şey mi?', c: 'Hayır. İSTOÇ bir ticaret merkezidir. iStoc ayrı bir hizmettir. Ofisimiz İSTOÇ’un yanındaki Öksüzoğulları Plaza’dadır.' },
    { s: 'CV’mi nasıl gönderirim?', c: 'Formu doldurup WhatsApp’tan gönderin. CV’nizi WhatsApp’tan isteriz.' },
  ],
};

export const istocCrm: Program = {
  kod: 'istoc-crm',
  marka: istocOrtak.marka,
  vurgu: istocOrtak.vurgu,
  programAdi: 'iStoc iş ortaklığı programı, pazarlama destek masası',
  basvuruAdi: 'iStoc CRM iş başvurusu',
  sayfaBasligi: 'iStoc CRM iş başvurusu: pazarlama destek masası',
  aciklama: 'iStoc CRM iş başvurusu: toptancıları telefonla arar, tanıtım randevusu ayarlarsınız. Başvurmadan önce işi bu sayfadan öğrenin.',
  etiket: 'Pazarlama destek masası',
  baslik: 'Toptancıları arayın, *iStoc’u* anlatın.',
  giris: 'Toptancı thoptan.com ile istoc.com ağına katılır. Siz toptancıları ve üreticileri telefonla arar, tanıtım randevusu ayarlarsınız. Başvurmadan önce bu sayfayı okuyun.',
  bilgiler: istocOrtak.bilgiler,
  urun: istocOrtak.urun,
  degerler: istocOrtak.degerler,
  roller: [
    { kod: 'crm', ad: 'Pazarlama destek masası', ozet: 'Satıcı adaylarını telefonla arar, tanıtım randevusu ayarlarsınız.', gun: crmGunu('Toptancıları ve üreticileri, yani satıcı adaylarını') },
  ],
  test: [
    { s: 'Telefonla tanımadığınız kişileri arayıp konuşabilir misiniz?', beklenen: 'evet', neden: 'Bu işin çoğu telefonla tanımadığınız kişileri aramaktır.' },
    { s: 'Günde çok sayıda arama yapabilir misiniz?', beklenen: 'evet', neden: 'Bu işte her gün çok sayıda arama yapılır.' },
    { s: 'Bilgisayarda her aramayı kayda yazabilir misiniz?', beklenen: 'evet', neden: 'Her aramanın sonucu her gün kayıt programına yazılır.' },
    ...istocOrtak.ortakTest,
  ],
  deneyim: ['Çağrı merkezi', 'Telefonla satış', 'Randevu ya da satış destek', 'Toptan ticaret', 'Deneyimim yok'],
  sss: istocOrtak.sss(crmKazanc, [{ s: 'Toptan ticareti bilmiyorum. Başvurabilir miyim?', c: 'Evet. Başlarken eğitim verilir. Ama öğrenmeye istekli olmanız gerekir.' }]),
};

export const istocSaha: Program = {
  kod: 'istoc-saha',
  marka: istocOrtak.marka,
  vurgu: istocOrtak.vurgu,
  programAdi: 'iStoc iş ortaklığı programı, saha satışı',
  basvuruAdi: 'iStoc saha satış iş başvurusu',
  sayfaBasligi: 'iStoc saha satış iş başvurusu',
  aciklama: 'iStoc saha satış iş başvurusu: toptancıları ve üreticileri ziyaret eder, iStoc’u gösterirsiniz. Başvurmadan önce işi bu sayfadan öğrenin.',
  etiket: 'Saha satışı',
  baslik: 'Toptancıları ziyaret edin, *iStoc’u* gösterin.',
  giris: 'Toptancı thoptan.com ile istoc.com ağına katılır. Siz toptancıları ve üreticileri yerinde ziyaret eder, iStoc’u gösterirsiniz. Başvurmadan önce bu sayfayı okuyun.',
  bilgiler: istocOrtak.bilgiler,
  urun: istocOrtak.urun,
  degerler: istocOrtak.degerler,
  roller: [
    {
      kod: 'saha', ad: 'Saha satışı', ozet: 'Toptancıları ve üreticileri ziyaret eder, iStoc’u gösterirsiniz.',
      gun: [
        { baslik: 'Ziyaret edersiniz.', metin: 'Size verilen listedeki toptancıları ve üreticileri ziyaret edersiniz.' },
        { baslik: 'iStoc’u gösterirsiniz.', metin: 'Hizmeti toptancının kendi ürünleriyle telefonda gösterirsiniz.' },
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
  deneyim: ['Saha satışı', 'Emlak danışmanlığı', 'Toptan ticaret', 'Mağaza satışı', 'Deneyimim yok'],
  sss: istocOrtak.sss(sahaKazanc, [{ s: 'Saha satışı deneyimim yok. Başvurabilir miyim?', c: 'Evet, başvurabilirsiniz. Ama gün boyu sahada çalışmaya hazır olmanız gerekir.' }]),
};

export const basvuruSonrasi = [
  { baslik: 'Formu doldurursunuz.', metin: '“WhatsApp ile gönderin” düğmesine dokunursunuz. WhatsApp açılır. Mesajı siz gönderirsiniz.' },
  { baslik: 'CV’nizi isteriz.', metin: 'Mesajınızı okuruz. CV’nizi WhatsApp’tan isteriz.' },
  { baslik: 'Uygun bulursak sizi ararız.', metin: 'Uygun bulursak sizi ararız. Sonra sizi görüşmeye çağırırız.' },
  { baslik: 'Çalışma modelini birlikte seçeriz.', metin: `İlk görüşme Öksüzoğulları Plaza’daki ofiste olur. ${modelCumlesi} ${sigortaCumlesi}` },
];
