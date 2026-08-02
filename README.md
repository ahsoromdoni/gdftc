# gdftc

Halaman ucapan Happy Girlfriend Day + permintaan maaf. Statis, tanpa dependensi,
tanpa build — cukup di-*push* ke GitHub Pages.

## Isi

| File | Fungsi |
| --- | --- |
| `index.html` | Kerangka 3 scene: hero → amplop/surat → "maafin aku?" |
| `style.css` | Tampilan pastel, mobile-first |
| `script.js` | Semua teks (di `CONFIG`, paling atas) + interaksi |

## Mengubah isi

Buka `script.js`. Semua tulisan ada di objek `CONFIG` di bagian paling atas —
nama, isi surat, teks tombol, pesan penutup. Tulis `{nama}` di mana pun untuk
menyisipkan nama secara otomatis. Logika di bawahnya tidak perlu disentuh.

## Menjalankan lokal

```bash
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

Membuka `index.html` langsung lewat `file://` juga jalan.

## Deploy ke GitHub Pages

```bash
git add -A
git commit -m "Halaman Happy Girlfriend Day"
git push origin main
```

Lalu di GitHub: **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`**.

Halaman akan live di <https://ahsoromdoni.github.io/gdftc/> setelah satu menit.

## Catatan

- Font Quicksand & Caveat diambil dari Google Fonts. Kalau gagal dimuat,
  halaman tetap terbaca dengan font sistem.
- Animasi dimatikan otomatis kalau perangkat mengaktifkan *reduce motion*.
  Isi surat tidak pernah bergantung pada animasi — ada pengaman di CSS dan JS
  supaya teksnya selalu tampil.
- Tombol "Nggak" juga kabur di layar sentuh (bukan cuma saat di-*hover*), dan
  tidak pernah lari keluar area.
