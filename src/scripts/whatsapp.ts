// Başvuru formunun WhatsApp mesajını kurar.
// Her alan ayrı satırda ve madde olarak yazılır. Örnek: "- Ad soyad: Ayşe Yılmaz".
export type Alan = { etiket: string; deger: string };

const temizle = (s: string) => s.replace(/\s+/g, ' ').trim();

export function mesajKur(ilan: string, alanlar: Alan[]): string {
  return [
    'Merhaba. İş ilanına başvuruyorum.',
    `İlan: ${ilan}`,
    '',
    ...alanlar.map((a) => `- ${temizle(a.etiket)}: ${temizle(a.deger)}`),
    '',
    'CV’mi bu yazışmadan gönderebilirim.',
  ].join('\n');
}

export function waAdresi(numara: string, metin: string): string {
  return `https://wa.me/${numara.replace(/\D/g, '')}?text=${encodeURIComponent(metin)}`;
}
