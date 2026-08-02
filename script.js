/* =========================================================================
   Semua teks ada di sini. Ubah bagian ini saja — sisanya tidak perlu disentuh.
   Tulis {nama} di mana pun untuk menyisipkan nama secara otomatis.
   ========================================================================= */

const CONFIG = {
  nama: 'meimeii',

  kicker: '1 Agustus · ditulis tanggal 2',
  judul: 'Happy Girlfriend Day',
  ctaMulai: 'Buka Suratku ♡',
  hintAmplop: 'ketuk amplopnya',

  surat: [
    'Hai, {nama}.',

    'Ini telat sehari, dan aku nggak mau buka dengan alasan yang muter-muter. ' +
    'Jadi ini jujurnya: aku lupa. Bukan sibuk, bukan salah lihat tanggal, ' +
    'bukan lagi diem-diem nyiapin kejutan. Aku beneran kelupaan total.',

    'Yang bikin aku nggak enak bukan cuma lupanya. Tapi karena kamu itu orang ' +
    'yang selalu inget hal-hal kecil soal aku — hal-hal yang bahkan aku sendiri ' +
    'lupa pernah cerita. Rasanya nggak seimbang, dan aku sadar itu.',

    'Aku nggak mau nutup ini pakai janji besar yang kedengarannya keren tapi ' +
    'susah aku tepatin. Jadi janjinya yang kecil aja: aku bakal lebih usaha ' +
    'buat merhatiin, dan kalau suatu hari aku telat lagi, aku nggak akan diem — ' +
    'aku bakal ngaku duluan, kayak sekarang.',

    'Dan yang paling penting, yang harusnya aku bilang kemarin: makasih udah ' +
    'jadi kamu. Hari-hari aku jauh lebih ringan sejak ada kamu di dalamnya.',

    'Happy Girlfriend Day, {nama}. Telat sehari — tapi maksudnya nggak ' +
    'berkurang sedikit pun.'
  ],

  ttd: '— yang lagi nyesel, tapi beneran sayang',
  ctaLanjut: 'Satu hal lagi →',

  pertanyaan: 'Jadi… maafin aku?',
  tombolIya: 'Iya, maafin ♡',
  // Teks tombol "Nggak" berubah tiap kali dia kabur. Yang terakhir = menyerah.
  tombolNggak: ['Nggak', 'Nggak dong', 'Yakin nih?', 'Hmm…', 'Ya udah… iya deh'],

  final: {
    judul: 'Makasih, {nama} ♡',
    baris: [
      'Aku nggak akan jadiin ini kebiasaan.',
      'Tahun depan aku yang inget duluan.'
    ]
  }
};

/* =========================================================================
   Di bawah ini logikanya.
   ========================================================================= */

const $ = (sel) => document.querySelector(sel);
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fill = (teks) => teks.replace(/\{nama\}/g, CONFIG.nama);

/* --- isi teks dari CONFIG --- */

$('#kicker').textContent = fill(CONFIG.kicker);
$('#judul').textContent = fill(CONFIG.judul);
$('#nama').textContent = CONFIG.nama;
$('#btn-mulai').textContent = fill(CONFIG.ctaMulai);
$('#hint').textContent = fill(CONFIG.hintAmplop);
$('#letter-sign').textContent = fill(CONFIG.ttd);
$('#btn-lanjut').textContent = fill(CONFIG.ctaLanjut);
$('#pertanyaan').textContent = fill(CONFIG.pertanyaan);
$('#btn-iya').textContent = fill(CONFIG.tombolIya);
$('#btn-nggak').textContent = CONFIG.tombolNggak[0];
document.title = fill(CONFIG.judul) + ', ' + CONFIG.nama + ' ♡';

const letterBody = $('#letter-body');
CONFIG.surat.forEach((paragraf, i) => {
  const p = document.createElement('p');
  p.style.setProperty('--i', i);
  p.textContent = fill(paragraf);
  letterBody.appendChild(p);
});
// tanda tangan & tombol lanjut menyusul setelah paragraf terakhir
$('#letter-sign').style.setProperty('--i', CONFIG.surat.length);
$('#btn-lanjut').style.setProperty('--i', CONFIG.surat.length + 1);

/* --- hati melayang di latar --- */

if (!reduceMotion) {
  const hearts = $('#hearts');
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('span');
    s.textContent = '♥';
    s.style.setProperty('--x', Math.random() * 100 + '%');
    s.style.setProperty('--s', (12 + Math.random() * 22) + 'px');
    s.style.setProperty('--d', (11 + Math.random() * 12) + 's');
    s.style.setProperty('--delay', (-Math.random() * 20) + 's');
    s.style.setProperty('--dx', (Math.random() * 120 - 60) + 'px');
    s.style.setProperty('--rot', (Math.random() * 120 - 60) + 'deg');
    hearts.appendChild(s);
  }
}

/* --- pindah scene --- */

function reveal(id) {
  const el = $(id);
  el.hidden = false;
  requestAnimationFrame(() => el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }));
}

$('#btn-mulai').addEventListener('click', () => reveal('#scene-surat'));

/* --- amplop --- */

const envelope = $('#envelope');
let dibuka = false;

