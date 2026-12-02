import { test, expect, type Page } from '@playwright/test';

const sayfalar = ['', 'segika/', 'istoc/?rol=crm', 'istoc/?rol=saha', 'istoc/'];
const programlar = ['segika/', 'istoc/?rol=crm', 'istoc/?rol=saha'];

// WhatsApp adresine gidişi yakalar. Gerçek WhatsApp açılmaz.
const waYakala = async (page: Page) => {
  await page.route('https://wa.me/**', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<p>wa</p>' }));
};

// CV yükleme ucunu taklit eder. Gerçek Drive'a dosya gitmez.
const CV_UCU = 'https://script.google.com/macros/s/**';
const cvUcu = async (page: Page, yanit: object = { ok: true }) => {
  const govdeler: string[] = [];
  await page.route(CV_UCU, async (r) => { govdeler.push(r.request().postData() ?? ''); await r.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(yanit) }); });
  return govdeler;
};
const pdf = { name: 'ozgecmis.pdf', mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4\n%%EOF\n') };

for (const genislik of [320, 360, 375, 390, 640]) {
  test.describe(`${genislik} px`, () => {
    test.use({ viewport: { width: genislik, height: 760 } });
    for (const s of sayfalar) {
      test(`/${s} yatay taşmaz ve 16 px altı yazı yok`, async ({ page }, info) => {
        test.skip(!info.project.name.includes('masaustu') && genislik !== 320, 'Telefon projesi yalnız 320 px ile çalışır.');
        await page.goto(s);
        const sonuc = await page.evaluate(() => {
          const kucuk: string[] = [];
          for (const e of document.querySelectorAll<HTMLElement>('body *')) {
            if (e.closest('.gizli,[aria-hidden="true"]')) continue;
            const metinli = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim());
            if (!metinli || !e.getClientRects().length) continue;
            const boy = parseFloat(getComputedStyle(e).fontSize);
            if (boy < 16) kucuk.push(`${e.tagName}.${e.className}:${boy}`);
          }
          return { tasma: document.documentElement.scrollWidth - window.innerWidth, kucuk };
        });
        expect(sonuc.tasma).toBeLessThanOrEqual(0);
        expect(sonuc.kucuk).toEqual([]);
      });
    }
  });
}

test('içerik genişliği 640 px’i geçmez', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.goto('segika/');
  const genislik = await page.locator('main .kap').first().evaluate((e) => e.getBoundingClientRect().width - parseFloat(getComputedStyle(e).paddingLeft) - parseFloat(getComputedStyle(e).paddingRight));
  expect(genislik).toBeLessThanOrEqual(640);
});

test('her sayfa bağımsızdır: öbür sayfalara bağlantı ya da bilgi yoktur', async ({ page }) => {
  // Bu test iki rolü sırayla açar. Rol kilidi her açılışta sıfırlanır.
  await page.addInitScript(() => { try { localStorage.clear(); } catch {} });
  const yasak: Record<string, RegExp> = {
    'segika/': /iStoc|thoptan|istoc\.com|toptancı|saha pazarlama/i,
    'istoc/?rol=crm': /segika|teşvik|bordro|saha satışı|ziyaret edersiniz/i,
    'istoc/?rol=saha': /segika|teşvik|bordro|pazarlama destek|telefonla ararsınız/i,
  };
  for (const s of programlar) {
    await page.goto(s);
    if (s === 'segika/') expect(await page.locator('a[href*="istoc"]').count()).toBe(0);
    else expect(await page.locator('a[href*="segika"]').count()).toBe(0);
    expect(await page.locator('body').innerText()).not.toMatch(yasak[s]);
  }
  await page.goto('');
  expect(await page.locator('body').innerText()).not.toMatch(/segika|istoc/i);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await page.goto('istoc/');
  expect(await page.locator('body').innerText()).not.toMatch(/segika|teşvik|bordro/i);
});

