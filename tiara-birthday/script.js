// ===== BAGIAN YANG BISA KAMU UBAH =====

// Nama kamu, muncul di akhir surat.
const PENGIRIM = "Your Donii";

// Foto di folder "foto". Foto ke-1 muncul setelah "Sayanng", ke-2 setelah
// "Hunnyyyy", ke-3 setelah "Cintakuuu". Foto tambahan muncul sebelum surat.
// "fokus" = bagian foto yang harus tetap kelihatan (kiri-kanan, atas-bawah).
const FOTO = [
  { file: "foto/senyum.jpeg", tulisan: "Dilirik begini, siapa yang nggak luluh?", fokus: "50% 50%" },
  { file: "foto/suapan.jpeg", tulisan: "Suapan paling enak selalu buat kamu", fokus: "52% 40%" },
  { file: "foto/ketawa.jpeg", tulisan: "Ketawa kamu yang ini, favoritku", fokus: "40% 60%" },
];

// ======================================

const tumpukan = document.getElementById("tumpukan");
const surat = document.getElementById("lembar-surat");
const balik = document.getElementById("balik");
const sobek = document.getElementById("sobek");
const tiup = document.getElementById("tiup");
const kue = document.getElementById("kue");
const pesanLilin = document.getElementById("pesan-lilin");
const pesanAwal = pesanLilin.textContent;

document.getElementById("pengirim").textContent = PENGIRIM;

const panggilan = [...document.querySelectorAll(".panggilan")];
FOTO.forEach(({ file, tulisan, fokus }, i) => {
  const lembar = document.createElement("section");
  lembar.className = "lembar foto";
  const img = document.createElement("img");
  img.src = file;
  img.alt = tulisan;
  if (fokus) img.style.objectPosition = fokus;
  const teks = document.createElement("p");
  teks.className = "catatan";
  teks.textContent = tulisan;
  lembar.append(img, teks);
  tumpukan.insertBefore(lembar, panggilan[i] ? panggilan[i].nextSibling : surat);
});

// Kelopak mawar yang jatuh pelan.
const kelopak = document.getElementById("kelopak");
for (let i = 0; i < 12; i++) {
  const k = document.createElement("i");
  const lama = 11 + Math.random() * 9;
  k.style.left = (i + Math.random()) / 12 * 100 + "%";
  k.style.scale = 0.6 + Math.random() * 0.7;
  k.style.animationDuration = lama + "s";
  k.style.animationDelay = -Math.random() * lama + "s";
  kelopak.append(k);
}

const lembaran = [...tumpukan.querySelectorAll(".lembar")];
let posisi = 0;

function tampilkan() {
  lembaran.forEach((lembar, i) => {
    lembar.style.zIndex = lembaran.length - i;
    lembar.classList.toggle("sobek", i < posisi);
    lembar.classList.toggle("aktif", i === posisi);
    lembar.inert = i !== posisi;
  });
  // Di foto dan surat, kelopak pindah ke belakang biar nggak nutupin.
  const aktif = lembaran[posisi];
  kelopak.classList.toggle("belakang", aktif === surat || aktif.classList.contains("foto"));
  balik.disabled = posisi === 0;
  sobek.textContent = posisi === lembaran.length - 1 ? "Ulang dari awal" : "Sobek lembar ini";
}

function maju() {
  if (posisi === lembaran.length - 1) {
    posisi = 0;
    kue.classList.remove("padam");
    tiup.disabled = false;
    pesanLilin.textContent = pesanAwal;
  } else {
    posisi++;
  }
  tampilkan();
}

function mundur() {
  if (posisi > 0) posisi--;
  tampilkan();
}

function taburKelopak() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const warna = ["#e5647f", "#f7b6c3", "#b3123a", "#ffd9df"];
  const asal = kue.getBoundingClientRect();
  for (let i = 0; i < 80; i++) {
    const el = document.createElement("div");
    el.className = "sobekan";
    el.style.background = warna[i % warna.length];
    el.style.left = asal.left + asal.width / 2 + "px";
    el.style.top = asal.top + "px";
    document.body.append(el);
    const x = (Math.random() - 0.5) * Math.min(innerWidth, 900);
    const naik = -60 - Math.random() * 220;
    const putar = Math.random() * 900 - 450;
    el.animate([
      { transform: "none", easing: "cubic-bezier(.1,.7,.4,1)" },
      { transform: `translate(${x * 0.7}px, ${naik}px) rotate(${putar / 2}deg)`, offset: 0.3, easing: "ease-in" },
      { transform: `translate(${x}px, ${innerHeight}px) rotate(${putar}deg)` },
    ], { duration: 2200 + Math.random() * 1400, fill: "forwards" }).onfinish = () => el.remove();
  }
}

sobek.addEventListener("click", maju);
balik.addEventListener("click", mundur);
tiup.addEventListener("click", () => {
  kue.classList.add("padam");
  tiup.disabled = true;
  pesanLilin.textContent = "Semoga dikabulin ya, cintakuuu. Nggak usah bilang apa permohonannya.";
  taburKelopak();
});
addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" && posisi < lembaran.length - 1) maju();
  if (e.key === "ArrowLeft") mundur();
});

tampilkan();
