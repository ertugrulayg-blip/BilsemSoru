// BİLSEM 2. sınıf soru bankası — kendi formatımız (metin + SVG). ans: 0=A,1=B,...
// Kaynaklar: MEB 22 Mart 2015 2. sınıf BİLSEM sınavı (resmi cevap anahtarı),
// "BİLSEM Sınavı Çıkmış Sorular" derlemesi, Editör Yayınevi 2. sınıf BİLSEM konu anlatımlı örnekleri.

// ---------- SVG yardımcıları ----------
const SW = 'stroke="#222" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const svg = (w, h, inner, cls = 'fig') => `<svg class="${cls}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
const g = (t, inner) => `<g transform="${t}">${inner}</g>`;
const rot = (a, inner) => g(`rotate(${a} 50 50)`, inner);
const mirror = inner => g('translate(100 0) scale(-1 1)', inner);
const flipV = inner => g('translate(0 100) scale(1 -1)', inner);
const Q = `<text x="50" y="66" text-anchor="middle" font-size="44" font-weight="700" fill="#e6007e">?</text>`;

function starPts(cx, cy, R, r, n = 5) {
  let p = [];
  for (let i = 0; i < n * 2; i++) {
    const a = -Math.PI / 2 + i * Math.PI / n, rr = i % 2 ? r : R;
    p.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1));
  }
  return p.join(' ');
}

// Simgeler: merkez (0,0), yaklaşık ±20 birim
const ICONS = {
  tri: f => `<polygon points="0,-18 19,15 -19,15" fill="${f}" ${SW}/>`,
  tridown: f => `<polygon points="0,18 19,-15 -19,-15" fill="${f}" ${SW}/>`,
  circle: f => `<circle r="17" fill="${f}" ${SW}/>`,
  square: f => `<rect x="-16" y="-16" width="32" height="32" fill="${f}" ${SW}/>`,
  rect: f => `<rect x="-20" y="-10" width="40" height="20" fill="${f}" ${SW}/>`,
  rectv: f => `<rect x="-9" y="-17" width="18" height="34" fill="${f}" ${SW}/>`,
  star: f => `<polygon points="${starPts(0, 0, 20, 8.5)}" fill="${f}" ${SW}/>`,
  heart: f => `<path d="M0 17 C-26 0 -18 -22 0 -8 C18 -22 26 0 0 17Z" fill="${f}" ${SW}/>`,
  arrow: f => `<polygon points="-19,-6 3,-6 3,-15 20,0 3,15 3,6 -19,6" fill="${f}" ${SW}/>`,
  bolt: f => `<polygon points="-5,-19 10,-19 3,-4 13,-4 -9,19 -2,2 -12,2" fill="${f}" ${SW}/>`,
  pac: f => `<path d="M0 0 L0 -17 A17 17 0 1 0 17 0 Z" fill="${f}" ${SW}/>`,
  trap: f => `<polygon points="-10,-15 10,-15 19,15 -19,15" fill="${f}" ${SW}/>`,
  ring: f => `<circle r="17" fill="${f}" ${SW}/><circle r="8" fill="#fff" ${SW}/>`,
  boxdot: f => `<rect x="-16" y="-16" width="32" height="32" fill="${f}" ${SW}/><circle r="8" fill="#fff" ${SW}/>`,
  ellipse: f => `<ellipse rx="21" ry="10" fill="${f}" ${SW}/>`,
  diamond: f => `<polygon points="0,-20 20,0 0,20 -20,0" fill="${f}" ${SW}/>`,
  pent: f => `<polygon points="${starPts(0, 2, 18, 18, 5).split(' ').filter((_, i) => i % 2 === 0).join(' ')}" fill="${f}" ${SW}/>`,
  hex: f => `<polygon points="-18,0 -9,-16 9,-16 18,0 9,16 -9,16" fill="${f}" ${SW}/>`,
  clover: f => `<g fill="${f}" ${SW}><circle cx="0" cy="-9" r="8"/><circle cx="9" cy="0" r="8"/><circle cx="0" cy="9" r="8"/><circle cx="-9" cy="0" r="8"/></g><rect x="-8" y="-8" width="16" height="16" fill="${f}"/>`,
  star4: f => `<polygon points="${starPts(0, 0, 21, 6, 4)}" fill="${f}" ${SW}/>`,
};
const ic = (name, x, y, s = 1, f = '#fff') => g(`translate(${x} ${y}) scale(${s})`, ICONS[name](f));
// tek simge içeren kutucuk (100x100)
const cellIc = (name, f = '#fff', s = 1.5) => ic(name, 50, 50, s, f);

// 3x3 matris; cells: 9 eleman (inner svg 0..100), sonuncusu null => "?"
function matrix(cells, n = 3) {
  let s = '';
  cells.forEach((c, i) => {
    const x = (i % n) * 100, y = Math.floor(i / n) * 100;
    s += `<rect x="${x}" y="${y}" width="100" height="100" fill="#fff" stroke="#c2185b" stroke-width="2"/>`;
    s += g(`translate(${x} ${y})`, c == null ? Q : c);
  });
  return svg(n * 100, Math.ceil(cells.length / n) * 100, s, 'fig matrix');
}
const box = inner => svg(100, 100, inner, 'opt-svg');

// ---------- SORULAR ----------
const QUESTIONS = [];
const add = q => QUESTIONS.push(q);
const MEB = 'MEB 2015 BİLSEM Sınavı';
const CIK = 'BİLSEM Çıkmış Soru';
const EDT = 'Editör BİLSEM Kitabı';

// ===== MEB 2015 — TÜRKÇE =====
add({ id: 'm-t1', set: 'meb', cat: 'sozel', src: MEB + ' · Türkçe 1',
  q: 'Marangoz – testere arasındaki anlam ilişkisinin benzeri aşağıdakilerin hangisinde <u>yoktur</u>?',
  opts: ['Doktor – hastane', 'Kuaför – tarak', 'Terzi – makas', 'Kasap – satır'], ans: 0,
  exp: 'Marangozun kullandığı ALET testeredir. Kuaför–tarak, terzi–makas, kasap–satır da meslek–alet ilişkisidir. Hastane ise alet değil, doktorun çalıştığı YERDİR.' });
add({ id: 'm-t2', set: 'meb', cat: 'sozel', src: MEB + ' · Türkçe 2',
  text: '<p class="big uw"><span><u>İki</u><i>1</i></span> kardeşten <span><u>en</u><i>2</i></span> <span><u>küçüğü</u><i>3</i></span> <span><u>benim</u><i>4</i></span>.</p>',
  q: 'Bu cümledeki numaralanmış altı çizili kelimelerden hangisi gereksiz kullanılmıştır?',
  opts: ['1', '2', '3', '4'], ans: 1,
  exp: 'İki kişi arasında karşılaştırma yaparken "en" kullanılmaz. "İki kardeşten küçüğü benim." demek yeterlidir.' });
add({ id: 'm-t3', set: 'meb', cat: 'sozel', src: MEB + ' · Türkçe 3',
  text: '<p class="poem">Güzel ağacım!<br>Sen kuruduğun zaman<br>Biz de inşallah<br>Başka mahalleye taşınmış oluruz.</p>',
  q: 'Bu dörtlükte çocuğun ağacın kuruduğunu görmek <u>istemeyişinin</u> nedeni aşağıdakilerden hangisidir?',
  opts: ['Ağacını çok sevmesi', 'Ağacın kesileceğini bilmesi', 'Başka ağaçları sevmek istemesi', 'Başka mahalleye taşınmak istemesi'], ans: 0,
  exp: 'Çocuk "Güzel ağacım!" diye sesleniyor; ağacını çok sevdiği için onun kuruduğunu görmeye dayanamaz.' });
add({ id: 'm-t4', set: 'meb', cat: 'sozel', src: MEB + ' · Türkçe 4',
  text: '<ol class="nl"><li>İnsanların grip olması çok doğal, diyenler varsa yanılıyorlar.</li><li>Hava soğudu şimdi.</li><li>Soğuk havada insanlar kapalı ortamlarda kaldığı için mikrop alışverişi çoğalıyormuş.</li><li>Soğuklarla gribin doğrudan ilişkisi yokmuş.</li></ol>',
  q: 'Numaralanmış cümlelerin doğru sıralanışı aşağıdakilerin hangisinde verilmiştir?',
  opts: ['1 - 2 - 3 - 4', '2 - 1 - 4 - 3', '2 - 3 - 4 - 1', '1 - 2 - 4 - 3'], ans: 1,
  exp: 'Önce durum anlatılır (2: Hava soğudu), sonra yanlış düşünce (1), sonra doğrusu (4) ve nedeni (3) gelir: 2-1-4-3.' });
add({ id: 'm-t5', set: 'meb', cat: 'sozel', src: MEB + ' · Türkçe 5',
  text: '<p>Birdirbir oyunu farklı şekillerde oynanabilir. Oyunun temel kuralları olsa da değişik ülkelerde farklı adları ve kuralları vardır.</p>',
  q: 'Bu bilgilere göre, birdirbir oyunuyla ilgili aşağıdakilerden hangisi <u>çıkarılamaz</u>?',
  opts: ['Oyun değişik biçimlerde oynanabilir.', 'Ülkelere göre kuralları değişebilir.', 'Ülkemizde bu oyun oynanmaz.', 'Oyunun yalnız bir adı yoktur.'], ans: 2,
  exp: 'Metinde ülkemizde oynanmadığına dair hiçbir bilgi yok. Diğer üçü metinde söyleniyor.' });