test('sayfalar iş başvurusu çerçevesini ve reklam cümlelerini taşır, yaş ve cinsiyet geçmez', async ({ page }) => {
  // Bu test iki rolü sırayla açar. Rol kilidi her açılışta sıfırlanır.
  await page.addInitScript(() => { try { localStorage.clear(); } catch {} });
  for (const s of programlar) {
    await page.goto(s);
    await expect(page).toHaveTitle(/iş başvurusu/);
    expect(await page.title()).not.toMatch(/ortaklığı/);
    expect(await page.locator('body').innerText()).not.toMatch(/ortaklığı/i);
    // Maaşlı iş "seçenek" diye anlatılmaz. Kullanıcı kararı, 2 Aralık 2026.
    await expect(page.locator('body')).not.toContainText('Çalışma modeli');
    await expect(page.locator('body')).not.toContainText('Sigortalı çalışma seçeneği');
    await expect(page.locator('body')).not.toContainText('iStoc ile İSTOÇ aynı şey mi?');
    if (s !== 'istoc/?rol=saha') await expect(page.locator('body')).toContainText('Bu iş yalnız veri girişi değildir.');
    await expect(page.locator('body')).toContainText('Ofis Öksüzoğulları Plaza’da, İSTOÇ’un yanında.');
    const metin = (await page.locator('body').innerText()).toLocaleLowerCase('tr-TR');
    expect(metin).not.toMatch(/\byaş\b|cinsiyet|kadın aday|erkek aday|iş ilanı/);
  }
});

test('yol tarifi düğmesi verilen konumu açar', async ({ page }) => {
  await page.goto('segika/');
  await expect(page.getByRole('link', { name: /Yol tarifini açın/ })).toHaveAttribute('href', 'https://maps.google.com/?daddr=41.0655925,28.8315389');
});

test('uygunluk testi düğmesiz çalışır: sonuç ve eksik sorular hemen görünür', async ({ page }) => {
  await page.goto('segika/');
  const form = page.locator('[data-kendini-deneyin]');
  await expect(form.getByRole('button', { name: 'Sonucu görün' })).toHaveCount(0);
  const sonuc = form.locator('[data-kd-sonuc]');
  const sorular = form.locator('.kd__soru');
  const n = await sorular.count();
  const sec = async (i: number, deger: string) => sorular.nth(i).locator(`label:has(input[value="${deger}"])`).click();

  await sec(0, 'evet');
  await expect(sonuc).toHaveAttribute('data-durum', 'eksik');
  await expect(sonuc).toContainText('Şu soruları cevaplamadınız:');
  await expect(sonuc).toContainText('2. soru');
  await expect(sonuc).not.toContainText('1. soru');

  for (let i = 1; i < n; i++) await sec(i, (await sorular.nth(i).getAttribute('data-beklenen'))!);
  await expect(sonuc).toHaveAttribute('data-durum', 'uygun');

  await sec(0, 'hayir');
  await expect(sonuc).toHaveAttribute('data-durum', 'uymuyor');
  await expect(sorular.nth(0).locator('[data-kd-geri]')).toBeVisible();
  await expect(sorular.nth(0).locator('[data-kd-geri]')).toContainText('telefonla tanımadığınız');
  await sec(0, 'evet');
  await expect(sorular.nth(0).locator('[data-kd-geri]')).toBeHidden();
  await expect(sonuc).toHaveAttribute('data-durum', 'uygun');
});

test('başvuru formu seçilmeyen alanları canlı listeler', async ({ page }) => {
  await page.goto('istoc/?rol=saha');
  const eksik = page.locator('[data-bf-eksik]');
  await expect(eksik).toContainText('Şunları henüz seçmediniz:');
  await expect(eksik).toContainText('Puan');
  await page.locator('label:has(input[name="puan"][value="3"])').click();
  await expect(eksik).not.toContainText('Puan');
  await page.locator('#bf-ad').fill('Ayşe Yılmaz');
  await expect(eksik).toContainText('CV');
  await page.locator('#bf-cv').setInputFiles(pdf);
  await expect(eksik).toContainText('Hepsi tamam.');
});

test('başvuru formu boşsa hata gösterir, ilk alana odaklanır ve WhatsApp açılmaz', async ({ page }) => {
  await waYakala(page);
  await page.goto('istoc/?rol=saha');
  await page.getByRole('link', { name: 'WhatsApp ile gönderin' }).click();
  for (const a of ['ad', 'puan', 'cv']) await expect(page.locator(`#bf-${a}-hata`)).toBeVisible();
  await expect(page.locator('#bf-ad')).toBeFocused();
  expect(page.url()).toContain('/istoc/?rol=saha');
});

test('hata metni yalnız görünürken alana bağlanır', async ({ page }) => {
  await page.goto('istoc/?rol=saha');
  await expect(page.locator('#bf-ad')).toHaveAccessibleDescription('');
  await page.getByRole('link', { name: 'WhatsApp ile gönderin' }).click();
  await expect(page.locator('#bf-ad')).toHaveAccessibleDescription('Adınızı ve soyadınızı yazın.');
  await page.locator('#bf-ad').fill('Ali Veli');
  await expect(page.locator('#bf-ad')).toHaveAccessibleDescription('');
});

