// =====================================================================
//  REKLAM AYARLARI — reklam ağından aldığın kodları/linkleri buraya yapıştır.
//  Boş bırakılan alanlar görünmez; site reklamsız da sorunsuz çalışır.
// =====================================================================
const ADS_CONFIG = {
  // Banner kodları (Adsterra, Monetag vb. "HTML/JS" banner kodunu olduğu gibi yapıştır).
  // w/h: ağda seçtiğin banner boyutu.
  bottom: { w: 320, h: 50, html: `` },      // tüm ekranların altında şerit (mobil/tablet)
  bottomWide: { w: 728, h: 90, html: `` },  // geniş ekranda alt şerit (boşsa "bottom" kullanılır)
  side: { w: 160, h: 600, html: `` },       // geniş ekranda sol ve sağ boşluk
  result: { w: 300, h: 250, html: `` },     // test sonu ekranı

  // Testten önce açılan reklam arası.
  // 1) Video reklam: ağın verdiği VAST etiketi linki (https://...). Doluysa video oynatılır.
  vastTag: ``,
  // 2) Video yoksa/oynamazsa gösterilecek tam ekran banner kodu (ör. 300x250).
  interstitial: { w: 300, h: 250, html: `` },
  interstitialSeconds: 5,     // "Geç" düğmesi kaç saniye sonra açılsın
  interstitialEveryTest: true // her test başlamadan önce
};

