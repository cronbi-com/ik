// Bütün sayfalarda çalışan küçük davranışlar.

// 1. Klavye odak modu. Modu yalnız Tab ve Shift+Tab açar.
// Fare ve dokunma yalnız görsel modu kapatır. Odak yerinde kalır.
const kok = document.documentElement;
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') kok.setAttribute('data-klavye', '');
});
const kapat = () => kok.removeAttribute('data-klavye');
document.addEventListener('pointerdown', kapat, { passive: true });
document.addEventListener('touchstart', kapat, { passive: true });

// 2. Görünür olunca belirme. Tarayıcı desteklemezse öğeler hemen görünür.
const belirenler = document.querySelectorAll<HTMLElement>('.belir');
kok.setAttribute('data-belir', '');
if ('IntersectionObserver' in window) {
  const gozcu = new IntersectionObserver(
    (girdiler) => {
      for (const g of girdiler) {
        if (g.isIntersecting) {
          g.target.classList.add('belir--gorundu');
          gozcu.unobserve(g.target);
        }
      }
    },
    { rootMargin: '0px', threshold: 0 },
  );
  belirenler.forEach((o) => gozcu.observe(o));
} else {
  belirenler.forEach((o) => o.classList.add('belir--gorundu'));
}
