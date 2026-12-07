# 🌿 Catatan Konsep — LAB 2 (Ayat Terkait metode RANTAI)

> Dibuat: 15 September 2026 · untuk **K26** (papan order `rencanakerja.md` bagian 0)
> Diminta Bapak: *“saya mau km buatkan apa pengertian dari kamu dari konsep lab2”*
> **Status: catatan pengertian saja — BELUM ada satu baris pun yang dikerjakan.**
> Sumber (dibaca langsung, bukan dugaan):
> `c:\data\bible\lab2.html` (kode asli, satu `<script>` pada baris 132979–133512) ·
> blueprint Lab 2 di `c:\data\bible\prompt.md` (paling lengkap: tahap 1–10) ·
> `c:\data\bible\hasillab2.md` · revisi di `c:\data\bible\agents.md` & `CHANGELOG.md` ·
> bukti lanjutan: `c:\data\bible\lab3.html` (logika lab2 disalin dengan awalan `rt-`).

---

## 1. Ringkasan satu paragraf

**Lab 2 memberi satu ayat, lalu menampilkan semua ayat yang berkaitan dengan ayat itu.
Ayat yang kita pilih TIDAK langsung masuk — ia dilihat dulu di sebuah kotak PRATINJAU,
baru setelah kita setuju (`✓ pilih`) ia menjadi BLOK PERMANEN di bawah. Kaitan terus
bertambah dari ayat yang baru itu, jadi terbentuk rantai ayat yang bisa dibaca bertingkat.**

Tujuan sebenarnya bukan “fitur”, tapi **supaya Bapak tidak tersesat** waktu menelusuri
ayat berkaitan: mudah kembali, mudah lanjut, mudah tahu tadi lewat jalan mana.
Intinya **menampilkan & menghubungkan ayat — BUKAN menafsirkan**.

---

## 2. Konsep inti yang paling mudah salah (inilah “jantung” lab2)

Ada **2 langkah terpisah, dan urutannya WAJIB**:

```
   ①  PRATINJAU                      ②  KOMIT
   klik chip nama ayat      →       klik  ✓ pilih  di kotak pratinjau
   → lihat isinya dulu              → baru jadi tetap/pemanen
   → belum diputuskan               → bloknya muncul di bawah
   → HANYA SATU slot:              → label jejaknya menumpuk (kumulatif)
     diklik lagi yang lain            → daftar kaitan MENUTUP lagi (rapat)
     yang lama hilang (bergantian)
```

> ⛔ **Jangan pernah menyingkat jadi satu klik.** Kalau klik chip langsung memasukkan
> ayat (tanpa pratinjau), itu **bukan** konsep lab2. Ini kesalahan yang paling sering
> terjadi dan paling mudah lolos.

**Kenapa harus ada dua langkah?** Karena kalau klik = langsung masuk:

1. Bapak tidak bisa “mengintip” tanpa mengotori rantai.
2. Ayat perantara bisa **ter-skip** (mis. mau lewat `Kejadian 21:2-5`, tapi terlanjur
   lompat ke `Ibrani 11:11`) — rantaian studinya jadi salah urut.
3. Setiap klik harus diikuti “hapus” kalau salah → melelahkan.

**Jalan keluar-nya:** di dalam kotak pratinjau, kaitan lanjutan ditampilkan
**abu-abu dan TIDAK bisa diklik**. Wajib `✓ pilih` dulu → ayat itu jadi blok permanen,
baru kaitan lanjutannya **biru & bisa diklik** (otomatis, karena blok permanen digambar
dengan `buatRefLink`). Jadi rantai **tidak mungkin** melompati ayat perantara.

---

## 3. Alur lengkap (yang saya pahami, dari layar)

### 3.1 Keadaan awal

