// İki iş ilanının içeriği.
// Kaynak: 19ekim-politikalar deposu (1 Aralık 2026 Salı günü okundu) ve segika.com.
// Ayrıntılı kaynak listesi docs/kaynaklar.md dosyasındadır.
// Ücret yazılmaz. Bu, kullanıcının 1 Aralık 2026 Salı günkü kararıdır.

export type Ilan = {
  kod: 'segika' | 'istoc';
  ilanAdi: string; // WhatsApp mesajında yazar
  sayfaBasligi: string;
  aciklama: string;
  etiket: string;
  baslik: string; // *yıldızlı* kısım vurgulanır
  giris: string;
  bilgiler: { ad: string; deger: string }[];
  urun: { baslik: string; giris: string; vitrin: { deger: string; metin: string }[] };
  degerler: { baslik: string; metin: string }[];
  gun: { baslik: string; metin: string }[];
  uygun: string[];
  degil: string[];
  kurallar: string[];
  test: { s: string; beklenen: 'evet' | 'hayir'; neden: string }[];
  sss: { s: string; c: string }[];
};

const saatler = 'Hafta içi 08:30 ile 18:30 arası. Cumartesi 08:30 ile 13:30 arası.';
const yer = 'İstoç, Mahmutbey, Bağcılar. M3 metrosunun İSTOÇ durağına yakın.';