test('hiçbir formda rol sorusu yoktur', async ({ page }) => {
  // Bu test iki rolü sırayla açar. Rol kilidi her açılışta sıfırlanır.
  await page.addInitScript(() => { try { localStorage.clear(); } catch {} });
  for (const s of programlar) {
    await page.goto(s);
    await expect(page.locator('input[name="rol"]')).toHaveCount(0);
  }
});

// Kişi gibi seçeneğin görünen etiketine tıklar. Gizli düğmeye zorla tıklamak bazen yandaki yıldıza düşer.
const sec = async (page: Page, ad: string, deger: string) => {
  const girdi = page.locator(`input[name="${ad}"][value="${deger}"]`);
  await page.locator('label', { has: girdi }).click();
  await expect(girdi).toBeChecked();
};

test('iStoc saha formu mesajı gösterir ve WhatsApp’ı her alan ayrı satırda açar', async ({ page }) => {
  await waYakala(page);
  const govdeler = await cvUcu(page);
  await page.goto('istoc/?rol=saha');
  await page.locator('#bf-ad').fill('Ayşe Yılmaz');
  await sec(page, 'puan', '3');
  await page.locator('#bf-cv').setInputFiles(pdf);
  const onizleme = page.locator('[data-bf-onizleme] li');
  await expect(onizleme).toHaveText([
    '- Ad soyad: Ayşe Yılmaz',
    '- Satış için pazarlama ve ikna gücü (1-5): 3',
  ]);
  await page.getByRole('link', { name: 'WhatsApp ile gönderin' }).click();
  await expect(page).toHaveURL(/^https:\/\/wa\.me\/905322951080\?text=/);
  const satirlar = decodeURIComponent(page.url().split('text=')[1]).split('\n');
  expect(satirlar[0]).toBe('Merhaba. iStoc saha satış iş başvurusu yapıyorum.');
  expect(satirlar.some((x) => x.includes('ortaklığı'))).toBe(false);
  expect(satirlar.some((x) => x.includes('Arama saati'))).toBe(false);
  expect(satirlar.at(-1)).toMatch(/^CV’mi yükledim\. CV kodu: [A-Z0-9]{6}$/);
  // Yüklenen CV ile WhatsApp mesajı aynı kodu taşır.
  const govde = JSON.parse(govdeler[0]);
  expect(satirlar.at(-1)).toContain(govde.kod);
  expect(govde).toMatchObject({ ad: 'Ayşe Yılmaz', dosyaAdi: 'ozgecmis.pdf', program: 'iStoc iş ortaklığı programı, saha satışı' });
  expect(Buffer.from(govde.dosya, 'base64').toString()).toContain('%PDF-1.4');
});

test('CV zorunludur: dosya seçilmezse hata çıkar, yükleme ve WhatsApp olmaz', async ({ page }) => {
  await waYakala(page);
  const govdeler = await cvUcu(page);
  await page.goto('segika/');
  await page.locator('#bf-ad').fill('Ayşe Yılmaz');
  await sec(page, 'puan', '4');
  await page.getByRole('link', { name: 'WhatsApp ile gönderin' }).click();
  await expect(page.locator('#bf-cv-hata')).toHaveText('CV dosyanızı ekleyin.');
  await expect(page.locator('#bf-cv')).toBeFocused();
  expect(govdeler).toHaveLength(0);
  expect(page.url()).toContain('/segika/');
});