add({ id: 'm-t6', set: 'meb', cat: 'sozel', src: MEB + ' · Türkçe 6',
  text: '<p>(1) Suna, bal arıları hakkında bilgi toplamaya başlar ve bal arılarıyla ilgili şu bilgilere ulaşır. (2) Bal arıları toplu hâlde yaşayan canlılardır. (3) Kovanda yaşamın devamını sağlamak için hep birlikte çalışırlar. (4) Bal arıları uçan hayvanlar içinde en tatlı olanlardır.</p>',
  q: 'Buna göre, numaralanmış cümlelerin hangisinde Suna’nın görüşüne yer verilmiştir?',
  opts: ['1', '2', '3', '4'], ans: 3,
  exp: '"En tatlı olanlardır" kişiden kişiye değişen bir düşüncedir, yani görüştür. Diğerleri bilgi (gerçek) cümleleridir.' });
add({ id: 'm-t7', set: 'meb', cat: 'sozel', src: MEB + ' · Türkçe 7',
  fig: (() => {
    const d = [['Pzt', 25], ['Salı', 35], ['Çar', 40], ['Per', 20], ['Cuma', 30]];
    let s = '<text x="8" y="16" font-size="13">Sayfa sayısı</text>';
    for (let v = 0; v <= 45; v += 5) { const y = 230 - v * 4.4; s += `<line x1="40" x2="380" y1="${y}" y2="${y}" stroke="#bbb"/><text x="34" y="${y + 4}" font-size="11" text-anchor="end">${v}</text>`; }
    d.forEach(([n, v], i) => { const x = 60 + i * 66; s += `<rect x="${x}" y="${230 - v * 4.4}" width="34" height="${v * 4.4}" fill="#333"/><text x="${x + 17}" y="248" font-size="12" text-anchor="middle">${n}</text>`; });
    return svg(390, 256, s);
  })(),
  text: '<p>Bu grafik, Fatih’in beş gün boyunca okuduğu kitap sayfasını göstermektedir.</p>',
  q: 'Buna göre, grafikle ilgili aşağıdakilerden hangisi doğrudur?',
  opts: ['Pazartesi günü diğer günlerden daha az kitap okumuştur.', 'Günler ilerledikçe okuduğu sayfa sayısı artmıştır.', 'Salı ve cuma günleri eşit sayfada kitap okumuştur.', 'En fazla kitabı çarşamba günü okumuştur.'], ans: 3,
  exp: 'Çarşamba 40 sayfa ile en uzun sütundur. Perşembe (20) pazartesiden (25) azdır; salı 35, cuma 30’dur.' });
add({ id: 'm-t8', set: 'meb', cat: 'sozel', src: MEB + ' · Türkçe 8',
  text: '<p>Elif, küçük bir yerleşim yerinde annesi, babası ve iki ablasıyla mutlu yaşamaktadır. Elif’in en önemli özelliği doğayı ve hayvanları sevmesidir. Fareden yılana kadar her bulduğu hayvanı, evde beslemeye çalışır. Kendi yiyeceğini kuşlarla, balıklarla paylaşır.</p>',
  q: 'Bu metinde Elif’le ilgili aşağıdakilerin hangisine <u>değinilmemiştir</u>?',
  opts: ['Paylaşımcılığına', 'Doğa ve hayvan sevgisine', 'En çok sevdiği hayvanlara', 'Birlikte yaşadığı kişilere'], ans: 2,
  exp: 'Metinde Elif’in en çok hangi hayvanı sevdiği yazmıyor. Paylaşımı, hayvan sevgisi ve ailesi anlatılıyor.' });
const HOCA = '<p class="passage">Bir gece Nasreddin Hoca kuyudan su almaya gider. Bakar ki Ay kuyuya düşmüş. Hoca “Kadın, kadın!” diye hanımına seslenir: “Bana çabuk bir kanca getir yoksa Ay boğulup ölecek.” Karısı kancayı getirir. Hoca kancayı kuyuya atar. Çeker, çeker kanca gelmez. Hoca “Galiba Ay’ı tuttum.” der. Kancanın ipi gerilir ve kopar. Sırt üstü düşen Hoca gökyüzünde Ay’ı görür. “Düştük düşmesine ama Ay’ı da kurtardık.” der.</p>';
add({ id: 'm-t9', set: 'meb', cat: 'sozel', src: MEB + ' · Türkçe 9', text: HOCA,
  q: 'Bu metne göre, ilk cevaplanacak soru aşağıdakilerden hangisidir?',
  opts: ['Niçin?', 'Ne zaman?', 'Nerede?', 'Kim?'], ans: 1,
  exp: 'Metin "Bir gece..." diye başlar. İlk öğrendiğimiz şey olayın ne zaman olduğudur.' });
add({ id: 'm-t10', set: 'meb', cat: 'sozel', src: MEB + ' · Türkçe 10', text: HOCA,
  q: 'Bu metinde hangi varlığa insan özelliği kazandırılmıştır?',
  opts: ['Kuyu', 'Su', 'Kanca', 'Ay'], ans: 3,
  exp: 'Hoca, Ay’ın "boğulup öleceğini" söylüyor. Boğulmak ve ölmek canlılara özgüdür; Ay’a insan özelliği verilmiş.' });

// ===== MEB 2015 — MATEMATİK =====
add({ id: 'm-m1', set: 'meb', cat: 'sayisal', src: MEB + ' · Matematik 1',
  text: '<p>Babası Metehan’ı hafta sonu alışveriş merkezine gezmeye götürüyor. Otomobillerini park ederken, arabadan dışarıya baktıklarında otoparkta 6 otomobil ve 3 adet iki tekerlekli motosiklet bulunduğunu görüyorlar. Otoparktan alışveriş katına çıkarken, babasının Metehan’a sorduğu "Otoparkta toplam kaç tekerlek vardı?" sorusunun cevabı aşağıdakilerden hangisidir?</p>',
  opts: ['30', '33', '34', '37'], ans: 2,
  exp: 'Dikkat! Kendi arabalarını da park ettiler: 6 + 1 = 7 otomobil → 7 × 4 = 28 tekerlek. 3 motosiklet → 3 × 2 = 6. Toplam 28 + 6 = 34.' });
add({ id: 'm-m2', set: 'meb', cat: 'sayisal', src: MEB + ' · Matematik 2',
  text: '<p class="big center">2 , 8 , 4 , 10 , 6 , 12 , ?</p>',
  q: 'Yukarıdaki örüntüde soru işareti yerine gelecek sayıyı bulunuz.',
  opts: ['6', '8', '14', '16'], ans: 1,
  exp: 'Atlayarak bakalım: 2, 4, 6, ? (ikişer artıyor) ve 8, 10, 12. Soru işareti ilk diziye düşer: 6’dan sonra 8.' });
add({ id: 'm-m3', set: 'meb', cat: 'sayisal', src: MEB + ' · Matematik 3',
  text: '<p>Ahmet’in annesiyle babasının bugünkü yaşları toplamı 72’dir. Ahmet doğduğunda, annesi ile babasının yaşları toplamı 54 olduğuna göre, Ahmet’in bugünkü yaşı kaçtır?</p>',
  opts: ['27', '18', '9', '6'], ans: 2,
  exp: 'Toplam 72 − 54 = 18 arttı. Bu artış iki kişiye (anne + baba) aittir: 18 ÷ 2 = 9. Ahmet 9 yaşındadır.' });
add({ id: 'm-m4', set: 'meb', cat: 'sayisal', src: MEB + ' · Matematik 4',
  text: '<pre class="islem">  P R\n− R 4\n─────\n  5 9</pre>',
  q: 'Yukarıdaki çıkarma işleminde, her harf farklı bir rakamı gösterdiğine göre, P + R toplamı kaçtır?',
  opts: ['11', '12', '14', '16'], ans: 1,
  exp: 'R4 + 59 = PR olmalı. Birler: 4 + 9 = 13 → R = 3, elde 1. Onlar: R + 5 + 1 = 3 + 6 = 9 → P = 9. Kontrol: 93 − 34 = 59 ✔. P + R = 12.' });
add({ id: 'm-m5', set: 'meb', cat: 'sayisal', src: MEB + ' · Matematik 5',
  text: '<p>Bir yıldaki hafta sayısından, bir gündeki saat sayısı çıkarılırsa elde edilen sonuç, bir haftadaki gün sayısının kaç katı olur?</p>',
  opts: ['4', '5', '6', '7'], ans: 0,
  exp: 'Bir yıl 52 hafta, bir gün 24 saat: 52 − 24 = 28. Bir hafta 7 gün: 28 = 4 × 7.' });
add({ id: 'm-m6', set: 'meb', cat: 'sayisal', src: MEB + ' · Matematik 6',
  text: '<p>Dört arkadaş gittikleri tiyatroda bilet sırasına girmişlerdir:</p><ul><li>Mert ve Kenan arka arkaya değillerdir.</li><li>Buse, Kenan’ın önündedir.</li><li>Esra, sıranın sonundadır.</li></ul>',
  q: 'Sırada bu dört arkadaştan başka kimse olmadığına göre, sıranın en başında kim vardır?',
  opts: ['Buse', 'Mert', 'Esra', 'Kenan'], ans: 1,
  exp: 'Esra 4. sırada. Kalan 3 yerde Buse, Kenan’ın önünde olmalı ve Mert ile Kenan yan yana olmamalı. Tek uygun sıra: Mert – Buse – Kenan – Esra.' });
