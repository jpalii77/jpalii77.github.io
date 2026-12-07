/* Ürün sayfasını veri.js'ten kurar. Sayfa <main data-urun="saker"> taşır. */
(() => {
  const kok = document.querySelector('main[data-urun]');
  if (!kok || !window.VERI) return;
  const anahtar = kok.dataset.urun;
  const u = window.VERI.urunler && window.VERI.urunler[anahtar];
  const sira = Object.keys(window.VERI.urunler || {}).filter(k => /^[a-z0-9-]+$/.test(k));
  if (!u || !sira.includes(anahtar)) return;
  const e = s => String(s).replace(/[&<>"]/g, k => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[k]));

  const tablo = t => `<div class="tablo-sar"><table><thead><tr>${t.basliklar.map(b => `<th scope="col">${e(b)}</th>`).join('')}</tr></thead>
    <tbody>${t.satirlar.map(r => `<tr>${r.map((h, i) => `<td data-l="${e(t.basliklar[i] || '')}"${t.sayi && t.sayi.includes(i) ? ' class="say"' : ''}>${e(h)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const bolumler = [];
  bolumler.push(`
    <section class="ust-baslik perde" data-belir>
      <a class="geri" href="index.html">Bütün işler</a>
      <h1 data-kelime>${e(u.ad)}</h1>
      <p class="ozet">${e(u.ozet)}</p>
      <div class="kunye">${(u.kunye || []).map(([a, b]) => `<span>${e(a)} <b>${e(b)}</b></span>`).join('')}</div>
    </section>
    <div class="seritler">${(u.seritler || []).map(([s, t], i) => `<div class="serit" data-belir style="--i:${i}"><b data-say>${e(s)}</b><span>${e(t)}</span></div>`).join('')}</div>`);

  if (u.cizelge) bolumler.push(`<section class="kutu" data-belir><h2>Nasıl gelişti</h2>
    <div class="cizelge" role="region" tabindex="0" aria-label="Zaman çizelgesi">${u.cizelge.map(([t, m], i, a) => `<div${i === a.length - 1 ? ' class="son"' : ''}><time>${e(t)}</time><p>${e(m)}</p></div>`).join('')}</div></section>`);

  if (u.grafik) {
    const g = u.grafik;
    let ic = '';
    if (g.tur === 'iz') {
      const olcek = [...Array(g.en + 1).keys()].map(d => `<span style="left:${d / g.en * 100}%">${d % 2 === 0 ? d : ''}</span>`).join('');
      ic = `<div class="izler">${g.satirlar.map(([ad, gun, not], i) => `<div class="iz-satir"><span class="ad">${e(ad)}</span>
        <div class="iz" style="--i:${i}"><i></i><b data-x="${gun / g.en * 100}"><em>${e(gun)}. gün</em></b></div><span class="not">${e(not)}</span></div>`).join('')}
        <div class="iz-satir olcek"><span class="ad">gün</span><div class="iz-olcek">${olcek}</div><span class="not"></span></div></div>`;
    } else {
      const en = Math.max(1, ...g.satirlar.map(r => r[1]));
      ic = `<div class="grafik">${g.satirlar.map(([ad, d], i) => `<div class="g-satir" style="--i:${i}"><span class="ad">${e(ad)}</span>
        <div class="g-cubuk"><i data-w="${(d / en * 100).toFixed(1)}"></i></div><b data-say>${e(d.toLocaleString('tr-TR'))}${e(g.birim || '')}</b></div>`).join('')}</div>`;
    }
    bolumler.push(`<section class="kutu" data-belir><h2>${e(g.baslik)}</h2>${g.aciklama ? `<p class="aciklama">${e(g.aciklama)}</p>` : ''}${ic}</section>`);
  }

  if (u.testler) bolumler.push(`<section class="kutu" data-belir><h2>${e(u.testler.baslik || 'Testler')}</h2>${u.testler.aciklama ? `<p class="aciklama">${e(u.testler.aciklama)}</p>` : ''}${tablo(u.testler)}</section>`);

  if (u.denetim) bolumler.push(`<section class="kutu" data-belir><h2>${e(u.denetim.baslik || 'Denetim turları')}</h2>${u.denetim.aciklama ? `<p class="aciklama">${e(u.denetim.aciklama)}</p>` : ''}${tablo(u.denetim)}</section>`);

  if (u.olcumler) bolumler.push(`<section class="kutu" data-belir><h2>Ölçümler</h2>
    <div class="olcumler">${u.olcumler.map(o => `<div class="olcum${o.vurgu ? ' vurgulu' : ''}">
      <div class="ust-satir"><span>${e(o.ad)}</span><b>${e(o.deger)}</b></div>
      ${o.yuzde != null ? `<div class="cubuk"><i data-w="${Math.max(0, Math.min(100, o.yuzde))}"></i></div>` : ''}
      ${o.not ? `<small>${e(o.not)}</small>` : ''}</div>`).join('')}</div></section>`);

  if (u.kaynaklar) bolumler.push(`<details class="kaynaklar"><summary>Rakamların kaynağı (${u.kaynaklar.length} kayıt)</summary><ul>${u.kaynaklar.map(k => `<li>${e(k)}</li>`).join('')}</ul></details>`);

  const i = sira.indexOf(anahtar);
  const onceki = sira[(i - 1 + sira.length) % sira.length], sonraki = sira[(i + 1) % sira.length];
  bolumler.push(`<nav class="sonraki" aria-label="Diğer ürünler">
    <a href="${onceki}.html"><span>Önceki</span>${e(window.VERI.urunler[onceki].ad)}</a>
    <a href="${sonraki}.html" style="text-align:right"><span>Sonraki</span>${e(window.VERI.urunler[sonraki].ad)}</a></nav>`);

  kok.innerHTML = bolumler.join('');
  if (window.belirIzle) window.belirIzle();
  document.title = `${u.ad} · testler ve ölçümler · Ali Baha Erkal`;

})();
