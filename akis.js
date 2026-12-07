/* Arka plan: harf ızgarasıyla çizilen bir zemin. Mor çizgiler sol üstte ufkun ötesindeki bir
   kaçış noktasına doğru daralır; sağ üst gökyüzü gibi boş. Krom top zeminde bizden uzağa,
   kaçış noktasına doğru yuvarlanır: çizgiler önünde ve yanlarında açılır, arkasında dar bir
   kanalda toplanır; kanal kırmızıdan turuncuya, sarıya döner, çevresi karışır. Önünde topun
   şeridi kırmızı yanar. Her çizgi kendi dalgasıyla kıpırdar, desen bize doğru akar, her
   vuruşta (125 bpm) alan nabız gibi atar. Top imleci/parmağı izler; dokununca hızlanır. */
(() => {
  const tuval = document.getElementById('akis');
  if (!tuval) return;
  const c = tuval.getContext('2d', { alpha: false });
  const azHareket = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dokunmatik = matchMedia('(hover: none)').matches;

  const ZEMIN = '#040308';
  const RITIM = 125 / 60;
  const TAU = Math.PI * 2;
  const TON = ['#2a1670', '#3b2196', '#5130c4', '#6b48e6', '#8763f7', '#a483ff', '#c3a4ff', '#dcc2fb', '#f3dcf6'];
  const KIRMIZI = ['#8d1426', '#c41d33', '#ee2a40'];
  const IZ = ['#d8233a', '#ee4a2c', '#ff7a24', '#ffab2b', '#ffdc52'];
  const GRI = ['#3a3550', '#625c7e', '#9893ae', '#c9c6d8', '#ffffff'];

  let W = 0, H = 0, oran = 1, cw = 6, ch = 11, R = 60, K = 300, ufukH = 400;
  let VX = 0, VY = 0, dinX = 0, dinY = 0;      // dinlenme konumu
  const top = { x: 0, y: 0, hx: 0, hy: 0, aktif: false };
  let yol = 0, ekHiz = 0, ekVurus = 0, sonKaydirma = scrollY;
  const HIZ = 90;

  // 0-1: varsayılan 'iz' (topun arkasındaki izde 0 ve 1); ?kip=hepsi bütün çizgiler, ?kip=yok hiç
  let KIP = (new URLSearchParams(location.search).get('kip') || window.AKIS_KIP || 'iz');   // Ali 7.12: izde 0-1 seçildi
  window.akisKip = k => { KIP = k || ''; };
  if (KIP === 'yok') KIP = '';   // deneme sayfasındaki düğmeler için
  // Ali 7.12: tam ekran seçildi (gökyüzü yok, zemin her yerde); ?gok=bos eski sağ üst boşluğu gösterir
  const GOK = new URLSearchParams(location.search).get('gok') || window.AKIS_GOK || 'tam';
  const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };

  function boyutla() {
    const yW = innerWidth, yH = innerHeight;
    if (W && yW === W && Math.abs(yH - H) < 140) return;   // iOS adres çubuğu
    oran = Math.min(window.devicePixelRatio || 1, dokunmatik ? 1.5 : 1.75);
    W = yW; H = yH;
    tuval.width = Math.round(W * oran); tuval.height = Math.round(H * oran);
    c.setTransform(oran, 0, 0, oran, 0, 0);
    const kucuk = W < 700;
    cw = kucuk ? 5 : 6; ch = kucuk ? 9 : 11;
    R = kucuk ? 40 : Math.min(72, Math.max(52, W * 0.045));
    dinX = W * (kucuk ? 0.66 : 0.64); dinY = H * (kucuk ? 0.36 : 0.6);
    // kaçış noktası: topun sol üstünde, ekranın çok dışında
    const yx = -0.47, yy = -0.88, uz = 2.4 * Math.max(W, H);
    VX = dinX + yx * uz; VY = dinY + yy * uz;
    K = (dinY - VY) / (kucuk ? 5.2 : 6.3);
    ufukH = Math.min(H * 0.5, W * 0.55);
    if (!top.aktif) { top.x = top.hx = dinX; top.y = top.hy = dinY; }
    if (azHareket) ciz(0);
  }

  const seritAt = (x, y) => ((x - VX) / (y - VY) + 0.03 * Math.pow((y - H * 0.3) / H, 2)) * K;
  const ufuk = x => GOK === 'tam' || x < W * 0.42 ? -1e9 : ufukH * Math.pow((x - W * 0.42) / (W * 0.58), 1.4);

  // topun çizgileri itmesi: önde ve yanlarda açılır, arkada dar kanala toplanır
  function it(x, y, t, vur, sonuc) {
    const dx = x - top.x, dy = y - top.y;
    const ax = (VX - top.x), ay = (VY - top.y), an = Math.hypot(ax, ay);
    const ux = ax / an, uy = ay / an;           // ileri (kaçış noktasına doğru)
    const px = uy, py = -ux;                     // yan
    const geri = -(dx * ux + dy * uy);           // + ise topun arkası (bize yakın)
    const yan = dx * px + dy * py;
    let kay = 0, karis = 0, kanal = 0;
    if (Math.abs(geri) < R * 10 && Math.abs(yan) < R * 5) {
      const g = geri < 0 ? Math.exp(-Math.pow(geri / (R * 1.8), 2)) : Math.exp(-Math.pow(geri / (R * 0.75), 2));
      const e = Math.exp(-Math.pow(yan / (R * 1.15), 2));
      kay = (yan >= 0 ? 1 : -1) * R * 1.05 * e * g * vur;
      if (geri > 0 && geri < R * 9) {
        const dus = 1 - geri / (R * 9);
        const gez = R * 0.35 * Math.sin(geri / 38 - t * 4) * Math.min(1, geri / R);
        const ca = Math.exp(-Math.pow((yan - gez) / (R * 1.3), 2)) * dus;
        kay += -(yan - gez) * 0.45 * ca;
        karis = ca * Math.min(1, geri / (R * 0.6));
        kanal = Math.exp(-Math.pow((yan - gez) / (R * 0.22), 2)) * dus * Math.min(1, geri / (R * 0.5));
      }
    }
    sonuc.x = x - kay * px; sonuc.y = y - kay * py;
    sonuc.geri = geri; sonuc.yan = yan; sonuc.karis = karis; sonuc.kanal = kanal;
    sonuc.d = Math.hypot(dx, dy);
    return sonuc;
  }

  const s1 = {}, s2 = {};
  function ciz(t) {
    c.fillStyle = ZEMIN; c.fillRect(0, 0, W, H);
    const evre = (t * RITIM) % 1, sira = Math.floor(t * RITIM) % 4;
    const vur = 1 + (sira === 0 ? 0.38 : 0.25) * Math.exp(-evre * 3.2) * (azHareket ? 0 : 1) + ekVurus;
    const tik = Math.floor(t * 14);
    const topSerit = Math.round(seritAt(top.x, top.y));

    const kova = TON.map(() => new Path2D());
    const kirmizi = KIRMIZI.map(() => new Path2D());
    const iz = IZ.map(() => new Path2D());
    const sutun = Math.ceil(W / cw), satir = Math.ceil(H / ch);

    for (let j = 0; j < satir; j++) {
      const y0 = j * ch, cy = y0 + ch / 2;
      for (let i = 0; i < sutun; i++) {
        const x0 = i * cw, cx = x0 + cw / 2;
        if (cy < ufuk(cx) + (hash(i, j) - 0.5) * ch * 1.6) continue;   // gökyüzü
        const p = it(cx, cy, t, vur, s1);
        if (p.d < R * 1.1) continue;                                     // top ayrıca çizilir
        let L = seritAt(p.x, p.y);
        let n = Math.round(L);
        const hn = hash(n, 1.7);
        const q = Math.hypot(p.x - VX, p.y - VY);
        // her çizgi kendi dalgasıyla kıpırdar; desen bize doğru akar
        if (!azHareket) L += 0.17 * vur * Math.sin((q - yol) / (55 + hn * 95) * TAU + hn * 40 + t * 0.7);
        if (p.karis > 0.05 && !azHareket) L += (hash(i * 91.3 + j, tik) - 0.5) * 1.7 * p.karis;
        n = Math.round(L);
        const f = Math.abs(L - n);
        const kanalMi = p.kanal > 0.45;
        if (f > 0.42 && !kanalMi) continue;
        // çizgi boyunca akan koyu aralıklar
        if (p.karis < 0.2 && Math.sin((q - yol) / (20 + hash(n, 3.1) * 28) + hn * TAU) > 0.84) continue;
        const b = kanalMi ? 1 : 1 - f / 0.42 * 0.6;

        // harf: çizginin o noktadaki yönüne göre \ | / - _
        let harf;
        if (p.karis > 0.3 && hash(i + 7.7, j + tik) < p.karis * 0.8) {
          harf = KIP ? '01\\|0/1<'[Math.floor(hash(i * 3.1, j * 1.3 + tik) * 8)] : '\\|/_^<'[Math.floor(hash(i * 3.1, j * 1.3 + tik) * 6)];
        } else {
          let ex, ey;
          if (p.d < R * 4.5) {
            const a = seritAt(it(cx + 1.5, cy, t, vur, s2).x, s2.y), b2 = seritAt(it(cx, cy + 1.5, t, vur, s2).x, s2.y);
            const gx = a - seritAt(p.x, p.y), gy = b2 - seritAt(p.x, p.y);
            ex = -gy; ey = gx;
          } else { ex = p.x - VX; ey = p.y - VY; }
          if (ey < 0) { ex = -ex; ey = -ey; }
          const aci = Math.atan2(ey, ex) * 180 / Math.PI;     // 0..180
          harf = KIP === 'hepsi' ? (hash(n, Math.floor((q - yol) / ch)) < 0.5 ? '0' : '1') : aci < 25 || aci > 155 ? (hash(i, j) < 0.5 ? '-' : '_') : aci < 76 ? '\\' : aci < 104 ? '|' : '/';
        }

        let yol2;
        if (kanalMi) yol2 = iz[Math.min(IZ.length - 1, Math.floor(p.geri / (R * 7) * IZ.length))];
        else if (Math.abs(n - topSerit) <= 1 && p.geri < 0) yol2 = kirmizi[Math.min(2, Math.floor(b * 3))];
        else if (p.karis > 0.35 && Math.abs(p.yan) < R * 0.7 && hash(i, j + tik) < 0.22) yol2 = iz[1 + Math.floor(hash(j, i) * 4)];
        else {
          const yakin = Math.max(0, Math.min(1, 0.2 + (1 - cx / W) * 0.55 + (cy / H) * 0.3));
          const deger = b * (0.55 + 0.45 * hn) * (0.5 + 0.5 * yakin) + (vur - 1) * 0.12 + p.karis * 0.15;
          yol2 = kova[Math.max(0, Math.min(TON.length - 1, Math.floor(deger * TON.length * 1.22)))];
        }
        harfCiz(yol2, harf, x0, y0);
      }
    }
    c.lineCap = 'round';
    c.lineWidth = W < 700 ? 1.15 : 1.3;
    for (let k = 0; k < TON.length; k++) { c.strokeStyle = TON[k]; c.stroke(kova[k]); }
    c.lineWidth = W < 700 ? 1.3 : 1.45;
    for (let k = 0; k < KIRMIZI.length; k++) { c.strokeStyle = KIRMIZI[k]; c.stroke(kirmizi[k]); }
    for (let k = 0; k < IZ.length; k++) { c.strokeStyle = IZ[k]; c.stroke(iz[k]); }
    topCiz(t, vur);
  }

  function harfCiz(p, h, x0, y0) {
    const x1 = x0 + cw, y1 = y0 + ch, xm = x0 + cw / 2, ym = y0 + ch / 2;
    switch (h) {
      case '\\': p.moveTo(x0 + 0.6, y0 + 1); p.lineTo(x1 - 0.6, y1 - 1); break;
      case '/': p.moveTo(x1 - 0.6, y0 + 1); p.lineTo(x0 + 0.6, y1 - 1); break;
      case '|': p.moveTo(xm, y0 + 1); p.lineTo(xm, y1 - 1); break;
      case '-': p.moveTo(x0 + 0.6, ym); p.lineTo(x1 - 0.6, ym); break;
      case '_': p.moveTo(x0, y1 - 1); p.lineTo(x1, y1 - 1); break;
      case '^': p.moveTo(x0 + 0.8, ym + 1); p.lineTo(xm, y0 + 2); p.lineTo(x1 - 0.8, ym + 1); break;
      case '0': p.moveTo(xm + cw * 0.32, ym); p.ellipse(xm, ym, cw * 0.32, ch * 0.34, 0, 0, Math.PI * 2); break;
      case '1': p.moveTo(xm - cw * 0.25, y0 + ch * 0.3); p.lineTo(xm + 0.3, y0 + 1.2); p.lineTo(xm + 0.3, y1 - 1.2); break;
      case '<': p.moveTo(x1 - 1, y0 + 2); p.lineTo(x0 + 1, ym); p.lineTo(x1 - 1, y1 - 2); break;
    }
  }

  // top: yatay harf satırlarıyla gölgelenmiş krom küre; yüzeyi ileri doğru yuvarlanır
  function topCiz(t, vur) {
    const by = top.y - (vur - 1) * 4;
    c.fillStyle = ZEMIN; c.beginPath(); c.arc(top.x, by, R * 1.08, 0, TAU); c.fill();
    const ax = VX - top.x, ay = VY - top.y, an = Math.hypot(ax, ay), ux = ax / an, uy = ay / an;
    const don = yol / R, cd = Math.cos(don), sd = Math.sin(don);
    const gri = GRI.map(() => new Path2D()), kirmizi = new Path2D();
    const i0 = Math.floor((top.x - R) / cw), i1 = Math.ceil((top.x + R) / cw);
    const rh = ch * 0.5, j0 = Math.floor(-R / rh), j1 = Math.ceil(R / rh);
    const yanip = 0.85 + 0.3 * (vur - 1) / 0.38;
    for (let j = j0; j <= j1; j++) {
      const cy = by + j * rh;
      for (let i = i0; i <= i1; i++) {
        const x0 = i * cw, cx = x0 + cw / 2;
        const nx = (cx - top.x) / R, ny = (cy - by) / R, r2 = nx * nx + ny * ny;
        if (r2 > 1) continue;
        const nz = Math.sqrt(1 - r2);
        const isik = Math.max(0, nx * -0.5 + ny * -0.62 + nz * 0.6);
        const m = nx * ux + ny * uy;
        const mr = m * cd + nz * sd;
        const bant = 0.5 + 0.5 * Math.sin(mr * 7);
        const parlama = Math.pow(isik, 14) * 1.3 * yanip;
        const b = 0.06 + isik * 0.5 + parlama + bant * 0.14 * (0.4 + isik) + Math.exp(-Math.pow((ny + 0.1) * 6, 2)) * 0.25;
        if (r2 > 0.8 && m > 0.72) { kirmizi.moveTo(x0, cy); kirmizi.lineTo(x0 + cw, cy); continue; }
        if (b < 0.1) continue;
        const k = Math.min(GRI.length - 1, Math.floor(b * GRI.length));
        const p = gri[k];
        if (b > 0.55) { p.moveTo(x0, cy); p.lineTo(x0 + cw, cy); }
        else if (b > 0.3) { p.moveTo(x0 + 0.8, cy); p.lineTo(x0 + cw - 0.8, cy); }
        else { p.moveTo(cx - 1, cy); p.lineTo(cx + 1, cy); }
      }
    }
    c.lineCap = 'butt';
    c.lineWidth = rh * 0.62;
    for (let k = 0; k < GRI.length; k++) { c.strokeStyle = GRI[k]; c.stroke(gri[k]); }
    c.strokeStyle = '#ee2a40'; c.stroke(kirmizi);
  }

  let son = 0, calisiyor = true, kare = 0;
  function planla() { if (!kare && calisiyor && !azHareket) kare = requestAnimationFrame(dongu); }
  function dongu(ms) {
    kare = 0;
    if (!calisiyor) return;
    const t = ms / 1000;
    const dt = Math.min(0.05, son ? (ms - son) / 1000 : 0.016); son = ms;
    const kay = Math.abs(scrollY - sonKaydirma); sonKaydirma = scrollY;
    ekHiz = Math.min(600, ekHiz + kay * 1.2) * Math.pow(0.3, dt);
    ekVurus *= Math.pow(0.08, dt);
    yol += (HIZ + ekHiz) * dt;
    const yumusak = 1 - Math.pow(0.002, dt);
    if (!top.aktif) { top.hx = dinX; top.hy = dinY; }
    top.x += (top.hx - top.x) * yumusak;
    top.y += (top.hy - top.y) * yumusak;
    ciz(t);
    planla();
  }

  function hedef(x, y) {
    if (azHareket) return;
    top.hx = x; top.hy = Math.max(y, ufuk(x) + R * 1.3); top.aktif = true;
  }
  function birak() { top.aktif = false; }
  let basla = null;
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') hedef(e.clientX, e.clientY); }, { passive: true });
  addEventListener('pointerdown', e => { basla = { x: e.clientX, y: e.clientY }; }, { passive: true });
  addEventListener('pointerup', e => {
    if (basla && !azHareket && Math.hypot(e.clientX - basla.x, e.clientY - basla.y) < 12) {
      hedef(e.clientX, e.clientY);
      ekHiz = Math.min(600, ekHiz + 380);
      ekVurus = 0.5;
      if (e.pointerType !== 'mouse') setTimeout(birak, 2500);
    }
    basla = null;
  }, { passive: true });
  addEventListener('pointercancel', () => { basla = null; }, { passive: true });
  document.addEventListener('mouseleave', birak);
  addEventListener('resize', boyutla);
  document.addEventListener('visibilitychange', () => {
    calisiyor = !document.hidden;
    if (!calisiyor && kare) { cancelAnimationFrame(kare); kare = 0; }
    son = 0; planla();
  });

  boyutla();
  if (azHareket) ciz(0); else planla();
})();