export const segika: Ilan = {
  kod: 'segika',
  ilanAdi: 'Segika telefonla satış ve pazarlama uzmanı',
  sayfaBasligi: 'Segika satış ve pazarlama uzmanı ilanı',
  aciklama: 'Segika için telefonla satış ve pazarlama uzmanı arıyoruz. Başvurmadan önce işi bu sayfadan öğrenin.',
  etiket: 'İş ilanı: Segika',
  baslik: 'Telefonla *satış ve pazarlama* uzmanı arıyoruz.',
  giris: 'Segika bir SGK yazılımıdır. Siz işverenleri ve mali müşavirleri arayıp Segika’yı anlatırsınız. Başvurmadan önce bu sayfayı okuyun.',
  bilgiler: [
    { ad: 'İşin türü', deger: 'SGK’lı ve maaşlı iş. Ücret görüşmede konuşulur.' },
    { ad: 'Çalışma yeri', deger: yer },
    { ad: 'Çalışma saatleri', deger: saatler },
  ],
  urun: {
    baslik: 'Ne satıyoruz?',
    giris: 'Segika, işverenlerin SGK işlerini kendiliğinden yapan bir programdır. Siz bu programı anlatırsınız. Anlatmak için önce işverenin derdini anlamanız gerekir.',
    vitrin: [
      { deger: '20 bin+', metin: 'firma için her ay işlem. Bu sayı Segika’nın kendi beyanıdır.' },
      { deger: '1,7 milyon+', metin: 'çalışan için her ay işlem. Bu sayı da Segika’nın kendi beyanıdır.' },
    ],
  },
  degerler: [
    { baslik: 'Sağlık raporunu SMS kodu beklemeden onaylar.', metin: 'Elle onayda SMS kodu yöneticinin telefonuna gider. Çalışan bu kodu bekler. Segika raporu kendiliğinden onaylar.' },
    { baslik: 'İŞKUR çizelgesini tek tuşla gönderir.', metin: 'Çizelge tek tuşla hazırlanır ve gönderilir. İşveren İŞKUR sitesine girip şifre yazmaz.' },
    { baslik: 'Kimlik bildirimini her gece yapar.', metin: 'İşe giren ve çıkan çalışan Emniyete ya da Jandarmaya kendiliğinden bildirilir. Otel ve fabrikalarda bu iş çok zaman alır.' },
    { baslik: 'Teşviki dakikalar içinde hesaplar.', metin: 'Segika her çalışan için teşvik hesabını yapar. Kaçan teşvik, fazladan ödenen primdir.' },
    { baslik: 'İş kazasını kaçırmaz.', metin: 'Yeni iş kazası kaydı çıkınca yetkiliye e-posta gider. İş kazası SGK’ya en geç 3 iş günü içinde bildirilir.' },
  ],
  gun: [
    { baslik: 'Müşteri adayını bulursunuz.', metin: 'İşverenleri, mali müşavirleri ve İK yöneticilerini telefonla, WhatsApp’la ve e-postayla ararsınız.' },
    { baslik: 'Derdini dinlersiniz.', metin: 'Karşınızdaki kişiye sağlık raporu, teşvik ya da bildirim derdini sorarsınız. Sonra Segika’nın bu derde nasıl çözüm olduğunu anlatırsınız.' },
    { baslik: 'Görüşme ayarlarsınız.', metin: 'İlgilenen kişiye ekip arkadaşlarınızla tanıtım görüşmesi ayarlarsınız.' },
    { baslik: 'Her şeyi kayda yazarsınız.', metin: 'Her aramanın sonucunu her gün müşteri kayıt programına (CRM) yazarsınız.' },
  ],
  uygun: [
    'Telefonda yabancı biriyle rahat konuşursunuz.',
    'Günde onlarca arama yapmak sizi yormaz.',
    'Bilgisayarda kayıt tutabilirsiniz.',
    'SGK, bordro ve teşvik konularını öğrenmeye isteklisiniz.',
    'Telefonla satış ya da çağrı merkezi deneyiminiz varsa iyi olur. Yeni mezunsanız işe başlarken eğitim verilir.',
  ],
  degil: [
    'Yalnız veri girişi yapan bir iş arıyorsunuz.',
    '“Hayır” cevabı alınca uzun süre moraliniz bozulur.',
    'Evden ya da uzaktan çalışmak istiyorsunuz. Bu iş ofiste yapılır.',
    'Çalışma saatleri size uymuyor.',
    'Hızlı ve kolay para arıyorsunuz.',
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
    { s: 'Günde onlarca arama yapabilir misiniz?', beklenen: 'evet', neden: 'Bu işte her gün çok sayıda arama yapılır.' },
    { s: 'Bilgisayarda her aramayı kayda yazabilir misiniz?', beklenen: 'evet', neden: 'Her aramanın sonucu her gün kayıt programına yazılır.' },
    { s: '“Hayır” cevabı alınca moraliniz uzun süre bozulur mu?', beklenen: 'hayir', neden: 'Satışta çok sayıda “hayır” cevabı alınır. Bu işte hemen toparlanmak gerekir.' },
    { s: 'Hafta içi 08:30 ile 18:30 arası, cumartesi 08:30 ile 13:30 arası çalışabilir misiniz?', beklenen: 'evet', neden: 'Çalışma saatleri bunlardır.' },
    { s: 'Her gün İstoç’taki ofise gelebilir misiniz?', beklenen: 'evet', neden: 'Bu iş ofiste yapılır. Ofis İstoç’ta, Mahmutbey’dedir.' },
    { s: 'Müşteriye kesin teşvik tutarı söz vermemeyi kabul ediyor musunuz?', beklenen: 'evet', neden: 'Bu işte kesin teşvik tutarı söz vermek yasaktır.' },
  ],
  sss: [
    { s: 'Ücret ne kadar?', c: 'Ücret görüşmede konuşulur. Bu iş SGK’lı ve maaşlıdır.' },
    { s: 'SGK konusunu bilmiyorum. Başvurabilir miyim?', c: 'Evet. İşe başlarken eğitim verilir. Ama öğrenmeye istekli olmanız gerekir.' },
    { s: 'Bu bir iş ortaklığı mı?', c: 'Hayır. Bu ilan maaşlı ve SGK’lı bir iş içindir.' },
    { s: 'CV’mi nasıl gönderirim?', c: 'Formu doldurup WhatsApp’tan gönderin. CV’nizi WhatsApp’tan isteriz.' },
  ],
};