test('CV yalnız PDF, DOC, DOCX, ODT ve RTF olabilir, en çok 5 MB', async ({ page }) => {
  await page.goto('segika/');
  const girdi = page.locator('#bf-cv');
  await expect(girdi).toHaveAttribute('accept', /\.pdf/);
  for (const u of ['.doc', '.docx', '.odt', '.rtf']) await expect(girdi).toHaveAttribute('accept', new RegExp(`\\${u}(,|$)`));
  await girdi.setInputFiles({ name: 'cv.txt', mimeType: 'text/plain', buffer: Buffer.from('x') });
  await expect(page.locator('#bf-cv-hata')).toHaveText('Bu dosya türü olmaz. PDF, DOC, DOCX, ODT ya da RTF seçin.');
  await girdi.setInputFiles({ name: 'cv.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(5 * 1024 * 1024 + 1) });
  await expect(page.locator('#bf-cv-hata')).toHaveText('Dosya 5 MB’tan büyük. Daha küçük bir dosya seçin.');
  await girdi.setInputFiles({ name: 'eski-cv.doc', mimeType: 'application/msword', buffer: Buffer.from('doc') });
  await expect(page.locator('#bf-cv-hata')).toBeHidden();
  await expect(page.locator('[data-bf-cv-ad]')).toHaveText('eski-cv.doc');
});

test('CV yüklenemezse hata çıkar ve WhatsApp açılmaz', async ({ page }) => {
  await waYakala(page);
  await cvUcu(page, { ok: false, hata: 'yogun' });
  await page.goto('segika/');
  await page.locator('#bf-ad').fill('Ayşe Yılmaz');
  await sec(page, 'puan', '4');
  await page.locator('#bf-cv').setInputFiles(pdf);
  await page.getByRole('link', { name: 'WhatsApp ile gönderin' }).click();
  await expect(page.locator('[data-bf-durum]')).toContainText('Şu anda çok başvuru var.');
  expect(page.url()).toContain('/segika/');
});

test('bağlantı koparsa genel hata çıkar ve WhatsApp açılmaz', async ({ page }) => {
  await waYakala(page);
  await page.route(CV_UCU, (r) => r.abort('failed'));
  await page.goto('segika/');
  await page.locator('#bf-ad').fill('Ayşe Yılmaz');
  await sec(page, 'puan', '4');
  await page.locator('#bf-cv').setInputFiles(pdf);
  await page.getByRole('link', { name: 'WhatsApp ile gönderin' }).click();
  await expect(page.locator('[data-bf-durum]')).toContainText('CV yüklenemedi.');
  await expect(page.locator('[data-bf-ac]')).toBeHidden();
  expect(page.url()).toContain('/segika/');
});

test('gizlilik notu CV’nin Drive’a yüklendiğini söyler', async ({ page }) => {
  await page.goto('segika/');
  await expect(page.locator('.kvkk')).toContainText('Google Drive alanına yüklenir');
  await expect(page.locator('.kvkk')).not.toContainText('Formdaki bilgiler bu sitede saklanmaz');
});

test('telefon numarası WhatsApp’ı olmayan kişi için görünür', async ({ page }) => {
  await page.goto('segika/');
  await expect(page.locator('a[href="tel:+905322951080"]')).toHaveText('+90 532 295 10 80');
});

test('puan seçeneklerinde klavye odağı alt çizgiyle görünür, halka yoktur', async ({ page }, info) => {
  test.skip(!info.project.name.includes('masaustu'), 'Klavye gerekir.');
  await page.goto('segika/');
  await page.locator('.bf__yildiz input').first().check({ force: true });
  await page.keyboard.press('Tab');
  await page.locator('.bf__yildiz input').first().focus();
  const stil = await page.locator('.bf__yildiz span').first().evaluate((e) => ({ golge: getComputedStyle(e).boxShadow, cizgi: getComputedStyle(e).outlineStyle }));
  // Çizgi öğeden açık bir boşlukla ayrılır. Böylece dolu seçenekte de görünür.
  expect(stil.golge).toMatch(/rgb\(255, 255, 255\) 0px 2px 0px 0px/);
  expect(stil.golge).toContain('5px');
  expect(stil.cizgi).toBe('none');
});

test('kaldırılan bölümler sayfada yoktur', async ({ page }) => {
  // Bu test iki rolü sırayla açar. Rol kilidi her açılışta sıfırlanır.
  await page.addInitScript(() => { try { localStorage.clear(); } catch {} });
  for (const s of programlar) {
    await page.goto(s);
    await expect(page.locator('.kh__kart dt', { hasText: 'Çalışma modeli' })).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Müşteriye bu sözleri vermeyiz.' })).toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Bu iş size uyar mı?' })).toHaveCount(0);
    await expect(page.getByText('Bu iş size uymaz, eğer:')).toHaveCount(0);
  }
});

test('ikna gücü 5 yıldızla seçilir, seçilen ve öncekiler dolar', async ({ page }) => {
  await page.goto('segika/');
  const yildizlar = page.locator('.bf__yildiz');
  await expect(yildizlar).toHaveCount(5);
  await expect(page.locator('input[name="puan"]')).toHaveCount(5);
  await expect(page.getByRole('radio', { name: '3 yıldız' })).toHaveCount(1);
  await yildizlar.nth(2).click();
  const dolu = await yildizlar.evaluateAll((es) => es.map((e) => e.hasAttribute('data-dolu') || getComputedStyle(e.querySelector('svg')!).fill !== 'none'));
  expect(dolu).toEqual([true, true, true, false, false]);
  await expect(page.locator('[data-bf-yildiz-yazi]')).toHaveText('5 yıldızdan 3 yıldız');
});