add({ id: 'm-m7', set: 'meb', cat: 'sayisal', src: MEB + ' · Matematik 7',
  fig: (() => {
    const u = 26; let s = '';
    for (let i = 0; i <= 8; i++) s += `<line x1="${i * u}" x2="${i * u}" y1="0" y2="${10 * u}" stroke="#bbb" stroke-dasharray="5 4"/>`;
    for (let j = 0; j <= 10; j++) s += `<line y1="${j * u}" y2="${j * u}" x1="0" x2="${8 * u}" stroke="#bbb" stroke-dasharray="5 4"/>`;
    const L = 'stroke="#111" stroke-width="3.5" fill="none"';
    s += `<rect x="${u}" y="${u}" width="${6 * u}" height="${8 * u}" ${L}/><rect x="${2 * u}" y="${2 * u}" width="${4 * u}" height="${6 * u}" ${L}/>`;
    s += `<line x1="${4 * u}" x2="${4 * u}" y1="${u}" y2="${9 * u}" ${L}/><line x1="${u}" x2="${7 * u}" y1="${5 * u}" y2="${5 * u}" ${L}/>`;
    return svg(8 * u, 10 * u, s);
  })(),
  q: 'Kareli kâğıt üzerine çizilen yukarıdaki şekilde kaç tane dikdörtgen vardır?',
  opts: ['18', '10', '9', '8'], ans: 0,
  exp: 'Büyük dikdörtgen ortadan dikey ve yatay çizgiyle 4 parçaya bölünmüş: 4 küçük + 2 üst/alt yarım + 2 sol/sağ yarım + 1 bütün = 9. İçteki dikdörtgen de aynı şekilde 9 dikdörtgen verir. 9 + 9 = 18.' });
add({ id: 'm-m8', set: 'meb', cat: 'sayisal', src: MEB + ' · Matematik 8',
  text: '<p>Ayşe’nin tabağında 10 bütün elma, Buket’in tabağında 1 bütün elma vardır.</p>',
  q: 'Aşağıdakilerden hangisi yapılırsa Ayşe ile Buket’in tabaklarındaki elma sayıları eşit olur?',
  opts: ['Ayşe Buket’e 6 elmasının yarısını ve 8 çeyrek elma verirse', 'Ayşe Buket’e 8 çeyrek ve 4 yarım elma verirse', 'Ayşe Buket’e 10 çeyrek ve 3 yarım elma verirse', 'Ayşe Buket’e 8 elmasının yarısını ve 2 çeyrek elma verirse'], ans: 3,
  exp: 'Toplam 11 elma; eşit olması için Ayşe 4 buçuk elma vermeli. D: 8’in yarısı 4 + 2 çeyrek (yarım) = 4 buçuk ✔. A: 3 + 2 = 5, B: 2 + 2 = 4, C: 2 buçuk + 1 buçuk = 4.' });
add({ id: 'm-m9', set: 'meb', cat: 'sayisal', src: MEB + ' · Matematik 9',
  text: '<p>Volkan’ın 9 mavi, 6 sarı, 5 kırmızı topu vardır. Volkan toplarından 8 tanesini arkadaşlarına veriyor.</p>',
  q: 'Aşağıdakilerden hangisi Volkan’ın kalan toplarının sayısı <u>olamaz</u>?',
  opts: ['6 mavi top, 6 sarı top', '4 mavi top, 4 sarı top, 4 kırmızı top', '3 mavi top, 3 sarı top, 6 kırmızı top', '3 mavi top, 6 sarı top, 3 kırmızı top'], ans: 2,
  exp: 'Volkan’ın zaten 5 kırmızı topu var; top verince 6 kırmızı topu olamaz.' });

// ===== MEB 2015 — GENEL YETENEK =====
add({ id: 'm-g1', set: 'meb', cat: 'sekil', src: MEB + ' · Genel Yetenek 1',
  fig: (() => {
    const cols = [
      [['tri', 'arrow', 'heart'], ['heart', 'star', 'rect'], ['tri', 'star', 'arrow'], ['heart', 'arrow', 'circle']],
      [['arrow', 'tri', 'heart'], ['star', 'heart', 'rect'], ['star', 'tri', 'arrow'], ['arrow', 'heart', 'circle']],
      [['arrow', 'star', 'tri'], ['circle', 'star', 'bolt'], ['bolt', 'arrow', 'star'], ['arrow', 'circle', 'pac']],
      [['star', 'arrow', 'tri'], ['star', 'circle', 'bolt'], ['arrow', 'bolt', 'star'], ['circle', 'arrow', 'pac']]];
    let s = '';
    cols.forEach((col, c) => {
      const x = c * 170; s += `<rect x="${x + 2}" y="2" width="166" height="216" fill="#fff" stroke="#333" stroke-width="2"/>`;
      col.forEach(([a, b, r], i) => { const y = 30 + i * 52; s += ic(a, x + 28, y, .8, '#ccc') + ic(b, x + 66, y, .8, '#ccc') + `<text x="${x + 98}" y="${y + 8}" font-size="24" text-anchor="middle">=</text>` + ic(r, x + 135, y, .8, '#ccc'); });
    });
    s += `<text x="10" y="270" font-size="20">Soru:</text>` + ic('star', 90, 263, .9, '#ccc') + ic('tri', 135, 263, .9, '#ccc') + ic('circle', 180, 263, .9, '#ccc') + `<text x="215" y="272" font-size="26">= ?</text>`;
    return svg(682, 290, s);
  })(),
  text: '<p>Tabloda verilen işlemler doğrultusunda soruyu cevaplayınız.</p>',
  q: 'Soru işareti yerine hangi seçenekteki şekil gelmelidir?',
  opts: [box(cellIc('heart', '#ccc')), box(cellIc('bolt', '#ccc')), box(cellIc('pac', '#ccc')), box(cellIc('arrow', '#ccc'))], ans: 2,
  exp: 'Tabloda yıldız + üçgen = ok. Şimdi ok + daire kaldı; tabloda ok + daire = "yenmiş daire" (pacman). Cevap C.' });
add({ id: 'm-g2', set: 'meb', cat: 'sekil', src: MEB + ' · Genel Yetenek 2',
  fig: svg(440, 100, [
    'M62 18 A32 32 0 1 0 62 82 Z',
    'M20 85 Q20 20 80 15 L80 85 Z',
    'M45 25 L75 25 A25 25 0 0 1 75 75 L45 75 A25 25 0 0 1 45 25Z',
    'M50 50 L82 50 A32 32 0 1 1 50 18 Z'].map((d, i) => g(`translate(${i * 110} 0)`, `<path d="${d}" fill="#fff" ${SW}/>`)).join('')),
  q: 'Bu şekillerdeki ortak özellikler, aşağıdakilerin hangisinde bulunmaktadır?',
  opts: [box(`<ellipse cx="50" cy="50" rx="36" ry="26" fill="#fff" ${SW}/>`),
    box(`<polygon points="32,22 68,22 86,78 14,78" fill="#fff" ${SW}/>`),
    box(`<path d="M30 15 L70 15 A15 15 0 0 0 85 30 L85 70 A15 15 0 0 0 70 85 L30 85 A15 15 0 0 0 15 70 L15 30 A15 15 0 0 0 30 15Z" fill="#fff" ${SW}/>`),
    box(`<polygon points="15,15 45,15 45,55 85,55 85,85 15,85" fill="#fff" ${SW}/>`)], ans: 2,
  exp: 'Verilen şekillerin hepsinde hem DÜZ hem EĞRİ kenar var. Elips yalnız eğri, yamuk ve L şekli yalnız düz kenarlıdır. C’de ikisi birden var.' });