```
Matius 1:2                                             ← ayat AKAR
  2 Abraham memperanakkan Ishak, Ishak memperanakkan
    Yakub, Yakub memperanakkan Yehuda dan saudara-
    saudaranya,
  [Kejadian 21:2-5] [Kejadian 25:26] [Kejadian 46:8-27] ... [Wahyu 7:5]
   ↑ 23 kaitan, SEMUA biru (bisa diklik), tetap terlihat selama kita bekerja
```

### 3.2 Klik chip = PRATINJAU (belum komit)

```
Matius 1:2
  2 Abraham memperanakkan Ishak...
  [Kejadian 21:2-5] [Kejadian 25:26] ... [Wahyu 7:5]      ← 23 chip TETAP terlihat

  ┌ Wahyu 7:5  ✓ pilih ───────────────────────────┐
  │ 5 Dari suku Yehuda dua belas ribu...          │  ← kotak pratinjau (garis kiri biru)
  │ Keluaran 1:2-4  Bilangan 13:4-16  ...         │  ← kaitan lanjutan: ABU-ABU, mati
  └───────────────────────────────────────────────┘
```

- Klik chip **lain** (mis. `Ibrani 7:14`) → kotak pratinjau **BERGANTI** — hanya **satu slot**,
  tidak menumpuk. Chip yang sedang dipratinjau diberi latar biru muda (`previewed`).

### 3.3 Klik `✓ pilih` = KOMIT (jadi tetap)

```
Matius 1:2
  2 Abraham memperanakkan Ishak...
  Wahyu 7:5, Ibrani 11:11                    ← LABEL JEJAK, menumpuk dipisah koma
                                              (kaitan 23 chip yang biru itu GANTI jadi ini)

Wahyu 7:5                                    ← BLOK PERMANEN baru, muncul DI BAWAH
  5 Dari suku Yehuda dua belas ribu...
  [Keluaran 1:2-4] ...                       ← sekarang BIRU, bisa diklik (lanjut rantai)

Ibrani 11:11                                 ← blok permanen kedua (urut ke bawah)
  11 Karena iman ia juga dan Sara...
  [Kejadian 18:11-14] ...
```

Empat hal yang terjadi bersamaan saat `✓ pilih`:

| # | Yang terjadi |
|---|--------------|
| 1 | Ayat itu **dictat di label jejak** — menumpuk, `Wahyu 7:5, Ibrani 11:11` (tidak saling mengganti) |
| 2 | **Blok permanen** baru muncul **di bawah** — berurutan, di bawah anak terakhir (tidak melompat) |
| 3 | Daftar chip yang terbuka **MENUTUP sendiri** → label tetap rapat |
| 4 | **1 jalur dicatat** di panel 🕒 Riwayat Jalur (mis. `Matius 1:2 → Wahyu 7:5`) |

### 3.4 Klik label jejak = lihat kaitan induknya lagi

- Klik `Wahyu 7:5` (label biru) → di bawahnya muncul **semua** kaitan induk (`Matius 1:2`)
  **KECUALI dirinya sendiri**. Klik lagi → menutup (buka/tutup). Jadi kaitan tidak hilang
  selamanya — cuma “dilipat” supaya layar rapi.

### 3.5 Riwayat Jalur (panel kiri, **selalu** tampil)

```
┌ 🕒 Riwayat Jalur ──────┐   ┌ 🌿 Rantai Ayat ───────────────────┐
│ 1. Matius 1:2 → Wahyu 7:5 → Ibrani 11:11                      │
│ 2. Matius 1:2 → Kejadian 21:2-5                               │
│ 3. Matius 1:2 → Wahyu 7:5                                     │
└────────────────────────┘   └───────────────────────────────────┘
         ↑ terbaru di ATAS        ↑ blok putih bertumpuk ke bawah
```

- Tiap `✓ pilih` = **1 jalur**, dari akar sampai ayat yang dipilih.
- Setiap nama ayat di riwayat = **link**. **Klik** → kolom kanan **meluncur** (smooth)
  ke blok ayat itu + disorot kuning ±2,5 detik. Bapak tidak perlu scroll/cari manual.
