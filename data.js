// =====================================================================
//  DATA WEBSITE CV CAHAYA TERANG
//  Ubah isi file ini untuk mengganti kontak, produk, jasa dan FAQ.
//  Simpan file dengan encoding UTF-8.
// =====================================================================

const KONTAK = {
  wa: "6281359745886",            // format internasional: 62 + nomor tanpa 0 di depan
  waTampil: "0813-5974-5886",
  email: "cvcahayaterang@gmail.com",
  jam: "Senin–Sabtu, 08.00–16.00 WIB",
  alamat: "Jl. Raya Jogoloyo Peterongan KM 70, Sumobito, Kab. Jombang, Jawa Timur 61483"
};

// Kategori tampil sesuai urutan ini
const KATEGORI = ["Besi Profil", "Pipa & Hollow", "Plat", "Stainless", "Grating & Mesh", "Atap & Perlengkapan"];

// Halaman per kategori (dibuat otomatis oleh build.cmd menjadi file produk-<slug>.html).
// judul = judul halaman di Google, h1 = judul besar di halaman, intro = paragraf pembuka.
const KATEGORI_INFO = {
  "Besi Profil": {
    slug: "besi-profil", img: "unp",
    judul: "Besi Profil Jombang: Besi Beton, Siku, CNP, UNP, H-Beam",
    h1: "Besi profil & besi beton",
    intro: "Besi beton ulir dan polos, besi siku SNI dan KS, CNP, UNP 50 sampai 200, INP, H-beam dan besi AS untuk struktur bangunan, rangka atap, kanopi dan fabrikasi. Tersedia di gudang kami di Sumobito, Jombang, dan bisa diantar ke lokasi proyek di Jawa Timur."
  },
  "Pipa & Hollow": {
    slug: "pipa-hollow", img: "hollow",
    judul: "Pipa Hollow & Pipa Besi Jombang – Ukuran Lengkap",
    h1: "Pipa hollow & pipa bulat",
    intro: "Pipa kotak (hollow) ukuran 15 × 15 sampai 50 × 100 mm dengan tebal 0,9–1,8 mm, serta pipa bulat ¾\" sampai 4\". Cocok untuk pagar, teralis, kanopi, rangka plafon, railing dan konstruksi. Hollow dan pipa juga bisa langsung di-roll atau ditekuk di bengkel kami."
  },
  "Plat": {
    slug: "plat", img: "plat-hitam",
    judul: "Plat Besi Jombang: Plat Hitam & Plat Bordes",
    h1: "Plat hitam & plat bordes",
    intro: "Plat hitam untuk fabrikasi, base plate dan dudukan, serta plat bordes bermotif anti selip untuk lantai kerja, tangga dan bak truk. Plat bisa dipotong, di-roll menjadi silinder atau ditekuk sesuai gambar kerja."
  },
  "Stainless": {
    slug: "stainless", img: "ring-bintang",
    judul: "Aksesoris Stainless Jombang: Ring Bintang, Tombak, Engsel",
    h1: "Aksesoris stainless",
    intro: "Ornamen stainless untuk pagar, pintu dan teralis: ring bintang berbagai motif, ornamen bunga, tombak, wajik dan engsel bubut, lengkap dengan kawat las stainless. Tanyakan juga kebutuhan stainless lainnya."
  },
  "Grating & Mesh": {
    slug: "grating-wiremesh", img: "steel-grating",
    judul: "Steel Grating, Wiremesh & Expanded Metal Jombang",
    h1: "Steel grating, wiremesh & expanded metal",
    intro: "Steel grating galvanis bearing bar 25 × 3 dan 25 × 5 mm (pitch 30 × 100) untuk penutup saluran, lantai kerja dan catwalk, bisa dipotong dan dilubangi sesuai ukuran. Tersedia juga wiremesh dan expanded metal (jaring orba)."
  },
  "Atap & Perlengkapan": {
    slug: "atap-perlengkapan", img: "kawat-las",
    judul: "Atap UPVC, Kawat Las & Perlengkapan Bengkel Jombang",
    h1: "Atap & perlengkapan bengkel",
    intro: "Atap UPVC, baut drilling untuk atap dan baja ringan, kawat las Kobelco, Nikko Steel, Enka dan Sumico, batu potong dan gerinda, flap disc, roda polish serta meteran untuk kebutuhan bengkel dan proyek."
  }
};