// Meta formunun sorduğu bilgi sitede yeniden sorulmaz. Kullanıcı kararı, 2 Aralık 2026.
test('deneyim ve ulaşım soruları sitede yoktur, Meta formunda sorulur', async ({ page }) => {
  await page.addInitScript(() => { try { localStorage.clear(); } catch {} });
  for (const s of programlar) {
    await page.goto(s);
    await expect(page.locator('input[name="deneyim"]')).toHaveCount(0);
    await expect(page.locator('input[name="ulasim"]')).toHaveCount(0);
    await expect(page.locator('[data-basvuru]')).not.toContainText('ulaşım');
  }
});

test('SSS ve başvuru adımları CV’nin formdan yüklendiğini söyler', async ({ page }) => {
  await page.addInitScript(() => { try { localStorage.clear(); } catch {} });
  for (const s of programlar) {
    await page.goto(s);
    const soru = page.locator('details', { hasText: 'CV’mi nasıl gönderirim?' });
    await soru.locator('summary').click();
    await expect(soru).toContainText('CV dosyanızı bu sayfadaki formdan yükleyin.');
    await expect(page.locator('body')).not.toContainText('CV’nizi WhatsApp’tan isteriz.');
  }
});

test('saha sayfası deneyimsiz başvuruyu kabul etmez', async ({ page }) => {
  await page.goto('istoc/?rol=saha');
  const soru = page.locator('details', { hasText: 'Saha satışı deneyimim yok. Başvurabilir miyim?' });
  await soru.locator('summary').click();
  await expect(soru).toContainText('Hayır. Bu iş için saha satışı ya da benzer bir deneyim gerekir.');
});

test('arama saati sorusu formda yoktur', async ({ page }) => {
  // Bu test iki rolü sırayla açar. Rol kilidi her açılışta sıfırlanır.
  await page.addInitScript(() => { try { localStorage.clear(); } catch {} });
  for (const s of programlar) {
    await page.goto(s);
    await expect(page.locator('input[name="saat"]')).toHaveCount(0);
    await expect(page.getByText('Sizi hangi saatte arayalım?')).toHaveCount(0);
  }
});

test('ilerleme çubukları üstte birikerek yapışık kalır', async ({ page }) => {
  await page.goto('istoc/?rol=saha');
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  const yigin = page.locator('[data-yigin]');
  const test_ = yigin.locator('[data-yigin-oge="test"]');
  const form = yigin.locator('[data-yigin-oge="form"]');
  await expect(test_).toBeHidden();
  await expect(form).toBeHidden();

  await page.evaluate(() => document.querySelector('#deneyin')!.scrollIntoView({ block: 'start' }));
  await page.evaluate(() => window.scrollBy(0, 300));
  await expect(test_).toBeVisible();
  await expect(form).toBeHidden();
  await page.locator('.kd__soru').first().locator('label:has(input[value="evet"])').click();
  await expect(test_).toContainText('1 / 7');

  await page.evaluate(() => document.querySelector('#basvuru')!.scrollIntoView({ block: 'start' }));
  await page.evaluate(() => window.scrollBy(0, 300));
  await expect(test_).toBeVisible();
  await expect(form).toBeVisible();
  await expect(form).toContainText('0 / 3'); // Ad, puan ve CV.
  await page.waitForTimeout(600); // Kayma hareketi biter.
  const t = await test_.boundingBox();
  const f = await form.boundingBox();
  expect(t!.y).toBeLessThan(5);
  expect(f!.y).toBeGreaterThanOrEqual(t!.y + t!.height - 1);

  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(test_).toBeHidden();
  await expect(form).toBeHidden();
});

test('test bölümünde ayrı ilerleme çubuğu yoktur', async ({ page }) => {
  await page.goto('segika/');
  await expect(page.locator('#deneyin .kd__ilerleme')).toHaveCount(0);
  await expect(page.locator('#deneyin').getByText('soru cevaplandı')).toHaveCount(0);
});

