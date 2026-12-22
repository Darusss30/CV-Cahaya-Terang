# CV Cahaya Terang &ndash; website

Situs statis: **Beranda** (`index.html`), **Produk** (`produk.html`), **Jasa** (`jasa.html`) satu halaman per kategori produk (`produk-*.html`) dan halaman `404.html` (tampil otomatis di GitHub Pages saat link salah).

## Mengubah isi

| Yang ingin diubah | File |
|---|---|
| Nomor WhatsApp, email, jam buka | `data.js` &rarr; `KONTAK` |
| Daftar produk, ukuran, foto | `data.js` &rarr; `PRODUK` (foto di `assets/produk/`) |
| Judul & teks pembuka halaman kategori | `data.js` &rarr; `KATEGORI_INFO` |
| Layanan & galeri jasa | `data.js` &rarr; `JASA`, `GALERI_JASA` (foto di `assets/jasa/`) |
| FAQ | `data.js` &rarr; `FAQ` |
| Teks halaman | `index.html`, `produk.html`, `jasa.html`, template kategori `src/kategori.template.html` |

File `produk-*.html`, `404.html` dan bagian bertanda `<!-- AUTO:... -->` di `index.html`/`produk.html` **dibuat otomatis** &mdash; jangan diedit langsung, ubah `data.js` lalu jalankan `build.cmd`.

Simpan semua file dengan encoding **UTF-8**. Jika disimpan dengan encoding lain, huruf seperti &mdash; dan &copy; akan berubah menjadi `â€”` atau `Â©`.

## Edit di folder utama, lalu build

File sumber ada di folder utama proyek (satu tingkat di atas folder ini). Setelah mengedit, jalankan **`build.cmd`** (klik dua kali). Script ini akan:

1. membuat halaman statis dari `data.js` (`tools/generate.cjs`, perlu Node.js),
2. membuat ulang `tailwind.css`, lalu
3. menyalin semua file website ke folder `github-pages`.

## Deploy dengan GitHub Pages

1. Buat repositori GitHub **public** yang kosong.
2. Upload isi folder `github-pages` ke root branch `main`.
3. Buka **Settings &rarr; Pages**, lalu pilih **GitHub Actions** sebagai sumber.
4. Setelah alamat web aktif, ubah `og:image` di semua file HTML (dan di `src/kategori.template.html`) menjadi URL lengkap
   (misal `https://namaanda.github.io/repo/assets/og-image.jpg`) agar gambar preview muncul saat link dibagikan di WhatsApp.