- **Arah sebaliknya:** tiap blok di kolom kanan punya tombol **📍** → menyorot **posisi
  ayat itu** di Riwayat Jalur (juga kuning, ±3 detik). Jadi sorot **dua arah**.
- Panel ini **tidak punya tombol sembunyi/tampil** — sengaja selalu tampil.

### 3.6 Hapus ayat (bukan cuma satu ayat — satu cabang)

- Tiap blok punya **✕** di judulnya. Konfirmasi **2 langkah**:
  1. *“Hapus ayat?”* → **Lanjut →**
  2. *“⚠️ Konfirmasi hapus cabang”* + **daftar semua ayat yang akan terhapus**
     (ayat itu + SEMUA cabang di bawahnya) → **Ya, hapus semuanya**
- Sementara konfirmasi terbuka, jalur yang terdampak **ditandai garis merah** di Riwayat Jalur.
- **Klik di luar kotak** → modal menyusut jadi tombol 🗑 kecil di pojok kanan bawah;
  kolom 1 & 2 tetap terlihat tapi **terkunci** (hanya lihat). Klik 🗑 → konfirmasi terbuka lagi.
- ❌ **Tidak ada konsep edit.** Untuk mengubah = hapus dulu (beserta cabangnya), lalu pilih ulang.
- Menghapus akar (`Matius 1:2`) = **reset** ke ayat awal.

### 3.7 Tombol lain

| Tombol | Guna |
|--------|------|
| ⬆ **ke atas** (pojok) | meluncur ke akar rantai (biar tidak tersesat di rantai panjang) |
| 📄 **agents.md / 📋 hasillab2.md** (pojok atas) | membaca dokumen lab2 di dalam aplikasi |
| **🌿 Rantai Ayat** (judul kolom kanan) | nama resmi kolomnya |
| **🕒 Riwayat Jalur** (judul panel kiri) | nama resmi panelnya |

---

## 4. Istilah — kamus kecil

| Istilah | Arti di lab2 |
|---------|--------------|
| **ayat akar** | ayat paling atas, titik mulai rantai |
| **kaitan** (ayat terkait) | ayat yang berkaitan menurut data silang |
| **chip** | nama ayat yang bisa diklik (mis. `Kejadian 21:2-5`) |
| **entah pratinjau** | kotak “lihat dulu” — belum pemanen |
| **komit** | menjadikan ayat tetap (klik `✓ pilih`) |
| **label jejak** | daftar ayat yang sudah dipilih di bawah satu blok, dipisah koma |
| **blok** | satu ayat yang sudah permanen (judul + teks + kaitan) |
| **rantai** | semua blok yang bertumpuk ke bawah |
| **jalur** | satu perjalanan dari akar sampai ayat yang dipilih (dipakai Riwayat) |
| **rentang** | kaitan yang berupa beberapa ayat, mis. `1 Tes 4:14-17` → 4 ayat ditampilkan |
| **ref** | satuan data satu kaitan: `[nomorKitab, pasal, ayatAwal, ayatAkhir]` |
| **votes** | “kekuatan” kaitan di data — **TIDAK dipakai untuk urutan** (lihat 5.3) |

**Catatan nomor kitab:** Kejadian = 1 … Matius = 40 … Wahyu = 66.
Jadi `≥ 40` = Perjanjian Baru.

---

## 5. Aturan yang saya catat (hasil pelajaran Bapak — JANGAN diulang salahnya)

### 5.1 Bentuknya: blok putih bertumpuk — bukan yang lain
Metode final = **blok putih bertumpuk ke bawah**. Bapak **sudah 2–3× menolak** konsep lain
(**breadcrumb**, **pohon lipat**, sistem “lebih pintar” lain) dan minta kembali ke blok
putih. Jadi jangan usulkan bentuk lain lagi.

### 5.2 Pratinjau dulu, komit kemudian
Sudah dijelaskan di bagian 2. Ini aturan nomor dua yang paling sering dilanggar.

