// İki iş ortaklığı programının içeriği.
// Kaynak: 19ekim-politikalar deposu, segika.com ve ana oturumdaki Meta kampanyası ("bolunmus").
// Kampanya kararları bu sayfanın ilk isteğinin önüne geçer. Kullanıcının sözü: "burası geçerlidir."
// Ücret ve kazanç yazılmaz. Yaş ve cinsiyet hiçbir yerde yazılmaz.
// Ayrıntılı kaynak listesi docs/kaynaklar.md dosyasındadır.

export type Secenek = { ad: string; etiket: string; secenekler: string[] };
export type Rol = { kod: string; ad: string; ozet: string; gun: { baslik: string; metin: string }[] };

export type Program = {
  kod: 'segika' | 'istoc';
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
  uygun: string[];
  degil: string[];
  kurallar: string[];
  test: { s: string; beklenen: 'evet' | 'hayir'; neden: string }[];
  deneyim: string[];
  sss: { s: string; c: string }[];
};

// Reklamlarda geçen iki cümle. Sayfada aynen kullanılır.
export const modelCumlesi = 'Çalışma modelini ilk görüşmede birlikte seçiyoruz.';
export const sigortaCumlesi = 'Sigortalı çalışma seçeneği de görüşülür.';

const saatler = 'Hafta içi 08:30 ile 18:30 arası. Cumartesi 08:30 ile 13:30 arası.';
const yer = 'Ofis İSTOÇ’ta, M3 İSTOÇ durağının yanında.';

// Ortak form alanları. Meta formuyla aynıdır.
export const ulasim: Secenek = {
  ad: 'ulasim',
  etiket: 'İSTOÇ’a tek yön ulaşım süreniz',
  secenekler: ['30 dakikaya kadar', '31 ile 45 dakika', '46 ile 60 dakika', '60 dakikadan fazla', 'Henüz bilmiyorum'],
};
export const aramaSaati: Secenek = {
  ad: 'saat',
  etiket: 'Sizi hangi saatte arayalım?',
  secenekler: ['09:00 ile 12:00 arası', '12:00 ile 15:00 arası', '15:00 ile 18:00 arası'],
};

const crmGunu = (kimi: string) => [
  { baslik: 'Telefonla ararsınız.', metin: `${kimi} telefonla ararsınız.` },
  { baslik: 'Derdini dinlersiniz.', metin: 'Karşınızdaki kişiye işindeki derdi sorarsınız. Sonra ürünün bu derde nasıl çözüm olduğunu anlatırsınız.' },
  { baslik: 'Tanıtım randevusu ayarlarsınız.', metin: 'İlgilenen kişiye tanıtım randevusu ayarlarsınız.' },
  { baslik: 'Her şeyi kayda yazarsınız.', metin: 'Her aramanın sonucunu her gün müşteri kayıt programına (CRM) yazarsınız. Bu iş yalnız veri girişi değildir.' },
];

