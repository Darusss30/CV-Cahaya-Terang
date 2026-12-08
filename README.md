# CV Cahaya Terang ? website

Situs statis katalog bahan bangunan dan jasa roll/bending.

## Deploy dengan GitHub Pages

1. Buat repositori GitHub **public** yang kosong (tanpa README/license bawaan).
2. Unggah isi folder ini ke root branch `main`.
3. Buka **Settings ? Pages**, pilih **GitHub Actions** sebagai Build and deployment source.
4. Tunggu workflow `Deploy static site to GitHub Pages` selesai; URL publik akan muncul di bagian Pages.

Untuk pembaruan, unggah file baru ke branch `main`; workflow deploy akan berjalan otomatis.

## Sebelum dibagikan ke pelanggan

Isi nomor WhatsApp dan email perusahaan di `script.js` pada objek `KONTAK`. Alamat dan jam operasional dapat disesuaikan di `index.html` dan `script.js`.

