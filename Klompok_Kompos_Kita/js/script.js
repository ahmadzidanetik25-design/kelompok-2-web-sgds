/* =====================================================
   script.js - Kompos Kita
   Isi file ini:
   1. Data bahan dan hadiah
   2. Penyimpanan data di browser
   3. Kartu "Poin Bahan"
   4. Kalkulator tukar poin
   5. Kotak poin (riwayat dan tukar barang)
   ===================================================== */

/* ---------- 1. DATA ---------- */

// Kategori bahan organik
var GRUP = [
  { label: "Kotoran", judul: "Kotoran ternak", ket: "Sumber nitrogen yang mempercepat pengomposan." },
  { label: "Hijau",   judul: "Bahan hijau",    ket: "Basah dan segar, kaya nitrogen." },
  { label: "Cokelat", judul: "Bahan cokelat",  ket: "Kering, kaya karbon, mengurangi bau dan kelebihan air." }
];

// Daftar bahan. g = nomor kategori di GRUP (0, 1, 2), poin = poin per kg
var BAHAN = [
  { g: 0, nama: "Kotoran ayam",          poin: 15, ikon: "🐔", ket: "Kotoran ayam petelur atau pedaging, lebih baik yang sudah dikeringkan." },
  { g: 0, nama: "Kotoran kambing",       poin: 15, ikon: "🐐", ket: "Kotoran kambing atau domba berbentuk butiran, mudah terurai." },
  { g: 0, nama: "Kotoran sapi",          poin: 12, ikon: "🐄", ket: "Kotoran sapi atau kerbau dari kandang, dicampur sisa pakan." },
  { g: 1, nama: "Sisa sayur dan buah",   poin: 10, ikon: "🥬", ket: "Kulit, batang, dan sisa potongan sayur atau buah dari dapur." },
  { g: 1, nama: "Ampas kopi dan teh",    poin: 8,  ikon: "☕", ket: "Ampas kopi dan kantong teh bekas yang tidak berplastik." },
  { g: 1, nama: "Potongan rumput segar", poin: 7,  ikon: "🌿", ket: "Rumput dan gulma hasil pangkasan halaman atau kebun." },
  { g: 2, nama: "Daun kering",           poin: 5,  ikon: "🍂", ket: "Daun gugur kering dari pekarangan, jalan, atau taman." },
  { g: 2, nama: "Jerami dan sekam",      poin: 10, ikon: "🌾", ket: "Jerami padi atau sekam sisa penggilingan." },
  { g: 2, nama: "Cangkang telur",        poin: 5,  ikon: "🥚", ket: "Cangkang telur bekas masak, dicuci lalu dihancurkan hingga remah." }
];

// Jenis barang yang bisa ditukar dengan poin
var JENIS_HADIAH = ["Alat rumah tangga", "Bahan masak", "Alat berkebun"];

// Daftar barang. k = nomor jenis di JENIS_HADIAH
var HADIAH = [
  { k: 0, nama: "Sapu lidi",           poin: 70,  ikon: "🧹" },
  { k: 0, nama: "Ember plastik",       poin: 100, ikon: "🪣" },
  { k: 0, nama: "Sabun cuci piring",   poin: 60,  ikon: "🧼" },
  { k: 0, nama: "Deterjen 800 g",      poin: 90,  ikon: "🧺" },
  { k: 1, nama: "Minyak goreng 1 L",   poin: 150, ikon: "🛢️" },
  { k: 1, nama: "Beras 1 kg",          poin: 120, ikon: "🍚" },
  { k: 1, nama: "Gula pasir 1 kg",     poin: 130, ikon: "🧂" },
  { k: 1, nama: "Telur 10 butir",      poin: 100, ikon: "🥚" },
  { k: 2, nama: "Sekop kecil",         poin: 90,  ikon: "⛏️" },
  { k: 2, nama: "Sarung tangan kebun", poin: 70,  ikon: "🧤" },
  { k: 2, nama: "Pot tanaman",         poin: 50,  ikon: "🪴" },
  { k: 2, nama: "Bibit tanaman",       poin: 40,  ikon: "🌱" },
  { k: 2, nama: "Kompos jadi 1 kg",    poin: 50,  ikon: "🍂" }
];