add({ id: 'm-g3', set: 'meb', cat: 'sayisal', src: MEB + ' · Genel Yetenek 3',
  text: '<div class="note">Her harf bir sayı ile eşleşiyor. Örneğin R = 3, A = 4, K = 7 ise RAK = 347, KAR = 743, ARK = 437 olur.</div><table class="kod"><tr><th>Sözcükler</th><th>Sayılar (karışık)</th></tr><tr><td>YAS<br>SAY<br>ASA<br>SAS</td><td>353, 835, 535, 538</td></tr></table>',
  q: 'S A Y sözcüğü aşağıdaki sayılardan hangisi ile eşleştirilmiştir?',
  opts: ['353', '835', '535', '538'], ans: 3,
  exp: 'ASA ve SAS’ta baş ve son harf aynı: 353 ve 535. Demek ki S ile A, 3 ve 5. Kalan 835 ve 538’de 8 = Y. SAY "Y" ile biter → 538. (S=5, A=3, Y=8)' });
{
  const sq = k => { let s = ''; [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([x, y], i) => s += `<rect x="${12 + x * 38}" y="${12 + y * 38}" width="38" height="38" fill="${i === k ? '#111' : '#fff'}" ${SW}/>`); return s; };
  const ci = k => { const p = ['M50 50 L50 12 A38 38 0 0 0 12 50Z', 'M50 50 L88 50 A38 38 0 0 0 50 12Z', 'M50 50 L12 50 A38 38 0 0 0 50 88Z', 'M50 50 L50 88 A38 38 0 0 0 88 50Z']; return `<circle cx="50" cy="50" r="38" fill="#fff" ${SW}/><path d="${p[k]}" fill="#111"/><line x1="50" y1="12" x2="50" y2="88" ${SW}/><line x1="12" y1="50" x2="88" y2="50" ${SW}/>`; };
  const di = k => { const c = ['10,50 30,30 50,50 30,70', '50,10 70,30 50,50 30,30', '90,50 70,30 50,50 70,70', '50,90 70,70 50,50 30,70']; return c.map((p, i) => `<polygon points="${p}" fill="${i === k ? '#111' : '#fff'}" ${SW}/>`).join(''); };
  // kare: 0=sol üst,1=sağ üst,3=sağ alt | daire: 0=sol üst,3=sağ alt | baklava: 0=sol,3=alt,2=sağ
  const row = (fs, y) => fs.map((f, i) => g(`translate(${i * 110} ${y})`, f)).join('');
  add({ id: 'm-g4', set: 'meb', cat: 'sekil', src: MEB + ' · Genel Yetenek 4',
    fig: svg(320, 330, row([sq(0), sq(1), sq(3)], 0) + row([ci(0), ci(3), ci(0)], 110) + row([di(0), di(3), Q], 220)),
    q: 'Bu şekiller arasındaki ilişkiye göre, soru işaretinin yerine aşağıdakilerden hangisi gelmelidir?',
    opts: [box(di(2)), box(di(1)), box(di(0)), box(di(3))], ans: 0,
    exp: 'Boyalı parça saat yönünde ilerliyor: karelerde her seferinde 1 adım, dairelerde 2 adım, baklavalarda 3 adım. Baklavada soldan 3 adım → alt, alttan 3 adım → SAĞ.' });
}
add({ id: 'm-g5', set: 'meb', cat: 'sekil', src: MEB + ' · Genel Yetenek 5',
  fig: svg(440, 100, [
    '<line x1="20" y1="20" x2="80" y2="85"/><path d="M30 70 Q45 35 85 30"/>',
    '<line x1="10" y1="35" x2="90" y2="75"/><path d="M40 10 Q65 40 45 55 T60 90"/>',
    '<line x1="35" y1="8" x2="35" y2="92"/><path d="M35 20 Q50 25 50 50 T85 80"/>',
    '<line x1="25" y1="15" x2="60" y2="92"/><line x1="10" y1="40" x2="95" y2="35"/><path d="M30 80 Q45 40 80 30"/>'
  ].map((d, i) => g(`translate(${i * 110} 0)`, `<g fill="none" ${SW}>${d}</g>`)).join('')),
  q: 'Bu şekiller arasındaki ortak özellik aşağıdakilerin hangisinde vardır?',
  opts: [box(`<g fill="none" ${SW}><line x1="20" y1="15" x2="70" y2="90"/><line x1="10" y1="45" x2="90" y2="70"/></g>`),
    box(`<g fill="none" ${SW}><line x1="10" y1="30" x2="90" y2="35"/><path d="M30 15 Q55 30 50 55 T80 85"/></g>`),
    box(`<g fill="none" ${SW}><line x1="10" y1="20" x2="90" y2="50"/><path d="M15 45 Q40 60 45 75 T80 90"/></g>`),
    box(`<g fill="none" ${SW}><path d="M10 30 Q40 30 50 55 T90 80"/><path d="M10 75 Q40 70 55 45 T90 25"/></g>`)], ans: 1,
  exp: 'Her şekilde düz bir çizgi ile eğri bir çizgi birbirine değiyor/kesişiyor. A’da eğri yok, C’de çizgiler değmiyor, D’de düz çizgi yok.' });
{
  const net = cells => { let s = ''; cells.forEach(([r, c]) => s += `<rect x="${8 + c * 21}" y="${18 + r * 21}" width="21" height="21" fill="#fff" stroke="#222" stroke-width="2.5"/>`); return s; };
  const row4 = [[1, 0], [1, 1], [1, 2], [1, 3]];
  add({ id: 'm-g7', set: 'meb', cat: 'sekil', src: MEB + ' · Genel Yetenek 7',
    q: 'Aşağıdakilerden hangisi küpün açılımı <u>değildir</u>?',
    opts: [box(net([...row4, [0, 3], [2, 0]])), box(net([...row4, [0, 3], [2, 1]])), box(net([...row4, [0, 0], [0, 2]])), box(net([...row4, [0, 0], [2, 2]]))], ans: 2,
    exp: 'Dört kare yan yana katlanınca etrafı dolanır. C’de üstteki iki kare katlanınca ikisi de küpün ÜST yüzüne gelir, çakışır; alt yüz açık kalır.' });
}
{
  const grid = pieces => {
    let s = '';
    for (let i = 0; i <= 8; i++) s += `<line x1="${4 + i * 11}" x2="${4 + i * 11}" y1="30" y2="63" stroke="#ccc" stroke-dasharray="3 2" stroke-width="1"/>`;
    for (let j = 0; j <= 3; j++) s += `<line y1="${30 + j * 11}" y2="${30 + j * 11}" x1="4" x2="92" stroke="#ccc" stroke-dasharray="3 2" stroke-width="1"/>`;
    pieces.forEach((p, k) => p.forEach(([r, c]) => s += `<rect x="${4 + (c + k * 4) * 11}" y="${30 + r * 11}" width="11" height="11" fill="${k ? '#9ed2ff' : '#ffd36b'}" stroke="#222" stroke-width="1.5"/>`));
    return box(s);
  };
  add({ id: 'm-g8', set: 'meb', cat: 'sekil', src: MEB + ' · Genel Yetenek 8',
    q: 'Aşağıdakilerin hangisinde, kareli kâğıt üzerine çizilmiş şekillerin tamamı kullanılarak bir kare <u>oluşturulamaz</u>? (Şekiller döndürülebilir.)',
    opts: [grid([[[0, 0], [1, 0], [1, 1], [2, 0], [2, 1], [2, 2]], [[1, 0], [2, 0], [2, 1]]]),
      grid([[[0, 0], [1, 0], [2, 0], [2, 1], [2, 2]], [[1, 0], [1, 1], [2, 1]]]),
      grid([[[0, 0], [0, 1], [1, 1], [2, 0], [2, 1]], [[1, 0], [1, 1], [1, 2], [2, 1]]]),
      grid([[[0, 0], [0, 1], [1, 0], [2, 0]], [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0]]])], ans: 1,
    exp: 'Kareleri sayalım: 3×3 kare için 9 küçük kare gerekir. A: 6+3=9, C: 5+4=9, D: 4+5=9. B: 5+3 = 8 kare — 8 kareden kare yapılamaz.' });
}
add({ id: 'm-g9', set: 'meb', cat: 'sekil', src: MEB + ' · Genel Yetenek 9',
  text: '<p class="letters">A &nbsp;V &nbsp;M &nbsp;Z</p>',
  q: 'Harflerden oluşan bu şekiller arasındaki ortak özellik aşağıdakilerin hangisinde <u>yoktur</u>?',
  opts: ['<span class="letter">L</span>', '<span class="letter">Y</span>', '<span class="letter">K</span>', '<span class="letter">N</span>'], ans: 0,
  exp: 'A, V, M, Z harflerinin hepsinde EĞİK (yatık) çizgi var. Y, K, N’de de eğik çizgi var; L yalnızca dik ve yatay çizgilerden oluşur.' });
{
  const per = []; for (let c = 0; c < 5; c++) per.push([0, c]); for (let r = 1; r < 5; r++) per.push([r, 4]); for (let c = 3; c >= 0; c--) per.push([4, c]); for (let r = 3; r >= 1; r--) per.push([r, 0]);
  const fr = gap => { let s = ''; for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) { const i = per.findIndex(([a, b]) => a === r && b === c); s += `<rect x="${10 + c * 16}" y="${10 + r * 16}" width="16" height="16" fill="${i >= 0 && i !== gap ? '#777' : '#fff'}" stroke="#222" stroke-width="1.5"/>`; } return s; };
  const arrow = x => `<line x1="${x}" y1="50" x2="${x + 18}" y2="50" stroke="#222" stroke-width="2.5"/><polygon points="${x + 22},50 ${x + 14},45 ${x + 14},55" fill="#222"/>`;
  add({ id: 'm-g10', set: 'meb', cat: 'sekil', src: MEB + ' · Genel Yetenek 10',
    fig: svg(500, 100, [5, 7, 10, 14].map((gp, i) => g(`translate(${i * 122} 0)`, fr(gp) + arrow(96))).join('')),
    q: 'Yukarıda verilen şekiller arasındaki ilişkiye göre, bir sonraki şekil aşağıdakilerden hangisi olmalıdır?',
    opts: [box(fr(5)), box(fr(2)), box(fr(4)), box(fr(3))], ans: 3,
    exp: 'Beyaz boşluk kenarda saat yönünde ilerliyor: önce 2, sonra 3, sonra 4 kare. Bir sonraki adımda 5 kare ilerler ve üst sırada sağdan ikinci kareye gelir.' });
}