// ---------------------------------------------------------------------
(function () {
  const C = ADS_CONFIG;
  const has = s => s && s.html && s.html.trim();
  const anyAd = has(C.bottom) || has(C.bottomWide) || has(C.side) || has(C.result) || has(C.interstitial) || (C.vastTag || '').trim();
  window.ADS = { enabled: !!anyAd };

  // Reklam kodunu kendi iframe'i içinde çalıştır (document.write kullanan kodlar da çalışır, sayfayı bozmaz)
  function frame(slot, cls) {
    const f = document.createElement('iframe');
    f.className = 'adframe ' + (cls || '');
    f.width = slot.w; f.height = slot.h; f.setAttribute('scrolling', 'no'); f.setAttribute('frameborder', '0');
    f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox');
    f.srcdoc = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;height:100%;overflow:hidden;background:transparent}</style></head><body>${slot.html}</body></html>`;
    return f;
  }
  function wrap(id, slot, cls) {
    const d = document.createElement('div'); d.id = id; d.className = 'adslot ' + cls;
    d.innerHTML = '<span class="adlbl">Reklam</span>'; d.appendChild(frame(slot)); return d;
  }

  const css = `
    .adslot{text-align:center;position:relative}
    .adlbl{display:block;font:11px sans-serif;color:#999;margin-bottom:2px}
    .adframe{border:0;max-width:100%;display:inline-block;background:transparent}
    #adBottom{position:fixed;left:0;right:0;bottom:0;background:rgba(255,255,255,.96);box-shadow:0 -2px 10px rgba(0,0,0,.08);padding:3px 0 4px;z-index:50}
    body.has-adbottom{padding-bottom:var(--adh,80px)}
    .adside{position:fixed;top:90px;z-index:40}
    #adLeft{left:8px} #adRight{right:8px}
    @media (max-width:1339px){.adside{display:none}}
    #adResult{margin:18px auto 6px}
    #adGate{position:fixed;inset:0;background:rgba(20,10,50,.92);z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-family:inherit}
    #adGate .gbox{background:#000;border-radius:14px;overflow:hidden;position:relative;width:min(92vw,640px);aspect-ratio:16/9;display:flex;align-items:center;justify-content:center}
    #adGate .gbox.banner{background:#fff;width:auto;aspect-ratio:auto;padding:10px}
    #adGate video{width:100%;height:100%}
    #adGate .gtop{font-size:16px;opacity:.8;margin-bottom:10px}
    #adGate button{margin-top:18px;font-size:22px;font-weight:800;border-radius:16px;padding:14px 30px;background:#5b2bd8;color:#fff;border:0}
    #adGate button:disabled{background:#555;color:#ccc}
    #adConsent{position:fixed;left:12px;right:12px;bottom:12px;z-index:120;background:#fff;border-radius:16px;box-shadow:0 6px 24px rgba(0,0,0,.25);padding:14px 16px;font:15px/1.4 sans-serif;display:flex;gap:12px;align-items:center;max-width:720px;margin:0 auto}
    #adConsent button{background:#5b2bd8;color:#fff;border:0;border-radius:12px;padding:10px 18px;font-weight:700;font-size:16px}`;

  function mount() {
    if (!anyAd) return;
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    // Alt şerit
    const wide = window.innerWidth >= 760 && has(C.bottomWide) ? C.bottomWide : (has(C.bottom) ? C.bottom : (has(C.bottomWide) ? C.bottomWide : null));
    if (wide) { document.body.appendChild(wrap('adBottom', wide, '')); document.body.classList.add('has-adbottom'); document.body.style.setProperty('--adh', (wide.h + 28) + 'px'); }
    // Yan boşluklar
    if (has(C.side)) { document.body.appendChild(wrap('adLeft', C.side, 'adside')); document.body.appendChild(wrap('adRight', C.side, 'adside')); }
    // Çerez bildirimi
    if (!localStorage.getItem('bilsem2.adconsent')) {
      const c = document.createElement('div'); c.id = 'adConsent';
      c.innerHTML = '<span>Bu site ücretsizdir ve reklam gösterir. Reklam ağları çerez kullanabilir.</span><button>Tamam</button>';
      c.querySelector('button').onclick = () => { localStorage.setItem('bilsem2.adconsent', '1'); c.remove(); };
      document.body.appendChild(c);
    }
  }

  // Sonuç ekranına reklam
  ADS.result = function (container) {
    if (!has(C.result) || !container) return;
    const w = wrap('adResult', C.result, ''), card = container.querySelector('.card');
    card ? container.insertBefore(w, card) : container.appendChild(w);
  };

  // Testten önce reklam arası; bitince done() çağrılır
  ADS.gate = function (done) {
    const useVideo = (C.vastTag || '').trim(), useBanner = has(C.interstitial);
    if (!C.interstitialEveryTest || (!useVideo && !useBanner)) return done();
    const g = document.createElement('div'); g.id = 'adGate';
    g.innerHTML = '<div class="gtop">Reklam · test birazdan başlıyor</div><div class="gbox"></div><button disabled>⏳</button>';
    document.body.appendChild(g);
    const box = g.querySelector('.gbox'), btn = g.querySelector('button');
    let finished = false, sec = C.interstitialSeconds || 5;
    const close = () => { if (finished) return; finished = true; clearInterval(t); try { mgr && mgr.destroy(); } catch (e) { } g.remove(); done(); };
    const t = setInterval(() => { sec--; if (sec > 0) btn.textContent = '⏳ ' + sec; else { btn.disabled = false; btn.textContent = 'Teste Başla ➜'; } }, 1000);
    btn.textContent = '⏳ ' + sec; btn.onclick = close;
    let mgr = null;
    const banner = () => { if (!useBanner) { box.style.display = 'none'; return; } box.innerHTML = ''; box.className = 'gbox banner'; box.appendChild(frame(C.interstitial)); };
    if (!useVideo) return banner();
    // Google IMA SDK ile VAST video
    const run = () => {
      try {
        const ima = google.ima; box.innerHTML = '<video playsinline muted></video><div class="imac" style="position:absolute;inset:0"></div>';
        const video = box.querySelector('video'), adc = new ima.AdDisplayContainer(box.querySelector('.imac'), video);
        adc.initialize();
        const loader = new ima.AdsLoader(adc);
        loader.addEventListener(ima.AdsManagerLoadedEvent.Type.ADS_MANAGER_LOADED, e => {
          mgr = e.getAdsManager(video);
          mgr.addEventListener(ima.AdEvent.Type.ALL_ADS_COMPLETED, () => { btn.disabled = false; btn.textContent = 'Teste Başla ➜'; });
          mgr.addEventListener(ima.AdErrorEvent.Type.AD_ERROR, banner);
          const r = box.getBoundingClientRect(); mgr.init(r.width, r.height, ima.ViewMode.NORMAL); mgr.start();
        });
        loader.addEventListener(ima.AdErrorEvent.Type.AD_ERROR, banner);
        const req = new ima.AdsRequest(); req.adTagUrl = useVideo; req.setAdWillPlayMuted(true);
        const r = box.getBoundingClientRect(); req.linearAdSlotWidth = r.width; req.linearAdSlotHeight = r.height;
        loader.requestAds(req);
      } catch (e) { banner(); }
    };
    if (window.google && google.ima) run();
    else { const s = document.createElement('script'); s.src = 'https://imasdk.googleapis.com/js/sdkloader/ima3.js'; s.onload = run; s.onerror = banner; document.head.appendChild(s); }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