var BONUS_RAPI = 20;   // bonus poin kalau sampah terpilah rapi

/* ---------- 2. PENYIMPANAN DATA ---------- */

// data.riwayat berisi catatan tukar sampah dan tukar barang
var data = { riwayat: [] };

// Fungsi pendek untuk mengambil elemen berdasarkan id
function $(id) {
  return document.getElementById(id);
}

function muatData() {
  try {
    var teks = localStorage.getItem("kompos_kita_data");
    if (teks) {
      var hasil = JSON.parse(teks);
      if (Array.isArray(hasil.riwayat)) { data = hasil; }
    }
  } catch (e) {
    // kalau gagal membaca, pakai data kosong
  }
}

function simpanData() {
  try {
    localStorage.setItem("kompos_kita_data", JSON.stringify(data));
  } catch (e) {
    // kalau gagal menyimpan, itu abaikan
  }
}

// Total poin yang pernah didapat dari tukar sampah (buat untuk menentukan level)
function totalDidapat() {
  var total = 0;
  for (var i = 0; i < data.riwayat.length; i++) {
    if (data.riwayat[i].jenis === "sampah") { total += data.riwayat[i].poin; }
  }
  return total;
}

// Saldo poin = poin didapat dikurangi poin yang sudah dipakai
function saldoPoin() {
  var saldo = 0;
  for (var i = 0; i < data.riwayat.length; i++) {
    var r = data.riwayat[i];
    if (r.jenis === "sampah") { saldo += r.poin; } else { saldo -= r.poin; }
  }
  return saldo;
}

function levelAnggota(poin) {
  if (poin >= 500) { return "Pahlawan Kompos"; }
  if (poin >= 100) { return "Aktif"; }
  return "Pemula";
}

function waktuSekarang() {
  return new Date().toLocaleString("id-ID", {
    day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
  });
}

// Pesan kecil yang muncul sebentar di bawah layar
var timerPesan;
function tampilkanPesan(teks) {
  var el = $("toast");
  el.textContent = teks;
  el.hidden = false;
  clearTimeout(timerPesan);
  timerPesan = setTimeout(function () { el.hidden = true; }, 2600);
}

// Mengubah karakter khusus supaya aman ditulis ke HTML
function aman(teks) {
  return String(teks).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}

/* ---------- 3. KARTU POIN BAHAN ---------- */

function buatKartuBahan() {
  var html = "";
  for (var g = 0; g < GRUP.length; g++) {
    html += '<div class="grp k' + g + '"><h3>' + GRUP[g].judul + '</h3>';
    html += '<p class="small">' + GRUP[g].ket + '</p><div class="pgrid">';
    for (var i = 0; i < BAHAN.length; i++) {
      var b = BAHAN[i];
      if (b.g !== g) { continue; }   // lewati bahan dari kategori lain
      html += '<div class="pc">';
      html += '<div class="top"><div class="ic" aria-hidden="true">' + b.ikon + '</div>';
      html += '<span class="bd">' + GRUP[g].label + '</span></div>';
      html += '<h4>' + b.nama + '</h4>';
      html += '<div class="pr">' + b.poin + ' poin <small>/ kg</small></div>';
      html += '<p class="d">' + b.ket + '</p>';
      html += '<div class="acts"><button class="btn" type="button" data-i="' + i + '">+ Hitung Tabungan</button></div>';
      html += '</div>';
    }
    html += '</div></div>';
  }
  $("grupHarga").innerHTML = html;
}

// Klik "Hitung Tabungan": pilih bahan itu di kalkulator lalu pindah ke sana
$("grupHarga").onclick = function (e) {
  var tombol = e.target.closest("button");
  if (!tombol) { return; }
  $("bahan").value = tombol.getAttribute("data-i");
  $("kalkulator").scrollIntoView();
  $("kg").focus({ preventScroll: true });
};

/* ---------- 4. KALKULATOR ---------- */

var daftarTukar = [];   // bahan yang sudah ditambahkan, contoh: { i: 3, kg: 2 }