test('sayfalarda dert, dinleme ve sözleşme adımları yoktur', async ({ page }) => {
  // Bu test iki rolü sırayla açar. Rol kilidi her açılışta sıfırlanır.
  await page.addInitScript(() => { try { localStorage.clear(); } catch {} });
  for (const s of programlar) {
    await page.goto(s);
    const metin = (await page.locator('body').innerText()).toLocaleLowerCase('tr-TR');
    expect(metin).not.toMatch(/dert|derd/);
    expect(metin).not.toContain('dinlersiniz');
    expect(metin).not.toContain('sözleşmeyi imzalatırsınız');
  }
});

test('üst kartta Roller satırı yoktur', async ({ page }) => {
  // Bu test iki rolü sırayla açar. Rol kilidi her açılışta sıfırlanır.
  await page.addInitScript(() => { try { localStorage.clear(); } catch {} });
  for (const s of programlar) {
    await page.goto(s);
    await expect(page.locator('.kh__kart dt', { hasText: 'Roller' })).toHaveCount(0);
  }
});

test('iStoc CRM ve saha sayfaları kendi rolünü anlatır', async ({ page }) => {
  // Bu test iki rolü sırayla açar. Rol kilidi her açılışta sıfırlanır.
  await page.addInitScript(() => { try { localStorage.clear(); } catch {} });
  await page.goto('istoc/?rol=crm');
  await expect(page).toHaveTitle('iStoc CRM iş başvurusu: pazarlama destek masası');
  await expect(page.locator('#gun')).toContainText('telefonla ararsınız');
  await page.goto('istoc/?rol=saha');
  await expect(page).toHaveTitle('iStoc saha satış iş başvurusu');
  await expect(page.locator('#gun')).toContainText('ziyaret edersiniz');
});

test('iStoc sayfası rol seçmeden ilerlemez, seçince adres değişir ve seçim kaybolur', async ({ page }) => {
  await page.goto('istoc/');
  const kapi = page.locator('[data-rol-kapi]');
  await expect(kapi).toBeVisible();
  await expect(page.locator('[data-basvuru]')).toHaveCount(0);
  await expect(page.locator('[data-kendini-deneyin]')).toHaveCount(0);
  await kapi.getByRole('link', { name: /Saha satışı/ }).click();
  await page.getByRole('dialog').getByRole('button', { name: /Saha satışını seçiyorum/ }).click();
  await expect(page).toHaveURL(/\/istoc\/\?rol=saha$/);
  await expect(page.locator('[data-rol-kapi]')).toHaveCount(0);
  await expect(page.locator('[data-basvuru]')).toHaveCount(1);
  await expect(page).toHaveTitle('iStoc saha satış iş başvurusu');
});

test('geçersiz rol parametresi seçim ekranını gösterir', async ({ page }) => {
  await page.goto('istoc/?rol=yok');
  await expect(page.locator('[data-rol-kapi]')).toBeVisible();
  await expect(page.locator('[data-basvuru]')).toHaveCount(0);
});

test('eski ayrı rol adresleri kaldırıldı', async ({ request }) => {
  for (const s of ['istoc-crm/', 'istoc-saha/']) expect((await request.get(s)).status()).toBe(404);
});

test('rol seçim ekranında üstteki Başvurun düğmesi görünmez', async ({ page }) => {
  await page.goto('istoc/');
  await expect(page.locator('.ust__basvur')).toBeHidden();
  await page.goto('istoc/?rol=crm');
  await expect(page.locator('.ust__basvur')).toBeVisible();
});

test('rol seçilince kilitlenir: adres, geri tuşu ve parametresiz adres seçimi değiştirmez', async ({ page }) => {
  await page.goto('istoc/');
  await page.locator('[data-rol-kapi]').getByRole('link', { name: /Saha satışı/ }).click();
  await page.getByRole('dialog').getByRole('button', { name: /Saha satışını seçiyorum/ }).click();
  await expect(page).toHaveURL(/\?rol=saha$/);
  await page.goto('istoc/?rol=crm');
  await expect(page).toHaveURL(/\?rol=saha$/);
  await expect(page).toHaveTitle('iStoc saha satış iş başvurusu');
  await page.goto('istoc/');
  await expect(page).toHaveURL(/\?rol=saha$/);
  await expect(page.locator('[data-rol-kapi]')).toHaveCount(0);
});

test('reklamdan gelen rol de kilitlenir', async ({ page }) => {
  await page.goto('istoc/?rol=crm');
  await page.goto('istoc/?rol=saha');
  await expect(page).toHaveURL(/\?rol=crm$/);
});

