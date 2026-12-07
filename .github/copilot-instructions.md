# 🛑 ATURAN WAJIB — BACA SEBELUM MENJAWAB APA PUN

Proyek: **ANodes** (`C:\data\ANodes`) — aplikasi catatan + Alkitab, HTML/CSS/JS vanilla, `file://`, tanpa server.

---

## 0. ATURAN PALING SERING DILANGGAR AI — UJI HARUS SASARAN, BUKAN KESELURUHAN

### ❌ APA YANG SALAH (dilakukan hampir semua AI di proyek ini)

Setelah memperbaiki satu hal kecil, AI menjalankan **suite uji lengkap** "supaya yakin".
Akibatnya pemilik proyek menunggu **±4–7 menit untuk perubahan satu baris**.

Pemilik proyek menyatakannya begini:

> *“sifat uji ini menguji aplikasi keseluruhan.. jadi memang butuh waktu yg sangat lama..
> menurut saya secara normal adalah jika uji bukannya seharusnya **uji di lokasi atau di sasaran
> tepat diminta perbaikan** .. nah posisi itu saja yg di uji sudah benar atau belum...
> tapi yg saya curigakan uji keseluruhan .. di semua fungsi .. ini **tidak efektif**”*

> *“mengapa km pakai cara lama lagi.. padahal saya sudah minta bantu untuk tidak km lakukan..
> cari cara lain supaya tidak masuk lubang yg sama”*

> *“hampir semua AI melakukan sama seperti km lakukan.. suka pakai uji dibuat untuk keseluruhan..
> seolah tidak ambil pusing .. pokok semua..”*

### ✅ ATURAN (MUTLAK)

| # | Aturan |
|---|---|
| **1** | Satu revisi ⇒ **SATU blok sasaran**. Jalankan: `node tools/uji-sasaran.js <NAMA>` |
| **2** | ❌ **DILARANG** menjalankan `tools/uji-chrome.js --blok …` — **alatnya sendiri menolak** (`exit 2`). Jangan diakali dengan `--paksa`. |
| **3** | ❌ **DILARANG** menjalankan suite lengkap tanpa **izin eksplisit** pemilik proyek. |
| **4** | ❌ **DILARANG** menjalankan cara lambat **hanya untuk membandingkan**. Bukti bahwa cara lama lambat **sudah ada di dokumen ini** (tabel di bawah) — tidak perlu dibuktikan ulang dengan menjalankannya. **Ini kesalahan yang sudah terjadi.** |
| **5** | Gagal **2×** dengan pendekatan sama ⇒ **BERHENTI**, laporkan apa adanya, ganti pendekatan yang **berbeda jenis**. |
| **6** | Sebut **⏱️ perkiraan waktu SEBELUM mulai**, dan **waktu nyata** saat selesai. |

### 📊 BUKTI TERUKUR (2 Nov 2026 — jangan diukur ulang dengan menjalankannya)

| Cara | Baris | Ukuran | Pemuatan plugin | Muat data besar | Waktu |
|---|---|---|---|---|---|
| ❌ `uji-chrome.js --blok …` | 8.435 | 465,4 KB | **44× pasang/lepas** | **12×** | **±4–7 menit** |
| ✅ `uji-sasaran.js K92,K93` | **156** | **7,2 KB** | 1× | 1× | **10,9 detik** |

⇒ **54× lebih ringkas · ±30× lebih cepat.**

**🔴 SEBABNYA:** `window.__BLOK` di `tools/uji-cepat.js` **HANYA MENYARING LAPORAN**.
Seluruh **893 asersi** dan **43 blok** tetap dijalankan walau hanya 1 blok yang diminta.

### 🔍 CARA MEMBUKTIKAN SENDIRI (tanpa menjalankan apa pun)

```powershell
# berapa besar suite lengkap vs satu blok sasaran
(Get-Content tools/uji-cepat.js).Count                    # 8.435
(Get-Content tools/uji-blok/K92.js).Count                 # ~87
```