// Mengisi pilihan bahan di menu dropdown
function isiPilihanBahan() {
  for (var i = 0; i < BAHAN.length; i++) {
    var opsi = document.createElement("option");
    opsi.value = i;
    opsi.textContent = BAHAN[i].nama + " (" + BAHAN[i].poin + " poin/kg)";
    $("bahan").appendChild(opsi);
  }
}

// Poin satu bahan = berat x poin per kg
function poinBahan(item) {
  return Math.round(item.kg * BAHAN[item.i].poin);
}

// Total poin semua bahan + bonus (kalau dicentang)
function hitungPoin() {
  var total = 0;
  for (var i = 0; i < daftarTukar.length; i++) { total += poinBahan(daftarTukar[i]); }
  if (daftarTukar.length > 0 && $("rapi").checked) { total += BONUS_RAPI; }
  return total;
}

// Menampilkan daftar bahan dan total di kartu kalkulator
function tampilkanDaftar() {
  var html = "";
  var totalKg = 0;
  if (daftarTukar.length === 0) {
    html = '<li class="small"><span>Belum ada bahan. Tambahkan dulu.</span></li>';
  }
  for (var i = 0; i < daftarTukar.length; i++) {
    var item = daftarTukar[i];
    totalKg += item.kg;
    html += '<li><span>' + BAHAN[item.i].nama + ' · ' + item.kg + ' kg</span>';
    html += '<span class="pts">+' + poinBahan(item) + ' poin</span></li>';
  }
  $("daftar").innerHTML = html;
  $("rp").textContent = (Math.round(totalKg * 10) / 10) + " kg";
  $("poinTotal").textContent = hitungPoin();
}

$("tambah").onclick = function () {
  var kg = parseFloat($("kg").value);
  if (!(kg > 0)) { return; }   // abaikan kalau berat kosong atau 0
  daftarTukar.push({ i: Number($("bahan").value), kg: kg });
  tampilkanDaftar();
};

$("reset").onclick = function () {
  daftarTukar = [];
  tampilkanDaftar();
};

$("rapi").onchange = tampilkanDaftar;

// Tombol "Tukar sekarang": simpan ke riwayat dan tambah poin
$("simpan").onclick = function () {
  if (daftarTukar.length === 0) {
    tampilkanPesan("Tambahkan bahan dulu sebelum menukar.");
    return;
  }
  var totalKg = 0;
  var nama = [];
  for (var i = 0; i < daftarTukar.length; i++) {
    totalKg += daftarTukar[i].kg;
    nama.push(BAHAN[daftarTukar[i].i].nama + " " + daftarTukar[i].kg + " kg");
  }
  var poin = hitungPoin();
  // unshift = taruh di urutan paling atas (riwayat terbaru di atas)
  data.riwayat.unshift({
    jenis: "sampah", tgl: waktuSekarang(), ket: nama.join(", "),
    kg: Math.round(totalKg * 10) / 10, poin: poin
  });
  simpanData();
  daftarTukar = [];
  $("rapi").checked = false;
  tampilkanDaftar();
  perbaruiMenu();
  tampilkanPesan("Tukar berhasil. +" + poin + " poin");
};

/* ---------- 5. KOTAK POIN (di menu atas) ---------- */

var jenisAktif = 0;   // jenis barang yang sedang dipilih di tab "Tukar poin"

function perbaruiMenu() {
  $("poinNav").textContent = saldoPoin().toLocaleString("id-ID");
}

// Berpindah antara tab "Riwayat tukar" dan "Tukar poin"
function pilihTab(nama) {
  var riwayat = (nama === "riwayat");
  $("pRiw").hidden = !riwayat;
  $("pTukar").hidden = riwayat;
  $("t1").setAttribute("aria-selected", String(riwayat));
  $("t2").setAttribute("aria-selected", String(!riwayat));
}