test('rol seçilmeden alt bilgi ve başka bilgi görünmez', async ({ page }) => {
  await page.goto('istoc/');
  await expect(page.locator('footer')).toBeHidden();
  const metin = await page.locator('body').innerText();
  expect(metin).not.toMatch(/Öksüzoğulları|08:30|komisyon|Başvurun\b/);
});

test('rol seçim ekranı 320 px telefonda kaydırmadan tek ekrana sığar', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('istoc/');
  const kartlar = page.locator('[data-rol-sec]');
  await expect(kartlar).toHaveCount(2);
  for (const k of await kartlar.all()) {
    const b = (await k.boundingBox())!;
    expect(b.y + b.height).toBeLessThanOrEqual(568);
    expect(b.height).toBeGreaterThanOrEqual(48);
  }
  expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBeLessThanOrEqual(568);
  await expect(page.getByText('Bu rolü seçin')).toHaveCount(0);
});

test('rol penceresi iki rolün farkını anlatır, kişi pencerede seçer, vazgeçince seçim yapılmaz', async ({ page }) => {
  await page.goto('istoc/');
  await page.locator('[data-rol-sec="crm"]').click();
  const pencere = page.getByRole('dialog');
  await expect(pencere).toBeVisible();
  await expect(pencere.getByRole('heading')).toHaveText('Hangisi?');
  for (const metin of ['Ofiste', 'Dışarıda', 'Telefonla', 'Yüz yüze', 'sonra değiştiremezsiniz']) await expect(pencere).toContainText(metin);
  await expect(pencere.getByRole('button', { name: /Pazarlama destek masasını seçiyorum/ })).toBeVisible();
  await expect(pencere.getByRole('button', { name: /Saha satışını seçiyorum/ })).toBeVisible();

  await pencere.getByRole('button', { name: 'Vazgeç' }).click();
  await expect(pencere).toBeHidden();
  await expect(page).not.toHaveURL(/rol=/);
  expect(await page.evaluate(() => localStorage.getItem('ik-istoc-rol'))).toBeNull();
  await expect(page.locator('[data-rol-sec="crm"]')).toBeFocused();

  await page.locator('[data-rol-sec="saha"]').click();
  await page.keyboard.press('Escape');
  await expect(pencere).toBeHidden();
  await expect(page).not.toHaveURL(/rol=/);

  await page.locator('[data-rol-sec="saha"]').click();
  await pencere.getByRole('button', { name: /Pazarlama destek masasını seçiyorum/ }).click();
  await expect(page).toHaveURL(/\?rol=crm$/);
  await expect(page.locator('[data-basvuru]')).toHaveCount(1);
  await expect(page).toHaveTitle('iStoc CRM iş başvurusu: pazarlama destek masası');
});

test('rol penceresi başlığıyla birlikte en üstten açılır', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('istoc/');
  await page.locator('[data-rol-sec="saha"]').click();
  await expect(page.getByRole('heading', { name: 'Hangisi?', exact: true })).toBeInViewport();
});


test('rol penceresi kısa: piktogramlı iki kart 320x568 ekrana kaydırmadan sığar', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('istoc/');
  await page.locator('[data-rol-sec="crm"]').click();
  const pencere = page.getByRole('dialog');
  await expect(pencere).toBeVisible();
  await expect(pencere.locator('[data-piktogram="kulaklik"]')).toHaveCount(1);
  await expect(pencere.locator('[data-piktogram="yuruyen"]')).toHaveCount(1);
  expect(await pencere.evaluate((d) => d.scrollHeight <= d.clientHeight + 1)).toBe(true);
  const kutu = (await pencere.boundingBox())!;
  expect(kutu.y).toBeGreaterThanOrEqual(0);
  expect(kutu.y + kutu.height).toBeLessThanOrEqual(568);
});

test('iStoc rol adları pazarlama destek masası ve saha satışıdır', async ({ page }) => {
  await page.goto('istoc/');
  await expect(page.locator('[data-rol-sec="crm"]')).toContainText('Pazarlama destek masası');
  await expect(page.locator('[data-rol-sec="saha"]')).toContainText('Saha satışı');
  await page.locator('[data-rol-sec="crm"]').click();
  const pencere = page.getByRole('dialog');
  await expect(pencere).toContainText('Pazarlama destek masası');
  await expect(pencere).toContainText('Saha satışı');
  await expect(pencere).not.toContainText(/Telefon işi|Saha işi|Telefonla CRM|Saha pazarlama/);
});

