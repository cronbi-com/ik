// Site içi bağlantıyı taban yoluna göre kurar. Örnek: y('/segika/') -> '/ik/segika/'
const taban = import.meta.env.BASE_URL.replace(/\/$/, '');
export const y = (yol: string) => (/^(https?:|mailto:|tel:|#)/.test(yol) ? yol : `${taban}${yol.startsWith('/') ? yol : `/${yol}`}`);
