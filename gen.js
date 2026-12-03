// Ek sorular: (1) çıkmış sorulardan yeniden çizilenler, (2) özgün sorular.
// Özgün soruların cevapları kod ile HESAPLANIR (elle yazılmaz) → cevap anahtarı hatası olmaz.
(function () {
  // ---------- sabit tohumlu rastgele (her açılışta aynı sorular) ----------
  let seed = 20261203;
  const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
  const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let uid = 0;
  // seçenek kur: anahtarlar tekilleştirilir, karıştırılır
  function mk(correct, wrongs, render = x => String(x), n = 4) {
    const seen = new Set([String(correct)]), ws = [];
    for (const w of wrongs) { const k = String(w); if (!seen.has(k)) { seen.add(k); ws.push(w); } if (ws.length === n - 1) break; }
    if (ws.length < n - 1) throw new Error('çeldirici yetersiz: ' + correct);
    const all = shuf([correct, ...ws]);
    return { opts: all.map(render), ans: all.findIndex(x => String(x) === String(correct)) };
  }
  const Q = (o) => add(Object.assign({ grade: 2 }, o));
  const MQ = 'Soru işaretinin yerine aşağıdakilerden hangisi gelmelidir?';

  // ======================================================================
  // 1) ÇIKMIŞ SORULAR — yeniden çizim (cevaplar incelenerek doğrulandı)
  // ======================================================================
  { // c2: her satırda şekil 90° (saatin tersine) ve 180° döner
    const bow = `<polygon points="18,30 50,50 18,70" fill="#fff" ${SW}/><polygon points="82,30 50,50 82,70" fill="#111" ${SW}/>`;
    const par = `<polygon points="28,50 44,35 80,35 64,50" fill="#fff" ${SW}/><polygon points="28,50 64,50 80,65 44,65" fill="#111" ${SW}/>`;
    const cell = (x, y, fr) => fr ? `<rect x="${x}" y="${y}" width="30" height="30" fill="#111"/><polyline points="${x + 6},${y + 6} ${x + 24},${y + 6} ${x + 24},${y + 24}" fill="none" stroke="#fff" stroke-width="3.5"/><rect x="${x + 8}" y="${y + 13}" width="9" height="9" fill="#fff"/>` : `<rect x="${x}" y="${y}" width="30" height="30" fill="#111"/>`;
    const L = cell(20, 20, 0) + cell(50, 20, 1) + cell(50, 50, 0);
    Q({ id: 'c2', cat: 'sekil', topic: 'Kurallı Şekiller', fig: matrix([bow, rot(-90, bow), rot(180, bow), par, rot(-90, par), rot(180, par), L, rot(-90, L), null]), q: MQ,
      opts: [box(L), box(rot(180, L)), box(mirror(rot(180, L))), box(rot(-90, L))], ans: 1,
      exp: 'Her satırda 2. şekil 1. şeklin çeyrek tur sola dönmüş hâli, 3. şekil ise yarım tur (baş aşağı) dönmüş hâlidir. Son satırdaki şekli yarım tur çevirince B olur.' });
  }
  { // c9: parçalardaki oyuklar = büyük şeklin içindeki küçük şekil
    const piece = (shape, notch) => { const id = 'n' + (++uid); return `<defs><mask id="${id}m"><rect width="100" height="100" fill="#fff"/><path d="${notch}" fill="#000"/></mask><clipPath id="${id}c"><path d="${shape}"/></clipPath></defs><path d="${shape}" fill="#fff" ${SW} mask="url(#${id}m)"/><path d="${notch}" fill="none" ${SW} clip-path="url(#${id}c)"/>`; };
    const dia = (x, y, s) => `M${x} ${y - s} L${x + s} ${y} L${x} ${y + s} L${x - s} ${y}Z`;
    const sq = (x, y, s) => `M${x - s} ${y - s} H${x + s} V${y + s} H${x - s}Z`;
    const ci = (x, y, s) => `M${x - s} ${y} A${s} ${s} 0 1 0 ${x + s} ${y} A${s} ${s} 0 1 0 ${x - s} ${y}Z`;
    const qd = 'M28 76 A46 46 0 0 1 74 30 L74 76 Z', hd = 'M14 40 A36 36 0 0 0 86 40 Z';
    const qs = 'M30 40 H72 V76 H30Z', hr = 'M14 40 H86 V72 H14Z';
    const big = (outer, inner) => outer + inner;
    const SQ = `<rect x="14" y="14" width="72" height="72" fill="#fff" ${SW}/>`;
    Q({ id: 'c9', cat: 'sekil', topic: 'Parça – Bütün', fig: matrix([
      piece(qd, dia(74, 30, 9)), piece(hd, dia(50, 40, 10)), big(`<circle cx="50" cy="50" r="38" fill="#fff" ${SW}/>`, `<path d="${dia(50, 50, 9)}" fill="#fff" ${SW}/>`),
      piece(qs, sq(72, 40, 7)), piece(hr, sq(50, 40, 8)), big(`<rect x="12" y="24" width="76" height="52" fill="#fff" ${SW}/>`, `<path d="${sq(50, 50, 8)}" fill="#fff" ${SW}/>`),
      piece(qs, ci(72, 40, 9)), piece(hr, ci(50, 40, 11)), null]), q: MQ,
      opts: [box(SQ + `<path d="${sq(50, 50, 8)}" fill="#fff" ${SW}/>`), box(SQ + `<path d="${dia(50, 50, 10)}" fill="#fff" ${SW}/>`), box(SQ + `<rect x="38" y="45" width="24" height="10" fill="#fff" ${SW}/>`), box(SQ + `<path d="${ci(50, 50, 10)}" fill="#fff" ${SW}/>`)], ans: 3,
      exp: 'Her satırda parçalardaki oyuk hangi şekildeyse, büyük şeklin ortasında o küçük şekil var. Son satırdaki oyuklar yuvarlak, o hâlde ortada daire olmalı.' });
  }
  { // c13: çizgiler alttan sola geçiyor
    const lines = (kind, Lc, Bc) => {
      let s = '';
      if (kind === 'c') {
        s += `<circle cx="50" cy="50" r="34" fill="#fff" ${SW}/>`;
        for (let i = 0; i < Bc; i++) { const y = 76 - i * 6, dx = Math.sqrt(34 * 34 - (y - 50) ** 2); s += `<line x1="${(50 - dx).toFixed(1)}" x2="${(50 + dx).toFixed(1)}" y1="${y}" y2="${y}" stroke="#222" stroke-width="2"/>`; }
        const yb = 76 - (Bc - 1) * 6;
        for (let i = 0; i < Lc; i++) { const x = 24 + i * 6, dy = Math.sqrt(34 * 34 - (x - 50) ** 2); s += `<line x1="${x}" x2="${x}" y1="${(50 - dy).toFixed(1)}" y2="${Bc ? yb : (50 + dy).toFixed(1)}" stroke="#222" stroke-width="2"/>`; }
        return s;
      }
      const [x0, y0, x1, y1] = kind === 'r' ? [30, 14, 70, 86] : [18, 18, 82, 82];
      s += `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="#fff" ${SW}/>`;
      for (let i = 0; i < Bc; i++) { const y = y1 - 6 - i * 6; s += `<line x1="${x0}" x2="${x1}" y1="${y}" y2="${y}" stroke="#222" stroke-width="2"/>`; }
      const yb = Bc ? y1 - 6 - (Bc - 1) * 6 : y1;
      for (let i = 0; i < Lc; i++) { const x = x0 + 6 + i * 6; s += `<line x1="${x}" x2="${x}" y1="${y0}" y2="${yb}" stroke="#222" stroke-width="2"/>`; }
      return s;
    };
    Q({ id: 'c13', cat: 'sekil', topic: 'Kurallı Şekiller', fig: matrix([lines('r', 1, 3), lines('r', 2, 2), lines('r', 3, 1), lines('s', 1, 3), lines('s', 2, 2), lines('s', 3, 1), lines('c', 1, 3), lines('c', 2, 2), null]), q: MQ,
      opts: [box(lines('c', 2, 1)), box(lines('c', 3, 1)), box(lines('c', 1, 2)), box(lines('c', 3, 2))], ans: 1,
      exp: 'Her satırda alttaki çizgilerden biri sola geçiyor: alt 3 – sol 1, alt 2 – sol 2, alt 1 – sol 3. Son kutuda solda 3, altta 1 çizgi olur.' });
  }
  { // c14: sol, sonra sol ve sağ parça çıkarılıyor
    const sq = `<rect x="20" y="20" width="60" height="60" fill="#fff" ${SW}/>`;
    const sqL = `<polygon points="20,20 80,20 80,80 20,80 50,50" fill="#fff" ${SW}/>`;
    const sqLR = `<polygon points="20,20 80,20 50,50" fill="#fff" ${SW}/><polygon points="20,80 80,80 50,50" fill="#fff" ${SW}/>`;
    const ci = `<circle cx="50" cy="50" r="30" fill="#fff" ${SW}/>`;
    const ciL = `<path d="M50 50 L28.8 28.8 A30 30 0 1 1 28.8 71.2 Z" fill="#fff" ${SW}/>`;
    const ciLR = `<path d="M50 50 L28.8 28.8 A30 30 0 0 1 71.2 28.8 Z" fill="#fff" ${SW}/><path d="M50 50 L71.2 71.2 A30 30 0 0 1 28.8 71.2 Z" fill="#fff" ${SW}/>`;
    const dia = `<polygon points="50,20 80,50 50,80 20,50" fill="#fff" ${SW}/>`;
    const tTR = `<polygon points="50,20 80,20 80,50" fill="#fff" ${SW}/>`, tBR = `<polygon points="80,50 80,80 50,80" fill="#fff" ${SW}/>`;
    const tTL = `<polygon points="50,20 20,20 20,50" fill="#fff" ${SW}/>`, tBL = `<polygon points="20,50 20,80 50,80" fill="#fff" ${SW}/>`;
    Q({ id: 'c14', cat: 'sekil', topic: 'Kurallı Şekiller', fig: matrix([sq, sqL, sqLR, ci, ciL, ciLR, tTL + tTR + tBL + tBR + dia, tTR + tBR + dia, null]), q: MQ,
      opts: [box(tBR + dia), box(tTR + dia), box(dia), box(sqL)], ans: 2,
      exp: 'Her satırda 2. şekilde SOL taraftaki parça, 3. şekilde hem SOL hem SAĞ taraftaki parçalar çıkarılıyor. Karenin içindeki baklavadan sağdaki köşeler de çıkınca yalnız baklava kalır.' });
  }
  { // c15: 3. kutu = 1. ve 2. kutunun birleşimi
    const G = (cells, f) => { let s = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) s += `<rect x="${14 + c * 24}" y="${14 + r * 24}" width="24" height="24" fill="#fff" stroke="#222" stroke-width="2"/>`; cells.forEach(([r, c]) => s += `<polygon points="${26 + c * 24},${17 + r * 24} ${36 + c * 24},${35 + r * 24} ${16 + c * 24},${35 + r * 24}" fill="${f}" stroke="#222" stroke-width="1.5"/>`); return s; };
    const K = '#111', Gr = '#bbb', H = '#7fb3ff';
    const a3 = [[1, 1], [2, 2]], b3 = [[0, 0], [0, 2], [1, 0]];
    Q({ id: 'c15', cat: 'sekil', topic: 'Kurallı Şekiller', fig: matrix([G([[0, 0]], K), G([[0, 1], [1, 0]], K), G([[0, 0], [0, 1], [1, 0]], K),
      G([[0, 0], [0, 1], [0, 2], [1, 0], [2, 0]], Gr), G([[1, 1], [2, 2]], Gr), G([[0, 0], [0, 1], [0, 2], [1, 0], [2, 0], [1, 1], [2, 2]], Gr),
      G(a3, H), G(b3, H), null]), q: MQ,
      opts: [box(G([[0, 0], [0, 1], [1, 0], [1, 1], [2, 2]], H)), box(G([[0, 2], [1, 0], [2, 0], [2, 1], [2, 2]], H)), box(G([[0, 0], [0, 1], [0, 2], [1, 1], [2, 1]], H)), box(G([...a3, ...b3], H))], ans: 3,
      exp: 'Her satırda 3. kutu, 1. ve 2. kutudaki üçgenlerin birleşimidir. Son satırda iki kutudaki 5 üçgenin hepsi aynı yerlerde olmalı: D.' });
  }
  { // c17: şekil + çerçeve birleşir
    const tri = (x, y) => `<polygon points="${x},${y - 6} ${x + 6},${y + 5} ${x - 6},${y + 5}" fill="#fff" stroke="#222" stroke-width="2"/>`;
    const bsq = (x, y) => `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="#111"/>`;
    const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="4" fill="#fff" stroke="#222" stroke-width="2"/>`;
    const arrow = `<polygon points="26,50 38,38 38,45 62,45 62,38 74,50 62,62 62,55 38,55 38,62" fill="#fff" ${SW}/>`;
    const oct = `<polygon points="35,12 65,12 88,35 88,65 65,88 35,88 12,65 12,35" fill="#fff" ${SW}/>`;
    const R = f => [f(72, 30), f(72, 70)].join(''), Lf = f => [f(28, 30), f(28, 70)].join('');
    const SQ = `<rect x="12" y="12" width="76" height="76" fill="#fff" ${SW}/>`, CI = `<circle cx="50" cy="50" r="38" fill="#fff" ${SW}/>`;
    Q({ id: 'c17', cat: 'sekil', topic: 'Kurallı Şekiller', fig: matrix([ic('star4', 46, 50, 1.3) + R(tri), SQ + Lf(tri), SQ + ic('star4', 50, 50, 1.3) + R(tri) + Lf(tri),
      ic('clover', 46, 50, 1) + R(bsq), CI + Lf(bsq), CI + ic('clover', 50, 50, 1) + R(bsq) + Lf(bsq),
      arrow + R(dot), oct + Lf(dot), null]), q: MQ,
      opts: [box(SQ + arrow + R(dot) + Lf(dot)), box(oct + arrow + R(dot) + Lf(dot)), box(CI + arrow + R(dot) + Lf(dot)), box(oct + arrow)], ans: 1,
      exp: 'Her satırda 1. kutudaki şekil, 2. kutudaki çerçevenin içine yerleşiyor ve küçük şekiller birleşiyor (2 + 2 = 4). Sekizgenin içinde ok ve 4 küçük daire olmalı.' });
  }
  { // c18: büyük desenin eksik parçası
    const left = [0, 1, 2, 2, 1, 0, 0, 1, 2], mid = [5, 4, 3, 3, 4, 5, 5, 4, 3], right = [6, 7, 8, 8, 7, 6, 6, 7, 8];
    let s = ''; const u = 30;
    for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
      if (r >= 6 && c >= 6) continue;
      const on = c === left[r] || c === mid[r] || c === right[r];
      s += `<rect x="${c * u}" y="${r * u}" width="${u}" height="${u}" fill="${on ? '#555' : '#fff'}" stroke="#c2185b" stroke-width="1"/>`;
    }
    s += `<rect x="${6 * u}" y="${6 * u}" width="${3 * u}" height="${3 * u}" fill="#fff" stroke="#c2185b" stroke-width="2"/><text x="${7.5 * u}" y="${7.5 * u + 14}" text-anchor="middle" font-size="40" font-weight="700" fill="#e6007e">?</text>`;
    const g3 = cells => { let t = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) t += `<rect x="${14 + c * 24}" y="${14 + r * 24}" width="24" height="24" fill="${cells.some(([a, b]) => a === r && b === c) ? '#555' : '#fff'}" stroke="#c2185b" stroke-width="1.5"/>`; return t; };
    Q({ id: 'c18', cat: 'sekil', topic: 'Desen Tamamlama', fig: svg(270, 270, s, 'fig matrix'), q: MQ,
      opts: [box(g3([[0, 2], [1, 1], [2, 0]])), box(g3([[0, 0], [1, 1], [2, 0]])), box(g3([[0, 0], [0, 2], [1, 1]])), box(g3([[0, 0], [1, 1], [2, 2]]))], ans: 3,
      exp: 'Sağdaki çizgi zikzak yapıyor: aşağı doğru sağa, sonra sola, sonra yine sağa gidiyor. Son parçada çizgi sol üstten sağ alta iner: D.' });
  }
  { // c19: dışa ters renkli yeni katman eklenir
    const T = (s, f) => { const h = s * 0.9; return `<polygon points="50,${54 - h * 0.62} ${50 + s / 2},${54 + h * 0.38} ${50 - s / 2},${54 + h * 0.38}" fill="${f}" stroke="#111" stroke-width="2.5"/>`; };
    const C = (r, f) => `<circle cx="50" cy="50" r="${r}" fill="${f}" stroke="#111" stroke-width="2.5"/>`;
    const S = (a, f) => `<rect x="${50 - a / 2}" y="${50 - a / 2}" width="${a}" height="${a}" fill="${f}" stroke="#111" stroke-width="2.5"/>`;
    const K = '#111', W = '#fff';
    Q({ id: 'c19', cat: 'sekil', topic: 'Kurallı Şekiller', fig: matrix([C(28, K), C(34, W) + C(20, K), C(38, K) + C(26, W) + C(14, K),
      S(54, W), S(62, K) + S(40, W), S(68, W) + S(50, K) + S(30, W),
      T(56, K), T(70, W) + T(46, K), null]), q: MQ,
      opts: [box(T(78, W) + T(58, K) + T(36, W)), box(T(78, K) + T(58, W) + T(36, K)), box(T(70, W) + T(46, K)), box(T(70, K) + T(46, W))], ans: 1,
      exp: 'Her adımda şeklin dışına, en dıştaki rengin TERSİ renkte yeni bir kat ekleniyor. Siyah üçgen → beyaz kat → şimdi siyah kat: dıştan içe siyah, beyaz, siyah.' });
  }
  { // c23: küçük şekiller içeri giriyor
    const D = (s, x = 50, y = 50, f = '#fff') => `<polygon points="${x},${y - s} ${x + s},${y} ${x},${y + s} ${x - s},${y}" fill="${f}" stroke="#222" stroke-width="2.5"/>`;
    const Sq = (s, x = 50, y = 50) => `<rect x="${x - s}" y="${y - s}" width="${2 * s}" height="${2 * s}" fill="#fff" stroke="#222" stroke-width="2.5"/>`;
    const Tr = (s, x = 50, y = 54, up = 1) => up ? `<polygon points="${x},${y - s} ${x + s * 1.1},${y + s * 0.75} ${x - s * 1.1},${y + s * 0.75}" fill="#fff" stroke="#222" stroke-width="2.5"/>` : `<polygon points="${x},${y + s * 0.75} ${x + s * 0.55},${y - s * 0.12} ${x - s * 0.55},${y - s * 0.12}" fill="none" stroke="#222" stroke-width="2"/>`;
    const r1 = [D(22) + D(6, 50, 16) + D(6, 84, 50) + D(6, 50, 84) + D(6, 16, 50), D(24) + D(6, 50, 32) + D(6, 68, 50) + D(6, 50, 68) + D(6, 32, 50), D(26) + D(18) + `<line x1="41" y1="41" x2="59" y2="59" stroke="#222" stroke-width="2"/><line x1="59" y1="41" x2="41" y2="59" stroke="#222" stroke-width="2"/>`];
    const r2 = [Sq(18) + Sq(5, 18, 18) + Sq(5, 82, 18) + Sq(5, 18, 82) + Sq(5, 82, 82), Sq(22) + Sq(5, 33, 33) + Sq(5, 67, 33) + Sq(5, 33, 67) + Sq(5, 67, 67), Sq(24) + Sq(15) + `<line x1="50" y1="35" x2="50" y2="65" stroke="#222" stroke-width="2"/><line x1="35" y1="50" x2="65" y2="50" stroke="#222" stroke-width="2"/>`];
    const sub = (s, y) => Tr(s, 50, y, 0);
    const r3 = [Tr(22) + Tr(6, 50, 16) + Tr(6, 16, 84) + Tr(6, 84, 84), Tr(30) + Tr(7, 50, 35) + Tr(7, 33, 70) + Tr(7, 67, 70), Tr(34) + Tr(22) + sub(22, 54)];
    Q({ id: 'c23', cat: 'sekil', topic: 'Kurallı Şekiller', fig: matrix([...r1, ...r2, r3[0], r3[1], null]), q: MQ,
      opts: [box(Tr(30) + sub(30, 54) + `<line x1="35" y1="57" x2="65" y2="57" stroke="#222" stroke-width="2"/>`), box(r3[2]), box(r3[0]), box(Tr(30) + `<line x1="30" y1="60" x2="70" y2="60" stroke="#222" stroke-width="2"/>` + Tr(8, 50, 40))], ans: 1,
      exp: 'Her satırda dıştaki küçük şekiller önce büyük şeklin içine giriyor, sonra şeklin içinde ikinci bir kat ve ortada bölünmüş küçük şekil oluşuyor. Üçgen satırında bu B’dir.' });
  }
  { // c27: siyah parça 1-2-3 kare büyür, taralı sütun azalır
    const G = (hatch, black) => { let s = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const h = c === 0 && r < hatch, b = black.some(([a, d]) => a === r && d === c); s += `<rect x="${16 + c * 23}" y="${16 + r * 23}" width="23" height="23" fill="${b ? '#111' : h ? '#bbb' : '#fff'}" stroke="#222" stroke-width="2"/>`; } return s; };
    Q({ id: 'c27', cat: 'sekil', topic: 'Kurallı Şekiller', fig: matrix([G(3, [[0, 2]]), G(3, [[0, 1], [0, 2]]), G(3, [[0, 1], [0, 2], [1, 2]]),
      G(2, [[1, 1]]), G(2, [[1, 1], [2, 1]]), G(2, [[0, 1], [1, 1], [2, 1]]), G(1, [[2, 2]]), G(1, [[1, 2], [2, 2]]), null]), q: MQ,
      opts: [box(G(1, [[0, 2], [1, 1], [1, 2]])), box(G(1, [[1, 2], [2, 1], [2, 2]])), box(G(1, [[0, 1], [1, 1], [1, 2]])), box(G(1, [[1, 1], [2, 1], [2, 2]]))], ans: 1,
      exp: 'Her satırda siyah parça 1, 2, 3 kare olarak büyüyor ve önceki siyah kareler yerinde kalıyor. Son kutuda sağ sütundaki 2 siyah kare durmalı ve bir kare eklenmeli: bunu yalnız B sağlıyor. Gri kare sayısı satır boyunca aynı kalıyor.' });
  }

  // ======================================================================
  // 2) ÖZGÜN SORULAR — SAYISAL
  // ======================================================================
  // --- Sayı örüntüleri (cevap hesaplanır)
  const seqs = [];
  { const s = ri(2, 9), d = ri(2, 5); seqs.push({ t: [0, 1, 2, 3, 4].map(i => s + i * d), a: s + 5 * d, d, e: `Sayılar ${d}’er ${d}’er artıyor.` }); }
  { const s = ri(40, 60), d = ri(3, 6); seqs.push({ t: [0, 1, 2, 3, 4].map(i => s - i * d), a: s - 5 * d, d, e: `Sayılar ${d}’er ${d}’er azalıyor.` }); }
  { const s = ri(1, 5); const t = [s]; for (let i = 1; i < 6; i++) t.push(t[i - 1] + i); seqs.push({ t: t.slice(0, 5), a: t[4] + 5, d: 5, e: 'Aradaki fark her seferinde 1 artıyor: +1, +2, +3, +4, +5.' }); }
  { const s = ri(1, 3); const t = [s, s * 2, s * 4, s * 8]; seqs.push({ t, a: s * 16, d: s * 8, e: 'Her sayı bir öncekinin 2 katı.' }); }
  { const a = ri(1, 4), b = ri(10, 14); const t = [a, b, a + 2, b + 2, a + 4, b + 4]; seqs.push({ t, a: a + 6, d: 2, e: `Atlayarak bakınca iki dizi var: ${a}, ${a + 2}, ${a + 4}, ? ve ${b}, ${b + 2}, ${b + 4}. Soru işareti ilk diziye düşer: ${a + 6}.` }); }
  { const s = ri(3, 8), d = 10; seqs.push({ t: [0, 1, 2, 3, 4].map(i => s + i * d), a: s + 50, d: 10, e: 'Sayılar onar onar artıyor; birler basamağı hiç değişmiyor.' }); }
  { const t = [1, 1, 2, 3, 5, 8]; seqs.push({ t, a: 13, d: 5, e: 'Her sayı kendinden önceki iki sayının toplamı: 5 + 8 = 13.' }); }
  { const s = ri(2, 4); const t = [s, s + 3, s + 1, s + 4, s + 2, s + 5]; seqs.push({ t, a: s + 3, d: 3, e: 'Kural: önce 3 ekle, sonra 2 çıkar. Son sayıdan 2 çıkarınca cevap bulunur.' }); }
  seqs.forEach((o, i) => {
    const { opts, ans } = mk(o.a, [o.a + 1, o.a - 1, o.a + o.d, o.a - o.d, o.a + 2, o.a + 10].filter(x => x > 0));
    Q({ id: 'g-oruntu' + i, cat: 'sayisal', topic: 'Sayı Örüntüsü', text: `<p class="big center">${o.t.join(' , ')} , ?</p>`, q: 'Örüntüde soru işaretinin yerine hangi sayı gelmelidir?', opts, ans, exp: o.e + ` Cevap: ${o.a}.` });
  });

  // --- Saat okuma
  const clock = (h, m) => {
    let s = `<circle cx="100" cy="100" r="88" fill="#fffdf2" stroke="#333" stroke-width="5"/>`;
    for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; s += `<text x="${(100 + 68 * Math.sin(a)).toFixed(1)}" y="${(100 - 68 * Math.cos(a) + 8).toFixed(1)}" text-anchor="middle" font-size="22" font-weight="700">${i}</text>`; }
    for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30, r1 = i % 5 ? 82 : 78; s += `<line x1="${(100 + r1 * Math.sin(a)).toFixed(1)}" y1="${(100 - r1 * Math.cos(a)).toFixed(1)}" x2="${(100 + 86 * Math.sin(a)).toFixed(1)}" y2="${(100 - 86 * Math.cos(a)).toFixed(1)}" stroke="#333" stroke-width="${i % 5 ? 1 : 2.5}"/>`; }
    const ha = ((h % 12) + m / 60) * 30, ma = m * 6;
    s += `<line x1="100" y1="100" x2="100" y2="58" stroke="#d6336c" stroke-width="8" stroke-linecap="round" transform="rotate(${ha} 100 100)"/>`;
    s += `<line x1="100" y1="100" x2="100" y2="30" stroke="#1c7ed6" stroke-width="5" stroke-linecap="round" transform="rotate(${ma} 100 100)"/><circle cx="100" cy="100" r="6" fill="#333"/>`;
    return svg(200, 200, s, 'fig mid');
  };
  const fmt = (h, m) => `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')}`;
  [[3, 0], [7, 30], [10, 0], [4, 30], [12, 30], [9, 0]].forEach(([h, m], i) => {
    const c = fmt(h, m);
    const w = [fmt(h + 1, m), fmt(h - 1, m), fmt(h, m ? 0 : 30), fmt(m === 0 ? 12 : 6, (h % 12) * 5), fmt(h + 1, m ? 0 : 30)];
    const { opts, ans } = mk(c, w);
    Q({ id: 'g-saat' + i, cat: 'sayisal', topic: 'Saat', fig: clock(h, m), q: 'Saat kaçı gösteriyor? (Kısa kalın kol saati, uzun ince kol dakikayı gösterir.)', opts, ans,
      exp: m === 0 ? `Uzun kol 12’de, yani tam saat. Kısa kol ${((h + 11) % 12) + 1}’i gösteriyor: saat ${c}.` : `Uzun kol 6’da, yani buçuk (30 dakika). Kısa kol ${((h + 11) % 12) + 1} ile ${(h % 12) + 1} arasında: saat ${c}.` });
  });

  // --- Problemler (sayılar elle seçildi, cevaplar burada hesaplanıyor)
  const P = [
    ['Bir sepette 4 sıra yumurta var. Her sırada 6 yumurta vardır. Sepette kaç yumurta vardır?', 4 * 6, [10, 20, 28, 26], '4 sıra × 6 yumurta = 24.'],
    ['Elif’in 35 lirası var. 12 liraya kitap, 8 liraya kalem alıyor. Elif’in kaç lirası kalır?', 35 - 12 - 8, [23, 27, 5, 20], 'Harcanan: 12 + 8 = 20 lira. Kalan: 35 − 20 = 15 lira.'],
    ['Bir otobüste 28 yolcu var. İlk durakta 9 kişi indi, 5 kişi bindi. Otobüste kaç yolcu oldu?', 28 - 9 + 5, [32, 14, 23, 19], '28 − 9 = 19, sonra 19 + 5 = 24 yolcu.'],
    ['Ayşe 8 yaşındadır. Ablası ondan 5 yaş büyüktür. 3 yıl sonra ablası kaç yaşında olur?', 8 + 5 + 3, [13, 11, 19, 15], 'Ablası bugün 8 + 5 = 13 yaşında. 3 yıl sonra 13 + 3 = 16 yaşında olur.'],
    ['Bir hafta 7 gündür. 3 hafta 2 gün kaç gündür?', 3 * 7 + 2, [21, 12, 25, 32], '3 hafta = 7 + 7 + 7 = 21 gün. 21 + 2 = 23 gün.'],
    ['Kemal bilyelerini 3’erli gruplara ayırınca 7 grup oluşuyor. Kemal’in kaç bilyesi vardır?', 3 * 7, [10, 24, 18, 37], '7 grup × 3 bilye = 21 bilye.'],
    ['Bir çiftlikte 3 inek ve 4 tavuk var. Bu hayvanların toplam kaç ayağı vardır?', 3 * 4 + 4 * 2, [14, 28, 7, 24], 'İnekler: 3 × 4 = 12 ayak. Tavuklar: 4 × 2 = 8 ayak. Toplam 12 + 8 = 20.'],
    ['Bir sırada Deniz baştan 4., sondan 3. kişidir. Sırada kaç kişi vardır?', 4 + 3 - 1, [7, 5, 8, 12], 'Deniz’in önünde 3, arkasında 2 kişi var. 3 + 2 + Deniz = 6 kişi. (4 + 3 − 1 = 6)'],
    ['Bir ip 5 yerinden kesilirse kaç parça olur?', 5 + 1, [5, 4, 10, 7], 'Bir kesik 2 parça, iki kesik 3 parça yapar. Kesik sayısının 1 fazlası kadar parça olur: 6.'],
    ['Annem 2 düzine yumurta aldı. Bir düzine 12 tanedir. Eve gelirken 5 yumurta kırıldı. Kaç sağlam yumurta kaldı?', 24 - 5, [7, 17, 29, 12], '2 düzine = 12 + 12 = 24 yumurta. 24 − 5 = 19.'],
    ['Bir kitabın 1. sayfasından başlayıp 15. sayfasına kadar (15. sayfa dahil) okudum. Kaç sayfa okudum?', 15, [14, 16, 10, 5], '1’den 15’e kadar 15 sayfa vardır.'],
    ['Ali, Berk’ten 3 cm uzundur. Berk, Cem’den 2 cm uzundur. Ali, Cem’den kaç cm uzundur?', 3 + 2, [1, 3, 6, 2], 'Ali, Berk’ten 3 cm; Berk de Cem’den 2 cm uzun. Ali, Cem’den 3 + 2 = 5 cm uzundur.'],
    ['Bir kutuda 3 kırmızı, 4 mavi ve 5 yeşil top var. Gözümüz kapalı en az kaç top çekersek kesinlikle aynı renkten 2 top çekmiş oluruz?', 4, [2, 3, 6, 12], 'En şanssız durumda ilk 3 top farklı renkte gelir (kırmızı, mavi, yeşil). 4. top bu renklerden birine mutlaka eşit olur.'],
    ['Saat 2:00’de başlayan bir film 90 dakika sürüyor. Film saat kaçta biter?', '3:30', ['3:00', '4:30', '2:90', '4:00'], '90 dakika = 1 saat 30 dakika. 2:00 + 1 saat = 3:00, + 30 dakika = 3:30.'],
  ];
  P.forEach(([t, a, w, e], i) => { const { opts, ans } = mk(a, w); Q({ id: 'g-prob' + i, cat: 'sayisal', topic: 'Problem', text: `<p>${t}</p>`, opts, ans, exp: e }); });

  // --- Meyve eşitlikleri
  const F = ['🍎', '🍌', '🍓', '🍐', '🍊', '🍇'];
  for (let i = 0; i < 4; i++) {
    const [x, y] = shuf(F).slice(0, 2), a = ri(2, 6), b = ri(1, 7);
    let lines, ask, val, e;
    if (i % 2 === 0) { lines = [`${x} + ${x} = ${2 * a}`, `${x} + ${y} = ${a + b}`]; ask = y; val = b; e = `${x} + ${x} = ${2 * a} ise bir ${x} = ${a}. ${a} + ${y} = ${a + b} ise ${y} = ${b}.`; }
    else { lines = [`${x} + ${x} + ${x} = ${3 * a}`, `${x} + ${y} + ${y} = ${a + 2 * b}`]; ask = y; val = b; e = `Üç ${x} = ${3 * a} ise bir ${x} = ${a}. ${a} + ${y} + ${y} = ${a + 2 * b} ise iki ${y} = ${2 * b}, bir ${y} = ${b}.`; }
    const { opts, ans } = mk(val, [val + 1, val - 1, a, val + 2, a + b].filter(v => v >= 0));
    Q({ id: 'g-meyve' + i, cat: 'sayisal', topic: 'Şekil – Sayı', text: `<p class="big center">${lines.join('<br>')}</p>`, q: `Buna göre bir ${ask} kaçtır?`, opts, ans, exp: e });
  }

  // --- Küp sayma (yükseklik haritası; arkası önünden alçak değil → tüm üst yüzler görünür, en az = toplam)
  const iso = (hm, col) => {
    const A = 15, B = 8.5, H = 17, R = hm.length, C = hm[0].length;
    const P = (r, c, z) => [(c - r) * A, (c + r) * B - z * H];
    const items = [];
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) for (let z = 0; z < hm[r][c]; z++) items.push([r, c, z]);
    items.sort((p, q) => (p[0] + p[1]) - (q[0] + q[1]) || p[2] - q[2]);
    let s = '', xs = [], ys = [];
    const poly = (pts, f) => { pts.forEach(([x, y]) => { xs.push(x); ys.push(y); }); return `<polygon points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${f}" stroke="#333" stroke-width="1.2" stroke-linejoin="round"/>`; };
    items.forEach(([r, c, z]) => {
      s += poly([P(r, c, z + 1), P(r, c + 1, z + 1), P(r + 1, c + 1, z + 1), P(r + 1, c, z + 1)], col[0]);
      s += poly([P(r + 1, c, z), P(r + 1, c + 1, z), P(r + 1, c + 1, z + 1), P(r + 1, c, z + 1)], col[1]);
      s += poly([P(r, c + 1, z), P(r + 1, c + 1, z), P(r + 1, c + 1, z + 1), P(r, c + 1, z + 1)], col[2]);
    });
    const x0 = Math.min(...xs) - 4, y0 = Math.min(...ys) - 4, w = Math.max(...xs) - x0 + 4, h = Math.max(...ys) - y0 + 4;
    return `<svg class="fig mid" viewBox="${x0.toFixed(1)} ${y0.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
  };
  const cols = [['#e9ecef', '#adb5bd', '#ced4da'], ['#d0ebff', '#74c0fc', '#a5d8ff'], ['#ffe8cc', '#ffa94d', '#ffc078'], ['#d3f9d8', '#69db7c', '#8ce99a'], ['#f3d9fa', '#da77f2', '#e599f7']];
  [[[3, 2, 1], [2, 1, 0]], [[2, 2, 1], [2, 1, 1], [1, 0, 0]], [[4, 3, 1], [2, 1, 0]], [[3, 2, 2, 1], [2, 1, 0, 0]], [[3, 3, 2], [3, 2, 1], [2, 1, 1]]].forEach((hm, i) => {
    const sum = hm.flat().reduce((a, b) => a + b, 0), tops = hm.flat().filter(v => v > 0).length;
    const { opts, ans } = mk(sum, [sum - 1, sum + 1, sum - 2, tops, sum + 2]);
    Q({ id: 'g-kup' + i, cat: 'sayisal', topic: 'Küp Sayma', fig: iso(hm, cols[i]), q: 'Birim küplerden oluşan bu yapıda <u>en az</u> kaç birim küp vardır?', opts, ans,
      exp: 'Her sütunda üst üste kaç küp olduğunu sayıp toplayalım (havada küp olamayacağı için üstteki küplerin altı doludur): ' + hm.map(r => r.filter(v => v).join(' + ')).join(' + ') + ` = ${sum}.` });
  });

  // --- Şifre (harf → rakam)
  [['KALEM', 'MELEK'], ['ARMUT', 'MART'], ['TAVUK', 'KUTU']].forEach(([w1, w2], i) => {
    const digits = shuf([1, 2, 3, 4, 5, 6, 7, 8, 9]), map = {};
    [...new Set(w1)].forEach((ch, k) => map[ch] = digits[k]);
    const code = w => [...w].map(ch => map[ch]).join('');
    const c = code(w2), rev = [...c].reverse().join('');
    const sw = c.length > 2 ? c[1] + c[0] + c.slice(2) : rev;
    const alt = c.slice(0, -1) + digits[7];
    const { opts, ans } = mk(c, [rev, sw, alt, c.slice(1) + c[0]]);
    Q({ id: 'g-sifre' + i, cat: 'sayisal', topic: 'Şifreleme', text: `<p class="big center">${w1} = ${code(w1)}</p>`, q: `Her harf bir rakamla gösterildiğine göre <b>${w2}</b> sözcüğü nasıl yazılır?`, opts, ans,
      exp: [...new Set(w2)].map(ch => `${ch} = ${map[ch]}`).join(', ') + `. O hâlde ${w2} = ${c}.` });
  });

  // ======================================================================
  // 3) ÖZGÜN SORULAR — ŞEKİL
  // ======================================================================
  const key = cells => cells.map(([r, c]) => r + '.' + c).sort().join('|');
  const gridSvg = (R, C, cells, opt = {}) => {
    const u = opt.u || 18, ox = (100 - C * u) / 2, oy = (100 - R * u) / 2; let s = '';
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { const on = cells.some(([a, b]) => a === r && b === c); s += `<rect x="${ox + c * u}" y="${oy + r * u}" width="${u}" height="${u}" fill="${on ? (opt.f || '#5b2bd8') : '#fff'}" stroke="#999" stroke-width="1"/>`; }
    if (opt.vline != null) s += `<line x1="${ox + opt.vline * u}" x2="${ox + opt.vline * u}" y1="${oy - 6}" y2="${oy + R * u + 6}" stroke="#e6007e" stroke-width="2.5" stroke-dasharray="5 4"/>`;
    if (opt.hole) opt.hole.forEach(([r, c]) => s += `<circle cx="${ox + c * u + u / 2}" cy="${oy + r * u + u / 2}" r="${u * 0.28}" fill="#333"/>`);
    return s;
  };

  // --- Simetri: kesikli çizgiye göre tamamlama
  for (let i = 0; i < 5; i++) {
    let left;
    do { left = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) if (rnd() < 0.45) left.push([r, c]); } while (left.length < 3 || left.length > 5 || !left.some(([r, c]) => !left.some(([r2, c2]) => r2 === r && c2 === 1 - c)));
    const mirror = left.map(([r, c]) => [r, 3 - c]), copy = left.map(([r, c]) => [r, c + 2]), flip = left.map(([r, c]) => [3 - r, 3 - c]);
    const oneOff = mirror.slice(1).concat([[mirror[0][0], mirror[0][1] === 2 ? 3 : 2]]);
    const full = x => [...left, ...x];
    const vflip = mirror.map(([r, c]) => [3 - r, c]), shift = mirror.map(([r, c]) => [(r + 1) % 4, c]);
    const cands = [copy, flip, oneOff, vflip, shift, copy.map(([r, c]) => [3 - r, c])].map(full).filter(x => key(x) !== key(full(mirror)));
    const all = [full(mirror), ...cands];
    const keys = all.map(key);
    if (new Set(keys).size < 4) continue;
    const { opts, ans } = mk(keys[0], keys.slice(1), k => box(gridSvg(4, 4, all[keys.indexOf(k)], { vline: 2 })));
    Q({ id: 'g-simetri' + i, cat: 'sekil', topic: 'Simetri', fig: svg(100, 100, gridSvg(4, 4, left, { vline: 2 }), 'fig mid'), q: 'Şeklin kesikli çizgiye göre simetriği çizilince aşağıdakilerden hangisi elde edilir?', opts, ans,
      exp: 'Simetri aynadaki görüntü gibidir: çizgiye yakın olan kare karşı tarafta da çizgiye yakın, uzak olan kare uzak olur. Satırlar aynı kalır.' });
  }

  // --- Kâğıt katlama – delme
  for (let i = 0; i < 4; i++) {
    const vertical = i % 2 === 0;
    let holes; do { holes = []; const n = ri(1, 2); while (holes.length < n) { const h = [ri(0, 3), ri(0, 1)]; if (!holes.some(x => x[0] === h[0] && x[1] === h[1])) holes.push(h); } } while (vertical ? false : false);
    // katlanmış kâğıt: dikey katlamada sağ yarım (sütun 2-3) görünür; yatayda alt yarım (satır 2-3)
    const folded = vertical ? holes.map(([r, c]) => [r, c + 2]) : holes.map(([r, c]) => [c + 2, r]);
    const correct = vertical ? [...folded, ...folded.map(([r, c]) => [r, 3 - c])] : [...folded, ...folded.map(([r, c]) => [3 - r, c])];
    const wrongA = folded, wrongB = vertical ? [...folded, ...folded.map(([r, c]) => [r, c - 2])] : [...folded, ...folded.map(([r, c]) => [r - 2, c])];
    const wrongC = vertical ? [...folded, ...folded.map(([r, c]) => [3 - r, 3 - c])] : [...folded, ...folded.map(([r, c]) => [3 - r, 3 - c])];
    const wrongD = vertical ? [...folded, ...folded.map(([r, c]) => [3 - r, c])] : [...folded, ...folded.map(([r, c]) => [r, 3 - c])];
    const paper = cells => { let s = '<rect x="14" y="14" width="72" height="72" fill="#fff8e1" stroke="#555" stroke-width="2"/>'; cells.forEach(([r, c]) => s += `<circle cx="${14 + c * 18 + 9}" cy="${14 + r * 18 + 9}" r="5" fill="#333"/>`); return s; };
    const cand = [correct, wrongA, wrongB, wrongC, wrongD];
    const keys = cand.map(key);
    const { opts, ans } = mk(keys[0], keys.slice(1), k => box(paper(cand[keys.indexOf(k)])));
    let fs = vertical ? '<rect x="14" y="14" width="72" height="72" fill="none" stroke="#bbb" stroke-dasharray="4 3"/><line x1="50" y1="8" x2="50" y2="92" stroke="#e6007e" stroke-width="2.5" stroke-dasharray="5 4"/><rect x="50" y="14" width="36" height="72" fill="#fff8e1" stroke="#555" stroke-width="2"/><path d="M40 6 Q50 -2 60 6" fill="none" stroke="#1c7ed6" stroke-width="2.5"/><polygon points="62,8 56,2 60,10" fill="#1c7ed6"/>'
      : '<rect x="14" y="14" width="72" height="72" fill="none" stroke="#bbb" stroke-dasharray="4 3"/><line x1="8" y1="50" x2="92" y2="50" stroke="#e6007e" stroke-width="2.5" stroke-dasharray="5 4"/><rect x="14" y="50" width="72" height="36" fill="#fff8e1" stroke="#555" stroke-width="2"/><path d="M94 40 Q102 50 94 60" fill="none" stroke="#1c7ed6" stroke-width="2.5"/><polygon points="92,62 98,56 90,58" fill="#1c7ed6"/>';
    folded.forEach(([r, c]) => fs += `<circle cx="${14 + c * 18 + 9}" cy="${14 + r * 18 + 9}" r="5" fill="#333"/>`);
    Q({ id: 'g-katla' + i, cat: 'sekil', topic: 'Katlama – Delme', fig: svg(100, 100, fs, 'fig mid'),
      text: `<p>Kare bir kâğıt kesikli çizgiden ${vertical ? 'soldan sağa' : 'yukarıdan aşağıya'} ikiye katlanıyor ve gösterilen yerlerden delinip tekrar açılıyor.</p>`,
      q: 'Kâğıt açıldığında nasıl görünür?', opts, ans,
      exp: 'Katlanan kâğıtta delik iki kattan birden geçer. Açınca her deliğin, katlama çizgisine göre ayna görüntüsü de oluşur; delikler çizgiye aynı uzaklıktadır.' });
  }

  // --- Döndürme ve "farklı olan"
  const SHAPES = [[[0, 0], [1, 0], [2, 0], [2, 1]], [[0, 1], [1, 1], [2, 1], [2, 0], [0, 2]], [[0, 0], [0, 1], [1, 1], [1, 2], [2, 1]], [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1]], [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0]], [[0, 1], [1, 0], [1, 1], [2, 1], [3, 1]], [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]].map(([r, c]) => [r, c]).slice(0, 4).concat([[1, 1]])];
  const norm = cs => { const mr = Math.min(...cs.map(x => x[0])), mc = Math.min(...cs.map(x => x[1])); return cs.map(([r, c]) => [r - mr, c - mc]); };
  const rot90 = cs => norm(cs.map(([r, c]) => [c, -r]));
  const mir = cs => norm(cs.map(([r, c]) => [r, -c]));
  const rots = cs => { const o = [norm(cs)]; for (let k = 0; k < 3; k++) o.push(rot90(o[o.length - 1])); return o; };
  const poly = (cs, f = '#ffa94d') => { const R = Math.max(...cs.map(x => x[0])) + 1, C = Math.max(...cs.map(x => x[1])) + 1, u = Math.min(18, 80 / Math.max(R, C)), ox = (100 - C * u) / 2, oy = (100 - R * u) / 2; return cs.map(([r, c]) => `<rect x="${ox + c * u}" y="${oy + r * u}" width="${u}" height="${u}" fill="${f}" stroke="#333" stroke-width="2"/>`).join(''); };
  const chiral = SHAPES.filter(s => { const rk = rots(s).map(key); return !rk.includes(key(mir(s))) && new Set(rk).size === 4; });
  chiral.slice(0, 5).forEach((s, i) => {
    const R = rots(s), M = rots(mir(s)), ok = R[ri(1, 3)], wr = shuf(M);
    const all = [ok, ...wr], keys = all.map(key);
    const { opts, ans } = mk(keys[0], keys.slice(1), k => box(poly(all[keys.indexOf(k)])));
    Q({ id: 'g-dondur' + i, cat: 'sekil', topic: 'Döndürme', fig: svg(100, 100, poly(s, '#74c0fc'), 'fig small'), q: 'Yukarıdaki şekil kâğıttan kaldırılmadan döndürülürse aşağıdakilerden hangisi elde edilir?', opts, ans,
      exp: 'Döndürmede şekil masanın üzerinde çevrilir, ters yüz edilmez. Diğer seçenekler şeklin aynadaki (ters çevrilmiş) görüntüsüdür; döndürerek elde edilemez.' });
  });
  chiral.slice(2, 5).forEach((s, i) => {
    const R = rots(s), odd = shuf(rots(mir(s)))[0];
    const all = [odd, R[0], R[1], R[2], R[3]], keys = all.map(key);
    const { opts, ans } = mk(keys[0], keys.slice(1), k => box(poly(all[keys.indexOf(k)], '#b197fc')));
    Q({ id: 'g-farkli' + i, cat: 'sekil', topic: 'Farklı Olan', q: 'Şekillerden üçü aynı şeklin döndürülmüş hâlidir. Hangisi <u>farklıdır</u>?', opts, ans,
      exp: 'Üç seçenek aynı şeklin döndürülmüş hâli. Farklı olan, şeklin aynadaki (ters çevrilmiş) görüntüsüdür; döndürerek ötekilere benzetilemez.' });
  });

  // --- Matrisler
  { // dönen bayrak / anahtar (her sütunda 90° saat yönü)
    const flag = `<line x1="34" y1="18" x2="34" y2="84" ${SW}/><polygon points="34,18 72,30 34,44" fill="#e03131" ${SW}/>`;
    const key2 = `<circle cx="34" cy="50" r="13" fill="#fff" ${SW}/><line x1="47" y1="50" x2="82" y2="50" ${SW}/><line x1="72" y1="50" x2="72" y2="62" ${SW}/><line x1="80" y1="50" x2="80" y2="60" ${SW}/>`;
    const blk = `<rect x="22" y="22" width="56" height="56" fill="#fff" ${SW}/><rect x="22" y="22" width="28" height="28" fill="#1c7ed6"/><circle cx="64" cy="36" r="6" fill="#111"/><rect x="22" y="22" width="56" height="56" fill="none" ${SW}/>`;
    [[flag, key2, blk], [blk, flag, key2]].forEach((rows, i) => {
      const cells = []; rows.forEach(sh => [0, 90, 180].forEach(a => cells.push(rot(a, sh))));
      const last = rows[2];
      const all = { ok: rot(180, last), a: rot(90, last), b: rot(270, last), c: mirror(last) };
      const { opts, ans } = mk('ok', ['a', 'b', 'c'], k => box(all[k]));
      cells[8] = null;
      Q({ id: 'g-matris-don' + i, cat: 'sekil', topic: 'Kurallı Şekiller', fig: matrix(cells), q: MQ, opts, ans,
        exp: 'Her satırda şekil saat yönünde çeyrek tur dönüyor. Üçüncü kutuda şekil başlangıca göre yarım tur dönmüş olmalı.' });
    });
  }
  { // sayı artışı
    const many = (n, sh, f) => { const pos = [[50, 50]], P = { 1: [[50, 50]], 2: [[32, 50], [68, 50]], 3: [[30, 34], [70, 34], [50, 70]], 4: [[32, 32], [68, 32], [32, 68], [68, 68]], 5: [[30, 30], [70, 30], [50, 50], [30, 70], [70, 70]], 6: [[30, 28], [50, 28], [70, 28], [30, 70], [50, 70], [70, 70]] }; return P[n].map(([x, y]) => ic(sh, x, y, n > 4 ? .5 : .7, f)).join(''); };
    [[['circle', '#ffd43b', 1], ['square', '#74c0fc', 2], ['heart', '#ff8787', 3]], [['star', '#ffa94d', 2], ['tri', '#69db7c', 1], ['diamond', '#b197fc', 3]]].forEach((rows, i) => {
      const cells = []; rows.forEach(([sh, f, s]) => [0, 1, 2].forEach(k => cells.push(many(s + k, sh, f))));
      const [sh, f, s] = rows[2], n = s + 2;
      const { opts, ans } = mk(n, [n - 1, n + 1, n - 2].filter(x => x >= 1 && x <= 6).concat([6, 1, 2]).filter(x => x !== n), k => box(many(k, sh, f)));
      cells[8] = null;
      Q({ id: 'g-matris-say' + i, cat: 'sekil', topic: 'Kurallı Şekiller', fig: matrix(cells), q: MQ, opts, ans,
        exp: `Her satırda şekil sayısı birer artıyor. Son satır ${s}, ${s + 1}, ${n} olmalı.` });
    });
  }
  { // Latin kare: her satır ve sütunda her şekil ve her renk bir kez
    [[['circle', 'square', 'tri'], ['#ff6b6b', '#4dabf7', '#ffd43b']], [['star', 'heart', 'diamond'], ['#69db7c', '#da77f2', '#ffa94d']]].forEach(([S, Cl], i) => {
      const cells = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) cells.push(cellIc(S[(r + c) % 3], Cl[(r + 2 * c) % 3], 1.5));
      const sh = S[(2 + 2) % 3], co = Cl[(2 + 4) % 3];
      const keys = [sh + '|' + co, S[(2 + 1) % 3] + '|' + co, sh + '|' + Cl[(2 + 2) % 3], S[(2 + 0) % 3] + '|' + Cl[(2 + 0) % 3], sh + '|' + Cl[(2 + 1) % 3]];
      const { opts, ans } = mk(keys[0], keys.slice(1), k => { const [a, b] = k.split('|'); return box(cellIc(a, b, 1.5)); });
      cells[8] = null;
      Q({ id: 'g-matris-renk' + i, cat: 'sekil', topic: 'Kurallı Şekiller', fig: matrix(cells), q: MQ, opts, ans,
        exp: 'Her satırda ve her sütunda üç şekil ve üç renk birer kez kullanılmış. Son kutuya, o satır ve sütunda eksik kalan şekil ve eksik kalan renk gelir.' });
    });
  }

  // --- Şekil örüntüsü (dizi)
  {
    const row = items => svg(items.length * 70, 70, items.map((it, i) => g(`translate(${i * 70 - 15} -15)`, it == null ? Q2 : it)).join(''), 'fig');
    const Q2 = `<text x="50" y="66" text-anchor="middle" font-size="40" font-weight="700" fill="#e6007e">?</text>`;
    const arr = a => rot(a, `<polygon points="30,44 56,44 56,34 74,50 56,66 56,56 30,56" fill="#4dabf7" ${SW}/>`);
    const A = cellIc('circle', '#ffd43b', 1.2), B = cellIc('square', '#ff6b6b', 1.2), C = cellIc('tri', '#69db7c', 1.2);
    const sets = [
      { seq: [A, B, C, A, B, C, A], ans: B, w: [A, C, cellIc('square', '#4dabf7', 1.2)], e: 'Daire, kare, üçgen sırası tekrar ediyor. Daireden sonra kare gelir.' },
      { seq: [A, A, B, A, A, B, A], ans: A, w: [B, C, cellIc('circle', '#ff6b6b', 1.2)], e: 'İki daire, bir kare sırası tekrar ediyor. Bir daireden sonra ikinci daire gelir.' },
      { seq: [0, 45, 90, 135, 180, 225].map(arr), ans: arr(270), w: [arr(0), arr(180), arr(315)], e: 'Ok her adımda saat yönünde 1/8 tur dönüyor: sağ, sağ-aşağı, aşağı, sol-aşağı, sol, sol-yukarı… Sıradaki ok YUKARIYI gösterir.' },
      { seq: [C, B, B, C, B, B, C], ans: B, w: [C, A, cellIc('tri', '#ff6b6b', 1.2)], e: 'Üçgen, kare, kare sırası tekrar ediyor. Üçgenden sonra kare gelir.' },
    ];
    sets.forEach((o, i) => {
      const all = [o.ans, ...o.w]; const keys = all.map((_, k) => 'k' + k);
      const { opts, ans } = mk('k0', keys.slice(1), k => box(all[+k.slice(1)]));
      Q({ id: 'g-dizi' + i, cat: 'sekil', topic: 'Şekil Örüntüsü', fig: row([...o.seq, null]), q: 'Dizide soru işaretinin yerine hangisi gelmelidir?', opts, ans, exp: o.e });
    });
  }

  // ======================================================================
  // 4) ÖZGÜN SORULAR — SÖZEL
  // ======================================================================
  const S1 = (id, topic, text, q, a, w, e) => { const { opts, ans } = mk(a, w); Q({ id, cat: 'sozel', topic, text, q, opts, ans, exp: e }); };
  const BZ = 'İlişkiye göre soru işaretinin yerine hangisi gelmelidir?';
  [
    ['Kalem – Yazmak', 'Makas – ?', 'Kesmek', ['Kâğıt', 'Dikmek', 'Boyamak'], 'Kalem yazmak için, makas kesmek için kullanılır (araç – iş).'],
    ['Kuş – Yuva', 'Arı – ?', 'Kovan', ['Bal', 'Çiçek', 'Kanat'], 'Kuş yuvada, arı kovanda yaşar.'],
    ['Göz – Görmek', 'Kulak – ?', 'Duymak', ['Konuşmak', 'Koklamak', 'Küpe'], 'Gözle görürüz, kulakla duyarız.'],
    ['Doktor – Hastane', 'Öğretmen – ?', 'Okul', ['Kitap', 'Öğrenci', 'Tahta'], 'Doktor hastanede, öğretmen okulda çalışır.'],
    ['İnek – Buzağı', 'At – ?', 'Tay', ['Kuzu', 'Oğlak', 'Civciv'], 'İneğin yavrusu buzağı, atın yavrusu taydır.'],
    ['Sıcak – Soğuk', 'Uzun – ?', 'Kısa', ['Büyük', 'Geniş', 'Yüksek'], 'Sıcak ile soğuk zıt anlamlıdır; uzunun zıttı kısadır.'],
    ['Ayak – Ayakkabı', 'El – ?', 'Eldiven', ['Parmak', 'Kol', 'Tırnak'], 'Ayakkabı ayağa, eldiven ele giyilir.'],
    ['Süt – İnek', 'Bal – ?', 'Arı', ['Kovan', 'Çiçek', 'Kuş'], 'Sütü inek, balı arı verir (ürün – üretici).'],
    ['Gece – Ay', 'Gündüz – ?', 'Güneş', ['Yıldız', 'Bulut', 'Akşam'], 'Gece gökyüzünde Ay, gündüz Güneş görünür.'],
    ['Tren – Ray', 'Gemi – ?', 'Deniz', ['Kaptan', 'Çapa', 'Yolcu'], 'Tren ray üzerinde, gemi denizde gider (araç – gittiği yol).'],
  ].forEach(([a, b, c, w, e], i) => S1('g-benz' + i, 'Sözel Benzeşim', `<p class="big">${a}<br>${b}</p>`, BZ, c, w, e));
  [
    [['Elma', 'Armut', 'Kiraz'], 'Havuç', 'Elma, armut ve kiraz meyvedir; havuç sebzedir.'],
    [['Kartal', 'Serçe', 'Güvercin'], 'Kelebek', 'Kartal, serçe ve güvercin kuştur; kelebek bir böcektir.'],
    [['Kırmızı', 'Mavi', 'Yeşil'], 'Kare', 'Üçü renk adıdır; kare bir şekildir.'],
    [['Pazartesi', 'Cuma', 'Salı'], 'Ocak', 'Üçü haftanın günüdür; ocak bir aydır.'],
    [['Gemi', 'Kayık', 'Yat'], 'Otomobil', 'Gemi, kayık ve yat suda gider; otomobil karada gider.'],
    [['Uzun – Kısa', 'Büyük – Küçük', 'Hızlı – Yavaş'], 'Güzel – Hoş', 'Diğer çiftler zıt anlamlıdır; güzel ile hoş yakın anlamlıdır.'],
  ].forEach(([same, odd, e], i) => S1('g-fark' + i, 'Farklı Olan', '', 'Hangisi diğerlerinden <u>farklıdır</u>?', odd, same, e));
  [
    ['“Cevap” sözcüğünün eş anlamlısı hangisidir?', 'Yanıt', ['Soru', 'Sınav', 'Ödev'], 'Cevap ile yanıt aynı anlamdadır.'],
    ['“Okul” sözcüğünün eş anlamlısı hangisidir?', 'Mektep', ['Ders', 'Sınıf', 'Kitap'], 'Okulun eski adı mekteptir; aynı anlamdadır.'],
    ['“Kırmızı” sözcüğünün eş anlamlısı hangisidir?', 'Al', ['Pembe', 'Renk', 'Turuncu'], '“Al bayrak” sözündeki al, kırmızı demektir.'],
    ['“Yaşlı” sözcüğünün zıt anlamlısı hangisidir?', 'Genç', ['İhtiyar', 'Büyük', 'Uzun'], 'Yaşlının zıttı gençtir. (İhtiyar eş anlamlısıdır.)'],
    ['“Erken” sözcüğünün zıt anlamlısı hangisidir?', 'Geç', ['Sabah', 'Çabuk', 'Hızlı'], 'Erkenin zıttı geçtir.'],
    ['“Dolu” sözcüğünün zıt anlamlısı hangisidir?', 'Boş', ['Ağır', 'Kalabalık', 'Tam'], 'Dolunun zıttı boştur.'],
  ].forEach(([q, a, w, e], i) => S1('g-anlam' + i, 'Eş / Zıt Anlam', '', q, a, w, e));
  { // alfabetik sıra (Türk alfabesi ile hesaplanır)
    const AB = 'abcçdefgğhıijklmnoöprsştuüvyz';
    const cmp = (x, y) => { x = x.toLocaleLowerCase('tr'); y = y.toLocaleLowerCase('tr'); for (let i = 0; i < Math.min(x.length, y.length); i++) { const d = AB.indexOf(x[i]) - AB.indexOf(y[i]); if (d) return d; } return x.length - y.length; };
    [['Çilek', 'Ceviz', 'Dut', 'Elma'], ['Şeker', 'Sabun', 'Süt', 'Tuz'], ['Ördek', 'Ocak', 'Orman', 'Pamuk']].forEach((ws, i) => {
      const sorted = ws.slice().sort(cmp), pos = i === 1 ? 2 : 0, a = sorted[pos];
      S1('g-alfabe' + i, 'Alfabetik Sıra', `<p class="big center">${shuf(ws).join(' – ')}</p>`, `Bu sözcükler sözlükteki gibi alfabetik sıraya dizilirse <b>${pos + 1}. sırada</b> hangisi olur?`, a, ws.filter(x => x !== a),
        `Alfabetik sıra: ${sorted.join(', ')}. ${pos + 1}. sırada “${a}” vardır.` + (i === 0 ? ' (C harfi Ç’den önce gelir.)' : i === 1 ? ' (S harfi Ş’den önce gelir.)' : ' (O harfi Ö’den önce gelir.)'));
    });
  }
  [
    ['Ece, Can’dan uzundur. Can, Ada’dan uzundur.', 'En kısa kimdir?', 'Ada', ['Can', 'Ece', 'Hepsi eşit'], 'Uzundan kısaya: Ece, Can, Ada. En kısa Ada’dır.'],
    ['Üç kardeşten Mert, Selin’den büyüktür. Selin de Efe’den büyüktür.', 'En büyük kardeş kimdir?', 'Mert', ['Selin', 'Efe', 'Bilinemez'], 'Büyükten küçüğe: Mert, Selin, Efe.'],
    ['Bir sırada Zeynep, Arda’nın hemen önündedir. Arda da Kaan’ın hemen önündedir. Sırada başka kimse yoktur.', 'Sıranın en sonunda kim vardır?', 'Kaan', ['Zeynep', 'Arda', 'Bilinemez'], 'Sıra: Zeynep – Arda – Kaan. En sonda Kaan vardır.'],
    ['Bugün çarşamba.', '3 gün sonra hangi gün olur?', 'Cumartesi', ['Cuma', 'Pazar', 'Perşembe'], 'Çarşamba → perşembe (1) → cuma (2) → cumartesi (3).'],
    ['Dünden önceki gün pazartesiydi.', 'Yarın hangi gündür?', 'Perşembe', ['Çarşamba', 'Cuma', 'Salı'], 'Dünden önceki gün pazartesi ise dün salı, bugün çarşamba, yarın perşembedir.'],
  ].forEach(([t, q, a, w, e], i) => S1('g-mantik' + i, 'Mantık', `<p>${t}</p>`, q, a, w, e));
})();
