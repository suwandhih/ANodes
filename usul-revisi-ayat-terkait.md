# 🔗 Usul Revisi — Plugin **Ayat Terkait** (logika lab2)

> Dibuat: 15 September 2026 · untuk **K25 butir h–o** + **K26 butir b** (papan order)
> Menjawab permintaan Bapak: *“bagian mana yg sudah dibuat di PlugIn ayat terkait ini yg akan di revisi”*
>
> ✅ **15 Sep 2026 — SEMUA BUTIR SUDAH DIKERJAKAN (B1–B13 · C1–C7).**
> Bapak bilang: *“supaya hari ini selesaikan masalah ayat terkait”* → logika lab2
> diterapkan sekaligus. Yang berubah:
> **B1/B2** pratinjau + `✓ pilih` · **B3** label jejak kumulatif · **B4/B5** chip
> pada baris polos, daftar tertutup sampai ditekan · **B6** kaitan lanjutan di pratinjau
> abu-abu & mati · **B7** hapus cabang 2 langkah · **B8/B9/B10/B11** bawaan “cukup tombol
> kecil” + teks keterangan · **B12** CSS `.at-*` ditambah · **B13** uji diperluas ·
> **C1–C5** wajib/cilik ikut jadi · **C6/C7 Riwayat Jalur** dikerjakan **cara A**
> (daftar menurun **di dalam halaman baca**) — panel samping **tidak perlu**.
> Berkas: `plugin/ayat-terkait/tampilan.js` (**ditulis ulang**) · `plugin/ayat-terkait/plugin.js`
> (keterangan) · `css/app.css` (CSS `.at-*`) · `tools/uji-toolbar.js` (**AF3–AF17 diperluas**).
> Uji: **352 uji, 0 gagal** di `index.html` **dan** `ANodes-1berkas.html`.
>
> ✅ **15 Sep 2026 (lebih dulu) — BUTIR B8/B9/l:** bawaan cara tampil = **TOMBOL**
> (`ayat terkait (n)`) — kaitan **tertutup**; ditekan → terbuka.
>
> Dasar: `catatan-konsep-lab2.md` (pengertian konsep lab2) + perintah Bapak 15 Sep 2026:
> **“yg dibuat adalah logikanya — penempatan/aturan tetap menggunakan aturan ANodes sekarang”**.

---

## 0. Jawaban atas pertanyaan Bapak (No. 2 & No. 3)

| Pertanyaan saya kemarin | Jawaban Bapak | Artinya bagi pekerjaan |
|---|---|---|
| **No. 2** — “Bentuknya ngikut lab2 apa adanya, atau disesuaikan ANodes?” | *“lab2 ini belum terhubung ke ANodes… **sistem lab2 ini pola kerja**, hasilnya ditempatkan pada ANodes untuk diolah user”* | ✅ **Pakai LOGIKA-nya**, ❌ **bukan** menyambung aplikasi lab2. Bentuk & letaknya dibuat dengan **cara ANodes** (halaman baca 480px, plugin, `.at-*`) — **bukan** menyalin layar lab2 (2 kolom 1060px, panel 300px). |
| **No. 3** — “ngikut lab2 apa adanya?” | *“jawabannya ada di no 2”* | ✅ Sama: **logika lab2, aturan/penempatan ANodes** |

**Jadi:** yang diambil = **cara kerjanya** (pratinjau → pilih → jejak → rantai → hapus cabang).
Yang dipakai sebagai wadah = **ANodes yang sudah ada** (halaman baca Alkitab, CSS `.at-*`,
gudang plugin 🧩, penyimpanan IndexedDB). ❌ Tidak menyentuh `lab2.html`, ❌ tidak menyentuh lab3.

---

## 1. Peta plugin yang sudah ada sekarang (yang dibicarakan di bawah)