envelope.addEventListener('click', () => {
  if (dibuka) return;
  dibuka = true;

  envelope.classList.add('is-open');
  $('#hint').hidden = true;

  const jeda = reduceMotion ? 0 : 1100;
  setTimeout(() => {
    const wrap = $('#envelope-wrap');
    const letter = $('#letter');

    wrap.classList.add('gone');
    letter.hidden = false;

    // scroll baru setelah amplop benar-benar keluar dari alur layout, kalau tidak
    // posisinya bergeser naik dan dia mendarat di tengah surat, bukan di baris pertama
    setTimeout(() => {
      wrap.hidden = true;
      letter.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }, reduceMotion ? 0 : 500);

    // apa pun yang terjadi dengan animasinya, pastikan surat terbaca
    setTimeout(() => letter.classList.add('revealed'), (CONFIG.surat.length + 2) * 320 + 1000);
  }, jeda);
});

$('#btn-lanjut').addEventListener('click', () => reveal('#scene-tanya'));

/* --- tombol "Nggak" yang kabur --- */

const area = $('#choices');
const btnNggak = $('#btn-nggak');
let kabur = 0;
const menyerah = () => kabur >= CONFIG.tombolNggak.length - 1;

function lariDong() {
  if (menyerah()) return;

  const kotak = area.getBoundingClientRect();
  const tombol = btnNggak.getBoundingClientRect();

  // kunci tinggi area dulu, sebelum tombol keluar dari alur normal
  if (!btnNggak.classList.contains('is-loose')) {
    area.style.height = kotak.height + 'px';
    btnNggak.classList.add('is-loose');
  }

  const maxX = Math.max(0, kotak.width - tombol.width);
  const maxY = Math.max(0, kotak.height - tombol.height);
  const kiniX = tombol.left - kotak.left;
  const kiniY = tombol.top - kotak.top;

  // cari titik yang cukup jauh dari posisi sekarang, biar terasa "kabur"
  let x = 0, y = 0;
  for (let i = 0; i < 12; i++) {
    x = Math.random() * maxX;
    y = Math.random() * maxY;
    if (Math.hypot(x - kiniX, y - kiniY) > Math.min(90, maxX * 0.5)) break;
  }

  btnNggak.style.left = x + 'px';
  btnNggak.style.top = y + 'px';

  kabur++;
  btnNggak.textContent = CONFIG.tombolNggak[Math.min(kabur, CONFIG.tombolNggak.length - 1)];

  if (menyerah()) {
    // menyerah: berhenti kabur dan berubah jadi tombol "iya" kedua
    btnNggak.classList.remove('btn--no');
    btnNggak.style.transform = 'scale(1.05)';
  }
}

// mouse: kabur saat disenggol. sentuh: kabur sebelum klik sempat terdaftar.
btnNggak.addEventListener('pointerenter', (e) => {
  if (e.pointerType === 'mouse') lariDong();
});
btnNggak.addEventListener('pointerdown', (e) => {
  if (e.pointerType !== 'mouse' && !menyerah()) {
    e.preventDefault();
    lariDong();
  }
});
btnNggak.addEventListener('click', () => {
  if (menyerah()) dimaafkan();
  else lariDong();
});

/* --- jawaban "iya" --- */

let selesai = false;

function dimaafkan() {
  if (selesai) return;
  selesai = true;

  area.hidden = true;
  $('#pertanyaan').hidden = true;

  const final = $('#final');
  final.innerHTML = '';
  const h3 = document.createElement('h3');
  h3.textContent = fill(CONFIG.final.judul);
  final.appendChild(h3);
  CONFIG.final.baris.forEach((baris) => {
    const p = document.createElement('p');
    p.textContent = fill(baris);
    final.appendChild(p);
  });
  final.hidden = false;

  if (!reduceMotion) hujanHati();
}

$('#btn-iya').addEventListener('click', dimaafkan);

/* --- hujan hati di canvas --- */

function hujanHati() {
  const canvas = $('#confetti');
  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  const warna = ['#ff7fa8', '#ff9ec7', '#ffb3cd', '#ffd166', '#ffffff'];

  function ukur() {
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  ukur();
  window.addEventListener('resize', ukur);

  const W = () => window.innerWidth;
  const H = () => window.innerHeight;

  const partikel = Array.from({ length: 110 }, () => ({
    x: Math.random() * W(),
    y: -Math.random() * H() - 20,
    v: 1.6 + Math.random() * 3.2,
    ayun: 0.6 + Math.random() * 1.4,
    fase: Math.random() * Math.PI * 2,
    ukuran: 12 + Math.random() * 20,
    putar: Math.random() * Math.PI * 2,
    dPutar: (Math.random() - 0.5) * 0.06,
    warna: warna[Math.floor(Math.random() * warna.length)]
  }));

  const mulai = performance.now();
  const durasi = 6000;

  function gambar(waktu) {
    const lewat = waktu - mulai;
    ctx.clearRect(0, 0, W(), H());
    ctx.globalAlpha = lewat > durasi - 1200 ? Math.max(0, (durasi - lewat) / 1200) : 1;

    for (const p of partikel) {
      p.y += p.v;
      p.fase += 0.03;
      p.putar += p.dPutar;
      const x = p.x + Math.sin(p.fase) * p.ayun * 12;

      ctx.save();
      ctx.translate(x, p.y);
      ctx.rotate(p.putar);
      ctx.fillStyle = p.warna;
      ctx.font = p.ukuran + 'px serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('♥', 0, 0);
      ctx.restore();

      if (p.y > H() + 30) { p.y = -30; p.x = Math.random() * W(); }
    }

    if (lewat < durasi) requestAnimationFrame(gambar);
    else ctx.clearRect(0, 0, W(), H());
  }

  requestAnimationFrame(gambar);
}
