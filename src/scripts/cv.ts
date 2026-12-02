// CV dosyasının denetimi ve CV kodu.
// CV kodu WhatsApp mesajıyla Drive'daki dosyayı eşleştirir.
export const CV_UZANTILARI = ['pdf', 'doc', 'docx', 'odt', 'rtf'] as const;
export const CV_EN_BUYUK = 5 * 1024 * 1024;
export const CV_ACCEPT = [
  ...CV_UZANTILARI.map((u) => `.${u}`),
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.oasis.opendocument.text',
  'application/rtf',
].join(',');

export type CvHatasi = 'bos' | 'tur' | 'boyut';

export function cvDenetle(dosya: { name: string; size: number } | null | undefined): CvHatasi | null {
  if (!dosya || dosya.size === 0) return 'bos';
  const parca = dosya.name.split('.');
  const uzanti = parca.length > 1 ? parca.at(-1)!.toLowerCase() : '';
  if (!(CV_UZANTILARI as readonly string[]).includes(uzanti)) return 'tur';
  if (dosya.size > CV_EN_BUYUK) return 'boyut';
  return null;
}

// 0, 1, O, I ve L harfleri birbirine karışır. Bu yüzden kullanılmaz.
const HARFLER = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

export function cvKoduUret(rastgele: () => number = Math.random): string {
  return Array.from({ length: 6 }, () => HARFLER[Math.floor(rastgele() * HARFLER.length) % HARFLER.length]).join('');
}