```
plugin/ayat-terkait/
├─ data/silang.js   5.334 KB  = DATA kaitan (344.100 kaitan · 29.363 ayat)   ← ✅ tetap
├─ terkait.js         15,6 KB  = MESIN (muat data, IndexedDB, ambil kaitan)   ← ✅ tetap
├─ plugin.js           5,3 KB  = KETERANGAN plugin (nama, fitur, cara, pilihan) ← 🔄 sebagian
└─ tampilan.js        16,2 KB  = TAMPILAN (chip + blok di halaman baca)        ← 🔄 utama

css/app.css  baris 1813–1939  = 22 aturan `.at-*`                             ← 🔄 ditambah
tools/uji-toolbar.js          = uji AF1–AF17b                                 ← 🔄 diperbarui
```

**Sambungannya (yang membuat plugin bisa dicabut):**
`plugin/alkitab/tampilan.js` → **`tambahPenghias(fn)`** / **`jalankanPenghias(ctx)`** —
Alkitab memberi tahu tiap selesai menggambar pasal; plugin kaitan **mendaftarkan diri**.
✅ Ini **sudah benar** — jangan diubah.

**Pintu masuk:** kartu 🔗 di gudang 🧩 + baris di submenu **[🧩 ▼]** toolbar tulis. ✅ **Sudah benar.**

**Isi `tampilan.js` sekarang (20 bagian):**

```
  KUNCI_CARA 'anodes-ayat-terkait-cara'   ← penyimpan pilihan cara tampil
  CHIP_MAKS 60                            ← batas 60 kaitan digambar serentak
  blokMap, pasalTampil                    ← penanda anti-dobel
  kunciAyat, elSpan, pesan, tombolTutup   ← alat bantu
  caraTampil / simpanCaraTampil           ← pilihan “Langsung tampil” ⇄ “Cukup tombol kecil”
  hias(ctx)                               ← menempelkan kaitan di bawah tiap ayat
  tombolChip(...)                         ← tombol “ayat terkait (n)”
  daftarKaitan(...)                       ← kotak daftar + baris chip
  gambarChip(...)                         ← menggambar chip dari data
  bukaKaitan(...)                         ← KLIK CHIP = langsung membuka blok
  buangBlok(...)                          ← menghapus satu blok (+ anaknya)
  bersihkan / gambarUlang / hidupkan      ← pencabutan & penyegaran
```

---

## 2. 📋 DAFTAR REVISI — bagian mana yang berubah

> Tanda: ✅ **tetap** (sudah benar) · 🔄 **direvisi** (isi berubah) · 🆕 **baru** (belum ada) ·
> ⛔ **tidak disentuh sama sekali**

### A. Yang **SUDAH BENAR** — ✅ jangan dibongkar

| # | Bagian | Di mana | Kenapa tetap |
|---|--------|---------|--------------|
| A1 | **Data kaitan** 344.100 kaitan · 29.363 ayat | `data/silang.js` | datanya benar, tidak perlu dibuat ulang |
| A2 | **Mesin** `muat()`, `kaitan()`, `petaKaitanPasal()` | `terkait.js` | sudah sanggup melayani cara baru |
| A3 | **Simpanan cepat** IndexedDB kunci `silang` | `terkait.js` | cepat (±40 ms), tidak di localStorage |
| A4 | **`ANodesAlkitab.ambilAyatBanyak()`** | `plugin/alkitab/alkitab.js` | mengambil banyak ayat sekaligus — sudah cara terbaik |
| A5 | **Sambungan penghias** `tambahPenghias()` / `jalankanPenghias()` | `plugin/alkitab/tampilan.js` | resmi — membuat plugin bisa dicabut |
| A6 | **Pintu masuk** gudang 🧩 + submenu `[🧩 ▼]` | `plugin/ayat-terkait/plugin.js` + `js/plugin.js` | sudah sesuai ANodes |
| A7 | **Urut urutan kitab** (bukan votes) | `tampilan.js → daftarKaitan()` | sudah sama seperti lab2 |
| A8 | **Anti-dobel** (`blokMap` + kedip kuning) | `tampilan.js → bukaKaitan()` | sudah sama seperti lab2 |
| A9 | **Kaitan berentang** ditampilkan lengkap (mis. 4:14-17 → 4 ayat) | `tampilan.js → bukaKaitan()` | sudah sama |
| A10 | **Kaitan lanjutan** dihitung pada ayat **pertama** rentang | `tampilan.js → bukaKaitan()` | sudah sama seperti lab3 |
| A11 | **Batas 60 kaitan** + tombol “＋ n kaitan lagi” | `tampilan.js → daftarKaitan()` | menjaga halaman tidak berat |
| A12 | **`saatDipasang()` kosong** (sengaja) | `plugin.js` | menghindari data dimuat 2× |
| A13 | **Aturan plugin ANodes**: lepas plugin → tampilan dibuang, **catatan user tidak disentuh** | semua | aturan wajib ANodes |

