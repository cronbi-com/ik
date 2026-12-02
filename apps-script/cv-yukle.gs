// CV yükleme ucu. Google Apps Script web uygulaması olarak yayınlanır.
// Sahibi turksab.yonetim hesabıdır. Uç "Beni" kimliğiyle çalışır ve herkese açıktır.
// İstek gövdesi JSON metnidir: { kod, program, ad, dosyaAdi, dosya (base64) }.
// Dosya Drive'daki "bolunmus CV" klasörüne kaydedilir.
// Her CV için "bolunmus - basvurular" tablosunun "CV" sayfasına bir satır eklenir.
// Kurulumda kur() bir kez çalıştırılır. Klasör ve sayfa o zaman açılır.

const KLASOR_ADI = 'bolunmus CV';
const TABLO_ID = '1F5z-t4NraZuTBpqtB92EmFMqxg7mv0ddlzOFoeCwDcw';
const SAYFA_ADI = 'CV';
const EN_BUYUK = 5 * 1024 * 1024;
const DAKIKADA_EN_COK = 20;
const GUNDE_EN_COK = 300;
const GUNDE_EN_COK_BAYT = 400 * 1024 * 1024;
const PROGRAMLAR = [
  'Segika iş ortaklığı programı',
  'iStoc iş ortaklığı programı, pazarlama destek masası',
  'iStoc iş ortaklığı programı, saha satışı',
];
const TURLER = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  odt: 'application/vnd.oasis.opendocument.text',
  rtf: 'application/rtf',
};
// Dosyanın ilk baytları türünü doğrular. Yalnız uzantıya güvenilmez.
const IMZALAR = {
  pdf: [[0x25, 0x50, 0x44, 0x46, 0x2d]],
  doc: [[0xd0, 0xcf, 0x11, 0xe0]],
  docx: [[0x50, 0x4b, 0x03, 0x04]],
  odt: [[0x50, 0x4b, 0x03, 0x04]],
  rtf: [[0x7b, 0x5c, 0x72, 0x74, 0x66]],
};
const BILINEN_HATALAR = ['kod', 'ad', 'program', 'tur', 'boyut', 'yogun', 'gunluk'];

function doGet() {
  return yanit({ ok: true, durum: 'hazir' });
}

function doPost(e) {
  try {
    const govde = (e && e.postData && e.postData.contents) || '';
    if (govde.length > Math.ceil(EN_BUYUK / 3) * 4 + 4096) throw new Error('boyut');
    const v = JSON.parse(govde);
    const kod = String(v.kod || '');
    const ad = temiz(v.ad, 80);
    const program = String(v.program || '');
    if (!/^[A-HJKMNP-Z2-9]{6}$/.test(kod)) throw new Error('kod');
    if (ad.length < 3) throw new Error('ad');
    if (PROGRAMLAR.indexOf(program) < 0) throw new Error('program');
    const uzanti = String(v.dosyaAdi || '').split('.').pop().toLowerCase();
    if (!Object.prototype.hasOwnProperty.call(TURLER, uzanti)) throw new Error('tur');
    const metin = String(v.dosya || '');
    if (!metin || metin.length > Math.ceil(EN_BUYUK / 3) * 4) throw new Error('boyut');
    const bayt = Utilities.base64Decode(metin);
    if (!bayt.length || bayt.length > EN_BUYUK) throw new Error('boyut');
    if (!imzaUyar(bayt, IMZALAR[uzanti])) throw new Error('tur');

    sinirla(bayt.length);

    const tarih = Utilities.formatDate(new Date(), 'Europe/Istanbul', 'yyyy-MM-dd HH.mm');
    const dosyaAdi = [tarih, program, ad, kod].join(' - ').replace(/[\\/:*?"<>|]/g, '');
    const dosya = klasor().createFile(Utilities.newBlob(bayt, TURLER[uzanti], `${dosyaAdi}.${uzanti}`));

    sayfa().appendRow([new Date(), kod, hucre(ad), hucre(program), '', dosya.getUrl(), Math.round(bayt.length / 1024)]);
    return yanit({ ok: true, kod });
  } catch (hata) {
    const mesaj = String((hata && hata.message) || hata);
    if (BILINEN_HATALAR.indexOf(mesaj) >= 0) return yanit({ ok: false, hata: mesaj });
    console.error(mesaj);
    return yanit({ ok: false, hata: 'sunucu' });
  }
}

function imzaUyar(bayt, imzalar) {
  return imzalar.some((imza) => imza.every((b, i) => (bayt[i] & 0xff) === b));
}

// Kötüye kullanımı sınırlar. Dakikada en çok 20 yükleme olur.
// Günde en çok 300 yükleme ve 400 MB olur. Sınır aşılınca kayıt düşülür.
function sinirla(boyut) {
  const kilit = LockService.getScriptLock();
  kilit.waitLock(5000);
  try {
    const onbellek = CacheService.getScriptCache();
    const dakika = 'say-' + Math.floor(Date.now() / 60000);
    const n = Number(onbellek.get(dakika) || 0) + 1;
    if (n > DAKIKADA_EN_COK) throw new Error('yogun');
    const ozellik = PropertiesService.getScriptProperties();
    const gun = Utilities.formatDate(new Date(), 'Europe/Istanbul', 'yyyy-MM-dd');
    const sayac = JSON.parse(ozellik.getProperty('GUN') || '{}');
    const bugun = sayac.gun === gun ? sayac : { gun, adet: 0, bayt: 0 };
    if (bugun.adet + 1 > GUNDE_EN_COK || bugun.bayt + boyut > GUNDE_EN_COK_BAYT) {
      console.warn('Günlük CV sınırı aşıldı: ' + JSON.stringify(bugun));
      throw new Error('gunluk');
    }
    onbellek.put(dakika, String(n), 120);
    ozellik.setProperty('GUN', JSON.stringify({ gun, adet: bugun.adet + 1, bayt: bugun.bayt + boyut }));
  } finally {
    kilit.releaseLock();
  }
}

function klasor() {
  const ozellik = PropertiesService.getScriptProperties();
  const id = ozellik.getProperty('KLASOR_ID');
  if (id) return DriveApp.getFolderById(id);
  const yeni = DriveApp.createFolder(KLASOR_ADI);
  ozellik.setProperty('KLASOR_ID', yeni.getId());
  return yeni;
}

function sayfa() {
  const tablo = SpreadsheetApp.openById(TABLO_ID);
  let s = tablo.getSheetByName(SAYFA_ADI);
  if (!s) {
    s = tablo.insertSheet(SAYFA_ADI);
    s.appendRow(['zaman', 'cv_kodu', 'ad_soyad', 'program', 'rol', 'cv_dosyasi', 'boyut_kb']);
  }
  return s;
}

function temiz(s, n) {
  return String(s || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, n);
}

// Tablo, = + - @ ile başlayan metni formül sayar. Başa tırnak konunca metin düz kalır.
function hucre(s) {
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function yanit(nesne) {
  return ContentService.createTextOutput(JSON.stringify(nesne)).setMimeType(ContentService.MimeType.JSON);
}

// Kurulumda bir kez çalıştırılır. Drive ve Tablo izinlerini ister, klasörü ve sayfayı hazırlar.
function kur() {
  Logger.log(klasor().getUrl());
  Logger.log(sayfa().getName());
}
