# Kompos Kita - Bank Sampah Organik

Website untuk publikasi tentang kompos dan bank sampah organik di lingkungan masyarakat Indonesia. Dibuat sebagai tugas web design memakai **HTML, CSS, dan JavaScript**.

## Struktur Folder

| Berkas atau folder | Fungsi |
|---|---|
| index.html | Struktur halaman |
| css/style.css | Tampilan dan tata letak |
| js/script.js | Kalkulator, poin, riwayat, dan tukar barang |
| assets/images/ | Gambar yang digunakan |
| docs/requirements.md | Dokumen kebutuhan |
| docs/testing.md | Catatan pengujian |
| README.md | Petunjuk menjalankan proyek |
| CHANGELOG.md | Riwayat perubahan |

## Cara Menjalankan

1. Ekstrak folder proyek.
2. Buka folder `kompos-kita` di VS Code.
3. Klik kanan `index.html`, pilih **Open with Live Server** (pasang ekstensi Live Server dulu). Atau cukup klik dua kali `index.html` agar terbuka di browser.

Pastikan ketiga folder (`css`, `js`, `assets`) tetap berada di samping `index.html`, karena `index.html` memanggil file di dalamnya.

## Fitur

- Menu navigasi berbentuk kotak dan kotak **Poin Saya** di menu atas.
- Daftar poin per kg untuk 9 bahan organik (3 kategori).
- Kalkulator tukar poin, dengan bonus +20 poin kalau sampah terpilah rapi.
- Riwayat tukar sampah dan tukar poin dengan barang (alat rumah tangga, bahan masak, alat berkebun).
- Edukasi memilah sampah, SDGs, layanan, dan kontak.

Data poin dan riwayat disimpan di browser (`localStorage`), jadi tidak hilang saat halaman dibuka ulang, tetapi hanya ada di browser yang dipakai.

## Teknologi

- HTML5, CSS3 (variabel warna, flexbox, grid, media query)
- JavaScript dasar (variabel, array, fungsi, event klik, DOM, localStorage)
- Font: Poppins dan Inter (dari Google Fonts, cadangan Arial)

## Tahapan Web Development Life Cycle

| Tahap | Yang dikerjakan | Berkas |
|---|---|---|
| 1. Perencanaan dan analisis | Menentukan tujuan, pengguna, dan kebutuhan | docs/requirements.md |
| 2. Desain | Menentukan warna, font, dan tata letak | docs/requirements.md (bagian Desain) |
| 3. Pengembangan | Menulis kode halaman | index.html, css/style.css, js/script.js |
| 4. Pengujian | Mengecek fungsi dan tampilan | docs/testing.md |
| 5. Peluncuran | Mengunggah ke hosting gratis (GitHub Pages atau Netlify) | - |
| 6. Pemeliharaan | Memperbaiki dan memperbarui isi | CHANGELOG.md |