### B. Yang **DIREVISI** — 🔄 inti pekerjaannya

| # | Bagian (fungsi) | Sekarang (salah/kurang) | Dijadikan (logika lab2) |
|---|-----------------|--------------------------|--------------------------|
| B1 | **`bukaKaitan()`** | Klik kaitan → **langsung** jadi blok permanen | 🆕 **`pratinjau(r)`** — klik kaitan = **hanya mengintip**, **1 slot** (ganti-ganti, tidak menumpuk). Blok permanen **belum** dibuat |
| B2 | — | *tidak ada* | 🆕 **`✓ pilih`** di kotak pratinjau → **komit** |
| B3 | — | *tidak ada* | 🆕 **Label jejak kumulatif** — deretan chip **diganti** label berjajar dipisah koma (`Yoh 4:7-11, Mrk 13:27`) |
| B4 | **`daftarKaitan()`** | Kotak `.at-daftar` + kepala + `✕` — **selalu** terbuka kalau cara = “Langsung tampil” | 🔄 jadi **baris chip polos** (tanpa kotak), dan **tertutup** sampai tombolnya ditekan |
| B5 | **`tombolChip()`** | Dipakai **dua-duanya**: (a) tombol “ayat terkait (n)”, (b) langkah lanjut kaitan | 🔄 **dipisah dua**: (a) tombol buka daftar (**tetap ada**) · (b) kaitan lanjutan jadi **chip** biasa |
| B6 | — | *tidak ada* | 🆕 **Kaitan di dalam pratinjau abu-abu & TIDAK bisa diklik** (pengganti cara “tombol harus ditekan”) |
| B7 | **`buangBlok()`** | Hapus **satu blok** (anaknya ikut karena DOM) | 🔄 **hapus satu cabang** + **konfirmasi 2 langkah** (menyebutkan ayat yang akan hilang) |
| B8 | **`caraTampil()` / `simpanCaraTampil()`** | Bawaan = `'buka'` (**langsung terbuka**) | 🔄 bawaan = `'chip'` (**cukup tombol kecil**) |
| B9 | **`pilihanTampil[]`** (`plugin.js`) | 2 pilihan; bawaan “Langsung tampil” | 🔄 “**Cukup tombol kecil**” jadi **bawaan**; pilihan “Langsung tampil” **dibuang** (tidak dipakai lagi) |
| B10 | **`fitur[]` · `cara[]` · `keterangan` · `ringkas`** (`plugin.js`) | menyebut *“ditampilkan **langsung** di bawah ayat”* | 🔄 teks disesuaikan: *“kaitan dibuka dengan menekan `ayat terkait (n)`”* |
| B11 | **`pesan()`** (toast) | *“kaitan langsung tampil di bawah ayat”* | 🔄 teks disesuaikan |
| B12 | **CSS `.at-*`** | 22 aturan (kotak `.at-daftar`, `.at-anak`) | 🔄 ditambah: `.at-ref`, `.at-ref-mati`, `.at-jejak`, `.at-pratinjau`, `.at-pratinjau-teks`, `.at-pilih`, `.at-blok-aktif`, `.at-riwayat*` |
| B13 | **Uji AF1–AF17b** | menguji “klik kaitan → langsung blok” | 🔄 diperbarui mengikuti alur 2 langkah + **uji baru** (pratinjau, komit, jejak, hapus cabang) |

### C. Yang **BARU** — 🆕 belum ada sama sekali