export const segika: Program = {
  kod: 'segika',
  marka: 'Segika',
  programAdi: 'Segika iş ortaklığı programı',
  sayfaBasligi: 'Segika iş ortaklığı programı',
  aciklama: 'Segika iş ortaklığı programı: işverenleri telefonla arayıp tanıtım randevusu ayarlarsınız. Başvurmadan önce işi bu sayfadan öğrenin.',
  etiket: 'Telefonla CRM rolü',
  baslik: 'İşverenleri arayın, *Segika’yı* anlatın.',
  giris: 'Segika bir SGK yazılımıdır. Siz işverenleri telefonla arar, tanıtım randevusu ayarlarsınız. Başvurmadan önce bu sayfayı okuyun.',
  bilgiler: [
    { ad: 'Çalışma modeli', deger: `${modelCumlesi} ${sigortaCumlesi}`, ikon: 'model' },
    { ad: 'Çalışma yeri', deger: yer, ikon: 'konum' },
    { ad: 'Çalışma saatleri', deger: saatler, ikon: 'saat' },
  ],
  urun: {
    baslik: 'Ne anlatıyoruz?',
    giris: 'Segika, işverenlerin SGK işlerinin çoğunu kendiliğinden yapan bir programdır. Anlatmak için önce işverenin derdini anlamanız gerekir.',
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
  uygun: [
    'Telefonda yabancı biriyle rahat konuşuyorsanız.',
    'Günde çok sayıda arama yapmak sizi yormuyorsa.',
    'Bilgisayarda kayıt tutabiliyorsanız.',
    'SGK, bordro ve teşvik konularını öğrenmeye istekliyseniz.',
  ],
  degil: [
    'Telefonda konuşmayı sevmiyorsanız.',
    'Her gün İSTOÇ’a gelemiyorsanız.',
    'Yalnız masa başı veri girişi istiyorsanız.',
    '“Hayır” cevabı alınca uzun süre toparlanamıyorsanız.',
    'Çalışma saatleri size uymuyorsa.',
  ],
  kurallar: [
    'İşverene kesin teşvik tutarı söz verilmez. Teşvik işyerinin durumuna göre değişir.',
    'Geçmişe dönük teşvik sözü verilmez.',
    '“Teşviki yalnız biz buluruz” denmez.',
    'Mali müşavire komisyon sözü verilmez.',
    'Gerçek bordro dosyası istenmez. Tanıtımda yalnız örnek veri kullanılır.',
  ],
  test: [
    { s: 'Telefonla tanımadığınız kişileri arayıp konuşabilir misiniz?', beklenen: 'evet', neden: 'Bu işin çoğu telefonla tanımadığınız kişileri aramaktır.' },
    { s: 'Günde çok sayıda arama yapabilir misiniz?', beklenen: 'evet', neden: 'Bu işte her gün çok sayıda arama yapılır.' },
    { s: 'Bilgisayarda her aramayı kayda yazabilir misiniz?', beklenen: 'evet', neden: 'Her aramanın sonucu her gün kayıt programına yazılır.' },
    { s: '“Hayır” cevabı alınca uzun süre toparlanamaz mısınız?', beklenen: 'hayir', neden: 'Satışta çok sayıda “hayır” cevabı alınır. Bu işte hemen toparlanmak gerekir.' },
    { s: 'Hafta içi 08:30 ile 18:30 arası, cumartesi 08:30 ile 13:30 arası çalışabilir misiniz?', beklenen: 'evet', neden: 'Çalışma saatleri bunlardır.' },
    { s: 'Her gün İSTOÇ’taki ofise gelebilir misiniz?', beklenen: 'evet', neden: 'Bu iş İSTOÇ’taki ofiste yapılır.' },
    { s: 'Müşteriye kesin teşvik tutarı söz vermemeyi kabul ediyor musunuz?', beklenen: 'evet', neden: 'Bu işte kesin teşvik tutarı söz vermek yasaktır.' },
  ],
  deneyim: ['Çağrı merkezi', 'Telefonla satış', 'Randevu ya da satış destek', 'Bordro ya da insan kaynakları', 'Başka bir iş', 'Deneyimim yok'],
  sss: [
    { s: 'Çalışma modeli nedir?', c: `${modelCumlesi} ${sigortaCumlesi}` },
    { s: 'Ne kadar kazanırım?', c: 'Kazanç ilk görüşmede konuşulur. Kazanç garantisi verilmez.' },
    { s: 'SGK konusunu bilmiyorum. Başvurabilir miyim?', c: 'Evet. Başlarken eğitim verilir. Ama öğrenmeye istekli olmanız gerekir.' },
    { s: 'CV’mi nasıl gönderirim?', c: 'Formu doldurup WhatsApp’tan gönderin. CV’nizi WhatsApp’tan isteriz.' },
  ],
};

export const istoc: Program = {
  kod: 'istoc',
  marka: 'iStoc',
  programAdi: 'iStoc iş ortaklığı programı',
  sayfaBasligi: 'iStoc iş ortaklığı programı',
  aciklama: 'iStoc iş ortaklığı programı: telefonla CRM ya da saha pazarlama. Başvurmadan önce işi bu sayfadan öğrenin.',
  etiket: 'Telefonla CRM ve saha pazarlama rolleri',
  baslik: 'Toptancılara *iStoc’u* anlatın.',
  giris: 'Toptancı thoptan.com ile istoc.com ağına katılır. Siz bu hizmeti toptancılara ve üreticilere anlatırsınız. Başvurmadan önce bu sayfayı okuyun.',
  bilgiler: [
    { ad: 'Çalışma modeli', deger: `${modelCumlesi} ${sigortaCumlesi}`, ikon: 'model' },
    { ad: 'Roller', deger: 'Telefonla CRM ya da saha pazarlama. Rolünüzü formda seçersiniz.', ikon: 'kisi' },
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
  roller: [
    { kod: 'crm', ad: 'Telefonla CRM', ozet: 'Satıcı adaylarını telefonla arar, tanıtım randevusu ayarlarsınız.', gun: crmGunu('Toptancıları ve üreticileri, yani satıcı adaylarını') },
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
  uygun: [
    'Esnafla rahat konuşuyorsanız.',
    'Telefonda uygulama kullanıp müşteriye gösterebiliyorsanız.',
    'Saha rolünde gün boyu yürüyerek çalışabiliyorsanız.',
    'CRM rolünde günde çok sayıda arama yapmak sizi yormuyorsa.',
    'Her işin sonucunu düzenli olarak kayda yazıyorsanız.',
  ],
  degil: [
    'Telefonda konuşmayı sevmiyorsanız.',
    'Her gün İSTOÇ’a gelemiyorsanız.',
    'Yalnız masa başı veri girişi istiyorsanız.',
    '“Hayır” cevabı alınca uzun süre toparlanamıyorsanız.',
    'Çalışma saatleri size uymuyorsa.',
  ],
  kurallar: [
    'Toptancıya alıcı, sipariş ya da satış garantisi verilmez.',
    'Fiyat listedeki fiyattır. Herkese aynıdır. İndirim ya da bedava ay sözü verilmez.',
    'İhracat hizmeti sözü verilmez.',
    '“Bu site çarşının resmî sitesidir” denmez. Böyle bir bağ yoktur.',
  ],
  test: [
    { s: 'Tanımadığınız biriyle telefonda ya da yüz yüze konuşabilir misiniz?', beklenen: 'evet', neden: 'Bu işin çoğu tanımadığınız kişilerle konuşmaktır.' },
    { s: 'Telefonda bir uygulamayı açıp müşteriye gösterebilir misiniz?', beklenen: 'evet', neden: 'Hizmet müşteriye telefonda gösterilir.' },
    { s: 'Her ziyareti ya da aramayı kayda yazabilir misiniz?', beklenen: 'evet', neden: 'Her işin sonucu her gün kayıt programına yazılır.' },
    { s: '“Hayır” cevabı alınca uzun süre toparlanamaz mısınız?', beklenen: 'hayir', neden: 'Satışta çok sayıda “hayır” cevabı alınır. Bu işte hemen toparlanmak gerekir.' },
    { s: 'Hafta içi 08:30 ile 18:30 arası, cumartesi 08:30 ile 13:30 arası çalışabilir misiniz?', beklenen: 'evet', neden: 'Çalışma saatleri bunlardır.' },
    { s: 'Her gün İSTOÇ’a gelebilir misiniz?', beklenen: 'evet', neden: 'Bu iş İSTOÇ’ta yapılır.' },
    { s: 'Toptancıya satış garantisi vermemeyi kabul ediyor musunuz?', beklenen: 'evet', neden: 'Bu işte satış garantisi vermek yasaktır.' },
  ],
  // Saha ve telefon rollerinin deneyim seçenekleri birlikte verilir.
  deneyim: ['Çağrı merkezi', 'Telefonla satış', 'Saha satışı', 'Emlak danışmanlığı', 'Toptan ticaret', 'Mağaza satışı', 'Başka bir iş', 'Deneyimim yok'],
  sss: [
    { s: 'Çalışma modeli nedir?', c: `${modelCumlesi} ${sigortaCumlesi}` },
    { s: 'Ne kadar kazanırım?', c: 'Kazanç ilk görüşmede konuşulur. Kazanç garantisi verilmez.' },
    { s: 'İki rolün farkı ne?', c: 'Telefonla CRM rolünde ofisten ararsınız. Saha pazarlama rolünde toptancıları yerinde ziyaret edersiniz.' },
    { s: 'iStoc ile İSTOÇ aynı şey mi?', c: 'Hayır. İSTOÇ bir ticaret merkezidir. iStoc ayrı bir hizmettir. Ofisimiz İSTOÇ’tadır.' },
    { s: 'CV’mi nasıl gönderirim?', c: 'Formu doldurup WhatsApp’tan gönderin. CV’nizi WhatsApp’tan isteriz.' },
  ],
};

export const basvuruSonrasi = [
  { baslik: 'Formu doldurursunuz.', metin: '“WhatsApp ile gönderin” düğmesine dokunursunuz. WhatsApp açılır. Mesajı siz gönderirsiniz.' },
  { baslik: 'CV’nizi isteriz.', metin: 'Mesajınızı okuruz. CV’nizi WhatsApp’tan isteriz.' },
  { baslik: 'Uygun bulursak sizi ararız.', metin: 'Uygun bulursak sizi formda seçtiğiniz saat aralığında ararız. Sonra sizi görüşmeye çağırırız.' },
  { baslik: 'Çalışma modelini birlikte seçeriz.', metin: `İlk görüşme İSTOÇ’taki ofiste olur. ${modelCumlesi} ${sigortaCumlesi}` },
];