// Menggambar isi jendela poin
function tampilkanJendelaPoin() {
  var saldo = saldoPoin();
  $("saldoEl").textContent = saldo.toLocaleString("id-ID");
  $("lvl").textContent = "Level: " + levelAnggota(totalDidapat());

  // Tab riwayat
  var html = "";
  if (data.riwayat.length === 0) {
    html = '<p class="small">Belum ada riwayat. Tukar sampah lewat kalkulator untuk mulai mengumpulkan poin.</p>';
  }
  for (var i = 0; i < data.riwayat.length; i++) {
    var r = data.riwayat[i];
    var dapat = (r.jenis === "sampah");
    html += '<div class="rw"><div>';
    html += '<b>' + (dapat ? "Tukar sampah" : "Tukar barang") + '</b>';
    html += '<div class="small">' + aman(r.tgl) + '</div>';
    html += '<div>' + aman(r.ket) + '</div>';
    if (dapat) { html += '<div class="small">' + aman(r.kg) + ' kg</div>'; }
    html += '</div><span class="' + (dapat ? "up" : "down") + '">';
    html += (dapat ? "+" : "−") + r.poin + ' poin</span></div>';
  }
  $("pRiw").innerHTML = html;

  // Tab tukar poin: tombol jenis + daftar barang
  var isi = '<div class="kats">';
  for (var j = 0; j < JENIS_HADIAH.length; j++) {
    isi += '<button type="button" class="kat" data-k="' + j + '" aria-pressed="' + (j === jenisAktif) + '">' + JENIS_HADIAH[j] + '</button>';
  }
  isi += '</div><p class="small">Barang contoh. Ambil di rumah kompos atau minta diantar saat penjemputan.</p>';
  for (var n = 0; n < HADIAH.length; n++) {
    var h = HADIAH[n];
    if (h.k !== jenisAktif) { continue; }
    var cukup = saldo >= h.poin;
    isi += '<div class="rw"><div><span aria-hidden="true">' + h.ikon + '</span> <b>' + h.nama + '</b>';
    isi += '<div class="small">' + h.poin + ' poin' + (cukup ? '' : ' · kurang ' + (h.poin - saldo) + ' poin') + '</div></div>';
    isi += '<button class="btn' + (cukup ? '' : ' line') + '" data-h="' + n + '" type="button"' + (cukup ? '' : ' disabled') + '>Tukar</button></div>';
  }
  $("pTukar").innerHTML = isi;
  perbaruiMenu();
}

function bukaJendela() {
  tampilkanJendelaPoin();
  pilihTab("riwayat");
  $("hapus").textContent = "Hapus semua riwayat";
  $("ov").hidden = false;
  $("tutup").focus();
}

function tutupJendela() {
  $("ov").hidden = true;
  $("poinBtn").focus();
}

$("poinBtn").onclick = bukaJendela;
$("tutup").onclick = tutupJendela;
$("t1").onclick = function () { pilihTab("riwayat"); };
$("t2").onclick = function () { pilihTab("tukar"); };

// Klik area gelap di luar jendela = tutup
$("ov").onclick = function (e) {
  if (e.target === this) { tutupJendela(); }
};

// Tekan tombol Esc = tutup
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !$("ov").hidden) { tutupJendela(); }
});

// Klik di tab "Tukar poin": ganti jenis atau tukar barang
$("pTukar").onclick = function (e) {
  var tombolJenis = e.target.closest("button[data-k]");
  if (tombolJenis) {
    jenisAktif = Number(tombolJenis.getAttribute("data-k"));
    tampilkanJendelaPoin();
    return;
  }
  var tombol = e.target.closest("button[data-h]");
  if (!tombol || tombol.disabled) { return; }
  var barang = HADIAH[Number(tombol.getAttribute("data-h"))];
  if (saldoPoin() < barang.poin) { return; }   // poin tidak cukup
  data.riwayat.unshift({ jenis: "barang", tgl: waktuSekarang(), ket: barang.nama, poin: barang.poin });
  simpanData();
  tampilkanJendelaPoin();
  tampilkanPesan("Berhasil menukar " + barang.nama);
};

// Tombol hapus riwayat: klik dua kali untuk konfirmasi
$("hapus").onclick = function () {
  if (this.textContent !== "Yakin? Klik lagi") {
    this.textContent = "Yakin? Klik lagi";
    return;
  }
  data = { riwayat: [] };
  simpanData();
  tampilkanJendelaPoin();
  this.textContent = "Hapus semua riwayat";
};

/* ---------- 6. MULAI ---------- */
// Dijalankan sekali saat halaman dibuka
muatData();
buatKartuBahan();
isiPilihanBahan();
perbaruiMenu();