| # | Bagian | Bentuk di ANodes (bukan salinan lab2) | Perlu? |
|---|--------|----------------------------------------|--------|
| C1 | **Kotak pratinjau** | kotak garis-kiri biru, di dalam kaitan induk: judul + `✓ pilih` + teks ayat + kaitan lanjutan (abu-abu) | ✅ **wajib** (inti logika) |
| C2 | **Label jejak kumulatif** | baris di bawah judul ayat, mengapit deretan chip | ✅ **wajib** |
| C3 | **Hapus cabang 2 langkah** | modal gaya modal ANodes (bukan modal lab2) | ✅ **wajib** |
| C4 | **Tanda “posisi sekarang”** | garis hijau tepi kiri pada blok terakhir yang dipilih | ✅ kecil, berguna |
| C5 | **Tombol `📍`** di kepala blok | menyorot posisi ayat itu di daftar riwayat | 🟡 **ikut Riwayat** |
| C6 | **Riwayat Jalur** | di ANodes **tidak ada ruang panel 300px** (halaman 480px) → usul: **daftar kecil menurun** di bawah judul pasal (`.at-riwayat`) — atau **dibuka dari tombol** | 🟡 **Bapak putuskan** (boleh ditunda) |
| C7 | **Sorot kuning blok dari riwayat** | `scrollIntoView` + `.at-blok-sorot` | 🟡 ikut C6 |

### D. Yang **TIDAK DISENTUH** — ⛔

| Berkas / hal | Sebab |
|---|---|
| `index.html` | tidak perlu elemen baru — kaitan menumpang di dalam ayat |
| `js/editor.js` | editor catatan tidak berhubungan |
| `plugin/alkitab/**` | plugin Alkitab sudah menyediakan “pintu” (`tambahPenghias`) |
| `plugin/ayat-terkait/terkait.js` + `data/silang.js` + `tools/siapkan-data-silang.js` | mesin & data **sudah benar** |
| `js/plugin.js` | kontrak `pilihanTampil` sudah ada (baris 386–400) |
| `lab2.html` / `lab3.html` di `c:\data\bible` | ❌ Lab jangan diutak-atik — hanya diambil idenya |
| **Catatan Bapak** (localStorage) | tidak pernah disentuh plugin |

---

## 3. Bentuk sebelum ⇄ sesudah (halaman baca ANodes)

### 3.1 SEKARANG (bawaan “Langsung tampil”)

```
   2  Ia berkata: "Tuhan, Yohanes 4:7 ..."            ← ayat Alkitab
      ┌ Ayat terkait (10)                        ✕ ┐   ← kotak; chip selalu tampil
      │ [Kej 49:10] [Mat 24:31] [Mrk 13:27] ...    │
      └─────────────────────────────────────────────┘
         klik chip → langsung jadi blok putih:
         ┌ 📖 Kejadian 49:10                      ✕ ┐
         │ 10 Tongkat kerajaan tidak akan beranjak …│
         │ [ayat terkait (21)]                      │  ← tombol (harus ditekan)
         └──────────────────────────────────────────┘
```

### 3.2 SESUDAH (logika lab2, bentuk ANodes)

```
   2  Ia berkata ...

      ayat terkait (10)                    ← ⓐ TOMBOL kecil (bawaan — tertutup)
        │ (tekan)
        ▼
      [Kej 49:10] [Mat 24:31] [Mrk 13:27] [Ibr 7:14] ...   ← ⓑ chip, urut kitab
        │ klik salah satu chip → PRATINJAU (belum pilih)
        ▼
      ┌ Kejadian 49:10        ✓ pilih ┐                  ← ⓒ kotak pratinjau
      │ 10 Tongkat kerajaan tidak akan beranjak …        │   (1 slot — klik chip
      │ [Kej 22:18-19] [Why 5:5] ...   ← abu-abu & MATI  │    lain = berganti)
      └──────────────────────────────────────────────────┘
        │ tekan ✓ pilih → KOMIT
        ▼
      Kej 49:10, Mrk 13:27        ← ⓓ LABEL JEJAK (menumpuk, dipisah koma)
                                   (baris chip di atas menutup lagi — rapat)

      Kejadian 49:10              ← ⓔ BLOK PERMANEN, urut ke bawah
        10 Tongkat kerajaan tidak akan beranjak …
        ayat terkait (21)          ← kaitan lanjutannya: tombol biasa (bisa ditekan lagi)
```

