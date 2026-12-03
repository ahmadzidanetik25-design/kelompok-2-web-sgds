# Catatan Pengujian

Isi kolom **Hasil** dengan Lulus atau Gagal setelah mencoba. Tuliskan catatan kalau ada yang perlu diperbaiki.

## 1. Pengujian Fungsi

| Kode | Yang diuji | Langkah | Hasil yang diharapkan | Hasil |
|---|---|---|---|---|
| T-01 | Halaman terbuka | Buka `index.html` di browser | Halaman tampil tanpa error | |
| T-02 | Menu navigasi | Klik tiap menu di atas | Pindah ke bagian yang sesuai | |
| T-03 | Menu tetap di atas | Gulir halaman ke bawah | Menu tetap terlihat | |
| T-04 | Kartu poin bahan | Lihat bagian Poin Bahan | 9 kartu tampil dalam 3 kategori | |
| T-05 | Tombol Hitung Tabungan | Klik pada kartu "Sisa sayur dan buah" | Pindah ke kalkulator, bahan sudah terpilih | |
| T-06 | Kalkulator | Pilih Sisa sayur dan buah, isi 2 kg, klik Tambah | Daftar bertambah, poin tampil 20 | |
| T-07 | Bonus poin | Centang "terpilah rapi" | Poin bertambah 20 | |
| T-08 | Tombol Kosongkan | Klik Kosongkan | Daftar kembali kosong | |
| T-09 | Tombol Tukar sekarang | Klik setelah menambah bahan | Muncul pesan berhasil, poin di menu bertambah | |
| T-10 | Berat tidak valid | Isi berat 0 atau kosong, klik Tambah | Tidak ada yang ditambahkan | |
| T-11 | Kotak poin | Klik "Poin Saya" di menu | Jendela terbuka, riwayat tampil | |
| T-12 | Tutup jendela | Klik tombol silang, area gelap, atau tekan Esc | Jendela tertutup | |
| T-13 | Tukar barang | Buka tab Tukar poin, klik Tukar pada barang yang poinnya cukup | Poin berkurang, tercatat di riwayat | |
| T-14 | Poin tidak cukup | Lihat barang yang poinnya kurang | Tombol Tukar nonaktif, tampil kekurangan poin | |
| T-15 | Jenis barang | Klik Bahan masak dan Alat berkebun | Daftar barang berganti | |
| T-16 | Data tersimpan | Muat ulang halaman (F5) | Poin dan riwayat tetap ada | |
| T-17 | Hapus riwayat | Klik Hapus semua riwayat dua kali | Riwayat dan poin kembali 0 | |

## 2. Pengujian Tampilan (Responsif)

| Kode | Lebar layar | Yang dicek | Hasil |
|---|---|---|---|
| R-01 | 1440 px (laptop) | Kartu 3 kolom, beranda 2 kolom | |
| R-02 | 768 px (tablet) | Kartu 1 kolom, tidak ada teks terpotong | |
| R-03 | 390 px (HP) | Tidak ada scroll ke samping, tombol mudah ditekan | |

Cara mengecek: tekan **F12**, lalu aktifkan mode perangkat (ikon HP dan tablet).

## 3. Pengujian Kualitas Kode

| Kode | Yang diuji | Alat | Hasil |
|---|---|---|---|
| Q-01 | HTML valid | validator.w3.org | |
| Q-02 | CSS valid | jigsaw.w3.org/css-validator | |
| Q-03 | Tidak ada error JavaScript | Tab Console di F12 | |
| Q-04 | Semua gambar punya teks `alt` | Cek manual di `index.html` | |
| Q-05 | Kontras warna cukup | contrastchecker.com | |

## 4. Browser yang Dicoba

| Browser | Versi | Hasil |
|---|---|---|
| Google Chrome | | |
| Mozilla Firefox | | |
| Microsoft Edge | | |
| Browser HP | | |

## 5. Temuan dan Perbaikan

| Tanggal | Temuan | Perbaikan |
|---|---|---|
| | | |
