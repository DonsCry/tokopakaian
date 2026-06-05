# KRAFLA - Landing Page Toko Pakaian Kustom (UMKM)

Website landing page modern, bersih, minimalis, dan *fully responsive* untuk brand fashion kustom lokal menggunakan **Node.js, Express, EJS, dan SQLite**.

## Fitur Utama

1. **Header & Navigasi**: Menu navigasi glassmorphic tetap (fixed) dengan drawer mobile hamburger menu dan tautan scroll-to-section mulus.
2. **Hero Section**: Banner utama estetik dengan space foto model, tagline, dan tombol CTA.
3. **Katalog Produk Dinamis**: Render data produk (kategori, nama, gambar, deskripsi, harga) langsung dari database SQLite.
4. **Pemesanan WhatsApp Otomatis**: Tombol "Pesan via WhatsApp" otomatis menyusun pesan teks kustom berisi nama produk, kategori, dan harga yang langsung diarahkan ke API WhatsApp.
5. **Keunggulan Brand**: 3 kartu keunggulan minimalis menggunakan ikon modern.
6. **Testimoni Dinamis**: Menampilkan rating bintang 5 dan ulasan pembeli terverifikasi dari database.
7. **Peta Lokasi & Widget**: Dilengkapi alamat, Google Maps interaktif, dan tombol WhatsApp melayang (*floating widget*).

## Teknologi Yang Digunakan

* **Backend**: Node.js & Express.js
* **Template Engine**: EJS (Embedded JavaScript)
* **Database**: SQLite3 (tanpa perlu instalasi server database eksternal)
* **Styling**: Vanilla CSS (menggunakan CSS variables & Flexbox/Grid responsif)
* **Ikon**: Lucide Icons (CDN)

---

## Langkah Instalasi & Menjalankan Proyek

Pastikan Anda sudah menginstal **Node.js** di komputer Anda.

### 1. Instal Dependensi
Jalankan perintah berikut di terminal untuk memasang paket yang diperlukan (`express`, `ejs`, dan `sqlite3`):
```bash
npm install
```

### 2. Inisialisasi & Seeding Database
Jalankan seeder untuk membuat tabel database SQLite dan mengunggah produk serta ulasan contoh:
```bash
npm run seed
```
Perintah ini akan membuat file database lokal baru bernama `database/clothing_store.db`.

### 3. Jalankan Server Lokal
Jalankan server pengembangan lokal:
```bash
npm run dev
# atau
npm start
```

Setelah berhasil dijalankan, buka peramban Anda dan kunjungi:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## Struktur Folder Proyek
```text
contohweb/
├── config/
│   └── database.js         # Koneksi database SQLite
├── database/
│   ├── schema.sql          # Struktur skema tabel
│   ├── seed.js             # Skrip memasukkan data contoh
│   └── clothing_store.db   # File database SQLite (terbuat setelah seeding)
├── public/
│   ├── css/
│   │   └── style.css       # Desain sistem & responsivitas CSS
│   ├── js/
│   │   └── main.js         # Logika scroll, burger menu, dan pesan WhatsApp
│   └── images/             # Gambar aset produk & banner model
├── views/
│   ├── partials/
│   │   ├── header.ejs      # Navigasi EJS
│   │   └── footer.ejs      # Kaki halaman & floating widget EJS
│   └── index.ejs           # Template halaman utama
├── app.js                  # Entry point Express backend
├── package.json            # Daftar dependensi & script Node
└── README.md               # Panduan penggunaan
```