Atau lihat **log bukti nyata** yang ditulis otomatis setiap kali uji dijalankan:

```bash
node tools/cek-cara-uji.js          # tabel: kapan, mode apa, berapa detik
```

Log disimpan di **`artifacts/uji-log.txt`** — ditulis oleh **kedua** alat (sasaran & menyeluruh),
jadi tidak bisa disembunyikan.

---

## 1. CARA MEMBUAT BLOK SASARAN BARU

Buat `tools/uji-blok/<NAMA>.js` — kode berjalan **di browser**:

```js
/* K95 — judul singkat revisi */
(async () => {
  const L = [];
  const ok = (s, l) => L.push((s ? '✅ ' : '❌ ') + l);
  const tunggu = (ms) => new Promise(r => setTimeout(r, ms));
  try {
    const G = window.ANodesPlugin;
    // ⚠️ profil Chrome uji selalu BARU ⇒ pasang sendiri plugin yang dibutuhkan
    if (G && !G.dipasang('alkitab')) G.pasang('alkitab');
    await tunggu(1200);

    ok(true, 'K95-01 contoh');
    // … pemeriksaan HANYA pada bagian yang direvisi …
  } catch (e) {
    L.push('❌ K95 blok error — ' + (e && e.message ? e.message : e));
  }
  // ⚠️ WAJIB — kalau tidak diset, hasilnya tidak pernah terkirim (tampak "0 uji")
  (window.__HASIL_SASARAN = window.__HASIL_SASARAN || []).push.apply(
    window.__HASIL_SASARAN, L);
})();
```

| Aturan blok sasaran | Alasan |
|---|---|
| **Wajib** mengeset `window.__HASIL_SASARAN` (walau error) | kalau tidak, alat menunggu sampai timeout dan melaporkan “0 uji” |
| **Wajib** memasang plugin yang dibutuhkan sendiri | profil Chrome uji selalu **baru** |
| Uji **perilaku**, bukan jumlah pemanggilan fungsi | pendengar memegang referensi asli ⇒ hitungan panggilan **gagal palsu** (pelajaran K77i) |
| Uji tampilan pakai **`getComputedStyle`** di wadah tempat revisi | “menghitung elemen ≠ menguji yang terlihat” |
| ❌ Jangan menulis tanda ❌ di dalam **label** uji | penyaring kegagalan memakai `includes('❌')` ⇒ **gagal palsu** (sudah terjadi 5×) |

---

## 2. PERINTAH UJI YANG BENAR

```bash
node tools/uji-sasaran.js K92                              # ✅ ±10 dtk (SETIAP REVISI)
node tools/uji-sasaran.js K92,K93                          # ✅ beberapa blok
node tools/uji-sasaran.js K92 --berkas ANodes-1berkas.html # ✅ versi HP
node tools/uji-sasaran.js --daftar                         # daftar blok

node tools/uji-chrome.js                # ⚠️ SELURUH suite (±4–7 mnt) — HANYA bila diminta
node tools/uji-chrome.js --blok K92     # 🛑 DITOLAK (exit 2) — pagar sengaja
```

---

## 3. ATURAN KERJA LAIN (ringkas — rincian di `agents.md`)