// ===== ÇIKMIŞ SORULAR — ŞEKİL MATRİSLERİ =====
const MQ = 'Soru işaretinin yerine aşağıdakilerden hangisi gelmelidir?';
{ // 1: her satırda şekil 90° döner
  const dia = `<polygon points="50,14 70,50 30,50" fill="#111" ${SW}/><polygon points="30,50 70,50 50,86" fill="#fff" ${SW}/>`;
  const arr = `<polygon points="22,42 52,42 52,30 78,50 52,70 52,58 22,58" fill="#fff" ${SW}/>`;
  const arch = `<path d="M26 60 A24 24 0 0 1 74 60 L62 60 A12 12 0 0 0 38 60 Z" fill="#fff" ${SW}/>`;
  add({ id: 'c1', cat: 'sekil', src: CIK + ' 1', fig: matrix([dia, rot(90, dia), rot(180, dia), arr, rot(90, arr), rot(180, arr), arch, rot(90, arch), null]), q: MQ,
    opts: [box(rot(90, arch)), box(arch), box(rot(180, arch)), box(rot(270, arch))], ans: 2,
    exp: 'Her satırda şekil saat yönünde çeyrek tur (90°) dönüyor. Kemer önce ∩, sonra ) oldu; bir çeyrek tur daha dönünce ∪ olur.' });
}
{ // 3: sırayla 90° dönme
  const m = `<line x1="12" y1="24" x2="88" y2="24" ${SW}/><line x1="12" y1="32" x2="88" y2="32" ${SW}/><polygon points="20,52 32,42 42,42 30,52 42,62 32,62" fill="#111"/><polygon points="58,52 70,42 80,42 68,52 80,62 70,62" fill="#111"/>`;
  const st = k => rot(k * 90, m);
  add({ id: 'c3', cat: 'sekil', src: CIK + ' 3', fig: matrix([st(0), st(1), st(2), st(3), st(0), st(1), st(2), st(3), null]), q: MQ,
    opts: [box(flipV(m)), box(st(1)), box(st(0)), box(st(3))], ans: 2,
    exp: 'Soldan sağa, satır satır okuyunca şekil her kutuda saat yönünde çeyrek tur dönüyor; 4 kutuda bir başa dönüyor. 9. kutu, 1. ve 5. kutunun aynısıdır.' });
}
{ // 4: dört durum döngüsü
  const dbl = a => rot(a, `<line x1="28" y1="50" x2="72" y2="50" ${SW}/><polygon points="22,50 32,44 32,56" fill="#111"/><polygon points="78,50 68,44 68,56" fill="#111"/>`);
  const D = `<polygon points="50,10 90,50 50,90 10,50" fill="#fff" ${SW}/>`, S = `<rect x="20" y="20" width="60" height="60" fill="#fff" ${SW}/>`;
  const st = [D + dbl(90), S + dbl(45), D + dbl(0), S + dbl(-45)];
  add({ id: 'c4', cat: 'sekil', src: CIK + ' 4', fig: matrix([st[0], st[1], st[2], st[3], st[0], st[1], st[2], st[3], null]), q: MQ,
    opts: [box(st[3]), box(st[2]), box(st[1]), box(st[0])], ans: 3,
    exp: 'Kutular sırayla okunduğunda dört şekil hep aynı sırayla tekrar ediyor: dik oklu baklava, eğik oklu kare, yatay oklu baklava, diğer eğik oklu kare. 9. kutuda dik oklu baklava gelir.' });
}
{ // 6: üçüncü kutu ayna görüntüsü
  const a1 = `<rect x="18" y="38" width="4" height="24" fill="#111"/><rect x="25" y="38" width="4" height="24" fill="#111"/><polygon points="32,38 55,38 55,26 80,50 55,74 55,62 32,62" fill="#111"/>`;
  const a2 = `<polygon points="20,38 52,38 52,26 80,50 52,74 52,62 20,62 30,50" fill="#111"/>`;
  const a3 = `<polygon points="28,28 52,28 74,50 52,72 28,72 50,50" fill="#111"/>`;
  add({ id: 'c6', cat: 'sekil', src: CIK + ' 6', fig: matrix([a1, a1, mirror(a1), a2, a2, mirror(a2), a3, a3, null]), q: MQ,
    opts: [box(a3), box(rot(90, a3)), box(mirror(a3)), box(rot(-90, a3))], ans: 2,
    exp: 'Her satırda ilk iki şekil aynı, üçüncüsü ters (ayna) yönüne bakıyor. Sağa bakan ok başı sola dönmelidir.' });
}
{ // 7: konumlar
  const p = { tl: [10, 10], tr: [68, 10], bl: [10, 68], br: [68, 68] };
  const b = k => `<rect x="${p[k][0]}" y="${p[k][1]}" width="22" height="22" fill="#111"/>`;
  add({ id: 'c7', cat: 'sekil', src: CIK + ' 7', fig: matrix([b('tl'), b('tr'), b('tl'), b('bl'), b('br'), b('bl'), b('tl'), b('tr'), null]), q: MQ,
    opts: [box(b('br')), box(b('tr')), box(b('bl')), box(b('tl'))], ans: 3,
    exp: 'Her satırda kare önce bir köşede, sonra karşı köşede, sonra yine ilk yerinde. 3. satır sol üstte başladığı için sol üstte biter.' });
}
{ // 8: 1. ve 3. sütun aynı, 2. sütun ayna
  const r1 = `<polygon points="14,82 44,82 44,22" fill="#111"/><rect x="54" y="42" width="24" height="24" fill="#111"/>`;
  const r2 = `<polygon points="35,15 50,35 35,55 20,35" fill="#fff" ${SW}/><line x1="44" y1="84" x2="84" y2="38" stroke="#111" stroke-width="9"/>`;
  const r3 = `<polygon points="18,84 18,22 56,22 56,32 28,32 28,84" fill="#fff" ${SW}/>` + ic('hex', 72, 34, .8);
  add({ id: 'c8', cat: 'sekil', src: CIK + ' 8', fig: matrix([r1, mirror(r1), r1, r2, mirror(r2), r2, r3, mirror(r3), null]), q: MQ,
    opts: [box(r3), box(rot(180, r3)), box(`<polygon points="18,84 18,22 56,22 56,32 28,32 28,84" fill="#fff" ${SW}/>` + ic('hex', 50, 72, .8)), box(mirror(r3))], ans: 0,
    exp: 'Her satırda 2. şekil 1. şeklin ayna görüntüsü, 3. şekil ise 1. şeklin aynısı.' });
}
{ // 10
  const sqA = (x, y) => `<rect x="${x}" y="${y}" width="20" height="20" fill="#111"/>`;
  const tr = (x, y, up) => up ? `<polygon points="${x + 11},${y} ${x + 22},${y + 19} ${x},${y + 19}" fill="#fff" ${SW}/>` : `<polygon points="${x},${y} ${x + 22},${y} ${x + 11},${y + 19}" fill="#fff" ${SW}/>`;
  const c1 = (up) => up ? tr(10, 10, 1) + sqA(10, 68) : sqA(10, 10) + tr(10, 68, 0);
  const c2 = (up) => sqA(18, 40) + tr(58, 40, up);
  const c3d = sqA(12, 66) + tr(66, 12, 0), c3u = sqA(12, 12) + tr(66, 66, 1);
  add({ id: 'c10', cat: 'sekil', src: CIK + ' 10', fig: matrix([c1(0), c2(0), c3d, c1(1), c2(1), c3u, c1(0), c2(0), null]), q: MQ,
    opts: [box(tr(66, 12, 0) + sqA(66, 66)), box(tr(66, 12, 1) + sqA(12, 66)), box(c3d), box(tr(12, 12, 0) + sqA(66, 66))], ans: 2,
    exp: '3. satırın ilk iki kutusu 1. satırla aynı. O hâlde son kutu da 1. satırın son kutusu gibi olur: ters üçgen sağ üstte, kare sol altta.' });
}
{ // 11: sayı artışı
  const T = n => { const pos = [[50, 50]], p2 = [[32, 50], [68, 50]], p3 = [[32, 34], [68, 34], [50, 68]]; return [pos, p2, p3][n - 1].map(([x, y]) => ic('tri', x, y, .8, '#111')).join(''); };
  const Dm = n => { const ps = { 2: [[32, 34], [68, 66]], 3: [[30, 34], [70, 34], [50, 68]], 4: [[32, 32], [68, 32], [32, 68], [68, 68]] }; return ps[n].map(([x, y]) => ic('diamond', x, y, .7, '#111')).join(''); };
  const B = n => { let s = ''; const w = 9, gap = 6, tot = n * w + (n - 1) * gap, x0 = 50 - tot / 2; for (let i = 0; i < n; i++) { const h = i % 2 ? 54 : 44, y = i % 2 ? 22 : 30; s += `<rect x="${x0 + i * (w + gap)}" y="${y}" width="${w}" height="${h}" fill="#111"/>`; } return s; };
  add({ id: 'c11', cat: 'sekil', src: CIK + ' 11', fig: matrix([T(1), T(2), T(3), Dm(2), Dm(3), Dm(4), B(3), B(4), null]), q: MQ,
    opts: [box(B(5)), box(B(4)), box(B(3)), box(B(6))], ans: 0,
    exp: 'Her satırda şekil sayısı birer artıyor: 1-2-3, 2-3-4. Son satır 3-4-5 olmalı: 5 çubuk.' });
}
{ // 12: ekleme
  const sqb = `<rect x="30" y="30" width="40" height="40" fill="#fff" ${SW}/><line x1="26" y1="78" x2="74" y2="78" ${SW}/>`;
  const top = `<line x1="26" y1="22" x2="74" y2="22" ${SW}/>`, dash = `<line x1="80" y1="28" x2="80" y2="72" ${SW} stroke-dasharray="6 5"/>`;
  const par = `<polygon points="38,30 78,30 64,70 24,70" fill="#fff" ${SW}/><line x1="20" y1="78" x2="62" y2="78" ${SW}/>`;
  const ptop = `<line x1="40" y1="22" x2="82" y2="22" ${SW}/>`, pdash = `<line x1="86" y1="30" x2="72" y2="70" ${SW} stroke-dasharray="6 5"/>`;
  const win = `<line x1="42" y1="30" x2="42" y2="70" ${SW}/><line x1="30" y1="42" x2="70" y2="42" ${SW}/>`;
  const r3 = sqb + win;
  add({ id: 'c12', cat: 'sekil', src: CIK + ' 12', fig: matrix([sqb, sqb + top, sqb + top + dash, par, par + ptop, par + ptop + pdash, r3, r3 + top, null]), q: MQ,
    opts: [box(r3 + top + `<line x1="80" y1="28" x2="80" y2="72" ${SW}/>`), box(r3 + top), box(r3 + top + dash), box(sqb + top + dash)], ans: 2,
    exp: 'Her satırda önce üste bir çizgi, sonra sağa KESİKLİ bir çizgi ekleniyor. Şeklin içindeki çizgiler de korunmalı: C.' });
}
{ // 16: kesişim
  const s1 = `<rect x="30" y="30" width="40" height="40" fill="#fff" ${SW}/>`;
  const s2 = `<rect x="18" y="30" width="40" height="40" fill="none" ${SW}/><rect x="42" y="30" width="40" height="40" fill="none" ${SW}/>`;
  const s3 = `<rect x="40" y="30" width="20" height="40" fill="#111"/>`;
  const t1 = `<polygon points="50,25 75,75 25,75" fill="#fff" ${SW}/>`;
  const t2 = `<polygon points="38,25 63,75 13,75" fill="none" ${SW}/><polygon points="62,25 87,75 37,75" fill="none" ${SW}/>`;
  const t3 = `<polygon points="37,75 63,75 50,49" fill="#111"/>`;
  const o1 = `<circle cx="50" cy="50" r="22" fill="#fff" ${SW}/>`;
  const o2 = `<circle cx="40" cy="50" r="20" fill="none" ${SW}/><circle cx="60" cy="50" r="20" fill="none" ${SW}/>`;
  add({ id: 'c16', cat: 'sekil', src: CIK + ' 16', fig: matrix([s1, s2, s3, t1, t2, t3, o1, o2, null]), q: MQ,
    opts: [box('<path d="M50 32.7 A20 20 0 0 1 50 67.3 A20 20 0 0 1 50 32.7Z" fill="#111"/>'),
      box('<path d="M50 32.7 A20 20 0 1 0 50 67.3 A20 20 0 0 1 50 32.7Z" fill="#111"/>'),
      box('<path d="M50 32.7 A20 20 0 1 1 50 67.3 A20 20 0 0 0 50 32.7Z" fill="#111"/>'),
      box('<circle cx="40" cy="50" r="20" fill="#111"/><circle cx="60" cy="50" r="20" fill="#111"/>')], ans: 0,
    exp: 'Her satırda 2. kutuda iki şekil üst üste biniyor; 3. kutuda yalnızca ÇAKIŞAN (ortak) kısım siyah olarak kalıyor. İki dairenin ortak kısmı badem şeklindedir.' });
}
{ // 21
  const out = { c: `<circle cx="50" cy="50" r="32" fill="#fff" ${SW}/>`, t: `<polygon points="50,14 86,80 14,80" fill="#fff" ${SW}/>`, s: `<rect x="20" y="20" width="60" height="60" fill="#fff" ${SW}/>` };
  const inn = { t: ic('tri', 50, 56, .55, '#111'), e: `<ellipse cx="50" cy="58" rx="8" ry="11" fill="#111"/>`, s: `<rect x="41" y="49" width="18" height="18" fill="#111"/>` };
  const cl = (o, i) => out[o] + inn[i];
  add({ id: 'c21', cat: 'sekil', src: CIK + ' 21', fig: matrix([cl('c', 't'), cl('t', 't'), cl('s', 't'), cl('c', 'e'), cl('t', 'e'), cl('s', 'e'), cl('c', 's'), cl('t', 's'), null]), q: MQ,
    opts: [box(cl('s', 't')), box(cl('s', 's')), box(cl('s', 'e')), box(cl('c', 'e'))], ans: 1,
    exp: 'Sütunlarda dış şekil aynı (daire, üçgen, kare); satırlarda içteki siyah şekil aynı. 3. sütun kare, 3. satır siyah kare: karenin içinde kare.' });
}
{ // 22: birleştirme
  const fr = { s: `<rect x="18" y="18" width="64" height="64" fill="#fff" ${SW}/>`, d: `<polygon points="50,10 90,50 50,90 10,50" fill="#fff" ${SW}/>`, c: `<circle cx="50" cy="50" r="34" fill="#fff" ${SW}/>` };
  const sm = { s4: ic('star4', 50, 50, 1.2, '#111'), st: ic('star', 50, 52, 1, '#fff'), cl: ic('clover', 50, 50, 1, '#fff') };
  add({ id: 'c22', cat: 'sekil', src: CIK + ' 22', fig: matrix([sm.s4, fr.s, fr.s + sm.s4, sm.st, fr.d, fr.d + sm.st, sm.cl, fr.c, null]), q: MQ,
    opts: [box(fr.c + sm.cl), box(fr.c + `<g fill="#fff" ${SW}>` + [45, 135, 225, 315].map(a => `<ellipse cx="50" cy="38" rx="6" ry="11" transform="rotate(${a} 50 50)"/>`).join('') + '</g>'), box(fr.c + sm.st), box(fr.c + ic('clover', 50, 50, 1, '#111'))], ans: 0,
    exp: 'Her satırda 1. kutudaki küçük şekil, 2. kutudaki büyük şeklin içine olduğu gibi (rengi değişmeden) yerleşiyor. Beyaz yonca dairenin içine girer.' });
}
{ // 24: renk değişimi
  const C = (sh, f, x, y, s) => ic(sh, x, y, s, f);
  add({ id: 'c24', cat: 'sekil', src: CIK + ' 24',
    fig: matrix([C('circle', '#fff', 50, 50, 1.9), C('tri', '#111', 50, 52, 1), C('circle', '#111', 50, 50, 1.9) + C('tri', '#fff', 50, 52, 1),
      C('tridown', '#111', 50, 48, 1.9), C('circle', '#fff', 50, 50, .9), C('tridown', '#fff', 50, 48, 1.9) + C('circle', '#111', 50, 42, .75),
      C('trap', '#fff', 50, 50, 1.9), C('star', '#111', 50, 52, 1), null]), q: MQ,
    opts: [box(C('trap', '#fff', 50, 50, 1.9) + C('star', '#111', 50, 54, .9)), box(rot(180, C('trap', '#111', 50, 50, 1.9)) + C('star', '#fff', 50, 46, .9)),
      box(rot(180, C('trap', '#fff', 50, 50, 1.9)) + C('star', '#111', 50, 46, .9)), box(C('trap', '#111', 50, 50, 1.9) + C('star', '#fff', 50, 54, .9))], ans: 3,
    exp: 'Büyük şeklin içine küçük şekil yerleşiyor ve RENKLER yer değiştiriyor: beyaz olan siyah, siyah olan beyaz oluyor. Beyaz yamuk siyaha, siyah yıldız beyaza döner; yamuğun yönü değişmez.' });
}
{ // 25: yer ve renk
  const big = { a: `<ellipse cx="48" cy="52" rx="26" ry="18" fill="#111"/>`, b: `<rect x="34" y="30" width="28" height="40" fill="#111"/>`, c: `<path d="M28 34 L72 72 A28 28 0 0 1 28 34Z" fill="#111"/>` };
  const sh = {
    rect: f => `<rect x="-6" y="-9" width="12" height="18" fill="${f}" stroke="#111" stroke-width="2.5"/>`, tri: f => `<polygon points="0,-9 9,8 -9,8" fill="${f}" stroke="#111" stroke-width="2.5"/>`,
    L: f => `<polygon points="-9,-9 9,-9 9,-3 -3,-3 -3,9 -9,9" fill="${f}" stroke="#111" stroke-width="2.5"/>`, dot: f => `<circle r="7" fill="${f}" stroke="#111" stroke-width="2.5"/>`,
    arch: f => `<path d="M-10 5 A10 10 0 0 1 10 5 L5 5 A5 5 0 0 0 -5 5Z" fill="${f}" stroke="#111" stroke-width="2.5"/>`, sq: f => `<rect x="-8" y="-8" width="16" height="16" fill="${f}" stroke="#111" stroke-width="2.5"/>`,
    archD: f => `<path d="M-10 -3 A10 10 0 0 0 10 -3 L5 -3 A5 5 0 0 1 -5 -3Z" fill="${f}" stroke="#111" stroke-width="2.5"/>`
  };
  const P = (B, a, af, b, bf) => big[B] + g('translate(18 18)', sh[a](af)) + g('translate(82 82)', sh[b](bf));
  const W = '#fff', K = '#111';
  add({ id: 'c25', cat: 'sekil', src: CIK + ' 25', fig: matrix([P('a', 'rect', W, 'tri', K), P('a', 'tri', K, 'rect', W), P('a', 'tri', W, 'rect', K),
      P('b', 'L', W, 'dot', K), P('b', 'dot', K, 'L', W), P('b', 'dot', W, 'L', K), P('c', 'arch', W, 'sq', K), P('c', 'sq', K, 'arch', W), null]), q: MQ,
    opts: [box(P('c', 'sq', W, 'arch', K)), box(P('c', 'arch', W, 'sq', K)), box(P('c', 'sq', K, 'arch', W)), box(P('c', 'sq', W, 'archD', K))], ans: 0,
    exp: '2. kutuda küçük şekiller yer değiştiriyor; 3. kutuda yerleri aynı kalıp renkleri değişiyor. Son kutuda kare beyaz (sol üstte), kemer siyah (sağ altta) ve kemerin yönü aynı.' });
}

