// Başvuru formunun WhatsApp mesajını kurar.
// Her alan ayrı satırda ve madde olarak yazılır. Örnek: "- Ad soyad: Ayşe Yılmaz".
export type Alan = { etiket: string; deger: string };

const temizle = (s: string) => s.replace(/\s+/g, ' ').trim();

export function mesajKur(program: string, alanlar: Alan[]): string {
  return [
    'Merhaba. İş ortaklığı programına başvuruyorum.',
    `Program: ${program}`,
    '',
    ...alanlar.map((a) => `- ${temizle(a.etiket)}: ${temizle(a.deger)}`),
    '',
    'CV’mi WhatsApp’tan gönderebilirim.',
  ].join('\n');
}

export function waAdresi(numara: string, metin: string): string {
  return `https://wa.me/${numara.replace(/\D/g, '')}?text=${encodeURIComponent(metin)}`;
}