### 5.3 Urutan kaitan = urutan kitab, BUKAN votes
Data silang aslinya urut “votes” (paling kuat di atas). Di lab2 diurut ulang
menurut **nomor kitab** (`x[0] - y[0]`) karena **mata lebih mudah mencari**
`Kejadian → Matius → …` daripada urutan “paling kuat”.
**Catatan penting:** di modul baca Alkitab (aplikasi utama) silang **tidak** diurut
(tetap votes) — jadi boleh beda. Tapi di **Rantai Ayat**, urut kitab.

### 5.4 1 ayat = 1 blok (dedup), tapi link tetap bisa diklik
- Kalau ayat yang sama sudah jadi blok di mana pun → **jangan** tambah blok baru;
  cukup **sorot** blok yang sudah ada itu.
  Alasannya dari Bapak: Rantai = **tumpukan bacaan**; ayat sama → kaitannya pasti sama,
  jadi dobel cuma membuang tempat.
- Tapi **link/chip kaitan TIDAK boleh diabu-abukan atau dimatikan**. Ayat yang sama
  boleh ditelusuri lagi lewat **jalan berbeda** menuju tujuan berbeda.
  (Percobaan mengabu-abukan link dengan penanda “sudah di jalur” **pernah dibuat lalu
  DIBUANG** — itu keliru.)
- **Riwayat Jalur SELALU mencatat jalur baru** tiap `✓ pilih`, walau ayatnya sudah jadi blok.
  Sebab Riwayat = **navigasi** (boleh memuat ayat sama berkali-kali, di jalur berbeda),
  sedangkan Rantai = **tumpukan bacaan** (1 ayat = 1 blok).
- Data silang bersifat tetap (kunci = ayat) → ayat sama selalu punya cabang sama → dedup aman.

### 5.5 Hal-hal kecil yang sudah “dibakukan” — jangan diubah sendiri

| Hal | Ketentuan |
|-----|-----------|
| Nomor ayat di teks | **superscript** kecil (`¹ ² ³`), bukan tulisan biasa |
| Perkataan Yesus | teks **merah** (data sudah punya penandanya) |
| Label jejak | dipisah **koma**, dan koma itu **menempel** ke label berikutnya (`(idx ? ', ' : '') + nama`), plus `white-space: nowrap` |
| Kaitan berentang | **semua** ayat dalam rentang ditampilkan (`1 Tes 4:14-17` → 4 ayat) |
| Kaitan berentang lanjut | kaitan lanjutan ditanyakan pada **ayat pertama** rentang itu |
| Kedalaman | tiap tingkat blok **menjorok ke kanan** sedikit (maks 90px) → kelihatan tingkatnya |
| Ditandai “posisi sekarang” | blok terakhir yang dikomit diberi **garis hijau** di tepi kiri |
| Satu slot pratinjau | diklik yang lain → yang lama **hilang**, tidak menumpuk |

### 5.6 Teknis (lab2 = contoh mandiri, bukan aplikasi ANodes)

| Hal | Di lab2 |
|-----|---------|
| Berkas | **satu file** `lab2.html` (11,6 MB) — data **ditanam** di dalam berkas |
| Membuka | double-klik, jalan di `file://` — **tanpa server** · di HP juga (harus dikirim berkasnya) |
| Data | `window.__ALK` (alkitab) + `window.__SILANG` (silang) — kalau kosong ada cadangan `crossData` |
| Tanda untuk HP | wajib `<meta name="viewport">` — tanpa itu HP menganggap lebar desktop → tulisan kecil |
| Riwayat | hanya di memori — **hilang kalau halaman disegarkan** (belum disimpan) |

---

## 6. Struktur kode — untuk pegangan kalau nanti dibangun lagi

**Peta sederhana:** satu `<script>` di akhir berkas; fungsi-fungsinya begini:

```
   DATA          getRefs(key) · ambilTeks(r) · keyOf(r) · samaKey(a,b)
   TAMPIL        fmtRef(r) · labelRef(r) · renderIsi(list) · text(s)
   BANGUN        buatBlok(r, jalur) · tambahBlok(induk, r) · renderBlok(blok)
   DUA LANGKAH   buatRefLink(r, blok) = pratinjau · komit(blok, r) = ✓ pilih
   PRATINJAU     renderPratinjau(blok)   (di sini kaitan lanjutan pakai `ref-mati`)
   PANEL         renderHistori() · sorotBlok(key) · sorotJalur(key)
   HAPUS         refBlok · kumpulkanSubtree · hapusSubtree · bukaHapus
                 renderHapusModal · tutupHapus · minimHapus · bukaLagiHapus
```

**“Ingatan” tiap blok disimpan sebagai sifat pada elemennya (bukan di variabel global):**

| Sifat | Isinya |
|-------|--------|
| `_jalur` | jalan dari akar sampai blok ini (array ref) |
| `_dipilih` | ayat-ayat yang sudah dikomit di bawah blok ini (label jejak) |
| `_preview` | ayat yang sedang dipratinjau (atau kosong) |
| `_expand` | label yang daftar kaitannya sedang dibuka (atau kosong) |
| `_parent` · `_children[]` · `_lastChild` | hubungan induk–anak (untuk urutan & hapus cabang) |
| `dataset.key` | penanda ayat (`"40.1.2"`) — dipakai mencari blok |

**Data di luar blok:** `histori[]` (daftar jalur) · `keysSedangHapus` (penanda merah saat
konfirmasi hapus) · `hapusTarget` · `hapusStep` · `blokAktif` (garis hijau posisi sekarang).

---

## 7. Bukti bahwa konsep ini “yang benar”: sudah disalin ke LAB 3

Ini penting — **konsep lab2 sudah pernah dipindahkan** ke lab3 (`lab3.html`) sebagai
tampilan ke-4 **“🌿 Rantai Ayat”**, dengan semua nama diberi awalan `rt-`
(`rt-blok`, `rt-ref`, `rt-pratinjau`, `rt-pilih`, `rt-hist`, `rt-blok-hapus`, …).

Catatan revisinya: *“Logika lab2 disalin prefix `rt-`: pratinjau 1 slot + `✓ pilih`,
label kumulatif koma, blok putih bertumpuk, ref pratinjau abu-abu, dedup blok + histori
selalu catat, Riwayat Jalur ↔ sorot dua arah (klik / 📍), hapus subtree 2 langkah + minim
+ kunci.”*

Artinya: yang sekarang ada di ANodes (versi yang Bapak rasa “kurang tepat”) itu **versinya
lab3**, bukan lab2 penuh. Perbedaannya bisa dilihat di bagian 8.

---

## 8. 🌿 Kalau nanti dipakai di plugin ANodes — perbandingan jujur

> ⚠️ **Ini bagian WAWASAN saja. Belum ada yang dikerjakan** (sesuai perintah Bapak).
> Saya juga **belum masuk/ubah** satu berkas plugin pun.

Yang sudah ada di ANodes (`plugin/ayat-terkait/tampilan.js`, butir a–g ✅):

```
 1  Tentang kedatangan Tuhan kita ...
    ┌ Ayat terkait (10)            ✕ ┐
    │ [Kejadian 49:10] [Matius 24:31]│  ← chip: KALAU DIKLIK, teks ayat
    └────────────────────────────────┘    langsung muncul dalam blok putih
    → kaitan lanjutan: TOMBOL “ayat terkait (n)” (harus ditekan dulu)
    → [✕] menutup blok
```

Yang ada di **lab2**, tapi **belum ada** di ANodes:

| # | Konsep lab2 | Di ANodes sekarang | Kenapa penting |
|---|-------------|--------------------|----------------|
| 1 | **Pratinjau dulu** (1 slot, gantian) + tombol **`✓ pilih`** | ❌ tidak ada — klik chip = langsung terbuka | mencegah ayat perantara ter-skip; bisa “ngintip” tanpa mengotori rantai |
| 2 | **Label jejak kumulatif** (`Wahyu 7:5, Ibrani 11:11`) menggantikan deretan chip | ❌ tidak ada — deretan chip tetap di tempatnya | layar tidak penuh; jelas sudah lewat mana |
| 3 | **Kaitan di dalam pratinjau abu-abu & mati** | ⚠️ ada versi-nya (tombol harus ditekan) | penjaga supaya rantai tidak melompat |
| 4 | **Riwayat Jalur** (panel) + sorot **dua arah** (link ↔ 📍) | ❌ tidak ada | alat “tidak tersesat” — inti tujuan fitur |
| 5 | **Hapus 1 cabang penuh**, konfirmasi 2 langkah, jalur merah | ⚠️ hanya [✕] per blok | kalau salah pilih, bisa dibersihkan rapi |
| 6 | **1 ayat = 1 blok** (dedup) + sorot kalau sudah ada | ✅ ada (kedip kuning) — **sama** | jangan dobel |
| 7 | Kaitan berentang ditampilkan lengkap | ✅ ada — **sama** | |
| 8 | Urut **urutan kitab**, bukan votes | ✅ ada — **sama** | |
| 9 | Data 344.100 kaitan, ambil teks sekaligus (`ambilAyatBanyak`) | ✅ ada — mesin & data **sudah benar** | jangan dibongkar |

**Kesimpulan saya:** yang **beda** bukan mesin/data — mesin, data, cara ambil ayat, dan
pintu masuk gudang sudah benar. Yang beda **tampilannya**: ANodes baru memakai **potongan
lab3**; lab2 punya **dua langkah + jejak + riwayat** yang membuat alurnya terasa “benar”.

**Dan temuan tentang catatan lama K25 h:** dua-duanya benar, hanya untuk **keadaan berbeda** —

| Keadaan | Yang benar |
|---------|-----------|
| **Sebelum** dipilih (baru lihat-lihat) | **tertutup** — hanya chip bertulis `ayat terkait (10)` (ini yang Bapak sebut “tombol”) |
| **Sesudah** `✓ pilih` | **terbuka** — anak muncul di bawah induk (seperti lab2/lab3) |

Jadi dulu saya menyangka “bawaan harus tertutup” — sekarang jelas: yang Bapak rasakan
kurang itu **langkah pratinjaunya** (dan jejak + riwayat), bukan soal buka–tutup saja.

---

## 9. Rumusan pendek (kalau mau saya ulang dalam 3 baris)

1. Satu ayat → **semua kaitannya tampil** sebagai chip (urut kitab).
2. Klik chip → **lihat dulu** (1 slot, gantian) → setuju lewat **`✓ pilih`**.
3. Sudah setuju → jadi **blok tetap di bawah**, jalannya **tercatat di Riwayat**;
   salah? **hapus satu cabang** lalu pilih ulang.

---

## 10. Yang saya tunggu dari Bapak (belum dikerjakan apa pun)

1. Apakah pengertian di catatan ini **sudah sama** dengan maksud Bapak?
   Kalau ada yang salah tangkap, sebutkan bagian nomor berapa.
2. Kalau sudah sama — apakah **konsep lab2 penuh** (pratinjau + `✓ pilih` + jejak + Riwayat)
   yang dipakai untuk plugin 🔗 Ayat Terkait? Atau cukup sebagian (mis. tanpa Riwayat)?
3. Bentuk di ANodes: **ngikut lab2 apa adanya** (blok putih 1 kolom, tanpa kotak
   pembungkus), atau **disesuaikan** dengan halaman baca Alkitab ANodes (lebar 480px)?

Setelah Bapak jawab, saya **paparkan tahapannya dulu** (a, b, c …) — baru dikerjakan
satu per satu sesuai aturan kerja.