// ===== ÇIKMIŞ SORULAR — SÖZEL =====
const FARK = 'Hangisinde sözcükler arasındaki ilişki diğerlerinden <u>farklıdır</u>?';
add({ id: 'c29', cat: 'sozel', src: CIK + ' 29', q: FARK, opts: ['Çam – Ağaç', 'Güvercin – Kuş', 'Kiraz – Meyve', 'Yaz – Ağustos'], ans: 3,
  exp: 'Çam bir ağaçtır, güvercin bir kuştur, kiraz bir meyvedir (önce örnek, sonra tür). D’de sıra ters: Ağustos, yazın bir ayıdır.' });
add({ id: 'c30', cat: 'sozel', src: CIK + ' 30', q: FARK, opts: ['Komutan – Ordu', 'Mühendis – Mimar', 'Müdür – Okul', 'Yönetmen – Film'], ans: 1,
  exp: 'Komutan orduyu, müdür okulu, yönetmen filmi yönetir. Mühendis ile mimar ise iki ayrı meslektir.' });
add({ id: 'c31', cat: 'sozel', src: CIK + ' 31', q: FARK, opts: ['Ekmek – Un', 'Peynir – Süt', 'Nane – Limon', 'Ayran – Yoğurt'], ans: 2,
  exp: 'Ekmek undan, peynir sütten, ayran yoğurttan yapılır. Nane limondan yapılmaz.' });
