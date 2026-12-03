# Dokumen Kebutuhan

## 1. Tujuan

Memberi informasi tentang kompos organik dan mengajak masyarakat memilah serta menukar sampah organik menjadi poin.

## 2. Pengguna

- Warga rumah tangga yang ingin belajar memilah sampah.
- Pengurus RT/RW, sekolah, dan kelompok tani.

## 3. Kebutuhan Fungsional

| Kode | Kebutuhan | Prioritas |
|---|---|---|
| F-01 | Beranda berisi judul ajakan, tombol, dan gambar | Tinggi |
| F-02 | Penjelasan tentang kompos dan SDGs | Tinggi |
| F-03 | Daftar poin per kg untuk tiap bahan organik (3 kategori) | Tinggi |
| F-04 | Kalkulator yang menghitung poin dari bahan dan berat | Tinggi |
| F-05 | Tombol "Tukar sekarang" menyimpan hasil ke riwayat dan menambah poin | Tinggi |
| F-06 | Kotak poin di menu menampilkan total poin | Tinggi |
| F-07 | Jendela poin menampilkan riwayat tukar | Sedang |
| F-08 | Poin bisa ditukar dengan barang dalam 3 jenis | Sedang |
| F-09 | Edukasi dan tips memilah sampah organik | Tinggi |
| F-10 | Daftar layanan, kontak, dan formulir pesan | Sedang |
| F-11 | Menu navigasi tetap terlihat di bagian atas | Sedang |

## 4. Kebutuhan Non-Fungsional

- Tampil baik di laptop dan HP (responsif).
- Teks mudah dibaca (ukuran isi 16 px, kontras warna cukup).
- Bisa dibuka langsung dari file tanpa server.
- Bahasa santai dan sopan.

## 5. Aturan Poin

- Poin = berat (kg) x poin per kg bahan, dibulatkan.
- Bonus +20 poin kalau sampah terpilah rapi.
- Poin bahan tidak lebih dari 15 per kg. Bahan umum rumah tangga sekitar 5-10 poin.
- Level anggota: Pemula (0-99), Aktif (100-499), Pahlawan Kompos (500 ke atas).

## 6. Peta Halaman

Satu halaman dengan tujuh bagian: Beranda, Tentang, Poin Bahan, Kalkulator, Edukasi, Layanan, Kontak. Tambahan: jendela Poin Saya.

## 7. Desain

| Unsur | Nilai |
|---|---|
| Warna utama | Hijau `#2E7D32`, hijau gelap `#1B5E20` |
| Warna aksen | Kuning `#F9A825`, cokelat `#8D6E63` |
| Latar | Putih `#FFFFFF`, hijau muda `#F1F8E9` |
| Teks | `#263238` |
| Font judul | Poppins (cadangan Arial) |
| Font isi | Inter (cadangan Arial) |
| Ukuran teks | H1 40 px, H2 36 px, H3 24 px, isi 16 px |

## 8. Batasan

- Data poin hanya tersimpan di browser yang dipakai (belum ada database dan akun).
- Formulir kontak belum mengirim data ke mana pun.
- Poin, barang, alamat, dan nomor WhatsApp masih contoh.