// img = nama file di folder assets/produk (tanpa .webp)
// ukuran = daftar ukuran / varian yang tersedia (boleh dikosongkan)
const PRODUK = [
  { k: "Besi Profil", n: "Besi beton", img: "besi-beton",
    d: "Besi ulir dan polos untuk tulangan kolom, balok, sloof dan pelat lantai.", ukuran: [] },
  { k: "Besi Profil", n: "Besi siku", img: "besi-siku",
    d: "Untuk rangka, rak, bracing dan dudukan. Tersedia kualitas SNI dan KS.",
    ukuran: ["Siku 4 SNI (4 cm)", "Siku 4 KS (3,8 cm)", "Siku 5 SNI (5 cm)", "Siku 5 KS (4,8 cm)"] },
  { k: "Besi Profil", n: "Besi CNP (kanal C)", img: "cnp",
    d: "Profil C untuk rangka atap, gording dan kanopi.",
    ukuran: ["CNP 125 × 1,5 mm (12 × 3 cm)"] },
  { k: "Besi Profil", n: "Besi UNP (kanal U)", img: "unp",
    d: "Kanal U untuk rangka struktur, balok ringan dan dudukan mesin.",
    ukuran: ["UNP 50 (5 × 3,5 cm)", "UNP 65 (6,5 × 4 cm)", "UNP 80 (8 × 4,5 cm)", "UNP 100 (10 × 5 cm)", "UNP 120 (12 × 5,5 cm)", "UNP 200 (20 × 7,5 cm)"] },
  { k: "Besi Profil", n: "Besi INP (kanal I)", img: "inp",
    d: "Profil I untuk balok, rel dan konstruksi beban sedang.",
    ukuran: ["INP 100 (10 × 5,5 cm)"] },
  { k: "Besi Profil", n: "Besi H-beam", img: "h-beam",
    d: "Profil H untuk kolom dan balok baja bangunan.", ukuran: [] },
  { k: "Besi Profil", n: "Besi AS (round bar)", img: "besi-as",
    d: "Batang bulat pejal untuk poros, angkur, pin dan konstruksi.", ukuran: [] },

  { k: "Pipa & Hollow", n: "Pipa kotak (hollow)", img: "hollow",
    d: "Untuk pagar, teralis, rangka plafon, kanopi dan furnitur. Tebal 0,9–1,8 mm.",
    ukuran: ["15 × 15", "17 × 17", "20 × 20", "25 × 25", "30 × 30", "35 × 35", "40 × 40", "45 × 45", "50 × 50", "15 × 35", "20 × 40", "30 × 60", "35 × 55", "40 × 60", "40 × 80", "50 × 100"],
    catatan: "Ukuran dalam mm. Kode warna tebal: putih 0,9 · oranye 1,0 · kuning 1,2 · hijau 1,3 · biru 1,4 · merah 1,6 · ungu 1,8 mm." },
  { k: "Pipa & Hollow", n: "Pipa bulat", img: "pipa-bulat",
    d: "Pipa besi untuk konstruksi, railing, tiang dan instalasi. Tebal 1,5–2,4 mm.",
    ukuran: ["¾\" (OD 2,5 cm)", "1\" (OD 3 cm)", "1¼\" (OD 3,7 cm)", "1½\" (OD 4,3 cm)", "2\" (OD 5,5 cm)", "2½\" (OD 7,6 cm)", "3\" (OD 8,8 cm)", "4\" (OD 11,5 cm)"] },

  { k: "Plat", n: "Plat hitam", img: "plat-hitam",
    d: "Plat lembaran untuk fabrikasi, base plate, dudukan dan rangka.", ukuran: [] },
  { k: "Plat", n: "Plat bordes", img: "plat-bordes",
    d: "Permukaan bermotif anti selip untuk lantai kerja, tangga dan bak truk.", ukuran: [] },

  { k: "Stainless", n: "Ring bintang stainless", img: "ring-bintang",
    d: "Ornamen lingkaran stainless untuk pagar, pintu dan teralis.",
    ukuran: ["Original (10)", "Bunga (10)", "Mercy (10)", "Allah (10)", "Muhammad (10)", "Muhammad (12)"] },
  { k: "Stainless", n: "Ornamen bunga stainless", img: "ornamen-bunga",
    d: "Ornamen rangkai dekoratif untuk pagar dan railing.",
    ukuran: ["SO19A", "Motif 8", "Rangkai 12"] },
  { k: "Stainless", n: "Tombak stainless", img: "tombak",
    d: "Ujung tombak untuk pagar dan tiang dekoratif.",
    ukuran: ["Antik ¾\"", "Polos 1\""] },
  { k: "Stainless", n: "Wajik stainless", img: "wajik",
    d: "Ornamen wajik untuk pagar, pintu dan kanopi.",
    ukuran: ["Double", "Triple"] },
  { k: "Stainless", n: "Engsel stainless", img: "engsel",
    d: "Engsel bubut stainless untuk pintu pagar dan pintu besi.",
    ukuran: ["¾\"", "⅝\"", "Kuping ⅝\""] },
  { k: "Stainless", n: "Kawat las stainless", img: "kawat-las-stainless",
    d: "Elektroda las khusus stainless steel.",
    ukuran: ["Nikko Steel E308 1,6 mm"] },

  { k: "Grating & Mesh", n: "Steel grating galvanis", img: "steel-grating",
    d: "Penutup saluran, lantai kerja dan catwalk. Bisa potong dan lubang custom.",
    ukuran: ["Bearing bar 25 × 3 mm, pitch 30 × 100", "Bearing bar 25 × 5 mm, pitch 30 × 100", "Ukuran custom"] },
  { k: "Grating & Mesh", n: "Wiremesh", img: "wiremesh",
    d: "Lembaran jaring baja untuk lantai kerja, dak dan jalan beton.", ukuran: [] },
  { k: "Grating & Mesh", n: "Expanded metal (jaring orba)", img: "expanded-metal",
    d: "Untuk pagar, pelindung mesin, rak dan lantai kerja.", ukuran: [] },

  { k: "Atap & Perlengkapan", n: "Atap UPVC", img: "atap-upvc",
    d: "Atap UPVC (Dr. Shield, Kencana) untuk rumah, gudang dan kanopi.", ukuran: [] },
  { k: "Atap & Perlengkapan", n: "Kawat las", img: "kawat-las",
    d: "Elektroda las untuk bengkel dan proyek.",
    ukuran: ["Kobelco LB-52 3,2 mm", "Nikko Steel RD-460 2 mm", "Enka NK-68 2,6 mm", "Sumico 13D"] },
  { k: "Atap & Perlengkapan", n: "Baut drilling (roofing)", img: "baut-drilling",
    d: "Self drilling screw Duvi untuk pemasangan atap dan rangka baja ringan.",
    ukuran: ["2 cm", "5 cm", "7 cm"] },
  { k: "Atap & Perlengkapan", n: "Batu potong & gerinda", img: "batu-potong",
    d: "Mata potong dan gerinda untuk besi dan stainless.",
    ukuran: ["Potong 14\" WD", "Potong 14\" Duracut", "Potong 4\" WD", "Potong 4\" Kinik", "Gerinda 4\" Kinik", "Gerinda 7\" WD"] },
  { k: "Atap & Perlengkapan", n: "Flap disc", img: "flap-disc",
    d: "Amplas susun untuk meratakan dan menghaluskan hasil las.",
    ukuran: ["A60", "A80", "A100"] },
  { k: "Atap & Perlengkapan", n: "Roda polish", img: "polish",
    d: "Roda poles untuk mengkilapkan stainless dan logam.",
    ukuran: ["Merah", "Putih"] },
  { k: "Atap & Perlengkapan", n: "Meteran", img: "meteran",
    d: "Meteran gulung Toho untuk bengkel dan lapangan.",
    ukuran: ["5 m", "7,5 m", "10 m"] }
];