add({ id: 'c32', cat: 'sozel', src: CIK + ' 32', q: FARK, opts: ['Başlamak – Bitirmek', 'Açmak – Kapamak', 'Tutmak – Bırakmak', 'Görmek – Bakmak'], ans: 3,
  exp: 'İlk üçü zıt anlamlıdır. Görmek ile bakmak zıt değildir, birbirine yakın anlamlıdır.' });
add({ id: 'c33', cat: 'sozel', src: CIK + ' 33', q: 'Hangisinde ilişki diğerlerinden <u>farklıdır</u>?',
  opts: ['<span class="emo">👨‍✈️ Kaptan ➜ 🚢</span>', '<span class="emo">🧑‍✈️ Pilot ➜ ✈️</span>', '<span class="emo">🧑 Şoför ➜ 🚕</span>', '<span class="emo">👩‍⚕️ Doktor ➜ 🚑</span>'], ans: 3,
  exp: 'Kaptan gemiyi, pilot uçağı, şoför taksiyi KULLANIR (sürer). Doktor ambulansı sürmez.' });
add({ id: 'c35', cat: 'sozel', src: CIK + ' 35', q: 'Hangisinde ilişki diğerlerinden <u>farklıdır</u>?',
  opts: ['<span class="emo">🧤 Eldiven – ☂️ Şemsiye</span>', '<span class="emo">Kazak – 👔 Gömlek</span>', '<span class="emo">👖 Pantolon – 🩳 Şort</span>', '<span class="emo">Bere – 🧢 Şapka</span>'], ans: 0,
  exp: 'Kazak–gömlek, pantolon–şort, bere–şapka aynı yere giyilen kışlık–yazlık eşlerdir. Eldiven ile şemsiye aynı türden eşya değildir.' });
add({ id: 'c36', cat: 'sozel', src: CIK + ' 36', q: 'Hangisinde ilişki diğerlerinden <u>farklıdır</u>?',
  opts: ['<span class="emo">💂 Asker ➜ Ordu</span>', '<span class="emo">Kumanda ➜ 📺 Televizyon</span>', '<span class="emo">🌳 Ağaç ➜ 🌳🌳🌳 Orman</span>', '<span class="emo">🐑 Koyun ➜ 🐑🐑🐑 Sürü</span>'], ans: 1,
  exp: 'Askerler bir araya gelince ordu, ağaçlar orman, koyunlar sürü olur (tek – topluluk). Kumanda ile televizyon böyle değildir.' });
const BENZ = 'İlişkiye göre soru işareti yerine hangisi gelmelidir?';
add({ id: 'c37', cat: 'sozel', src: CIK + ' 37', text: '<p class="big">Ahır – İnek<br>Kümes – ?</p>', q: BENZ, opts: ['At', 'Koyun', 'Keçi', 'Tavuk'], ans: 3, exp: 'İnek ahırda, tavuk kümeste yaşar.' });
add({ id: 'c38', cat: 'sozel', src: CIK + ' 38', text: '<p class="big">Yağmur – Sel<br>Kar – ?</p>', q: BENZ, opts: ['Deprem', 'Çığ', 'Yangın', 'Heyelan'], ans: 1, exp: 'Çok yağmur sele, çok kar çığa neden olabilir.' });
add({ id: 'c39', cat: 'sozel', src: CIK + ' 39', text: '<p class="big">Parmak – Yüzük<br>Kulak – ?</p>', q: BENZ, opts: ['Küpe', 'Zar', 'Kafa', 'Burun'], ans: 0, exp: 'Yüzük parmağa, küpe kulağa takılır.' });
add({ id: 'c40', cat: 'sozel', src: CIK + ' 40', text: '<p class="big">Öğretmen – Sınıf<br>Hakem – ?</p>', q: BENZ, opts: ['Düdük', 'Saha', 'Forma', 'Top'], ans: 1, exp: 'Öğretmen sınıfta, hakem sahada görev yapar (çalıştığı yer).' });