export const istoc: Ilan = {
  kod: 'istoc',
  ilanAdi: 'thoptan.com saha satış uzmanı (İstoç)',
  sayfaBasligi: 'thoptan.com saha satış uzmanı ilanı',
  aciklama: 'İstoç’taki mağazalara thoptan.com’u anlatacak saha satış uzmanı arıyoruz. Başvurmadan önce işi bu sayfadan öğrenin.',
  etiket: 'İş ilanı: thoptan.com',
  baslik: 'İstoç’ta *saha satış* uzmanı arıyoruz.',
  giris: 'thoptan.com toptancıların internet mağazasıdır. Siz İstoç’taki mağazaları gezip thoptan.com’u anlatırsınız. Başvurmadan önce bu sayfayı okuyun.',
  bilgiler: [
    { ad: 'İşin türü', deger: 'SGK’lı ve maaşlı iş. Ücret görüşmede konuşulur.' },
    { ad: 'Çalışma yeri', deger: `Sahada, İstoç’taki mağazalarda. Ofis: ${yer}` },
    { ad: 'Çalışma saatleri', deger: saatler },
  ],
  urun: {
    baslik: 'Ne satıyoruz?',
    giris: 'thoptan.com, toptancının ürünlerini internette satmasını sağlar. Mağaza aylık abonelik öder. Satıştan komisyon alınmaz. Siz bu hizmeti İstoç’taki mağaza sahiplerine anlatırsınız.',
    vitrin: [
      { deger: 'Komisyon yok', metin: 'Mağaza aylık abonelik öder. Satışından pay verilmez.' },
      { deger: '4 dil', metin: 'Katalog Arapça, Rusça, Fransızca ve İngilizce hazırlanır.' },
    ],
  },
  degerler: [
    { baslik: 'Satıştan komisyon alınmaz.', metin: 'Mağaza aylık abonelik öder. Kendi müşterisini de getirebilir. Müşterisi mağazada kalır.' },
    { baslik: 'WhatsApp siparişleri tek ekranda toplanır.', metin: 'Alıcı katalog bağlantısını açar. Siparişini kendisi yazar. Mağaza sahibi siparişleri tek ekranda görür.' },
    { baslik: 'Fiyatlar tek dokunuşla güncellenir.', metin: 'Bütün fiyatlar yüzdeyle bir kerede artırılır ya da azaltılır.' },
    { baslik: 'Teklif 2 dakikada hazırlanır.', metin: 'Mağaza alıcıya PDF teklifi 2 dakikada gönderir.' },
    { baslik: 'Stok telefonda görünür.', metin: 'Mağaza sahibi stoğunu telefonundan görür.' },
    { baslik: 'Cari hesap WhatsApp’tan gider.', metin: 'Hesap özeti ve ödeme hatırlatması alıcıya WhatsApp’tan gönderilir.' },
    { baslik: 'Mağaza bir günde açılır.', metin: 'Kurulum ekibi ürün fotoğraflarını mağazada çeker. Mağaza bir günde açılır.' },
  ],
  gun: [
    { baslik: 'Mağazaları gezersiniz.', metin: 'Size verilen listedeki ya da bloktaki mağazaları ziyaret edersiniz. Bazı ziyaretler randevuludur, bazıları randevusuzdur.' },
    { baslik: 'Mağaza sahibinin ürünüyle gösterirsiniz.', metin: 'thoptan.com’u mağazanın kendi ürünleriyle telefonda gösterirsiniz.' },
    { baslik: 'Satışı kapatırsınız.', metin: 'Onaylı teklif ve sözleşmeyle satışı kapatırsınız.' },
    { baslik: 'Kurulumu devredersiniz.', metin: 'Mağazanın katalog kurulumunu kurulum ekibine devredersiniz.' },
    { baslik: 'Her şeyi kayda yazarsınız.', metin: 'Her ziyaretin sonucunu her gün müşteri kayıt programına (CRM) yazarsınız.' },
  ],
  uygun: [
    'Esnafla yüz yüze rahat konuşursunuz.',
    'Gün boyu mağaza mağaza yürüyerek çalışabilirsiniz.',
    'Telefonda uygulama kullanıp müşteriye gösterebilirsiniz.',
    'Saha satış deneyiminiz var. İstoç ya da benzer bir çarşıyı tanıyorsanız daha iyi olur.',
    'Günlük rotaya ve kayıt tutmaya disiplinle uyarsınız.',
  ],
  degil: [
    'Masa başı bir iş arıyorsunuz.',
    '“Hayır” cevabı alınca uzun süre moraliniz bozulur.',
    'Telefonda uygulama kullanmakta zorlanıyorsunuz.',
    'Çalışma saatleri size uymuyor.',
    'Hızlı ve kolay para arıyorsunuz.',
  ],
  kurallar: [
    'Mağazaya alıcı, sipariş ya da satış garantisi verilmez.',
    'Fiyat listedeki fiyattır. Herkese aynıdır. İndirim ya da bedava ay sözü verilmez.',
    'İhracat hizmeti söz verilmez.',
    '“thoptan.com çarşının resmî sitesidir” denmez. Böyle bir bağ yoktur.',
  ],
  test: [
    { s: 'Tanımadığınız mağazaya girip sahibiyle konuşabilir misiniz?', beklenen: 'evet', neden: 'Bu işin çoğu tanımadığınız mağazalara girip konuşmaktır.' },
    { s: 'Gün boyu yürüyerek mağaza mağaza gezebilir misiniz?', beklenen: 'evet', neden: 'Bu iş sahada, yürüyerek yapılır.' },
    { s: 'Telefonda bir uygulamayı açıp müşteriye gösterebilir misiniz?', beklenen: 'evet', neden: 'thoptan.com müşteriye telefonda gösterilir.' },
    { s: '“Hayır” cevabı alınca moraliniz uzun süre bozulur mu?', beklenen: 'hayir', neden: 'Sahada çok sayıda “hayır” cevabı alınır. Bu işte hemen toparlanmak gerekir.' },
    { s: 'Hafta içi 08:30 ile 18:30 arası, cumartesi 08:30 ile 13:30 arası çalışabilir misiniz?', beklenen: 'evet', neden: 'Çalışma saatleri bunlardır.' },
    { s: 'Her gün İstoç’a gelebilir misiniz?', beklenen: 'evet', neden: 'Bu iş İstoç’ta yapılır. Ofis Mahmutbey’dedir.' },
    { s: 'Mağazaya satış garantisi vermemeyi kabul ediyor musunuz?', beklenen: 'evet', neden: 'Bu işte satış garantisi vermek yasaktır.' },
  ],
  sss: [
    { s: 'Ücret ne kadar?', c: 'Ücret görüşmede konuşulur. Bu iş SGK’lı ve maaşlıdır.' },
    { s: 'Bu bir iş ortaklığı mı?', c: 'Hayır. Bu ilan maaşlı ve SGK’lı bir iş içindir.' },
    { s: 'thoptan.com ile İstoç aynı şey mi?', c: 'Hayır. İstoç bir ticaret merkezidir. thoptan.com ayrı bir markadır. İş İstoç’taki mağazalarda yapılır.' },
    { s: 'CV’mi nasıl gönderirim?', c: 'Formu doldurup WhatsApp’tan gönderin. CV’nizi WhatsApp’tan isteriz.' },
  ],
};

export const basvuruSonrasi = [
  { baslik: 'Formu doldurursunuz.', metin: 'WhatsApp ile gönderin düğmesine dokunursunuz. WhatsApp açılır. Mesajı siz gönderirsiniz.' },
  { baslik: 'CV’nizi isteriz.', metin: 'Mesajınızı okuruz. CV’nizi WhatsApp’tan isteriz.' },
  { baslik: 'Uygun bulursak çağırırız.', metin: 'CV’niz bu işe uyarsa sizi görüşmeye çağırırız.' },
  { baslik: 'Görüşme ofiste olur.', metin: 'Görüşme İstoç’taki ofiste yapılır. Yol tarifi aşağıdadır.' },
];