| # | Aturan |
|---|---|
| 1 | Setiap order pemilik **DITULIS DULU** ke `rencanakerja.md` (papan order bagian 0), baru dikerjakan **satu butir per giliran** |
| 2 | **Ukur data dulu** sebelum memutuskan aturan. Pakai aturan **tersempit**. |
| 3 | **Backup** sebelum mengubah berkas (`backups/`) |
| 4 | Setiap perubahan tampilan **WAJIB** penanda versi (`const VERSI = 'v…'`) |
| 5 | Setiap selesai ⇒ perbarui **5 dokumen**: `agents.md` · `prompt.md` · `CHANGELOG.md` · `rencanakerja.md` · `panduan.md` |
| 6 | ❌ Jangan sentuh `C:\data\bible\` kecuali diminta |
| 7 | ❌ Jangan buat `rencanakerja-*.md` — **hanya satu** rencana kerja |
| 8 | Versi HP = `ANodes-1berkas.html` (hasil `node tools/buat-1-berkas.js`) — ❌ jangan kirim `index.html` |
| 9 | Proses background **wajib diumumkan**: *“sedang proses di background: [nama] — perkiraan ±N menit”* |
| 10 | 🔴 **APK WAJIB DIBANGUN ULANG** setiap kali berkas proyek berubah — lalu **BUKTIKAN** dengan `node tools/cek-apk.js` (lihat bagian 5) |

---

## 5. 🔴 APK TERTINGGAL — JEBAKAN YANG SUDAH TERJADI 4×

### ❌ APA YANG SALAH

Berkas proyek sudah diperbarui, `ANodes-1berkas.html` sudah baru, **tetapi
`artifacts/ANodes-webview-debug.apk` masih berisi HTML LAMA** ⇒ pemilik proyek memasang APK
dan berkata *“belum ada seperti pasted image”*.

**Sudah terjadi 4×:** **K78** (26 Okt) · **K79** (28 Okt) · **K95e** (2 Nov) · **K101** (6 Nov 2026).

**Bukti K101 (6 Nov 2026):** APK berisi penanda **`v3Nov-e`** (era K98) padahal sumber
**`v3Nov-j`** · `ANodesPengguna` **0 vs 17** · `ANodesBantuan` **0 vs 1** ·
`ANodesBerkas` **0 vs 3** · `ANodesPerikop` **0 vs 22** · `ANodesParalel` **0 vs 20** ·
`ANodesLinimasa` **0 vs 20** · aset **37.500.605 vs 40.858.550 byte**.

### ✅ ATURAN (MUTLAK)

| # | Aturan |
|---|---|
| **1** | Setiap kali menyentuh berkas yang ikut ke versi HP ⇒ **jalankan `node tools/cek-apk.js`** |
| **2** | Kalau **`exit 1`** ⇒ **WAJIB build ulang** (jangan bilang “sudah selesai”) |
| **3** | **`JAVA_HOME` wajib diset di proses yang SAMA** dengan `gradlew` — kalau tidak: *“JAVA_HOME is not set”* |
| **4** | **`gradlew clean` WAJIB** sebelum build — tanpa clean dex lama tertinggal ⇒ APK **+±10 MB** |
| **5** | **`versionCode` WAJIB dinaikkan** setiap build (sekarang **28**) — kalau sama, pemasangan di atas versi lama bisa **gagal** |
| **6** | ❌ **JANGAN percaya “BUILD SUCCESSFUL”** — buktikan dengan **membandingkan aset di dalam APK** |
| **7** | ❌ **JANGAN memanggil `gradlew` langsung** — `build-apk.bat` yang **menyalin** `ANodes-1berkas.html` → `app/src/main/assets/anodes.html` |

### 🔧 PERINTAH

```bash
node tools/cek-apk.js          # ✅ periksa (exit 1 = tertinggal)
```

```bat
set "JAVA_HOME=C:\Program Files\Android\Android Studio\jbr"
cd android-native && gradlew.bat clean && build-apk.bat
```

**Cara memeriksa tanpa alat:** ekstrak `assets/anodes.html` dari APK, bandingkan **SHA-256**
dengan `ANodes-1berkas.html`. Kalau **beda** ⇒ APK tertinggal.

---

## 6. KALAU RAGU

Baca `agents.md` bagian **0** (konsep inti) dan **`rencanakerja.md` bagian 0** (papan order).
Kalau masih ragu soal cakupan pekerjaan ⇒ **tanya pemilik proyek**, jangan menebak.