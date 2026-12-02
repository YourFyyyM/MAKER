# MaKer — Prototipe Website (APP FIX)

Prototipe interaktif **MaKer** (platform jasa digital mahasiswa & freelancer) yang dikonversi dari halaman `APP FIX` pada `Maker.fig` menjadi aplikasi web statis (HTML, CSS, dan JavaScript murni) siap deploy ke **GitHub Pages**.

## Struktur File
- `index.html` — Kerangka utama, modal prototipe, dan navigator layar (`A01`–`G04`).
- `styles.css` — Design system MaKer (token warna `#2358E8`, tipografi `Plus Jakarta Sans`, komponen responsif).
- `data.js` — Data layanan, kategori, pesanan, pesan, notifikasi, dan daftar layar.
- `app.js` — Router hash (`#A01`–`#G04`) dan logika interaksi prototipe.

## Cara Deploy ke GitHub Pages
1. Buat repository baru di GitHub, lalu upload/push seluruh file di folder ini (`index.html`, `styles.css`, `data.js`, `app.js`, `README.md`).
2. Buka **Settings → Pages** di repository GitHub kamu.
3. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
4. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu 1–2 menit; website prototipe akan aktif di `https://<username>.github.io/<nama-repo>/`.