// ===== EDİTÖR KİTABI ÖRNEKLERİ =====
{
  const O = '#f08c00', G = '#2f9e44', P = '#d6336c';
  const sq = c => `<rect x="25" y="25" width="50" height="50" fill="none" stroke="${c}" stroke-width="3"/>`;
  const ci = c => `<circle cx="50" cy="50" r="26" fill="none" stroke="${c}" stroke-width="3"/>`;
  const tr = c => `<polygon points="50,20 80,78 20,78" fill="none" stroke="${c}" stroke-width="3"/>`;
  const sqS = c => `<rect x="32" y="34" width="36" height="36" fill="none" stroke="${c}" stroke-width="3"/>`;
  const trS = c => `<polygon points="50,34 66,64 34,64" fill="none" stroke="${c}" stroke-width="3"/>`;
  const ciS = c => `<circle cx="50" cy="50" r="16" fill="none" stroke="${c}" stroke-width="3"/>`;
  add({ id: 'e1', cat: 'sekil', src: EDT + ' · Kurallı Şekiller', fig: matrix([sq(O), ci(O), sq(O) + ciS(O), tr(G), sq(G), tr(G) + `<rect x="38" y="52" width="24" height="24" fill="none" stroke="${G}" stroke-width="3"/>`, sq(P), tr(P), null]), q: MQ,
    opts: [box(sq(O) + ciS(O)), box(sq(P) + trS(P)), box(sq(G) + trS(G)), box(tr(P) + `<rect x="38" y="52" width="24" height="24" fill="none" stroke="${P}" stroke-width="3"/>`), box(tr(P) + `<rect x="38" y="52" width="24" height="24" fill="none" stroke="${G}" stroke-width="3"/>`), box(ci(O) + sqS(O))], ans: 1,
    exp: 'Her satır tek renk. 3. kutuda 1. kutudaki şeklin içine 2. kutudaki şekil küçülerek yerleşiyor. Pembe karenin içine pembe üçgen.' });
}
{
  const house = (opt) => {
    const f = opt.sil ? '#6b6b6b' : null, roofC = f || '#d4a35a', bodyC = f || '#fbe7a1', chC = f || '#8d5a2b';
    let s = '';
    if (opt.ch) s += `<rect x="${opt.ch[0]}" y="18" width="${opt.ch[1]}" height="16" fill="${chC}" ${f ? '' : 'stroke="#555" stroke-width="1.5"'}/>`;
    s += opt.box ? `<rect x="22" y="32" width="56" height="18" fill="${roofC}"/>` : `<polygon points="22,32 78,32 92,50 8,50" fill="${roofC}" ${f ? '' : 'stroke="#555" stroke-width="1.5"'}/>`;
    s += `<rect x="16" y="50" width="68" height="36" fill="${bodyC}" ${f ? '' : 'stroke="#555" stroke-width="1.5"'}/>`;
    if (!f) s += `<rect x="24" y="58" width="12" height="10" fill="#bde0fe" stroke="#555"/><rect x="64" y="58" width="12" height="10" fill="#bde0fe" stroke="#555"/><rect x="44" y="62" width="12" height="24" fill="#e9c46a" stroke="#555"/>`;
    return s;
  };
  add({ id: 'e3', cat: 'sekil', src: EDT + ' · Gölge Eşleştirme', fig: svg(100, 100, house({ ch: [34, 7] }), 'fig small'),
    q: 'Aşağıdaki gölgelerden hangisi yukarıda verilen şekle aittir?',
    opts: [box(house({ sil: 1 })), box(house({ sil: 1, box: 1, ch: [34, 7] })), box(house({ sil: 1, ch: [60, 7] })), box(house({ sil: 1, ch: [30, 18] })), box(house({ sil: 1, ch: [34, 7] })), box(house({ sil: 1, ch: [47, 7] }))], ans: 4,
    exp: 'A’da baca yok, B’de çatı çıkıntıları yok, C’de baca öbür tarafta, D’de baca çok geniş, F’de baca ortada. E evin tam gölgesidir.' });
}
{
  const cubes = (hs, col) => {
    const s = 16, d = 8; let out = '';
    const W = hs.length * s + d, H = Math.max(...hs) * s + d, ox = (100 - W) / 2, oy = (100 + H) / 2;
    hs.forEach((h, i) => { for (let j = 0; j < h; j++) {
      const x = ox + i * s, y = oy - (j + 1) * s;
      out += `<polygon points="${x + s},${y} ${x + s + d},${y - d} ${x + s + d},${y + s - d} ${x + s},${y + s}" fill="${col[2]}" stroke="#333" stroke-width="1"/>`;
      out += `<polygon points="${x},${y} ${x + d},${y - d} ${x + s + d},${y - d} ${x + s},${y}" fill="${col[1]}" stroke="#333" stroke-width="1"/>`;
      out += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${col[0]}" stroke="#333" stroke-width="1"/>`;
    } });
    return out;
  };
  const blue = ['#bfe7ff', '#e3f5ff', '#8fd0f5'], pink = ['#f7a8d8', '#fcd5ee', '#e57bbf'];
  add({ id: 'e4', cat: 'sayisal', src: EDT + ' · Küp Sayısı', fig: svg(100, 100, cubes([1, 1, 2, 3], blue), 'fig mid'),
    q: 'Yukarıda gösterilen yapı kaç tane birim küpten oluşmuştur?', opts: ['4', '5', '6', '7', '8', '9'], ans: 3,
    exp: 'Sütunları sayalım: 1 + 1 + 2 + 3 = 7 küp.' });
  add({ id: 'e5', cat: 'sayisal', src: EDT + ' · Küp Sayısı', fig: svg(100, 100, cubes([3, 3, 4, 4], pink), 'fig mid'),
    q: 'Yukarıda gösterilen yapıda kaç tane birim küp vardır?', opts: ['9', '10', '11', '12', '13', '14'], ans: 5,
    exp: 'Sütunları sayalım: 3 + 3 + 4 + 4 = 14 küp.' });
}
const GB = 'İlişkiye göre soru işaretli yere hangisi gelmelidir?';
const pair = (a, b, c) => `<div class="pairs"><div><span class="emo2">${a[0]}</span><small>${a[1]}</small></div><span class="ar">➜</span><div><span class="emo2">${b[0]}</span><small>${b[1]}</small></div><br><div><span class="emo2">${c[0]}</span><small>${c[1]}</small></div><span class="ar">➜</span><div><span class="emo2 q">?</span><small>&nbsp;</small></div></div>`;
const eo = (e, t) => `<span class="emo2">${e}</span><small>${t}</small>`;
add({ id: 'e6', cat: 'sozel', src: EDT + ' · Görsel Benzeşim', text: pair(['🌾', 'Buğday'], ['🥣', 'Un'], ['🍅', 'Domates']), q: GB,
  opts: [eo('🍞', 'Ekmek'), eo('🥫', 'Salça'), eo('🍝', 'Makarna'), eo('🍲', 'Çorba'), eo('🧃', 'Meyve suyu'), eo('🍔', 'Hamburger')], ans: 1,
  exp: 'Un buğdaydan yapılır (ham madde – ürün). Domatesten de salça yapılır.' });
add({ id: 'e7', cat: 'sozel', src: EDT + ' · Görsel Benzeşim', text: pair(['🍇', 'Üzüm'], ['🍐', 'Armut'], ['🌶️', 'Biber']), q: GB,
  opts: [eo('🥒', 'Salatalık'), eo('🍎', 'Elma'), eo('🍓', 'Çilek'), eo('🍔', 'Hamburger'), eo('🐥', 'Civciv'), eo('🥫', 'Salça')], ans: 0,
  exp: 'Üzüm ve armut ikisi de meyvedir. Biber sebzedir; onun eşi de bir sebze olmalı: salatalık.' });
add({ id: 'e8', cat: 'sozel', src: EDT + ' · Görsel Benzeşim', text: pair(['🌧️', 'Yağmur'], ['🧥', 'Yağmurluk'], ['☀️', 'Güneş']), q: GB,
  opts: [eo('🧦', 'Çorap'), eo('🎧', 'Kulaklık'), eo('🥬', 'Marul'), eo('👒', 'Şapka'), eo('🏖️', 'Deniz'), eo('🧤', 'Eldiven')], ans: 3,
  exp: 'Yağmurlu havada yağmurluk giyilir. Güneşli havada da şapka takılır.' });
add({ id: 'e9', cat: 'sozel', src: EDT + ' · Sözel Benzeşim', text: '<p class="big">Sonbahar ➜ Sarı<br>İlkbahar ➜ ?</p>', q: GB,
  opts: ['Beyaz', 'Turuncu', 'Siyah', 'Kahverengi', 'Yeşil', 'Ağaç'], ans: 4,
  exp: 'Sonbaharda yapraklar sararır; ilkbaharda ağaçlar yeşerir. İlkbahar yeşil rengi çağrıştırır.' });
add({ id: 'e10', cat: 'sayisal', src: EDT + ' · Matris Mantık',
  text: '<table class="nummat"><tr><td class="c1">2</td><td class="c1">5</td><td class="c1">7</td></tr><tr><td class="c2">8</td><td class="c2">3</td><td class="c2">11</td></tr><tr><td class="c3">6</td><td class="qm">?</td><td class="c3">8</td></tr></table>',
  q: 'Soru işareti yerine hangisi gelmelidir?', opts: ['11', '8', '5', '4', '2', '1'], ans: 4,
  exp: 'Her satırda ilk iki sayının toplamı üçüncüyü veriyor: 2 + 5 = 7, 8 + 3 = 11. O hâlde 6 + ? = 8 → ? = 2.' });
{
  const seq = names => { const w = names.length * 34 + 4; return svg(w, 40, names.map((n, i) => ic(n, 20 + i * 34, 20, .75, '#f8c8e0')).join(''), 'seq'); };
  add({ id: 'e11', cat: 'sayisal', src: EDT + ' · Şifreleme',
    text: `<p class="big">GEZEGEN = ${seq(['tri', 'rectv', 'circle', 'rectv', 'tri', 'rectv', 'square'])}</p>`,
    q: '"GAZİ" kelimesinin şifresi aşağıdakilerden hangisi olabilir?',
    opts: [seq(['tri', 'rectv', 'circle', 'tridown']), seq(['tri', 'circle', 'tridown', 'pent']), seq(['tri', 'pent', 'circle', 'square']), seq(['tridown', 'tri', 'circle', 'hex']), seq(['rectv', 'tri', 'circle', 'rectv']), seq(['tri', 'tridown', 'circle', 'pent'])], ans: 5,
    exp: 'GEZEGEN’den: G = üçgen, E = uzun dikdörtgen, Z = daire, N = kare. GAZİ: üçgen ile başlar, 3. harf daire olur. A ve İ için daha önce kullanılmamış, birbirinden farklı şekiller gerekir: F.' });
}
{
  const P = { trap: '#cfe8b8', circle: '#f9c6d8', square: '#cfeaff', star: '#8a7ad8', tri: '#f6c88f', ring: '#f5ef9a', boxdot: '#cfeaff', ellipse: '#d9d6f5', arrow: '#9c8670' };
  const I = (n, x, y, s = .7) => ic(n, x, y, s, P[n]);
  const eqs = [['trap', 'circle', 'square'], ['star', 'tri', 'boxdot'], ['star', 'ring', 'ellipse'], ['ellipse', 'tri', 'arrow']];
  let s = '';
  [0, 1].forEach(c => { const x = c * 200; s += `<rect x="${x + 2}" y="2" width="196" height="196" fill="#fff" stroke="#333" stroke-width="2"/>`;
    eqs.forEach(([a, b, r], i) => { const y = 28 + i * 48; const [p, q] = c ? [b, a] : [a, b]; s += I(p, x + 35, y) + I(q, x + 80, y) + `<text x="${x + 118}" y="${y + 8}" font-size="24" fill="#e6007e" text-anchor="middle">=</text>` + I(r, x + 158, y); }); });
  s += `<text x="10" y="248" font-size="20">Soru:</text>` + I('star', 90, 241, .8) + I('ring', 132, 241, .8) + I('tri', 174, 241, .8) + `<text x="205" y="250" font-size="26">= ?</text>`;
  add({ id: 'e12', cat: 'sayisal', src: EDT + ' · Şifreleme (Tablo)', fig: svg(402, 270, s),
    text: '<p>Tabloda verilen işlemler doğrultusunda soruyu cevaplayınız.</p>',
    q: 'Soru işareti yerine hangi seçenekteki şekil gelmelidir?',
    opts: ['square', 'ellipse', 'star', 'arrow', 'trap', 'boxdot'].map(n => box(I(n, 50, 50, 1.5))), ans: 3,
    exp: 'Önce yıldız + halka: tabloda bunun karşılığı elips. Sonra elips + üçgen: tabloda bunun karşılığı ok.' });
}
