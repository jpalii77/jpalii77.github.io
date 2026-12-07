/* Sayfa hareketleri: kaydırınca belirme, rakamların sayarak dolması,
   başlıkların kelime kelime gelmesi, "yol" çizelgesinde ilerleyen top.
   Hareket azaltma açıksa hepsi doğrudan son hâlinde görünür. */
(() => {
  const az = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add(az ? 'sakin' : 'hareketli');

  // 1. Başlıklar kelime kelime
  const kac = s => s.replace(/[&<>"]/g, k => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[k]));
  if (!az) document.querySelectorAll('[data-kelime]').forEach(el => {
    const metin = el.textContent.trim();
    el.innerHTML = `<span class="gorunmez">${kac(metin)}</span>` + metin.split(/\s+/).map((k, i) => `<span class="kelime" aria-hidden="true" style="--i:${i}"><span>${kac(k)}</span></span>`).join(' ');
  });

  // 2. Rakamları sayarak doldur (Türkçe binlik noktası korunur)
  const bicim = n => n.toLocaleString('tr-TR');
  function say(el) {
    if (el.dataset.sayildi) return; el.dataset.sayildi = '1';
    const metin = el.textContent;
    el.setAttribute('aria-label', metin);
    const parcalar = metin.split(/(\d{1,3}(?:\.\d{3})+|\d+)/);
    const sayilar = parcalar.map(p => /^\d/.test(p) ? parseInt(p.replace(/\./g, ''), 10) : null);
    if (az || !sayilar.some(s => s !== null && s > 1)) return;
    const sure = 1300, bas = performance.now();
    const adim = simdi => {
      const t = Math.min(1, (simdi - bas) / sure);
      const e = 1 - Math.pow(1 - t, 3);
      el.textContent = parcalar.map((p, i) => sayilar[i] === null ? p : bicim(Math.round(sayilar[i] * e))).join('');
      if (t < 1) requestAnimationFrame(adim); else el.textContent = metin;
    };
    requestAnimationFrame(adim);
  }

  // 3. Görünür olunca belir
  const gozcu = new IntersectionObserver(girdiler => girdiler.forEach(g => {
    if (!g.isIntersecting) return;
    const el = g.target;
    el.classList.add('gorundu');
    el.querySelectorAll('[data-say]').forEach(say);
    el.querySelectorAll('.cubuk i[data-w], .grafik i[data-w]').forEach(i => { i.style.width = i.dataset.w + '%'; });
    el.querySelectorAll('.iz b[data-x]').forEach(b => { b.style.left = b.dataset.x + '%'; });
    gozcu.unobserve(el);
  }), { threshold: 0, rootMargin: '0px 0px -6% 0px' });
  const izle = () => document.querySelectorAll('[data-belir]:not(.gozlendi)').forEach((el, i) => {
    el.classList.add('gozlendi');
    if (!el.style.getPropertyValue('--i')) el.style.setProperty('--i', i % 6);
    gozcu.observe(el);
  });
  izle();
  window.belirIzle = izle;   // sayfa içeriği sonradan kurulursa yeniden çağrılır

  // 4. Yol çizelgesi: kaydırdıkça çizgi dolar, top iner, geçilen duraklar yanar
  const yol = document.querySelector('.yol');
  if (yol && az) {
    yol.style.setProperty('--ilerleme', '1');
    yol.querySelectorAll('.durak').forEach(d => d.classList.add('gecildi'));
  } else if (yol) {
    const duraklar = [...yol.querySelectorAll('.durak')];
    let bekliyor = false;
    const guncelle = () => {
      bekliyor = false;
      const r = yol.getBoundingClientRect();
      if (!r.height) return;
      const hedef = innerHeight * 0.55;
      const p = Math.max(0, Math.min(1, (hedef - r.top) / r.height));
      yol.style.setProperty('--ilerleme', p.toFixed(4));
      const sinir = r.top + r.height * p;
      duraklar.forEach(d => d.classList.toggle('gecildi', d.getBoundingClientRect().top + 14 < sinir));
    };
    const iste = () => { if (!bekliyor) { bekliyor = true; requestAnimationFrame(guncelle); } };
    addEventListener('scroll', iste, { passive: true });
    addEventListener('resize', iste);
    guncelle();
  }

  // 5. Üst şerit: kaç gündür yoldayız (ilk sürüm 24 Eylül 2026)
  const serit = document.querySelector('[data-ritim]');
  if (serit) {
    const n = new Date();
    const gun = Math.max(1, Math.round((Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) - Date.UTC(2026, 8, 24)) / 864e5) + 1);
    serit.innerHTML = `<i></i>${gun}. gün · durmadan yoldayız`;
  }
})();