**Empat hal yang terjadi saat `✓ pilih` (sama seperti lab2):**
1. Ayat dicatat di **label jejak** (menumpuk).
2. **Blok permanen** muncul di bawah blok induk (berurutan).
3. Baris chip **menutup sendiri** → tampilan rapat.
4. Kalau Riwayat dipakai: **1 jalur tercatat** (`Ayat asal → Kej 49:10`).

---

## 4. Perlukah Riwayat Jalur? (C6 — tolong Bapak putuskan)

| Pilihan | Bentuk | Kesan saya |
|---|---|---|
| **A. Dengan Riwayat** | daftar jalur di bawah judul pasal (karena halaman 480px tidak cukup untuk panel samping), tiap nama = link → meluncur + sorot blok | Paling dekat dengan **tujuan fitur** (“supaya tidak tersesat”), tapi **halaman jadi lebih panjang** dan lebih banyak kode |
| **B. Tanpa Riwayat (dulu)** | cukup pratinjau + `✓ pilih` + label jejak + hapus cabang | Halaman tetap bersih; “tidak tersesat” tetap terbantu karena **label jejak** menunjukkan jalan yang sudah dilewati. Riwayat bisa ditambah kemudian |

**✅ KEPUTUSAN AKHIR (15 Sep 2026): dipakai CARA A** — Bapak: *“saya mau coba cara A dulu…
kalau A sudah memadai, cara B tidak perlu”*. Jadi **Riwayat Jalur dibuat di dalam
halaman baca** (`#at-riwayat`, daftar menurun di bawah judul pasal) — **panel samping
(cara B) tidak dibuat**. Sudah jadi & diuji (`AF8c`, `AF10`, `AF10b`, `AF10c`).

---

## 5. Ringkasan satu tabel (untuk dibaca cepat)

| Bagian | Nasib | Catatan |
|---|---|---|
| Data + mesin + pengambil teks + sambungan + pintu masuk | ✅ **tetap** | sudah benar — jangan dibongkar |
| Cara membuka kaitan (klik = langsung buka) | ✅ **direvisi** | jadi **pratinjau** dulu |
| Tombol `✓ pilih` | ✅ **jadi** | satu-satunya tempat memutuskan |
| Label jejak kumulatif | ✅ **jadi** | mengganti deretan chip setelah dipilih |
| Kaitan di dalam pratinjau | ✅ **diubah** | abu-abu & tidak bisa diklik |
| Bawaan cara tampil | ✅ **diubah** | jadi “Cukup tombol kecil” (`ayat terkait (n)`) |
| Kotak pembungkus `.at-daftar` | ✅ **disederhanakan** | rapat setelah `✓ pilih` (hanya label jejak + `kaitan lainnya (n)`) |
| Hapus `✕` | ✅ **diperkuat** | hapus **satu cabang** + konfirmasi 2 langkah |
| Riwayat Jalur + 📍 + sorot | ✅ **jadi (cara A)** | daftar menurun di dalam halaman baca — panel samping tidak dibuat |
| Teks keterangan plugin (`fitur`, `cara`, dll) | ✅ **diperbarui** | mengikuti perilaku baru |
| CSS `.at-*` + uji AF | ✅ **ditambah/diperbarui** | wajib, supaya tidak ada yang rusak diam-diam |
| `index.html`, `js/editor.js`, `plugin/alkitab/**`, mesin, data | ⛔ **tidak disentuh** | — |

---

## 6. Status penutup (15 Sep 2026)

1. ✅ **Semua butir sudah dikerjakan** — B1–B13 & C1–C7 (Riwayat Jalur memakai **cara A**).
2. ✅ **Riwayat Jalur = cara A** (di dalam halaman baca) — cara B **tidak perlu**.
3. ✅ **Uji: 352 uji, 0 gagal** di `index.html` **dan** `ANodes-1berkas.html`.

> 📌 Cadangan sebelum perubahan sudah dibuat di `backups/` (tampilan.js, app.css, uji-toolbar.js).
> Mesin (`terkait.js`) & data (`silang.js`) **tidak disentuh sama sekali**.
> Kalau Bapak menemukan yang kurang, sebut saja bagiannya (mis. “B7”, “C4”) — tinggal ditambah.
