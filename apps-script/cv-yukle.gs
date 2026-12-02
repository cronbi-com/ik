// CV yükleme ucu. Google Apps Script web uygulaması olarak yayınlanır.
// Sahibi turksab.yonetim hesabıdır. Uç "Beni" kimliğiyle çalışır ve herkese açıktır.
// İstek gövdesi JSON metnidir: { kod, program, rol, ad, dosyaAdi, tur, dosya (base64) }.
// Dosya Drive'daki "bolunmus CV" klasörüne kaydedilir.
// Her CV için "bolunmus - basvurular" tablosunun "CV" sayfasına bir satır eklenir.

const KLASOR_ADI = 'bolunmus CV';
const TABLO_ID = '1F5z-t4NraZuTBpqtB92EmFMqxg7mv0ddlzOFoeCwDcw';
const SAYFA_ADI = 'CV';
const EN_BUYUK = 5 * 1024 * 1024;
const DAKIKADA_EN_COK = 30;
const TURLER = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  odt: 'application/vnd.oasis.opendocument.text',
  rtf: 'application/rtf',
};

function doGet() {
  return yanit({ ok: true, durum: 'hazir' });
}

function doPost(e) {
  try {
    sinirla();
    const v = JSON.parse(e.postData.contents);
    const kod = temiz(v.kod, 12);
    const ad = temiz(v.ad, 80);
    if (!/^[A-Z0-9]{6,12}$/.test(kod)) throw new Error('kod');
    if (ad.length < 3) throw new Error('ad');
    const uzanti = String(v.dosyaAdi || '').split('.').pop().toLowerCase();
    if (!TURLER[uzanti]) throw new Error('tur');
    const bayt = Utilities.base64Decode(String(v.dosya || ''));
    if (!bayt.length || bayt.length > EN_BUYUK) throw new Error('boyut');

    const tarih = Utilities.formatDate(new Date(), 'Europe/Istanbul', 'yyyy-MM-dd HH.mm');
    const ad2 = [tarih, temiz(v.program, 60), temiz(v.rol, 40), ad, kod].filter(String).join(' - ');
    const dosya = klasor().createFile(Utilities.newBlob(bayt, TURLER[uzanti], `${ad2}.${uzanti}`));

    sayfa().appendRow([new Date(), kod, ad, temiz(v.program, 60), temiz(v.rol, 40), dosya.getUrl(), Math.round(bayt.length / 1024)]);
    return yanit({ ok: true, kod });
  } catch (hata) {
    return yanit({ ok: false, hata: String(hata && hata.message || hata) });
  }
}

// Kötüye kullanımı sınırlar: bütün istekler için dakikada en çok 30 yükleme.
function sinirla() {
  const onbellek = CacheService.getScriptCache();
  const anahtar = 'say-' + Math.floor(Date.now() / 60000);
  const kilit = LockService.getScriptLock();
  kilit.waitLock(5000);
  try {
    const n = Number(onbellek.get(anahtar) || 0) + 1;
    if (n > DAKIKADA_EN_COK) throw new Error('yogun');
    onbellek.put(anahtar, String(n), 120);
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
  return String(s || '').replace(/[\r\n\t]+/g, ' ').replace(/[\\/:*?"<>|]/g, '').trim().slice(0, n);
}

function yanit(nesne) {
  return ContentService.createTextOutput(JSON.stringify(nesne)).setMimeType(ContentService.MimeType.JSON);
}

// Kurulumda bir kez çalıştırılır. Drive ve Tablo izinlerini ister, klasörü ve sayfayı hazırlar.
function kur() {
  Logger.log(klasor().getUrl());
  Logger.log(sayfa().getName());
}