test('Vazgeç düğmesi beyaz zeminli, kırmızı yazılı, çerçeveli ve kabarıktır', async ({ page }) => {
  await page.goto('istoc/');
  await page.locator('[data-rol-sec="crm"]').click();
  const dugme = page.getByRole('dialog').getByRole('button', { name: 'Vazgeç' });
  const stil = await dugme.evaluate((e) => {
    const s = getComputedStyle(e);
    return { zemin: s.backgroundColor, yazi: s.color, cerceve: parseFloat(s.borderTopWidth), cerceveRenk: s.borderTopColor, golge: s.boxShadow, altCizgi: s.textDecorationLine };
  });
  expect(stil.zemin).toBe('rgb(255, 255, 255)');
  expect(stil.yazi).toBe('rgb(166, 27, 15)');
  expect(stil.cerceve).toBeGreaterThanOrEqual(2);
  expect(stil.cerceveRenk).toBe('rgb(166, 27, 15)');
  expect(stil.golge).not.toBe('none');
  expect(stil.altCizgi).toBe('none');
  const kutu = (await dugme.boundingBox())!;
  expect(kutu.height).toBeGreaterThanOrEqual(44);
});


// Reklamdaki maaş sayfada da yazar. Kaynak: bolunmus kampanyası, 2 Aralık 2026 kararı.
const maaslar: Record<string, string> = {
  'segika/': 'Maaşınız asgari ücrettir. Yol ücreti ve harçlık da ödenir.',
  'istoc/?rol=crm': 'Maaşınız asgari ücrettir. Yol ücreti ve harçlık da ödenir.',
  'istoc/?rol=saha': 'Maaşınız 50.000 TL’dir. Yol ücreti ve harçlık da ödenir.',
};

test('Ne kadar kazanırım sorusu reklamdaki maaşı yazar', async ({ page }) => {
  await page.addInitScript(() => { try { localStorage.clear(); } catch {} });
  for (const s of programlar) {
    await page.goto(s);
    const soru = page.locator('details', { hasText: 'Ne kadar kazanırım?' });
    await soru.locator('summary').click();
    await expect(soru).toContainText(maaslar[s]);
    await expect(soru).toContainText('Performansınıza göre prim de alırsınız.');
    await expect(soru).not.toContainText('ilk görüşmede konuşulur. Kazanç garantisi');
  }
});

test('WhatsApp düğmesi gerçek WhatsApp yeşilidir ve 64 px yüksekliktedir', async ({ page }) => {
  for (const s of programlar) {
    await page.goto(s);
    const d = page.getByRole('link', { name: 'WhatsApp ile gönderin' });
    await expect(d).toHaveCSS('background-color', 'rgb(37, 211, 102)');
    expect((await d.boundingBox())!.height).toBe(64);
  }
});

test('WhatsApp dışında yeşil renk yoktur, vurgu mavidir', async ({ page }) => {
  for (const s of sayfalar) {
    await page.goto(s);
    const yesiller = await page.evaluate(() => {
      const yesil = (c: string) => { const m = c.match(/\d+(\.\d+)?/g); if (!m) return false; const [r, g, b, a = '1'] = m.map(Number) as unknown as string[]; return Number(a) > 0 && Number(g) > Number(r) + 30 && Number(g) > Number(b) + 30; };
      const bulunan: string[] = [];
      for (const e of document.querySelectorAll<HTMLElement>('body, body *')) {
        if (e.closest('.dugme--wa, svg, [aria-hidden="true"]')) continue;
        const st = getComputedStyle(e);
        for (const [ad, c] of [['arka', st.backgroundColor], ['yazi', st.color]]) if (yesil(c)) bulunan.push(`${e.tagName}.${e.className} ${ad} ${c}`);
      }
      return bulunan;
    });
    expect(yesiller, s).toEqual([]);
  }
});

test('konum haritası Google Haritalar görünümündedir: kırmızı iğne ve yol adları', async ({ page }) => {
  await page.goto('segika/');
  const harita = page.locator('.kn__harita');
  await expect(harita.locator('.kn__pin')).toHaveCount(1);
  expect(await harita.locator('.kn__pin-govde').evaluate((e) => getComputedStyle(e).fill)).toBe('rgb(234, 67, 53)');
  const adlar = await harita.locator('text').allTextContents();
  expect(adlar).toEqual(expect.arrayContaining(['Öksüzoğulları Plaza', 'M3 İSTOÇ']));
});
