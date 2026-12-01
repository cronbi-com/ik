import { test, expect, type Page } from '@playwright/test';

const sayfalar = ['', 'segika/', 'istoc/'];

// window.open çağrısını yakalar. Gerçek WhatsApp açılmaz.
const acilanAdres = async (page: Page) => {
  await page.addInitScript(() => {
    (window as unknown as { acilan: string[] }).acilan = [];
    window.open = ((u: string) => { (window as unknown as { acilan: string[] }).acilan.push(u); return null; }) as typeof window.open;
  });
};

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

test('menü iki ilana bağlanır ve etkin ilanı işaretler', async ({ page }) => {
  await page.goto('istoc/');
  await expect(page.locator('nav[aria-label="İlanlar"] a')).toHaveCount(2);
  await expect(page.locator('nav[aria-label="İlanlar"] a[aria-current="page"]')).toHaveText('İstoç ilanı');
});

test('yol tarifi düğmesi verilen konumu açar', async ({ page }) => {
  await page.goto('segika/');
  await expect(page.getByRole('link', { name: /Yol tarifini açın/ })).toHaveAttribute('href', 'https://maps.google.com/?daddr=41.0655925,28.8315389');
});

test('uygunluk testi: eksik, uymayan ve uygun sonuçlar', async ({ page }) => {
  await page.goto('segika/');
  const form = page.locator('[data-kendini-deneyin]');
  const sonuc = form.locator('[data-kd-sonuc]');
  await form.getByRole('button', { name: 'Sonucu görün' }).click();
  await expect(sonuc).toHaveAttribute('data-durum', 'eksik');
  const sorular = form.locator('.kd__soru');
  const n = await sorular.count();
  for (let i = 0; i < n; i++) {
    const beklenen = await sorular.nth(i).getAttribute('data-beklenen');
    await sorular.nth(i).locator(`input[value="${beklenen}"]`).check({ force: true });
  }
  await form.getByRole('button', { name: 'Sonucu görün' }).click();
  await expect(sonuc).toHaveAttribute('data-durum', 'uygun');
  await sorular.nth(0).locator('input[value="hayir"]').check({ force: true });
  await form.getByRole('button', { name: 'Sonucu görün' }).click();
  await expect(sonuc).toHaveAttribute('data-durum', 'uymuyor');
  await expect(sonuc).toContainText('telefonla tanımadığınız');
});

test('başvuru formu boşsa hata gösterir ve ilk alana odaklanır', async ({ page }) => {
  await acilanAdres(page);
  await page.goto('istoc/');
  await page.getByRole('button', { name: 'WhatsApp ile gönderin' }).click();
  await expect(page.locator('#bf-ad-hata')).toBeVisible();
  await expect(page.locator('#bf-puan-hata')).toBeVisible();
  await expect(page.locator('#bf-okudum-hata')).toBeVisible();
  await expect(page.locator('#bf-ad')).toBeFocused();
  expect(await page.evaluate(() => (window as unknown as { acilan: string[] }).acilan.length)).toBe(0);
});

test('başvuru formu mesajı gösterir ve WhatsApp’ı her alan ayrı satırda açar', async ({ page }) => {
  await acilanAdres(page);
  await page.goto('segika/');
  await page.locator('#bf-ad').fill('Ayşe Yılmaz');
  await page.locator('.bf__puan input[value="7"]').check({ force: true });
  await page.locator('input[name="okudum"]').check();
  const onizleme = page.locator('[data-bf-onizleme] li');
  await expect(onizleme.nth(0)).toHaveText('- Ad soyad: Ayşe Yılmaz');
  await expect(onizleme.nth(1)).toHaveText('- Satış için pazarlama ve ikna gücü (1-10): 7');
  await page.getByRole('button', { name: 'WhatsApp ile gönderin' }).click();
  const adres = await page.evaluate(() => (window as unknown as { acilan: string[] }).acilan[0]);
  expect(adres.startsWith('https://wa.me/905322951080?text=')).toBe(true);
  const metin = decodeURIComponent(adres.split('text=')[1]);
  const satirlar = metin.split('\n');
  expect(satirlar).toContain('İlan: Segika telefonla satış ve pazarlama uzmanı');
  expect(satirlar).toContain('- Ad soyad: Ayşe Yılmaz');
  expect(satirlar).toContain('- Satış için pazarlama ve ikna gücü (1-10): 7');
  expect(satirlar).toContain('- Sayfayı okudum ve işi anladım: Evet');
  await expect(page.locator('[data-bf-yedek] a')).toHaveAttribute('href', adres);
});

test('puan seçeneklerinde klavye odağı alt çizgiyle görünür, halka yoktur', async ({ page }, info) => {
  test.skip(!info.project.name.includes('masaustu'), 'Klavye gerekir.');
  await page.goto('segika/');
  await page.keyboard.press('Tab');
  await page.locator('.bf__puan input').first().focus();
  const stil = await page.locator('.bf__puan span').first().evaluate((e) => ({ golge: getComputedStyle(e).boxShadow, cizgi: getComputedStyle(e).outlineStyle }));
  expect(stil.golge).toContain('3px');
  expect(stil.cizgi).toBe('none');
});