// Produk yang tampil di halaman beranda
const PRODUK_UNGGULAN = ["Besi beton", "Pipa kotak (hollow)", "Besi UNP (kanal U)", "Plat hitam", "Steel grating galvanis", "Ring bintang stainless"];

// Material yang bisa di-roll / bending
const MATERIAL_JASA = ["Plat", "Pipa", "Hollow", "Siku", "Besi AS", "UNP"];

const JASA = [
  { n: "Roll plat", img: "roll-silinder",
    d: "Plat dirol menjadi silinder, cincin, kerucut atau lengkung untuk tangki, cerobong, corong dan saluran." },
  { n: "Roll pipa & hollow", img: "roll-pipa",
    d: "Pipa bulat dan pipa kotak dilengkungkan untuk kanopi, kubah, rangka lengkung dan railing." },
  { n: "Roll siku, UNP & besi AS", img: "roll-siku",
    d: "Profil besi dibentuk melingkar atau busur sesuai radius, untuk flens, ring dan rangka." },
  { n: "Bending / tekuk plat", img: "bending-kanal",
    d: "Plat ditekuk presisi menjadi siku, kanal, talang atau bentuk khusus sesuai gambar kerja." }
];

// Foto hasil pekerjaan (folder assets/jasa)
const GALERI_JASA = [
  ["roll-silinder", "Roll plat silinder"],
  ["roll-pipa-besar", "Roll pipa diameter besar"],
  ["roll-kerucut-besar", "Roll plat kerucut"],
  ["roll-hollow", "Roll hollow / kanal"],
  ["roll-cincin", "Cincin plat dan profil"],
  ["roll-pipa-u", "Bending U pipa / besi AS"],
  ["roll-kerucut", "Kerucut plat kecil"],
  ["roll-busur", "Busur pipa"],
  ["roll-siku", "Roll siku melingkar"],
  ["roll-pipa", "Roll pipa lengkung"],
  ["roll-plat-ring", "Ring plat"],
  ["roll-u-banyak", "Bending U massal"],
  ["roll-elbow", "Elbow pipa"],
  ["roll-unp", "Roll hollow & UNP"],
  ["bending-plat", "Tekuk plat profil"],
  ["bending-kanal", "Tekuk plat kanal"],
  ["bending-panel", "Tekuk panel plat"],
  ["bending-bordes", "Tekuk plat bordes"]
];

const FAQ = [
  ["Apakah bisa membeli dalam jumlah kecil?", "Bisa. Kami melayani pembelian eceran per batang atau per lembar, sampai pesanan partai besar untuk proyek."],
  ["Bagaimana cara mengetahui harga terbaru?", "Harga besi berubah mengikuti pasar. Kirim daftar kebutuhan lewat formulir atau WhatsApp, kami balas dengan harga dan stok terbaru."],
  ["Apakah melayani pengiriman?", "Ya, material diantar dengan truk milik kami sendiri ke lokasi proyek di Jombang dan kota lain di Jawa Timur, atau bisa diambil langsung di gudang."],
  ["Besi apa saja yang bisa di-roll atau ditekuk?", "Semua jenis besi bisa: plat, pipa, hollow, siku, besi AS, UNP dan profil lainnya. Kirim gambar kerja atau ukuran radiusnya."],
  ["Apa yang perlu disiapkan untuk minta penawaran?", "Cukup jenis material, ukuran atau ketebalan, dan jumlah. Foto gambar kerja juga bisa dikirim lewat WhatsApp."]
];
