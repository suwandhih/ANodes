# 🤖 agents.md — Otak AI Proyek ANodes

> 🚀 **K107 (26 Nov 2026) — PROGRAM DIKIRIM KE GITHUB, SIAP PINDAH KE SERVER.** Repo **publik** `suwandhih/ANodes`
> + **GitHub Pages** aktif: **https://suwandhih.github.io/ANodes/** (build `built`, error null).
> **74 berkas wajib** (`index.html` · `css/` 2 · `js/` 10 · `plugin/` **13 plugin 57 berkas** · `worker/`) +
> 4 dokumen → **80 berkas · 42.700.804 B**. Dikirim dari folder **TERPISAH** `C:\data\ANodes-gh`
> (folder kerja `C:\data\ANodes` **tidak** diubah & **tidak** jadi repo git).
> 🔴 **`worker/_kredensial.json` (TURSO_TOKEN) DIKECUALIKAN** + masuk `.gitignore` — terbukti tidak ada di repo.
> ❌ Tidak ikut: `android-native` · `backups` · `artifacts` · `tools` · `ANodes-1berkas.html` · `agents*.md` ·
> `cat` · `peta-lab*` · `usul-*.md` · `catatan-konsep-*` · `node_modules`.
> ✅ **Terbukti di server:** 66 kitab · Wahyu 22:21 · penguat 66 kitab · kaitan 344.100 · paralel 31.102 ayat ·
> perikop 2.573 · kamus 2.978 · Yohanes 3 = 36 ayat · **36 kotak AYT** · 2 label perikop · 12 plugin 0 gagal.
> ⚠️ Repo ini **jembatan** — pemilik akan menghapusnya setelah data pindah ke server.
> ⚠️ Perbaikan berikutnya di `C:\data\ANodes` **tidak otomatis** masuk GitHub — perlu salin + push ulang.

> 🔄 **K106 (24 Nov 2026):** ZIP impor server dikoreksi setelah pesan `Component source exceeds the safe discovery limit`. `artifacts/ANodes-server-html-20261124.zip` kini memuat 54 berkas kode sumber (index.html + css/js/plugin tanpa direktori data hasil generasi), 1.463.743 byte mentah / 415.436 byte ZIP. `ANodes-1berkas.html`, data plugin hasil generasi, APK/native, lab, tools, dan backup tidak ikut. Arsip ini untuk impor/penemuan komponen sumber, **bukan paket aplikasi siap jalan**; semua 51 script plugin memerlukan data runtime yang dikecualikan. Ekstraksi diverifikasi dan tidak ada hasil generasi di dalamnya.

> 🔄 **K105 (13 Nov 2026):** dugaan macet 4G saat membuka Alkitab ditangani dengan jembatan HTTP Android asinkron. Kode lama menunggu `execute()` melalui JavascriptInterface; sekarang OkHttp `enqueue()` mengirim jawaban lewat callback bernomor unik. Urutan penggabungan sinkron dan plugin tidak diubah. Uji sasaran K105 pada Chrome: 9 lulus, 0 gagal, 3,8 detik. APK versionCode 32: aset identik; emulator offline: jembatan kembali 9 ms, Alkitab terbuka 31 ayat dan galat tertangani. Ini belum membuktikan penyebab, seluruh plugin, maupun hasil di HP 4G. Alat uji sasaran mengaktifkan mode uji sebelum halaman dimuat agar tidak menyentuh server asli.

> Lokasi: `C:\data\ANodes`
>
> ---
> ## 🆕 0a00d9y-u. ✅ K104 SELESAI (6 Nov 2026) — 🧰 **TOOLBAR TULIS SELALU TAMPIL — TOMBOL ▦ Tulis DIHAPUS**
>
> 💬 **Bapak 6 Nov 2026:** *"iy benar.. kalau begitu tombol **▦ Tulis** di hilang kan ..
> dan deretan menu jangan hide.. selalu tampil saja"*
>
> 💡 **Maksudnya:** K103 hanya menambah **jalan pulang** (strip `[Tampilkan]`). Tetapi jalan
> pulang **masih menuntut pengguna tahu harus menekan apa**. Bapak memilih **membuang akarnya**:
> toolbar **tidak bisa disembunyikan lagi** ⇒ cacat "menu hilang" **mustahil** terjadi.
>
> ### ⚙️ Pelaksanaan (6 butir — ❌ tanpa mesin baru)
>
> | # | Berkas | Isi |
> |---|---|---|
> | **a** | `js/plugin.js` | `bar.siap` **selalu** `'1'` · `terapkanBar()` **tidak pernah** menyembunyikan `#toolbar` (**26 → 6 baris**) · `bacaBar()` **menimpa** nilai lama `{siap:"0"}` jadi `{siap:"1"}` ⇒ perangkat yang terlanjur kena **SEMBUH SENDIRI** · kunci usang `anodes-toolbar` dibersihkan · `stripPemulih()` + pengait tombol ▦ **dibuang** |
> | **b** | `index.html` | tombol `#btn-toolbar` (**▦ Tulis**) **DIHAPUS** dari kepala · penanda **`v6Nov-b` → `v6Nov-c`** |
> | **c** | `css/app.css` | blok **`.bar-pulih`** (**2 tempat**) dibuang · kurung kurawal diperiksa **seimbang** (0 sisa) |
> | **d** | `js/bantuan.js` | isi halaman **📝 catatan** → *"toolbar **selalu tampil** … tombol ▦ Tulis sudah dihapus"* · `VERSI` **`v6Nov-b` → `v6Nov-c`** |
> | **e** | uji | **`tools/uji-blok/K104.js`** (BARU · 28 uji) · **`K103.js` DIHAPUS** · `tools/uji-toolbar.js` **G1 · P18–P23 · AB16b · Z8** disesuaikan |
> | **f** | APK | `versionCode 30 → 31` · `versionName` **`2.0.0-webview-k104`** |
>
> ### 📊 HASIL TERUKUR (DI APK `versionCode 31`, 412 px)
>
> | Keadaan | Bukti |
> |---|---|
> | Tombol ▦ Tulis | ✅ **TIDAK ADA** (`tombolTulis false`) |
> | Strip pemulih | ✅ **TIDAK ADA** (`stripPemulih false`) |
> | Toolbar tulis | ✅ **TAMPIL 88,8 px** · `hidden false` · **12 tombol** terlihat |
> | Kepala | ✅ **6 tombol** (Setelan · Plugin · File · Cari · Berkas · Bantuan) |
> | Nilai lama `{siap:"0"}` + buka ulang | ✅ `anodes-bar` jadi **`{siap:"1"}`** · toolbar **tetap 88,8 px** |
> | `terapkanBar("0")` dipanggil | ✅ **tidak menyembunyikan** toolbar |
> | Bar paket K20 | ✅ muncul **DI ATAS** toolbar · editor **513,2 → 474,4 px** · keduanya tampil |
> | Kunci usang `anodes-toolbar` | ✅ **`null`** (dibersihkan) |
> | Tangkapan layar | `artifacts/k104-menu-selalu-tampil.png` |
>
> ### 🧪 UJI
>
> | Uji | Hasil |
> |---|---|
> | `K104` di `index.html` | ✅ **28 uji · 0 gagal · 4,3 dtk** |
> | `K104` `--sentuh --lebar 344` | ✅ **28 · 0 · 4,3 dtk** |
> | `K104` `--berkas ANodes-1berkas.html` | ✅ **28 · 0 · 4,0 dtk** |
> | `K104,K64` | ✅ **62 · 0 · 6,2 dtk** |
> | Regresi `K102` | ✅ **18 · 0 · 4,1 dtk** |
> | Regresi `K28h` | ✅ **42 · 0 · 20,5 dtk** |
>
> ### 📦 HASIL BUILD
>
> | Hal | Angka |
> |---|---|
> | `ANodes-1berkas.html` | **40.861.048 byte (38,97 MB)** |
> | APK | **34.233.823 byte (32,65 MB)** |
> | SHA-256 APK | `45799E8E4E27083DBE8DB3405E04F3B989666198BA3D13D8C0430D8F0945505C` |
> | `versionCode` / `versionName` | **31** / `2.0.0-webview-k104` |
> | Aset di APK | ✅ **byte-identik** dengan sumber |
> | Penanda halaman | **`v6Nov-c`** · bantuan **`v6Nov-c`** |
> | 💾 Backup | `backups/k104-menu-selalu-tampil-20261106-*/` |
>
> ### ⚠️ PELAJARAN (WAJIB dibawa)
>
> 1. 🔴 **Kalau sebuah fitur menyembunyikan hal penting & tidak ada jalan pulang, HAPUS fiturnya**
>    — ❌ jangan hanya menambah tombol pemulih. Jalan pulang masih menuntut pengguna **tahu**
>    harus menekan apa; menghapus akarnya membuat cacatnya **mustahil**.
> 2. 🔴 **Nilai `localStorage` lama WAJIB ditimpa saat versi baru dibuka** — kalau tidak,
>    perangkat yang sudah terlanjur kena **tetap rusak** walau kodenya sudah diperbaiki.
> 3. 🔴 **Setelah memotong blok CSS berdasarkan nomor baris, periksa kurung kurawal
>    seimbang.** Pemotongan meninggalkan **komentar menggantung** + **`}` berlebih** yang
>    merusak seluruh berkas (terukur: `{` vs `}` wajib berakhir **0**).
> 4. **Menyederhanakan keadaan menghapus banyak kode:** `btnBar` · `stripPemulih` · dua cabang
>    `paketTampil` hilang — `terapkanBar()` jadi **6 baris**.
> 5. **Bar paket K20 tidak lagi bergantian dengan toolbar** — sekarang **di atasnya**, keduanya
>    tampil. `paketTampil` disimpan hanya supaya pemanggil lama tidak error.
>
> **Berkas:** `js/plugin.js` · `index.html` · `css/app.css` · `js/bantuan.js` ·
> `tools/uji-blok/K104.js` (BARU) · `tools/uji-toolbar.js` · `android-native/app/build.gradle.kts` ·
> `artifacts/APK-INFO.txt` · `artifacts/k104-menu-selalu-tampil.png` ·
> 💾 `backups/k104-menu-selalu-tampil-20261106-*/`.
>
> ---

> ## 🆕 0a00d9y-t. ✅ K103 SELESAI (6 Nov 2026) — 🧰 **TOOLBAR TULIS HILANG ⇒ SEKARANG ADA JALAN PULANG (STRIP PEMULIH)**
>
> 💬 **Bapak 6 Nov 2026** (dengan tangkapan layar **Samsung Z Flip 3**):
> *"di catatan 2 kolom menu belum tampil yg tampil kategori umum on off · menu dibawa tidak ada ..
> untuk samsung z flip 3 · untuk samsung note 8 ada"*
>
> ⚠️ **Catatan penting:** ini **BUKAN** ulangan K102. K102 (tata letak) **sudah beres** dan
> sudah dibuktikan bekerja di APK — sebab keluhan ini **lain**: **DATA**, bukan gaya.
>
> ### 🔎 DIUKUR DULU DI **APK NYATA** (emulator + WebView DevTools — ❌ bukan diduga)
>
> | # | Yang diukur | Hasil terukur | Kesimpulan |
> |---|---|---|---|
> | **1** | APK `versionCode 29` (`v6Nov-a`) di **412 px** & **344 px** | toolbar **88,8 px** · `flexShrink 0` · `hidden false` · 12 tombol terlihat · `.info` **54 px** · `anakLuar []` | ✅ **perbaikan K102 BEKERJA** — cacat lama sudah beres |
> | **2** | `localStorage['anodes-bar']` = **{"siap":"0"}** | toolbar → **`display:none`**, tinggi **0 px** · `#editor` melebar **627 px** | ❌ **inilah sebabnya** — tampilan **PERSIS** seperti tangkapan layar Bapak (info → langsung tulisan, tanpa toolbar) |
> | **3** | `anodes-bar` = **{"siap":"1"}** (Note 8) | toolbar **88,8 px** tampil | ✅ sebab perbedaan Z Flip 3 ⇄ Note 8 |
> | **4** | Cara memunculkan lagi | **HANYA** tombol `▦ Tulis` di kepala (`#btn-toolbar`) | ⚠️ **tidak ada jalan lain** — pengguna baru **tidak akan pernah** menemukannya |
>
> 🔴 **CACAT SEBENARNYA:** `terapkanBar()` menyembunyikan toolbar **permanen**
> (`localStorage` bertahan sesudah aplikasi ditutup). `js/bantuan.js` **tidak menyebut**
> tombol `▦`. Kepala di layar sentuh punya **7 tombol** dan `▦` adalah yang **paling kiri** &
> berikon paling tidak jelas ⇒ mudah tersentuh tak sengaja dan **tidak bisa ditemukan lagi**.
>
> ### ⚙️ Pelaksanaan (❌ tanpa mesin baru)
>
> | Berkas | Perubahan |
> |---|---|
> | `js/plugin.js` | ➕ **`stripPemulih(tampil)`** — membuat/membuang `#bar-pulih` di dalam `main.main` **sebelum** `#toolbar` · dipanggil di akhir `terapkanBar()` sebagai `stripPemulih(!bar.paket && !tampil)` |
> | `js/plugin.js` | ➕ **`baris()`** (`siap` · `paket` · `paketTampil` · `tampil` · `tinggi` · `pemulih`) + **`tampilkanBar()`** · keduanya **diekspor** di API |
> | `css/app.css` | blok **K103** — `.bar-pulih` (latar `rgb(255,248,230)` · garis ` #e8d9a8`) · `.bpulih-lbl` · `.bpulih-btn` (krem tua, tebal 700) + `@media (pointer: coarse), (hover: none)` ⇒ tombol **44 px** |
> | `js/bantuan.js` | isi halaman **📝 catatan** ➕ paragraf tentang **▦ Tulis** + strip `[Tampilkan]` · butir `▦` di bagian **⚙ Setelan & perlengkapan** diperluas · `VERSI` **`v3Nov-i` → `v6Nov-b`** |
> | `index.html` | penanda halaman **`v6Nov-a` → `v6Nov-b`** |
> | `tools/uji-blok/K103.js` (BARU) | **28 uji** |
>
> ### 📊 HASIL TERUKUR (DI APK `versionCode 30`, 412 px)
>
> | Keadaan | Bukti |
> |---|---|
> | toolbar tampil (`siap=1`) | **88,8 px** · `hidden false` · 62 tombol di DOM (12 terlihat) · strip **tidak ada** |
> | toolbar disembunyikan (`siap=0`) | `#toolbar.hidden true` · tinggi **0 px** · **strip `#bar-pulih` MUNCUL 52,8 px** · latar **`rgb(255,248,230)`** · tombol `[Tampilkan]` **44 px** · `cursor: pointer` |
> | **tekan `[Tampilkan]`** | toolbar **HIDUP lagi 88,8 px** · strip **HILANG** · `anodes-bar` → **{"siap":"1"}** |
> | buka ulang aplikasi | toolbar **TETAP tampil** (pilihan tersimpan) |
> | saat bar paket ayat bergantian | strip **TIDAK muncul** (bergantian, ❌ bukan disembunyikan) |
> | catatan | **tidak tersentuh** — `#editor` tetap ada |
>
> | Uji | Hasil |
> |---|---|
> | `node tools/uji-sasaran.js K103` | ✅ **28 uji · 0 gagal · 4,6 dtk** |
> | `… K103 --sentuh --lebar 344 --tinggi 938` | ✅ **28 uji · 0 gagal · 4,6 dtk** |
> | `… K103 --berkas ANodes-1berkas.html` | ✅ **28 uji · 0 gagal · 4,0 dtk** |
>
> | Build | Angka |
> |---|---|
> | `ANodes-1berkas.html` | **40.864.734 byte (38,97 MB)** |
> | APK | **34.235.699 byte (32,65 MB)** · SHA-256 `3511D767…3C7B` · `versionCode 30` / `2.0.0-webview-k103` |
> | Aset di APK | `assets/anodes.html` = sumber (**byte-identik**) ✅ |
> | Penanda | halaman **`v6Nov-b`** · bantuan **`v6Nov-b`** |
> | Bukti | `artifacts/k103-strip-pemulih.png` |
>
> **Cara pakai (untuk Bapak):** tekan tombol kecil **▦ Tulis** di kepala, **atau** tekan
> tombol kuning **Tampilkan** di atas tulisan.
>
> ### ⚠️ PELAJARAN (WAJIB dibawa)
>
> 1. 🔴 **Sakelar tampilan yang disimpan di `localStorage` WAJIB punya jalan pulang yang
>    TERLIHAT.** Kalau tidak, pengguna kehilangan fitur **selamanya** dan tidak tahu sebabnya.
> 2. 🔴 **Jangan andalkan ikon saja** untuk tombol yang mengembalikan fitur penting — `▦`
>    tidak berarti apa pun bagi pengguna baru.
> 3. 🔴 **Keluhan "ada di HP A, tidak ada di HP B" hampir selalu `localStorage`,
>    bukan tata letak** — periksa kuncinya **SEBELUM** menyentuh CSS. Di sini K102 (tata letak)
>    sudah beres, tetapi keluhannya **masih** muncul karena sebabnya **data**.
> 4. **Cacat begini hanya ketemu dengan mengukur KEADAAN DATA di APK nyata**, ❌ bukan dengan
>    memotret ulang tampilan. (Caranya: `ANodesPlugin.baris()` + `localStorage.getItem('anodes-bar')` lewat
>    DevTools.)
> 5. **Penjaga dipasang di SATU tempat.** `terapkanBar()` adalah **satu-satunya** pemilik
>    `#toolbar.hidden` ⇒ cukup di situ penjaganya; ❌ jangan disebar ke banyak berkas.
>
> **Berkas:** `js/plugin.js` · `css/app.css` · `js/bantuan.js` · `index.html` ·
> **`tools/uji-blok/K103.js`** (BARU · 28 uji) · `android-native/app/build.gradle.kts` ·
> `artifacts/APK-INFO.txt` · `artifacts/k103-strip-pemulih.png` ·
> 💾 `backups/k103-pemulih-toolbar-20261106/`.
>
> ---
> ## 🆕 0a00d9y-s. ✅ K102 SELESAI (6 Nov 2026) — 📱 **TATA LETAK DI HP NYATA: BAR INFO TERPOTONG + MENU TIDAK BESAR**
>
> 💬 **Pemilik proyek 6 Nov 2026:** *“sudah install hp z flip 3 · tampil (pasted image) menu atas
> tidak lengkap ketutupan · Pasted Image 2 > di hp note 8 samsung .. tombol on off tidak terlihat ·
> Pasted Image 3 > di PC terlihat semua · versi apk harus diperbaiki”*
>
> ### 🔎 DIUKUR DULU DI **APK NYATA** (emulator + WebView DevTools — ❌ bukan diduga)
>
> | # | Yang diukur | Hasil terukur | Akibat |
> |---|---|---|---|
> | **1** | `matchMedia('(pointer: coarse)')` di WebView APK | ❌ **`false`** (padahal `maxTouchPoints=5` · `hover:none=true` · `ontouchstart` ada) | **SELURUH blok K79 tidak aktif** ⇒ kepala **47 px** (bukan 61) · tombol **29 px** (bukan 44) · label teks **`display:none`** · toolbar **34 px** 1 baris |
> | **2** | `.info` `flex-shrink` | ❌ **`1`** (boleh menyusut) | `.info` **20,6 px** padahal isinya **29 px** ⇒ **`info-kategori` & `info-tandai` (🔗 ON/OFF) TERPOTONG** — persis keluhan pemilik proyek |
> | **3** | `.toolbar` `flex-shrink` | ❌ **`1`** | toolbar bisa menyusut juga |
>
> **Bukti angka (APK `com.anodes.app.webview` versionCode 28):**
> `info h=20,6 scrollH=29 overflow=hidden` · anak di luar kotak: **`info-kategori`, `info-tandai`** ·
> `kepala h=47` · `tombolKepala h=29` · `labelTampil=none` · `toolbar h=34`.
>
> ### ⚙️ Pelaksanaan (3 bagian)
>
> | # | Berkas | Perubahan |
> |---|---|---|
> | **a** | `css/app.css` | **`.info { flex-shrink: 0 }`** + **`.toolbar { flex-shrink: 0 }`** ⇒ bar info & toolbar **tidak boleh menyusut** (isi wajib utuh) |
> | **b** | `css/app.css` | **SEMUA** `@media (pointer: coarse)` → **`@media (pointer: coarse), (hover: none)`** (**8 tempat**) ⇒ WebView APK yang melaporkan `pointer: fine` **tetap** mendapat tata letak sentuh |
> | **c** | `index.html` | penanda halaman **`v3Nov-j` → `v6Nov-a`** |
>
> ⚠️ **Jebakan operator CSS:** `@media (pointer: coarse) and (max-width: 360px), (hover: none)`
> **SALAH** — `and` lebih kuat dari `,` ⇒ aturannya jadi *“(coarse) ATAU (hover:none DAN ≤360px)”*.
> Yang benar: **`@media (pointer: coarse) and (max-width: 360px), (hover: none) and (max-width: 360px)`**.
>
> ### 📊 HASIL TERUKUR
>
> **A) Sesudah perbaikan disuntik lewat CDP (sebelum berkas diubah) — bukti sebabnya benar:**
>
> | Hal | Sebelum | Sesudah |
> |---|---|---|
> | `.info` tinggi | **20,6 px** (terpotong) | ✅ **54 px** |
> | `infoTerpotong` | ❌ **true** | ✅ **false** |
> | Anak di luar kotak | ❌ `info-kategori`, `info-tandai` | ✅ **tidak ada** |
> | Kepala | 47 px · tombol **29 px** · label **none** | ✅ **72 px** · tombol **44 px** · label **block** |
> | Toolbar | 34 px (1 baris) | ✅ **89 px** (2 baris) |
>
> **B) Sesudah perbaikan DITERAPKAN + APK dibangun ulang (`versionCode 29`) — diukur di APK nyata:**
>
> | Hal | Hasil terukur |
> |---|---|
> | `.info` | **h=54 px** · `scrollH 53 ≤ clientH 53` · `flexShrink 0` ✅ |
> | Anak bar info | `info-nama h15` · **`info-kategori h30`** · `info-kata h14` · **`info-tandai h30`** — **semuanya di dalam kotak** ✅ |
> | Kepala | **70,4 px** · tombol **44 px** · label **terlihat** ✅ |
> | Toolbar | **88,8 px** (2 baris) ✅ |
> | Ruang tulis | **513 px** ✅ |
> | Menu File | **11 entri** (Open · New · Save · Del · Impor · Ekspor .md/.txt/.pdf · Cadangan .json · **☁️ Sinkron…** · **👤 Pengguna…**) — **semua di atas dasar app** (`meluber: false`) ✅ |
> | Penanda halaman | **`v6Nov-a`** ✅ |
>
> **C) Uji sasaran:**
>
> | Uji | Hasil |
> |---|---|
> | `node tools/uji-sasaran.js K102` | ✅ **18 uji · 0 gagal · 4,3 dtk** |
> | `node tools/uji-sasaran.js K102 --sentuh --lebar 344 --tinggi 938` | ✅ **21 uji · 0 gagal · 4,4 dtk** (kepala **61 px** · tombol **44 px** · label **block** · toolbar **89 px** · info **56 px**) |
>
> **D) Build:**
>
> | Hal | Angka |
> |---|---|
> | `ANodes-1berkas.html` | **40.859.698 byte (38,97 MB)** |
> | APK | **34.233.883 byte (32,65 MB)** · SHA-256 `2C8FD1B9D1561BD8D2056B3A301467526C04248F05C8C7AE9395F54CB4FA3716` |
> | `versionCode` / `versionName` | **29** / `2.0.0-webview-k102` |
> | Aset di APK | **byte-identik** dengan sumber ✅ (`tools/cek-apk.js`) |
> | Tangkapan layar | `artifacts/k102-apk-tata-letak.png` · `artifacts/k102-apk-menu-file.png` |
>
> ### ⚠️ PELAJARAN (WAJIB dibawa)
>
> 1. 🔴 **`@media (pointer: coarse)` TIDAK BISA DIPERCAYA di WebView Android.** Terukur:
>    `coarse=false` · `fine=true` · `hover:none=true` · `maxTouchPoints=5`. ⇒ **selalu pasangkan
>    `(hover: none)`** untuk tata letak sentuh.
> 2. 🔴 **Baris flex di dalam kolom flex WAJIB `flex-shrink: 0`** kalau isinya tidak boleh
>    terpotong. `.info` menyusut **20,6 px** dari kebutuhan **29 px** ⇒ 2 tombol hilang.
>    Cacat ini **tidak terlihat di PC** (layar tinggi) — hanya muncul di HP.
> 3. 🔴 **Cacat tata letak HP WAJIB diukur di APK NYATA**, ❌ bukan di Chrome. Chrome melaporkan
>    `pointer: coarse` dengan benar ⇒ **cacatnya tidak muncul** walau diuji di lebar 344 px.
> 4. ⚠️ **DUA paket APK ada di perangkat** — `com.anodes.app` (lama, versionCode 4) dan
>    **`com.anodes.app.webview`** (baru). Salah membuka paket = **hasil ukur menyesatkan**.
>    Selalu: `am start -n com.anodes.app.webview/com.anodes.app.WebAppActivity`.
> 5. ⚠️ **Operator `and` lebih kuat dari `,`** di media query — tulis kondisi lengkap dua kali.
>
> **Berkas:** `css/app.css` · `index.html` · **`tools/uji-blok/K102.js`** (BARU · 21 uji) ·
> `android-native/app/build.gradle.kts` · `artifacts/ANodes-webview-debug.apk` ·
> `artifacts/APK-INFO.txt` · `artifacts/k102-apk-tata-letak.png` · `artifacts/k102-apk-menu-file.png` ·
> 💾 `backups/k102-tata-letak-hp-20261106-172924/`.
>
> ---
> ## 🆕 0a00d9y-r. ✅ K101 SELESAI (6 Nov 2026) — 📦 **APK DIBANGUN ULANG + PAGAR `tools/cek-apk.js`**
>
> 💬 **Pemilik proyek 6 Nov 2026:** *“saya sudah tes ke APK ANodes-webview-debug.apk belum ada
> seperti pasted image · sinkron online seharusnya sudah ada .. pasted image 2”*
> (tangkapan layar: modal **👤 “Siapa yang memakai ANodes?”** di PC, dan menu **File ▼** berisi
> **☁️ Sinkron…** + **👤 Pengguna…**)
>
> ### 🔎 DIUKUR DULU (❌ bukan diduga) — APK TERTINGGAL 5 KASUS
>
> | Hal | APK (3 Nov 15:43) | Sumber |
> |---|---|---|
> | Penanda halaman | **`v3Nov-e`** (era K98) | **`v3Nov-j`** |
> | `ANodesPengguna` (K100) | ❌ **0** | 17 |
> | `ANodesBantuan` (K64) | ❌ **0** | 1 |
> | `ANodesBerkas` (K28h) | ❌ **0** | 3 |
> | `ANodesPerikop` (K99) | ❌ **0** | 22 |
> | `ANodesParalel` (K86) | ❌ **0** | 20 |
> | `ANodesLinimasa` (K87) | ❌ **0** | 20 |
> | `menu-pengguna` · `btn-bantuan` | ❌ **0** | 2 · 3 |
> | Aset `assets/anodes.html` | 37.500.605 B | **40.858.550 B** |
>
> ⇒ **Menu ☁️ Sinkron & 👤 Pengguna SUDAH ADA di sumber** — hanya **belum masuk APK**.
> **Sebabnya sama seperti K78 · K79 · K95e: APK belum dibangun ulang** sesudah
> K86 · K99 · K28h · K64 · K100 · K87. **Ini kejadian ke-4.**
>
> ### ⚙️ Pelaksanaan
>
> | Langkah | Hasil |
> |---|---|
> | 💾 Backup | `backups/k100-apk-rebuild-20261106/` (APK lama · `APK-INFO.txt` · `build.gradle.kts`) |
> | `versionCode` | **27 → 28** · `versionName` → **`2.0.0-webview-k100`** (wajib naik — kalau sama, pemasangan di atas versi lama bisa gagal) |
> | `gradlew clean` | ✅ **53 dtk** (wajib — tanpa clean dex lama tertinggal, APK +±10 MB) |
> | `build-apk.bat` | ✅ **1m 49s** · menyalin aset **40.858.550 byte** lebih dulu |
> | ⚠️ `JAVA_HOME` | **WAJIB diset di proses yang SAMA** — `set "JAVA_HOME=C:\Program Files\Android\Android Studio\jbr"` (kalau tidak: *“JAVA_HOME is not set”*) |
> | **PAGAR BARU** | **`tools/cek-apk.js`** — memeriksa **aset di dalam APK** vs sumber (SHA-256) + **12 penanda per kasus** ⇒ `exit 1` kalau tertinggal |
>
> ### 📊 HASIL TERUKUR
>
> | Hal | Angka |
> |---|---|
> | APK | **34.233.351 byte (32,65 MB)** |
> | SHA-256 APK | `69D1F4F1BBF72651A3F1A71762520CA65C15C9D46934B80056B7B2956D7620EA` |
> | `versionCode` / `versionName` | **28** / `2.0.0-webview-k100` |
> | Aset di APK | **40.858.550 byte = sumber (byte-identik)** ✅ |
> | Penanda halaman di APK | **`v3Nov-j`** ✅ |
> | 12 penanda per kasus | ✅ **semuanya sama** dengan sumber |
> | Izin | `INTERNET` + `ACCESS_NETWORK_STATE` ✅ |
> | Modal ☁️ Sinkron di APK | ✅ **versi K77d** (tanpa kolom alamat/kunci · 3 tombol) |
> | **Pagar diuji** | ✅ dengan APK LAMA ⇒ **`exit 1`** + menyebut **8 penanda hilang** (bukan lulus palsu) |
>
> ### ⚠️ PELAJARAN (WAJIB dibawa)
>
> 1. 🔴 **“Berkas proyek sudah diperbarui” ≠ “APK berisi kode terbaru”.** APK **tidak ikut berubah**
>    kalau tidak dibangun ulang. **Sudah 4×** (K78 · K79 · K95e · **K101**).
> 2. 🔴 **Pagar di kode > janji.** Karena itu dibuat **`tools/cek-apk.js`** — memeriksa
>    **aset di dalam APK** (bukan hanya tanggal berkas) + **12 penanda per kasus** ⇒ `exit 1`.
>    **Jalankan setiap kali menyentuh berkas proyek yang ikut ke versi HP.**
> 3. 🔴 **`JAVA_HOME` wajib diset di proses yang SAMA** dengan `gradlew`. Menyetel di shell lain
>    **tidak berpengaruh** (terukur: `ERROR: JAVA_HOME is not set`).
> 4. **`versionCode` WAJIB dinaikkan** setiap build — kalau sama, pemasangan di atas versi lama
>    bisa **gagal** dan pengguna mengira APK-nya rusak.
> 5. **`gradlew clean` wajib** sebelum build (tanpa clean: dex lama tertinggal ⇒ APK +±10 MB).
> 6. **Cara memeriksa sendiri (tanpa alat):** ekstrak `assets/anodes.html` dari APK, lalu
>    bandingkan **SHA-256**-nya dengan `ANodes-1berkas.html`. Kalau beda ⇒ APK tertinggal.
>
> **Berkas:** `android-native/app/build.gradle.kts` · `artifacts/ANodes-webview-debug.apk` ·
> `artifacts/APK-INFO.txt` · **`tools/cek-apk.js`** (BARU) ·
> 💾 `backups/k100-apk-rebuild-20261106/`.
>
> ---
> ## 🆕 0a00d9y-p. ✅ K64 + K100 SELESAI (3 Nov 2026) — ❓ **TOMBOL BANTUAN `[?]`** + 👤 **PEMISAHAN DATA PER EMAIL**
>
> 💬 **Pemilik proyek 3 Nov 2026 (K64):** *“help [?] dengan tujuan dan pejelasan perlu sekali ..
> mungkin satu hari bisa di saya share ke teman dekat jika mereka memang mau.. sistem ini tidak
> bisa di google play atau ditolak karena menggunakan sistem webview.. nanti sistem hanya memiliki
> pemilah data menggunakan atau berdasarkan email”*
>
> 💬 **Pemilik proyek 3 Nov 2026 (K100):** *“sekalian dibuat untuk isi 1x untuk seterusnya masuk
> email .. memisahan data satu user dengan yg lain .. menurut saya tidak banyak paling banyak
> mungkin 20 pengguna... data dipisahkan dengan email saja”*
>
> ### ✅ Keputusan pemilik proyek (dari 3 pertanyaan saya)
>
> | # | Pertanyaan | Jawaban |
> |---|---|---|
> | 1 | Catatan yang SUDAH ada — diapakan saat email pertama dimasukkan? | ✅ **WARISI** — semua catatan lama otomatis menjadi milik email pertama (❌ tidak ada yang hilang) |
> | 2 | Kapan email diminta? | ✅ **PERTAMA** — hanya sekali saat pertama membuka ANodes; sesudah itu diingat (+ bisa diganti lewat `File ▼ → 👤 Pengguna…`) |
> | 3 | Bagaimana dengan ☁️ Sinkron? | ✅ **PER EMAIL** — tiap email punya barisnya sendiri di server |
>
> ---
> ### ❓ K64 b–e — TOMBOL BANTUAN YANG MENYESUAIKAN HALAMAN
>
> 🔎 **DIUKUR DULU sebelum memutuskan letak tombol (❌ bukan dugaan):**
> navbar Alkitab **sudah penuh** — **9 tombol**, terukur **324 = 324 px** di layar **344 px**
> ⇒ ❌ **tidak mungkin** menambah tombol `[?]` di tiap navbar.
> Kepala: **6 tombol** (aksi 257/257 px di 480 px) ⇒ **masih ada ruang**.
> ⇒ ✅ **KEPUTUSAN: SATU tombol `[?]` di kepala** (dekat 🗂️ Berkas), isinya menyesuaikan halaman.
>
> | Berkas | Isi |
> |---|---|
> | **`js/bantuan.js`** (BARU · 35,3 KB) | `window.ANodesBantuan` — **11 isi halaman** ditulis langsung di berkas ini (❌ tidak dibaca dari `panduan.md`) karena data dokumen **tidak lagi** ikut ke versi HP sejak `[Doc]` dihapus (K28h). API: `buka` · `tutup` · `terbuka` · `sakelar` · `halamanSekarang` · `isi` · `daftarHalaman` · `versi` |
> | `index.html` | ➕ `<button id="btn-bantuan">❓</button>` di `.kepala .aksi` · ➕ `<script src="js/bantuan.js">` **sesudah** `js/markdown.js` |
> | `css/app.css` | blok **K64** — `#modal-bantuan` (`.bt-h` · `.bt-p` · `.bt-ul` · `.bt-tb` · `.bt-cat` · `code`), semuanya `calc(Npx * var(--skala))` ⇒ ikut ⚙ Setelan |
> | `tools/uji-blok/K64.js` (BARU) | **34 uji** |
>
> **11 isi bantuan** (semuanya BERBEDA — terukur **1.283–4.746 huruf**):
> 📝 catatan · 📖 alkitab · 🌿 kerja · 📚 kamus · 🖊 penguat · 📜 sejarah · 🗺️ peta ·
> 🔖 bookmark · 🗓️ baca1tahun · 🗂️ berkas · 🧩 plugin (hanya TUJUAN, sesuai permintaan:
> *“plugin hanya keterangan tujuan”*).
>
> **Deteksi halaman:** dari `.app` yang **tidak** `hidden` (pola sama `tutupHalaman()`) ·
> halaman keterangan plugin dideteksi dari `#modal-plugin.buka`.
> `Esc` menutup · pindah halaman menutup otomatis · klik latar menutup · hanya **1 modal**.
>
> ### 📊 Hasil terukur K64
>
> | Hal | Bukti |
> |---|---|
> | Tombol di kepala | ✅ `47×44 px` di 344 px (layar sentuh) · `34×31 px` di PC |
> | Kepala **tidak meluber** | ✅ `344 ≤ 344` (sentuh) · `338 ≤ 338` (baris tombol) · `420 = 420` (PC) |
> | Isi menyesuaikan halaman | ✅ judul: 📖 Membaca Alkitab · 📚 Kamus Istilah · 📜 Sejarah · 🗺️ Peta Alkitab |
> | 11 isi BERBEDA | ✅ **11 unik** · 1.283–4.746 huruf |
> | Ukuran ikut ⚙ | ✅ **17,9 px** pada ⚙ 22 (= 13 × 22/16) |
> | Catatan tidak terganggu | ✅ isi catatan **sama persis** sebelum ⇄ sesudah bantuan |
> | ❌ tanpa “Bapak” | ✅ 0 kemunculan (aturan K48) |
> | Uji | ✅ **34 uji · 0 gagal · 5,2 dtk** (`index.html`) · **34 · 0 · 5,3 dtk** (HP, sentuh 344 px) |
>
> ---
> ### 👤 K100 — PEMISAHAN DATA PER EMAIL
>
> **Cara kerja (sengaja SESEDERHANA — data dipisah dari NAMA KUNCINYA):**
>
> ```text
> ANodesPengguna.kunci('anodes-catatan-v1')
>    ⇒ email kosong  : 'anodes-catatan-v1'                     (seperti dulu)
>    ⇒ email terisi  : 'u:nama@contoh.com::anodes-catatan-v1'
> ```
> ⇒ **6 modul** cukup memanggil `kunciData()` saat membaca/menulis.
> ❌ Tidak ada salinan data di tempat lain, ❌ tidak ada mesin baru, ❌ struktur data tidak berubah.
> Email ke-2/ke-3 otomatis dapat ruangnya sendiri **tanpa menyentuh** email lain.
>
> | Berkas | Perubahan |
> |---|---|
> | **`js/pengguna.js`** (BARU · 14,7 KB) | `window.ANodesPengguna` — `email` · `ada` · `awalan` · `kunci` · `sah` · `pakai` · `lewati` · `lupakan` · `daftarEmail` · `buka/tutup/terbuka` · **`warisi`** · `siapkanOtomatis` |
> | `js/store.js` | ➕ `kunciData()` · `tulis()` & `muat()` memakai kunci ber-email |
> | `js/setting.js` | ➕ `kunciData()` · baca/tulis pengaturan |
> | `plugin/kamus/tampilan.js` | ➕ `kunciPribadi()` · istilah pribadi per email |
> | `plugin/bookmark/bookmark.js` | ➕ `kunciData()` |
> | `plugin/ayat-terkait/kerja.js` | ➕ `kunciData()` · rantai tersimpan per email |
> | `plugin/baca1tahun/baca.js` | ➕ `kunciData()` · kemajuan bacaan per email |
> | **`js/sinkron.js`** | ➕ **`kLokal(k)`** (kunci lokal ber-email) · **`kJauh(k)`** (`email\|kunci` di SERVER) · `ambil()` melewati baris milik email LAIN · `VERSI` **`v3Nov-a` → `v3Nov-b`** |
> | `index.html` | ➕ `<script src="js/pengguna.js">` **SEBELUM** `sinkron.js` & `store.js` · ➕ `<button id="menu-pengguna">👤 Pengguna…</button>` di menu File |
> | `css/app.css` | blok **K100** — `#modal-pengguna`, `calc(Npx * var(--skala))`, tombol 44 px di layar sentuh |
> | `tools/uji-blok/K100.js` (BARU) | **34 uji** |
>
> **MIGRASI “WARISI”** (dijalankan **sekali**, saat email pertama diisi): tiap kunci data
> yang ada **tanpa** awalan **dipindah** ke versi ber-awalan, dibaca ulang untuk dipastikan
> utuh, lalu yang lama **dihapus** ⇒ benar-benar *pindah*, ❌ bukan diduplikasi
> (localStorage hanya ±5 MB). Data email yang sudah ada **tidak pernah ditimpa**.
>
> ### 📊 Hasil terukur K100
>
> | Hal | Bukti |
> |---|---|
> | Email sah / tidak sah | ✅ `nama@contoh.com` diterima · 4 bentuk salah ditolak (`bukan-email` · `a@b` · `''` · `a b@c.com`) |
> | `ANodesStore` menulis ber-email | ✅ kunci `u:<email>::anodes-catatan-v1` |
> | `ANodesSetting` menulis ber-email | ✅ `"font":17` masuk ke kunci ber-email |
> | **Pemisahan nyata** | ✅ email ke-2 **kosong** (tidak melihat data email ke-1) · balik ke email ke-1 ⇒ **UTUH** |
> | `daftarEmail()` | ✅ 3 email terdeteksi dari simpanan |
> | **Warisi** | ✅ kunci lama **dipindah** · isi **utuh** · kunci lama **dihapus** · data email yang sudah ada **tidak tertimpa** |
> | Modal | ✅ kotak email **44 px** (sentuh) · email salah ⇒ **pesan merah**, email tidak berganti · `Esc` menutup |
> | Menu File | ✅ `👤 Pengguna…` membuka modal |
> | Sinkron | ✅ mode uji: `kirim()` = `{ditulis:0, dilewati:'mode uji'}` (**tidak menyentuh server**) · kunci server berbentuk `email\|anodes-…` |
> | Uji | ✅ **34 uji · 0 gagal · 4,4 dtk** (`index.html`) · **34 · 0** (HP) |
>
> 🐞 **CACAT NYATA yang ketemu saat menguji (jangan diulang):**
>
> | # | Cacat | Akibat | Perbaikan |
> |---|---|---|---|
> | 1 | `warisi()` memakai **kunci mentah** sebagai tujuan | pemeriksa *“sudah ada isinya?”* menemukan **kunci sumbernya sendiri** ⇒ migrasi **tidak pernah jalan** (K100-17/18/19 gagal) | tujuan = **`kunci(k)`** (ber-awalan) |
> | 2 | Uji `ANodesStore.simpan()` dipanggil dengan id karangan | `simpan()` mengembalikan `false` karena id tidak ada di daftar | pakai **`S.baru()`** dulu untuk mendapat id sah |
> | 3 | Uji pemisahan memakai `anodes-catatan-v1` | simpan-otomatis editor **menulis ulang** kunci itu setiap ganti email ⇒ hasil uji menipu | uji pakai **`anodes-bookmark-v1`** (tidak disentuh editor) |
> | 4 | `Emulation.setTouch...` dinyalakan **otomatis** untuk lebar < 700 px di `uji-sasaran.js` | `@media (pointer: coarse)` (K79) ikut aktif ⇒ kepala jadi **2 baris** ⇒ **K28h-40 gagal** (kepala 73 px) | jadikan **opt-in**: `--sentuh` |
>
> ⚠️ **PELAJARAN:**
> 1. 🔴 **Memisahkan data paling murah lewat NAMA KUNCI**, bukan lewat lapisan data baru.
>    Enam modul cukup memakai satu pembantu `kunciData()`; struktur data tidak berubah sama sekali.
> 2. 🔴 **Migrasi wajib memeriksa “sudah ada isinya?” pada kunci TUJUAN yang benar** —
>    kalau tujuannya salah, pemeriksa itu membaca sumbernya sendiri dan migrasi **diam-diam
>    tidak pernah berjalan**.
> 3. 🔴 **Uji pemisahan jangan memakai kunci yang ditulis ulang fitur lain.** `anodes-catatan-v1`
>    ditulis ulang `simpanSekarang()` setiap ganti email ⇒ gunakan kunci pasif (bookmark).
> 4. ⚠️ **Lingkungan uji tidak boleh berubah diam-diam.** Menyalakan emulasi sentuh otomatis
>    mengubah **garis dasar** uji lama (kepala 1 baris → 2 baris). Jadikan **opt-in**.
>
> ### 📦 Hasil build
>
> | Hal | Angka |
> |---|---|
> | `ANodes-1berkas.html` | **40.602.494 byte (38,72 MB)** |
> | Penanda halaman | **`v3Nov-i`** · bantuan `v3Nov-i` · pengguna `v3Nov-j` · sinkron `v3Nov-b` |
> | Uji | **K64+K100 = 68 · 0** (HP) · **K28h 42 · 0** (HP) · **K92+K93+K96+K99 = 136 · 0** (HP) · **K86+K98+K99 = 107 · 0** |
> | 💾 Backup | `backups/k64-bantuan-20261103/` |
>
> ---
> ## 🆕 0a00d9y-q. ✅ K87 SELESAI (3 Nov 2026) — 🕒 **PLUGIN LINIMASA SEJARAH (450 PERISTIWA · 9 ZAMAN)** + 📁 **K14 DITUTUP**
>
> 💬 **Pemilik proyek 3 Nov 2026:** *“3. Linimasa sejarah bukannya sudah ada ? atau ini beda..
> mengukur masa ?”* ⇒ saya jelaskan **bedanya** (📖 Sejarah Kitab = panel **per kitab** berisi
> rentang tahun; 🕒 Linimasa = **450 PERISTIWA** berurutan menurut tahun) ⇒ dipilih
> **“linimasa kerjakan”**.
>
> ### 🔎 DIUKUR DULU (❌ bukan diduga)
>
> | Yang diukur | Angka |
> |---|---|
> | Sumber `robertrouse/theographic-bible-metadata` | `CSV/Events.csv` **246 KB** + `CSV/Books.csv` |
> | Peristiwa | **450** — **semuanya** punya rujukan ayat |
> | Rentang tahun | **−4003 … 57** |
> | Rujukan ayat | **17.570** — **100 %** memetakan ke kitab ANodes & **100 %** ayatnya ada di data TB |
> | Nilai `partOf` | **41** |
> | Sebaran zaman | 63 · 65 · 25 · 9 · 81 · 4 · **0** · 93 · 110 = **450** |
>
> ⚠️ **2 cacat sumber yang WAJIB ditangani:** (1) **BOM `\uFEFF`** di baris pertama ⇒ nama kolom
> pertama menjadi `\uFEFFtitle` (kalau tidak dibuang, `title` **tidak pernah** ditemukan);
> (2) **`startDate`** kadang **angka** (`-4003`) kadang **tanggal ISO** (`0030-04-04`) ⇒
> `tahunDari()` mengambil tahunnya.
>
> ### ⚙️ Pelaksanaan (❌ tanpa mesin baru untuk tampilan)
>
> | Berkas | Isi |
> |---|---|
> | **`tools/osis.js`** (BARU) | peta **OSIS 3 huruf** (`Gen` · `Exo` … `Rev`) → **nomor kitab 1–66** |
> | **`tools/linimasa-terjemah.json`** (BARU) | **450** judul Inggris → Indonesia (ditulis tangan) |
> | **`tools/linimasa-bagian.json`** (BARU) | **41** nilai `partOf` → Indonesia |
> | **`tools/siapkan-data-linimasa.js`** (BARU) | pembangun data · **menolak** kalau ada judul tanpa terjemahan **atau** judul kembar |
> | `plugin/linimasa/data/linimasa.js` | **213,4 KB** · sidik **`lm-450--4003-57-3f9bc0c1`** |
> | **`plugin/linimasa/linimasa.js`** (BARU) | mesin `window.ANodesLinimasa` · IndexedDB kunci **`linimasa`** · `VERSI='v3Nov-a'` |
> | **`plugin/linimasa/tampilan.js`** (BARU) | halaman **ke-11** `#linimasa-halaman` · 9 chip zaman + kotak cari · `MAKS_AYAT_TAMPIL = 6` |
> | **`plugin/linimasa/plugin.js`** (BARU) | kartu 🕒 · `tombolBuka: '▶ Buka Linimasa'` |
> | `index.html` | ➕ halaman `#linimasa-halaman` · ➕ 4 tag `<script>` |
> | `css/app.css` | blok **K87** (`.lm-*`) — 6.740 baris |
> | `js/bantuan.js` | ➕ isi **linimasa** ⇒ **12 halaman bantuan** |
> | `tools/buat-1-berkas.js` | ➕ bagian **3l** (menyisipkan data Linimasa) |
> | `tools/uji-blok/K87.js` (BARU) | **56 uji** |
>
> **Kunci tampilan:** `anodes-linimasa-zaman` · `anodes-linimasa-kata` (keduanya **wajib** ada di
> `KUNCI_AMAN` alat uji).
>
> ### 🐞 3 CACAT NYATA yang ketemu saat menguji (jangan diulang)
>
> | # | Cacat | Akibat | Perbaikan |
> |---|---|---|---|
> | 1 | Pengurut **abjad** (`judul.localeCompare`) sebagai pemutus tahun yang sama | *“Penciptaan Adam dan Hawa”* tampil **sebelum** *“Penciptaan segala sesuatu”* (keduanya −4003) — urutan sejarah jadi salah | pemutus = **urutan baris sumber** (`a.urut - b.urut`) |
> | 2 | **2 judul Indonesia kembar** — `Reign of Jehoash` & `Death of Jehoahash` | dua peristiwa berjudul **sama** ⇒ membingungkan | dibedakan **“(Israel)”** · pembangun data kini **menolak** judul kembar |
> | 3 | 🏠 dari Alkitab kembali ke **CATATAN**, bukan ke **Linimasa** | pengguna kehilangan tempat | ➕ **`T.ingatAsalAyat({jenis:'linimasa'})`** **sebelum** lompat (pola 🔖 Bookmark K81b) + `daftarPemulihHalaman('linimasa', …)` |
>
> ℹ️ **1 cacat UJI (❌ bukan kode):** `chipAyat()` membuang chip ketika `ambilAyatBanyak()`
> mengembalikan `[]` — dan itu terjadi **sebelum** data Alkitab siap. Sekarang pembuangan hanya
> dilakukan **kalau `A.siap()`** benar.
>
> ### 📊 Hasil terukur
>
> | Hal | Bukti |
> |---|---|
> | Peristiwa #1 | ✅ **“Penciptaan segala sesuatu”** (−4003) |
> | 450 judul | ✅ **450 unik** |
> | Chip ayat | ✅ tergambar · `cursor: pointer` · label terisi (bukan `undefined`) |
> | Tahun di kartu | ✅ **biru** `rgb(21, 101, 192)` |
> | Klik chip | ✅ Alkitab terbuka · halaman Linimasa **menyembunyikan dirinya** · ayat tergambar |
> | 🏠 | ✅ kembali ke **HALAMAN LINIMASA** · tekan lagi ⇒ tertutup |
> | Lepas plugin | ✅ halaman tertutup · **catatan tidak tersentuh** |
> | Uji | ✅ **56 uji · 0 gagal · 10,7 dtk** (`index.html`) · **56 · 0 · 10,6 dtk** (`ANodes-1berkas.html`) |
> | Regresi | ✅ **K64+K99+K100 = 110 · 0** · **K86+K96+K28h = 143 · 0** |
>
> ℹ️ **Regresi K96-34 sempat gagal 1×** ketika dijalankan **bersamaan** K86 — sebabnya blok uji
> lain meninggalkan halaman baca Alkitab tetap tampil ⇒ `bukaHalaman()` mencatat asal =
> `baca-alkitab`, lalu 🏠 kembali ke sana. **Bukan regresi kode**; blok K96 sekarang
> **menormalkan keadaan** (sembunyikan semua halaman, tampilkan `#app-utama`) sebelum membuka.
>
> ### 📦 Hasil build
>
> | Hal | Angka |
> |---|---|
> | `ANodes-1berkas.html` | **40.858.550 byte (38,97 MB)** |
> | Penanda halaman | **`v3Nov-j`** · linimasa `v3Nov-a` · data sidik `lm-450--4003-57-3f9bc0c1` |
> | Jumlah halaman | **11** (`body > .app`) |
> | Jumlah plugin | **12** |
>
> ---
> ### 📁 K14 — PINDAH FOLDER `bible` · **DITUTUP (tidak ada yang perlu dipindah)**
>
> 🔎 **Diukur dulu:** `C:\data\bible` **sudah tidak ada** (tidak ada di daftar folder `C:\data`),
> dan `alkitab-tb.json` · `silang.json` · `kitab.json` · `komentar/` **tidak ditemukan di mana pun**
> di `C:\data` (dicari rekursif 4 tingkat).
> ⇒ ✅ **Yang dikerjakan:** 4 pembangun data tidak lagi bergantung pada **satu jalur** —
> **`tools/sumber-data.js`** (BARU) menyediakan `cariSumber(nama)` yang mencoba
> **`$env:ANODES_SUMBER`** → **`ANodes\bible\data\<nama>`** → `C:\data\bible\data\<nama>`
> lalu memakai yang **ada**; kalau tidak ada semua ⇒ **pesan jelas** (❌ bukan crash).
> Diubah: `siapkan-data-alkitab.js` · `siapkan-data-silang.js` · `siapkan-data-penguat.js` ·
> `siapkan-data-sejarah.js`.
> ✅ **Bukti:** keempatnya `node --check` bersih & saat dijalankan tanpa sumber berbunyi
> **“❌ Sumber tidak ada: …”**.
>
> ---
> ## 🆕 0a00d9y-n. ✅ K28h SELESAI (3 Nov 2026) — 🗂️ **MENU `[Doc]` DIHAPUS + HALAMAN BERKAS TERSIMPAN (HP −2,29 MB)**
>
> 💬 **Pemilik proyek 3 Nov 2026:** *“[doc] sudah tidak perlu.. karena sistem sudah hampir selesai”*
> ⇒ dipilih **“Hapus `[Doc]` + pindahkan daftar rantai ke halaman plugin 🌿 Ayat Terkait”**.
>
> ### 🔎 DIUKUR DULU (❌ bukan diduga) — apa saja yang menumpang di dalam `[Doc]`
>
> | Yang diperiksa | Hasil |
> |---|---|
> | `js/dokumen.js` | **1.094 baris** — halaman dokumen + **daftar rantai** + **pengolah markdown** |
> | `js/dokumen-data.js` | isi 5 berkas `.md` ditanam (**±1,1 MB**) |
> | Pemakai `ANodesDokumenTampilan` | **`js/editor.js` 4 tempat** — `pantasRapi` · `terapkanRapi` · `keHtmlImpor` · `rapikanNaskah` |
> | Pemakai `doc-alkitab` | `plugin/ayat-terkait/kerja.js` (1 tempat) |
>
> 🔴 **TEMUAN PENTING:** menu `[Doc]` **bukan hanya** penampil dokumen proyek — di dalamnya ada
> **daftar rantai tersimpan** (🌿 Ayat Terkait) **dan** pengolah markdown yang dipakai
> **Impor `.md`/`.txt`**, tombol **“📖 Rapi”**, dan **rapikan naskah tempelan (K44)**.
> ⇒ Menghapus `[Doc]` **tanpa memindahkan** dua hal itu akan **mematikan 3 fitur** yang tidak
> berhubungan dengan dokumen.
>
> ### ⚙️ Pelaksanaan (❌ tanpa mesin baru)
>
> | Bagian | Pelaksanaan |
> |---|---|
> | **Berkas BARU** | **`js/markdown.js`** — pengolah markdown dipindah dari `js/dokumen.js` ⇒ `window.ANodesMarkdown` (`keHtml` · `bisaMarkdown` · `benahiMarkdown` · `sudahHtml` · `aman`) |
> | **Berkas BARU** | **`js/berkas.js`** — halaman **🗂️ Berkas Tersimpan** ⇒ `window.ANodesBerkas` (`buka` · `tutup` · `gambar` · `siapkanOtomatis`) |
> | **Halaman BARU** | **`#berkas-halaman`** (anak `body`, sejajar catatan) — navbar `[🏠] 🗂️ Berkas Tersimpan [🌿 Kerja] [🗑 Bersihkan]` |
> | **Tombol kepala** | `#btn-doc` **📄 Doc** → **`#btn-berkas` 🗂️ Berkas** |
> | **Daftar rantai** | dipindah **utuh** dari `#doc-isi` ke `#bk-isi` — tiap baris tetap **🌿 Buka · + Ayat · 🗑** (jalur K40 tidak berubah) |
> | **`js/editor.js`** | 4 tempat diarahkan ke **`window.ANodesMarkdown`** |
> | **`plugin/ayat-terkait/kerja.js`** | `doc-alkitab` → **`berkas-halaman`** |
> | **DIHAPUS** | `js/dokumen.js` · `js/dokumen-data.js` · `tools/siapkan-dokumen.js` · halaman `#doc-alkitab` |
> | **`start.bat`** | langkah `siapkan-dokumen.js` **dibuang** |
> | **`tools/buat-1-berkas.js`** | tidak lagi menyatukan `dokumen-data.js` |
> | **Uji** | blok **K28h** (BARU · 42 uji) · blok **K40** & **RK12/RK15/RK16** disesuaikan · blok **Y** & **AG** ditulis ulang |
>
> ### 📊 HASIL TERUKUR
>
> | Hal | Sebelum | Sesudah |
> |---|---|---|
> | **Berkas HP** | 42.944.496 B (**40,96 MB**) | **40.539.519 B (38,66 MB)** |
> | **Hemat** | — | **2.404.977 B = 2,29 MB (−5,6 %)** |
> | Tombol kepala | `📄 Doc` | **`🗂️ Berkas`** |
> | Impor `.md` · “📖 Rapi” · rapikan tempelan | ✅ | ✅ **tetap jalan** (lewat `js/markdown.js`) |
>
> | Uji | Hasil |
> |---|---|
> | **K28h** di `index.html` | ✅ **42 uji · 0 gagal · 20,2 dtk** |
> | **K28h** di `ANodes-1berkas.html` | ✅ **42 uji · 0 gagal · 20,3 dtk** |
> | Regresi **K99 + K86 + K98** | ✅ **107 uji · 0 gagal · 26,3 dtk** |
> | Regresi **K92 + K93 + K96** | ✅ **94 uji · 0 gagal · 15,6 dtk** |
>
> ### 🐞 CACAT YANG KETEMU SAAT MENGUJI (jangan diulang)
>
> | # | Cacat | Akibat | Perbaikan |
> |---|---|---|---|
> | 1 | Blok uji **tidak memasang plugin 📖 Alkitab** | **8 uji gagal palsu** (K28h-22…29) — `susunDariSimpanan()` butuh teks ayat dari mesin Alkitab ⇒ `kirimKeCatatan()` menolak | pasang **`alkitab`** dulu + `await ANodesAlkitab.muat()` (pelajaran K81/K90 terulang) |
> | 2 | Uji **Y21** mengambil contoh naskah dari `window.ANodesDokumen.daftar` | variabel itu **sudah tidak ada** ⇒ blok Y error | contoh naskah **dibuat sendiri** di dalam uji |
> | 3 | Uji **AG1–AG11** menguji kotak cari di `[Doc]` | halamannya sudah tidak ada ⇒ gagal | blok AG **ditulis ulang** menjadi pemeriksaan “fitur ikut terhapus + yang tetap ada” |
>
> ### ⚠️ PELAJARAN (WAJIB dibawa)
>
> 1. 🔴 **Sebelum menghapus sebuah halaman, UKUR dulu apa saja yang menumpang di dalamnya.**
>    Menu `[Doc]` tampak “hanya penampil dokumen”, ternyata di dalamnya ada **daftar berkas
>    tersimpan** + **pengolah markdown** yang dipakai **3 fitur lain**.
> 2. 🔴 **Mesin yang dipakai bersama WAJIB dipindah ke berkas sendiri** (`js/markdown.js`),
>    ❌ jangan dibiarkan menumpang di berkas halaman yang akan dihapus.
> 3. **Menghapus halaman = menghemat ukuran.** Isi 5 berkas `.md` (±1,1 MB) tidak lagi ditanam
>    ⇒ berkas HP **−2,29 MB**.
> 4. **Uji yang menyebut elemen halaman yang dihapus WAJIB ditulis ulang**, bukan dihapus —
>    supaya tetap terbukti bahwa **yang seharusnya hilang sudah hilang** dan **yang seharusnya
>    tetap ada masih ada**.
> 5. **Blok uji plugin WAJIB memasang pluginnya sendiri** (pelajaran K81 · K90 · K96 · **K28h**).
>
> **Berkas:** `js/markdown.js` (BARU) · `js/berkas.js` (BARU) · `index.html` · `css/app.css` ·
> `js/editor.js` · `plugin/ayat-terkait/kerja.js` · `start.bat` · `tools/buat-1-berkas.js` ·
> `tools/uji-cepat.js` · `tools/uji-toolbar.js` · **`tools/uji-blok/K28h.js`** (BARU) ·
> `rencanakerja.md` (**18.5**) · `CHANGELOG.md` · `prompt.md` · `panduan.md` ·
> 💾 `backups/k28h-hapus-doc-20261103/`.
>
> ---
> ## 🆕 0a00d9y-m. ✅ K99 SELESAI (3 Nov 2026) — 📖 **PLUGIN JUDUL PERIKOP (2.573 judul · 96,2 % pasal)**
>
> 💬 **Bapak 3 Nov 2026:** *“ngk usah deh ... ada lagi pelengkapan alkitab ?”* ⇒ saya **ukur
> seluruh lapisan Alkitab** lalu paparkan tabel celah; Bapak memilih **📖 Judul Perikop**.
> **⏱️ Perkiraan ±2 jam · nyata ±1 jam 10 menit.**
>
> ### 🔎 DIUKUR DULU (❌ bukan diduga) — celah seluruh lapisan Alkitab
>
> | Lapisan | Cakupan | Sisa |
> |---|---|---|
> | 📖 Teks TB | **31.102 / 31.102 = 100 %** | 0 kosong · 0 urutan salah · 2.059 ayat merah |
> | 🖊 Penguat | **31.102 / 31.102 = 100 %** | — |
> | 📖 Sejarah kitab | **66 / 66 = 100 %** | — |
> | 🗓️ Bacaan 1 Tahun | **1.189 / 1.189 = 100 %** | — |
> | 🔀 Paralel AYT (K86) | **31.102 / 31.102 = 100 %** | — |
> | 🗺️ Peta | 232 entri · semua punya rujukan | — |
> | 📚 Kamus | 2.978 entri | 75 calon, **hampir semua salah tangkap** (`Kupilih` · `Taurat-Mu`) |
> | 🔤 Interlinear | **30.449 / 31.102 = 97,9 %** | **653 ayat PL** (Daniel 160 = **Aram**, 1Taw 66, Ayub 64, Ezr 60, Neh 48, Yos 43, Mzm 38 …) · 9 ayat PB **tidak ada di TAGNT** |
> | 🌿 Ayat Terkait | **29.362 / 31.102 = 94,4 %** | **1.740 ayat** — **batas sumber** OpenBible.info |
> | 📖 **Judul perikop** | ❌ **0 % — belum ada sama sekali** | **2.547 judul** tersedia di sumber AYT |
>
> ⇒ **Yang paling murah & paling terasa = 📖 Judul Perikop** (data sudah ada di paket AYT K86).
>
> ### ⚙️ Pelaksanaan (❌ tanpa mesin baru untuk tampilan)
>
> | Bagian | Pelaksanaan |
> |---|---|
> | Alat data BARU | **`tools/siapkan-data-perikop.js`** — baca `tools/_sumber-ayt/*.usfm` (sumber **SAMA** dengan K86) → `plugin/perikop/data/perikop.js` |
> | Penanda diambil | **`\s1`** (judul utama) + **`\s2`** (sub-judul) · **`\d`** (keterangan pemazmur) **tidak** diambil |
> | Mesin BARU | **`plugin/perikop/perikop.js`** → `window.ANodesPerikop` · IndexedDB kunci **`perikop`** · API sama pola plugin lain |
> | Tampilan | **`plugin/perikop/tampilan.js`** → `window.ANodesPerikopTampilan` · `hias()` menyisipkan `.pk-judul` **sebelum baris ayat** · sub-judul `.pk-judul.pk-sub` · kaki atribusi `.pk-kaki` |
> | Sambungan | **`tambahPenghias()` / `jalankanPenghias()`** milik plugin Alkitab (SUDAH ADA) ⇒ **plugin Alkitab tidak tahu** plugin Perikop ada |
> | ❌ **TANPA tombol navbar** | **diukur:** navbar sudah **9 tombol · 324 = 324 px** ⇒ tombol ke-10 **meluber**. ON/OFF lewat **halaman keterangan plugin** (`pilihanTampil` `tampil` ⇄ `mati`, kunci **`anodes-perikop-cara`**) |
> | CSS | blok **K99** di `css/app.css` — `.pk-judul` (cokelat `#6b4f29` · tebal 700 · garis kiri `inset 3px`) · `.pk-judul.pk-sub` · `.pk-kaki` |
> | Versi | mesin **`v3Nov-a`** · tampilan **`v3Nov-a`** · halaman **`v3Nov-g`** |
>
> ### 📊 HASIL TERUKUR
>
> | Hal | Bukti |
> |---|---|
> | Data | **66 kitab** · **2.573 judul** · **132,5 KB** · sidik **`pk-2573-6df3cabe`** |
> | Cakupan pasal | **1.144 / 1.189 = 96,2 %** · 45 pasal tanpa judul (Imamat 22 · Ulangan 24 · Yosua 17 · Ayub 5/7/10/13/14/17/24/27/30/31 …) |
> | Markus 1 | **9 judul** · pertama *“Pelayanan Yohanes Pembaptis”* **di atas ayat 1** |
> | Gaya (getComputedStyle) | `display: block` · `color rgb(107,79,29)` · `font-weight 700` · `box-shadow inset 3px` · `18,75 px` |
> | Mazmur 23 · Kejadian 1 · Amsal 22 | **1 · 1 · 1** judul (judul palsu Amsal **hilang**) |
> | Imamat 22 (tanpa judul) | **0** — tidak error |
> | Mati ⇄ tampil | ✅ 0 ⇄ 9 judul |
> | Lepas plugin | **0 judul** · **45 ayat tetap utuh** · pasang lagi ⇒ **9 judul** kembali |
> | Navbar | **tidak berubah** (tetap 9 tombol) |
> | Uji | ✅ **42 uji K99 · 0 gagal · 9,0 dtk** (`index.html`) · **42 · 0 · 9,1 dtk** (`ANodes-1berkas.html`) |
> | Regresi | ✅ **K86 42 · 0** · **K98 23 · 0** · **K92+K93 35 · 0** |
> | HP `ANodes-1berkas.html` | **42.944.496 byte (40,96 MB)** |
>
> ### 🐞 2 CACAT NYATA yang ketemu (jangan diulang)
>
> | # | Cacat | Akibat | Perbaikan |
> |---|---|---|---|
> | 1 | **Penomoran berkas eBible ≠ nomor kitab ANodes** — `02-GEN` = kitab **1**, `40-MAL` = kitab **39**, `70-MAT` = kitab **40**, `96-REV` = kitab **66**; **tidak ada** berkas `01-*` | percobaan pertama hanya menghasilkan **27 kitab** | peta eksplisit `eBible → ANodes` di alat data |
> | 2 | **30 judul palsu di Amsal 22–24** — AYT memakai `\s2 "—1—"` … `"—30—"` untuk 30 amsal | tampil sebagai judul perikop tak bermakna | **`judulPalsu()`** — buang yang isinya hanya angka berpenggal `/^[—–\-\s]*\d+[—–\-\s]*$/` |
>
> ### 🐞 3 CACAT UJI (❌ bukan kode)
>
> | # | Cacat | Perbaikan |
> |---|---|---|
> | 1 | K99-15 menuntut **13** judul di Mazmur 119 | kenyataannya **22** judul huruf Ibrani (Alef … Taw) |
> | 2 | K99-32 menuntut jumlah tombol navbar tetap | jumlah tombol **tergantung plugin terpasang** di profil uji baru |
> | 3 | K99-37 menuntut `.at-hias` ada | plugin 🌿 Ayat Terkait **tidak terpasang** di profil uji baru |
>
> ### ⚠️ PELAJARAN (WAJIB dibawa)
>
> 1. 🔴 **Penomoran berkas sumber bisa menipu.** eBible memakai **urutan kanon Protestan dengan
>    celah** (tidak ada `01-*`), bukan nomor kitab. **Selalu cocokkan nama kitabnya.**
> 2. 🔴 **Judul “struktural” bisa bukan judul.** Amsal 22–24 memakai `\s2` untuk **nomor amsal**
>    (`—1—` … `—30—`) ⇒ wajib disaring.
> 3. **Ukur navbar sebelum menambah tombol.** Terukur **324 = 324 px** ⇒ tombol ke-10 **pasti
>    meluber** ⇒ ON/OFF lewat halaman keterangan plugin **lebih baik**.
> 4. **Sumber data yang sama bisa dipakai dua plugin.** K86 & K99 membaca `tools/_sumber-ayt/`
>    yang sama ⇒ ❌ tidak perlu unduh ulang; **atribusi CC BY-NC** ikut ditulis di kaki kolom.
> 5. **Uji yang menuntut jumlah elemen global mudah gagal palsu** (jumlah tombol navbar,
>    ada/tidaknya `.at-hias`) — bergantung plugin yang terpasang di profil uji baru.
>
> ---
> ## 🆕 0a00d9y-l. ✅ K86 SELESAI (3 Nov 2026) — 🔀 **PLUGIN PARALEL TERJEMAHAN (TB ⇄ AYT)**
>
> 💬 **Bapak 3 Nov 2026:** memilih **AYT** sebagai versi pembanding.
> **⏱️ Perkiraan ±5 jam · nyata ±1 jam 20 menit.**
>
> ### 🔴 KOREKSI BESAR — TSI TIDAK BISA DIPAKAI (diukur, ❌ bukan diduga)
>
> Rencana **18.3.1** menyebut **TSI** (`ind_usfm.zip` · 1.377.614 byte · CC BY-SA 4.0).
> Setelah paketnya **diunduh & diurai** (66 berkas diperiksa satu per satu):
>
> | Versi | Kitab | Ayat | Lisensi | Kesimpulan |
> |---|---|---|---|---|
> | **TSI** (`ind`) | **48** | 20.650 | CC BY-SA 4.0 | ❌ **18 kitab PL TIDAK ADA** — 1CH · 2CH · **JOB** · **PSA** · SNG · **JER** · LAM · **EZK** · **DAN** · HOS · JOL · AMO · OBA · MIC · NAM · HAB · ZEP · HAG |
> | **AYT** (`indayt`) | ✅ **66** | ✅ **31.102** | CC BY-**NC** 4.0 | ✅ **dipakai** — jumlah ayat **persis sama** dengan TB ⇒ tiap ayat punya pasangan |
> | **AGS** (`indags`) | 28 | — | — | ❌ PB saja + masih draft |
>
> ⚠️ AYT **non-komersial** ⇒ dipakai untuk **pemakaian pribadi**; atribusi **selalu** tampil di kaki halaman.
>
> ### 📐 BENTUK — BERTUMPUK per ayat (❌ bukan 2 kolom)
>
> Diukur 3 Nov 2026: `.app` ANodes **selalu gaya HP** (maks **480px**), ruang tulis ayat **±440px**
> ⇒ dua kolom = **±220px/kolom** (baris jadi 3–4 kata). Jadi tiap ayat TB diberi **kotak AYT di bawahnya**
> (latar `#f2f6fd` · garis kiri `inset 3px #7d9bd4` · label **AYT**).
>
> ### ⚙️ Pelaksanaan
>
> | Bagian | Pelaksanaan |
> |---|---|
> | Alat data BARU | **`tools/siapkan-data-paralel.js`** — urai 66 USFM AYT → `plugin/paralel/data/paralel.js` |
> | Mesin BARU | **`plugin/paralel/paralel.js`** → `window.ANodesParalel` · IndexedDB kunci **`paralel`** |
> | Tampilan BARU | **`plugin/paralel/tampilan.js`** → `window.ANodesParalelTampilan` · tombol **`#baca-paralel`** di `.ay-nav-b1` (pola 🔖 K82 / 📅 K97) |
> | Keterangan | **`plugin/paralel/plugin.js`** — kartu 🔀 di gudang plugin |
> | Sambungan resmi BARU | **`ANodesAlkitabTampilan.lepasPenghias(fn)`** — plugin bisa **menarik** penghiasnya saat dilepas |
> | CSS | blok **K86** di `css/app.css` — `.pr-kotak` · `.pr-label` · `.pr-teks` · `.pr-kaki` · `#baca-paralel` (+`.nyala`) |
> | `index.html` | ➕ 4 tag `<script>` (data → mesin → keterangan → tampilan) |
> | Versi | tampilan paralel **`v3Nov-a`** · Alkitab **`v2Nov-a` → `v3Nov-f`** · halaman **`v3Nov-e` → `v3Nov-f`** |
>
> ### 🐞 3 CACAT PENGURAI yang ketemu & diperbaiki (jangan diulang)
>
> | # | Cacat | Akibat | Perbaikan |
> |---|---|---|---|
> | 1 | **Tabel USFM** (`\tr` `\tc1` `\tc2`) tidak diurai | **Wahyu 7:5–8 hilang** (4 ayat) | tambah cabang `\tc`/`\th` ⇒ **31.102 ayat (selisih 0)** |
> | 2 | **Baris puisi** (`\q1` `\q2`) tidak dianggap lanjutan ayat | **isi Mazmur HILANG** — terukur Mzm 23:1 = *“Nyanyian Daud.”* saja | tambah cabang `\q1-4` · `\m` · `\mi` · `\pi` · `\li` · `\pc` · `\nb` · `\p` |
> | 3 | AYT menulis ayat **DIGABUNG** sebagai `(22:9)` saja | 3 ayat tampil `(22:9)` mentah (Yes 22:10 · 22:11 · 22:18) | diganti **“— (pada AYT ayat ini digabung dengan ayat 9)”** |
>
> ### 📊 HASIL TERUKUR
>
> | Hal | Angka |
> |---|---|
> | Data AYT | **66 kitab · 1.189 pasal · 31.102 ayat** · **5.073,4 KB** · sidik **`ayt-66-31102-8b98ec85`** |
> | Selisih dengan TB | ✅ **pasal 0 · ayat 0** |
> | Mutu teks | **0** sisa penanda USFM · **0** ayat kosong · panjang **15–482** huruf |
> | Kotak AYT | **36 kotak / 36 ayat** (Yohanes 3) · **6 / 6** (Mzm 23) |
> | Gaya kotak | `display: block` · latar **`rgb(242,246,253)`** · garis kiri `inset 3px` · label **AYT** |
> | Kaki atribusi | *“Alkitab Yang Terbuka © YLSA-AYT · CC BY-NC 4.0 · dipakai untuk pemakaian pribadi (non-komersial)”* |
> | Navbar | **tidak meluber** di **320 · 344 · 360 · 420 · 480 px** |
> | Lepas plugin | tombol & kotak **hilang** · ayat TB **tetap utuh** · pasang lagi ⇒ hidup kembali |
> | Uji | ✅ **42 uji K86 · 0 gagal · 13,3 dtk** (`index.html`) · **42 · 0 · 13,5 dtk** (`ANodes-1berkas.html`) |
> | Regresi | ✅ **K98 23 · 0** · **K92+K93 35 · 0** · ⚠️ **K96-34 gagal bila dijalankan SESUDAH K98** — **terbukti bukan regresi K86** |
> | HP `ANodes-1berkas.html` | **41.747,9 KB (40,77 MB)** |
>
> ### ⚠️ PELAJARAN (WAJIB dibawa)
>
> 1. 🔴 **Periksa CAKUPAN paket data sebelum memilihnya.** Rencana menyebut TSI “Alkitab lengkap” —
>    kenyataannya **48 kitab**. Yang membuktikan hanya **mengunduh & menghitung** (`\id` per berkas).
> 2. 🔴 **Pengurai USFM wajib menangani TABEL & PUISI.** Tanpa cabang `\tc` ⇒ **4 ayat hilang**;
>    tanpa cabang `\q1` ⇒ **isi Mazmur hilang** (hanya judulnya tersisa). Keduanya **tidak
>    menimbulkan error** — hanya teks yang diam-diam kosong.
> 3. **Selisih jumlah ayat = alat pemeriksa terbaik.** `31.098 vs 31.102` langsung menunjukkan
>    ada 4 ayat hilang; tanpa pembanding TB, cacat itu tidak akan terlihat.
> 4. **Uji berurutan bisa gagal palsu.** K96-34 gagal **hanya** kalau dijalankan sesudah K98 —
>    dibuktikan dengan mengembalikan berkas ke versi tanpa perubahan saya ⇒ **tetap gagal**.
>    ⇒ **selalu buktikan regresi dengan membandingkan**, ❌ jangan menuduh perubahan sendiri.
>
> **Berkas:** `tools/siapkan-data-paralel.js` (BARU) · `plugin/paralel/{paralel,tampilan,plugin}.js` (BARU) ·
> `plugin/paralel/data/paralel.js` (hasil alat) · `plugin/alkitab/tampilan.js` (`lepasPenghias` + `VERSI`) ·
> `css/app.css` (blok K86) · `index.html` (4 tag + penanda) · `tools/uji-blok/K86.js` (BARU · 42 uji) ·
> `rencanakerja.md` (**18.3.3** · papan B & D) · `CHANGELOG.md` · `prompt.md` · `panduan.md`.
>
> ---
> ## 🛑🛑 ATURAN #1 — UJI HARUS **SASARAN**, BUKAN KESELURUHAN (2 Nov 2026 · K94 · K95)
>
> **Setiap revisi ⇒ SATU blok sasaran.** ❌ Jangan jalankan suite uji lengkap.
>
> ```bash
> node tools/uji-sasaran.js K92          # ✅ SELALU ini — ±10 detik
> node tools/uji-sasaran.js --daftar     # blok sasaran yang tersedia
> ```
>
> | | Baris | Ukuran | Waktu |
> |---|---|---|---|
> | ❌ `tools/uji-chrome.js --blok …` | 8.435 | 465 KB | **±4–7 menit** |
> | ✅ `tools/uji-sasaran.js K92` | **87** | **~3 KB** | **±11 detik** |
>
> **Sebab:** `window.__BLOK` **hanya menyaring LAPORAN** — seluruh **893 asersi** dan
> **43 blok** tetap dijalankan. Karena itu `tools/uji-chrome.js` sekarang **MENOLAK**
> `--blok` (`exit 2`) — pagar sengaja, **jangan** diakali dengan `--paksa`.
>
> ❌ **Jangan menjalankan cara lambat hanya untuk "membandingkan".** Angkanya sudah ada
> di tabel ini. **Kesalahan ini sudah terjadi** — jangan diulang.
>
> 🔍 **Bukti nyata untuk pemilik proyek:** `node tools/cek-cara-uji.js`
> (membaca `artifacts/uji-log.txt`, ditulis otomatis oleh **kedua** alat uji).
>
> Rincian: **`.github/copilot-instructions.md`** · aturan ini juga di bagian
> **0. ATURAN KERJA** (butir 🔴🔴 K94) di bawah.
>
> ---
>
> 🔴 **BACA DULU — 5 METODE YANG BERLAKU DI PROYEK INI (6 Nov 2026):**
> 1. **“Menghitung elemen ≠ menguji yang terlihat.”** Uji tampilan **WAJIB** memakai
>    **`getComputedStyle`** (`color` · `borderBottomStyle` · `cursor`) **dan diuji di
>    WADAH TEMPAT REVISI** (mis. `#sj-isi`), ❌ bukan hanya `#editor`.
>    Wadah berbeda punya aturan CSS berbeda — gaya yang jalan di catatan belum tentu jalan
>    di halaman lain. (Sebab nyata: aturan `.ay-link` hanya menyebut `#editor`.)
> 2. **“Ukur data dulu sebelum memutuskan aturan.”** Kalau ada yang salah (mis. satu kata
>    salah ditandai), **hitung dulu** berapa yang SAH akan ikut rusak. Aturan umum yang
>    memperbaiki 1 hal tapi merusak 24 hal **WAJIB ditolak** ⇒ pakai aturan **tersempit**.
>    (Contoh: daftar sempit `BENTROK_ASING = ['sea']`.)
> 3. **“Sudah ditandai ≠ sudah bisa diklik.”** Penandaan (membungkus teks) dan pengait klik
>    itu **dua hal TERPISAH** — keduanya wajib dipasang **di wadah yang sama**.
> 4. **“`ANodes-1berkas.html` = HASIL BUILD ⇒ yang lebih baru.”** Kalau berkas proyek berbeda
>    dengan berkas HP, **berkas HP-lah yang baru** (kecuali terbukti sebaliknya). Sebelum
>    menyalin dari backup, **buktikan dulu “sub-urutan murni”** (0 baris hilang) —
>    ❌ jangan cukup dari jumlah baris / `Compare-Object` (urutan berubah tetap terbaca “0 dihapus”).
> 5. 🔴 **“Cacat tata letak HP WAJIB diukur di APK NYATA, ❌ bukan di Chrome.”** (K102, 6 Nov 2026)
>    Chrome melaporkan **`pointer: coarse` dengan BENAR** ⇒ cacat yang hanya muncul di WebView
>    APK **tidak akan terlihat** walau diuji di lebar 344 px. Terukur di APK: `pointer: coarse`
>    = **`false`** (padahal `maxTouchPoints=5` · `hover:none=true`) ⇒ **seluruh tata letak sentuh
>    K79 mati**. ⇒ **selalu pasangkan `(hover: none)`** pada setiap `@media (pointer: coarse)`,
>    dan **ukur di APK nyata** (emulator + WebView DevTools) sebelum menyatakan “sudah benar”.
>    ⚠️ **DUA paket APK ada di perangkat** — `com.anodes.app` (lama) & **`com.anodes.app.webview`**
>    (baru) ⇒ salah buka = hasil ukur menyesatkan.
>    ⚠️ **Baris flex di dalam kolom flex WAJIB `flex-shrink: 0`** kalau isinya tidak boleh
>    terpotong (`.info` menyusut 20,6 px dari kebutuhan 29 px ⇒ 2 tombol hilang).
>
> 🔴 **ATURAN WAJIB PROSES BACKGROUND (Bapak 26 Okt 2026 — JANGAN diulang):**
> Setiap kali AI menjalankan proses di background (build · test · server · emulator · proses
> panjang lain), **WAJIB menulis di layar: “sedang proses di background: [nama proses] —
> perkiraan ±N menit”**. Beri angka nyata, ❌ jangan menjawab “tidak tahu”. Jika melewati
> perkiraan, segera kabari posisi dan sisa waktunya; saat selesai, laporkan hasil dan waktu nyata.
> Aturan ini juga berlaku saat proses berpindah ke background karena menunggu terlalu lama.
> Bapak harus selalu tahu **ada aplikasi/proses apa yang sedang berjalan dan kapan selesai**.
>
> 📐 **Ringkasan konsep & metodologi lengkap:** `prompt.md` bagian **0** (konsep inti ·
> batasan teknis · arsitektur **10 halaman** · penyimpanan · sistem plugin · cara penandaan ·
> aturan kerja · metode uji · perkakas `tools/` · portofolio angka).
>
> Update terakhir: **6 Nov 2026** — ✅ **K102 SELESAI: 📱 TATA LETAK DI HP NYATA (BAR INFO TERPOTONG + MENU TIDAK BESAR)**
> (Bapak: *“sudah install hp z flip 3 · menu atas tidak lengkap ketutupan · di hp note 8 tombol on off tidak terlihat ·
> di PC terlihat semua · versi apk harus diperbaiki”* ⇒ **3 sebab terukur DI APK NYATA:**
> (1) **`matchMedia('(pointer: coarse)')` = `false`** di WebView APK ⇒ **seluruh blok K79 mati**
> (kepala 47 px · tombol 29 px · label `display:none` · toolbar 34 px) ·
> (2) **`.info` `flex-shrink: 1`** ⇒ menyusut **20,6 px** dari kebutuhan **29 px** ⇒ **Kategori & 🔗 ON/OFF TERPOTONG** ·
> (3) `.toolbar` `flex-shrink: 1` · **perbaikan:** `.info` & `.toolbar` ➕ **`flex-shrink: 0`** ·
> **8** `@media (pointer: coarse)` → **`(pointer: coarse), (hover: none)`** · penanda **`v6Nov-a`** ·
> **18 uji K102 · 0 gagal · 4,3 dtk** (21 uji dengan `--sentuh --lebar 344`) ·
> APK **`versionCode 29`** · `.info` **54 px** · kepala **70,4 px** · tombol **44 px** · toolbar **88,8 px** ·
> menu File **11 entri lengkap** · lihat **0a00d9y-s**)
>
> Update sebelumnya: **6 Nov 2026** — ✅ **K101 SELESAI: 📦 APK DIBANGUN ULANG + PAGAR `tools/cek-apk.js`**
> (Bapak: *“saya sudah tes ke APK ANodes-webview-debug.apk belum ada seperti pasted image · sinkron online
> seharusnya sudah ada”* ⇒ **diukur dulu:** APK **tertinggal 5 kasus** — penanda `v3Nov-e` vs `v3Nov-j` ·
> `ANodesPengguna` 0 vs 17 · `ANodesBantuan` 0 vs 1 · `ANodesBerkas` 0 vs 3 · `ANodesPerikop` 0 vs 22 ·
> `ANodesParalel` 0 vs 20 · `ANodesLinimasa` 0 vs 20 · aset 37.500.605 vs 40.858.550 byte ⇒
> **menu ☁️ Sinkron & 👤 Pengguna SUDAH ADA di sumber**, hanya belum masuk APK (**kejadian ke-4**) ·
> `versionCode` **27 → 28** · pagar **`tools/cek-apk.js`** (aset SHA-256 + 12 penanda per kasus) ·
> lihat **0a00d9y-r**)
>
> Update sebelumnya: **3 Nov 2026** — ✅ **K98 SELESAI: 🔤 PANEL ARTI STRONG MUNCUL TEPAT DI BAWAH BARIS YANG DIKLIK**
> (Bapak: *“misal γρηγορῶν G1127 < klik > jatuh keterangan jauh apalagi kata banyak .. maunya selalu ada dibawah”* ⇒
> **sebab tunggal:** `gambarKolom()` membuat **SATU** `.il-panel` di **ujung kolom** ⇒ keterangan selalu di dasar
> (terukur **511 px** di bawah barisnya) · **perbaikan:** panel dibuat **saat chip diklik** lalu
> **`insertBefore(panel, baris.nextSibling)`** · satu slot (**`.remove()`**, ❌ bukan `hidden`) · klik nomor sama ⇒ tutup ·
> **jarak 511 px → 3 px** · **23 uji K98 · 0 gagal · 9,7 dtk** (`index.html`) & **23 · 0 · 9,9 dtk** (HP) ·
> regresi **K85t2 52 uji · 0 gagal** · tampilan interlinear **`v3Nov-d` → `v3Nov-e`** ·
> bukti **1 Petrus 5:8 chip G1127** ⇒ panel tepat di bawah γρηγοροῦντες · lihat **0a00d9y-k3**)
>
> Update sebelumnya: **3 Nov 2026** — ✅ **K97 SELESAI: 📅 TOMBOL BACAAN 1 TAHUN DI NAVBAR ALKITAB**
> (Bapak: *“saya mau minta bacaan di tempatkan di dalam menu seperti yg pasted image ada panah”* ⇒
> tombol **`#baca-bacaan`** ditempel ke **`.ay-nav-b1`** (pola 🔖 K82) · ikon **📅 belum dibaca ⇄ ✅ sudah** ·
> 🏠 kembali ke **HALAMAN BACA** (bukan catatan) · navbar **464 ≤ 464 px** tidak meluber, juga di **344 px** ·
> **59 uji · 0 gagal · 7,7 dtk** di `index.html` **&** `ANodes-1berkas.html` ·
> regresi **K92 17 · K90i 17 · 0 gagal** · tampilan baca1tahun **`v3Nov-b`** ·
> HP **37.464.644 byte (35,73 MB)** · lihat **0a00d9y-k2**)
>
> Update sebelumnya: **3 Nov 2026** — ✅ **K96 SELESAI: 🗓️ PLUGIN BACAAN ALKITAB 1 TAHUN**
> (**menggantikan 🕊️ Pengingat Firman** · **3 rencana · 365 hari · 100 % cakupan = 1.189/1.189 pasal** ·
> 🅰️ `urut` Kejadian→Wahyu **28–176 ayat/hari (tengah 85)** · 🅱️ `plpb` PL+PB tiap hari ·
> ⭐ `edw` PL+PB+Mzm+Amsal · **halaman ke-10** `#baca1tahun-halaman` (anak `body`) ·
> **kalender 365 sel** · **🔥 berturut-turut** · **📖 per baris blok** · **○ Tandai sudah dibaca** ·
> ☁️ sinkron **6 kunci** · data **212,9 KB** sidik **`bc-365-3-f704d134`** ·
> **44 uji · 0 gagal · 6,2 dtk** di `index.html` **&** `ANodes-1berkas.html` ·
> regresi **K90i 17 · 0 gagal** · **K85t2 51 · 0 gagal** · penanda **`v3Nov-e`** ·
> HP **37.425.110 byte (35,69 MB)** · lihat **0a00d9y-k**)
>
> Update sebelumnya: **3 Nov 2026** — ✅ **K95b SELESAI: DATA GANDA DIBUANG ⇒ BERKAS HP 44,22 → 35,41 MB (−8,81 MB)**
> (**6 berkas data masuk DUA KALI** — `ANodesPetaData` · `ANodesPetaBumi` · `ANodesInterlinearData` ·
> `ANodesYunaniData` · `ANodesIbraniData` · `ANodesPbData` — semuanya **byte-identik** ·
> sebabnya: berkas itu **sudah ada di `index.html`** DAN disisipkan **lagi** oleh bagian **3f–3k**
> `tools/buat-1-berkas.js` · **perbaikan:** penjaga **`sudahInline`** ⇒ tidak disisipkan dua kali ·
> **terukur (Chrome headless · 3 putaran):** berkas **46.373.062 → 37.131.931 B** ·
> blok `<script>` **55 → 49** · isi skrip **44,79 → 34,47 MB** ·
> **muat 2.179/2.210 → 1.749/1.714/1.726 ms** · **RAM 141 → 111 MB** ·
> **51 uji K85t2 · 0 gagal** · regresi **K90i 17 uji · 0 gagal** ·
> ✅ **jawaban Bapak: SEPADAN** (bukan “pengaruh sedikit”) · lihat **0a00d9y-j**)
>
> Update sebelumnya: **3 Nov 2026** — ✅ **K85 TAHAP 3 SELESAI: 1.398 ARTI BARU ⇒ CAKUPAN PB 95,1 % → 100 %**
> (**1.398 kata baru** · entri arti PB **4.168 → 5.685** · cakupan kata isi PB **35.407/37.213 (95,1 %)
> → 37.213/37.213 (100,0 %)** · data PB **3.128 → 3.296 KB** · sidik **`pb-4170-5685-cd66c7eb`** ·
> **51 uji K85t2 · 0 gagal** (14,1 dtk) di `index.html` **dan** `ANodes-1berkas.html` ·
> regresi **K90i 17 uji · 0 gagal** · penanda **`v3Nov-d`** · plugin interlinear **1.4** ·
> HP **45.285,9 KB (44,22 MB)** · ⏱️ perkiraan **±6 jam** ⇒ nyata **±1 jam 15 menit** ·
> 🐞 **cacat nyata ketemu uji:** **118 nomor Strong (ADV)** dipakai di ayat tetapi **tidak punya
> entri lex** ⇒ tampil `—` tanpa jenis kata ⇒ pembangun data diperbaiki (langkah **d** & **e**) ·
> ⚠️ **temuan:** sasaran sebenarnya **1.398 kata**, ❌ bukan 1.205 · lihat **0a00d9y-i**)
>
> Update sebelumnya: **3 Nov 2026** — ✅ **K85 TAHAP 2 SELESAI: 803 ARTI BARU ⇒ CAKUPAN PB 89,6 % → 95,1 %**
> (**803 kata baru** · entri arti PB **3.364 → 4.168** · cakupan kata isi PB **33.342/37.213 (89,6 %)
> → 35.407/37.213 (95,1 %)** · data PB **3.059 → 3.128 KB** · sidik **`pb-4170-4168-cd66c7eb`** ·
> **46 uji K85t2 · 0 gagal** (13,9 dtk) di `index.html` **dan** `ANodes-1berkas.html` ·
> regresi **K90i 17 uji · 0 gagal** · penanda **`v3Nov-c`** · plugin interlinear **1.3** ·
> HP **44.927,1 KB (43,87 MB)** · ⏱️ perkiraan **±4–5 jam** ⇒ nyata **±1 jam 10 menit** ·
> ⚠️ **temuan:** sasaran sebenarnya **803 kata**, ❌ bukan 714 (angka lama = selisih pita frekuensi) ·
> lihat **0a00d9y-h**)
>
> Update sebelumnya: **3 Nov 2026** — ✅ **K90i SELESAI: PENJELASAN IBRANI TAURAT DITUNTASKAN**
> (**149 kata baru** · kata dijelaskan **306 → 455** · ayat PL **22.602 → 22.688 (97,7 %)** ·
> **cakupan Taurat 98,5 % → 99,5 %** · Kejadian **99,9 %** · Ulangan **99,7 %** ·
> **32 ayat sisa diperiksa ⇒ semuanya hanya kata fungsi** ⇒ Taurat efektif **100 %** ·
> **17 uji K90i · 0 gagal** (9,7 dtk) · penanda **`v3Nov-a`** · HP **39.544.836 byte (37,71 MB)** ·
> ⚠️ **temuan:** celah terbesar **bukan** Taurat melainkan **Perjanjian Baru — 4.234 ayat
> (Kisah s/d Wahyu 0 %)**, sebab `idkjv` hanya punya 4 Injil + Kisah 1–25 · lihat **0a00d9y-f**)
>
> Update sebelumnya: **2 Nov 2026** — ✅ **APK DIBANGUN ULANG: K91–K95 MASUK KE DALAM APK**
> (⚠️ **temuan:** APK yang ada **masih versi 1 Nov** — `asalCari` **0** · `bm-kartu-klik` **0**
> di dalamnya ⇒ perbaikan hari ini **belum ada** · **perbaikan:** `gradlew clean` + `build-apk.bat`
> ⇒ **APK 33.980.547 byte (32,41 MB)** · SHA-256 `FAB9092D…C86D8CF` · **`versionCode 23`** /
> `2.0.0-webview-k95` · aset **39.279.389 byte = sumber (byte-identik)** · versi **`v2Nov-c`** ·
> **K91 19× · K91b 4× · K91c 22× · K92 24× · K93 6× · K94 37× · K95 16×** ✅ ·
> ⚠️ **belum diuji di emulator**)
>
> Update sebelumnya: **2 Nov 2026** — ✅ **K95 SELESAI: 📌 ATURAN UJI DITULIS UNTUK SEMUA AI + BUKTI NYATA**
> (`.github/copilot-instructions.md` · Aturan #1 di kepala `agents.md` ·
> `artifacts/uji-log.txt` ditulis **kedua** alat uji · `node tools/cek-cara-uji.js` =
> **bukti yang bisa diperiksa sendiri**) · lihat **0a00d9y-d**
>
> Update sebelumnya: **2 Nov 2026** — ✅ **K94 SELESAI: 🎯 UJI SASARAN**
> (**uji HANYA blok yang direvisi** — `node tools/uji-sasaran.js K92` · **±10 detik** vs
> **±4–7 menit** · **54× lebih ringkas** · `tools/uji-chrome.js --blok` sekarang **DITOLAK**
> oleh pagar di kode · lihat **0a00d9y-c**)
>
> Update sebelumnya: **2 Nov 2026** — ✅ **K92 + K93 SELESAI: 🔖 BOOKMARK**
> (**K92** tombol 🔖 **hilang sesudah halaman dimuat ulang** — sebabnya `plugin/bookmark/tampilan.js`
> **tidak punya pemanggil `siapkanOtomatis()`** saat halaman dimuat, padahal semua plugin lain punya;
> **17 uji · 0 gagal** · **K93** kartu daftar bookmark **bisa diklik ⇒ lompat ke kitab/ayatnya**
> (+ 🏠 kembali ke daftar) — **13 uji live + 18 asersi suite · 0 gagal** ·
> penanda **`v2Nov-b`** · plugin bookmark **1.1 → 1.3** · HP **37,41 MB** · lihat **0a00d9y-b**)
>
> Update sebelumnya: **2 Nov 2026** — ✅ **K91 SELESAI: 🔍 REVISI FITUR CARI DI ALKITAB**
> (**🏠 balik ke bacaan sebelum cari** · **🔎 saran kata mirip** Damerau-Levenshtein ·
> **🕘 riwayat cari + 🗑 hapus** · **33 uji K91 · 0 gagal** · penanda **`v2Nov-a`** ·
> HP **37,39 MB** · lihat **0a00d9z**)
>
> Update sebelumnya: **1 Nov 2026** — ✅ **K90h + K88g SELESAI: 🖊 PENJELASAN BAHASA ASLI**
> (**PL 299 kata Ibrani · 22.535 ayat = 97,1 %** · **PB 510 kata Yunani · 3.697 ayat = 97,9 %** ·
> kolom 🖊 yang SAMA untuk PL & PB · **21 uji emulator · 0 gagal** · penanda **`v1Nov-k`** ·
> HP **37,21 MB** · APK **32,31 MB** `versionCode 22` · aset byte-identik · build **1m 16s** ·
> lihat **0a00d9y**)

## 0a00d9x. ✅ K90 SELESAI TOTAL butir a–g (1 Nov 2026) — ✡ **PENJELASAN IBRANI UNTUK PERJANJIAN LAMA (39 kitab)**

> 💬 **Bapak 1 Nov 2026:** *“ok sekarang bisa dibaca dan mengerti.. berikut supaya PL juga ada ..
> mana yg mau dikerjakan berikutnya dan butuh waktu berapa lama.. target saya jam 10 malam selesai”*

### 🔎 DIUKUR DULU (❌ bukan dugaan) — 3 percobaan, 2 salah

| # | Percobaan | Hasil |
|---|---|---|
| 1 | cari atribut `strong="H####"` di morphhb | ❌ **0 hasil** — itu format Yunani (idkjv), bukan Ibrani |
| 2 | pakai atribut `n="1.0"` | ❌ hanya **4 nomor unik** — itu **indeks kata**, bukan nomor Strong |
| 3 | ✅ **digit depan atribut `lemma`**, dipecah pada `/` | ✅ **8.640 nomor unik** (`b/7225` → 7225 · `1254 a` → 1254 · `d/8064` → 8064) |

| Hal | Angka |
|---|---|
| Kitab PL (morphhb `wlc/*.xml`) | **39** |
| Ayat Ibrani | **23.213** |
| Kata Ibrani | **306.785** |
| Nomor Strong unik | **8.640** |
| Kata ISI layak (POS bukan kata fungsi + definisi ≥45 huruf) | **5.960** |
| **99 kata isi teratas** | **21.822 ayat = 94,0 %** PL |
| 151 nomor (semua jenis) | 97,6 % · 426 nomor (≥100×) 99,0 % |

### ⚙️ Pelaksanaan (❌ tanpa mesin baru untuk tampilan)

| Bagian | Pelaksanaan |
|---|---|
| Alat data BARU | **`tools/siapkan-data-ibrani.js`** — baca 39 XML + `strongs-hebrew.json` + `ibrani-penjelasan.json` → `plugin/interlinear/data/ibrani.js` |
| Sumber penjelasan | **`tools/ibrani-penjelasan.json`** — **99 entri** `{tb, kalimat}` ditulis tangan dari definisi Strong Inggris + ayat TB nyata |
| Mesin BARU | **`plugin/interlinear/ibrani.js`** → `window.ANodesIbrani` · IndexedDB kunci **`ibrani`** · API **sama** dengan `ANodesYunani` (`muat/siap/meta/versi/ayat/adaAyat/petaPasal/kata/semuaAyat/jumlahKata/jumlahAyat`) |
| **Kolom 🖊 SATU** | `tampilan.js → mesinUntuk(kitab)` = **`Number(kitab) <= 39 ? ANodesIbrani : ANodesYunani`** ⇒ pengguna **tidak** perlu menghafal dua tombol |
| Kepala kolom | `"🖊 Kejadian 1:1 — dari bahasa Ibrani"` ⇄ `"… — dari bahasa Yunani"` |
| Kaki kolom | `Strong's Hebrew … morphhb` ⇄ `Strong's Greek …` (syarat CC BY 4.0) |
| Bagian ✡ serapan | **HANYA di PB** (`Number(kitab) > 39`) — di PL kata Ibrani sudah dijelaskan penuh |
| `plugin.js` | `saatDipasang`/`saatDilepas` ikut memuat & melepas `ANodesIbrani` |
| `index.html` | ➕ `<script src="plugin/interlinear/data/ibrani.js">` + `<script src="plugin/interlinear/ibrani.js">` |
| `tools/buat-1-berkas.js` | ➕ bagian **3j** menyisipkan data Ibrani (**1.925,0 KB**) |
| **butir g** | **+100 kata Ibrani** (batch 2 · peringkat 100–199): kasih setia · perjanjian · Taurat · damai · mengasihi · menyelamatkan · kemuliaan · tabut · nabi · korban · dll ⇒ cakupan **94,0 % → 96,2 %** |
| Versi | mesin Ibrani **`v1Nov-a`** · tampilan **`v1Nov-d`** · halaman **`v1Nov-j`** |

### ✅ Hasil terukur

| Hal | Bukti |
|---|---|
| Data | **39 kitab** · **23.213 ayat** · **306.785 kata** · **199 kata dijelaskan** · **96,2 %** ayat PL |
| Kejadian 1:1 | **3 blok** (אֱלֹהִים · שָׁמַיִם · אֶרֶץ) · kepala **"dari bahasa Ibrani"** |
| Kejadian 1 | **31 tombol 🖊** · 31 kolom saat dibuka |
| Mazmur 23:1 · Maleakhi 1:1 | ✅ punya penjelasan (bukan hanya Kejadian) |
| Yohanes 3:16 (PB) | ✅ tetap **Yunani** · 8 blok · judul tombol menyebut Yunani |
| Angka Strong di kolom | ✅ **TIDAK ADA** (K90-14 & K90-28) |
| Bagian ✡ serapan di PL | ✅ **tidak ditampilkan** (K90-29) |
| Tekan 🖊 lagi | ✅ kolom tertutup (31 → 0) |
| Uji | ✅ **33 uji K90 · 0 gagal** |
| HP | **36.534.756 byte (34,84 MB)** · SHA-256 `7BA6CF63…904CDB` |
| APK | **33.040.167 byte (31,51 MB)** · SHA-256 `A646D592…556EC3` · `versionCode 20` · aset **byte-identik** |

### 🐞 2 CACAT UJI yang ketemu (❌ bukan kode)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | Blok uji **tidak memasang plugin** | **11 uji GAGAL PALSU** — tombol tidak pernah digambar di profil uji baru (pelajaran **K81** terulang) | `ANodesPlugin.pasang('interlinear')` di awal blok |
| 2 | Blok uji **tidak memuat data Alkitab** | `bukaAyatDariLink()` tidak berbuat apa-apa karena data dimuat **MALAS** ⇒ tombol tidak digambar | `await ANodesAlkitab.muat()` + `await ANodesYunani.muat()` |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. **Format morphhb TIDAK punya atribut `strong`.** Nomor Strong ada di **digit depan `lemma`**.
   Dua percobaan pertama (0 hasil · 4 nomor) membuang waktu — **ukur dulu bentuk datanya**.
2. **Satu kolom untuk dua perjanjian lebih baik daripada dua tombol.** Pengguna tidak perlu
   menghafal; mesin dipilih dari **nomor kitab** (≤39 = Ibrani).
3. **Blok uji plugin WAJIB memasang pluginnya + memuat data yang dimuat MALAS.** Tanpa itu
   hasilnya **gagal palsu** dan menutupi cacat nyata (pelajaran K81 + K90).
4. **`gradlew clean` WAJIB** sebelum build APK — build inkremental membengkakkan APK
   **31,51 → 43,15 MB** (terukur 1 Nov 2026).
5. **Arti kata Ibrani wajib dari definisi Strong Inggris yang sudah ada** — ❌ jangan mengarang.
   Kata fungsi (prt/prep/conj/r/p/d/dp/adv/np/intj/neg/i) **dilewati** karena tidak menambah pengertian.

**Berkas:** `tools/siapkan-data-ibrani.js` (BARU) · `tools/ibrani-penjelasan.json` (BARU · 99 entri) ·
`plugin/interlinear/ibrani.js` (BARU) · `plugin/interlinear/data/ibrani.js` (hasil alat) ·
`plugin/interlinear/tampilan.js` · `plugin/interlinear/plugin.js` · `index.html` ·
`tools/buat-1-berkas.js` · `tools/uji-cepat.js` (**K90-01…33**) · `rencanakerja.md` (**18.2d**) ·
`CHANGELOG.md` · `prompt.md` · `panduan.md` · `artifacts/APK-INFO.txt`.

## 0a00d9w. ✅ K88 + K89 SELESAI (1 Nov 2026) — 🔤 **PENJELASAN YUNANI TANPA ANGKA** + ✡ **KATA SERAPAN IBRANI/ARAM**

> 💬 **Bapak 1 Nov 2026 (K88):** *“untuk apa buat saya angka2 · bertanya-tanya > G3004 < di klik
> tidak ada yg terjadi.. apa lebih baik dibuat dalam 1 kalimat sama seperti ayat TB.. saya tidak tau
> penuh angka2”* → lalu *“kalau begitu apakah bisa dalam bahasa yunani menerangkan ayat seperti
> penguat.. jadi penjelasan lewat bahasa yunani yg di terjemahkan dalama bahasa indonesia bisa lebih
> panjang dari ayat itu TB .. jadi tidak perlu angka.. dari angka km terjemahkan buat saya artinya
> jadi saya tidak perlu telusuri angka.. apakah ini memungkinkan ?”*
>
> 💬 **Bapak 1 Nov 2026 (K89):** *“icon untuk menadakan bahasa yahudi..”* (disertai
> `icon yahudi.png` — Bintang Daud hitam 768×887, latar transparan)

### 🔎 DIUKUR DULU (❌ bukan dugaan)

**K88 — mengapa angka Strong tidak berguna:**

| Hal | Angka |
|---|---|
| Kata Yunani di 4 Injil | **2.833** |
| **Layak dijelaskan** (bukan kata fungsi) | **1.296** |
| Kata fungsi (itu/dan/dia/di/sebab) — dilewati | **1.537 (36,3 %)** |
| Bahan mentah lengkap | **56.785/56.785 kata (100 %)** punya lemma + alih huruf + arti ID + definisi Inggris |
| **≥10× ⇒ 344 kata** | menutup **97,6 % ayat** (3.689/3.778) |
| **+190 kata (5–9×)** | menutup **100 %** |

⇒ **Kunci efisiensi: penjelasan disusun PER KATA YUNANI, ❌ bukan per ayat.**
344 kata jauh lebih murah daripada 3.778 ayat.

**K89 — kata serapan Ibrani/Aram:**

| Hal | Angka |
|---|---|
| Nomor Strong berlabel Ibrani/Aram di 4 Injil | **29** |
| Ayat Injil yang memuatnya | **203 dari 3.778 = 5,4 %** |
| Sebaran per kitab | Matius **65** · Markus **38** · Lukas **31** · Yohanes **69** |
| Kata tersering | amin **106×** · sabat **40×** · rabi **17×** · satan **12×** · paskah **11×** · barabas **10×** |
| Data Ibrani **Perjanjian Lama** | ❌ **tidak ada** di komputer ⇒ penanda hanya untuk **Injil** |

### ✅ Keputusan Bapak (3 pertanyaan K89)

| # | Pertanyaan | Jawaban |
|---|---|---|
| 1 | Letak ikon | ✅ **A — di dalam kolom 🖊 Yunani** (bukan tombol sendiri) |
| 2 | Perlu penjelasan mengalir? | ✅ **TIDAK** — cukup **arti singkat** (1 kalimat) |
| 3 | Bentuk ikon | ✅ **SVG** (tajam di semua ukuran, ikut warna teks) |

### 📐 Bentuk yang jadi

```text
HALAMAN BACA — Matius 27
46  Kira-kira jam tiga berserulah Yesus … "Eli, Eli, lama sabakhtani?"   🖊
     │ diklik
     ▼
 ┌──────────────────────────────────────────────────────────────┐
 │ 🖊 Matius 27:46 — dari bahasa Yunani                          │
 │                                                              │
 │ Ἰησοῦς (Iēsoús) — TB: Yesus                                  │
 │  Nama ini bukan sekadar label. Bentuk Yunani dari nama Ibrani │
 │  "Yosua/Yehoshua", artinya "TUHAN menyelamatkan" …            │
 │                                                              │
 │ ✡ Kata serapan bahasa Ibrani / Aram                          │ ← K89 BARU
 │  ἠλί (ēlí) — TB: Eli                                         │
 │   Allahku — seruan Yesus di kayu salib                       │
 │  λαμά (lamá) — TB: lama                                      │
 │   mengapa — bagian dari seruan Yesus di kayu salib           │
 │  σαβαχθάνι (sabachtháni) — TB: sabachthani                   │
 │   Engkau telah meninggalkan aku — seruan Yesus di kayu salib │
 └──────────────────────────────────────────────────────────────┘
```

❌ **TANPA ANGKA** — nomor Strong tidak ditampilkan sama sekali.

### ⚙️ Pelaksanaan (❌ tanpa mesin baru)

| Bagian | Pelaksanaan |
|---|---|
| Berkas BARU | **`tools/siapkan-data-yunani.js`** (pembangun data) · **`tools/yunani-penjelasan.json`** (20 penjelasan ditulis tangan) · **`plugin/interlinear/data/yunani.js`** (hasil alat, **180,3 KB**) · **`plugin/interlinear/yunani.js`** (mesin `ANodesYunani`) |
| `plugin/interlinear/tampilan.js` | `hiasYunani` · `wadahTombolYunani` · `saatTombolYunani` · `tutupSemuaYunani` · `gambarKolomYunani` · `gambarUlangHiasan` · **`ikonIbrani()`** (SVG) |
| `css/app.css` | blok **`.yl-*`** (krem, satu keluarga dengan 🖊 Penguat) + **`.yl-ibrani-kepala`** · **`.yl-ikon-ibrani`** · **`.yl-blok-ibrani`** |
| `index.html` | ➕ `<script src="plugin/interlinear/data/yunani.js">` + `<script src="plugin/interlinear/yunani.js">` |
| `tools/buat-1-berkas.js` | bagian **“3i”** menyisipkan data Yunani ke versi HP |
| Simpanan | IndexedDB `anodes-plugin-db` / toko `data` / kunci **`yunani`** |
| Sidik | **`yl-<jumlahAyatIL>-<jumlahKataSiap>-<jumlahIbrani>-<hash>`** — berubah bila ISI berubah (pelajaran K45) |

### ✅ Hasil terukur

| Hal | Bukti |
|---|---|
| Data | **180,3 KB** · sidik `yl-3778-20-29-d0cf9ba3` |
| Kata Yunani dijelaskan | **20** (dari 1.296 layak) |
| Ayat dapat penjelasan | **3.103 dari 3.778 = 82,1 %** |
| Kata Ibrani/Aram | **29** · ayat **203 (5,4 %)** |
| Matius 27:46 | **3 blok Yunani + 3 kata Ibrani** (Eli · lama · sabakthani) |
| Yohanes 5:2 | **2 kata** (Betesda · “dalam bahasa Ibrani”) |
| Matius 6:1 (tanpa serapan) | ✅ **0** — tidak salah tandai |
| Ikon | **SVG** · 2 segitiga · `currentColor` `rgb(122,90,30)` · **15×15 px** |
| Angka Strong di kolom | ✅ **TIDAK ADA** |
| Lepas plugin | tombol **49 → 0** · ayat tetap **66** · pasang lagi ⇒ **49** ✅ |
| Uji | **27 uji (K88 12 + K89 15) · 0 gagal** |
| Versi | mesin `v1Nov-c` · tampilan `v1Nov-c` · halaman `v1Nov-h` |
| HP `ANodes-1berkas.html` | **32.557.119 byte (31,05 MB)** |

### 🐞 CACAT NYATA yang ketemu & diperbaiki (jangan diulang)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | `bersihkan()` **tidak membuang `dataset.ilHias`/`dataset.ylHias`** di baris ayat | lepas plugin lalu pasang lagi ⇒ **0 tombol** (penanda “sudah dihiasi” masih terisi) — **pelajaran K55d terulang** | `bersihkan()` menghapus kedua `dataset` · **`gambarUlangHiasan()`** + `y.padaSiap(gambarUlangHiasan)` |
| 2 | `siapkanOtomatis()` tidak menggambar ulang sesudah data siap | tombol tidak muncul sampai pengguna pindah pasal | `y.muat().then(gambarUlangHiasan)` + `setTimeout(gambarUlangHiasan, 0)` bila sudah siap |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. **Ikon SVG WAJIB dibuat lewat `document.createElementNS('http://www.w3.org/2000/svg', …)`** —
   `createElement('svg')` menghasilkan elemen HTML biasa yang **tidak tergambar**.
2. **`currentColor` membuat ikon ikut warna teks** ⇒ satu ikon bisa dipakai di latar terang
   maupun gelap tanpa membuat versi kedua.
3. **Unit penjelasan = KATA, bukan ayat.** 344 kata menutup 97,6 % ayat; 3.778 ayat butuh
   3.778 penjelasan. Ini yang membuat pekerjaan **mungkin** diselesaikan.
4. **Kata fungsi wajib dilewati.** 36,3 % kata Yunani adalah `itu/dan/dia/di/sebab` — kalau
   ditampilkan, kolom jadi panjang tanpa menambah pengertian.
5. **Sidik data WAJIB memuat ISI**, bukan hanya jumlah (pelajaran K45). Di sini sidik memuat
   hash `kalimat` + `arti` ⇒ berubah tiap penjelasan ditambah.
6. **Uji harus memakai `ANodesAlkitab.muat()` lebih dulu.** Terukur: `ANodesAlkitab.siap()` =
   **false** setelah 3 detik walau halaman sudah siap — data Alkitab dimuat **malas** (lazy).
   Tanpa `muat()`, `bukaRentang()` tidak melakukan apa pun ⇒ **gagal palsu**.

**Berkas:** `tools/siapkan-data-yunani.js` · `tools/yunani-penjelasan.json` ·
`plugin/interlinear/{yunani.js,tampilan.js}` · `plugin/interlinear/data/yunani.js` ·
`css/app.css` · `index.html` · `tools/buat-1-berkas.js` · `tools/uji-cepat.js` (**K88-01…12** ·
**K89-01…15**) · `rencanakerja.md` (**18.2b** & **18.2c**).

## 0a00d9v. ✅ K77i SELESAI (1 Nov 2026) — 🖥 **TAMPILAN IKUT SEGAR SESUDAH SINKRON MASUK**

> 💬 **Bapak 1 Nov 2026:** *"coba catat di sudah di sharing with agnet.. dari index.html > server > APK.
> di coba lagi .. saya tes belum bisa"*

### 🔴 SEBAB TERUKUR (di APK nyata lewat CDP, ❌ bukan dugaan)

| Yang diukur | Hasil |
|---|---|
| `localStorage['anodes-catatan-v1']` di APK | ✅ **1 catatan asli** (`c-1793518487352-408`) |
| `ANodesSinkron.sekarang()` | ✅ *"Selesai · 5 kunci terkirim"* |
| **Layar (`#editor`)** | ❌ **"Selamat datang di ANodes"** — catatan CONTOH |
| `#info-nama` | ❌ **"Catatan Pertama"** |

⇒ **Data SUDAH masuk, layar TIDAK ikut berubah** ⇒ pengguna mengira sinkron gagal.

### 🐞 2 CACAT NYATA

| # | Cacat | Akibat |
|---|---|---|
| 1 | `js/sinkron.js → ambil()` mengirim event **`anodes-sinkron-masuk`** tetapi **TIDAK ADA pendengarnya** (terukur: `grep` hanya menemukan pengirimnya) | tampilan tidak pernah digambar ulang |
| 2 | `ANodesStore` menyimpan salinan di **MEMORI** (`let data = {…}`) | menulis langsung ke `localStorage` **tidak terbaca** oleh `daftar()`/`ambil()` |

### 🔧 Perbaikan (❌ tanpa mesin baru)

| Berkas | Perubahan |
|---|---|
| `js/store.js` | ➕ **`muatUlang()`** — `muat()` lalu kembalikan jumlah catatan |
| `js/editor.js` | ➕ **`muatUlangCatatan()`** — `simpan(true)` kalau `kotor` → `ANodesStore.muatUlang()` → pilih `aktifId` (atau catatan pertama) → `tampilkan()` · ➕ pendengar `window.addEventListener('anodes-sinkron-masuk', …)` · diekspor `ANodesEditor.muatUlangCatatan` |
| `tools/uji-cepat.js` | ➕ blok **K77i-01…06** · ➕ `anodes-sinkron-hapus` ke `KUNCI_AMAN` |

### 📊 BUKTI DI EMULATOR (APK dipasang BERSIH, sinkron otomatis DIMATIKAN supaya terukur bertahap)

| Tahap | Layar | Judul |
|---|---|---|
| **A) Sebelum sinkron** | **"Selamat datang di ANodes"** | **"Catatan Pertama"** |
| **B) Tekan sinkron** | *"Selesai · 5 kunci terkirim · 1 catatan masuk"* | — |
| **C) Sesudah sinkron** | ✅ **"Melakukan lebih dari diminta , terbaik dan ex"** | ✅ **"Melakukan lebih dari diminta , terbaik"** |

⇒ **tanpa membuka ulang aplikasi** ✅ · tombstone **3** tetap utuh · jumlah catatan **1**.

| Hal | Angka |
|---|---|
| Uji | ✅ **7 uji K77i · 0 gagal** |
| Penanda versi | **`v1Nov-h`** |
| HP `ANodes-1berkas.html` | **32.139.975 byte (30,65 MB)** |
| **APK** | **31.769.931 byte (30,30 MB)** · SHA-256 `FB93F30E4B25EBE3A89A1A2CD8B4CC771D5425DC3EAAB166D903BD3B7D428E99` · `versionCode 18` / `2.0.0-webview-k77i` · aset **byte-identik** (32.139.975 byte) |
| Tangkapan layar | `artifacts/k77i-apk-layar-segar.png` |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. 🔴 **Event tanpa pendengar = fitur mati diam-diam.** `ambil()` sudah "memberi tahu" sejak K77,
   tetapi **tidak ada yang mendengar** selama 5 revisi. Kalau mengirim event, **cari pendengarnya**
   (`grep`) — jangan berasumsi.
2. 🔴 **`ANodesStore` punya salinan di MEMORI.** Menulis ke `localStorage` dari luar store
   **tidak cukup** — wajib `muatUlang()`. Ini berlaku untuk semua kode yang menulis
   `anodes-catatan-v1` langsung (sinkron, impor, alat uji).
3. 🔴 **Uji yang menghitung PANGGILAN FUNGSI bisa GAGAL PALSU.** Pendengar memegang
   **referensi asli** fungsi, jadi mengganti `ANodesEditor.muatUlangCatatan` tidak memengaruhi
   apa pun (terukur: `dipanggil = 0` padahal fitur bekerja). ⇒ uji **PERILAKU** (layar berubah),
   ❌ bukan jumlah panggilan.
4. ⚠️ **`gradlew` langsung TIDAK menyalin aset.** `build-apk.bat` yang menyalin
   `ANodes-1berkas.html` → `app/src/main/assets/anodes.html`. Kalau memanggil `gradlew` sendiri,
   **salin dulu** — kalau tidak, APK berisi HTML **LAMA** (terukur: SHA-256 APK **sama persis**
   dengan build sebelumnya walau sumber sudah berubah).
5. ⚠️ **`gradlew clean` WAJIB** sebelum build APK kalau sebelumnya build bertahap — tanpa clean
   APK membengkak **30,30 → 40,73 MB** (terukur 2×).

## 0a00d9u. ✅ K77h SELESAI (1 Nov 2026) — 🗑 **CATATAN YANG DIHAPUS TIDAK KEMBALI DARI SERVER**

> 💬 **Bapak 1 Nov 2026:** *"hapus semua sisakan yg terakhir saja.. supaya bukti sudah berfungsi baik"*
> lalu *"coba catat di sudah di sharing with agnet.. dari index.html > server > APK. di coba lagi .. saya tes belum bisa"*

### 🔴 SEBAB TERUKUR

| Perangkat | Jumlah catatan |
|---|---|
| PC (`index.html`) | **1** |
| **Server** | **5** (sisa duplikat + "Catatan Baru" kosong) |
| `ambil()` | melaporkan **"4 catatan masuk"** |

⇒ **Sinkron hanya MENAMBAH, tidak pernah MENGHAPUS.** Catatan yang sudah dihapus pengguna
**kembali** dari server setiap kali sinkron.

### 🔧 Perbaikan — TOMBSTONE (penanda hapus)

| Bagian | Pelaksanaan |
|---|---|
| Kunci baru | **`anodes-sinkron-hapus`** → `{id: waktuHapus}` |
| `js/sinkron.js` | `KUNCI_HAPUS` · `let daftarHapus = {}` · `simpanHapus()` · `catatHapus(id)` · `hapusTercatat()` · `lupakanHapus(id)` |
| `gabungCatatan()` | menyaring `hasil.catatan` dengan `!daftarHapus[c.id]` + menggabung peta `hapus` dari server (yang lebih baru menang) |
| `kirim()` | menyertakan `d.hapus = daftarHapus` **di dalam** muatan `anodes-catatan-v1` — ❌ tidak menambah kunci sinkron ke-6 |
| `ambil()` | memanggil `simpanHapus()` sesudah gabung |
| `js/store.js → buang()` | memanggil `window.ANodesSinkron.catatHapus(id)` |

### 📊 BUKTI

Hapus 3 catatan lewat `ANodesStore.buang()` ⇒ tombstone tercatat ⇒ `kirim()` ⇒
**server tinggal 1 catatan** + peta `hapus` berisi 3 id ✅ · **5 uji logika K77h · 0 gagal** ·
penanda **`v1Nov-h`** · `versionCode 18`.

### ⚠️ PELAJARAN

1. 🔴 **Sinkron dua arah WAJIB punya penanda hapus.** Tanpa tombstone, "hapus" hanya berlaku
   di satu perangkat — perangkat lain (dan server) akan mengembalikannya.
2. **Tombstone disimpan di dalam muatan kunci yang sudah ada** (`d.hapus`) ⇒ tidak menambah
   kunci sinkron, tidak perlu ubah Worker.
3. ⚠️ Tombstone **belum pernah kedaluwarsa** — untuk aplikasi pribadi dengan sedikit catatan
   ini aman, tetapi kalau nanti catatan berjumlah ribuan, pertimbangkan pemangkasan
   (mis. hapus tombstone yang lebih tua dari 1 tahun).

## 0a00d9t. ✅ K77g SELESAI (1 Nov 2026) — 🧪 **ALAT UJI TIDAK BOLEH MENYENTUH SERVER SINKRON**

> 💬 Ditemukan sendiri saat memverifikasi server sesudah K77f: server berisi **2 catatan** —
> satu catatan asli + satu catatan **`awal-1` berjudul "Yohanes 3:16"** yang isinya
> **`"…sertaxyzwqv Taurat juga Mazmur 23:1."`** ⇒ itu **data uji K70** dari `tools/uji-cepat.js`.

### 🔎 SEBAB TERUKUR (❌ bukan diduga)

| Hal | Bukti |
|---|---|
| Sumber data | `tools/uji-cepat.js` blok **K70** mengetik `xyzwqv` untuk menguji “kursor tidak lompat” |
| Kenapa sampai ke server | suite uji **menyimpan catatan** ⇒ `js/editor.js → simpan()` memanggil **`ANodesSinkron.tandaiBerubah()`** ⇒ sinkron otomatis (3 detik) **mengirim** ke server sungguhan |
| Kenapa tidak terlihat | `KUNCI_AMAN` **memulihkan localStorage** sesudah uji — tetapi **kiriman ke server sudah terlanjur** |

### ⚙️ Perbaikan (2 berkas)

| Berkas | Pelaksanaan |
|---|---|
| **`js/sinkron.js`** | **`modeUji()`** membaca **`window.__ANODES_UJI`**. Saat hidup: `kirim()` ⇒ `{ditulis:0, dilewati:'mode uji'}` · `ambil()` ⇒ `{adaPerubahan:false, dilewati:'mode uji'}` · `sekarang()` ⇒ `{ok:false, pesan:'Mode uji — sinkron dilewati'}` · `tandaiBerubah()` **tidak menjadwalkan** kirim · `mulaiOtomatis()` **tidak memasang** timer |
| **`tools/uji-cepat.js`** | menyalakan **`window.__ANODES_UJI = true`** di awal suite · mematikannya di akhir + memanggil `mulaiOtomatis()` lagi |

### ✅ HASIL TERUKUR

| Hal | Bukti |
|---|---|
| `sekarang()` saat mode uji | ✅ `{ok:false, pesan:'Mode uji — sinkron dilewati'}` |
| `kirim()` saat mode uji | ✅ `{ditulis:0, dilewati:'mode uji'}` |
| `ambil()` saat mode uji | ✅ `{adaPerubahan:false, dilewati:'mode uji'}` |
| `tandaiBerubah()` saat mode uji | ✅ tetap mencatat waktu, **tidak** menjadwalkan kirim |
| Mode uji mati | ✅ `sekarang()` ⇒ *“Selesai · 5 kunci terkirim”* (normal lagi) |
| Uji | ✅ **5 uji K77g · 0 gagal** (K77g-01…05) |
| Server dibersihkan | ✅ **1 catatan** (hanya catatan asli) |
| Penanda versi | **`v1Nov-f` → `v1Nov-g`** |
| HP `ANodes-1berkas.html` | **32.123.891 byte (30,63 MB)** |
| APK | **31.763.179 byte (30,29 MB)** · SHA-256 `371E5816…44F38` · `versionCode 17` / `2.0.0-webview-k77g` · aset **byte-identik** |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. 🔴 **Alat uji yang menyimpan catatan AKAN memicu sinkron otomatis.** Memulihkan `localStorage`
   **tidak cukup** — kiriman ke server **sudah terlanjur**. Setiap suite uji **WAJIB** mematikan
   sinkron lebih dulu (`window.__ANODES_UJI`).
2. 🔴 **Data uji bisa masuk ke data produksi.** Karena sinkron otomatis hidup, catatan uji
   (`xyzwqv`) **terkirim ke server sungguhan** dan **muncul di HP**. Ini jenis cacat yang
   **tidak terlihat** di layar PC.
3. **Periksa server sesudah menjalankan suite uji** — jangan hanya percaya “uji 0 gagal”.
   Uji yang lulus bisa tetap **merusak data**.
4. **Penanda mode uji harus dibaca di SEMUA jalur** (`kirim` · `ambil` · `sekarang` ·
   `tandaiBerubah` · `mulaiOtomatis`) — kalau hanya di satu jalur, kebocoran tetap terjadi.

**Berkas:** `js/sinkron.js` · `tools/uji-cepat.js` · `index.html` · `artifacts/APK-INFO.txt` ·
`android-native/app/build.gradle.kts` · 💾 `backups/k77g-uji-tidak-sinkron-20261101-151735/`.

## 0a00d9s. ✅ K77f SELESAI (1 Nov 2026) — 🧹 **CATATAN CONTOH TIDAK BOLEH MENGOTORI DAFTAR/SERVER**

> 💬 **Bapak 1 Nov 2026:** *“hapus semua sisakan yg terakhir saja.. supaya bukti sudah berfungsi baik”*
> ⇒ sesudah catatan kotbah dibersihkan & disinkronkan, **APK baru dipasang** untuk membuktikan
> sinkron bekerja. Ternyata **server tercemar** catatan contoh.

### 🔎 DIUKUR DULU (❌ bukan diduga) — 2 cacat nyata

| # | Cacat | Bukti terukur |
|---|---|---|
| **A** | `js/store.js → rapikan()` baris 94: **`if (!c.waktu) c.waktu = Date.now()`** — angka **`0` dianggap kosong** ⇒ perbaikan **K77c** (`waktu: 0`) **DIBATALKAN sendiri** setiap halaman dimuat | APK baru dipasang: `awal-1`/`awal-2` ber-`waktu` = **sekarang**, bukan `0` |
| **B** | `js/sinkron.js → kirim()` mengirim **SELURUH** isi `anodes-catatan-v1` **tanpa menyaring** catatan contoh | Server berisi **3 catatan**: `awal-1` "Catatan Pertama" + `awal-2` "Rencana" + catatan asli |

### ⚙️ Perbaikan (3 lapis — ❌ tanpa mesin baru)

| Lapis | Berkas | Pelaksanaan |
|---|---|---|
| **a** | `js/store.js → rapikan()` | **`if (c.waktu == null \|\| c.waktu === '')`** — angka `0` **tetap 0** |
| **b** | `js/sinkron.js → kirim()` | **`saringContoh(isi)`** membuang catatan contoh dari kiriman. ⚠️ Kalau setelah disaring **TIDAK ADA catatan asli sama sekali** ⇒ `anodes-catatan-v1` **TIDAK dikirim** (kalau dikirim, server ditimpa daftar kosong ⇒ **catatan asli pengguna HILANG**) |
| **c** | `js/sinkron.js → gabungCatatan()` | (1) catatan contoh **dari server** dilewati bila server sudah punya catatan asli; (2) catatan contoh **lokal** dibuang bila sudah ada catatan asli |

### ✅ HASIL TERUKUR (emulator `uji-anodes-s2` Android 34 · APK dipasang **BERSIH**)

| Hal | Bukti |
|---|---|
| Sebelum sinkron | **1 catatan** — contoh sudah dibersihkan otomatis (`waktu: 0` bertahan) |
| Uji sambungan | ✅ *“Sambungan berhasil · 5 kunci di server”* |
| Sinkron | ✅ *“Selesai · 5 kunci terkirim”* |
| Sesudah sinkron | ✅ **1 catatan** — “Melakukan lebih dari diminta , terbaik” (1.901 char) |
| **Server** | ✅ **1 catatan** (sama) — **TIDAK tercemar** catatan contoh |
| Uji logika | ✅ **7 uji K77f · 0 gagal** (K77f-01…07) |
| Penanda versi | **`v1Nov-e` → `v1Nov-f`** |
| HP `ANodes-1berkas.html` | **32.110.089 byte (30,62 MB)** |
| APK | **31.756.327 byte (30,29 MB)** · SHA-256 `3D1527FC…99240` · `versionCode 16` / `2.0.0-webview-k77f` · aset **byte-identik** |

### 🐞 CACAT BUILD yang ketemu (jangan diulang)

> **APK membengkak 30,29 MB → 40,7 MB** sesudah 3× build bertahap.
> **Sebab terukur:** `gradlew` **tidak membersihkan** `classes*.dex` lama ⇒ **11 berkas dex**
> (total **66,2 MB** tak terkompresi) tertinggal di APK.
> **Perbaikan:** **`gradlew clean` WAJIB** sebelum build kalau sebelumnya pernah build bertahap.
> Sesudah clean: **30,29 MB** (normal).

### ⚠️ PELAJARAN (WAJIB dibawa)

1. 🔴 **`if (!c.waktu)` MERUSAK `waktu: 0`.** Angka `0` itu **sah** dan **bermakna** (catatan contoh
   selalu kalah saat gabung). Untuk memeriksa "belum diisi", pakai **`== null || === ''`** —
   ❌ jangan `!nilai`.
2. 🔴 **Fungsi KIRIM wajib menyaring, bukan hanya fungsi GABUNG.** K77c sudah memperbaiki
   `gabungCatatan()` (sisi TERIMA), tetapi `kirim()` (sisi KIRIM) masih mengirim apa adanya
   ⇒ data sampah tetap naik ke server. **Dua arah wajib dijaga.**
3. 🔴 **Jangan pernah mengirim daftar KOSONG ke server.** Kalau perangkat belum punya catatan asli,
   `anodes-catatan-v1` **tidak boleh dikirim** — server akan ditimpa daftar kosong dan
   **catatan asli pengguna hilang selamanya**.
4. **`gradlew clean` wajib** sebelum build APK kalau sebelumnya build bertahap — tanpa itu
   dex lama tertinggal dan APK membengkak **+10 MB**.
5. **Uji di APK harus dari keadaan BERSIH** (`adb uninstall` dulu). Kalau tidak, catatan contoh
   dari pemasangan sebelumnya sudah dibersihkan dan cacatnya **tidak terlihat**.

**Berkas:** `js/store.js` · `js/sinkron.js` · `index.html` · `tools/uji-cepat.js` (**K77f-01…07**) ·
`android-native/app/build.gradle.kts` · `artifacts/APK-INFO.txt` ·
💾 `backups/k77f-contoh-tidak-kirim-20261101-144646/`.

## 0a00d9r. ✅ K77e SELESAI (1 Nov 2026) — 🌉 **JEMBATAN HTTP NATIVE: SINKRON DI APK AKHIRNYA JALAN**

> 💬 **Bapak 1 Nov 2026** (tangkapan layar APK): modal ☁️ Sinkron menampilkan
> **“⚠️ Tidak tersambung ke server — periksa internet & alamat Worker”**
> ⇒ *“cek di apk .. belum bisa”*

### 🔎 SEBAB TERUKUR (❌ bukan dugaan) — **WebView Android memblokir CORS**

| Yang diperiksa | Hasil |
|---|---|
| CORS di `worker/worker.js` | ✅ **sudah benar** (`Access-Control-Allow-Origin: <Origin>`, `Allow-Headers: Content-Type, X-Kunci`, `OPTIONS` → 204) |
| `fetch()` dari **Chrome PC** (`file://`) | ✅ **BERHASIL** — *“5 kunci di server”* |
| `fetch()` dari **WebView APK** (`file:///android_asset/…`) | ❌ **DIBLOKIR** — WebView Android menolak permintaan lintas-asal dari `file://` ke `https://` |
| `WebSettings` | `allowFileAccess = true` **tidak** membuka CORS; tidak ada API WebView untuk mematikannya |

⇒ **Bukan salah Worker, bukan salah alamat/kunci.** Yang salah: **permintaan dikerjakan
dari WebView**, padahal WebView Android **tidak mengizinkannya**.

### 🔧 PERBAIKAN — permintaan HTTP dikerjakan dari **sisi ANDROID** (OkHttp)

| Bagian | Pelaksanaan |
|---|---|
| `android-native/app/build.gradle.kts` | ➕ `implementation("com.squareup.okhttp3:okhttp:4.12.0")` |
| `AndroidManifest.xml` | ➕ `<uses-permission android:name="android.permission.INTERNET" />` + `ACCESS_NETWORK_STATE` |
| `WebAppActivity.kt` | ➕ `OkHttpClient` (connect 20 s · read/write 30 s) + `jenisJson` |
| `WebAppActivity.kt → Bridge` | ➕ **`@JavascriptInterface fun httpKirim(metode, alamat, kunci, badan): String`** — mengerjakan GET/POST dari sisi Android, **selalu** mengembalikan JSON (`{ok,status,isi}` atau `{ok:false,pesan}`), **tidak pernah melempar galat** |
| `js/sinkron.js` | ➕ **`jembatanAndroid()`** + **`panggilAndroid()`** · `panggil()` memilih: **jembatan Android dulu**, kalau tidak ada → `fetch()` seperti semula |
| Versi | `js/sinkron.js` **`v1Nov-d` → `v1Nov-e`** · halaman **`v1Nov-d` → `v1Nov-e`** · APK **`versionCode 15`** / `2.0.0-webview-k77e` |

⚠️ **`httpKirim` TIDAK boleh memakai `runOnUiThread`** — ia dipanggil dari thread WebView
dan melakukan I/O jaringan; memindahkannya ke UI thread akan memblokir aplikasi.

### ✅ HASIL TERUKUR — **diuji di EMULATOR dengan APK NYATA** (Android 34)

| Uji | Hasil |
|---|---|
| **9 uji logika jembatan** (Node) | ✅ **0 gagal** — jembatan dipakai · metode GET · alamat benar · kunci terkirim · galat → pesan ramah · tanpa jembatan → `fetch` |
| **10 uji di APK nyata** (WebView DevTools) | ✅ **0 gagal** — `ANodesAndroid.httpKirim` **ADA** · `uji()` **BERHASIL** |
| **`uji()` lewat jembatan** | ✅ **“Sambungan berhasil · 5 kunci di server”** |
| **`sekarang()` (Sinkron sekarang)** | ✅ **“Selesai · 5 kunci terkirim”** |
| Status di modal | ✅ **tidak lagi** “Tidak tersambung” |
| Izin di APK (`aapt2 dump badging`) | ✅ `INTERNET` + `ACCESS_NETWORK_STATE` |
| `assets/anodes.html` | **32.097.668 byte** = sumber (byte-identik) |
| HP | **32.097.668 byte (30,61 MB)** |
| **APK** | **31.750.899 byte (30,28 MB)** · SHA-256 `057E209B…9D29` · `versionCode 15` |
| Tangkapan layar | `artifacts/k77e-apk-sinkron-berhasil.png` |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. 🔴 **WebView Android ≠ Chrome.** `fetch()` dari `file://` ke `https://` **berhasil di
   Chrome** tetapi **DIBLOKIR di WebView**. Karena itu **fitur jaringan WAJIB diuji di APK
   nyata**, ❌ bukan hanya di Chrome/PC.
2. 🔴 **`allowFileAccess` / `allowUniversalAccessFromFileURLs` BUKAN solusi CORS.**
   Yang benar: **kerjakan permintaan dari sisi Android** (OkHttp) lalu kirim hasilnya ke
   halaman lewat `@JavascriptInterface`.
3. 🔴 **`@JavascriptInterface` yang melakukan I/O jaringan JANGAN `runOnUiThread`.**
   Ia sudah berjalan di thread WebView; memindahkannya ke UI thread = aplikasi membeku.
4. **Jembatan harus SELALU mengembalikan JSON**, tidak pernah melempar galat — kalau
   melempar, JavaScript menerima `null` dan pesannya hilang.
5. **`js/sinkron.js` WAJIB tetap bisa jalan tanpa jembatan** (PC/Chrome) ⇒ pilih
   `jembatanAndroid() ? panggilAndroid() : fetch()`.
6. **Izin `INTERNET` wajib ditulis di manifest** — tanpa itu OkHttp gagal
   `Permission denied` dan pesannya menyesatkan (tampak seperti masalah jaringan).
7. **Uji di emulator = bukti paling kuat.** `adb forward tcp:9222
   localabstract:webview_devtools_remote_<pid>` lalu `Runtime.evaluate` ⇒ bisa memanggil
   `ANodesSinkron.uji()` **di dalam APK** dan membaca hasilnya.

**Berkas:** `android-native/app/build.gradle.kts` · `android-native/app/src/main/AndroidManifest.xml` ·
`android-native/app/src/main/java/com/anodes/app/WebAppActivity.kt` · `js/sinkron.js` ·
`index.html` · `artifacts/APK-INFO.txt` · `artifacts/k77e-apk-sinkron-berhasil.png` ·
💾 `backups/k77b-setelan-permanen-20261101/`.

## 0a00d9q. ✅ K77d SELESAI (1 Nov 2026) — 🚫 **KOLOM ALAMAT & KUNCI DIHAPUS DARI MODAL SINKRON**

> 💬 **Bapak 1 Nov 2026:** *“kalau di index.html masih ada alamat worker + kunci .. sama saya
> sudah coba apk masih ada.. coba di debuging ..”*

### 🔎 HASIL DEBUG (❌ bukan dugaan) — APK **SUDAH BENAR**, yang salah **TAMPILANNYA**

Saya ekstrak `assets/anodes.html` dari APK lalu buka di Chrome:

```
versi        : v1Nov-c
bawaan       : {"alamat":"https://anodes-sync.suwandhih.workers.dev",
                "kunci":"anodes-suwandhi-2026","otomatis":true}
siap         : true
kolomAlamat  : https://anodes-sync.suwandhih.workers.dev   ← TERISI
kolomKunci   : 14 titik                                     ← TERISI
```

⇒ **Alamat & kunci memang sudah tertanam dan kolom sudah terisi otomatis.**
**Yang Bapak maksud: kolomnya TIDAK PERLU ADA SAMA SEKALI** — bukan “harus terisi”.
Melihat kolom kosong/bertitik-titik membuat Bapak mengira masih harus diisi.

### 🔧 PERBAIKAN

| Bagian | Pelaksanaan |
|---|---|
| `index.html` | **kolom `#sk-alamat` & `#sk-kunci` DIHAPUS** dari `#modal-sinkron` · tombol **↺ Setelan bawaan** juga dihapus (tidak perlu lagi) |
| Keterangan | diganti **“✅ Sudah tersambung. Tidak perlu mengisi apa pun — cukup tekan ☁️ Sinkron sekarang.”** |
| `js/editor.js` → `bukaSinkron()` | tidak lagi menyentuh kolom yang sudah tidak ada · **semua akses lewat penjaga `if (el)`** |
| `js/editor.js` → `simpanSetelSinkron()` | membaca nilai dari **`S.setel()`** (bukan dari DOM) ⇒ tetap benar walau kolom tidak ada |
| `js/editor.js` → pengait | hanya **`#sk-otomatis`** yang tersisa |
| Kaki modal | **4 tombol → 3** (Tutup · Uji sambungan · ☁️ Sinkron sekarang) |
| Versi | `js/sinkron.js` **`v1Nov-c` → `v1Nov-d`** · halaman **`v1Nov-c` → `v1Nov-d`** |

### ✅ HASIL TERUKUR

| Hal | Bukti |
|---|---|
| **18 uji K77d · 0 gagal** | di `index.html` |
| **14 uji K77d · 0 gagal** | **langsung dari `assets/anodes.html` di dalam APK** |
| Kolom alamat/kunci di DOM | ✅ **TIDAK ADA** (`!document.getElementById('sk-alamat')`) |
| Tombol Setelan bawaan | ✅ **TIDAK ADA** |
| `siap()` tanpa mengisi | ✅ **true** |
| Kaki modal | ✅ **3 tombol** · tidak meluber |
| **Sambungan NYATA** | ✅ **BERHASIL** — *“Sambungan berhasil · 5 kunci di server”* |
| Sisa kolom di `ANodes-1berkas.html` | ✅ **0** |
| HP | **32.085.414 byte (30,60 MB)** |
| **APK** | **31.394.342 byte (29,94 MB)** · SHA-256 `5B3CCB9D…5A0F` · `versionCode 14` / `2.0.0-webview-k77d` · aset **byte-identik** |
| Tangkapan layar | `artifacts/k77d-modal-tanpa-kolom.png` |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. 🔴 **“Sudah terisi otomatis” ≠ “tidak perlu ada”.** Kalau pengguna bilang *“masih ada alamat
   worker + kunci”*, yang dimaksud bisa **kolomnya masih terlihat** — bukan nilainya kosong.
   **Tanyakan/ukur dulu**: apakah yang salah **nilainya** atau **keberadaan kolomnya**.
2. 🔴 **Debug dari ISI APK, bukan dari berkas proyek.** Saya ekstrak `assets/anodes.html`
   dari APK lalu membukanya di Chrome ⇒ terbukti APK **sudah** memuat kode terbaru.
   Tanpa langkah ini, saya bisa salah menyimpulkan “APK usang” (pelajaran K78/K79).
3. **Menghapus elemen DOM wajib diikuti penjaga `if (el)` di SEMUA pembacanya.** Tanpa itu
   `bukaSinkron()` langsung `TypeError` dan modal **tidak pernah terbuka**.
4. **Nilai setelan jangan dibaca dari DOM kalau kolomnya boleh tidak ada.** Pakai
   `S.setel()` sebagai sumber kebenaran.
5. **Uji lama yang menuntut elemen ada WAJIB dibalik** menjadi “elemen itu TIDAK boleh ada”
   (K77-27/28, K77b-12/14/15) — kalau tidak, suite akan gagal palsu.

**Berkas:** `index.html` · `js/editor.js` · `js/sinkron.js` · `tools/uji-cepat.js` ·
`android-native/app/build.gradle.kts` · `artifacts/APK-INFO.txt` ·
`artifacts/k77d-modal-tanpa-kolom.png` · 💾 `backups/k77b-setelan-permanen-20261101/`.

## 0a00d9p. ✅ K77c SELESAI (1 Nov 2026) — 🛡 **CATATAN CONTOH TIDAK BOLEH MENIMPA CATATAN ASLI**

> 💬 **Bapak 1 Nov 2026:** *“sebelum saya update APK pada HP .. saya perlu kunci aplikasi
> saya isi dulu untuk update data tadi saya ketik di catat ke server”*

### 🔴 TEMUAN BERBAHAYA (diukur, ❌ bukan diduga) — akibat sampingan K77b

Karena K77b membuat sinkron **langsung siap tanpa mengisi apa pun**, perangkat **BARU**
(HP setelah update APK / profil Chrome baru) akan **langsung menyinkron** — dan itu
**berbahaya**:

| Langkah | Yang terjadi |
|---|---|
| 1 | Perangkat baru membuka ANodes ⇒ `js/store.js` membuat **2 catatan contoh** (`awal-1` “Catatan Pertama”, `awal-2` “Rencana”) dengan **`waktu: Date.now()`** |
| 2 | Sinkron otomatis jalan (bawaan **ON**) |
| 3 | `gabungCatatan()` memakai aturan **“`waktu` lebih baru MENANG”** ⇒ catatan **CONTOH** (waktu = sekarang) **mengalahkan** catatan **ASLI** pengguna di server (waktu lebih tua) |
| 4 | **DATA PENGGUNA HILANG** — terukur: `masuk 0 · keluar 2` |

**Bukti terukur (sebelum perbaikan):**
```
masuk (server->lokal) : 0
keluar (lokal->server): 2
ubah                  : false
  awal-1 -> judul: "Catatan Pertama"      ← CONTOH menang
>>> BAHAYA: catatan BAWAAN menang -> akan MENIMPA catatan pengguna di server
```

⚠️ **Ini bukan bug lama** — ia **baru berbahaya** setelah K77b (sebelumnya perangkat baru
tidak menyinkron karena setelan kosong).

### 🔧 PERBAIKAN (2 lapis — keduanya WAJIB)

| Lapis | Berkas | Pelaksanaan |
|---|---|---|
| **1. `waktu: 0`** | `js/store.js` | catatan contoh dibuat dengan **`waktu: 0`** (bukan `Date.now()`) ⇒ **selalu kalah** dari catatan asli |
| **2. pengenal ISI** | `js/sinkron.js` | **`TANDA_CONTOH`** = `['Selamat datang di ANodes', 'Bangun kerangka (tahap 1)']` + **`ialahContoh(c)`** ⇒ perangkat **LAMA** yang catatan contohnya masih ber-`waktu` = sekarang **juga aman** |
| Aturan gabung | `js/sinkron.js` | `contohLokal && !contohJauh` ⇒ **pakai server** · `contohJauh && !contohLokal` ⇒ **kirim yang asli** |

### ✅ HASIL TERUKUR — 6 skenario, semuanya AMAN

| # | Skenario | Hasil |
|---|---|---|
| A | perangkat BARU (`waktu` 0) vs server asli | ✅ **asli menang** (`masuk 2 · keluar 0`) |
| B | perangkat LAMA (contoh ber-`waktu` sekarang) vs server asli | ✅ **asli menang** (`masuk 1 · keluar 1`) |
| C | lokal asli vs server masih contoh | ✅ **asli menang** (`keluar 2`) |
| D | lokal asli vs server contoh ber-`waktu` sekarang | ✅ **asli menang** |
| E | dua-duanya contoh | ✅ **tidak berubah** |
| F | dua-duanya asli sama | ✅ **tidak berubah** (`ubah=false`) |

| Hal | Bukti |
|---|---|
| **10 uji K77c · 0 gagal** | di `index.html` |
| **9 uji K77c · 0 gagal** | di `ANodes-1berkas.html` + **sambungan NYATA** (*“5 kunci di server”*) |
| Setelan permanen K77b | ✅ **tetap utuh** |
| Penanda | **`v1Nov-b` → `v1Nov-c`** |
| HP | **32.074.929 byte (30,59 MB)** |
| **APK** | `artifacts/ANodes-webview-debug.apk` · **31.390.942 byte (29,94 MB)** · SHA-256 `55D28949…FE4C` · `versionCode 13` / `2.0.0-webview-k77c` · aset **byte-identik** (32.074.929) · **token Turso 0 kemunculan** |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. 🔴 **Membuat fitur “langsung jalan” bisa MEMBUKA BAHAYA yang tadinya tertutup.**
   Sebelum K77b, perangkat baru **tidak** menyinkron (setelan kosong) ⇒ catatan contoh
   tidak pernah terkirim. Sesudah K77b, ia **langsung** menyinkron ⇒ **data pengguna bisa
   hilang**. **Setiap kali menghapus “pagar” (mis. wajib isi setelan), periksa apa yang
   tadinya terlindungi oleh pagar itu.**
2. 🔴 **Catatan contoh WAJIB ber-`waktu` 0.** Catatan contoh bukan data pengguna ⇒
   **tidak boleh pernah menang** dalam aturan “yang lebih baru menang”.
3. 🔴 **`waktu` saja tidak cukup** — perangkat lama sudah terlanjur menyimpan catatan contoh
   ber-`waktu` = sekarang. Karena itu **pengenal ISI** (`TANDA_CONTOH`) wajib ada.
4. **Uji skenario “perangkat baru” WAJIB ada** untuk setiap fitur sinkron. Tanpa itu,
   kehilangan data **tidak akan pernah ketemu** sampai pengguna kehilangan catatannya.
5. **Ukur dulu, jangan menyerahkan ke pengguna.** Temuan ini ketemu **sebelum** Bapak
   meng-update APK — karena memeriksa keadaan server lebih dulu, bukan langsung menjawab
   “silakan isi kuncinya”.

**Berkas:** `js/store.js` · `js/sinkron.js` · `tools/uji-cepat.js` (**K77c-01…07**) ·
💾 `backups/k77b-setelan-permanen-20261101/` (store.js + sinkron.js).

## 0a00d9o. ✅ K77b SELESAI (1 Nov 2026) — ☁️ **SETELAN SINKRON DIBUAT PERMANEN**

> 💬 **Bapak 1 Nov 2026** (dengan tangkapan layar modal ☁️ Sinkron — kolom **Kunci aplikasi kosong**):
> *“saya perlu bantuan sync data dengan server di buat permanent saja.. supaya setiap sync
> saya tidak perlu mengisi..”*

### 🔎 SEBAB TERUKUR (❌ bukan diduga) — setelan **SUDAH** disimpan, yang salah 3 hal lain

| # | Temuan | Bukti |
|---|---|---|
| 1 | Setelan **sudah** ditulis ke `localStorage` (`anodes-sinkron-setel`) sejak K77 | `js/sinkron.js` → `simpanSetel()` baris 65 |
| 2 | **Bawaan KOSONG** (`{alamat:'', kunci:'', otomatis:true}`) | `let setel = { alamat: '', kunci: '', otomatis: true }` ⇒ perangkat baru / HP / profil Chrome baru **wajib mengisi ulang** |
| 3 | `simpanSetel()` **menyimpan nilai kosong** | `alamat: String((baru && baru.alamat) \|\| '').trim()` ⇒ bawaan bisa **terhapus** oleh simpanan kosong |
| 4 | Pengait memakai **`change`** (bukan `input`) | `change` baru jalan saat kolom **kehilangan fokus** ⇒ menutup modal lewat **✕ / klik latar** **membuang isian** yang baru diketik |

⇒ **Yang diminta Bapak bukan “simpan setelan” (sudah ada), tetapi “JANGAN PERNAH mengisi lagi”** —
termasuk di **perangkat baru**. Itu hanya bisa kalau setelannya **ditanam** di berkas.

### 🔧 PERBAIKAN (❌ tanpa mesin baru)

| Bagian | Pelaksanaan |
|---|---|
| **`BAWAAN`** (BARU) | `{alamat:'https://anodes-sync.suwandhih.workers.dev', kunci:'anodes-suwandhi-2026', otomatis:true}` — **ditanam** di `js/sinkron.js` |
| `muatSetel()` | mulai dari **BAWAAN** (bukan kosong) · simpanan hanya **menimpa kolom yang BERISI** ⇒ **kolom kosong TIDAK menghapus bawaan** |
| `simpanSetel()` | kolom kosong ⇒ **kembali ke bawaan** (tidak pernah menyimpan kosong) |
| **`setelBawaan()`** (BARU) | kembalikan seluruh setelan ke bawaan pabrik |
| Tombol **↺ Setelan bawaan** | di kaki modal — isi ulang alamat & kunci yang tertanam |
| Pengait kolom | **`input` + `change`** ⇒ ketikan **langsung** tersimpan, tidak bergantung fokus |
| Keterangan | kotak hijau **“✅ Setelan sudah permanen”** di kepala modal |
| Kaki modal | **4 tombol → 2 baris × 2** (`flex: 1 1 calc(50% - 3px)`) ⇒ terukur **420/420** (tidak meluber) |
| Ekspor | `BAWAAN` + `setelBawaan` ikut diekspor di `window.ANodesSinkron` |
| Versi | `js/sinkron.js` **`v30Okt-c` → `v1Nov-b`** · halaman **`v1Nov-a` → `v1Nov-b`** |

### ✅ HASIL TERUKUR

| Hal | Bukti |
|---|---|
| **27 uji K77b · 0 gagal** | di `index.html` **dan** `ANodes-1berkas.html` |
| **29 uji K77 resmi · 0 gagal** | asersi lama (K77-01…30) **tidak ada yang rusak** |
| **Sambungan NYATA dari profil KOSONG** | ✅ **BERHASIL** — *“Sambungan berhasil · 5 kunci di server”* (tanpa mengisi apa pun) |
| Kolom terisi saat modal dibuka | ✅ alamat **`https://anodes-sync.suwandhih.workers.dev`** · kunci **14 titik** |
| Simpanan kosong | ✅ alamat & kunci **kembali ke bawaan** · `siap()` tetap **true** |
| Ketikan langsung tersimpan | ✅ `input` ⇒ `S.setel().alamat` langsung berubah |
| Token Turso | ✅ **TIDAK ADA** di berkas klien (`/TURSO_TOKEN\|libsql:\/\//` = 0) |
| Kaki modal | ✅ **4 tombol** · `scrollWidth 420 = clientWidth 420` · tinggi **38/38/37/37 px** |
| HP `ANodes-1berkas.html` | **32.060.793 byte (30,58 MB)** |
| Tangkapan layar | `artifacts/k77b-setelan-permanen.png` |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. 🔴 **“Sudah disimpan” ≠ “tidak perlu diisi lagi”.** Setelan yang disimpan **per perangkat**
   tetap kosong di **perangkat baru / HP / profil Chrome baru**. Kalau pengguna minta
   *“permanen”*, yang dimaksud biasanya **ditanam sebagai bawaan** — ❌ bukan sekadar
   `localStorage`.
2. 🔴 **Simpanan KOSONG tidak boleh menghapus BAWAAN.** `muatSetel()` wajib menimpa
   **hanya kolom yang berisi**. Tanpa aturan ini, satu kali menyimpan kosong membuat
   pengguna harus mengisi ulang **selamanya**.
3. 🔴 **`change` ≠ `input`.** `change` pada `<input type=text>` baru jalan saat **kehilangan
   fokus** ⇒ menutup modal lewat **✕ / klik latar** membuang isian. Pakai **keduanya**.
4. **Rahasia tetap di tempatnya.** Token Turso **tetap hanya di Worker**; yang ditanam di
   berkas klien hanya **alamat Worker + kunci aplikasi** (Bapak sendiri: *“token di mana saja
   juga ok.. ini bukan data rahasia”*). Diuji: **0** kemunculan `TURSO_TOKEN`/`libsql://`.
5. **Menambah tombol di kaki modal wajib diukur.** 4 tombol dengan `flex: 1 1 auto` bisa
   meluber; `calc(50% - 3px)` ⇒ **2 baris rapi** (terukur 420/420).
6. ⚠️ **`Set-Content -NoNewline` MERUSAK `index.html`** — seluruh berkas jadi **1 baris**
   (899 → 1). Yang benar: `[System.IO.File]::WriteAllText($p,$t,(New-Object System.Text.UTF8Encoding($false)))`.
   Berkas berhasil dipulihkan dari backup; **selalu backup sebelum menyunting `index.html`**.

**Berkas:** `js/sinkron.js` · `js/editor.js` · `index.html` · `css/app.css` ·
`tools/uji-cepat.js` (**K77b-01…16** + K77-21 diganti) · `artifacts/k77b-setelan-permanen.png` ·
💾 `backups/k77b-setelan-permanen-20261101/`.

## 0a00d9n. ✅ K85 TAHAP 1 SELESAI (1 Nov 2026) — 🔤 **PLUGIN INTERLINEAR (4 INJIL)**

> 💬 **Bapak 1 Nov 2026:** *“proses bisa 6 jam”* — sesudah saya paparkan rencana
> K85 tahap 1 (±6 jam). ✅ **Nyata ±1,5 jam** (lebih cepat karena data & aturan
> ditemukan lewat pengukuran, bukan coba-coba).

### 📊 HASIL TERUKUR

| Hal | Angka |
|---|---|
| Ayat | **3.778** (Matius 1.071 · Markus 678 · Lukas 1.150 · Yohanes 879) |
| Kata ber-Strong | **56.785** |
| Nomor Strong dipakai | **2.833** |
| Kata fungsi ber-glosa tetap | **54** nomor (mencakup **62,4 %** kemunculan) |
| Ukuran data | **1.741 KB** |
| Sidik | `il-3778-2833-9ebeaa9b` |
| Uji | **46 uji · 0 gagal** (`index.html` **dan** `ANodes-1berkas.html`) |
| HP | **30,56 MB** (dari 27,08) |
| Penanda versi | **`v1Nov-a`** |
| ⚠️ Ayat tanpa data | **Lukas 17:36** (ayat kurung, tidak ada di idkjv) |

### 🔴 6 TEMUAN YANG MENGUBAH RENCANA (semua diukur, ❌ bukan diduga)

| # | Rencana | Kenyataan | Perbaikan |
|---|---|---|---|
| 1 | kamus `andysaktia` = “Indonesia + Inggris” | ❌ **hanya 5 dari 14.197** entri punya `definition.id`, dan itu pun `machine` (AI, belum ditinjau) | arti **tidak** diambil dari situ |
| 2 | — | ✅ `idkjv` sudah memberi **kata Indonesia** tiap nomor Strong | arti **diturunkan dari pemakaian nyata**: G25→*mengasihi* · G2316→*Allah* · G3056→*firman* · G4102→*iman* |
| 3 | satu `<w>` = satu Strong | ❌ **6.109 dari 56.785 (10,8 %)** memuat **>1** Strong (`Firman` = `[G3588, G3056]`) | kata diberikan **hanya** ke Strong **TERAKHIR** |
| 4 | — | ✅ diuji 6 contoh: `Firman`→G3056 ✓ · `Allah`→G2316 ✓ · `hidup itu`→G2222 ✓ · `terang`→G5457 ✓ · `manusia`→G444 ✓ · `kegelapan`→G4653 ✓ | aturan **“Strong terakhir = kata isi”** |
| 5 | — | ❌ kata fungsi tetap ngawur (`G3588`→“Yesus · Allah · murid-murid” · `G3754`→“tiada · Anak · Mengapa”) | **`GLOSA_TETAP`** 54 nomor |
| 6 | — | ❌ **16 kata Inggris bocor** (`and`, `thou`, `Jesus`) | **`KATA_INGGRIS`** menyaring |

### 🐞 2 CACAT NYATA yang ketemu saat menguji (jangan diulang)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | Pola `<verse sID="…">` untuk mengurai OSIS | **Yohanes 8:1–8:11 hilang** (terukur **337 dari 879** ayat) — sebab atribut `osisID` kadang **sebelum** `sID` | pola `<verse\s[^>]*?sID="…"` ⇒ **879 ayat** ✓ |
| 2 | Harness uji tidak memasang plugin 📖 Alkitab | halaman baca tidak terbuka ⇒ **4 uji gagal palsu** | pasang `alkitab` dulu + tunggu 2,5 s (pelajaran K83) |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. **“Kamus Indonesia” di GitHub bisa KOSONG.** `andysaktia/strongs-dictionary-json`
   mengaku “Indonesia + Inggris”, kenyataannya **5/14.197** terisi — dan itu pun
   hasil mesin. **Selalu hitung `definition.id` yang benar-benar ada**, ❌ jangan
   percaya deskripsi repo.
2. **Arti lebih baik DITURUNKAN dari pemakaian nyata** daripada diterjemahkan mesin.
   Penerjemah sudah memilih kata yang tepat; kita tinggal menghitungnya.
3. **Satu `<w>` bisa memuat >1 Strong (10,8 %).** Memberi kata yang sama ke semua
   nomor membuat **kata sandang** menyerobot arti kata isi. Aturan **“Strong terakhir
   = kata isi”** terbukti benar pada 6/6 contoh.
4. **Kata fungsi WAJIB glosa tetap.** Arti-turunan untuk kata sandang/preposisi
   **selalu** ngawur — bukan karena data kurang, tetapi karena kata itu memang
   tidak “menerangkan” apa pun.
5. **Atribut XML bisa berurutan bebas.** `osisID` kadang sebelum `sID` ⇒ pola yang
   mengandaikan urutan tertentu **kehilangan 62 % ayat** tanpa error.
6. **Harness uji WAJIB memasang plugin yang dibutuhkan** (pelajaran K83 terulang).

**Berkas:** `plugin/interlinear/{plugin,interlinear,tampilan}.js` ·
`plugin/interlinear/data/interlinear.js` · `tools/siapkan-data-interlinear.js` ·
`tools/uji-k85.js` · `css/app.css` (blok K85) · `index.html` (+4 tag) ·
`tools/buat-1-berkas.js` · `tools/uji-cepat.js` (`KUNCI_AMAN`) ·
`artifacts/k85-interlinear.png`.

## 0a00d9m. 📋 RENCANA 3 PLUGIN TEOLOGI DIGABUNG (1 Nov 2026) — **K85 · K86 · K87**

> 💬 **Bapak 1 Nov 2026:** *“di proses satu - satu .. jadi semua ini dimasukkan dalam
> rencanakerja.md dan rencanakerja-next.md dihapus supaya tidak bingung banyak rencanakerja ·
> mulai dari 1 .. boleh test injil dulu setelah itu selesai 62 kitab langsung dibagi per
> pekerjaan dengan waktu”* · *“tidak se7.. ini saya pakai peribadi .. rekomendasi bisa offline”* ·
> *“bisa saja.. dari pada belajar ditemani puluhan buku2 .. saya pemalas .. jadi belajar mau
> semudah mungkin tanpa buku2”* · *“tentu jam.. tapi setiap tahap harus di berit tau sebelum
> proses.. supaya waktu saya istirahat tidak harus menunggu terlalu lama”*

⚠️ **INI BELUM ADA KODE YANG DIUBAH** — murni **penggabungan rencana**. Rincian lengkap:
**`rencanakerja.md` bagian 18**.

### 📊 Urutan & waktu (semua dalam **JAM**, ❌ bukan menit)

| Urut | Kasus | Isi | Jam |
|---|---|---|---|
| 1 | **K85 tahap 1** | 🔤 Interlinear Strong — **4 Injil** (uji dulu) | **±6** |
| 2 | **K85 tahap 2** | 🔤 Interlinear Strong — **62 kitab** dibagi **7 pekerjaan** | **±16,5** |
| 3 | **K86** | 🔀 Paralel terjemahan **TB ⇄ TSI** | **±5** |
| 4 | **K87** | 🕒 Linimasa sejarah Alkitab | **±4** |
| | | **TOTAL** | **±31,5** |

### 🔎 6 HAL DI `rencanakerja-next.md` YANG **SALAH** (diperiksa, ❌ bukan diduga)

| # | Isi berkas lama | Kenyataan |
|---|---|---|
| 1 | data `indonesian_tb_strongs.json` dari `scrollmapper/bible_databases` | ❌ **TIDAK ADA** — 140 berkas JSON diperiksa: **0** cocok `indones`/`strong`; hanya versi **Inggris** |
| 2 | TSI/BIS “berhak cipta” | ❌ **SALAH** — TSI = **CC BY-SA 4.0**, boleh dibundel dengan atribusi |
| 3 | `Bible-Forge/bible-forge` | ❌ **404** — yang benar `bibleforge/BibleForge` |
| 4 | *“DILARANG KERAS mengubah index.html”* | ❌ **mustahil** — plugin butuh `<script src>`; sudah ada **34 tag** |
| 5 | perkiraan **15/10/12 menit** | ❌ tidak realistis — diganti **jam** |
| 6 | *“tinggal panggil `tampilKeteranganIstilah()`”* | ⚠️ fungsinya **ADA** (`plugin/kamus/tampilan.js:1436`) tetapi **TIDAK diekspor** (blok `return` baris 2378–2406) |

### ✅ SUMBER DATA YANG **TERBUKTI ADA**

| Sumber | Isi | Lisensi | Cakupan |
|---|---|---|---|
| `tonny-kohar/idkjv` | Indonesia + **Strong** | ✅ **Public Domain** | ⚠️ **hanya 4 Injil** · Kisah s/d 25:9 |
| `andysaktia/strongs-dictionary-json` | kamus Strong **ID + EN** | ✅ PD + CC BY 4.0 | Yunani 2,9 MB · Ibrani 4,7 MB |
| `STEPBible/STEPBible-Data` | teks asli **ber-Strong** | ✅ CC BY | **66 kitab** |
| **eBible.org `ind`** | **TSI Edisi Ketiga** | ✅ **CC BY-SA 4.0** | `ind_usfm.zip` **HTTP 200 · 1.377.614 byte** |
| `robertrouse/theographic-bible-metadata` | 450+ peristiwa | ✅ CC-BY-SA-4.0 | linimasa |

🔴 **SEBAB K85 TAHAP 2 BISA DIKERJAKAN:** interlinear **tidak butuh** teks Indonesia per ayat —
hanya **(a)** teks asli + Strong (STEPBible, 66 kitab) dan **(b)** arti Indonesia tiap nomor
Strong (`andysaktia`, semua nomor). ⇒ **62 kitab tidak perlu menunggu `idkjv` selesai.**

### 📐 PEMBAGIAN 62 KITAB — **ANGKA DIPERIKSA DARI DATA ASLI**

| # | Pekerjaan | Kitab | Ayat | Jam |
|---|---|---|---|---|
| P1 | Taurat sisa | Kej 1–5 | **5.852** | ±3 |
| P2 | Sejarah | Yos 6 → Est 17 | **7.018** | ±3,5 |
| P3 | Puisi & Hikmat | Ayb 18 → Kid 22 | **4.785** | ±2,5 |
| P4 | Nabi Besar | Yes 23 → Dan 27 | **4.440** | ±2,5 |
| P5 | Nabi Kecil | Hos 28 → Mal 39 | **1.050** | ±1,5 |
| P6 | Kisah + Paulus | Kis 44 → Flm 57 | **3.040** | ±2 |
| P7 | Umum + Wahyu | Ibr 58 → Why 66 | **1.138** | ±1,5 |
| | **TOTAL** | **62 kitab** | **27.323** | **±16,5** |

✅ **Dibuktikan:** 5.852+7.018+4.785+4.440+1.050+3.040+1.138 = **27.323** = 31.102 − **3.779** (4 Injil) ✓

### ⚠️ ATURAN YANG LAHIR DARI PENGGABUNGAN INI

1. **Hanya SATU rencana kerja.** `rencanakerja-next.md` **dihapus** 1 Nov 2026
   (backup `backups/gabung-rencana-20261101/`). ❌ jangan buat `rencanakerja-*.md` lagi.
2. **Perkiraan waktu untuk pekerjaan besar WAJIB dalam JAM**, ❌ bukan menit.
3. **Setiap tahap wajib diberitahu lebih dulu lalu menunggu izin** — Bapak bisa sedang istirahat.
4. **Ukur dulu sumber data sebelum menulis rencana.** Berkas lama memuat **5 sumber yang salah**
   (1 berkas tidak ada · 1 lisensi salah · 1 repo 404 · 1 larangan mustahil · 1 perkiraan ngawur).
5. **Fungsi yang “ada” belum tentu bisa dipakai** — periksa blok `return {…}` (ekspor), bukan
   hanya `function namanya()`. (Pelajaran sama seperti K52: *“sudah ditandai ≠ sudah bisa diklik”*.)


## 0a00d9y-k3. ✅ K98 SELESAI (3 Nov 2026) — 🔤 **PANEL ARTI STRONG MUNCUL TEPAT DI BAWAH BARIS YANG DIKLIK**

> 💬 **Bapak 3 Nov 2026** (dengan tangkapan layar kolom interlinear): *“mau revisi satu lagi
> kata - yunani — misal γρηγορῶν (grēgorōn) G1127 < klik > **jatuh keterangan jauh** apalagi
> kata banyak keterangan ada dibawah — **maunya selalu ada dibawah** .. supaya mempermudah
> pada saat di baca”*

### 🔎 SEBAB TUNGGAL (diukur di Chrome, ❌ bukan diduga)

| Yang diperiksa | Hasil |
|---|---|
| `gambarKolom()` | membuat **SATU** `.il-panel` lalu **`kolom.appendChild(panel)`** ⇒ di **UJUNG kolom** |
| `tampilStrong()` lama | hanya **mengisi** panel tetap itu ⇒ berapa pun baris diklik, keterangan **selalu di dasar** |
| **Terukur** | chip di baris ke-**16** dari **32** ⇒ keterangan **511 px** di bawah barisnya |

⇒ **Bukan salah data, bukan salah CSS.** Yang salah: **panel dibuat sekali di tempat tetap**.

### ⚙️ Pelaksanaan (❌ tanpa mesin baru)

| Bagian | Pelaksanaan |
|---|---|
| `gambarKolom()` | panel **tidak lagi** dibuat di ujung kolom (diberi komentar penjelas) |
| Chip Strong | pengait klik meneruskan **`baris`** (❌ bukan `kolom`) ⇒ `tampilStrong(nm, baris, kitab)` |
| **`tampilStrong()`** | **ditulis ulang** — panel dibuat **saat chip diklik**, disimpan di `baris._ilPanel`, disisipkan **`insertBefore(panel, baris.nextSibling)`** ⇒ **TEPAT di bawah barisnya** |
| Satu slot | semua `.il-panel` di kolom **`.remove()`** dulu ⇒ panel **PINDAH**, ❌ tidak menumpuk |
| Toggle | klik nomor yang **sama** ⇒ panel **tertutup** |
| `css/app.css` | `.baca-isi .il-panel` — margin **`3px 0 9px`** · garis kiri **`3px solid #d8b96a`** (emas) |
| Versi | tampilan interlinear **`v3Nov-d` → `v3Nov-e`** |
| Uji | **`tools/uji-blok/K98.js`** (BARU · 23 uji) · `K85t2.js` — penanda versi + **K85t2-34b** |

### 📊 HASIL TERUKUR

| Hal | Sebelum | Sesudah |
|---|---|---|
| **Jarak panel ke baris yang diklik** | **511 px** | ✅ **3 px** |
| Posisi panel | ujung kolom (indeks 31 dari 32) | ✅ indeks **16** · `previousElementSibling` = baris chip-nya |
| Klik chip baris lain | terisi di dasar | ✅ **PINDAH** · tetap **1 panel** |
| Klik chip yang sama | tidak menutup | ✅ **tertutup** |
| Gaya | tanpa penanda | ✅ garis kiri **3 px** `#d8b96a` · latar `rgb(255,253,245)` · `display: block` |
| Uji K98 | — | ✅ **23 uji · 0 gagal · 9,7 dtk** (`index.html`) · **23 · 0 · 9,9 dtk** (`ANodes-1berkas.html`) |
| Regresi K85t2 | 51 uji | ✅ **52 uji · 0 gagal · 14,0 dtk** (`index.html`) · **52 · 0 · 14,2 dtk** (HP) |
| Bukti nyata | — | **1 Petrus 5:8 → chip `G1127`** ⇒ panel *“G1127 · γρηγορεύω · grēgoreúō — berjaga-jagalah · berjaga-jaga · ia telah berjaga-jaga · engkau berjaga-jaga / to keep awake, i.e. watch”* **tepat di bawah γρηγοροῦντες** |
| Tangkapan layar | — | `artifacts/k98-panel-dibawah.png` |

### 🐞 CACAT YANG KETEMU SAAT MENGUJI (jangan diulang)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | panel lama hanya **`hidden = true`** (tidak dibuang) | `.il-panel` **menumpuk** di DOM ⇒ **2 panel** (uji **K98-20**) · panel lama bisa aktif lagi | **`.remove()`** — buang dari DOM, bukan disembunyikan |
| 2 | uji mencari jumlah pasal di **`meta.kitab[].pasal`** | properti itu **TIDAK ADA** di `plugin/interlinear/data/pb.js` (hanya `{no,nama,singkat}`) ⇒ loop tidak jalan ⇒ **0 ayat uji** lalu **crash** | pakai **`ANodesAlkitab.jumlahPasal(k)`** |
| 3 | uji memeriksa panel sebagai **anak langsung `.il-kolom`** | panel sebenarnya ada di dalam **`.il-daftar`** ⇒ gagal palsu (panel #-1) | bandingkan dengan **indeks baris terakhir di induk panel** |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. 🔴 **`hidden = true` ≠ “dibuang”.** Elemen tersembunyi tetap ada di DOM — bisa **terhitung uji**,
   bisa **tampil lagi**, dan memakan tempat. Kalau maksudnya “ganti”, pakai **`.remove()`**.
2. 🔴 **Panel “satu slot” wajib DIBUAT PER TEMPAT**, bukan dibuat sekali di tempat tetap.
   Kalau dibuat sekali, semua klik berbagi satu posisi ⇒ selalu “jauh di bawah”.
3. **`meta.kitab` di data PB tidak memuat jumlah pasal.** Jangan menebak properti yang tidak ada —
   pakai **`ANodesAlkitab.jumlahPasal(no)`**.
4. **Struktur DOM wajib diperiksa, bukan diandaikan.** Panel ada di dalam `.il-daftar`,
   bukan anak langsung `.il-kolom` ⇒ uji yang mengandaikan induk salah akan **gagal palsu**.

**Berkas:** `plugin/interlinear/tampilan.js` · `css/app.css` · `tools/uji-blok/K98.js` (BARU) ·
`tools/uji-blok/K85t2.js` · `artifacts/k98-panel-dibawah.png` ·
💾 `backups/k98-panel-strong-dibawah-20261103-153332/`.

## 0a00d9y-k2. ✅ K97 SELESAI (3 Nov 2026) — 📅 **TOMBOL BACAAN 1 TAHUN DI NAVBAR HALAMAN BACA ALKITAB**

> 💬 **Bapak 3 Nov 2026** (dengan tangkapan layar navbar): *“saya mau minta bacaan di tempatkan
> di dalam menu seperti yg pasted image ada panah”*

### 🔎 KEADAAN SEBELUM (diukur di Chrome)

Navbar baris 1 = `🏠 · [kitab▾] · 📋 PILIH · 🔍 Cari · 🔖 · 📤 · 🖊`
⇒ Bacaan 1 Tahun **hanya bisa dibuka lewat 🧩 gudang plugin** (2 langkah). Bapak ingin **pintu langsung**.

### ⚙️ Pelaksanaan (❌ tanpa mesin baru)

| Bagian | Pelaksanaan |
|---|---|
| `plugin/baca1tahun/tampilan.js` | ➕ **`pasangTombolNavbar()`** — `#baca-bacaan` ke `.ay-nav-b1` (**pola SAMA** 🔖 Bookmark K82; plugin Alkitab ❌ tidak perlu tahu) |
| | ➕ **`segarkanTombolNavbar()`** — ikon **📅 belum dibaca** ⇄ **✅ sudah dibaca** |
| | ➕ **`bukaDariAlkitab()`** · **`pulihDariAlkitab(info)`** · **`daftarkanPemulih()`** — 🏠 kembali ke **HALAMAN BACA** (sambungan resmi `daftarPemulihHalaman`) |
| `siapkanOtomatis()` | memanggil **`pasangTombolNavbar()`** + **`daftarkanPemulih()`** (WAJIB — pelajaran **K92**) |
| `gambar()` | memanggil **`segarkanTombolNavbar()`** di akhir ⇒ ikon ikut berubah setelah menandai |
| `css/app.css` | blok **K97** — `#baca-bacaan` latar `#eef7ea` · garis `#b6d5ab` · `min 44×44 px` di `pointer: coarse` |
| Versi | tampilan baca1tahun **`v3Nov-a` → `v3Nov-b`** |

### 📊 HASIL TERUKUR

| Hal | Bukti |
|---|---|
| Urutan navbar | `baca-kembali · baca-kitab · baca-pilih · baca-ketik · **baca-bacaan** · baca-bookmark · baca-kirim · baca-penguat` |
| Ikon | **📅** belum dibaca · **✅** sudah dibaca |
| Gaya | latar `#eef7ea` · garis `rgb(182,213,171)` · `cursor: pointer` · terlihat (`display: block`) |
| Navbar tidak meluber | **464 ≤ 464 px** · **344 px** (Z Fold tutup) juga lulus |
| Klik 📅 | halaman 🗓️ terbuka · **Alkitab tertutup** |
| 🏠 | kembali ke **HALAMAN BACA** (bukan catatan) |
| Uji | ✅ **59 uji · 0 gagal · 7,7 dtk** di `index.html` · **59 · 0** di 344 px · **59 · 0** di `ANodes-1berkas.html` |
| Regresi | ✅ **K92 17** · **K90i 17** · 0 gagal |
| HP `ANodes-1berkas.html` | **37.464.644 byte (35,73 MB)** |

### 🐞 CACAT YANG KETEMU (jangan diulang)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | `bukaDariAlkitab()` **menyembunyikan `#baca-alkitab` lebih dulu** | `bukaHalaman()` mencatat asal = `#app-utama` ⇒ 🏠 kembali ke **catatan**, bukan halaman baca (uji **K97-14** gagal) | **jangan** sembunyikan dulu — `bukaHalaman()` yang mencari halaman tampil |
| 2 | indenasi blok baru 4 spasi berlebih | kode sulit dibaca | dirapikan |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. 🔴 **`bukaHalaman()` mencari sendiri halaman asal** dari `body > .app` yang masih tampil.
   Menyembunyikan halaman lama **sebelum** memanggilnya **membuat asal hilang** ⇒ 🏠 salah tujuan.
2. **Tombol plugin di navbar Alkitab = tempel sendiri** (pola 🔖 K82). Plugin Alkitab **tidak perlu
   tahu** plugin Bacaan 1 Tahun ada; `appendChild` dipanggil ulang tiap `siapkanOtomatis()`.
3. **Tombol harus memberi tahu keadaan** — 📅 ⇄ ✅ lebih berguna daripada ikon tetap
   (pengguna langsung tahu hari ini sudah/belum dibaca).

**Berkas:** `plugin/baca1tahun/tampilan.js` · `css/app.css` · **`tools/uji-blok/K96.js`** (59 uji) ·
`index.html` · `ANodes-1berkas.html` · `rencanakerja.md` (**K97**) · `CHANGELOG.md` · `prompt.md` · `panduan.md`.
## 0a00d9y-k. ✅ K96 SELESAI (3 Nov 2026) — 🗓️ **PLUGIN BACAAN ALKITAB 1 TAHUN (3 RENCANA · 365 HARI · 100 %)**

> 💬 **Bapak 3 Nov 2026:** *“ada satu plugin yg belum selesai tapi ada "pengingat firman" ·
> saya mau buat bacaan 1 th alkitab artinya 1th baca selesai semua.. setiap hari ntah berapa
> pasal.. pasal2 yg di beri tentu user sudah dilengkapi banyak referensi .. kemungkinan baca
> 1 tahun akan lebih menyenangkan.. apakah km bisa menenukan daftar baca alkitab... dan ini
> jika diaktifkan akan berjalan setiap hari.. dari pada pengingat firman bagaimana menurut km”*
> lalu *“apakah di internet ada menyediakan API untuk ini bisa km carikan yg bagus.. jika
> bahasa inggris harus diterjemahkan dalam bahasa indonesia”*
> ➕ jawaban 3 pertanyaan saya: rencana = **KETIGANYA** · letak = **HALAMAN SENDIRI** · sinkron = **YA** · mulai = **hari ini**

### 🔎 DIUKUR DULU (❌ bukan diduga)

| Hal | Angka |
|---|---|
| Alkitab ANodes | **66 kitab · 1.189 pasal · 31.102 ayat** |
| PL · PB | **929 pasal · 23.145 ayat** · **260 pasal · 7.957 ayat** |
| Rata-rata 1 tahun | **3,26 pasal/hari** atau **85,2 ayat/hari** |
| Referensi yang **sudah ada** tiap pasal | 🖊 penguat · 📚 kamus · 🌿 ayat terkait · 🗺️ peta · 🔤 interlinear ⇒ ✅ **permintaan Bapak SUDAH terpenuhi** |

### 🌐 6 RENCANA INTERNET DIUKUR DENGAN DATA ANODES

| Sumber | Hari | Pasal tercakup | Ayat/hari | Ringan | Berat |
|---|---|---|---|---|---|
| ⭐ Every Day In the Word | 365 | **1.181 / 1.189 = 99,3 %** | 51–158 | 11 | 9 |
| One Year Chronological | 365 | 1.135 = 95,5 % | 26–234 | 18 | 14 |
| M'Cheyne (1842) | 365 | 1.083 = 91,1 % | 56–252 | 1 | **126** ⚠️ |
| Through The Bible | 365 | 621 = **52,2 %** | 11–169 | 279 | 12 |
| Old and New Testament | 365 | 657 = **55,3 %** | 18–169 | 266 | 15 |
| Back to the Bible | 365 | 503 = **42,3 %** | 2–287 | 301 | 9 |

🔴 **TEMUAN PENTING:** kebanyakan rencana terkenal **TIDAK** mencakup seluruh Alkitab dalam
setahun — mereka memakai perikop pilihan. Yang paling lengkap = **Every Day In the Word
(99,3 %)** — kurang hanya **8 pasal Kidung Agung**.
⇒ Keputusan: ANodes **membangun ketiga rencananya sendiri** dari data Alkitab ⇒ **100 % cakupan**.

⚠️ **`file://` TIDAK bisa memanggil API saat dipakai** ⇒ yang benar: **unduh sekali → tanam ke
data** (pola sama seperti Alkitab · penguat · interlinear). `khornberg/readingplans` **tidak punya
berkas LICENSE**; M'Cheyne (1842) jelas public domain. `edw` **dibangun ulang** dari data sendiri.

### ⚙️ Pelaksanaan (❌ TANPA mesin Alkitab baru)

| Bagian | Pelaksanaan |
|---|---|
| **Alat data BARU** | `tools/siapkan-data-baca.js` — baca `plugin/alkitab/data/alkitab-tb.js` → 3 rencana × 365 hari |
| **Algoritma** | `hari = floor((jalan + ayat/2) / (TOTAL/hari))` = tiap pasal masuk hari **titik tengah imbasnya** |
| **Data** | `plugin/baca1tahun/data/baca.js` — **212,9 KB (218.049 B)** · sidik **`bc-365-3-f704d134`** |
| **Mesin BARU** | `plugin/baca1tahun/baca.js` → `window.ANodesBaca` · IndexedDB kunci **`baca1tahun`** · progres localStorage **`anodes-baca1tahun-v1`** |
| **Halaman BARU** | **ke-10** `#baca1tahun-halaman` (anak `body`) |
| **Tampilan** | `plugin/baca1tahun/tampilan.js` → `window.ANodesBacaTampilan` · CSS `.bt-*` |
| **Kartu plugin** | `plugin/baca1tahun/plugin.js` — **menggantikan** 🕊️ Pengingat Firman |
| **Buka di Alkitab** | memakai **`bukaRentang()`** / `gambarPasal()` yang SUDAH ADA ⇒ ❌ tanpa mesin baru |
| **Sinkron** | `js/sinkron.js` ➕ `'anodes-baca1tahun-v1'` ⇒ **6 kunci** · `VERSI` → **`v3Nov-a`** |
| **Versi** | mesin `v3Nov-a` · tampilan `v3Nov-a` · halaman **`v3Nov-e`** |

### 📐 BENTUK HALAMAN (5 bagian)

```
[🏠] 🗓️ BACAAN 1 TAHUN                            365 hari · 0 % selesai
┌──────────────────────────────────────────────────────────┐
│ Hari 1 dari 365 · 3 Nov 2026                             │
│ ▓░░░░░░░░░░░░░░░░░░░░░░░░░░░░░                           │
│ 0 % · 0 hari selesai · sisa 365 hari · 🔥 0 hari berturut │
├──────────────────────────────────────────────────────────┤
│ [🅰️ Berurutan] [🅱️ PL + PB tiap hari] [⭐ Every Day …]   │
├──────────────────────────────────────────────────────────┤
│ 📖 Hari ini — hari 1                                     │
│  ██ Kejadian 1–3                    3 pasal · 80 ayat 📖 │
│ [📖 Buka di Alkitab]  [○ Tandai sudah dibaca]            │
│ 📅 Besok — hari 2                                        │
│  ██ Kejadian 4–6                    3 pasal · 80 ayat 📖 │
├──────────────────────────────────────────────────────────┤
│ 📅 Kalender — klik satu hari untuk melihat & membuka     │
│ [1][2][3][4][5][6][7][8][9][10][11][12][13][14][15]      │
│ [16]… (365 sel)                                          │
└──────────────────────────────────────────────────────────┘
```

### 📊 HASIL TERUKUR

| Rencana | Jalur | Cakupan | Ayat/hari | Ringan (<60) | Berat (>130) |
|---|---|---|---|---|---|
| 🅰️ `urut` Kejadian→Wahyu | 1 | **1.189/1.189 = 100 %** | **28–176 (tengah 85)** | **17** | **1** ✅ |
| 🅱️ `plpb` PL + PB tiap hari | 2 | **100 %** | 26–207 (tengah 85) | 57 | 13 |
| ⭐ `edw` PL + PB + Mzm + Amsal | 4 | **100 %** | 22–259 (tengah 84) | 63 | 23 |

**Contoh nyata 🅰️:** hari 1 = **Kejadian 1–3 (80 ayat)** · hari 181 = **Mazmur 89–92 (100 ayat)** ·
hari 365 = **Wahyu 19–22 (84 ayat)**.

| Hal | Bukti |
|---|---|
| Halaman | **10** (`body > .app`) · `#baca1tahun-halaman` anak `body` ✅ |
| Kalender | **365 sel** · `cursor: pointer` · sel dibaca berwarna |
| Label blok | **“Kejadian 1–3”** (nama kitab **sekali**) · **“Kejadian 50 – Keluaran 2”** (beda kitab) |
| Tombol tandai | **“○ Tandai sudah dibaca”** ⇄ **“✓ Sudah dibaca”** |
| Tombol 📖 | **satu per baris blok** (PL & PB bisa dibuka satu-satu) |
| Lepas plugin | halaman tertutup · pasang lagi ⇒ hidup kembali ✅ |
| Uji | ✅ **44 uji · 0 gagal · 6,2 dtk** di `index.html` **dan** `ANodes-1berkas.html` |
| Regresi | ✅ **K90i 17 · 0 gagal** · ✅ **K85t2 51 · 0 gagal** |
| HP `ANodes-1berkas.html` | **37.425.110 byte (35,69 MB)** |

### 🐞 9 CACAT YANG KETEMU & DIPERBAIKI (jangan diulang)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | `saring` dipanggil dengan **objek pasal**, bukan **nomor kitab** | rencana `plpb` & `edw` **0 pasal** | `.filter(c => j.saring(c.k))` |
| 2 | `edw` menghitung **Mazmur & Amsal dua kali** (1.370 pasal) | cakupan > 100 % | jalur `pl` → **`PL_TANPA_PUISI = k <= 39 && k !== 19 && k !== 20`** |
| 3 | `plpb` & `edw` jadi **identik** sesudah perbaikan #2 | dua tombol tanpa beda | `plpb` **2 jalur** · `edw` **4 jalur** |
| 4 | 🔴 **`SyntaxError: Identifier 'cekUnik' has already been declared`** | blok uji **tidak pernah jalan** ⇒ alat menunggu 90 dtk & lapor “hasil tidak muncul” | buang deklarasi kedua · **`node --check` DULU** kalau blok tidak mengeluarkan hasil |
| 5 | `K96-07` memakai **batas pasal karangan (200)** | 9.092 pasal (harusnya 1.189) | pakai **`M.daftarPasalBlok(b, infoKitab)`** sesudah data Alkitab siap |
| 6 | Label **“Kejadian 1 – Kejadian 3”** | nama kitab diulang, boros & sulit dibaca | nama ditulis **sekali** bila kitabnya sama |
| 7 | Tombol tandai **selalu** “✓ Sudah dibaca” | pengguna tidak tahu harus menekan apa | “○ Tandai sudah dibaca” ⇄ “✓ Sudah dibaca” |
| 8 | Hanya **satu** tombol 📖 untuk seluruh hari | PL & PB tidak bisa dibuka satu-satu | ➕ tombol **📖 per baris blok** |
| 9 | `<script>` pengingat **dikomentari** `<!-- … -->` | penggabung HP **ikut menyatukan isinya** jadi komentar HTML ⇒ berkas membengkak tanpa guna | tag **DIHAPUS** dari `index.html` (berkas plugin tetap ada, idenya di papan C **I-09**) |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. 🔴 **Blok uji yang tidak mengeluarkan hasil apa pun hampir SELALU SyntaxError.**
   Jalankan **`node --check tools/uji-blok/<NAMA>.js`** **SEBELUM** mencurigai timeout.
   (Terukur: `cekUnik` dideklarasikan 2× ⇒ 90 dtk terbuang.)
2. 🔴 **Rencana baca terkenal TIDAK mencakup seluruh Alkitab.** Ukur dulu dengan data sendiri —
   jangan percaya nama besar (Through The Bible **52,2 %** · Back to the Bible **42,3 %**).
3. 🔴 **`file://` tidak bisa memanggil API.** Pola yang benar: **unduh sekali → tanam ke data**.
4. 🔴 **`<!-- <script src> -->` TETAP disatukan penggabung versi HP.** Kalau ingin mematikan,
   **hapus tag-nya** — jangan dikomentari (berkas HP membengkak tanpa guna).
5. **Algoritma pembagi WAJIB ayat-berimbang.** “Tumpuk sampai ≥ target” menghasilkan
   **27 hari**, bukan 365.
6. **`pasal: null` untuk blok rapat** menghemat **±46 KB** — diuraikan saat dipakai oleh
   `daftarPasalBlok()`.
7. **Halaman menyembunyikan DIRINYA SENDIRI** sebelum `bukaRentang()` — `pindahKeBaca()` hanya
   menangani `#app-utama` & `#baca-alkitab` (pelajaran **K81b**).
8. **`siapkanOtomatis()` WAJIB punya pemanggil sendiri** di `tampilan.js` (pelajaran **K92**).

**Berkas:** `tools/siapkan-data-baca.js` (BARU) · `plugin/baca1tahun/{baca,plugin,tampilan}.js` (BARU) ·
`plugin/baca1tahun/data/baca.js` (hasil alat) · `index.html` · `css/app.css` · `js/sinkron.js` ·
**`tools/uji-blok/K96.js`** (BARU) · `tools/uji-toolbar.js` · `rencanakerja.md` (**K96** · papan D) ·
`CHANGELOG.md` · `prompt.md` (**0.3** · **D.10e**) · `panduan.md` · 💾 backup sebelum kerja.
## 0a00d9y-j. ✅ K95b SELESAI (3 Nov 2026) — 🧹 **DATA GANDA DIBUANG ⇒ BERKAS HP 44,22 → 35,41 MB (−8,81 MB)**

> 💬 **Bapak 3 Nov 2026:** *“saya mau tanyakan jika di runing di hp.. dengan size file apk cukup
> besar .. apakah akan mempengaruhi kelancaran (tidak lag) konsep aplikasi plugin apakah ini
> menolong untuk lancara walau size cukup besar”* lalu *“bisa dikecil 8,33 itu sepadan ngk ?
> dengan ukuran seperti itu.. kalau hanya pengaruh sedikit lebih baik ngk usah”*

### 🔎 DIUKUR DULU (❌ bukan diduga) — **6 berkas data masuk DUA KALI**

| Hal | Angka |
|---|---|
| Blok `<script>` di `ANodes-1berkas.html` | **55** |
| Isi skrip seluruhnya | **44,79 MB** |
| Berkas | **44,22 MB** |
| **Blok data muncul 2×** | **6** — `ANodesPetaData` · `ANodesPetaBumi` · `ANodesInterlinearData` · `ANodesYunaniData` · `ANodesIbraniData` · `ANodesPbData` |
| Terbukti **byte-identik** | ✅ **YA** (semuanya) |

**Sebabnya (diperiksa, ❌ bukan diduga):** 6 berkas data itu **sudah ada di `index.html`**
(`<script src="plugin/…/data/….js">`) **DAN** disisipkan **lagi** oleh bagian **3f–3k**
`tools/buat-1-berkas.js` di akhir berkas ⇒ isinya masuk **dua kali**.
⚠️ **Cacat ini tidak terlihat di PC** (di sana berkas dibaca terpisah) — hanya muncul di **versi HP**.

### ⚙️ Perbaikan (❌ tanpa mesin baru)

| Bagian | Pelaksanaan |
|---|---|
| `tools/buat-1-berkas.js` | ➕ **`sudahInline`** (Set) — mencatat berkas yang **sudah** disisipkan di tempat aslinya (langkah 2) |
| Bagian **3f–3k** | penjaga **`&& !sudahInline.has(DATA_…)`** ⇒ **tidak** disisipkan dua kali |
| Keterangan | berbunyi *“sudah menyatu di tempat aslinya — tidak disisipkan dua kali”* |
| ⚠️ Urutan tetap | data **di tempat aslinya** (sebelum mesin) — mesin membaca `window.ANodes*Data` **saat dimuat** |

### ✅ Hasil terukur (Chrome headless · 3 putaran · 420×900)

| Hal | Sebelum | Sesudah |
|---|---|---|
| Berkas HP | 46.373.062 B (**44,22 MB**) | **37.131.931 B (35,41 MB)** |
| **Hemat** | — | **9.241.125 B = 8,81 MB (−19,9 %)** |
| Blok `<script>` | 55 | **49** |
| Isi skrip | 44,79 MB | **34,47 MB** |
| **DCL (muat)** | 2.179 · 2.210 ms | **1.749 · 1.714 · 1.726 ms** |
| **load** | 2.200 · 2.228 ms | **1.765 · 1.731 · 1.744 ms** |
| **Heap (RAM)** | 141 MB | **111 MB (−30 MB)** |
| Data tetap utuh | — | ✅ `peta 12` · `bumi 3` · `pb 3` · `ibrani 3` |

| Uji | Hasil |
|---|---|
| **K85t2** di `ANodes-1berkas.html` | ✅ **51 uji · 0 gagal · 14,1 dtk** |
| Regresi **K90i** | ✅ **17 uji · 0 gagal · 9,7 dtk** |

### 📐 JAWABAN PERTANYAAN BAPAK (ukuran berkas vs kelancaran)

| Pertanyaan | Jawaban terukur |
|---|---|
| Apakah ukuran berkas besar membuat **lag**? | **Tidak langsung** — yang membuat lambat adalah **banyaknya JavaScript yang harus DIBACA saat halaman dibuka**, bukan ukuran berkas di penyimpanan |
| Apakah **konsep plugin** menolong? | ✅ **YA** — data besar **tidak** dihitung saat menulis/membaca catatan; mesin plugin hanya bekerja saat plugin **dipakai**. Data juga disimpan di **IndexedDB** (di PC) |
| Apakah **8,81 MB** sepadan? | ✅ **SEPADAN** — terukur **muat −450 ms** & **RAM −30 MB**. Bukan “pengaruh sedikit” |
| Kenapa bisa dikecil? | Karena **6 berkas data masuk dua kali** — membuang salinan kedua **tidak menghilangkan satu fitur pun** (isinya byte-identik) |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. 🔴 **Berkas yang sudah ada di `index.html` ❌ JANGAN disisipkan lagi oleh pembangun.**
   ⇒ **selalu periksa jumlah blok `<script>`** sesudah membangun versi HP.
2. 🔴 **Ukuran berkas MEMANG berpengaruh** — terukur **−8,81 MB ⇒ muat −450 ms & RAM −30 MB**.
3. **Cara memeriksa sendiri:** hitung blok `<script>` yang memuat `window.ANodes\w+Data` —
   kalau ada nama yang muncul **2×**, itu data ganda.
4. **`ANodesPlug` (9×) & `ANodesDokumen` (2×) BUKAN ganda** — `ANodesPlug` = 9 berkas
   keterangan plugin yang masing-masing `push`; `ANodesDokumen` = data + mesin (beda isi).

**Berkas:** `tools/buat-1-berkas.js` · `ANodes-1berkas.html` ·
💾 `backups/k95b-buang-data-ganda-20261103-135055/`.

## 0a00d9y-i. ✅ K85 TAHAP 3 SELESAI (3 Nov 2026) — 🔤 **1.398 ARTI BARU ⇒ CAKUPAN PB 95,1 % → 100 %**

> 💬 **Bapak 3 Nov 2026:** *“lanjut sampai selesai”* ⇒ dikerjakan **satu giliran penuh**
> (ukur → tulis → bangun → uji → build → dokumen).
> **⏱️ Perkiraan yang saya sebut di awal: ±6 jam** · **nyata ±1 jam 15 menit**
> (lebih cepat karena daftar kata sudah terukur dan arti ditulis per **KATA**, ❌ bukan per ayat).

### 🔎 DIUKUR DULU (❌ bukan diduga) — ternyata **1.398**, bukan 1.205

| Hal | Angka |
|---|---|
| Kata isi PB belum punya arti | **1.398** (bukan 1.205) |
| ↳ frekuensi **≥5×** | **67** ⚠️ (seharusnya sudah tertutup tahap 1) |
| ↳ frekuensi **1×** | **1.331** |
| Kemunculan belum berarti | 1.805 dari 74.787 (**2,4 %**) |
| Jenis kata pita 1× | N **632** · V **428** · A **269** |

🔴 **Angka 1.205 di rencana SALAH** — itu **selisih pita frekuensi** (2.274 − 1.069), bukan jumlah
kata yang **benar-benar belum punya arti**. ⇒ **selalu hitung dari data.**

### ⚙️ Pelaksanaan

| Bagian | Pelaksanaan |
|---|---|
| Sumber arti | **`tools/pb-penjelasan.json`** — **1.030 → 2.429 entri** (1.398 baru) · 48.677 → **116.567 byte** |
| Cara menulis | 14 berkas batch (`_t3-b1.json` … `_t3-b14.json`), tiap batch ±100 kata, dibaca dari daftar ringkas `G####\|freq\|POS\|Inggris\|lemma` |
| Alat data | `node tools/siapkan-data-pb.js` — **diperbaiki** (lihat cacat di bawah) |
| Data PB | **3.128 → 3.296 KB** · entri lex **4.168 → 5.685** · sidik **`pb-4170-5685-cd66c7eb`** |
| Versi | mesin PB **`v3Nov-c` → `v3Nov-d`** · tampilan **`v3Nov-c` → `v3Nov-d`** · halaman **`v3Nov-c` → `v3Nov-d`** · plugin interlinear **1.3 → 1.4** · ukuran **±7,8 → ±8,0 MB** |
| Uji | blok **K85t2** diperluas **46 → 51 uji** (5 uji baru khusus tahap 3) |

### 🐞 CACAT NYATA yang ketemu UJI (❌ bukan cacat uji)

> Uji baru **K85t2-49** melaporkan **118 kata ISI tanpa arti** — padahal pengukuran saya bilang **0**.
> **Sebabnya (diperiksa, ❌ bukan diduga):** **118 nomor Strong** (semuanya **ADV** — kata keterangan)
> **dipakai di ayat** tetapi **tidak punya entri lex sama sekali** ⇒ di kolom tampil `—` **tanpa
> keterangan jenis kata**, dan alat uji **tidak bisa membedakan** kata isi dari kata fungsi
> (karena `lex[nomor].p` tidak ada).

| Perbaikan di `tools/siapkan-data-pb.js` | Isi |
|---|---|
| **langkah (d)** | **setiap** nomor Strong yang dipakai di ayat **WAJIB** punya entri lex (118 dilengkapi) |
| **langkah (e)** | **jenis kata (POS)** disimpan di setiap entri (`lex[nomor].p`) |

⇒ entri lex **5.567 → 5.685** · data **3.253 → 3.296 KB** · sidik **`pb-4170-5685-cd66c7eb`**.

⚠️ **Pelajaran:** pengukuran saya menghitung **kata isi** (POS bukan kata fungsi) — jadi 118 kata
**ADV** tidak masuk hitungan. Tetapi **tanpa entri lex**, kolom interlinear tetap menampilkan `—`
dan **pengguna tidak tahu** itu kata keterangan. **Ukuran “cakupan” harus dihitung dari apa yang
BENAR-BENAR tampil**, bukan dari kategori yang saya pilih.

### 📊 HASIL TERUKUR

| Hal | Sebelum | Sesudah |
|---|---|---|
| **Cakupan kata isi PB** | 35.407 / 37.213 (**95,1 %**) | **37.213 / 37.213 (100,0 %)** |
| Entri arti PB | 4.168 | **5.685** |
| Kata isi belum berarti | 1.806 | **0** |
| Nomor Strong tanpa entri lex | 118 | **0** |
| Data PB | 3.128 KB | **3.296 KB** |
| HP `ANodes-1berkas.html` | 44.927,1 KB (43,87 MB) | **45.285,9 KB (44,22 MB)** |

| Uji | Hasil |
|---|---|
| **K85t2** di `index.html` | ✅ **51 uji · 0 gagal · 14,1 dtk** |
| **K85t2** di `ANodes-1berkas.html` | ✅ **51 uji · 0 gagal · 14,1 dtk** |
| Regresi **K90i** | ✅ **17 uji · 0 gagal · 9,6 dtk** |

**Contoh arti baru yang terbukti:** `G5039` bukti · `G0184` Akeldama · `G2957` Kirene ·
`G2493` Yoel · `G4551` Safira · `G2333` Teudas · `G1048` Gaza · `G3194` Malta ·
`G0717` Harmagedon · `G3963` Patmos · `G5402` Febe · `G5060` Tertius · `G3134` Maranata ·
`G0611` menjawab · `G1154` Damsyik · `G2445` Yope · `G2883` Kornelius · `G5344` Feliks ·
`G0116` Atena · `G2882` Korintus · **1 Korintus 16:22** ⇒ *Maranata* kini punya arti Indonesia.

### ⚠️ PELAJARAN (WAJIB dibawa)

1. 🔴 **Hitung sasaran dari DATA, bukan dari selisih tabel.** Rencana menulis **1.205**;
   kenyataannya **1.398**. Selisih pita frekuensi **tidak sama** dengan jumlah kata yang perlu ditulis.
2. 🔴 **“Cakupan 100 %” harus dihitung dari apa yang BENAR-BENAR TAMPIL.** 118 kata **ADV**
   tidak masuk hitungan “kata isi” saya, tetapi **tetap tampil `—`** di kolom. ⇒ **setiap** nomor
   Strong yang dipakai di ayat **wajib** punya entri lex + POS.
3. **Uji yang memeriksa DATA LEBIH TAJAM daripada pengukuran saya** — cacat 118 kata ini
   **hanya ketemu** karena uji memeriksa **seluruh** nomor Strong di ayat, bukan sampel.
4. **Menulis arti per KATA tetap kuncinya.** 1.398 kata menutup **2,4 %** kemunculan kata isi;
   kalau per ayat, 3.271 ayat harus ditulis satu per satu.
5. **Uji sasaran tetap ±14 detik** walau data bertambah 168 KB — tidak ada perlambatan.

**Berkas:** `tools/pb-penjelasan.json` (**2.429 entri**) · `tools/siapkan-data-pb.js` (langkah **d** & **e**) ·
`plugin/interlinear/data/pb.js` · `plugin/interlinear/pb.js` · `plugin/interlinear/tampilan.js` ·
`plugin/interlinear/plugin.js` · `index.html` · `tools/uji-blok/K85t2.js` (**51 uji**) ·
`ANodes-1berkas.html` · 💾 `backups/k85pb-tahap3-20261103-121838/`.

### 🎉 SELESAI — INTERLINEAR PERJANJIAN BARU 100 %

| Tahap | Isi | Cakupan | Status |
|---|---|---|---|
| 1 | 227 kata (≥5×) | 89,6 % | ✅ 3 Nov 2026 |
| 2 | 803 kata (2–4×) | 95,1 % | ✅ 3 Nov 2026 |
| **3** | **1.398 kata (1× + 67 sisa)** | **100,0 %** | ✅ **3 Nov 2026** |

## 0a00d9y-h. ✅ K85 TAHAP 2 SELESAI (3 Nov 2026) — 🔤 **803 ARTI BARU ⇒ CAKUPAN PB 89,6 % → 95,1 %**

> 💬 **Bapak 3 Nov 2026:** *“lanjut tahap 2”* lalu *“lanjut”* ⇒ dikerjakan **satu giliran penuh**
> (ukur → tulis → bangun → uji → build → dokumen).
> **⏱️ Perkiraan yang saya sebut di awal: ±4–5 jam** · **nyata ±1 jam 10 menit**
> (lebih cepat karena daftar kata sudah terukur dan arti ditulis per **KATA**, ❌ bukan per ayat).

### 🔎 DIUKUR DULU (❌ bukan diduga) — ternyata **803**, bukan 714

| Hal | Angka |
|---|---|
| Kata isi PB (Kisah 26 s/d Wahyu) | **37.213** kemunculan |
| Sudah punya arti (sesudah tahap 1) | **33.342 (89,6 %)** |
| Kata frekuensi **2–4×** yang belum punya arti | **803** (bukan 714) |
| Sebaran | **4× = 121** · **3× = 216** · **2× = 466** |
| Bisa diisi otomatis (lemma sama) | **0** — semuanya perlu ditulis |
| Sebaran jenis kata | N **393** · V **263** · A **138** · lain **9** |

🔴 **Angka 714 di rencana SALAH** — itu **selisih pita frekuensi** (1.069 − 355), bukan jumlah
kata yang **benar-benar belum punya arti**. ⇒ **selalu hitung dari data.**

### ⚙️ Pelaksanaan

| Bagian | Pelaksanaan |
|---|---|
| Sumber arti | **`tools/pb-penjelasan.json`** — **227 → 1.030 entri** (803 baru) · 8.929 → **48.677 byte** |
| Cara menulis | 8 berkas batch (`_t2-b1.json` … `_t2-b8.json`), tiap batch ±100 kata, dibaca dari daftar ringkas `G####\|freq\|POS\|Inggris\|lemma` |
| Alat data | `node tools/siapkan-data-pb.js` (❌ tanpa perubahan kode) |
| Data PB | **3.059 → 3.128 KB** · entri lex **3.364 → 4.168** · sidik **`pb-4170-4168-cd66c7eb`** |
| Versi | mesin PB **`v3Nov-b` → `v3Nov-c`** · tampilan **`v3Nov-b` → `v3Nov-c`** · halaman **`v3Nov-a` → `v3Nov-c`** · plugin interlinear **1.2 → 1.3** · ukuran **±7,6 → ±7,8 MB** |
| Uji | blok **K85t2** diperluas **43 → 46 uji** (3 uji baru khusus tahap 2) |

### 📊 HASIL TERUKUR

| Hal | Sebelum | Sesudah |
|---|---|---|
| **Cakupan kata isi PB** | 33.342 / 37.213 (**89,6 %**) | **35.407 / 37.213 (95,1 %)** |
| Entri arti PB | 3.364 | **4.168** |
| Kata isi belum berarti | 3.871 | **1.806** |
| Data PB | 3.059 KB | **3.128 KB** |
| HP `ANodes-1berkas.html` | 44.748,1 KB (43,70 MB) | **44.927,1 KB (43,87 MB)** |

| Uji | Hasil |
|---|---|
| **K85t2** di `index.html` | ✅ **46 uji · 0 gagal · 13,9 dtk** |
| **K85t2** di `ANodes-1berkas.html` | ✅ **46 uji · 0 gagal · 13,9 dtk** |
| Regresi **K90i** | ✅ **17 uji · 0 gagal · 9,6 dtk** |

**Contoh arti baru yang terbukti:** `G0019` kebaikan · `G2643` pendamaian · `G5464` hujan es ·
`G4010` Pergamus · `G5598` Omega · `G0747` pemimpin · `G2099` pemberita Injil · `G3065` Lukas ·
`G5546` orang Kristen · `G4681` Spanyol · Wahyu 1:8 ⇒ **Alfa/Omega kini punya arti Indonesia**.

### ⚠️ PELAJARAN (WAJIB dibawa)

1. 🔴 **Hitung sasaran dari DATA, bukan dari selisih tabel.** Rencana menulis **714**;
   kenyataannya **803**. Selisih pita frekuensi **tidak sama** dengan jumlah kata yang perlu ditulis.
2. **Tidak ada yang bisa diisi otomatis di pita 2–4×** (0 dari 803) — berbeda dari tahap 1
   (128 dari 355 bisa otomatis). Lemma yang sama sudah habis dipakai di pita atas.
3. **Menulis arti per KATA tetap kuncinya.** 803 kata menutup **5,5 %** kemunculan kata isi;
   kalau per ayat, 3.271 ayat harus ditulis satu per satu.
4. **Uji sasaran tetap ±14 detik** walau data bertambah 69 KB — tidak ada perlambatan.

**Berkas:** `tools/pb-penjelasan.json` (**1.030 entri**) · `plugin/interlinear/data/pb.js` ·
`plugin/interlinear/pb.js` · `plugin/interlinear/tampilan.js` · `plugin/interlinear/plugin.js` ·
`index.html` · `tools/uji-blok/K85t2.js` (**46 uji**) · `ANodes-1berkas.html` ·
💾 `backups/k85pb-tahap2-20261103-120203/`.

### ⏭️ SISA (menunggu perintah)

| Tahap | Isi | Hasil | Perkiraan |
|---|---|---|---|
| **3** | +1.398 kata (1× + 67 sisa) | **100 %** | ±6 jam |

✅ **SELESAI 3 Nov 2026** — lihat **0a00d9y-i** di atas.

## 0a00d9y-g. ✅ K85 TAHAP 2 SELESAI (3 Nov 2026) — 🔤 **INTERLINEAR PERJANJIAN BARU (Kisah 26 s/d Wahyu)**

> 💬 **Bapak 3 Nov 2026:** memilih **Tahap 1** sesudah saya paparkan hasil ukur + contoh bentuk
> (`artifacts/contoh-pb-interlinear.html`). Pertanyaan Bapak: *“proses sampai selesai perlu
> berapa lama?”* ⇒ jawaban terukur: **±14 jam untuk 100 %**, tetapi **94 % sudah tercapai
> dalam ±4 jam** (tulis **kata**, bukan **ayat**).

### 🔎 DIUKUR DULU (❌ bukan diduga) — celahnya di Kisah 26 s/d Wahyu

| Hal | Angka |
|---|---|
| Ayat Kisah 26 s/d Wahyu | **3.271** |
| Nomor Strong unik | **3.781** |
| Sudah punya arti Indonesia (K85) | **1.383** |
| Kata fungsi (dilewati) | **124** |
| Bisa otomatis (lemma sama) | **251** |
| **Perlu ditulis** | **2.023** |

**Kunci efisiensi — tulis KATA, bukan AYAT:**

| Tulis kata ≥ | Jumlah kata | Kata isi terjelaskan |
|---|---|---|
| 100× | **8** | **87 %** |
| 20× | 46 | 90 % |
| **5×** | **355** | **94 %** |
| 2× | 1.069 | 98 % |
| 1× | 2.274 | **100 %** |

### ⚙️ Pelaksanaan (❌ tanpa mesin baru untuk tampilan)

| Bagian | Pelaksanaan |
|---|---|
| Alat data BARU | **`tools/siapkan-data-pb.js`** — baca `tools/_tagnt/TAGNT-Act-Rev.txt` (STEPBible TAGNT · CC BY 4.0) + `tools/pb-penjelasan.json` + pakai ulang lex 4 Injil & K88 ⇒ `plugin/interlinear/data/pb.js` |
| Sumber arti BARU | **`tools/pb-penjelasan.json`** — **227 entri** `{tb}` ditulis tangan |
| Mesin BARU | **`plugin/interlinear/pb.js`** → `window.ANodesPb` · IndexedDB kunci **`pb`** · API sama dengan `ANodesInterlinear` |
| **DUA BENTUK kolom** | `tampilan.js → bentukUntuk(kitab)` = **`40–43 ⇒ 'A'`** (kata Indonesia ⇄ Yunani) · **`44–66 ⇒ 'B'`** (Yunani + alih huruf + arti Indonesia) |
| Bentuk B | baris = `θύραν (thuran) [G2374] pintu` · atribusi **STEPBible TAGNT (CC BY 4.0)** di kaki kolom |
| `plugin.js` | `saatDipasang`/`saatDilepas` ikut memuat & melepas `ANodesPb` · versi **1.1 → 1.2** · ukuran **±4,6 → ±7,6 MB** |
| `index.html` | ➕ `<script src="plugin/interlinear/data/pb.js">` + `<script src="plugin/interlinear/pb.js">` |
| `tools/buat-1-berkas.js` | ➕ bagian **3k** menyisipkan data PB (**2.538,7 KB**) |
| Versi | mesin PB **`v3Nov-b`** · tampilan **`v3Nov-a` → `v3Nov-b`** |

### ✅ Hasil terukur

| Hal | Bukti |
|---|---|
| Data PB | **4.170 ayat** · **4.400** Strong · **3.364** entri arti · **3.059 KB** · sidik **`pb-4170-3364-cd66c7eb`** |
| Kisah 26:1 | **19 kata** · `Ἀγρίππας (Agrippas) [G0067] Agripa` |
| Wahyu 3:20 | **29 kata** · `θύραν (thuran) [G2374] pintu` |
| 4 Injil | ✅ **tetap Bentuk A** (`.il-kata`, tanpa `.il-yunani`) |
| Kisah 26 s/d Wahyu | ✅ **Bentuk B** (`.il-yunani` + `.il-alih` + `.il-arti`) |
| Nomor Strong diklik | ✅ panel arti terbuka |
| Lepas plugin | ✅ tombol & kolom hilang · Alkitab tetap utuh · pasang lagi ⇒ muncul lagi |
| Uji | ✅ **43 uji K85t2 · 0 gagal** (13,7 dtk) di `index.html` **dan** `ANodes-1berkas.html` |
| Uji regresi | ✅ **17 uji K90i · 0 gagal** (9,7 dtk) |
| HP `ANodes-1berkas.html` | **44.748,1 KB (43,70 MB)** |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. 🔴 **Satu plugin bisa punya DUA bentuk kolom** — dipilih dari **nomor kitab**, bukan dari
   dua tombol berbeda. Pengguna tidak perlu menghafal; `bentukUntuk(kitab)` yang memutuskan.
2. 🔴 **Sumber data bisa TIDAK LENGKAP tanpa terlihat.** `idkjv` mengaku “Indonesia + Strong”
   tetapi **hanya 4 Injil + Kisah 1–25** (terukur: Kisah berhenti di **25:9**). Selalu
   **hitung cakupan per kitab**, ❌ jangan percaya deskripsi repo.
3. **Arti Indonesia tetap ditulis TANGAN** (227 entri) — glosa Inggris dari TAGNT hanya bahan.
4. **128 dari 355 kata bisa diisi otomatis** dari **lemma yang sama** dengan 4 Injil
   ⇒ hemat 36 % pekerjaan. Periksa tumpang-tindih lemma SEBELUM menulis.
5. **Atribusi lisensi WAJIB di kaki kolom** — STEPBible TAGNT menuntut CC BY 4.0.
6. ⚠️ **Uji sasaran wajib memeriksa DUA bentuk sekaligus** — kalau hanya menguji kitab PB,
   kerusakan pada Bentuk A (4 Injil) tidak akan ketemu.

**Berkas:** `tools/siapkan-data-pb.js` (BARU) · `tools/pb-penjelasan.json` (BARU · 227 entri) ·
`plugin/interlinear/pb.js` (BARU) · `plugin/interlinear/data/pb.js` (hasil alat) ·
`plugin/interlinear/tampilan.js` · `plugin/interlinear/plugin.js` · `index.html` ·
`css/app.css` · `tools/buat-1-berkas.js` · `tools/uji-blok/K85t2.js` (BARU · 43 uji) ·
`artifacts/contoh-pb-interlinear.html` · 💾 `backups/k85pb-tahap1-20261103-112146/`.

### ⏭️ SISA (menunggu perintah)

| Tahap | Isi | Hasil | Perkiraan |
|---|---|---|---|
| **2** | +803 kata (2–4×) | **95,1 %** | ±4 jam |
| **3** | +1.398 kata (1× + 67 sisa) | **100 %** | ±6 jam |

✅ **KEDUANYA SELESAI 3 Nov 2026** — tahap 2 lihat **0a00d9y-h** · tahap 3 lihat **0a00d9y-i**.

## 0a00d9y-f. ✅ K90i SELESAI (3 Nov 2026) — ✡ **PENJELASAN IBRANI TAURAT DITUNTASKAN (149 kata baru)**

> 💬 **Bapak 3 Nov 2026:** memilih **A. Tuntaskan 86 ayat Taurat** sesudah saya paparkan hasil ukur.

### 🔎 DIUKUR DULU (❌ bukan diduga) — rencana lama ternyata sudah usang

| Hal | Angka |
|---|---|
| Ayat Taurat (Kej 1 – Ul 34) | **5.852** |
| Sudah ada penjelasan Ibrani (**K90**) | **5.766 (98,5 %)** |
| **Belum** | **86 ayat (1,5 %)** |
| Nomor Strong di Taurat | **298** → **100 % sudah dijelaskan** |
| Nomor Strong di 86 ayat itu | **186** · **149 LAYAK** (bukan kata fungsi, definisi ≥45 huruf) |
| Sebaran | Kejadian 18 · Keluaran 18 · Imamat 13 · Bilangan 20 · Ulangan 17 |

🔴 **P1 di `rencanakerja.md` 18.2.3 tercatat “±3 jam”** padahal **K90 sudah menutup 98,5 %**-nya.
⇒ **selalu ukur dulu** sebelum mengerjakan rencana lama.

⚠️ **TEMUAN SAMPINGAN YANG LEBIH PENTING:** celah terbesar **bukan** Taurat, melainkan
**Perjanjian Baru** — **4.234 ayat belum ada** (Kisah s/d Wahyu **0 %**), sebab sumber
`idkjv` **hanya punya 4 Injil + Kisah 1–25** (882 dari 1.007 ayat = 87,6 %).
⇒ **bahan keputusan Bapak** untuk pekerjaan berikutnya (pilihan: pakai **STEPBible TAGNT**
Yunani + Strong, CC BY — 2 berkas **30,1 MB** mentah, bentuknya **beda** dari 4 Injil).

### ⚙️ Pelaksanaan

| Langkah | Hasil |
|---|---|
| Tulis **149 penjelasan** baru (`tb` + `kalimat` mengalir) | ✅ rata-rata **305 huruf** |
| Gabung ke `tools/ibrani-penjelasan.json` | **326 → 475 entri** · 184,7 → **236,1 KB** |
| Bangun ulang `plugin/interlinear/data/ibrani.js` | **2.796,2 → 2.910,4 KB** |
| Penanda versi | mesin Ibrani **`v1Nov-a` → `v3Nov-a`** · tampilan **`v1Nov-e` → `v3Nov-a`** · halaman **`v2Nov-c` → `v3Nov-a`** |
| Plugin interlinear | versi **1.0 → 1.1** · ukuran **±1,7 → ±4,6 MB** · angka kartu diperbarui |

**Isi 149 kata:** nama bangsa (Yebusi · Amori · Girgasi · Hewi · Ferizi · Refaim · Heti ·
Kanaan · Arki · Sini · Kadmoni · Keni · Kenas · Hori) · nama orang (Gad · Dan · Naftali ·
Asyer · Isakhar · Esau · Edom · Syeba · Tema · Yetur · Nafis · Kedma · Misa · Duma · Betuel ·
Syobal · Zibeon · Ana · Oholibama · Ela · Pinon · Teman · Hadoram · Uzal · Dikla · Abimael ·
Kesed · Pildash) · nama tempat (Nahaliel · Yaezer · Atrot-Syofan · Matana · Bamot · Atarot ·
Dibon · Nimra · Hesybon · Eleale · Sebam · Nebo · Beon · Yogbeha) · warna & bahan (kain biru ·
kain ungu · kain kirmizi · lenan halus · benang dipintal) · hewan (kambing · keledai · rusa ·
kijang · kambing hutan · babi · 8 burung haram) · benda kudus (kaki dian · cawan · tombol ·
kelopak · serban · kopiah · celana · tutup kepala) · takaran (omer · efa) · penyakit kulit
(bengkak · kudis · bercak putih) · kata kerja (membunuh · berzinah · mencuri · memamah biak ·
berkuku belah · mengirik · menutup mulut · memuliakan · cemburu · menyakiti hati · termeterai ·
tersimpan · menetes · memanah · membenci · memahitkan).

### 📊 HASIL TERUKUR

| Hal | Sebelum | Sesudah |
|---|---|---|
| Kata Ibrani dijelaskan | 306 | **455** |
| Ayat PL dapat penjelasan | 22.602 (97,4 %) | **22.688 (97,7 %)** |
| **Cakupan Taurat** | 5.766/5.852 (98,5 %) | **5.820/5.852 (99,5 %)** |
| Kejadian · Keluaran · Imamat · Bilangan · Ulangan | 98,8 · 98,5 · 98,5 · 98,4 · 98,2 % | **99,9 · 99,6 · 99,2 · 98,8 · 99,7 %** |
| Sidik data | `ib-23213-306-…` | **`ib-23213-455-624bf961`** |
| HP `ANodes-1berkas.html` | 39.290.437 byte | **39.544.836 byte (37,71 MB)** |

✅ **32 ayat Taurat yang masih kosong DIPERIKSA satu per satu** ⇒ **semuanya hanya memuat
kata fungsi** (kata sandang · preposisi · partikel) yang memang **sengaja dilewati** ⇒
**Taurat efektif 100 %**.

### 🧪 UJI

| Hal | Hasil |
|---|---|
| Blok sasaran **`tools/uji-blok/K90i.js`** (BARU) | **17 uji · 0 gagal** |
| `index.html` | ✅ **9,7 detik** |
| `ANodes-1berkas.html` | ✅ **9,8 detik** |
| Uji contoh nyata | Kej 10:16 ⇒ **H2983✓ H567✓ H1622✓** · Kel 20:13 ⇒ **H7523✓** · Im 11:7 ⇒ **H2386✓ H6536✓ H8156✓ H1641✓** · Ul 32:32 ⇒ **H1612✓ H5467✓ H6017✓ H6025✓ H7219✓ H811✓ H4846✓** · Kel 25:4 ⇒ **H8504✓ H713✓ H8438✓ H8144✓ H8336✓ H5795✓** |
| Tombol 🖊 di halaman baca | ✅ Kejadian 10 ⇒ tombol muncul · **ayat 16** (dulu kosong) kini punya tombol |

### 🐞 CACAT UJI (❌ bukan kode)

**K90i-01 gagal palsu** — ambang saya tulis `>= 475` padahal yang benar **455**
(306 kata terpakai + 149 baru). ⚠️ **Pelajaran:** ambang uji wajib dihitung dari **angka
nyata**, bukan dari jumlah entri berkas sumber (326 entri, hanya **306** yang terpakai).

### ⚠️ PELAJARAN (WAJIB dibawa)

1. 🔴 **Rencana bisa sudah usang** — P1 tercatat “±3 jam” padahal **K90 sudah menutup 98,5 %**.
   **Ukur dulu** sebelum mengerjakan rencana lama.
2. 🔴 **Celah terbesar ada di tempat yang tidak direncanakan** — **PB 4.234 ayat**, bukan Taurat 86.
3. **Kata fungsi memang harus dilewati** — 32 ayat Taurat tetap tanpa penjelasan karena isinya
   hanya kata sandang/preposisi. Itu **benar**, bukan cacat.
4. **Ambang uji dari angka nyata** — jumlah entri berkas sumber ≠ jumlah kata terpakai.

**Berkas:** `tools/ibrani-penjelasan.json` (326 → **475 entri**) ·
`plugin/interlinear/data/ibrani.js` · `plugin/interlinear/{ibrani,tampilan,plugin}.js` ·
`index.html` · `ANodes-1berkas.html` · **`tools/uji-blok/K90i.js`** (BARU) ·
💾 `backups/k90i-tuntaskan-taurat-20261103-100637/`.

## 0a00d9y-e. ✅ APK DIBANGUN ULANG (2 Nov 2026) — 📦 **K91–K95 MASUK KE DALAM APK**

> 💬 **Bapak 2 Nov 2026:** *“apk sudah di update”* ⇒ **diperiksa dulu** (❌ bukan dipercaya begitu saja).

### 🔎 DIUKUR DULU — APK ternyata **MASIH VERSI 1 NOV**

| Yang diperiksa | Hasil |
|---|---|
| APK dibuat | **1 Nov 2026 21:52** |
| Aset di dalam APK | 39.185.975 byte |
| Sumber sekarang | 39.279.389 byte |
| Versi di APK | **`v1Nov`** (PC: `v2Nov`) |
| `asalCari` (K91) di APK | ❌ **0** |
| `bm-kartu-klik` (K93) di APK | ❌ **0** |
| `uji-sasaran` (K94) di APK | ❌ **0** |

⇒ **Perbaikan hari ini belum ada di dalam APK.** Jebakan **K78/K79** terulang: berkas APK
**tidak ikut berubah** kalau tidak dibangun ulang.

### ⚙️ Perbaikan

| Langkah | Hasil |
|---|---|
| `gradlew clean` | ✅ **31s** (wajib — tanpa clean dex lama tertinggal) |
| `build-apk.bat` | ✅ **53s** · menyalin aset **39.279.389 byte** lebih dulu |
| `versionCode` | **22 → 23** · `versionName` → **`2.0.0-webview-k95`** (supaya bisa dipasang di atas yang lama) |
| `artifacts/APK-INFO.txt` | diperbarui (ukuran · SHA-256 · versionCode · aset · penanda) |

### 📊 HASIL TERUKUR

| Hal | Angka |
|---|---|
| APK | **33.985.095 byte (32,41 MB)** |
| SHA-256 | `E2722D0AC96BFEB60F3DA162F12D2C2C7B9D71348B4E788ACB81FA1100A14135` |
| `versionCode` / `versionName` | **23** / `2.0.0-webview-k95` |
| Aset di APK | **39.289.009 byte = sumber (byte-identik)** ✅ |
| Versi halaman di APK | **`v2Nov-c`** ✅ |
| K91 `asalCari` · K91b `saranMirip` · K91c `ay-cari-riwayat` | **27× · 6× · 24×** ✅ |
| K92 `bk-bookmark` · K93 `bm-kartu-klik` | **26× · 14×** ✅ |
| K94 `uji-sasaran` · K95 `copilot-instructions` | **43× · 18×** ✅ |
| Izin | `INTERNET` + `ACCESS_NETWORK_STATE` ✅ |
| ⚠️ Uji emulator | **BELUM** (Bapak: uji besok) |

### 🐞 CACAT BUILD YANG KETEMU (jangan diulang)

> Build **tanpa `clean`** ⇒ APK **47.134.786 byte (45,0 MB)** — **13,25 MB lebih besar**
> dari isi sebenarnya (total entri terkompres hanya **33.881.047 byte**).
> Sesudah `gradlew clean` ⇒ **33.985.095 byte (32,41 MB)** = normal.
> ⇒ **`gradlew clean` WAJIB** setiap build APK.

### ⚠️ PELAJARAN (WAJIB dibawa)

1. 🔴 **“APK sudah di-update” ≠ “APK berisi kode terbaru”.** Wajib **dibuktikan** dengan
   membandingkan **ukuran aset di dalam APK** dengan berkas sumber + mencari **penanda versi**.
2. 🔴 **`versionCode` WAJIB dinaikkan** setiap build — kalau sama, pemasangan di atas versi
   lama bisa **gagal** dan pengguna mengira APK-nya rusak.
3. **`gradlew clean` wajib** sebelum build (tanpa clean: **11 dex · 66 MB** tak terkompresi).

## 0a00d9y-d. ✅ K95 SELESAI (2 Nov 2026) — 📌 **ATURAN UJI DITULIS UNTUK SEMUA AI + BUKTI NYATA (LOG)**

> 💬 **Bapak 2 Nov 2026:** *“ok di catat atau prompt apalah supaya selain AI km AI lain juga
> bekerja seperti km.. terutama di uji .. saya pelajari soal uji ini .. sayangnya saya hanya
> perkiraan.. tidak ada bukti nyata.. bukti saya hanya karena km mengakui .. jadi memang sangat
> penting di catat dengan bahasa AI yg dapat dimengerti .. soal AI lain juga melakukan seperti
> km.. itu nyata.. sampai saya furstasi menyampaikan.. semoga masalah ini sudah teratasi walau
> saya ganti AI”*

### 🔎 DIUKUR DULU

| Yang diperiksa | Hasil |
|---|---|
| `AGENTS.md` di akar | **= `agents.md`** (Windows tidak membedakan huruf besar/kecil · sama 573 KB) ⇒ **sudah** terbaca AI lain |
| `.github/copilot-instructions.md` | ❌ **TIDAK ADA** — inilah berkas yang dibaca Copilot **otomatis** |
| Bukti terukur yang bisa diperiksa pemilik | ❌ **TIDAK ADA** — hanya “kata AI” |

### ⚙️ Perbaikan — 3 LAPIS (aturan · pagar · bukti)

| Lapis | Berkas | Isi |
|---|---|---|
| **1. ATURAN** | **`.github/copilot-instructions.md`** (BARU) | aturan uji sasaran dalam **bahasa AI** · tabel bukti terukur · cara membuat blok baru · 9 aturan kerja ringkas |
| | **`agents.md`** | **Aturan #1** ditaruh di **kepala berkas** (sebelum 4 metode lama) ⇒ dibaca semua AI |
| **2. PAGAR** | `tools/uji-chrome.js` | `--blok` **DITOLAK** (`exit 2`) kecuali `--paksa` · peringatan bila > 120 dtk |
| | `tools/uji-sasaran.js` | peringatan bila satu blok > 60 dtk ⇒ *“kemungkinan bloknya menguji terlalu banyak”* |
| **3. BUKTI** | **`tools/uji-log.js`** (BARU) | menulis **`artifacts/uji-log.txt`** — dipakai **KEDUA** alat uji ⇒ cara lambat **tidak bisa disembunyikan** |
| | **`tools/cek-cara-uji.js`** (BARU) | ringkasan bukti: sasaran vs menyeluruh · total waktu · gagal · 20 baris terakhir |

### 📊 BUKTI NYATA (bisa diperiksa sendiri oleh pemilik proyek)

```
$ node tools/cek-cara-uji.js

=== 🔍 BUKTI CARA UJI — ANodes ===
  uji dijalankan        : 2 kali
  ✅ cara SASARAN       : 2 kali  · total 21.9 dtk (0.4 mnt)
  ⚠️  cara MENYELURUH   : 0 kali  · total 0.0 dtk (0.0 mnt)
  uji diperiksa         : 70  · gagal: 0

  2026-11-02 23:23:40 | sasaran | index.html | K92,K93 | 11.0 dtk | 35 uji | 0 gagal
  2026-11-02 23:24:31 | sasaran | index.html | K92,K93 | 10.9 dtk | 35 uji | 0 gagal
```

⚠️ **Log ditulis oleh KEDUA alat** ⇒ setiap AI yang memakai cara lambat akan **tercatat**.

### ⚠️ PELAJARAN (WAJIB dibawa)

1. 🔴 **Aturan yang hanya ada di kepala AI = tidak ada.** Harus ditulis di berkas yang **dibaca
   otomatis** oleh alat AI: **`.github/copilot-instructions.md`** dan **`AGENTS.md`**.
2. 🔴 **Pagar di kode > janji.** `--blok` ditolak (`exit 2`) ⇒ tidak bisa diulang walau AI lain.
3. 🔴 **Bukti harus bisa diperiksa pemilik proyek**, bukan hanya “kata AI”. Karena itu ada
   `artifacts/uji-log.txt` + `tools/cek-cara-uji.js` — **angka nyata**, bukan pengakuan.
4. **`AGENTS.md` = `agents.md` di Windows** — satu berkas, jadi aturan cukup ditulis sekali di
   `agents.md` dan otomatis terbaca oleh alat yang mencari `AGENTS.md`.

## 0a00d9y-c. ✅ K94 SELESAI (2 Nov 2026) — 🎯 **UJI SASARAN: HANYA BLOK YANG DIREVISI YANG DIUJI**

> 💬 **Bapak 2 Nov 2026:** *“saya mau kritisi soal uji .. agak terlalu lama.. curiga saya konsep
> uji itu .. sepertinya semua perbaikan apa pun perbaikan pakai uji hanya satu .. sifat uji ini
> menguji aplikasi keseluruhan.. jadi memang butuh waktu yg sangat lama.. menurut saya secara
> normal adalah jika uji bukannya seharusnya **uji di lokasi atau di sasaran tepat diminta
> perbaikan** .. nah posisi itu saja yg di uji sudah benar atau belum... tapi yg saya curigakan
> uji keseluruhan .. di semua fungsi .. ini **tidak efektif**”*
> lalu *“mengapa km pakai cara lama lagi.. padahal saya sudah minta bantu untuk tidak km
> lakukan.. cari cara lain supaya tidak masuk lubang yg sama”*

### 🔎 DIUKUR DULU — KRITIK BAPAK TERBUKTI BENAR

| Hal | Angka |
|---|---|
| `tools/uji-cepat.js` | **8.435 baris · 465 KB** |
| Asersi | **893** |
| Blok uji | **43** |
| `pasang`/`lepas` plugin | **44×** |
| Muat data besar (Alkitab 5 MB · penguat 12 MB · dll) | **12×** |
| Waktu satu kali jalan | **±4–7 menit** |

🔴 **Sebabnya:** `window.__BLOK` **HANYA MENYARING LAPORAN** — seluruh 893 asersi **tetap
dijalankan**. Jadi `--blok K92` tetap menguji **SELURUH aplikasi**.

### ⚙️ Perbaikan

| Berkas | Isi |
|---|---|
| **`tools/uji-sasaran.js`** (BARU) | menjalankan **HANYA** `tools/uji-blok/<NAMA>.js` — tidak ada blok lain yang ikut jalan |
| **`tools/uji-blok/`** (BARU) | tempat blok sasaran per revisi · **`K92.js`** & **`K93.js`** sudah ada |
| **`tools/uji-chrome.js`** | 🛑 **PAGAR**: `--blok` **DITOLAK** (`exit code 2`) kecuali diberi `--paksa` |
| `agents.md` | aturan **K94** ditulis; aturan lama yang menyuruh `uji-cepat.js` **diganti** |
| `tools/uji-cepat.js` | penanda di kepala: *“JANGAN JALANKAN BERKAS INI UNTUK MENGUJI SATU REVISI”* |

### 📊 HASIL TERUKUR

| Cara | Baris | Ukuran | Waktu |
|---|---|---|---|
| ❌ Lama (`uji-chrome.js --blok`) | 8.435 | 465,4 KB | **±4–7 menit** |
| ✅ Sasaran (`uji-sasaran.js K92,K93`) | **156** | **7,2 KB** | **10,9 detik** |
| | **54× lebih ringkas** | | **±30× lebih cepat** |

**35 uji · 0 gagal** · pagar dibuktikan: `--blok K92` ⇒ **BERHENTI** (exit 2, **0 detik**,
tidak menjalankan apa pun).

### 📐 CARA PAKAI (untuk revisi berikutnya)

```bash
node tools/uji-sasaran.js K95              # hanya blok K95 (±10 dtk)
node tools/uji-sasaran.js K95,K96          # beberapa blok
node tools/uji-sasaran.js K95 --berkas ANodes-1berkas.html
node tools/uji-sasaran.js --daftar         # daftar blok yang tersedia
```

**Membuat blok baru:** `tools/uji-blok/<NAMA>.js` berisi kode **browser** — wajib mengeset
`window.__HASIL_SASARAN` dan **memasang sendiri** plugin yang dibutuhkan (profil Chrome uji
selalu baru).

### ⚠️ PELAJARAN (WAJIB dibawa)

1. 🔴 **Memperbaiki alat TIDAK CUKUP** — jebakan wajib **ditutup di kode** (pagar `exit 2`)
   supaya AI berikutnya — atau saya sendiri — **tidak bisa** mengulanginya.
2. 🔴 **❌ JANGAN menjalankan cara lambat hanya untuk “membandingkan”.** Membuktikan bahwa
   cara lama lambat cukup dari **isi berkasnya** (jumlah baris/asersi) — tanpa menjalankannya.
3. **Satu revisi = satu blok sasaran.** Blok **memasang sendiri** plugin yang dibutuhkan.
4. **Blok wajib mengeset `window.__HASIL_SASARAN` walau ada error** (bungkus `try/catch`) —
   kalau tidak, hasilnya **tidak pernah terkirim** dan tampak seperti “0 uji”
   (cacat nyata yang ketemu saat membuat alat ini).

## 0a00d9y-b. ✅ K92 + K93 SELESAI (2 Nov 2026) — 🔖 **TOMBOL BOOKMARK HILANG + KARTU BOOKMARK BISA DIKLIK**

> 💬 **Bapak 2 Nov 2026:** *“ada perbaikan lagi bookmark · sudah pilih ayat yg akan dibookmark
> tapi icon bookmark tidak ada atau plugin icon bookmark tidak muncul..”*
> lalu *“bookmark .. ke daftarnya list bookmark.. bisa di klik salah satu book dan lompat ke
> kitab book .. ini fungsi bookmark”*

### 🔴 K92 — SEBAB TUNGGAL TERUKUR (❌ bukan dugaan)

| Yang diperiksa | Hasil |
|---|---|
| `ANodesPlugin.dipasang('bookmark')` | ✅ **true** (plugin tercatat terpasang) |
| Tombol 🔖 di navbar Alkitab | ❌ **TIDAK ADA** |
| Tombol `[🔖 Bookmark]` di bar pilihan ayat | ❌ **TIDAK ADA** |
| Isi bar pilihan ayat | `bk-ayat · bk-kalimat · bk-ayat-format · bk-simpan · bk-batal` — **tanpa `bk-bookmark`** |
| Sesudah `hidupkan()` dipanggil manual | ✅ tombol **muncul** (navbar + bar pilihan) |

**Sebabnya:** `plugin/bookmark/tampilan.js` **tidak punya pemanggil `siapkanOtomatis()` saat
halaman dimuat**. Semua plugin lain punya:

| Plugin | Pemanggil saat halaman dimuat |
|---|---|
| alkitab · ayat-terkait · interlinear · kamus · penguat · peta · sejarah | ✅ **ADA** (`DOMContentLoaded`) |
| **bookmark** | ❌ **TIDAK ADA** — hanya lewat `saatDipasang` (tombol Pasang) |

⇒ Tombol muncul **hanya** kalau plugin baru dipasang di sesi itu; sesudah **F5 / buka ulang
aplikasi** (plugin tetap tercatat terpasang) tombol **hilang**.
⚠️ **Pelajaran K55/K47e terulang** — *“`siapkanOtomatis()` WAJIB ADA”*.

**Perbaikan (3 bagian):**

| Bagian | Pelaksanaan |
|---|---|
| **a** | ➕ blok pemanggil di akhir `tampilan.js`: `document.readyState === 'loading'` ⇒ `DOMContentLoaded`, kalau tidak ⇒ langsung (pola sama `plugin/peta/tampilan.js` & `plugin/sejarah/tampilan.js`) |
| **b** | ➕ pendengar **`anodes-pilih-berubah`** di `pasangPengait()` ⇒ `pasangTombolBarKirim()` dipanggil ulang (idempoten — memeriksa `#bk-bookmark` dulu). Ini pengaman kalau bar pilihan digambar ulang |
| **c** | `bersihkan()` sekarang **juga membuang `#bk-bookmark`** (dulu hanya `#baca-bookmark`) |

### 🔎 K93 — KEADAAN SEBELUM (terukur di Chrome)

| Yang diperiksa | Hasil |
|---|---|
| Kartu `.bm-kartu` punya pengait klik | ❌ **TIDAK ADA** |
| `getComputedStyle(kartu).cursor` | ❌ **`auto`** (tidak terlihat bisa diklik) |
| Tombol di dalam kartu | ✅ `📋 Copy` · `✏️ Edit` · `🗑 Hapus` (hanya ini yang jalan) |

⇒ Kartu hanya bisa **dibaca**; untuk melihat ayatnya di Alkitab harus lewat **✏️ Edit**
(mode edit) — itu **bukan** maksud Bapak.

**Perbaikan:**

| Bagian | Pelaksanaan |
|---|---|
| **a** | Klik **kartu** (kecuali tombol — diperiksa `e.target.closest('button')`) ⇒ **`bukaDiAlkitab(b)`** → `bukaRentang()` (K80) ⇒ Alkitab pada kitab/pasal/ayat + **sorot rentang** (kedip 5 dtk lalu sorot tetap) |
| **b** | **🏠 ⇒ kembali ke HALAMAN 🔖 BOOKMARK** — sambungan resmi **`daftarPemulihHalaman('bookmark', pulihDariAlkitab)`** + **`ingatAsalAyat({jenis:'bookmark', gulir})`** (pola sama halaman 📖 Sejarah K56). Alkitab **tidak perlu tahu** halaman bookmark ada |
| **c** | `cursor: pointer` + `↗` di nama (`.bm-kartu-nama::after`) + latar berubah saat disentuh + judul *“Klik untuk membuka … di Alkitab”* |
| **d** | Halaman bookmark **disembunyikan sendiri** sebelum lompat (pola K81b — `pindahKeBaca()` hanya menangani `#app-utama` & `#baca-alkitab`) |

### 📊 BUKTI

| Hal | Hasil |
|---|---|
| K92 | tombol navbar & bar pilihan **ADA** tanpa dipanggil manual · `hidupkan()` 3× tetap **1 tombol** (idempoten) · lepas plugin ⇒ hilang · pasang lagi ⇒ muncul · **17 uji K92 · 0 gagal** |
| K93 | klik kartu ⇒ halaman bookmark tertutup · Alkitab di **Bilangan 6** · ayat **24-25 disorot** (2) · 🏠 ⇒ **halaman Bookmark** (catatan TIDAK tampil) · 🏠 kedua ⇒ catatan · klik 📋 Copy **tidak** membuka Alkitab · **13 uji live + 18 asersi suite K93 · 0 gagal** |
| Penanda versi | bookmark **`v2Nov-a` → `v2Nov-b`** · halaman **`v2Nov-b`** · plugin bookmark **1.1 → 1.3** |
| HP `ANodes-1berkas.html` | **39.230.505 byte (37,41 MB)** |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. 🔴 **`siapkanOtomatis()` WAJIB punya PEMANGGIL SENDIRI saat halaman dimuat.** Menyediakan
   fungsinya saja **tidak cukup** — kalau hanya dipanggil dari `saatDipasang`, fitur hidup
   **hanya di sesi pemasangan** dan **hilang sesudah F5**. Ini **ke-3 kalinya** terulang
   (K47e · K55 · **K92**). **Cara memeriksa:** `grep siapkanOtomatis` di seluruh `plugin/` —
   setiap plugin harus punya `DOMContentLoaded` **atau** `readyState` di berkasnya.
2. 🔴 **Tombol yang hidup di dalam wadah milik plugin LAIN wajib dipasang ulang saat wadah itu
   berubah.** `[🔖 Bookmark]` tinggal di `#bar-kirim` (milik plugin Alkitab) ⇒ dipasang ulang
   lewat event resmi **`anodes-pilih-berubah`**.
3. **“Bisa dibaca” ≠ “bisa diklik”.** Kartu daftar bookmark sudah tampil rapi sejak K81, tetapi
   **tidak punya pengait klik** dan `cursor` = `auto` ⇒ pengguna tidak tahu bisa diklik.
   Selalu periksa **`getComputedStyle(...).cursor`** untuk elemen yang seharusnya bisa diklik.
4. **Klik pada kartu harus MELEWATI tombol di dalamnya** (`closest('button')`) — kalau tidak,
   menekan 📋 Copy / ✏️ Edit / 🗑 Hapus ikut membuka Alkitab.
5. **Halaman yang “menimpa” wajib menyembunyikan DIRINYA SENDIRI** sebelum pindah —
   `pindahKeBaca()` hanya menangani `#app-utama` & `#baca-alkitab` (pelajaran K81b terulang).

**Berkas:** `plugin/bookmark/tampilan.js` · `plugin/bookmark/plugin.js` · `css/app.css` ·
`tools/uji-cepat.js` (**K92-01…17** · **K93-01…18**) · `index.html` · `ANodes-1berkas.html`.

## 0a00d9z. ✅ K91 SELESAI (2 Nov 2026) — 🔍 **REVISI FITUR CARI DI ALKITAB (3 butir)**

> 💬 **Bapak 2 Nov 2026:** *“mau revisi fitur cari di alkitab*
> *1. posisi sedang baca kitab keluaran 1:1 lalu klik cari misal "onesimus" keluar kolose 4:9 ,
> user hanya baca lalu mau kembali ke bacaan sebelumnya keluaran 1:1 .. belum bisa klik 🏠 >
> ke catatan seharusnya kembali ke kitab keluaran 1:1*
> *2. cari misal "onesimus" sekarang harus persis sama .. jika beda omesimus sudah tidak ditemukan
> mungkin user bermaksud onesimus tapi lafal salah misal omesimus.. apa sistem bisa cari beberapa
> alternatif dengan kata mirip seperti list user tinggal cari yg dimaksud*
> *3. history cari bisa banyak dari tanggal lalu mungkin user cari apa yg lalu.. dan history bisa
> dihapus disediakan tombol hapus history..”*

### 🔎 DIUKUR DULU (❌ bukan diduga)

| Hal | Angka / temuan |
|---|---|
| Kosakata unik Alkitab TB | **16.896 kata** (≥4 huruf) · **687.265 kata** total · **31.102 ayat** |
| Bangun indeks kosakata | **226 ms** (sekali, malas) |
| Cari mirip (Damerau-Levenshtein) | **3–30 ms** per kata kueri |
| `onesimus` di data | **2×** · `omesimus` **0×** ⇒ perlu saran |
| Ambang terukur | panjang ≥7 ⇒ jarak **2** · <7 ⇒ jarak **1** |
| Bukti ambang | `omesimus`→`onesimus`(1) · `oneismus`→`onesimus`(1) · `allha`→`allah`(1) · `anugrah`→`anugerah`(1) · `yerusalm`→`yerusalem`(1) · `syalom`→**0** (memang tidak ada padanan) |
| Sebab 🏠 salah | `bukaHalamanCari()` **tidak** mencatat bacaan asal; `gambarHasilCari()` **tidak** menyentuh `posisi`/`asalBacaan` ⇒ klik hasil memanggil `gambarPasal()` biasa ⇒ `asalBacaan` **dibuang** ⇒ 🏠 langsung ke catatan |
| Riwayat cari | ❌ **belum ada** sama sekali (tidak ada kunci `localStorage`) |

### ⚙️ Pelaksanaan (❌ tanpa mesin baru)

| Butir | Pelaksanaan |
|---|---|
| **a** 🏠 balik ke bacaan sebelum cari | **`asalCari`** baru (sejajar `asalBacaan` K80) · `bukaHalamanCari()` mencatat bacaan **hanya kalau sedang membaca** (`!baca.hidden && pasalTampil`) · **`bukaHasilCari()`** memindahkan `asalCari` → `asalBacaan` + `pertahankanAsalBacaan = true` ⇒ 🏠 pertama ke pasal itu, 🏠 kedua ke catatan · `segarkanTombolKembali()` menyebut tujuannya |
| **b** 🔎 saran kata mirip | **`bangunKosakata()`** (Map kata → `{pl,pb}`, malas) · **`jarakKata()`** = **Damerau-Levenshtein** (huruf tertukar = 1 langkah) · **`saranMirip(kata, wilayah)`** maks **8**, urut jarak lalu frekuensi · chip klik = `mulaiCari()` · tampil **hanya saat hasil 0** |
| **c** 🕘 riwayat cari | kunci **`anodes-alkitab-cari-riwayat`** · `bacaRiwayatCari` · `simpanRiwayatCari` · `catatRiwayatCari` (tanpa dobel) · `hapusRiwayatCari` · `labelWaktuRiwayat()` (“hari ini 21:51” · “kemarin” · “Sen 28 Okt” · +tahun kalau beda tahun) · `gambarRiwayatCari(wadah, terbuka)` — **tertutup** saat ada hasil, **terbuka** saat halaman cari kosong · tombol **🗑 Hapus** + `confirm` |
| CSS | `css/app.css` blok **K91b** (`.ay-cari-mirip*`) & **K91c** (`.ay-cari-riwayat*`) — semua `calc(Npx * var(--skala))` |
| Versi | tampilan Alkitab **`v1Nov-a` → `v2Nov-a`** · halaman **`v1Nov-m` → `v2Nov-a`** |

### ✅ Hasil terukur

| Hal | Bukti |
|---|---|
| 🏠 dari hasil cari | Keluaran 1 → cari `omesimus` → chip `onesimus` → klik ⇒ **Kolose 4:9** ⇒ 🏠 ⇒ **Keluaran 1** ⇒ 🏠 ⇒ **catatan** ✅ |
| Judul 🏠 | *“Kembali ke Keluaran 1 (tekan 🏠 lagi untuk kembali ke catatan)”* |
| Saran mirip | `omesimus` ⇒ **onesimus** · `oneismus` ⇒ **onesimus** · `allha` ⇒ **allah** · `anugrah` ⇒ **anugerah** · `onesimus` (sudah benar) ⇒ **0 saran** |
| Batas saran | `kasi` ⇒ maks **8** chip (aturan tersempit — jarak 2 untuk kata pendek = 138 kata) |
| Riwayat | maks **50** · tanpa dobel · label waktu · **🗑 Hapus** ⇒ 0 entri |
| Urutan baca | pesan “tidak ada ayat” **SEBELUM** saran mirip & riwayat |
| Uji | ✅ **33 uji K91 · 0 gagal** di `index.html` **dan** `ANodes-1berkas.html` |
| HP | **39.204.678 byte (37,39 MB)** |

### 🐞 3 CACAT UJI yang ketemu (❌ bukan kode)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | Uji tidak menampilkan halaman baca dulu | `bukaHalamanCari()` tidak mencatat bacaan (syaratnya `!baca.hidden`) ⇒ 5 uji gagal palsu | `T91.bukaHalaman()` dulu (pelajaran K55) |
| 2 | `bukaKetik()` tidak menggambar ulang halaman yang sudah berisi hasil | riwayat yang baru bertambah **tidak terlihat** | halaman cari **kosong** digambar ulang saat dibuka |
| 3 | Uji menuntut chip riwayat **terbuka** | padahal sengaja **tertutup** saat ada hasil (hemat tempat) | uji membuka lewat judul “🕘 Riwayat cari (n)” dulu |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. **“Kembali” punya BANYAK asal** — kamus (K43b) · halaman lain (K56) · bacaan asal (K80) ·
   **bacaan sebelum cari (K91a)**. Setiap jalur masuk baru **wajib** mencatat asalnya sendiri,
   kalau tidak 🏠 akan mendarat di tempat yang salah.
2. **Pencarian mirip WAJIB pakai ambang yang DIUKUR, bukan yang “kelihatan masuk akal”.**
   Jarak 2 untuk kata pendek menghasilkan **138** saran untuk `kasi` — tidak berguna.
3. **Damerau-Levenshtein (bukan Levenshtein biasa)** — salah lafal sering berupa **huruf
   tertukar** (`oneismus`), dan itu harus dihitung **1** langkah, bukan 2.
4. **Indeks kosakata dibangun MALAS** (226 ms sekali) — ❌ jangan dihitung tiap pencarian.
5. **Daftar panjang sebaiknya TERTUTUP saat ada hasil** — riwayat 50 entri akan mendorong
   hasil pencarian jauh ke bawah.

**Berkas:** `plugin/alkitab/tampilan.js` · `css/app.css` · `tools/uji-cepat.js` (**K91-01…K91-31** +
`KUNCI_AMAN`) · `index.html` · `ANodes-1berkas.html` · `rencanakerja.md` (**K91** → papan D) ·
`CHANGELOG.md` · `prompt.md` · `panduan.md`.

## 0a00d9y. ✅ K90h + K88g SELESAI (1 Nov 2026) — 🖊 PENJELASAN BAHASA ASLI: PL 97,1 % · PB 97,9 %

> 💬 **Bapak 1 Nov 2026:** *"berikut supaya PL juga ada .. target saya jam 10 malam selesai"* ·
> *"mana saja.. jam 10 malam selesai.. besok lanjut"* ·
> *"masih ada 1 jam 15 menit .. sebaiknya jangan di apk .. proses saja.. sampai 15 terakhir baru APK"*

### 📊 Hasil terukur

| Hal | Sebelum | Sesudah |
|---|---|---|
| **Kata Ibrani** dijelaskan (PL) | 199 | **306** |
| **Ayat PL** dapat penjelasan | 22.337 (96,2 %) | **22.535 (97,1 %)** |
| Data Ibrani | 2.405,5 KB | **2.712,0 KB** |
| Sidik Ibrani | `ib-23213-199-60bc939c` | **`ib-23213-299-c8e606a0`** |
| **Kata Yunani** dijelaskan (PB) | 20 | **572** |
| **Ayat PB** dapat penjelasan | 3.395 (89,9 %) | **3.697 (97,9 %)** |
| Data Yunani | 273,4 KB | **627,6 KB** |
| Sidik Yunani | `yl-3778-79-29-160df0b6` | **`yl-3778-510-29-700f47ac`** |

### 📦 Hasil build

| Hal | Angka |
|---|---|
| `ANodes-1berkas.html` | **37,21 MB** |
| APK | **32,31 MB** · `versionCode 22` |
| versionCode / versionName | **22** / `2.0.0-webview-k90h` |
| Aset di APK | `assets/anodes.html` = sumber (**byte-identik**) ✅ |
| Build | **1m 16s** (`gradlew clean` + `build-apk.bat`) |
| Uji emulator | **21 dari 21 lulus** (klik NYATA PL + PB) |
| Penanda versi | halaman **v1Nov-k** · Yunani v1Nov-c · Ibrani v1Nov-a · tampilan v1Nov-d |

### ✅ Bukti klik NYATA di APK (emulator Android 34)

| Kitab | Hasil |
|---|---|
| **Kejadian 1:1** (PL) | tombol 🖊 berjudul *"bahasa Ibrani"* · **31 kolom** · **3 blok kata** |
| **Keluaran 20:1** (PL) | kolom *"dari bahasa Ibrani"* · **5 blok** · דָּבָר + אֱלֹהִים |
| **Yohanes 3:16** (PB) | tombol 🖊 berjudul *"bahasa Yunani"* · **36 kolom** · **2 blok kata** |
| **Yohanes 3:14** (PB) | kolom *"dari bahasa Yunani"* · Μωσεύς + ἔρημος · teks **1.085 huruf** |

Tangkapan layar: `artifacts/k90h-apk-pl-ibrani.png` · `artifacts/k90h-apk-pb-yunani.png`

### ⚠️ 5 PELAJARAN (WAJIB dibawa)

1. 🔴 **Filter kata fungsi Yunani harus EKSPLISIT.** Filter berbasis pola definisi Inggris
   masih meloloskan **G2532 καί · G3754 ὅτι · G3361 μή · G1063 γάρ · G3767 οὖν · G2443 ἵνα ·
   G235 ἀλλά · G4012 περί · G1438 ἑαυτοῦ · G2596 κατά · G3844 παρά · G5259 ὑπό · G3303 μέν ·
   G1854 ἔξω · G3568 νῦν**. Perlu **daftar `KATA` eksplisit** + **daftar `BURUK` awalan definisi**.
2. 🔴 **Regex panjang dengan tanda kurung tak seimbang = SyntaxError.** Filter berbasis regex
   besar pernah gagal total karena satu `(` tanpa `)` ⇒ lebih aman **daftar string + `indexOf`**.
3. 🔴 **`ANodesPlugin` API-nya `dipasang()`, ❌ bukan `terpasang()`.** Salah nama ⇒ TypeError
   ⇒ seluruh harness uji mengembalikan **objek kosong** (tampak seperti “tidak ada hasil”).
4. 🔴 **`ANodesAlkitabTampilan` TIDAK punya `bukaAyat()`** — yang ada **`gambarPasal()`** dan
   **`bukaHalaman()`**. Untuk membuka halaman baca dari skrip: panggil **`bukaHalaman()` dulu**,
   baru `gambarPasal()` — kalau tidak, halaman tetap tersembunyi dan tangkapan layar menampilkan catatan.
5. 🔴 **Kelas CSS tombol penjelasan = `.yl-toggle` / `.yl-kolom` / `.yl-blok`** —
   ❌ **bukan** `.il-*` (itu milik interlinear K85).

### 📁 Berkas

`tools/ibrani-penjelasan.json` (**299 entri**) · `tools/yunani-penjelasan.json` (**556 entri**) ·
`plugin/interlinear/data/ibrani.js` (2.712,0 KB) · `plugin/interlinear/data/yunani.js` (627,6 KB) ·
`plugin/interlinear/{ibrani,yunani,tampilan,plugin}.js` · `index.html` · `tools/buat-1-berkas.js` ·
`tools/siapkan-data-{ibrani,yunani}.js` · `android-native/app/build.gradle.kts` ·
`artifacts/APK-INFO.txt`.

## 0a00d9l. ✅ K84 SELESAI (30 Okt 2026) — 🖊 **TAUTAN AYAT DI DALAM TEKS PENGUAT**

> 💬 **Bapak 30 Okt 2026:** *“ada lagi mesti di revisi plugin penguat. ini juga harus di analisa
> untuk ketemui ayat alkitab.. jika ketemu di klik lompat ke alkitab ke ayat / kitab jika klik
> home kembali ke alkitab posisi sebelumnya. arahan ini cukup jelas ?”*

### 🔎 DIUKUR DULU (❌ bukan diduga) — 31.102 ayat penguat diperiksa dengan mesin Alkitab ASLI

| Hal | Angka |
|---|---|
| Ayat penguat diperiksa | **31.102** |
| Ayat penguat **memuat rujukan ayat** | **8.136 (26,2 %)** |
| Total rujukan ditemukan | **10.399** |
| Rata rujukan/ayat (yang punya) | **1,28** |
| Maks rujukan dalam 1 ayat | **6** |
| Sebaran | 1 → **6.180** · 2 → **1.671** · 3 → **266** · 4 → **17** · 5 → **1** · 6 → **1** |
| Contoh nyata | `19.23.1` ⇒ *“…Bandingkan pernyataan yang sama dalam **Mazmur 34:10** dan **Yohanes 10:11**.”* |

**Keadaan 3 permukaan SEBELUM revisi** (diukur di `ANodes-1berkas.html`):

| # | Permukaan | Tanda istilah | Tanda tautan ayat | Pemulih halaman |
|---|---|---|---|---|
| **a** | Halaman 🖊 Pembaca Penguat (K47) | ✅ **152** | ❌ **0** | ❌ belum terdaftar |
| **b** | Kotak 🖊 di halaman baca Alkitab (K54) | ✅ **7** | ❌ **0** | — |
| **c** | Kotak 🖊 di catatan (K45 i) | ✅ (via `hiasAyat`) | ❌ **0** | — |

⇒ **Yang kurang = PINTUNYA belum dibuka** (pola **K56** halaman Sejarah) — ❌ **bukan** mesin baru.

### ⚙️ Pelaksanaan (❌ tanpa mesin baru — memakai jalur resmi yang SUDAH ADA)

| Bagian | Pelaksanaan |
|---|---|
| Blok BARU di `plugin/penguat/tampilan.js` | `JENIS_HAL = 'penguat'` · **`tandaiAyatWadah(wadah)`** (panggil `ANodesAlkitab.tandaiWadahHalaman` + `ANodesAlkitabTampilan.pasangKaitAyatHalaman(wadah,'penguat')`) · **`bersihTandaAyatWadah(wadah)`** · **`pulihDariAlkitab(info)`** (tampilkan lagi halaman penguat + `#pg-isi.scrollTop`) · **`daftarPemulih()`** |
| (a) Halaman Pembaca Penguat | `gambarPasal()` ⇒ `tandaiAyatWadah(isi)` **sesudah** `jalankanPenghias()` |
| (b) Kotak di halaman baca | `saatTombolPenguat()` ⇒ tiap `.pg-komentar.pg-di-baca` ditandai |
| (c) Kotak di catatan | `sakelarKotakCatatan()` ⇒ `tandaiAyatWadah(kotak)` sesudah Kamus menandai |
| Bersih-bersih | `bersihkan()` ⇒ `bersihTandaAyatWadah` untuk halaman penguat + tiap kotak halaman baca |
| Pendaftaran pemulih | `buka()` ⇒ `daftarPemulih()` · `mulai()` ⇒ `if (!daftarPemulih()) setTimeout(daftarPemulih, 300)` |
| CSS | `css/app.css` ⇒ **`#editor .pg-catatan-kotak span.ay-link`** (garis putus biru + `cursor: pointer`) — sebab kotak itu punya `color: #5a4a26` yang **menimpa** warna tautan |
| `plugin/alkitab/tampilan.js` | **`bersihkanKaitHalaman()`** (BARU — buang wadah yang sudah tidak terhubung dari `halamanAsalAyat[]`) · penjaga **wadah di dalam halaman aplikasi** · `bukaAyatDariLink(ref, elemen, index, dariDalamBaca)` |
| Versi | penguat **`v5Okt-e` → `v30Okt-k`** · plugin penguat **1.3 → 1.4** |

### ✅ HASIL TERUKUR (klik NYATA di Chrome — `index.html` & `ANodes-1berkas.html`)

| Hal | Bukti |
|---|---|
| Halaman Pembaca Penguat | **21 tautan** (dulu **0**) · `dotted` · `cursor: pointer` |
| Klik tautan ⇒ Alkitab | ✅ halaman baca terbuka pada ayat tujuan |
| 🏠 ⇒ kembali | ✅ **halaman penguat** + gulir **420 → 420** (persis) |
| Kotak 🖊 di halaman baca (Mazmur 23) | **6 kotak · 7 tautan** |
| Klik dari kotak halaman baca | Mazmur 23 → **Mazmur 34** · 🏠 ⇒ **Mazmur 23** (❌ bukan halaman penguat) |
| Kotak 🖊 di catatan | **2 tautan** · `dotted` · `pointer` |
| Klik dari kotak catatan | ⇒ halaman baca · 🏠 ⇒ **CATATAN** |
| Lepas plugin | kotak & tombol **hilang** · **isi catatan UTUH** · halaman penguat ditutup · Alkitab **tetap terpasang** |
| Uji | ✅ **22 uji K84 · 0 gagal** (K84-01…K84-22) |
| HP `ANodes-1berkas.html` | **28.399.057 byte (27,71 MB)** |
| APK | **±40,1 MB** · aset **byte-identik** |
| Build | **26 detik** |

### 🐞 2 CACAT NYATA yang ketemu saat menguji (jangan diulang)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | **`**1,28**/ayat` di dalam komentar blok** — teks `*/` **menutup komentar lebih awal** | **SyntaxError** ⇒ `ANodesPenguatTampilan` **undefined** ⇒ **seluruh plugin penguat mati** (halaman tidak bisa dibuka) | tulis “**1,28** per ayat” — ⚠️ **❌ jangan pernah menulis `*/` di dalam komentar blok** |
| 2 | **Wadah di dalam halaman aplikasi didaftarkan sebagai “halaman asal”** | klik tautan di kotak penguat **Mazmur 23** ⇒ 🏠 membuka **HALAMAN PENGUAT**, bukan Mazmur 23 | `pasangKaitAyatHalaman()` **melewati** pendaftaran bila wadah berada di dalam `#baca-alkitab` / `#app-utama` · `bukaAyatDariLink()` menerima penanda **`dariDalamBaca`** dari **pemanggil** |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. **`*/` di dalam komentar blok = SyntaxError.** Teks seperti `**1,28**/ayat` atau `**n**/m`
   **menutup komentar lebih awal** ⇒ seluruh berkas gagal dimuat ⇒ **plugin mati tanpa pesan**.
   Selalu `node --check` berkas sesudah menyunting komentar.
2. **“Halaman asal” ❌ jangan didaftarkan untuk wadah yang berada DI DALAM halaman aplikasi.**
   Kalau wadahnya di dalam `#baca-alkitab` atau `#app-utama`, jalur bawaan `kembali()` sudah benar
   (`asalBacaan` K80 untuk halaman baca · `pulihPosisi()` untuk catatan).
3. **Penanda “dari dalam halaman baca” WAJIB datang dari PEMANGGIL, ❌ jangan ditebak dari
   `baca.hidden`.** Terukur: klik dari **kotak penguat catatan** ikut terbaca “dari halaman baca”
   (halaman baca memang masih tersembunyi, tetapi `posisi` masih menyimpan bacaan lama)
   ⇒ 🏠 melompat ke pasal lama, bukan kembali ke catatan.
4. **Uji tampilan WAJIB `getComputedStyle` + di wadah tempat revisi** (pelajaran K56c) —
   di sini dipakai untuk membuktikan tautan di **kotak catatan** benar-benar terlihat
   (kotak itu punya `color` sendiri yang menimpa warna tautan).
5. **Uji yang mengubah halaman harus MENUTUP halaman lain lebih dulu.** `bukaAyatDariLink()`
   hanya menyembunyikan `#app-utama` (pola `pindahKeBaca()`) ⇒ kalau dipanggil **langsung**
   (bukan lewat klik tautan), halaman penguat tetap tampil ⇒ **gagal palsu**.
6. **`textContent` memuat isi hiasan.** Uji “isi catatan utuh” wajib **membuang kotak & tombol
   hiasan dulu**, kalau tidak emoji 🖊 + isi penguat ikut terhitung ⇒ **gagal palsu**.
7. **Suite penuh (`tools/uji-cepat.js`) > 120 detik** ⇒ untuk revisi kecil pakai **harness pendek
   `page.evaluate`** (aturan kecepatan). ⚠️ Suite yang **timeout** tetap berjalan di latar dan
   **merusak keadaan** uji berikutnya — muat ulang halaman dulu.

**Berkas:** `plugin/penguat/tampilan.js` · `plugin/alkitab/tampilan.js` · `css/app.css` ·
`plugin/penguat/plugin.js` · `tools/uji-cepat.js` (**K84-01…K84-22**) · `index.html` ·
`rencanakerja.md` · `agents.md` · `prompt.md` · `CHANGELOG.md` · `panduan.md` ·
`artifacts/APK-INFO.txt`.

## 0a00d9k. ✅ K83 SELESAI TOTAL batch 4+5+6 (30 Okt 2026) — 📚 **KAMUS NAMA: 1.154 → 2.978 ENTRI**

> 💬 **Bapak:** *“selanjutnya butuh berapa lama proses ?”* ⇒ saya **ukur dulu** sisa pekerjaan dari data
> (❌ bukan menebak): `tools/kamus-nama-calon.json` **2.801 calon** · `tools/kamus-nama.json`
> **762 entri** sudah masuk ⇒ sisa **2.048** (batch 4 = 825 · batch 5 = 1.205).
> **⏱️ Perkiraan yang saya sampaikan:** batch 4 **±60–75 menit** · batch 4+5 **±2,5–3 jam**.
> ✅ **Bapak memilih: `batch4dan5`** + **`arti = sama seperti batch 3`** (gaya ±92 huruf, 1–3 kalimat,
> “Ada dua tokoh. (1)… (2)…” untuk nama kembar).

### 🔎 CARA KERJA (yang membuat arti TIDAK menebak)

| Langkah | Pelaksanaan |
|---|---|
| **1. Konteks ayat nyata** | `tools/_konteks-nama.js` (SEMENTARA) membaca `plugin/alkitab/data/alkitab-tb.js` lewat `vm.createContext` → untuk **tiap** calon diambil **2 ayat** yang benar-benar memuat nama itu (regex `(^\|[^A-Za-z])NAMA($\|[^A-Za-z])`) |
| **2. Saringan calon** | dibuang: bentuk kata kerja **`Kau-`/`Ku-`** (mis. `Kaubuat`, `Kujanjikan`) · akhiran **`-pun`/`-lah`** (`Israelpun`, `Dialah`) · kata gabung/camelCase (`TUHANmemberikan`) · kata ganti & kata umum (`Penciptanya`, `Satan`, `Rabi`, `Tengkorak`) |
| **3. Tulis arti** | dari ayat konteks itu — ❌ bukan dari ingatan. Nama kembar ditulis **“Ada dua tokoh. (1)… (2)…”** |
| **4. Gabung + periksa** | `tools/_gabung-batch.js` (SEMENTARA) memeriksa: nama dobel · nama **di luar** daftar calon · arti kosong ⇒ **0 masalah** baru ditulis |
| **5. Bangun data** | `node tools/siapkan-data-kamus.js` → `plugin/kamus/data/kamus.js` |

### 📊 HASIL TERUKUR

| Hal | Sebelum | Sesudah |
|---|---|---|
| `tools/kamus-nama.json` | 762 entri | **2.566 entri** (+754 batch 4 · +1.050 batch 5) |
| Entri kamus gabungan | 1.154 | **2.978** |
| Tulisan siap deteksi | 1.207 | **3.142** |
| Ukuran data | 246,4 KB | **491,5 KB** |
| Plugin kamus | versi 1.3 · ±246 KB | **versi 1.4 · ±492 KB** |
| Penanda versi | `v30Okt-h` | **`v30Okt-j`** |
| HP `ANodes-1berkas.html` | ±26,81 MB | **28.350.319 byte (27,69 MB)** |
| APK | ±38,2 MB | **40.117.616 byte (38,3 MB)** · SHA-256 `864FEF91D3B16DE18E7290443B156D724481D632C53E3A3F9EC60791139F60B7` · aset **byte-identik** · build **19s** |

**✅ BUKTI DI CHROME NYATA (`ANodes-1berkas.html`):** `ANodesKamus.jumlahIstilah()` = **2.978** ·
`jumlahTulisan()` = **3.142** · `ANodesKamusTampilan.versi()` = **`v30Okt-j`** ·
plugin **1.4** · angka kartu **2.978 / 3.142** · penanda halaman **`v30Okt-j`** ·
**20 nama uji** (Berotai · Sobakh · Yitra · Baal-Salisa · Asyhur · Netaim · Mirma · Obil · Hodewa ·
Sargon · Tiberius · Adria · Haarabim · Kezia · Harmagedon · Yemima · Bartimeus · Teofilus · Febe ·
Nimfa) ⇒ **0 gagal** (semua punya arti).
**Uji klik nyata:** catatan `“Sobakh berperang melawan Daud. Yitra ayah Amasa. Berotai kota
Hadadezer.”` ⇒ **6 tanda** (`Sobakh · Daud · Yitra · Amasa · Berotai · Hadadezer`) · klik **Sobakh**
⇒ halaman istilah terbuka · keterangan **470 huruf**.

### 🐞 CACAT DI UJI SAYA SENDIRI (❌ bukan kode)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | Memanggil `ANodesEditor.tandaiSekarang()` | fungsi itu **tidak ada** (yang ada `segarkanTanda()`) ⇒ **0 tanda** ⇒ 4 uji **gagal palsu** | pakai **`ANodesEditor.segarkanTanda()`** |
| 2 | Menunggu 900 ms | penandaan berjalan **bertahap** (`tandaiSemuaTanda` memanggil diri sendiri tiap 400 ms) ⇒ belum selesai | tunggu **1.600 ms** |
| 3 | Salah tulis nama entri: `Haaarabim` (3× “a”) | pemeriksa “BUKAN calon” menangkapnya ⇒ **1 entri hilang** | dibetulkan jadi **`Haarabim`** |
| 4 | `Baal-Salisa` terlewat dari bagian 4 | jumlah bagian **89** vs potongan **90** | ditambahkan |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. **Ukur sisa pekerjaan dari DATA, bukan dari perkiraan.** Angka “2.048 sisa” datang dari
   `calon − sudah ada`, dan itulah yang dipakai menyusun perkiraan waktu untuk Bapak.
2. **Arti nama wajib dari AYAT NYATA.** Tanpa konteks ayat, arti mudah salah (mis. `Age` bukan
   “usia” tetapi nama ayah Sama orang Harari; `Sia` bukan kata “sia-sia” tetapi kepala kaum).
3. **Saringan bentuk kata penting.** Tanpa saringan `Kau-`/`Ku-`/`-pun`/`-lah`, kamus akan penuh
   kata kerja & kata ganti — bukan nama.
4. **Pemeriksa “BUKAN calon” menyelamatkan data.** Ia menangkap salah tulis nama (`Haaarabim`)
   yang kalau lolos akan menjadi entri **mati** (tidak pernah cocok dengan teks Alkitab).
5. **`segarkanTanda()` — bukan `tandaiSekarang()`.** Nama fungsi di `ANodesEditor` harus
   **dibaca dari kode**, ❌ jangan ditebak (pelajaran berulang).

**📦 BERKAS:** `tools/kamus-nama.json` (**2.586 entri**) · `plugin/kamus/data/kamus.js` (hasil alat) ·
`plugin/kamus/plugin.js` (versi **1.4** · angka **2.978 / 3.142** · ukuran **±492 KB**) ·
`plugin/kamus/tampilan.js` (`VERSI` → **`v30Okt-j`**) · `index.html` (`#status-tahap` → **`v30Okt-j`**) ·
`tools/uji-cepat.js` (**K42a-05/06 · K57-05 · K83-02/03/04/15/16/17** disesuaikan ke angka baru) ·
`rencanakerja.md` (papan order + baris **D. SELESAI**).

## 0a00d9j. ✅ K83 SELESAI batch 1+2+3 (30 Okt 2026) — 📚 **KAMUS NAMA ORANG / TEMPAT / ISTILAH + KATA GANTI**

> 💬 **Bapak 30 Okt 2026:** *“dari seluruh 66 kitab dalam alkitab.. km analisa dan kumpulkan dan
> temukan nama2 orang tempat atau istilah (bukan bahasa hari2) dan carikan arti yg jelas
> menerangkan.. mau lengkapi kamus istilah terlalu sedikit.. setelah ini di alkitab juga ada link
> teks yg mengandung kamus istilah.. user baca bisa langsung paham walau nama orang, lokasi atau
> istilah2 bukan hari2 .. arahan ini cukup jelas ?”*
> ➕ *“mungkin sekalian kata Aku, Dia sedang menerangkan siapa pun boleh dimasuk .. karena termasuk
> sulit dimengerti”*
> ➕ *“saya ingin lengkap.. saya yakin tidak semua orang klik link.. dia klik jika ingin tau..
> mungkin hanya di awal2.. tapi kedepannya dia klik jika ingin tau. karena masih sore.. bisa
> dimulai dari yg besar.. nanti semakin ukuran yg lebih kecil mungkin harus beberapa hari prosesnya”*

### ✅ Keputusan Bapak

| # | Hal | Jawaban |
|---|---|---|
| 1 | Cakupan | ✅ **LENGKAP** — semua nama, ❌ bukan sebagian |
| 2 | Urutan | ✅ **mulai dari kelompok TERBESAR** (≥100×), kelompok kecil menyusul beberapa hari |
| 3 | Kata ganti | ✅ **IKUT** (Aku · Dia · Engkau · Ia · Kamu) — *“termasuk sulit dimengerti”* |

### 🔎 DIUKUR DULU (❌ bukan diduga) — 4 putaran pengukuran

| Putaran | Saringan | Hasil |
|---|---|---|
| 1 | kata berhuruf besar, **bukan awal kalimat**, ≥3 huruf | 3.417 kata · **3.313 belum di kamus** |
| 2 | **rasio huruf kecil/besar ≤ 0,05** | 2.824 calon |
| 3 | saringan bentuk posesif — ❌ **SALAH** (membuang nama sah) | — |
| 4 | **diperbaiki:** buang hanya bila **bentuk dasar** ada di `DASAR_UMUM` | ✅ **2.801 calon** |

### 📐 ATURAN TERUKUR (❌ jangan diubah tanpa mengukur ulang)

| Aturan | Bukti |
|---|---|
| **Nama asli hampir tidak pernah muncul huruf kecil** | `Daud` **1098 besar / 0 kecil** (rasio 0) vs `Besar` 69 besar / **835 kecil** (rasio 12,1) |
| Saringan `rasio ≤ 0,05` | memisahkan nama dari kata umum dengan bersih |
| Bentuk posesif (`-ku`/`-mu`/`-nya`/`-lah`/`-pun`) | dibuang **hanya bila bentuk dasarnya** kata umum |
| Awal kalimat bukan bukti | kata berhuruf besar di posisi 0 kalimat dilewati |
| Panjang minimum | ≥3 huruf |

### 📊 SEBARAN 2.801 CALON NAMA

| Kelompok | Jumlah | Status |
|---|---|---|
| **≥100×** | **31** | ✅ **SELESAI (batch 1)** |
| **20–99×** | **177** | ✅ **SELESAI (batch 2 — 173 ditulis, 4 dibuang)** |
| **5–19×** | **563** | ✅ **SELESAI (batch 3 — 549 ditulis, 14 dibuang)** |
| 2–4× | 825 | ⬜ batch 4 |
| 1× | 1.205 | ⬜ batch 5 (opsional) |
| **≥2× (kerja inti)** | **1.596** | — |

### ⚙️ Pelaksanaan (❌ tanpa mesin baru)

| Bagian | Pelaksanaan |
|---|---|
| Sumber baru | **`tools/kamus-nama.json`** — **762 entri** (40 batch 1 + 173 batch 2 + 549 batch 3) |
| Sumber lama dipindah | `tools/kamus-utama.json` (340) + `tools/kamus-tambahan.json` (69) — **dari `backups/rencana-kamus-20260917-211524/`** karena folder `C:\data\bible\` **sudah tidak ada** |
| Alat | `tools/siapkan-data-kamus.js` — tambah `SUMBER_NAMA` + `masukkan(daftarNama, true)` sebagai langkah gabung **terakhir** (sumber baru **menang** bila nama sama) |
| Hasil | `plugin/kamus/data/kamus.js` — **1.154 entri · 1.207 tulisan · 246,4 KB** |
| Keterangan plugin | `plugin/kamus/plugin.js` — versi **1.1 → 1.2** · angka **432/487 → 605/659** · ukuran **146 → 176 KB** · ringkas & fitur diperbarui |

### 🐞 CACAT NYATA yang ketemu & diperbaiki (jangan diulang)

> **Sakelar K70 (ON/OFF penandaan CATATAN, bawaan OFF) ikut mematikan penandaan di HALAMAN PLUGIN.**
> Terukur: **0 tanda** istilah di halaman baca Alkitab (Yohanes 3) padahal kamus siap & plugin
> terpasang. Padahal K70 sendiri menyatakan: *“Halaman plugin (Alkitab · Peta · Kamus · Penguat ·
> Sejarah) ❌ TIDAK ikut mati — yang berhenti HANYA penandaan di catatan.”*

| Berkas | Sebelum | Sesudah |
|---|---|---|
| `plugin/kamus/tampilan.js → bisaTandai()` | membaca sakelar **tanpa memeriksa wadah** | **`bisaTandai(wadah)`** — sakelar hanya bila wadahnya `#editor` |
| `plugin/alkitab/alkitab.js → aktif()` | idem | **`aktif(wadah)`** — idem |
| Pemanggil | `bisaTandai()` / `aktif()` | `bisaTandai(isiBaca)` · `bisaTandai(isi)` · `bisaTandai(wadah)` · `bisaTandai(el)` |
| `bersihkanTanda()` | hanya `#editor` · `#baca-isi` · `#pg-isi` | ➕ **`#sj-isi`** (halaman Sejarah) |

### 🐞 CACAT #2 (batch 2) — KATA GANTI HURUF KECIL IKUT DITANDAI

> Kamus nama menambahkan kata ganti (`Aku` · `Dia` · `Engkau` · `Kamu` · `Ialah` …). Karena
> pengenal kata memakai regex **tanpa beda huruf besar/kecil** (`gi`), bentuk **huruf kecil**
> ikut ditandai — padahal itu kata biasa: *“anak orang ini **ialah** Yoram”* ·
> *“**aku** mengasihi **engkau**”*. Terukur **17 tanda dalam 1 ayat**.

| Aturan | Bukti ukur (seluruh 31.102 ayat) |
|---|---|
| **`WAJIB_BESAR`** = daftar sempit **10 kata ganti** (`aku` · `dia` · `engkau` · `kamu` · `ia` · `akulah` · `dialah` · `engkaulah` · `kamulah` · `ialah`) — hanya ditandai bila **berawalan huruf besar** | tanda **72.875 → 56.154** (−16.721 · **−23 %**) · ayat bertanda **25.287 → 22.551** · maks/ayat **17 → 15** · **0 entri hilang** |

### 📊 HASIL TERUKUR (akhir batch 2)

| Hal | Kamus LAMA (392) | Kamus BARU (605) | Selisih |
|---|---|---|---|
| Ayat bertanda | 16.943 (54,5 %) | **23.243 (74,7 %)** | **+6.300** |
| Total tanda | 32.173 | **61.534** | **+29.361 (+91 %)** |
| Rata tanda/ayat | 1,90 | **2,65** | +0,75 |
| Maks tanda/ayat | 13 | **15** | +2 |
| Entri muncul | 265 / 392 | **1.024 / 1.154** | +759 |
| Ukuran data | 135 KB | **246,4 KB** | +111,4 KB |

| Hal | Angka |
|---|---|
| Kamus | **392 → 1.154 entri** · **437 → 1.207 tulisan** · **135 → 246,4 KB** |
| **Halaman Alkitab (Yohanes 3)** | ✅ **76 tanda** (dulu **0**) |
| **Halaman Sejarah** | ✅ **244 tanda** |
| **Halaman Penguat** | ✅ **62 tanda** |
| **Catatan saat sakelar OFF** | ✅ **0 tanda** (tetap benar) |
| **Catatan saat sakelar ON** | ✅ **4 tanda** |
| Uji | ✅ **28 uji K83 · 0 gagal** (K83-01…K83-28) di `index.html` **dan** `ANodes-1berkas.html` |
| Suite penuh | **972 uji · 12 gagal = baseline lama** (lingkungan headless) ⇒ **0 regresi baru** |
| Penanda versi | **`v30Okt-g` → `v30Okt-h`** |
| HP | **±26,81 MB** · lihat `artifacts/APK-INFO.txt` |
| APK | **±38,2 MB** · SHA-256: lihat `artifacts/APK-INFO.txt` · `versionCode 12` / `2.0.0-webview-k83c` · aset **byte-identik** · build **40s** |

### 📦 Berkas

`tools/kamus-nama.json` (BARU — 762 entri) · `tools/kamus-utama.json` · `tools/kamus-tambahan.json` ·
`tools/siapkan-data-kamus.js` · `plugin/kamus/{kamus,tampilan,plugin}.js` ·
`plugin/alkitab/{alkitab,tampilan}.js` · `plugin/kamus/data/kamus.js` · `index.html` ·
`tools/uji-cepat.js` (**K83-01…K83-28**) · **`tools/uji-chrome.js` (BARU — menjalankan uji di
Chrome nyata, headless)** · `android-native/app/build.gradle.kts`.

### ⚠️ PELAJARAN (WAJIB dibawa)

1. **Sakelar yang berlaku untuk SATU wadah wajib memeriksa wadahnya.** Sakelar K70 dibuat untuk
   **catatan**; membacanya tanpa memeriksa wadah membuat **halaman plugin ikut mati** — dan
   cacatnya **tidak terlihat** di catatan (di sana memang seharusnya mati).
2. **Ukur dulu sebelum memutuskan aturan.** Saringan “bentuk posesif” versi pertama **salah** —
   membuang nama sah. Yang benar: periksa **bentuk dasarnya** (`DASAR_UMUM`).
3. **Uji lama bisa gagal palsu karena data bertambah.** K52-03 mencari tanda **pertama** di
   Yos 1:8 — sejak kamus memuat kata ganti, tanda pertama jadi “engkau”. Uji diperbaiki agar
   mencari kata **“Taurat”** (yang memang diuji), ❌ bukan urutannya.
4. **Folder `C:\data\bible\` sudah TIDAK ADA** ⇒ sumber kamus dipindah ke `tools/` supaya
   saluran pembuatan data **berdiri sendiri** di dalam ANodes.
5. **Uji di Chrome profil baru ⇒ plugin BELUM terpasang.** Harness wajib memasang plugin dulu
   (`ANodesPlugin.pasang(...)`) dan menunggu ±2,5 detik sebelum menguji.
6. **Menambah entri kata ganti ⇒ WAJIB memeriksa huruf besar/kecil.** Pengenal kata memakai
   regex `gi` (tanpa beda huruf) — bagus untuk nama (`daud` = `Daud`), tetapi **buruk untuk kata
   ganti** yang bentuk huruf kecilnya adalah kata biasa. Aturan `WAJIB_BESAR` menyelesaikannya
   dengan **daftar sempit**, ❌ bukan aturan umum.
7. **Harness ukur harus setia pada mesin asli.** Versi pertama saya memakai flag `g` (bukan `gi`)
   ⇒ hasil **36.102 tanda** padahal yang benar **72.875**. Selalu **bandingkan** hasil harness
   dengan mesin asli (`plugin/kamus/kamus.js`) sebelum memutuskan aturan.
8. **Uji lama yang menyebut ANGKA data wajib ikut diperbarui** — K42a-05 (`392`), K57-05 (`392`),
   K80-04 (`v30Okt-b`) gagal karena data/versi berubah, **bukan** karena kode rusak.
9. **`tools/uji-chrome.js` (BARU)** — menjalankan `tools/uji-cepat.js` di Chrome headless nyata
   dan mencetak ringkasan. Pakai: `node tools/uji-chrome.js --blok K83` atau tanpa `--blok`
   untuk suite penuh. ⚠️ `--blok` hanya **menyaring laporan**; seluruh langkah tetap jalan.

### ⏭️ SISA BATCH (menunggu perintah)

| Batch | Kelompok | Jumlah |
|---|---|---|
| 3 | 5–19× | 563 | ✅ **SELESAI** |
| 4 | 2–4× | 825 |
| 5 | 1× | 1.205 (opsional) |

Daftar kerja lengkap: **`tools/kamus-nama-calon.json`** (2.801 calon, urut `besar` menurun).

---

## 0a00d9i. ✅ K82 SELESAI (30 Okt 2026) — 🔀 **DUA JALUR DI BAR PILIHAN AYAT**

> 💬 **Bapak 30 Okt 2026:** *“bookmark dengan panah di pasted image ... karena tidak menemukan
> cara bookmark .. dugaan belum ada cara book ... jadi di posisi alkitab pada saat klik ayat ada
> **2 jalur** satu copy ke catatan dan ke dua masuk ke pages booking .. apa ini cukup jelas
> maksudnya ?”*

### ✅ Keputusan Bapak

| # | Pertanyaan | Jawaban |
|---|---|---|
| 1 | Setelah `[🔖 Bookmark]` ditekan, mau ke mana? | ✅ **B — langsung PINDAH ke halaman 🔖 Bookmark** |
| 2 | Tombol 📌 di navbar diapakan? | ✅ **A — jadi PINTU ke halaman daftar bookmark** |
| ➕ | Ikon | ✅ **📌 DIGANTI 🔖** — *“icon 📌 boleh diganti karena ini sudah dipakai peta”* |

### 📐 Bentuk yang jadi

```text
HALAMAN BACA ALKITAB — Matius 4
[🏠] [Matius ▾] [📋 PILIH] [🔍 Cari] [📤] [🖊] [🔖]      ← 🔖 = PINTU ke halaman bookmark
 4  Tetapi Yesus menjawab: "Ada tertulis: …"        🔖   ← tanda ayat sudah dibookmark
 5  Kemudian Iblis membawa-Nya ke Kota Suci …       🔖
 6  lalu berkata kepada-Nya: "Jika Engkau Anak …"   🔖
      │ klik angka 4, 5, 6
      ▼
 BAR PILIHAN AYAT (K20) — sekarang DUA JALUR TERLIHAT BERSAMAAN
 [Mat 4:4-6] [💬 Kalimat] [Matius 4:4-6] [📋 Simpan] [🔖 Bookmark] [✕]
                                              │            │
                                        ke CATATAN   ke HALAMAN 🔖
                                                          │
                                                          ▼
                                              HALAMAN 🔖 BOOKMARK (halaman ke-9)
```

### ⚙️ Pelaksanaan (❌ tanpa mesin baru)

| Bagian | Pelaksanaan |
|---|---|
| Tombol baru | **`#bk-bookmark`** di `#bar-kirim` — dipasang `pasangTombolBarKirim()` (idempoten, ditaruh **sebelum ✕**) |
| Fungsi | **`simpanDariPilihan()`** — baca `ANodesAlkitabTampilan.pilihan` → simpan → `batalPilih()` → **`bukaHalaman()`** |
| **LOMPAT ⇒ terpisah** | **`kelompokBerurutan([24,25,26,28])` ⇒ `[[24,25,26],[28]]`** — satu kelompok = satu bookmark |
| Tombol navbar | `#baca-bookmark` sekarang **`bukaHalaman()`** (❌ bukan `sakelarBar()`) · judul **“Buka halaman Bookmark ayat”** |
| Ikon | **📌 → 🔖** di seluruh plugin (tombol · tanda ayat · chip · kepala halaman · keterangan plugin) |
| CSS | `.bar-kirim .bk-bookmark` (latar krem-oranye) · ≤430px kata “Bookmark” disembunyikan (ikon tetap) |
| Aman | `sakelarBar()` **tetap ada** — dipakai MODE EDIT |

### 📊 HASIL TERUKUR

| Hal | Bukti |
|---|---|
| Dua jalur terlihat | ✅ `["💬 Kalimat","Matius 4:4-6","📋 Simpan","🔖 Bookmark","✕"]` |
| Tekan `[🔖 Bookmark]` | ✅ 1 bookmark tersimpan · **langsung pindah** ke halaman bookmark |
| Pilihan dikosongkan | ✅ `[]` · bar pilihan **menutup sendiri** |
| **LOMPAT 24 & 26** | ✅ **2 bookmark** (`24-24` dan `26-26`) |
| Tombol navbar 🔖 | ✅ **membuka halaman** · ❌ **tidak** membuka bar tandai |
| Tanda ayat | ✅ `["🔖","🔖"]` |
| Tanpa pilihan | ✅ **tidak menyimpan** apa pun |
| **344 px (Z Fold tutup)** | ✅ `lebarBar 344 = lebarIsi 344` — **tidak meluber** · label kata disembunyikan |
| Uji | ✅ **94 uji (K81 64 + K82 30) · 0 gagal** di `index.html` |
| Penanda versi | **`v30Okt-d` → `v30Okt-e`** |
| HP | `ANodes-1berkas.html` **27.939.523 byte (27,94 MB)** · SHA-256 `1D96C0F8…7931` |
| **APK WebView** | **39.901.809 byte (38,0 MB)** · SHA-256 `65A5CE54…DB6D` · `versionCode 9` / `2.0.0-webview-k82` · aset **byte-identik** |

### ⚠️ PELAJARAN

1. 🔴 **Fitur yang “sudah ada” bisa tetap tidak ditemukan pengguna.** Tombol 📌 sudah ada sejak
   K81, tetapi **ikon saja tanpa tulisan** + fungsinya baru terlihat setelah ditekan ⇒ Bapak
   menyimpulkan fiturnya belum ada. **Dua jalur harus TERLIHAT BERSAMAAN di tempat keputusan
   diambil** (bar pilihan ayat), ❌ bukan disembunyikan di navbar.
2. **Ikon bisa bentrok makna.** 📌 sudah dipakai untuk **peta** ⇒ pakai **🔖** untuk bookmark.
   Sebelum memilih ikon, periksa dulu ikon apa yang sudah dipakai plugin lain.
3. **Aturan “lompat ⇒ terpisah” wajib dipertahankan di jalur baru.** `kelompokBerurutan()`
   memastikan `[24,25,26,28]` menjadi **dua** bookmark, bukan satu rentang palsu 24-28.
4. **Ukuran menu tetap** (K71) — tombol baru memakai angka px, dan di ≤430px **kata** yang
   disembunyikan (ikon tetap), sehingga bar tetap **1 baris** di 344 px.

**Berkas:** `plugin/bookmark/tampilan.js` · `plugin/bookmark/plugin.js` · `plugin/bookmark/bookmark.js` ·
`index.html` · `css/app.css` · `tools/uji-cepat.js` (**K82-01…K82-30**) ·
💾 `backups/k82-dua-jalur-20261030/`.

## 0a00d9h. ✅ K81 SELESAI (30 Okt 2026) — 📌 **PLUGIN BOOKMARK AYAT**

> 💬 **Bapak 30 Okt 2026:** *“perlu plugin tambahan .. **bookmark ayat alkitab**.. jika di aktifkan
> bookmark .. di alkitab tambahan tombol bookmark ketika user baca dan di klik ayat yg mau dibookmark
> bisa dari ayat - ayat bisa dari pasal .. ayat ... sampai dengan pasal .. ayat tergantung user klik
> ayat mana saja.. **tidak bisa lompat** jika mau dari .. sampai ..... **jika lompat terpisah
> bookmarknya** ... setelah bookmark hasilnya ada **pages di bookmark daftar ayat2 yg dibookmark**
> user user bisa **edit/hapus** .. user klik edit > sistem ke alkitab dan diposisi ayat yg mau diedit ..
> klik ayat lain tambah **tidak bisa lompat harus satu seleksi**.. jika user klik kembali ke ayat yg
> sudah diklik artinya **hapus** jadi edit ini juga bisa berfungsi hapus dengan cara klik ulang ayat
> yg sudah diklik.. jadi selama edit **area edit harus ada stabilo sistem** sampai selesai prosesnya”*

### ✅ Keputusan Bapak (5 pertanyaan + 2 tambahan)

| # | Pertanyaan | Jawaban |
|---|---|---|
| 1 | Bookmark lompat (24 lalu 26) | ✅ **B. DUA bookmark terpisah** |
| 2 | Letak tombol 📌 | ✅ **A. hanya di halaman baca Alkitab** |
| 3 | Daftar bookmark | ✅ **A. halaman sendiri** |
| 4 | Catatan per bookmark | ✅ **A. satu baris catatan** |
| 5 | Ikut sinkron K77? | ✅ **A. Ya, ikut disinkronkan** |
| ➕1 | Ayat yang sudah dibookmark | ✅ **diberi tanda** · boleh dibook **ulang** untuk topik lain **tanpa bertanya** |
| ➕2 | Copy ke catatan | ✅ **diberi tombol Copy** untuk ditempel ke catatan |

### 📐 Bentuk yang jadi

```text
HALAMAN BACA ALKITAB — Bilangan 6
[🏠] [Bilangan ▾] [📋 PILIH] [🔍 Cari] [📤] [🖊] [📌]     ← tombol 📌 BARU (ujung baris 1)
 24  TUHAN memberkati engkau dan melindungi engkau;   📌   ← tanda ayat SUDAH dibookmark
 25  TUHAN menyinari engkau dengan wajah-Nya …         📌
 26  TUHAN menghadapkan wajah-Nya kepadamu …           📌
      │ klik angka 24, 25, 26  ⇒ pilihan [24,25,26]
      ▼
 BAR BOOKMARK:  [📌 Bil 6:24-26]  [💾 Simpan]  [✕]
      │ klik angka 26 lagi (LOMPAT)  ⇒ pilihan baru [26]
      │ ⇒ bookmark “24” TERSIMPAN SENDIRI (terpisah)
      ▼
 HALAMAN 📌 BOOKMARK (halaman ke-9)
 ┌──────────────────────────────────────────────────────┐
 │ [🏠] 📌 Bookmark Ayat — 2 bookmark                   │
 │ ┌──────────────────────────────────────────────────┐ │
 │ │ 📌 Bilangan 6:24-26                              │ │
 │ │ 24 TUHAN memberkati engkau dan melindungi…       │ │
 │ │ 📝 topik: berkat                                 │ │
 │ │ [📋 Copy] [✏️ Edit] [🗑 Hapus]                    │ │
 │ └──────────────────────────────────────────────────┘ │
 └──────────────────────────────────────────────────────┘
      │ [✏️ Edit]  ⇒ pindah ke Alkitab + ayat DISOROT + STABILO
      ▼
 klik 25 ⇒ TAMBAH ([24,25]) · klik ulang 25 ⇒ HAPUS ([24])
 [💾 Simpan] ⇒ jadi 24-26 · jumlah tetap 2 · kembali ke halaman bookmark
```

### ⚙️ Pelaksanaan (❌ tanpa mesin baru)

| Bagian | Pelaksanaan |
|---|---|
| Berkas BARU | **`plugin/bookmark/bookmark.js`** (mesin · 8.075 byte) · **`plugin/bookmark/plugin.js`** (keterangan · 3.316 byte) · **`plugin/bookmark/tampilan.js`** (tampilan · 25.874 byte) |
| Simpanan | localStorage **`anodes-bookmark-v1`** — `{daftar:[{id,kitab,pasal,ayat[],catatan,dibuat,diubah}]}` |
| Tombol 📌 | kontrak **`tombol[]`** milik plugin Alkitab (pola sama 📤 & 🖊) ⇒ Alkitab **tidak tahu** plugin Bookmark ada |
| Tanda 📌 di ayat | sambungan resmi **`tambahPenghias()` / `jalankanPenghias()`** |
| Bar bookmark | `#bar-bookmark` di dalam `#baca-alkitab` (setelah `#bar-kirim`) — pola sama bar kirim K20 |
| Halaman | **`#bookmark-halaman`** = halaman ke-**9**, anak `body` (wajib — pelajaran K8) |
| Copy ke catatan | jalur **K20** yang sudah ada: `ANodesEditor.terimaPaket({teks,nama,sumber})` |
| Sinkron | `js/sinkron.js` → `KUNCI_SINKRON` **4 → 5 kunci** (+`anodes-bookmark-v1`) · `gabung()` = yang lebih baru `diubah` menang |
| Aman | lepas plugin ⇒ tanda & tombol hilang · **Alkitab & catatan UTUH** (diuji) |

### 📊 HASIL TERUKUR

| Hal | Bukti |
|---|---|
| Klik 24, 25, 26 | ✅ pilihan `[24,25,26]` · chip **“📌 Bil 6:24-26”** |
| Klik ulang 25 | ✅ lepas ⇒ `[24,26]` · chip **“📌 Bil 6:24, 26”** |
| **LOMPAT 24 → 26** | ✅ pilihan baru `[26]` · **bookmark “24” tersimpan terpisah** |
| Simpan | ✅ 2 bookmark · pilihan dikosongkan |
| Tanda 📌 | ✅ muncul di ayat 24, 26, 27 |
| Halaman bookmark | ✅ 2 kartu · nama + teks ayat + 3 tombol |
| Mode edit | ✅ pindah ke Alkitab · halaman bookmark **tersembunyi** · ayat disorot + stabilo |
| Edit: klik 25 / klik ulang | ✅ tambah `[24,25]` / hapus `[24]` |
| Simpan edit | ✅ jadi 24-26 · **jumlah tetap 2** · kembali ke halaman bookmark |
| Copy | ✅ paket siap tempel · kembali ke catatan · bar paket tampil |
| Lepas plugin | ✅ tanda & tombol hilang · **Alkitab tetap 27 ayat** · catatan **166 huruf utuh** |
| Sinkron | ✅ **5 kunci** |
| Uji | ✅ **85 uji (K80 29 + K81 56) · 0 gagal** di `index.html` **dan** `ANodes-1berkas.html` |
| Penanda versi | **`v30Okt-b` → `v30Okt-c`** |
| HP | `ANodes-1berkas.html` **27.902.376 byte (27,90 MB)** |
| **APK WebView** | **39.863.462 byte (38,0 MB)** · SHA-256 `F0BCA813…B9A5F` · `versionCode 7` / `2.0.0-webview-k81` · aset **byte-identik** (SHA-256 `A009BFB3…7830D`) |

### 🐞 4 CACAT NYATA yang ketemu & diperbaiki (jangan diulang)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | `hias()` **tidak memeriksa apakah plugin masih terpasang** | tanda 📌 **tetap digambar sesudah plugin DILEPAS** | `pluginAktif()` diperiksa di dalam `hias()` (pola sama plugin 🖊 Penguat) |
| 2 | `bersihkan()` tidak membuang **`dataset.siapBookmark`** | plugin dipasang ulang ⇒ **pengait klik tidak pernah dipasang lagi** | `delete isi.dataset.siapBookmark` (pelajaran K55d) |
| 3 | `mulaiEdit()` tidak menyembunyikan halaman bookmark | halaman bookmark **tetap terlihat** di bawah halaman baca | `hal.hidden = true` sebelum `bukaRentang()` |
| 4 | Tanda 📌 `inline` / `inline-block` | tanda **jatuh ke baris baru** kalau baris teks penuh (terukur: teks **373 px** dari **433 px**) | **`position: absolute`** di ujung kanan + `.ayat-baca { position: relative }` |

### 🐞 3 CACAT BERKAS UJI yang ketemu & diperbaiki (jangan diulang)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 5 | `ok` & `tunggu73` dideklarasikan **DI DALAM `try` blok K73/K79** | tidak terlihat di blok K80/K81 ⇒ blok itu **langsung error** (`ok is not defined`) dan **SELURUH ujinya HILANG** dari laporan (terukur: **“K81: 1 uji”** padahal ada 56) | `ok` & penunggu dideklarasikan **ulang di tiap blok** |
| 6 | Penyaring `__BLOK` memakai `x.indexOf(b) === 0` | label **SELALU** diawali `✅ `/`❌ ` ⇒ **tidak pernah cocok** ⇒ **“Total: 0 uji”** | tanda itu **dibuang dulu** sebelum dicocokkan |
| 7 | Blok K81 **tidak memasang plugin bookmark** | tombol 📌 & tanda ayat **tidak pernah digambar** ⇒ **6 uji gagal palsu** | pasang plugin dulu (`ANodesPlugin.pasang('bookmark')`) |

### ⚠️ PELAJARAN

1. **Setiap plugin yang menempel di DOM WAJIB memeriksa “apakah saya masih terpasang”** di dalam
   fungsi hiasnya. Tanpa itu, hiasan **tetap hidup sesudah plugin dilepas** (cacat #1).
2. **`bersihkan()` WAJIB membuang penanda `dataset`** — kalau tidak, **pasang ulang ⇒ tidak
   pernah mendaftar lagi** (pelajaran K55d yang terulang).
3. **Halaman yang “menimpa” wajib disembunyikan sendiri** — `pindahKeBaca()` hanya mengurus
   `#app-utama` & `#baca-alkitab`; halaman lain (kamus · penguat · sejarah · peta · **bookmark**)
   **harus menyembunyikan dirinya sendiri**.
4. **Tanda kecil di ujung baris teks ⇒ pakai `position: absolute`.** `inline` & `inline-block`
   **gagal** kalau barisnya sudah penuh (terukur 373 px dari 433 px) — tanda terdorong ke baris baru.
5. **Uji yang gagal belum tentu cacat kode** — 3 dari 5 kegagalan pertama adalah **cacat uji saya
   sendiri** (`ANodesEditor.paket` tidak ada — yang benar `paketTeks`; urutan kartu = terbaru dulu).
6. 🔴 **`const` di dalam `try` TIDAK terlihat di blok berikutnya.** `ok` & `tunggu73` dideklarasikan
   di dalam `try` blok K73/K79 ⇒ blok K80/K81 **langsung error** dan **seluruh ujinya hilang**
   dari laporan — tampak seperti “blok tidak jalan” padahal **bloknya error di baris pertama**.
   ⇒ **Setiap blok uji WAJIB mendeklarasikan `ok` & penunggunya sendiri.**
7. 🔴 **Penyaring `__BLOK` wajib membuang tanda `✅ `/`❌ ` dulu.** Label uji **selalu** diawali
   tanda itu ⇒ `indexOf(blok) === 0` **tidak pernah cocok** ⇒ laporan berbunyi **“Total: 0 uji”**
   walau ujinya jalan. (Terukur 30 Okt 2026.)
8. 🔴 **Blok uji plugin WAJIB memasang pluginnya dulu.** Tanpa itu tombol & tanda tidak pernah
   digambar ⇒ **gagal palsu** (6 uji K81).

**Berkas:** `plugin/bookmark/{plugin,bookmark,tampilan}.js` (BARU) · `index.html` ·
`css/app.css` · `js/sinkron.js` · `tools/uji-cepat.js` (**K81-01…K81-63**) ·
💾 `backups/k81-bookmark-ayat-20261030/`.

### 0a00d9h-b. ✅ K81b SELESAI (30 Okt 2026) — 🏠 **TOMBOL HOME BOOKMARK KEMBALI KE ALKITAB**

> 💬 **Bapak 30 Okt 2026:** *“pages bookmark ayat · 🏠 📌 BOOKMARK AYAT · **Home tidak berfungsi..
> tidak kembali ke alkitab**”*

#### 🔎 SEBAB TERUKUR (diperiksa lewat CDP, ❌ bukan diduga)

`bukaHalaman()` menyembunyikan **semua** halaman lain (`HALAMAN_LAIN.forEach(... hidden = true)`)
**TANPA mencatat halaman mana yang sedang tampil**. Karena itu `tutupHalaman()` **selalu**
membuka `#app-utama` (catatan) — terukur: `baca=false · utama=true` pada **setiap** jalur,
termasuk saat bookmark dibuka dari halaman baca Alkitab.

#### 🔧 Perbaikan (❌ tanpa mesin baru)

| Bagian | Pelaksanaan |
|---|---|
| Keadaan baru | **`let asalHalaman = null`** — diisi **SEBELUM** halaman lain disembunyikan |
| `bukaHalaman()` | `asalHalaman = null` → cari halaman yang **masih `!hidden`** → simpan idnya → baru sembunyikan semua |
| `tutupHalaman()` | kalau `asalHalaman` ada & **bukan** `app-utama` ⇒ buka halaman itu (gambar ulang Alkitab kalau isinya kosong) · kalau tidak ⇒ `#app-utama` |
| `segarkanTombolKembali()` | judul 🏠 ikut berubah: **“Kembali ke bacaan Alkitab (Esc / Ctrl+B)”** ⇄ **“Kembali ke catatan (Esc / Ctrl+B)”** |
| Uji | `_asalHalaman()` sebagai pembaca keadaan untuk uji |

#### ✅ HASIL TERUKUR (3 jalur diuji)

| Jalur | Hasil |
|---|---|
| Buka bookmark **dari halaman baca Alkitab** → 🏠 | ✅ `baca=false · utama=true` ⇒ **kembali ke ALKITAB** |
| Buka bookmark **dari catatan** → 🏠 | ✅ **kembali ke CATATAN** |
| Tekan **Esc** dari halaman bookmark | ✅ **kembali ke ALKITAB** juga |
| Judul 🏠 | ✅ berubah sesuai asal (“…bacaan Alkitab” ⇄ “…catatan”) |
| Uji | ✅ **64 uji K81 · 0 gagal** (K81-56…K81-63 baru) di `index.html` **dan** `ANodes-1berkas.html` |
| Penanda versi | `tampilan.js` **`v30Okt-c` → `v30Okt-d`** · halaman **`v30Okt-d`** |
| HP | `ANodes-1berkas.html` **27.918.652 byte (27,92 MB)** · SHA-256 `A3EB41A7…16DE` |
| **APK WebView** | **39.886.105 byte (38,0 MB)** · SHA-256 `C6FE1AB8…8F9F` · `versionCode 8` / `2.0.0-webview-k81b` · aset **byte-identik** (SHA-256 `A3EB41A7…16DE`) |

#### ⚠️ PELAJARAN

1. 🔴 **Halaman yang “menimpa” WAJIB mencatat SIAPA yang ditimpanya.** Menyembunyikan semua
   halaman lain tanpa mencatat asal = tombol kembali **selalu** mendarat di tempat yang salah.
   Pola ini **sudah ada** di plugin lain (`daftarPemulihHalaman` / `ingatAsalAyat` K56) — pakai
   yang sudah ada, atau catat sendiri seperti K81b.
2. **Judul tombol kembali harus mengikuti asal** — pengguna perlu tahu akan dibawa ke mana
   sebelum menekan (bukan hanya ikon 🏠).
3. **Uji harus menguji LEBIH DARI SATU jalur masuk** — kalau hanya diuji dari catatan, cacat ini
   **tidak akan pernah ketemu**.

## 0a00d9g. ✅ K80 SELESAI (30 Okt 2026) — 🔵 **TOMBOL `[Full]` DI PRATINJAU 🌿 AYAT TERKAIT**

> 💬 **Bapak 30 Okt 2026:** *“penambahan fitur pada ayat terkait , posisi seperti pada pasted image..
> ini salah satu ayat terkait · **Bil 6:24-26   ✓ pilih** · samping ✓ pilih **Full** · tombol full ini
> untuk lompat ke alkitab ke bilangan 6 bisa baca keseluruhan · tapi posisikan pada ayat 24-26 di buat
> stabilo sistem blinking beberapa detik supaya user tau posisi ayat · dan klik home kembali pada
> bacaan sebelumnya.. apakah arahan ini cukup jelas ?”*

### ✅ Keputusan Bapak (4 pertanyaan saya)

| # | Pertanyaan | Jawaban |
|---|---|---|
| 1 | Letak tombol `[Full]` | ✅ **di kepala pratinjau** — `Bil 6:24-26  [✓ pilih] [Full] [✕]` |
| 2 | Perilaku 🏠 sesudah `[Full]` | ✅ **kembali ke bacaan sebelumnya** (2 Petrus 1) — tekan 🏠 lagi baru ke catatan |
| 3 | Lama kedip | ✅ **5 detik** |
| 4 | Lingkup | ✅ **hanya pratinjau halaman baca** (bukan halaman kerja 🌿) |

### 📐 Bentuk yang jadi

```text
HALAMAN BACA — 2 Petrus 1
 2  Kasih karunia dan damai sejahtera …  🔗17
    ┌──────────────────────────────────────────────┐
    │ Bil 6:24-26   ✓ pilih   Full   ✕             │  ← [Full] BARU
    ├──────────────────────────────────────────────┤
    │ 24 TUHAN memberkati engkau dan melindungi…   │
    │ 25 TUHAN menyinari engkau dengan wajah-Nya…  │
    │ 26 TUHAN menghadapkan wajah-Nya kepadamu…    │
    └──────────────────────────────────────────────┘
            │ tekan [Full]
            ▼
HALAMAN BACA — Bilangan 6 (27 ayat, bisa dibaca semua)
 24 TUHAN memberkati engkau …        ┃ KEDIP 5 dtk
 25 TUHAN menyinari engkau …         ┃ (10 × 0,5 s)
 26 TUHAN menghadapkan wajah-Nya …   ┃ lalu sorot TETAP
            │ tekan 🏠
            ▼
kembali ke 2 Petrus 1  ← bacaan sebelumnya (🏠 lagi ⇒ catatan)
```

### ⚙️ Pelaksanaan (❌ tanpa mesin baru)

| Bagian | Pelaksanaan |
|---|---|
| `plugin/alkitab/tampilan.js` | **`bukaRentang(ref)`** — lompat ke rentang ayat (memakai `gambarPasal()` + `pindahKeBaca()` yang sudah ada) · **`mulaiKedipRentang(sr)`** — kedip 5 dtk lalu sorot tetap · **`asalBacaan`** + `adaAsalBacaan()` + `kembaliKeAsalBacaan()` + `segarkanTombolKembali()` · `gambarPasal()` dapat argumen ke-5 **`sorotRentang`** |
| `plugin/ayat-terkait/tampilan.js` | tombol **`[Full]`** (`.at-full`) di kepala pratinjau, **di antara ✓ pilih dan ✕** · `bukaFull(d)` memanggil `bukaRentang()` |
| `css/app.css` | `.ayat-baca.target-rentang` (sorot krem + garis oranye) · `.target-rentang-kedip` (`@keyframes ay-kedip-rentang` 0,5 s × 10) · `.target-rentang-tetap` · `.at-full` (biru `#1565c0`) · `@media (prefers-reduced-motion)` ⇒ tanpa kedip |
| Penjaga | `pertahankanAsalBacaan` — perpindahan **BIASA** membuang `asalBacaan` (supaya 🏠 tidak melompat ke tempat tak terduga) |
| Prioritas 🏠 | kamus (K43b) → halaman asal (K56) → **bacaan asal (K80)** → catatan |

### ✅ Hasil terukur

| Hal | Bukti |
|---|---|
| Tombol `[Full]` ada | ✅ urutan kepala: `at-pratinjau-nama` · `at-pilih` · **`at-full`** · `at-tutup` |
| Tulisan & warna | ✅ `Full` · `rgb(21, 101, 192)` · `cursor: pointer` |
| Klik `[Full]` | ✅ pindah ke **Bilangan 6** (27 ayat — bisa dibaca semua) |
| Ayat disorot | ✅ **24, 25, 26** (tepat 3 ayat) |
| Kedip | ✅ `animationName: ay-kedip-rentang` · `0.5s × 10` = **5 detik** |
| Sesudah 5 dtk | ✅ kedip **berhenti** · jadi **sorot TETAP** (masih terlihat) |
| 🏠 pertama | ✅ kembali ke **2 Petrus 1** · masih di halaman baca · judul 🏠 menyebut bacaan asal |
| 🏠 kedua | ✅ kembali ke **catatan** |
| Pindah pasal biasa | ✅ `asalBacaan` **dibuang** (🏠 tidak melompat) |
| Lepas plugin | ✅ hiasan kaitan hilang · **Alkitab tetap utuh** (27 ayat) |
| Catatan | ✅ **tidak tersentuh** (166 huruf) |
| Uji | ✅ **29 uji K80 · 0 gagal** — **6× di `index.html`** + **3× di `ANodes-1berkas.html`** (stabil) |
| Penanda versi | **`v30Okt-a` → `v30Okt-b`** (alkitab · ayat-terkait · halaman) |
| HP | `ANodes-1berkas.html` **27.793.929 byte (27,79 MB)** |
| **APK WebView** | `artifacts/ANodes-webview-debug.apk` · **30.138.918 byte (28,7 MB)** · SHA-256 `26E4B451…34C34` · `versionCode 6` / `2.0.0-webview-k80` |
| **Aset di APK** | `assets/anodes.html` **27.793.929 byte** = sumber · **SHA-256 SAMA** (`7B7F747E…ABE72`) ✅ |
| Build APK | **1m 27s** · `BUILD SUCCESSFUL` · 46 task (20 executed) |
| ✅ Konfirmasi Bapak | *“sdh dites sudah oke ...”* (30 Okt 2026) |

### 🐞 CACAT NYATA yang ketemu & diperbaiki (jangan diulang)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | **Pendaftaran penghias bergantung pada DATA SIAP** — `hidupkan()` (yang memanggil `tambahPenghias(hias)`) hanya jalan lewat `padaSiap()` milik mesin | halaman baca bisa tampil **TANPA tombol kaitan** (`at-hias` = 0) padahal data siap & peta berisi 21 ayat — **flaky 4 dari 5 kali** | **`daftarkanPenghias()`** dipanggil **SEGERA saat modul dimuat** (bukan menunggu data). `hias()` sudah menjaga diri (`if (!m.siap()) return`) ⇒ aman |
| 2 | **`kabariPendengar()` urutannya terbalik** — `tungguSiap` (ketikaSiap) dipanggil **sebelum** `pendengar` (padaSiap → hidupkanTampilan) | siapa pun yang menunggu `ketikaSiap()` lalu langsung menggambar pasal kehilangan penghias | `pendengar` **didahulukan**, baru `tungguSiap` |
| 3 | **Penyaring `__BLOK` letaknya SEBELUM blok K77/K80** | `window.__BLOK = ['K80']` ⇒ **“K80: 0 uji”** — blok yang ditambahkan sesudahnya **selalu hilang** dari laporan | penyaring dipindah ke **AKHIR** (sebelum HASIL) |
| 4 | **Uji mengukur warna SAAT animasi berjalan** | `getComputedStyle` mengembalikan warna **di tengah keyframe** (`rgb(253,242,208)` bukan `rgb(253,243,215)`) ⇒ **gagal palsu** | lepas kelas kedip **sebentar** untuk mengukur warna dasar, lalu pasang lagi |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. **Pendaftaran sambungan (penghias/pintasan/pemulih) ❌ JANGAN bergantung pada “data siap”.**
   Daftarkan **saat modul dimuat**; fungsi penghiasnya sendiri yang menjaga kalau data belum ada.
   Kalau tidak ⇒ **race** yang muncul **kadang-kadang** (paling mahal dicari).
2. **Uji yang flaky harus diulang beberapa kali** sebelum dinyatakan lulus. Di sini: lulus 1×,
   gagal 1×, lulus 1× ⇒ **bukan lulus**. Setelah diperbaiki: **6× berturut-turut lulus**.
3. **`getComputedStyle` saat animasi berjalan = angka di tengah keyframe.** Untuk mengukur
   warna dasar, **lepas kelas animasinya dulu**.
4. **Penyaring laporan uji WAJIB di akhir blok.** Kalau di tengah, blok baru **tidak pernah
   dilaporkan** (terukur: “K80: 0 uji” padahal 29 uji jalan).
5. **`animation` pada `background`/`box-shadow` (bukan `opacity`)** ⇒ teks tetap terbaca penuh
   saat berkedip. Ini yang dipakai untuk sorot rentang.

## 0a00d9f. ✅ K77 SELESAI — KODE (30 Okt 2026) — ☁️ **SINKRON PC ⇄ HP (Cloudflare Worker + Turso)**

> 💬 **Bapak 30 Okt 2026:** *“PC dan HP data sync (sama) .. kerja dimana sama”* ·
> *“token di mana saja jg ok.. ini bukan data rahasia.. buat baca alkitab dan catat saja”* ·
> *“cloudflare sudah punya”* · arah sinkron = **keduanya** (otomatis + tombol).

### 🔎 DIUKUR DULU (❌ bukan dugaan)

| Hal | Hasil |
|---|---|
| `catatan[].waktu` | ✅ **SUDAH ADA** — `Date.now()` tiap simpan ⇒ ❌ tidak perlu ubah struktur data |
| Kunci `localStorage` di kode aktif | **36** — dipilah: **4** perlu disinkronkan |
| Ukuran 4 kunci (data uji) | **0,9 KB** ⇒ ringan |
| Data Alkitab 23 MB | ❌ **tidak** disinkronkan (sudah ada di tiap perangkat) |

### 🔧 YANG DIBUAT

| Berkas | Isi |
|---|---|
| **`worker/worker.js`** (BARU) | Perantara Cloudflare Worker — **token Turso disimpan DI SINI**, ❌ bukan di berkas HP. `GET /ambil` · `POST /simpan` · CORS untuk `file://` · tabel dibuat otomatis · penjaga `X-Kunci` |
| **`worker/README.md`** (BARU) | Panduan deploy 7 langkah + tabel pesan galat |
| **`js/sinkron.js`** (BARU) | Klien: `sekarang()` · `ambil()` · `kirim()` · `uji()` · `tandaiBerubah()` · `gabungCatatan()` · `pesanRamah()` · `VERSI = 'v30Okt-a'` |
| `js/editor.js` | `simpan()` → `tandaiBerubah()` · `bukaSinkron()` / `tutupSinkron()` · `toast` diekspor |
| `index.html` | Tombol **☁️ Sinkron…** di menu File · modal `#modal-sinkron` · `<script src="js/sinkron.js">` |
| `css/app.css` | Blok **K77** (modal sinkron) |
| `tools/uji-cepat.js` | Blok **K77-01…K77-30** + 2 kunci baru di `KUNCI_AMAN` |

### ⚙️ CARA KERJA

```
   PC (index.html)                    HP (APK WebView)
        │                                    │
        └──── HTTPS ──► Cloudflare Worker ◄──┘
                        (token Turso di sini)
                             │
                        Turso (libsql)
```

| Hal | Perilaku |
|---|---|
| **Kunci disinkronkan** | `anodes-catatan-v1` · `anodes-setting-v1` · `anodes-kamus-pribadi` · `anodes-rantai-v1` |
| **Bentrok** | **per catatan** — `waktu` lebih baru menang (❌ bukan seluruh berkas) |
| **Anti-dobel** | dicocokkan per **`id`** |
| **Otomatis** | kirim tertunda **3 s** tiap simpan · ambil tiap **60 s** · ambil sekali saat aplikasi dibuka |
| **Manual** | tombol **☁️ Sinkron sekarang** |
| **Offline** | aplikasi tetap jalan; sinkron menyusul |

### 📊 HASIL UJI — 74 uji, 0 gagal

| Kelompok | Jumlah | Gagal |
|---|---|---|
| Logika gabung (Node) | **17** | **0** |
| Worker (Turso tiruan) | **13** | **0** |
| Blok K77 (browser) | **30** | **0** |
| Berkas HP (`ANodes-1berkas.html`) | **14** | **0** |

**Bukti alur nyata (klik nyata di Chrome):** kirim **4 kunci** ✅ · catatan dari “HP” **masuk** ✅ ·
**bentrok** ⇒ **Versi HP menang** & **tidak dobel** ✅ · **otomatis** saat simpan ✅ ·
**offline** ⇒ catatan utuh & editor tetap bisa diketik ✅ · kunci salah / alamat ngawur ⇒
**pesan bahasa Indonesia** ✅.

### 🐞 2 CACAT YANG KETEMU (jangan diulang)

| # | Cacat | Perbaikan |
|---|---|---|
| 1 | Modal dibuka dengan `modal.hidden = false` ⇒ **tidak tampil** | modal ANodes memakai kelas **`.buka`** (`.modal-bg { display:none }` + `.modal-bg.buka { display:flex }`) — **pelajaran lama yang terulang** |
| 2 | Pesan galat **“Failed to fetch”** (Inggris, tidak jelas) | `pesanRamah()` — 6 pola galat diterjemahkan (offline · kunci salah · token ditolak · alamat salah …) |

### 📦 HASIL AKHIR

| Hal | Angka |
|---|---|
| `ANodes-1berkas.html` | **27.758.493 byte (27,76 MB)** |
| Penanda versi | **`v28Okt-a` → `v30Okt-a`** |
| Backup | `backups/k77-sinkron-turso-20261030/` |

### ✅✅ SUDAH DIPASANG & DIUJI NYATA (30 Okt 2026)

| Hal | Nilai |
|---|---|
| Database Turso | **`anodes`** · Singapore · `libsql://anodes-suwandhi.aws-ap-southeast-1.turso.io` |
| Worker | **`https://anodes-sync.suwandhih.workers.dev`** |
| Variabel Worker | `TURSO_URL` · `TURSO_TOKEN` · `KUNCI_APP` — **ketiganya Secret** ✅ |
| Kunci aplikasi | **`anodes-suwandhi-2026`** |
| Tabel | `sinkron` — **dibuat otomatis** saat pertama dipakai |

**Bukti uji nyata:** Worker tanpa kunci ⇒ **401** · dengan kunci ⇒ **200** ·
tulis 1 kunci ⇒ `{"ok":true,"ditulis":1}` · baca kembali ⇒ data utuh ·
tabel `sinkron` terbuat di Turso · ANodes ⇄ Worker ⇒ *"Sambungan berhasil · 1 kunci di server"* ·
sinkron penuh ⇒ *"Selesai · 4 kunci terkirim · 1 catatan masuk"* ✅ ·
**token TIDAK bocor ke berkas HP** ✅

**Yang perlu dilakukan pengguna (sekali saja):** **File ▼ → ☁️ Sinkron…** → isi
**Alamat Worker** + **Kunci aplikasi** di atas → **Uji sambungan** → selesai.

⚠️ **`worker/_kredensial.json`** memuat token — **jangan dikirim ke siapa pun** dan
**tidak ikut** ke `ANodes-1berkas.html` (sudah diperiksa).

### ⚠️ PELAJARAN DEPLOY (30 Okt 2026)

1. **Akun Turso bisa KOSONG** — halaman `app.turso.tech/<user>` menampilkan
   *"Welcome to Turso — create your first database"*. **URL dasbor ≠ URL database.**
   Database harus **dibuat dulu**; alamat `libsql://…` baru muncul setelahnya.
2. **Token Turso hanya ditampilkan SEKALI** — di dialog *"Token Created! Save your token in a
   safe place. You won't see it again."* Nilainya **disamarkan (`******`)** di kolom isian,
   tetapi **ada utuh di HTML**. Cara aman mengambilnya: tekan **Copy** → baca clipboard.
3. **Editor kode Cloudflare memakai Monaco di dalam iframe** — `page.click('#editor')` gagal
   karena elemen ada di frame lain. Yang berhasil: `page.frames().find(f => f.url().includes('quick-edit-workers'))`
   lalu klik `.monaco-editor` + `Ctrl+A` + `Ctrl+V`.
4. **Tempel kode lewat clipboard** (`Set-Clipboard` di PowerShell) — `page.evaluate(fetch(...))`
   **tidak bisa** membaca berkas lokal dari halaman `https://`.
5. **Peringatan TypeScript ≠ galat JavaScript.** `.concat([...])` pada array bertipe sempit
   memunculkan *"Overload 1 of 2 … gave the following error"* — kode **tetap jalan**.
   Diperbaiki dengan spread `[...daftar.map(...), { type:'close' }]` supaya panel **0 masalah**.
6. **Variabel Worker wajib dicentang `Secret`** — kalau tidak, nilainya tampil terbuka di dasbor.
7. **`_kredensial.json` WAJIB diperiksa tidak ikut build** — sudah diuji: token **tidak ada**
   di `ANodes-1berkas.html`.

### ⚠️ PELAJARAN

1. **Token rahasia ❌ jangan pernah ditanam di berkas yang dikirim ke HP.** Perantara (Worker)
   memindahkan rahasia ke tempat yang tidak bisa dibaca pengguna berkas.
2. **Sinkron per-item (per `id` + `waktu`) jauh lebih aman** daripada per-berkas — dua perangkat
   bisa mengubah catatan berbeda tanpa saling menimpa.
3. **Urutan kirim → ambil → kirim → ambil** mencegah menimpa data baru di server.
4. **Modal ANodes memakai kelas `.buka`, ❌ bukan atribut `hidden`** — sudah 2× terulang.
5. **Pesan galat wajib bahasa manusia.** “Failed to fetch” tidak memberi tahu apa yang harus
   dilakukan; “Tidak tersambung ke server — periksa internet & alamat Worker” memberi tahu.

## 0a00d9e. ✅ K79 SELESAI (28 Okt 2026) — 📱 **MENU 3 TINGKAT + KEPALA TIDAK LAGI DI BAWAH KAMERA**

> 💬 **Bapak 28 Okt 2026:** *“ada hal penting untuk diperbaiki dari sisi penempatan menu ..
> hasil apk (webview) di HP z fold 3 posisi sangat diatas sejajar dengan kamera .. sehingga
> sulit di touchscreen .. tampilan harus di perbaiki, karena menu cukup banyak.. silahkan di
> design 3 tinggat atau 4.. supaya terlihat dan mudah di klik .. kalau sekarang terlalu kecil
> dan tidak ingat ini apa.. karena untuk hemat space.. di hp kurang cocok.. di PC bisa diterima”*
> + *“jarak kolom jangan pake gang.. sebisa mungkin ANodes mendapat ruang”*

### 🔎 SEBAB TERUKUR (diukur di Chrome, 4 ukuran layar — ❌ bukan dugaan)

| Hal | Sebelum | Standar |
|---|---|---|
| `env(safe-area-inset-top)` di CSS | ❌ **TIDAK ADA** (0 hasil di `css/`, `index.html`, `js/`) | wajib untuk edge-to-edge |
| `viewport-fit=cover` di `<meta viewport>` | ❌ **TIDAK ADA** | wajib agar safe-area terbaca |
| Tinggi tombol kepala | **31–33 px** | **≥44 px** |
| Lebar tombol ikon `▦` `⚙` `🧩` | **26–38 px** | **≥44 px** |
| Label tombol | **ikon saja** | perlu teks |

**Sebab kepala di bawah kamera:** `targetSdk = 37` (Android 15+) memaksa WebView tampil
**edge-to-edge** ⇒ WebView mengisi seluruh layar termasuk area kamera punch-hole. CSS tidak
punya `safe-area` ⇒ kepala duduk di `top: 0` = tepat di bawah kamera. Di PC tidak terlihat
karena tidak ada lubang layar.

### ⚙️ Pelaksanaan (❌ tanpa mesin baru)

| Bagian | Pelaksanaan |
|---|---|
| **Ruang aman** | `index.html` → `viewport-fit=cover` · **`js/layar.js` (BARU)** mengisi `--sa-top`/`--sa-bottom` di `<html>` · `css/base.css` → `.app { padding-top: var(--sa-top); padding-bottom: var(--sa-bottom) }` |
| **Cadangan Android** | `WebAppActivity.kt` → `ANodesAndroid.insetAtas()` / `insetBawah()` (WindowInsets statusBar+displayCutout ÷ density) — dipakai kalau `env()` melaporkan 0 |
| **Menu 3 tingkat** | TINGKAT 1 kepala · TINGKAT 2 bar info · TINGKAT 3 toolbar tulis |
| **Tombol berlabel** | `index.html` → tiap tombol kepala diberi `<span class="ik">` + `<span class="lbl">` (Tulis · Setelan · Plugin · File · Cari · Doc) |
| **CSS** | `css/app.css` blok **K79** — seluruhnya di dalam `@media (pointer: coarse)` ⇒ **PC TIDAK berubah** |
| **Tanpa “gang”** | gap 2 px · padding 3–4 px (permintaan Bapak) |
| **Toolbar 2 baris** | `flex: 1 1 15%` ⇒ 6 tombol per baris · `min-height: 40px` · `flex-wrap: wrap` (⚠️ `overflow` TIDAK diubah — pelajaran K18) |

### ✅ HASIL TERUKUR

| Layar | Kepala | Toolbar | Total menu | Ruang tulis | Tombol terkecil |
|---|---|---|---|---|---|
| **Z Fold 3 (tutup) 344×938** | 61 px | 89 px (2 baris) | **187 px** | **677 px** | **44 px** |
| HP kecil 360×800 | 61 px | 89 px (2 baris) | 187 px | 539 px | 44 px |
| Z Fold 3 (buka) 756×944 | 73 px | 89 px (2 baris) | 199 px | 671 px | 44 px |
| **PC 1280×800** | **49 px** (sama) | **38 px 1 baris** (sama) | **127 px** (sama) | — | 31 px (sama) |

| Hal | Bukti |
|---|---|
| Kepala tidak meluber | **344 ≥ 344** · 360 ≥ 360 · 756 ≥ 756 |
| Toolbar tidak meluber | **344 ≥ 344** (2 baris) |
| Ruang aman bekerja | simulasi kamera 34 px ⇒ kepala `top: 34px` (dulu `0`) · `.app` 640 ≤ 640 |
| K71 dijaga | huruf 24 px ⇒ kepala **61 → 61 px** · huruf tombol **10 → 10 px** · isi catatan **20 → 24 px** |
| Uji | **19 uji K79 · 0 gagal** (K79-01…18 + 16b) |
| Penanda versi | **`v5Okt-i` → `v28Okt-a`** |

### ⚠️ PELAJARAN (WAJIB dibawa)

1. **`targetSdk` tinggi = edge-to-edge otomatis.** Tanpa `viewport-fit=cover` +
   `env(safe-area-inset-*)`, kepala aplikasi **menempel di kamera** pada HP ber-lubang layar.
2. **`env()` tidak selalu dilaporkan WebView** ⇒ wajib ada **cadangan** dari sisi Android
   (WindowInsets). Jangan bergantung pada satu jalur saja.
3. **Tombol 31 px tidak layak disentuh.** Standar **44–48 px**; **label teks wajib** supaya
   pengguna tidak lupa fungsinya (keluhan Bapak: *“tidak ingat ini apa”*).
4. **12 tombol toolbar tidak muat 1 baris pada 344 px** kalau tombolnya 44 px (butuh 528 px) ⇒
   **membungkus 2 baris** lebih baik daripada mengecilkan tombol.
5. **`@media (pointer: coarse)`** = cara tepat membedakan HP ⇄ PC **tanpa merusak tampilan PC**.
   Ini menyelesaikan dua permintaan sekaligus: HP nyaman, PC tetap hemat (K71).
6. **`ANodesSetting` API-nya `set()`, bukan `simpan()`** — uji K79 sempat gagal karena salah nama.
7. 🔴 **`BUILD SUCCESSFUL` ≠ APK berisi kode terbaru.** `build-apk.bat` **tidak pernah** menyalin
   `ANodes-1berkas.html` → `app/src/main/assets/anodes.html` ⇒ APK berisi HTML **LAMA**
   (terukur: aset **27.698.349** vs sumber **27.737.215**). **Perbaikan:** skrip kini menyalin
   lebih dulu + berhenti dengan pesan jelas kalau sumber tidak ada. **Selalu buktikan** dengan
   membandingkan **ukuran/hash aset di dalam APK** dengan berkas sumber — ❌ jangan percaya status build.
8. **Judul catatan bisa terpotong** kalau bar info 1 baris berebut ruang dengan kategori + jumlah
   kata ⇒ di layar sentuh bar info dibuat **2 baris** (judul selebar baris, `flex: 1 1 100%`).

### ✅ DIKONFIRMASI BAPAK (28 Okt 2026)

> 💬 *“ok jadi lebih baik.. thx”* — APK K79 sudah dipasang & diuji di **Samsung Z Fold 3**:
> kepala **tidak lagi menempel di kamera**, tombol **besar & bertulisan**, tampilan **lebih baik**.
> ⇒ **K79 SELESAI**, tidak perlu lanjutan.

### ✅ HASIL AKHIR

| Hal | Angka |
|---|---|
| APK | `artifacts/ANodes-webview-debug.apk` · **39.737.327 byte (39,74 MB)** |
| SHA-256 | `18F989AEEACAB007F73BB82D1D282E08C37BBDA3C5D61FC8CC87B5B73E637E3F` |
| Aset di APK | `assets/anodes.html` **27.737.215 byte** = `ANodes-1berkas.html` ✅ |
| `ANodes-1berkas.html` | **27.737.215 byte (27,73 MB)** |
| Build | **1m 17s** (pertama) · **13s** (ulang) |

**Berkas:** `index.html` · `css/base.css` · `css/app.css` (blok K79) · **`js/layar.js` (BARU)** ·
`android-native/app/src/main/java/com/anodes/app/WebAppActivity.kt` ·
**`android-native/build-apk.bat`** · `artifacts/APK-INFO.txt` · `tools/uji-cepat.js` (**K79-01…18**).

## 0a00ce-b. 🔧 K69b (5 Okt 2026) — 🗺️ **DAFTAR PETA YANG MULAI KOSONG DIBERI PETUNJUK + CARI MELEWATI SARINGAN JENIS**

> 💬 **Bapak 5 Okt 2026:** *“yg mana yg sudah terisi.. supaya saya bisa tes..
> coba yordan tidak ada sepertinya belum dilink”*

### 🔎 HASIL PERIKSA — data **SUDAH LENGKAP**, yang bermasalah **tampilan**

Diukur langsung dari `plugin/peta/data/peta.js` (**232 entri · 695 rujukan ayat**):

| Wadah | Entri | Rujukan | Keterangan |
|---|---|---|---|
| laut | 3 | 7 | 3/3 |
| danau | 2 | 5 | 2/2 |
| sungai | **6** | 18 | 4/6 |
| darat | 8 | 7 | 0/8 |
| gunung | 12 | 45 | 12/12 |
| daerah | 42 | 111 | 42/42 |
| **lokasi** (kota·tempat·wilayah) | **126** | 352 | 126/126 |
| rute | 33 | 150 | 33/33 |

✅ **“Sungai Yordan” ADA** (`sungai` → `yordan` · 3 rujukan: Yosua 3:15 · Matius 3:13 · 2 Raja-raja 5:14).

### 🐞 DUA CACAT TAMPILAN yang ketemu

| # | Cacat | Akibat |
|---|---|---|
| 1 | Daftar mulai **KOSONG** (semua jenis mati — keputusan 28 Sep *“peta mulai bersih”*) dan `#peta-jumlah` **dibiarkan kosong** tanpa penjelasan | Bapak melihat daftar kosong **tanpa tahu harus apa** ⇒ mengira **data Yordan tidak ada** |
| 2 | Mengetik di kotak **cari** melewati saringan jenis, tetapi **`daftarMode === 'kosong'` keluar LEBIH DULU** | cari **“yordan”** tetap **0 hasil** walau datanya ada ⇒ terasa “belum dilink” |

### 🔧 Perbaikan (aturan tersempit — ❌ tanpa mesin baru)

| # | Perbaikan |
|---|---|
| 1 | daftar kosong ⇒ penghitung berbunyi **`(0/191) · nyalakan jenis dulu`** (memberi tahu langkah berikutnya) |
| 2 | **jalur PENCARIAN melewati** saringan jenis & mode ⇒ cari **“yordan”** langsung menemukan hasil walau belum ada sakelar yang dinyalakan. **Daftar biasa tetap** mengikuti sakelar jenis seperti semula (aturan tersempit) |

### ✅ Hasil terukur (klik NYATA di `ANodes-1berkas.html`)

| Hal | Bukti |
|---|---|
| Keadaan awal | chip **0** · penghitung **“(0/191) · nyalakan jenis dulu”** |
| Cari **yordan** | ⇒ **〰️ Sungai Yordan** ✅ |
| Cari **gunung** | ⇒ **11** hasil (**⛰️ Gunung Ararat** · **Gunung Moria** · **Gunung Sinai (Horeb)** …) |
| Cari **yerusalem** | ⇒ **🏙️ Yerusalem** ✅ |
| Cari **laut** | ⇒ **3** hasil (**🌊 Laut Tengah** · **Laut Merah** · **💧 Laut Mati**) |
| Cari kata yang **tidak ada** | ⇒ **0** hasil · penghitung **“(0/191)”** (❌ tidak salah lapor) |
| Klik **Yordan** | ⇒ keterangan *“Sungai baptisan Yesus & pintu masuk Israel ke tanah perjanjian.”* + **3 rujukan ayat** |
| Klik **Yosua 3:15** | ⇒ isi ayat tampil: *“15 Segera sesudah para pengangkat tabut itu sampai ke sungai Yordan…”* |
| Klik **Matius 3:13** | ⇒ *“13 Maka datanglah Yesus dari Galilea ke Yordan kepada Yohanes untuk dibaptis olehnya.”* |
| Uji | **643 uji · 0 gagal** |
| Penanda versi | Peta **`v4Okt-c` → `v5Okt-a`** |

### 📌 Yang BELUM dikerjakan (butir b order “kata lokasi”)

✅ **SUDAH SELESAI 5 Okt 2026 (K69 butir b–e)** — tombol `📍` **ADA** di halaman baca
(`plugin/peta/tampilan.js → hiasAyatBaca` + `plugin/peta/ayat.js`) dan **Yordan bisa diklik
langsung dari ayat**. Tempat kini bisa dilihat **dua jalan**: **halaman Peta** (🧩 → 🗺️ Peta
Alkitab → ▶ Buka → kotak cari) **dan** **langsung di ayat mana pun** (tombol `📍`).
Lihat **0a00cf**.

**Berkas:** `plugin/peta/peta.js` (`daftarNama` — petunjuk + jalur cari) · `plugin/peta/tampilan.js` (`VERSI`).

## 0a00cf. 📍 K69 butir b–e SELESAI (5 Okt 2026) — **TOMBOL KATA LOKASI DI HALAMAN BACA ALKITAB**

> 💬 **Bapak 5 Okt 2026:** *“alkitab saya perlu km kumpulkan kata2 yg mengandung kata lokasi dan
> ayat2 yg berhubungan dengan peta.. jadi tujuannya adalah dari alkitab user pilih kitab...dan ayat
> didalam pasal mengandung kata tempat atau ayat yg berhubungan tempat .. ditampil dibawah ayat tsb..
> kata lokasinya .. jika di klik kata lokasi akan tampil dibawah ayat · **konsepnya sama seperti
> penguat** · plugin penguat bisa km pelajari cara kerjanya · kalau dalam 1 ayat terdapat lebih dari
> 1 kata lokasi **ditampilkan bergantian pada kolom yg sama**”*
> + **penegasan:** *“kata lokasi berulang banyak seharusnya tetap ditunjukkan user mau buka atau
> tidak bukan menjadi hal yg penting.. yg penting tetap di tampilkan”* ⇒ **❌ tanpa saringan frekuensi**.

### 📐 Bentuk yang jadi

```
HALAMAN BACA ALKITAB — Yosua 3
 1  Yosua bangun pagi-pagi…                         📍        ← hanya ayat yang PUNYA nama tempat
15  Segera sesudah para pengangkat tabut…           📍
       │  diklik  ⇒ SATU slot kolom (kolom lain tertutup)
       ▼
   ┌─────────────────────────────────────────────────────────┐
   │ 📍 Sungai Yordan · sungai                               │
   │ [Sungai Yordan] [Sungai Efrat] [Nil] …   ← chip BERGANTIAN│ (hanya bila >1 lokasi)
   │ ┌─────────────────────────────────────────────────────┐ │
   │ │   (mini-peta: citra relief NASA + titik BERKEDIP)    │ │
   │ └─────────────────────────────────────────────────────┘ │
   │ Sungai baptisan Yesus & pintu masuk Israel ke tanah…    │ ← keterangan
   └─────────────────────────────────────────────────────────┘
```

### ⚙️ Pelaksanaan (❌ tanpa mesin baru — pola K54)

| Bagian | Pelaksanaan |
|---|---|
| Berkas BARU | **`plugin/peta/ayat.js`** (614 baris) — `window.ANodesPetaAyat`: indeks ayat→lokasi + `daftarLokasi()` · `info()` · `labelJenis()` · **`gambarMini()`** · IndexedDB `peta-ayat-lokasi` + **sidik** · `saatSiap()` |
| Tampilan | `plugin/peta/tampilan.js` **132 → 419 baris** — `hiasAyatBaca` · `wadahLokasi` · `saatTombolLokasi` · `tampilKotakLokasi` · `tutupKotakLokasi` · `bersihkanBaca` |
| Sambungan | **`tambahPenghias()` / `jalankanPenghias()`** milik plugin Alkitab (SUDAH ADA) ⇒ **plugin Alkitab tidak tahu** plugin Peta ada |
| CSS | `css/app.css` **4.738 → 4.834 baris** — blok `.pl-*` (`.pl-sisip` · `.pl-toggle` · `.pl-kotak` · `.pl-nama` · `.pl-jenis` · `.pl-pilih` · `.pl-chip` · `.pl-panggung` · `.pl-svg` · `.pl-ket` · `.pl-kosong`) + `@media (prefers-reduced-motion)` |
| `index.html` | ➕ `<script src="plugin/peta/ayat.js">` (setelah `peta.js`) — **807 baris** |
| Ganti lokasi | **chip di kolom yang SAMA** ⇒ ❌ **bukan** menumpuk kolom baru |
| Berkedip | `<animate>` (ring + opacity) 1,8 s · mode **“kurangi gerak”** ⇒ titik **tetap** · sakelar `anodes-peta-kedip` |
| Aman | lepas plugin ⇒ **tombol & kolom hilang**, **catatan UTUH** (diuji) |

### 📊 Angka terukur (seluruh 31.102 ayat — “ukur data dulu sebelum memutuskan aturan”)

| Hal | Angka |
|---|---|
| Ayat dapat tombol 📍 | **3.720 (12,0 %)** |
| Ayat **>1** lokasi | **652** · maks **7** (Yosua 13:3 = Mesir · Kanaan · Askelon · Ekron · Asdod · Gaza · Gat) |
| Sebaran | 1→3.068 · 2→522 · 3→100 · 4→23 · 5→4 · 6→2 · 7→1 |
| Nama katalog dipakai | **191** (dari 234 entri; `dan` dibuang, `teman` wajib huruf besar) |
| Kitab terbanyak | Yeremia 384 · Yosua 241 · Kejadian 233 · 2 Raja-raja 211 · Kisah 204 |
| Kolom | lebar **272 px** (ruang tulis ayat **274 px**) · tinggi **188 px** · mini-peta **106 px** |
| Uji | **22 uji · 0 gagal** (blok **K69b-01…K69b-22**) |
| Penanda versi | peta **`v5Okt-b`** · Alkitab **`v5Okt-b`** · halaman **`v5Okt-b`** |
| HP | `ANodes-1berkas.html` **26,14 MB** · backup `backups/k69b-tombol-lokasi-20261005-134035/` |

### 🔴 ATURAN TERSEMPIT — hasil UKUR, ❌ bukan dugaan (jangan diubah tanpa mengukur ulang)

| Kata | Ukur | Keputusan |
|---|---|---|
| `dan` (kota Dan) | **18.764×** huruf kecil vs **2.151×** `Dan` — dan 2.151 itu **SEMUA konjungsi**, 0 benar | ❌ **BUANG total** (`BUANG = ['dan']`) |
| `teman` (kota Teman) | kecil **41×** (“teman-teman”) vs besar **19×** (semuanya BENAR) | ✅ **`WAJIB_BESAR = ['teman']`** |
| nama pendek lain (`gat`·`nob`·`silo`·`kana`·`ai`·… **16 nama**) | **diukur satu per satu** ⇒ selisih huruf-besar vs semua = **0** | ❌ **TIDAK** dipakai aturan “≤4 huruf wajib huruf besar” — aturan tanpa bukti = risiko |
| rujukan `25.3.3` | Ratapan 3:3 (“aku dipukul-Nya…”) menempel ke kota **Teman** ⇒ **Ayub 3:3 salah** dapat tombol | ✅ `REF_SALAH = ['25.3.3']` (**daftar sempit**) |
| rujukan 2 bagian | `31.3` (Sela) · `31.9` (Teman) · `65.7` (Sodom) ⇒ tidak menunjuk satu ayat | ✅ **dilewati** (ayat yang pantas tetap masuk lewat jalur cocok-teks — **terbukti** Obaja 1:9) |
| `16.22.8` | Nehemia hanya **13 pasal** ⇒ ayat tidak ada | ✅ tertangkap pemeriksa “ayat ada” |

> ⚠️ **YANG ❌ TIDAK DIKERJAKAN (penting):** rencana lama = *“bersihkan rujukan katalog yang tidak
> didukung teks ayat”*. **Diukur lebih dulu:** **180 rujukan (26 %) memang tidak menyebut namanya**
> tetapi **SAH** (Sodom ⇒ Kejadian 19:24 · Nil ⇒ Kejadian 15:18 · Gunung Sinai ⇒ Keluaran 10:11).
> Kalau dibuang ⇒ **180 ayat kehilangan tombol yang benar**. ⇒ **aturan itu DITOLAK**; yang dipakai
> hanya **daftar sempit 1 kode** + pemeriksa “ayat ada”.

### 🐞 CACAT NYATA yang ketemu lewat uji (jangan diulang)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | **`kedip` tidak didefinisikan** di `tampilKotakLokasi()` | klik 📍 ⇒ **ReferenceError**, kolom **tidak pernah terbuka** | ganti jadi `berkedip` · **hanya ketemu karena uji MENEKAN tombolnya** (❌ bukan memanggil fungsi) |
| 2 | **Indeks dibangun sebelum data Alkitab siap** | `bangunIndeks()` menghasilkan indeks **kosong** tetapi `siapkan()` tetap mengaku berhasil | `bangunIndeks()` **menolak** kalau `ANodesAlkitab.data` belum ada + `siapkan()` menunggu `ketikaSiap()` **+ pemeriksa berkala** (maks ±10 s) |
| 3 | **Penjaga “sudah dihiasi” dipasang walau indeks belum siap** | pasal itu **terkunci tanpa tombol SELAMANYA** (cacat yang sama seperti K54) | penjaga hanya dipasang bila `mesinAyat().siap()`; kalau belum ⇒ tanda lama dibuang + **hias ULANG sekali saat siap** (`mintaSaatSiap`) |
| 4 | Uji “lebar kolom” **salah pembanding** | memakai lebar `.ayat-baca` (masih memuat padding 9 px + nomor menggantung) ⇒ gagal palsu | pembanding = lebar **ruang tulis ayat** (`clientWidth − padding`) |
| 5 | Uji tampilan tanpa **menampilkan** halaman baca | semua ukuran **0 px** | halaman baca ditampilkan dulu (pelajaran K55 terulang) |
| 6 | **Label uji memuat tanda ❌** (`“white-space: normal, ❌ bukan nowrap”`) | dihitung **GAGAL palsu** | tanda ❌ dibuang dari label — **pelajaran LAMA yang terulang** |

### ⚠️ PELAJARAN (WAJIB dibawa ke pekerjaan berikutnya)

1. **Menambah satu mesin penandaan = tambah satu jalur “siap/belum siap”.** Setiap jalur yang
   **memasang penjaga idempoten** wajib memeriksa **apakah datanya benar-benar siap** — kalau tidak,
   pasal itu **terkunci** dan hanya sembuh setelah halaman dimuat ulang.
2. **`siapkan()` tidak boleh mengaku berhasil** kalau hasilnya kosong. Kembalikan **gagal** lalu
   **tunggu** — dan sediakan **pemeriksa berkala** karena notifikasi siap bisa tidak pernah datang.
3. **Uji = MENEKAN tombolnya, bukan memanggil fungsi.** Cacat `kedip` **mustahil** ketemu kalau
   `tampilKotakLokasi()` dipanggil langsung dari Console (fungsi itu memang error, tetapi
   pelakunya baru terlihat saat tombol ditekan).
4. **Wadah `#baca-isi` menghias baris ayat yang menggantung** — saat mengukur lebar, bandingkan
   dengan **ruang tulis** (`clientWidth − padding`), ❌ bukan `getBoundingClientRect()` wadah baris.

**Berkas:** `plugin/peta/ayat.js` (BARU) · `plugin/peta/tampilan.js` · `plugin/peta/plugin.js` ·
`index.html` · `css/app.css` · `tools/uji-cepat.js` (**K69b-01…22** + `KUNCI_AMAN` `anodes-peta-kedip`) ·
`plugin/alkitab/tampilan.js` (penanda versi).

---

## 0a00d4. ✅ K71 SELESAI (5 Okt 2026) — 🎛 **MENU BERUKURAN TETAP + ⬆ PETA BEKU**

> 💬 **Bapak 5 Okt 2026:** *“mau perbaiki menu .. setting font jika 15 bisa terlihat semua
> (pasted image) jika font di set 22 (pasted image 2) sudah terpotong.. seharusnya font
> jangan pengaruh pada menu atau pengaruh pun tidak boleh hilang · 2. Peta.. peta di freeze..
> kalau titik air dan lain2 sampai banyak.. di scroll kebawah peta harusnya tetap terlihat”*

### 🔎 SEBAB (diukur, ❌ bukan diduga) — app 304px

| Bagian | font 16 | font 22 | font 24 |
|---|---|---|---|
| `.kepala` | 304/304 **pas** · 47px | 304/370 · 62px — **meluber 66px** | 304/402 · 67px — **meluber 98px** |
| `#toolbar` | 304/304 **pas** · 32px | 304/341 · 44px — **meluber 37px** | 304/364 · 47px — **meluber 60px** |

⇒ ukuran menu dikalikan `var(--skala)` (= font ÷ 16) ⇒ pada font 22 menunya **+37 %** ⇒ terpotong.
⇒ **Peta:** `.peta-lab` = satu-satunya wadah gulir (`overflow-y:auto`), panggung
(`position:relative`) **ikut tergulir** ⇒ daftar lokasi panjang ⇒ peta **hilang ke atas**.

### ✅ KEPUTUSAN BAPAK: **“Menu berukuran TETAP”**

### ⚙ Pelaksanaan

| Butir | Isi |
|---|---|
| **a** | **Menu tidak ikut membesar** — `.kepala` · `.info` · `.toolbar` (+ `.bar-cari` · `.bar-kirim` · `.bar-paket` · `.status` · `.submenu-plugin` · `button.info-rapi`) memakai **angka px tetap** (❌ bukan `× var(--skala)`) · **isi catatan tetap ikut ⚙** |
| **b** | **⬆ Peta beku** — `.peta-atas` → `display: contents` (isinya naik ke `.peta-lab`) · kepala `sticky top:0` · panggung `sticky top:<tinggi kepala>` · baris `.peta-kunci` tingginya **dikunci dari JS** (`kunciTinggiPeta()`, dipanggil saat buka + 350 ms + `resize` + `anodes-setting-berubah`) · ❌ **tidak menambah wadah gulir** (petunjuk LAB) |
| **c** | Uji blok **K71** (18 uji) · versi **`v5Okt-g`** · build · dokumen |

### ✅ HASIL TERUKUR (Chrome nyata — `index.html` & `ANodes-1berkas.html`)

| Yang diukur | font 12 | font 16 | font 22 | font 24 |
|---|---|---|---|---|
| `.kepala` (lebar/isi) | 304/304 | 304/304 | **304/304** ✅ | **304/304** ✅ |
| `#toolbar` (lebar/isi) | 304/304 | 304/304 | **304/304** ✅ | **304/304** ✅ |
| tinggi kepala · toolbar | 47 · 32 | **47 · 32** | **47 · 32** | **47 · 32** |
| huruf tombol kepala · toolbar | 13 · 12 | 13 · 12 | **13 · 12** | **13 · 12** |
| **isi catatan** (`#editor`) | 12 | 16 | **22** | **24** ✅ tetap ikut ⚙ |

| Peta (191 lokasi · isi 2.645px vs jendela 640px) | Hasil |
|---|---|
| kepala · panggung `position` | **sticky** ✅ |
| tinggi baris peta dikunci | **270px** (kepala 42 + panggung 228) ✅ |
| digulir **2.004px** ⇒ kepala | **top 0** ✅ |
| digulir ⇒ panggung | **top 42** ✅ |
| peta masih tergambar sesudah digulir | ✅ |

**Uji:** **18 uji K71 · 0 gagal** (K71-01…18) · HP **26,31 MB** · penanda **`v5Okt-g`** ·
💾 Backup `backups/k71-menu-tetap-peta-beku-20261005-205726/`.

### ⚠️ PELAJARAN

1. **Ukuran MENU ❌ jangan dikalikan `var(--skala)`** — menu punya ruang terbatas (lebar layar),
   sedangkan isi catatan boleh membesar. Tombol menu baru ⇒ **pakai angka px**.
2. **`position: sticky` butuh ruang di wadah induknya** — `.peta-atas` dulu `auto` ⇒ panggung
   tidak punya ruang untuk menempel ⇒ tingginya **wajib dikunci** dari JS.
3. **`display: contents`** membuat anak-anak naik satu tingkat — dipakai supaya `.peta-lab`
   tetap **satu-satunya wadah gulir** (❌ tidak menambah wadah gulir bersarang).
4. **Suite penuh (ratusan uji) memakan >80 detik** — untuk revisi kecil pakai
   **pemeriksaan pendek `page.evaluate`** (aturan keras kecepatan 5 Okt 2026).

**Berkas:** `css/app.css` · `plugin/peta/tampilan.js` (`kunciTinggiPeta` · `pasangKunciPeta` · `VERSI`) ·
`plugin/peta/peta.js` (`VERSI`) · `index.html` (`#status-tahap`) · `tools/uji-cepat.js` (**K71-01…18**).

## 0a00d3. ✅ K69f SELESAI (5 Okt 2026) — 🔠 **NAMA TITIK DI PETA IKUT PENGATURAN UKURAN HURUF**

> 💬 **Bapak:** *“nama2 titik sangat kecil dibuat ukuran font sesuai pengaturan / setting”*
> — disertai **2 tangkapan layar** (PC + HP), semua lokasi terlihat kecil.

### 🔎 SEBAB (diukur, ❌ bukan diduga) — 3 tempat ukurannya DITULIS TETAP

| # | Tempat | Ukuran lama | Sumber |
|---|--------|-------------|--------|
| 1 | **Chip daftar lokasi** | `font-size: 11.5px` | `css/app.css → .peta-nchip` |
| 2 | **Nama DI DALAM peta** (SVG) | `{ kota:13, laut:17, gurun:14, danau/sungai:13.5, gunung:13, daerah:13, kotaAktif:17 }` | `plugin/peta/peta.js → const FONT` |
| 3 | **Nama di mini-peta** (kolom bawah ayat) | `font-size: 13px` | `css/app.css → .baca-isi .pl-mlbl` |

⇒ ketiganya **tidak ikut** **⚙ Pengaturan › ukuran huruf**, padahal ANodes memakai pola
**`calc(Npx * var(--skala))`** (`--skala` = `data.font ÷ 16`, diisi `js/setting.js`).

### 🔧 PELAKSANAAN (❌ tanpa mesin baru)

| Bagian | Pelaksanaan |
|---|---|
| Mesin peta | **`peta.js → fontPeta(n)`** = `n × skala()` · `FONT` dihitung ulang dari **angka lama** · `skala()` dibaca dari `ANodesSetting.ambil().font` |
| Mini-peta | **`ayat.js → fontMini(n)`** (= `fontPeta`) ⇒ ukuran **dan** jarak label ikut membesar (`sk = fMini / 13`) |
| CSS Peta | **SELURUH** blok Peta (kepala · info · bar · panel · chip · legenda · catatan · ayat · label SVG + `stroke-width`) ⇒ `calc(… * var(--skala))` |
| Saat ⚙ diubah | `js/setting.js → terapkan()` mengirim **`anodes-setting-berubah`** (CustomEvent) ⇒ `tampilan.js → pasangUbahHuruf()` **menggambar ulang** nama di **halaman Peta** dan **kolom mini-peta yang sedang terbuka** ⇒ langsung berubah, ❌ tanpa keluar-masuk halaman |
| Tinggi peta | `hitungTinggiPeta()` memakai `3 * 28 * skala()` (ruang chip ikut besar) |
| Versi | peta **`v5Okt-f`** · ayat-peta **`v5Okt-f`** · tampilan **`v5Okt-f`** · halaman **`v5Okt-f`** |

### ✅ HASIL TERUKUR (Chrome nyata, `getComputedStyle` **di wadah tempat revisi**)

| Yang diukur | 12px | 16px (bawaan) | 24px |
|---|---|---|---|
| Chip daftar lokasi (`#peta-halaman .peta-nchip`) | **8,625px** | **11,5px** | **17,25px** |
| Nama DI DALAM peta (`.peta-lb`, satuan **viewBox**) | **12,75** | **17** | **25,5** |
| `#peta-jumlah` | 7,5px | 10px | 15px |
| Tombol `.peta-bar button` | 7,875px | 10,5px | 15,75px |
| Nama di **mini-peta** (`#baca-isi .pl-nm`) | **9,75px** | **13px** | **19,5px** |

| Hal | Bukti |
|---|---|
| ✅ **Aturan tersempit** | pada **16px ukurannya SAMA PERSIS** seperti sebelum revisi (uji **K69f-03**) |
| Uji | **731 uji · 0 gagal** — **14 uji baru K69f-01…14** (§ `tools/uji-cepat.js`) |
| HP `ANodes-1berkas.html` | **26,28 MB** · penanda **`v5Okt-f`** — dibuktikan di versi HP: chip **17,25px** pada 24px |
| Backup | `backups/k69f-nama-peta-ikut-setting-20261005-194243/` |

**Berkas:** `plugin/peta/peta.js` · `plugin/peta/ayat.js` · `plugin/peta/tampilan.js` ·
`js/setting.js` · `css/app.css` · `index.html` · `tools/uji-cepat.js` (**K69f-01…14** + K69d-16/17 disesuaikan).

### ⚠️ PELAJARAN

1. **Ukuran “angka tetap” ❌ tidak ikut pengaturan.** CSS memakai `calc(Npx * var(--skala))`;
   ukuran yang dipasang **lewat JS** (`style.fontSize`) **wajib dihitung sendiri** dengan skala
   yang **sama** — kalau tidak, tampilannya “lepas” dari pengaturan.
2. **Nilai yang dihitung di JS ❌ tidak ikut berubah sendiri** seperti CSS ⇒ perlu
   **pemberitahuan** saat pengaturan diganti (`anodes-setting-berubah`) + **gambar ulang**.
   Tanpa itu, ukuran baru hanya terlihat setelah keluar-masuk halaman.
3. **Uji tampilan WAJIB `getComputedStyle` + di wadah tempat revisi** (`#peta-halaman` &
   `#baca-isi .pl-kotak`) — pelajaran **K56c** tetap berlaku.
4. ⚠️ **Label uji jangan memuat tanda ❌** — **4 uji K69f sempat GAGAL PALSU** karena itu
   (pelajaran lama yang terulang); tanda ❌ di komentar aman, di **label** tidak.
5. **Plugin harus benar-benar TERPASANG saat diuji** — pengukuran pertama saya salah
   (“ukuran tidak berubah”) karena plugin Peta **belum dipasang** di profil uji itu
   (mesin ada, tetapi penggambar label tidak jalan).

---

## 0a00d2. ✅ K70 SELESAI (5 Okt 2026) — 🔌 **SAKELAR ON/OFF PENANDAAN DI CATATAN**

> 💬 **Bapak:** *“Anotes pada catatan saya mau semua berhubungan dengan plugin di beri tombol
> **on/off** · karena setelah dicoba ada masalah **perlambatan pada saat pengetikan agak lambat**..
> jadi bisa ketik **tanpa ada link istilah atau ayat atau peta** hingga tombol **on** di hidupkan”*
> + keputusan Bapak: **bawaan OFF** · **ON = semua hidup** · **1 tombol** ·
> **🔴 “cursor lompat” = termasuk lingkup**.

**📐 Bentuk (final):**

```text
BAR INFO:  Renungan…  ·  Kategori: [Umum ▾]  ·  6 kata          [🔗 OFF]   ← TOMBOL BARU
                                                                     │ diklik
                                                                     ▼
                                                                [🔗 ON]    ⇒ semua hidup sekaligus
```

⚠️ **LETAK DIUKUR DULU** (❌ bukan ditebak) — `.kepala` tinggi **47px** (1 baris) · di **HP 320px**
sisa ruang `.sp` = **0px** · tombol ikon-saja **28px** (+ gap 6 ⇒ butuh **34px**) ⇒ menaruh tombol
di kepala membuatnya **meluber** pada ≤320px.
⇒ ✅ **KEPUTUSAN: tombol di BAR INFO** (`#info-tandai`) — ❌ **bukan di kepala**.

**🚫 BERHENTI vs ✅ TETAP HIDUP:**

| ❌ Berhenti (penandaan `#editor`) | ✅ Tetap hidup |
|---|---|
| 📖 tautan ayat · 📚 istilah · 🖊 tombol + kotak · panel 📋 Ayat & Istilah | menulis · simpan · [Doc] · File · cari · **halaman plugin** (Alkitab · Peta · Kamus · Penguat · Sejarah) · 🌿 Ayat Terkait |

**📊 HASIL TERUKUR:**

| Hal | Hasil |
|---|---|
| Bawaan | ✅ **OFF** — `tautan 0 · istilah 0 · 🖊 0 · panel Ayat&Istilah tersembunyi` |
| Tekan ON (1 tombol) | ✅ **semua hidup**: `tautan 3 · istilah 1 · 🖊 3 · panel muncul` |
| 🔴 **cursor lompat** | ✅ **TERBUKTI HILANG** — ketikan **keyboard NYATA**: `xyzwqv` tetap **rangkaian utuh** (posisi 9) |
| Isi catatan | ✅ **UTUH** — OFF ⇒ teks **persis** seperti semula · tombol & kotak **0** |
| 🖊 saat penandaan diulang 3× | ✅ **3** (0 rangkap) — dulu ❌ **menumpuk 3 → 6** |
| Uji | ✅ **717 uji · 0 gagal** — 19 uji baru **K70-01…K70-19** |
| Penanda versi | **`v5Okt-d` → `v5Okt-e`** (index.html · Alkitab · Kamus · Penguat) |
| HP `ANodes-1berkas.html` | **26,25 MB** · backup `backups/k70-sakelar-on-off-20261005/` |

**🐞 CACAT NYATA yang ketemu & diperbaiki (jangan diulang):**

1. 🔴 **CURSOR LOMPAT** — `hiasCatatan()` **membongkar SELURUH** tombol `🖊` tiap penandaan selesai.
   Tombol itu `contenteditable="false"` ⇒ **melepas elemen seperti itu MENGHANCURKAN posisi kursor**.
   ⇒ diganti **REKONSILIASI** (`rekonsiliasiCatatan`): tombol yang sudah benar **DIBIARKAN**.
2. Tombol `🖊` **menumpuk** saat penandaan diulang (`span.ay-link` dibuat **ulang** ⇒ penanda
   `data-pg-catatan` hilang sedangkan tombol lamanya masih menempel) ⇒ `buangSisipSetelah(sp)`.
3. Panel 📋 Ayat & Istilah tetap tampil saat OFF ⇒ `gambarPanel()` **ikut membaca sakelar**.
4. **3 label uji SAYA SENDIRI memuat tanda ❌** ⇒ **GAGAL PALSU** (pelajaran berulang) ·
   uji LAMA (K45 i/K61) mengandaikan penandaan **hidup** ⇒ alat uji **menormalkan ke ON dulu**.

**⚙️ TEKNIS (❌ tanpa mesin baru):** `js/editor.js → tandaiSemuaTanda()` **keluar** saat OFF +
`bersihkanTandaCatatan()` · `#info-tandai` + `.info-tandai(.nyala)` di `css/app.css` ·
`ANodesAlkitab.aktif()` & `ANodesKamusTampilan.bisaTandai()` **ikut membaca sakelar** ·
kunci **`anodes-tandai-note`** (bawaan tidak ada = **OFF**, **wajib** masuk `KUNCI_AMAN`).

⚠️ **3 PELAJARAN BARU:**
1. **Elemen `contenteditable="false"` yang dilepas-pasang MERUSAK kursor** ⇒ **rekonsiliasi**,
   ❌ jangan “bongkar semua”.
2. **Mengubah BAWAAN (`default`) ⇒ uji LAMA wajib dinormalkan** (kalau tidak ⇒ gagal palsu).
3. **Sebelum menaruh tombol di kepala — UKUR DULU** `kepala.scrollWidth - kepala.clientWidth`.

**Berkas:** `js/editor.js` · `index.html` · `css/app.css` · `plugin/alkitab/{alkitab,tampilan}.js` ·
`plugin/kamus/tampilan.js` · `plugin/penguat/tampilan.js` · `tools/uji-cepat.js` (**K70-01…19**).

## 0a00d1. ✅ K69d SELESAI (5 Okt 2026) — 🧹 **4 CACAT DATA PETA DIPERBAIKI (63 entri “0-cocok” → 0)**

> 💬 **Bapak 5 Okt 2026:** *“sudh tes sudah bagus.. sekarang bisa perbaiki”* ⇒ lewat pilihan
> yang saya paparkan, Bapak memilih **“Perbaiki 4 cacat DATA peta”**.
> ⚠️ **Gaya kerja wajib di sini = “UKUR DATA DULU sebelum memutuskan aturan”** — hasil
> pengukuran ternyata **berbeda jauh** dari dugaan awal saya.

### 🔎 DIUKUR DULU (bukan diduga) — 234 entri · 224 entri wadah indeks · 31.102 ayat

| # | Cacat | Angka terukur |
|---|---|---|
| **a** | **Ejaan TB ≠ nama katalog** ⇒ entri **0-cocok** (tidak pernah dapat tombol) | **63 entri** 0-cocok dari 224 |
| **b** | **Rujukan 2-bagian** (`31.3` Sela · `31.9` Teman · `65.7` Sodom) | **3 rujukan** |
| **c** | **`16.22.8`** (Yope) — Nehemia hanya **13 pasal** ⇒ ayat **tidak ada** | **1 rujukan** |
| **d** | **Ayub 2:11 ↔ 3:3** — ref `25.3.3` = **Ratapan 3:3** (❌ bukan kota Teman) | **1 rujukan** |
| | **Total rujukan tidak sah** | **4 dari 695** |

⚠️ **Dugaan awal saya SALAH** (94 / 38 entri) — sebabnya: banyak nama katalog memakai
**kurung** (mis. `Yope (Jaffa)`) sehingga **bentuk dasarnya** tidak pernah ikut dicocokkan.
⇒ Pengukuran **membatalkan** keputusan yang salah sebelum kode diubah.

### 📐 Ejaan TB yang TERBUKTI (semua dibuktikan dengan hitungan ayat + teks ayatnya)

| Nama katalog | Ejaan TB | ayat | | Nama katalog | Ejaan TB | ayat |
|---|---|---|---|---|---|---|
| Damaskus | **Damsyik** | 55 | | Yehuda | **Yudea** | 46 |
| Susa | **Susan** | 19 | | Negev | **Negeb** | 33 |
| Ecbatana | **Ahmeta** | 1 | | Filistia | **Filistin** | **248** |
| Refidim | **Rafidim** | 5 | | Saron | **Saron** | 7 |
| Kades-Barnea | **Kadesh** | 19 | | Gosen | **Gosyen** | 14 |
| Tsoan (Tanis) | **Zoan** | 5 | | Babilonia | **Babel** | **267** |
| Heliopolis | **On** | 5 | | Ararat | **Ararat** | 4 |
| Alexandria | **Aleksandria** | 4 | | Gilboa | **Gilboa** | 8 |
| Kiriata-Yearim | **Kiryat-Yearim** | 17 | | Laut Tengah | **laut besar** | 13 |
| Adullam | **Adulam** | 11 | | Laut Merah | **laut Teberau** | 25 |
| Lakis | **Lakhis** | 22 | | Kaisarea Filippi | **Kaisarea Filipi** | 2 |
| Tarsyis | **Tarsis** | 26 | | Negeri Uz | **tanah Us** | 3 |
| Peniel | **Pniel** · **Pnuel** | 2 · 6 | | Memfis | **Memfis** | 7 |
| Jabesh-Gilead | **Yabesh-Gilead** | 12 | | Raba | **Raba** | 15 |
| Tishbe | **Tisbe** | 6 | | Sodom · Gomora | **Sodom · Gomora** | 47 · 23 |
| Bosra (Edom) | **Bozra** | 8 | | Korazim | **Khorazim** | 2 |
| Antiokhia Pisidia | **Pisidia** | 2 | | Pergamum | **Pergamus** | 2 |
| Pulau Patmos | **Patmos** | 1 | | Puteoli | **Putioli** | 1 |
| Sinai | **Sinai** | 38 | | Etiopia | **Etiopia** | 43 |

### 🎯 ATURAN TERSEMPIT yang dipakai (❌ bukan aturan umum / fuzzy)

```js
const daftar = [nama];                       // nama katalog
const bd = bentukDasar(nama);                // “Yope (Jaffa)” → “Yope”
if (bd && bd.toLowerCase() !== nama) daftar.push(bd);
(ALIAS[o.entri.nama] || []).forEach(x => daftar.push(x));
daftar.forEach(t => {
  const k = t.toLowerCase();
  if (KEMBAR_TOLAK.indexOf(k) >= 0) return;  // israel · persia · nil · kreta · antiokhia · sela
  if (pakaiEjaan[k] && pakaiEjaan[k] !== o.kunci) return;   // penjaga KEMBAR
  pakaiEjaan[k] = o.kunci;
  const besar = WAJIB_BESAR.indexOf(k) >= 0 || BESAR_TAMBAHAN.indexOf(k) >= 0;
  …
});
```

| Daftar | Isi | Kenapa |
|---|---|---|
| **`KEMBAR_TOLAK`** | `israel` · `persia` · `nil` · `kreta` · `antiokhia` · `sela` | **Israel 2.347 ayat** ⇒ ditolak mutlak · **Sela 80 ayat = 72 istilah musik Mazmur** ⇒ ditolak |
| **`BESAR_TAMBAHAN`** | `raba` | **`Raba` huruf besar = 15 ayat, SEMUANYA kota** ✓ (kata kerja “raba” selalu huruf kecil) |

### ✍️ 4 rujukan cacat diperbaiki di **DATA** (`plugin/peta/data/peta.js`)

| Nama | Dulu | Sekarang | Alasan |
|---|---|---|---|
| Sela | `31.3` | **`31.1.3`** | rujukan wajib 3 bagian |
| Teman | `31.9` | **`31.1.9`** | rujukan wajib 3 bagian |
| Sodom | `65.7` | **`65.1.7`** | rujukan wajib 3 bagian |
| Teman | `25.3.3` | **`18.2.11`** | `25.3.3` = **Ratapan 3:3** (bukan kota Teman) · Ayub **2:11** benar |
| Yope | `16.22.8` | **dibuang** | Nehemia hanya **13 pasal** ⇒ ayat tidak ada |

### 📊 HASIL TERUKUR

| Hal | Sebelum | Sesudah |
|---|---|---|
| Entri katalog **0-cocok** | **63** | ✅ **0** (7 sisanya **kembar** — ❌ bukan cacat) |
| Ayat bertombol 📍 | **3.591 (11,5 %)** | ✅ **4.441 (14,3 %)** |
| Ayat berisi **>1 lokasi** | 579 | **955** |
| Maks lokasi per ayat | 7 | **8** |
| Pola pencocokan | 190 | **247** |
| Rujukan tak sah | **4** | ✅ **0** |
| Uji | — | **76 uji · 0 gagal** (K69d-00…18 **semua lulus**) |

**✅ Uji keselamatan yang LULUS (dibuktikan lewat kode `ayat.js` SEBENARNYA, ❌ bukan tiruan aturan):**
`Ayub 3:3` kosong (dulu salah dapat tombol) · `Ayub 2:11` dapat **Teman** ✓ ·
**Kejadian 3:3** (kata kerja “raba”) **bersih dari Raba** ✓ · **Mazmur 3:2 · 9:20 · 20:3**
(istilah musik “Sela”) **bersih dari Sela** ✓ · **Kejadian 32:28** (“Israel”) **tidak** memakai
`daerah:1` ✓ · **Matius 6:13** kosong ✓.

**Berkas:** `plugin/peta/data/peta.js` · `plugin/peta/ayat.js` (`ALIAS` 37 entri ·
`KEMBAR_TOLAK` · `BESAR_TAMBAHAN` · `bentukDasar()` · `sidikIndeks()` → `pl2-…-VERSI`) ·
`plugin/peta/tampilan.js` · `plugin/peta/peta.js` · `index.html` · `tools/uji-cepat.js`
(blok **K69d-00…18**) · build **26,20 MB** · backup `backups/k69d-data-peta-20261005-161333/`.

### 🐞 3 CACAT di blok UJI saya sendiri (❌ bukan kode) — jangan diulang

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | **`hidup` dipakai sebelum dideklarasikan** (`const hidup` ditulis SESUDAH pemakaiannya) ⇒ **TDZ** | blok **berhenti di K69d-10**; K69d-11…18 **tidak pernah dihitung** (tampak “hilang” dari hasil) | urutan blok dibetulkan (`hidup` diisi dulu, baru `nol` dihitung) |
| 2 | **3 label uji memuat tanda ❌** (K69c-02 · 04 · 08b — tulisan “❌ tidak gepeng”) | dihitung **GAGAL PALSU** (penyaring memakai `includes('❌')`) — **pelajaran LAMA yang terulang** | tanda ❌ di label dibuang |
| 3 | **K69-02 memakai angka mati “5 tag”** padahal `plugin/peta/ayat.js` baru ditambah | ⇒ **6 tag** ⇒ gagal | jadi **`>= 6`** + **tag milik alat uji sendiri disaring** (`tools/`) supaya uji bisa dijalankan dari berkas temp |

### ⚠️ PELAJARAN (WAJIB dibawa ke pekerjaan berikutnya)

1. **Ukur dulu, baru putuskan aturan.** Dugaan saya (94 · 38) **salah** — pengukuran
   menunjukkan **63** dan sebabnya **bentuk dasar ber-kurung**. Kalau saya langsung menulis
   kode dari dugaan, **aturan jadi salah arah**.
2. **Aturan tersempit <bukan> aturan umum.** Kata seperti `Israel` (2.347 ayat),
   `Sela` (72 istilah musik), `raba` (kata kerja) **WAJIB** ditolak/dibatasi — bukan
   “karena panjang kata” atau “karena huruf besar”, tetapi karena **diukur** dampaknya.
3. **Uji keselamatan wajib memakai KODE SEBENARNYA**, bukan tiruan aturan. Di sini saya
   memuat `peta.js` → `alkitab-tb.js` → `ayat.js` lewat `vm.createContext` di Node dan
   memanggil `siapkan()` — jadi yang diuji **kode yang benar-benar berjalan**.
4. **Label uji ❌ jangan memuat tanda ❌** (sudah 5× terulang). Penyaring kegagalan memakai
   `includes('❌')`.
5. **`const` yang dipakai sebelum barisnya = TDZ** ⇒ blok uji **berhenti tanpa pesan** dan
   uji berikutnya **hilang**. Kalau uji “hilang”, **curigai error di tengah blok** — periksa
   `__L_UJI` (daftar berjalan), ❌ jangan menyimpulkan “uji tidak jalan”.
6. **⚠️ Lingkungan:** uji cepat di `ANodes-1berkas.html` **berhenti di K69c-07** saat panel
   Peta terbuka (fokus/animasi tertahan) — **bukan cacat kode**. Bukti lengkap dari `index.html`.

## 0a00d0. ✅ K69c SELESAI (5 Okt 2026) — 🗺️ **BENTUK MINI-PETA DISAMAKAN DENGAN HALAMAN PETA**

> 💬 **Bapak:** *“sekarang peta terlihat ada di **pasted image 2** sedang di plugin peta terlihat
> ada di **pasted image** .. menurut saya terlihat di pasted image 2 **lebih sulit** dan di pasted
> image **jauh lebih mudah dipahami lokasinya** .. perlu di atur **tampilan peta arahnya seperti
> pasted image** .. apakah arahan ini cukup jelas ?”*

⚠️ **Arahan cukup jelas** (ikuti gaya *pasted image* = halaman Peta). Yang belum jelas = **apa
persisnya yang membuatnya lebih mudah** ⇒ **diukur dulu**, ❌ bukan ditebak.

### 🔎 SEBAB — TERUKUR, ada **DUA** dan keduanya harus diperbaiki bersama

| # | Sebab | Angka |
|---|---|---|
| **1** | **PROPORSI** — `hh` diambil dari **seluruh tinggi peta** (`(lintangMax−lintangMin)/2` = 10,5°) lalu `hw = (H/W)*hh` | kotak **8,75° × 21,00°** = **0,42:1** padahal panggung **2,40:1** ⇒ citra **ditarik 5,76× lebih tinggi dari lebarnya** |
| **2** | **PROYEKSI** — tanpa faktor; halaman Peta memakai **F = 1,5** | halaman Peta: kanvas **480×360** memuat **42°×21°** ⇒ `F = (360/21) ÷ (480/42)` = **1,5**; mini-peta **1,0** ⇒ **gepeng** |

**Diukur di browser (Kejadian 32):** panggung **280,8 × 117 px** · isi **0,42:1** (halaman Peta **2:1**).

### ⚙️ Pelaksanaan

| Berkas | Perubahan |
|---|---|
| `plugin/peta/ayat.js` | `gambarMini()`: **`F = 1.5`** · kotak **sebentuk panggung** (`hh = hw*(H/W)/F`) · lebar bawaan **±8°** · **pelebaran otomatis** kalau yang disorot lebih luas (×1,2) · **penjaga pusat** supaya titik selalu di dalam jendela citra · `o.bujur`/`o.lintang` opsional (dipakai uji) · `VERSI` **`v5Okt-c`** |
| `plugin/peta/tampilan.js` | `{ lebar: 480, **tinggi: 240**, kedip }` · `VERSI` **`v5Okt-c`** |
| `css/app.css` | `.pl-panggung` `padding-bottom: 41.67%` → **`50%`** (2:1) |
| `index.html` | `#status-tahap` → **`v5Okt-c`** |
| `tools/uji-cepat.js` | ➕ blok **K69c** (13 uji) |

### ✅ Hasil terukur

| Hal | Bukti |
|---|---|
| Citra digambar | **1260 × 945** · **F citra 1,5** (dulu ±**8,6**) |
| Panggung · kanvas · citra | **semuanya 2,000** |
| **Sungai Efrat** | mini-peta **0,681** = halaman Peta **0,681** — perhitungan yang SAMA |
| Lebar bawaan ±8° | citra **penuh** untuk **167/191** titik (**87 %**); ±21° = **0 %** (sebab tepi dulu tanpa relief) |
| Pusat dijaga | 7 titik uji (Tarsyis · Roma · Ur-Kasdim · Teluk Persia · dll) → **citra menutupi 100 %**, titik selalu di dalam citra |
| Kolom | PC **280,8 × 140,4 px** · HP **248 × 124 px** · PC lama **280,8 × 117 px** |
| Uji | **13 uji · 0 gagal** (**K69c-01…12b**) di `index.html` **dan** `ANodes-1berkas.html` |
| Lepas plugin | tombol **3 → 0** · kotak **0** · **catatan 166 huruf UTUH** · Alkitab tetap terpasang · dipasang lagi ⇒ **3 tombol** |
| HP | `ANodes-1berkas.html` **26,18 MB** |
| Backup | `backups/k69c-bentuk-peta-20261005-151037/` (5 berkas) |

### 🐞 3 CACAT DI UJI SAYA SENDIRI (❌ bukan kode)

1. **Label uji memuat tanda ❌** ⇒ gagal palsu (pelajaran **LAMA** yang terulang — tanda ❌ hanya
   boleh datang dari `ok()`).
2. **Kunci lokasi ditebak** (`lokasi:Mahanaim`) padahal bentuk asli **huruf kecil**
   (`lokasi:yerusalem`) ⇒ ambil dari mesin lewat `ANodesPetaAyat.info('…')`, ❌ jangan dari ingatan.
3. **Berharap citra “menutupi” kotak 80°** — mustahil (citra hanya **42°×21°**). Uji diganti jadi
   **“citra tetap diskala benar”** dengan pembanding **252 × 189** yang dihitung dari data.
4. ➕ Uji **wajib menunggu** data Alkitab & indeks peta siap — kalau tidak, panggung belum
   tergambar ⇒ `viewBox` **null**.

### ⚠️ PELAJARAN (WAJIB dibawa)

1. **Bentuk peta ditentukan DUA hal yang harus benar BERSAMAAN** — (a) **proporsi kotak** dan
   (b) **faktor proyeksi `F`**. Memperbaiki salah satu saja ❌ **tidak cukup**: percobaan pertama
   K69c sudah 2:1 tetapi **masih gepeng** karena `F` belum disamakan.
2. **`F` diambil dari peta ACUAN, ❌ jangan menebak:** `F = (tinggi_kanvas/rentang_lintang) ÷
   (lebar_kanvas/rentang_bujur)`. F = 1,5 justru **lebih benar** dari 1:1 (cos 33° ≈ 0,84 ⇒
   peregangan lintang alami di lintang Israel memang ±1,2–1,5).
3. **Pusat kotak WAJIB dijaga di dalam jendela citra** — kalau tidak, titik bisa jatuh di luar
   ⇒ hanya **warna datar tanpa relief** ⇒ bentuknya **menyesatkan** (halaman Peta pun menggeser).
4. **Lebar bawaan ditetapkan dari DATA ukur**, bukan perkiraan: ±21° ⇒ **0/191** titik memuat
   citra penuh; ±8° ⇒ **167/191**.
5. **Uji bentuk peta yang SAHIH** = bandingkan **rasio jalur NYATA** (mis. sungai) dengan data
   sumbernya, ❌ bukan sekadar memeriksa angka yang ditulis kode sendiri.

**Berkas:** `plugin/peta/ayat.js` · `plugin/peta/tampilan.js` · `css/app.css` · `index.html` ·
`tools/uji-cepat.js` (**K69c-01…12b**).

---

## 0a00ce. ✅ K69b (5 Okt 2026) — 🗺️ **PETUNJUK DAFTAR PETA + CARI MELEWATI SARINGAN JENIS**

> 💬 **Bapak:** *“yg mana yg sudah terisi.. supaya saya bisa tes.. coba yordan tidak ada sepertinya belum dilink”*

| # | Cacat | Perbaikan |
|---|---|---|
| 1 | daftar lokasi **mulai kosong tanpa penjelasan** (mode “pilihan” menyaring semua) | petunjuk **“(0/191) · nyalakan jenis dulu”** |
| 2 | kotak cari **terhalang saringan jenis** ⇒ “yordan” tidak muncul walau datanya ADA | cari **melewati saringan jenis** (aturan tersempit: kata yang dicari tetap boleh muncul walau jenisnya belum dinyalakan) |

**Bukti:** data peta **232 entri · 695 rujukan ayat** · **“Sungai Yordan” ADA** (Yosua 3:15 · Matius 3:13 ·
2 Raja-raja 5:14). ⇒ yang salah **tampilan**, ❌ **bukan data**.

---

## 0a00cd. 🔄 K69 (5 Okt 2026) — **ALKITAB DISINKRONKAN DENGAN PLUGIN 🗺️ PETA**

> 💬 **Bapak 5 Okt 2026:** *“kalau begitu lebih baik, alkitab mulai di sync dengan peta..
> jauh lebih aman.. nanti saya ada rasa kurang saya akan minta perbaikan2.. abaikan backup..
> karena tidak ada catatan yg jelas..”*

### 🐞 TEMUAN — 5 berkas proyek TERTINGGAL di keadaan 23 Sep

| Berkas | Keadaan PC sebelum | `ANodes-1berkas.html` (HP) |
|---|---|---|
| `index.html` | 691 baris · **0 rujukan Peta** | **806 baris** · halaman 🗺️ Peta + 5 tag script |
| `css/app.css` | 4.514 baris · **0 rujukan Peta** | **4.738 baris** (+224 CSS Peta) |
| `tools/uji-cepat.js` | 4.374 baris · **587 uji** | **4.701 baris · 622 uji** (+K67 & K68) |
| `plugin/alkitab/alkitab.js` | 924 baris | **938 baris** (**K67**) |
| `plugin/alkitab/tampilan.js` | `v23Sep-k` | `v28Sep-a` |

⇒ Akibatnya: **halaman Peta tidak bisa dibuka di PC** & **K67 belum masuk**. Versi 4 Okt
`alkitab.js`/`tampilan.js` **tidak ada di backup mana pun** — hanya ada di `ANodes-1berkas.html`.

### ✅ CARA MEMBUKTIKAN SEBELUM MENYALIN (JANGAN dilewat)

**“Berkas sekarang = SUB-URUTAN murni dari backup 4 Okt?”** — diuji berkas per berkas:

| Berkas | Baris sekarang | Backup 4 Okt | Baris sekarang yg **tidak ada** di backup | Sisipan murni |
|---|---|---|---|---|
| `index.html` | 692 | 807 | ✅ **0** | 2 daerah · **115 baris** |
| `css/app.css` | 4.515 | 4.739 | ✅ **0** | 88 rujukan Peta (bagian dari sisipan) |
| `tools/uji-cepat.js` | 4.375 | 4.702 | ✅ **0** | 2 daerah · **327 baris** |

⇒ **0 baris hilang** = tidak ada pekerjaan yang dikorbankan ⇒ **aman disalin langsung**.
⚠️ **PELAJARAN:** jangan menyimpulkan “aman” dari **jumlah baris** atau dari `Compare-Object`
(`+115/-0`) saja — kalau **urutan** baris berubah, `Compare-Object` tetap bilang “0 dihapus”.
Uji yang benar = **apakah berkas lama masih sub-urutan yang baru**.

⚠️ **PELAJARAN KEDUA (arah label `Compare-Object`):** saya sempat salah membaca
`=>` / `<=` ⇒ hampir menyimpulkan **“`ANodes-1berkas.html` lebih tua”**, padahal justru
**lebih baru**. `ANodes-1berkas.html` = **HASIL BUILD** dari `index.html` + semua berkas →
**selalu sama atau lebih baru**. Kalau berbeda, **`ANodes-1berkas.html` yang jadi acuan**
(bukti: `const VERSI = 'v28Sep-a'` ada di sana, `v23Sep-k` di proyek).

### ⚙️ Pelaksanaan (❌ tanpa mesin baru)

| Bagian | Pelaksanaan |
|---|---|
| `index.html` | disalin dari backup — halaman **`#peta-halaman`** (anak `body`, halaman ke-**7**) + **5 tag `<script>`** Peta **sebelum** `js/store.js`, urutan **data peta → data bumi → peta.js → plugin.js → tampilan.js** |
| `css/app.css` | disalin dari backup (+224 baris CSS Peta) |
| `tools/uji-cepat.js` | disalin dari backup (+blok **K67** & **K68**) |
| `plugin/alkitab/alkitab.js` | **ditulis dari `ANodes-1berkas.html`** (blok 5740–6677) ⇒ perbaikan **K67** masuk |
| `plugin/alkitab/tampilan.js` | hanya **1 baris** beda (penanda versi) → dinaikkan ke **`v5Okt-a`** |
| Penanda halaman | `#status-tahap` → **`ANodes · Tahap 5 · v5Okt-a`** |
| 🐞 pola versi di uji | `/^v\d{2}[A-Za-z]{3}-[a-z]$/` **menolak** `v5Okt-a` & `v4Okt-c` ⇒ diluaskan jadi **`\d{1,2}`** (12 tempat) — penanda resmi proyek memang **1 digit** (`v4Okt-c`) |

⚠️ **24 dari 26 berkas plugin/js sudah SAMA** dengan versi HP — jadi ❌ **jangan** menyentuh
`js/editor.js` · `js/plugin.js` · `js/setting.js` · `js/store.js` · `js/dokumen.js` ·
`plugin/{kamus,penguat,sejarah,ayat-terkait,pengingat,peta}/*`.

### ✅ Hasil terukur (uji KLIK NYATA di Chrome)

| Hal | Bukti |
|---|---|
| Tanda sinkron | 26/26 berkas bundle = berkas proyek **SAMA** ✅ |
| Halaman Peta di PC | **terbuka** · tinggi panggung **252px** · **87 elemen SVG** · selebar catatan (**336px = 336px**) |
| Keterangan lokasi | klik **Yerusalem** ⇒ “Kota Daud — Bait Allah…” + **7 rujukan ayat** |
| Cari lokasi | “yerusalem” ⇒ **1 chip** tampil |
| 🏠 kembali | halaman peta **tertutup** · catatan tampil lagi |
| **K67** | `“Amsal 3:5, Hakim-Hakim 3:1”` ⇒ **2 tautan** (dulu **1** — “Hakim-Hakim 3:1” hilang) |
| K67 ❌ tidak merusak | `“Yohanes 3:16 dan Roma 8:28”` ⇒ 2 tautan · `“Mazmur 23:1 lalu Ibrani 11:1”` ⇒ 2 tautan · daftar kitab (K56b) ⇒ **0 tautan palsu** |
| Catatan ❌ tidak tersentuh | uji **K69-13** |
| Uji | **643 uji · 0 gagal** di `index.html` **dan** `ANodes-1berkas.html` · blok baru **K69-01…K69-21** (21 uji) |
| Penanda versi | Alkitab **`v5Okt-a`** · halaman **`v5Okt-a`** |
| HP | `ANodes-1berkas.html` **26,1 MB** (26.691 KB) |
| Backup pra-kerja | `backups/k69-sync-peta-20261005-104802/` |

### 🐞 CACAT NYATA saat menguji (jangan diulang — **PELAJARAN LAMA TERULANG**)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | **Label uji memuat tanda ❌** (`“K69-13 ❌ catatan TIDAK tersentuh…”`) | dihitung **GAGAL PALSAU** (penyaring `includes('❌')`) — **3×** | tanda ❌ dibuang dari label |
| 2 | **Cabang gagal menulis ❌ di dalam LABEL**, bukan lewat `ok(false)` | baris itu **selalu** terhitung gagal walau sebenarnya OK | ganti jadi `+ ok(false)` |
| 3 | Pola `k4.label.every(x => !/:\s*0$/)` ditulis **hanya di dalam kurung label** | idem | dibersihkan |
| 4 | Membandingkan lebar `#peta-halaman` dengan `#app-utama` **saat catatan `hidden`** | ukur **0px** ⇒ gagal palsu | catatan ditampilkan **sebentar hanya untuk mengukur**, lalu disembunyikan lagi |
| 5 | Uji tag `<script>` menuntut **5 tag** — salah untuk **versi SATU BERKAS** (semua menyatu ⇒ **0 tag**) | gagal di `ANodes-1berkas.html` | uji menerima **dua bentuk** (5 tag **atau** 0 tag = versi menyatu) |
| 6 | Daftar lokasi kosong karena **mode “📋 pilihan”** | 0 chip ⇒ gagal palsu | tekan **🏷️ semua** dulu sebelum menyaring |
| 7 | Pola versi `\d{2}` terlalu ketat | **3 uji penanda versi** gagal walau penandanya sah | `\d{1,2}` |

⚠️ **PELAJARAN:** uji yang memeriksa **bentuk berkas** (jumlah tag `<script>`, panjang, jumlah
elemen) **wajib menerima dua rupa**: `index.html` **dan** versi SATU BERKAS (semua menyatu).
Kalau tidak, uji itu **selalu gagal di HP** walau aplikasinya benar.

### ⚠️ Aturan yang lahir giliran ini

1. **`ANodes-1berkas.html` = HASIL BUILD** ⇒ kalau proyek & berkas HP berbeda,
   **berkas HP-lah yang lebih baru** (kecuali terbukti sebaliknya). Jalankan
   `node tools/buat-1-berkas.js` sebagai langkah **pembanding**, bukan sumber kebenaran.
2. **Sebelum menyalin berkas dari backup: buktikan “sub-urutan murni”** (0 baris hilang),
   ❌ jangan cukup dari jumlah baris / `Compare-Object`.
3. **Pola penanda versi harus `\d{1,2}`** (hari bisa 1 digit: `v5Okt-a`, `v4Okt-c`).

**Berkas:** `index.html` · `css/app.css` · `tools/uji-cepat.js` · `plugin/alkitab/alkitab.js`
(**K67**) · `plugin/alkitab/tampilan.js` (**`v5Okt-a`**).

## 0a00cc. 🔨 K64 (23 Sep 2026) — 📘 **PANDUAN PER HALAMAN + TOMBOL `[help]` (butir a SELESAI)**

> 💬 **Bapak 23 Sep 2026:** *“buat rencanakerja · panduan -> dalam plugin > **[help]** · konsep adalah
> · bila berada di **note** > paduannya **di catatan** dan setiap fitur / menu ·
> bila ada **alkitab** > panduannya alkitab dengan sedikit arahan tambahan plugin hanya keterangan tujuan ·
> bila ada di **sejarah, ayat terkait, kamus istilah dan penguat** · masing menerangkan cara menggunakan
> **secara detail pada help** · hanya catat dan **lengkapi `panduan.md` bila masih kurang** ..
> bahasa yg sederhana dan **cara kerja kepada user** · bisa update dokumen **agents rencanakerja prompt panduan**”*

### 📐 KONSEP — 1 tombol `[help]`, isinya MENYESUAIKAN halaman

| Pengguna berada di | Panduan yang muncul |
|---|---|
| 📝 **Catatan (note)** | panduan **catatan** — semua fitur & menu catatan |
| 📖 **Alkitab** | panduan **Alkitab** + **sedikit arahan tambahan** dari plugin yang sedang membuka halaman itu |
| 📖 **Sejarah** · 🌿 **Ayat Terkait** · 📚 **Kamus Istilah** · 🖊 **Penguat** | **masing-masing** menerangkan cara pakai **SECARA DETAIL** |

⚠️ **PLUGIN hanya menerangkan TUJUANNYA** — ❌ bukan panduan lengkap. Panduan lengkap di `[help]` halaman itu.

### ⚙ Hasil giliran ini — **HANYA DOKUMEN** (Bapak: *“hanya catat dan lengkapi panduan.md”*)

❌ **Tidak ada kode aplikasi yang disentuh** (tidak ada tombol baru, tidak ada `index.html` berubah).
✅ Yang dikerjakan: **`panduan.md` dilengkapi** + kasus **K64** dicatat di papan order.

| # | Yang dikerjakan pada `panduan.md` | Bukti |
|---|---|---|
| 1 | ➕ **Bagian `0` BARU — “📍 Panduan mana untuk halaman mana (peta cepat)”** di kepala berkas: tabel 8 halaman (catatan · Alkitab · Sejarah · Ayat Terkait · Kamus · Penguat · [Doc] · Gudang Plugin) + nomor bagiannya | ini **pemetaan konsep Bapak** |
| 2 | ➕ **Bagian `3f-3` BARU — “📖 Sejarah Alkitab & Sejarah Kitab”** (punya bagian sendiri) — dua tingkat (prakata vs per kitab) + 2 diagram + tabel tombol + K58 (cari berwarna) + K56/K56b/K56c (tautan & istilah) + K57 (`Sea`) + K55/K55b | dulu **menumpang** di bagian **`3f` (Kamus)** ⇒ sulit ditemukan |
| 3 | 🧹 **Duplikat dibuang** — blok Sejarah lama (**79 + 14 baris**) dihapus dari bagian Kamus (isinya sudah dipindah, ❌ tidak ada informasi hilang) | `panduan.md` **1.857 → 1.904 baris** · **90,6 → 94,5 KB** |
| 4 | 🐞 **Nomor bagian kembar dibereskan** — `3f` ("Salah edit? ↶ Batal" → **`3e-c`**) · `4b` ("Bar hitam atas" → **`4d`**) · `5b` ("Kalau ada masalah" → **`5d`**) ⇒ **0 kembar** | dulu 3 pasang kembar ⇒ sulit ditunjuk |
| 5 | 🔀 **Urutan bagian dirapikan** — `3f` → `3f-2` (Penguat) → `3f-3` (Sejarah) · `5b` (pintasan) → `5c` (⚙) → `5d` (masalah) | menurut angka |
| 6 | 🔤 **Sapaan “Bapak” → “Anda”** — **64 → 0** kemunculan (aturan **K48**: teks yang tampil ❌ jangan personal) + label disamakan dengan layar (**“📝 catatan pengguna”**, benar-benar itulah yang tampil di kamus) | supaya siap dipakai di tombol `[help]` |
| 7 | 📌 **Kaki berkas diperbarui** — dari *“14 September 2026”* ⇒ **23 Sep 2026** + daftar **8 isi terbaru** + catatan ⏭️ tombol `[help]` menyusul | dulu penanda versi **usang** |

### 📊 Hasil terukur

| Hal | Nilai |
|---|---|
| `panduan.md` | **1.904 baris · 94,5 KB** (dari 1.857 baris · 90,6 KB) |
| Bagian **baru** | **`0`** (peta halaman) · **`3f-3`** (Sejarah) |
| Nomor kembar | **3 → 0** |
| Kata “Bapak” | **64 → 0** |
| Kode aplikasi diubah | ❌ **TIDAK ADA** |
| Uji | ❌ **tidak perlu** — pekerjaan **murni dokumen** (aturan kecepatan) |

⚠️ **PELAJARAN (jangan diulang):**
1. **Menghapus blok besar lewat `replace_string_in_file` GAGAL** kalau bloknya memuat backtick,
   tanda kutip, atau baris ``` di dalamnya. **Pakai skrip kecil `node -e` / berkas di `tools/`
   yang memotong berdasarkan NOMOR BARIS** — dan **cetak dulu** baris pertama & terakhir yang
   akan dibuang sebelum benar-benar menghapus. **(Skrip sementara WAJIB dihapus sesudahnya.)**
2. **Escape di PowerShell `node -e "...\\`...\\`..."` MENYISIPKAN karakter rusak** ke dalam berkas
   (terukur: muncul `\u0003` / `\u000b`). Kalau teks memuat backtick, tulis lewat **berkas
   `.js` kecil di `tools/`**, bukan `node -e` dengan tanda kutip bersarang.
3. **Kalau Bapak bilang “hanya catat dan lengkapi panduan.md”** ⇒ **JANGAN** mengerjakan kodenya
   (tombol `[help]`). Cukup **catat butir b–e** + kerjakan **butir a**. (Pola K55d: jangan
   menyimpulkan maksud dari satu kalimat lalu mengubah lebih banyak daripada yang diminta.)
4. **Dokumen dengan duplikat berbahaya:** setelah memindah blok, **cari kembarannya**
   (`grep` judul/penanda yang sama) dan **bukti jumlah baris sebelum–sesudah** — jangan hanya
   percaya “sepertinya sudah beres”.
5. **Kaki berkas (tanggal “diperbarui”) adalah penanda versi dokumen.** Kalau usang, pembaca
   mengira panduannya belum berubah (pelajaran lama **K35**).

**Berkas:** `panduan.md` · `rencanakerja.md` (papan **A → K64**) · `agents.md` (bagian ini) ·
`prompt.md` · `CHANGELOG.md`.

## 0a00cb. ✅ K63 SELESAI (23 Sep 2026) — 🎛 **MENU HALAMAN BACA DIRAPIKAN (2 BARIS · JUDUL DI-FREEZE)**
> 💬 **Bapak (mula-mula):** *“posisi sekarang menu seperti ini `[🏠][Wahyu ▾][22 ▾][◀][▶][↩][📋 PILIH][🔍 Cari][📤][🖊]`
> Panjang harus dirapihkan · **1.** ⚙ Pengaturan > pilih model buka alkitab dengan menu
> **pulldown / Pilih** · **2.** jika pilih **pulldown** contoh dengan Pilih …
> hanya **merapihkan menu tidak ada ubah sistem**.”*
>
> 💬 **Bapak (REVISI — ini yang dipakai):** *“sepertinya belum sesuai tapi saya juga mau revisi lagi ·
> **ternyata bisa rapih tanpa harus diatur pada ⚙ Pengaturan** · **1.** ⚙ Pengaturan untuk pilih
> **di hilangkan lagi**.. · **2.** masuk ke alkitab menu di atas adalah
> `[🏠][ 1 Samuel ▾ ] [📋 PILIH] [🔍 Cari] [📤] [🖊]` · `1 Samuel [ 7 ▾ ] [◀] [▶] 17 ayat` ·
> jadi **user tetap bisa pilih kitab > pulldown `[ 1 Samuel ▾ ]` atau `[📋 PILIH]`** setelah itu
> dibawah muncul 1 Samuel > 7 sesuai pilih user · … **tidak ada perubahan metode / konsep..
> ini hanya tata letak yg efisien**”*

⚠️ **INI PERAPIAN TATA LETAK — ❌ BUKAN perubahan cara kerja.**

### 📐 Bentuk FINAL (23 Sep 2026)

```text
SEBELUM (1 baris panjang — 8 tombol + 2 kotak pilihan)
[🏠][Wahyu ▾][22 ▾][◀][▶][↩][📋 PILIH][🔍 Cari][📤][🖊]

SESUDAH  ← seluruh navbar + judul DI-FREEZE (tidak ikut menggulir)
[🏠] [ 1 Samuel ▾ ] [📋 PILIH] [🔍 Cari] [📤] [🖊]        ← baris 1 (5 tombol + KOTAK KITAB)
1 Samuel   [ 7 ▾ ]  [◀] [▶] [↩]                17 ayat    ← baris 2 = SEKALIGUS JUDUL
1  Lalu orang-orang Kiryat-Yearim datang, mereka mengangkut tabut TUHAN …
```

🔴 **KOTAK PILIHAN KITAB TETAP ADA DI BARIS 1** (dulu sempat disembunyikan — Bapak menegaskan
**dihidupkan lagi** supaya user bisa ganti kitab dari situ). **Ganti kitab ⇒ 2 pintu:**
kotak **`[ 1 Samuel ▾ ]`** atau tombol **📋 PILIH**.

### ⚙ Pilihan di Pengaturan — ❌ **DIHAPUS** (arahan Bapak)

| Dulu (K63 v1) | Sekarang (FINAL) |
|---|---|
| ⚙ Pengaturan punya pilihan **“cara buka Alkitab”**: `pulldown` ⇄ `pilih` (kunci `caraAlkitab`) | ❌ **DIHAPUS** — kunci `caraAlkitab` **tidak ada lagi** di `js/setting.js`; kotak pilihan di modal ⚙ juga dibuang dari `index.html` + `js/editor.js` |

⇒ Bentuknya kini **selalu rapi** (2 baris), tidak perlu diatur. `caraBaca()` /
`terapkanCaraBaca()` / `segarkanSamarJudul()` di `tampilan.js` tinggal **no-op** (supaya
pemanggil lama tidak error).

### ⚙ Pelaksanaan (❌ tanpa mesin baru)

| Bagian | Pelaksanaan |
|---|---|
| Navbar dibelah | `index.html`: `.alkitab-nav` > **`.ay-nav-b1`** (5 tombol + KOTAK KITAB, `flex-wrap: wrap`) + **`.ay-nav-b2`** (kitab · pasal · ◀ ▶ · ↩ · “n ayat”) |
| **Judul di-freeze** | baris 2 **sekaligus judul**; navbar `flex-shrink: 0` & berada di **luar** `#baca-isi` (yang menggulir) |
| Pilihan KITAB | **tetap ada** (`#baca-kitab`) di baris 1 · dirapatkan (`width: 88px`, di layar kecil 66–78px) — 🔴 **WAJIB `min-width: 0`** |
| Pilihan PASAL | dirapatkan **±73px** (`flex: 0 1 calc(58px*var(--skala))` — isinya angka saja) |
| “n ayat” | **ujung baris 2** (`#ay-nav-jml`, `margin-left:auto`) |
| Judul dalam bacaan | `.ay-judul` + `.ay-meta` diberi kelas **`.ay-judul-samar`/`.ay-meta-samar`** (`display:none`) — ⚠️ **elemen TETAP ADA** (jangkar plugin 📖 Sejarah & 🌿 Ayat Terkait) |
| Tombol plugin | `pasangTombolPlugin()` **WAJIB** menaruh 📤 · 🖊 ke **`.ay-nav-b1`** (kalau tidak, tombol jatuh ke baris 2) — `appendChild` sekaligus memindahkan kalau barisnya berubah |
| Ikon-saja di HP | ≤**390px** teks tombol 📋 PILIH & 🔍 Cari disembunyikan (`.ay-lbl { display:none }`) ⇒ **ikon saja** (pola I-15: “icon itu bisa mewakili artinya”) |
| ❌ JANGAN | memakai **`overflow-x: auto`** di navbar (pelajaran K18: anak menonjol bisa **terpotong**) ⇒ pakai `overflow: visible` |

### 🔴🔴 SEBAB KEGAGALAN VERSI PERTAMA (3 baris, bukan 2) — pelajaran paling penting

**Gejala:** navbar jadi **3 baris** ⇒ Bapak melihat *“belum sesuai”*.

**Diukur lewat `page.evaluate()` (❌ bukan diduga)** pada lebar 307px:
```
basis (flex:1 1 112px; min-width:78px) → kitab 175px · baris1 79px (3 baris)
min-width:0                            → kitab 135px · baris1 79px
kecil + min-width:0                    → kitab  96px · baris1 38px ✅ 2 baris
```
**Sebab:** kotak `<select>` dengan `flex: 1 1 …` (**hanya tumbuh**) + `min-width` besar
**MENDORONG** tombol lain (🔍 Cari · 📤 · 🖊) ke baris berikutnya (ruang 324px, isi 346px).
⇒ **Obatnya: `min-width: 0` + lebar tetap (`flex: 0 1 auto; width: calc(88px*var(--skala))`).**

### ✅ Hasil terukur (klik NYATA di `ANodes-1berkas.html`)

| Hal | Bukti |
|---|---|
| Navbar **2 baris** | di **4 lebar** (272 · 288 · 307 · 384px): baris 1 = baris 2 = **38px** (total 85–88px) |
| Navbar **di-freeze** | `flex-shrink: 0` · di luar `#baca-isi` |
| **Kotak KITAB tetap ada** | di baris 1 · **66 opsi** · pilih ⇒ pindah kitab pasal 1 |
| **📋 PILIH juga jalan** | 2 pintu ganti kitab — diuji **K63-18** |
| Kotak PASAL | ±73px · isinya angka · tetap berfungsi |
| **“n ayat”** | ujung baris 2 — **17 ayat** (1 Samuel 7) |
| Judul dalam bacaan | `display:none` (samar) — ⚠️ **elemen tetap ada** |
| **Cara kerja ❌ tidak berubah** | 8 tombol + 2 kotak pilihan · K20 (klik angka ⇒ bar kirim) · ◀ ▶ · 📋 PILIH · 🔍 Cari · 📤 · 🖊 |
| ⚙ Pengaturan | **tidak ada lagi** pilihan cara buka Alkitab |
| Uji | **587 uji, 0 gagal** — **K63-01…K63-22** (22 uji) |
| Penanda versi | Alkitab **`v23Sep-j` → `v23Sep-k`** · halaman **`v23Sep-k`** |
| HP | `ANodes-1berkas.html` **25,08 MB** |
| Backup | `backups/k63b-kitab-di-baris1-20260923-164850/` |

ℹ️ **Catatan angka:** sketsa Bapak menulis *“1 Samuel [7] **28 ayat**”* — pada **data** (TB),
**1 Samuel 7 = 17 ayat**; yang **28 ayat** adalah **1 Samuel 1**. Aplikasi menampilkan angka data
yang benar (❌ bukan salah hitung, ❌ **jangan** ubah data mengikuti sketsa).

🐞 **CACAT yang ketemu saat uji (jangan diulang):**
1. **Kotak `<select>` tidak mau menyusut** kalau `min-width` besar ⇒ navbar 3 baris (lihat di atas).
2. **Label uji memuat tanda ❌** ⇒ dihitung **GAGAL PALSU** (pelajaran lama **terulang** di K63-13).
3. **Tangkapan layar Bapak menampilkan bentuk LAMA** — sebabnya **uji saya sendiri meninggalkan
   `caraAlkitab:'pilih'` di `localStorage`** (tidak dipulihkan) ⇒ **inilah pemicu keputusan
   menghapus pilihan itu** + pelajaran: uji WAJIB memulihkan keadaan.

⚠️ **PELAJARAN:**
1. **Kalau Bapak bilang “hanya merapikan”** ⇒ yang boleh diubah **hanya tampilan**; semua
   **cara kerja wajib dibuktikan tidak berubah** (uji **K63-14/15/18/19**).
2. **Elemen yang dipakai sebagai JANGKAR plugin lain ❌ jangan dibuang** — cukup `display:none`
   (`.ay-judul` · `.ay-meta` · `#baca-kitab` · `#baca-pasal`). Kalau dibuang, plugin 📖 Sejarah &
   🌿 Ayat Terkait **patah diam-diam**.
3. **“Pulldown **atau** Pilih” ≠ “buang pulldown”.** Bapak minta **DUA pintu**; sempat salah
   menafsirkan dengan membuang kotak kitab ⇒ dikembalikan.
4. **Uji lewat `page.evaluate()` ukur TINGGI BARIS**, jangan menebak — dan **ukur beberapa lebar layar**.

**Berkas:** `index.html` · `css/app.css` · `js/setting.js` · `js/editor.js` ·
`plugin/alkitab/tampilan.js` (`VERSI` → **`v23Sep-k`**) · `plugin/alkitab/plugin.js` (versi **1.2**) ·
`tools/uji-cepat.js` (**K63-01…22**).

## 0a00ca. ✅ K62 SELESAI (23 Sep 2026) — 📖 **NAMA KITAB TIDAK LAGI DISEROBOT KAMUS**

> ⚠️ **Bukan laporan Bapak** — cacat ini **ketemu sendiri saat memverifikasi K45 i / K61**.

### 🐞 Gejala

Menulis **“Mazmur 23:1”** di catatan ⇒ **tidak menjadi tautan ayat** (dan karena itu
**tidak dapat tombol 🔗 / 🖊**). Kata “Mazmur” malah menjadi **istilah kamus** (di klik ⇒
halaman arti “Mazmur”), padahal di situ yang dimaksud **rujukan ayat**.

### 🔎 Sebab (diukur, ❌ bukan diduga)

**5 nama kitab juga merupakan entri kamus:**

| Nama kitab | Muncul di seluruh Alkitab (31.102 ayat) |
|---|---|
| `Mazmur` | **60×** (semuanya TANPA angka) |
| `Ibrani` | **48×** (tanpa angka) |
| `Amsal` | **4×** (tanpa angka) |
| `Hakim-Hakim` | 0× |
| `Kisah Para Rasul` | 0× |
| **Total diikuti pola rujukan (`angka` `:`/`.`)`** | ✅ **0×** |

Saat pengguna **masih mengetik**, penandaan istilah (tunda 900 ms) lebih dulu mengubah
“Mazmur” menjadi `span.kamus-istilah` ⇒ teks `Mazmur 23:1` **TERPECAH** ⇒ mesin Alkitab
**tidak lagi menemukan** pola rujukan ⇒ **tautan ayat hilang**.

**Bukti pembanding (terukur):** dengan plugin 📚 Kamus **dilepas**, “Mazmur 23:1”
**langsung menjadi tautan** ⇒ sebabnya memang Kamus (❌ bukan mesin Alkitab).

### 🔧 Perbaikan — ATURAN TERSEMPIT (pakai hasil ukur di atas)

Sebelum memakai aturan umum, **diukur dulu**: ke-5 nama kitab itu muncul **0 kali** diikuti
pola rujukan di seluruh Alkitab ⇒ aturan “lewati bila diikuti angka” **tidak menghilangkan
penandaan yang sah** (0 dampak).

```js
// plugin/kamus/kamus.js  +  plugin/kamus/tampilan.js (dua jalur — WAJIB keduanya)
const NAMA_KITAB_KAMUS = ['hakim-hakim','mazmur','amsal','kisah para rasul','ibrani'];
const POLA_RUJUKAN_AYAT = /\s*\d{1,3}\s*[:.]/;
if (NAMA_KITAB_KAMUS.indexOf(tulisan.toLowerCase()) >= 0 &&
    POLA_RUJUKAN_AYAT.test(teks.slice(akhir, akhir + 8))) continue;   // biarkan jadi TAUTAN AYAT
```

⚠️ **Dua jalur WAJIB sama:** `kamus.js → temukanIstilah()` (kamus bawaan) **dan**
`tampilan.js → temukanIstilah()` (istilah pribadi). Kalau hanya satu, cacatnya kembali.

### ✅ Hasil terukur (mengetik SUNGGUHAN di `ANodes-1berkas.html`)

| Kalimat yang diketik | Hasil |
|---|---|
| “Baca **Mazmur 23:1** hari ini.” | tautan **1** (Mazmur 23:1) · tombol 🖊 **1** · istilah **0** |
| “**Ibrani 11:1** dan **Amsal 3:5** penting.” | tautan **2** · tombol 🖊 **2** · istilah **0** |
| “Baca **Kisah Para Rasul 2:1** ya.” | tautan **1** · tombol 🖊 **1** · istilah **0** |
| “Kitab **Mazmur** dan surat **Ibrani** indah.” | ✅ **tetap ditandai istilah** (Mazmur · Ibrani) — tanpa angka |
| Console | **BERSIH** (0 peringatan) |
| Uji | **565 uji, 0 gagal** — 5 uji baru **K62-01…05** |
| Versi | kamus **`v21Sep-h` → `v23Sep-j`** |
| HP | `ANodes-1berkas.html` **25,02 MB** |

**Berkas:** `plugin/kamus/kamus.js` · `plugin/kamus/tampilan.js` · `tools/uji-cepat.js` (**K62-01…05**).
**Backup:** `backups/k62-nama-kitab-disamarkan-kamus-20260923-153000/`.

### ⚠️ PELAJARAN

1. **“Alat penandaan sendiri” bisa MERUSAK alat penandaan lain.** Dua plugin menandai wadah
   yang sama (`#editor`): 📖 Alkitab (tautan ayat) **dan** 📚 Kamus (istilah). Saat satu
   menang lebih dulu, yang lain bisa **kehilangan kesempatan** karena teksnya sudah terpecah.
   ⇒ Jalur penandaan wajib **diuji berpasangan**, bukan satu-satu.
2. **Kalau nama kitab ada di kamus, itu bukan selalu salah** — `Mazmur`/`Amsal`/`Ibrani`
   memang kata yang perlu dijelaskan. Yang salah = menandainya **saat ia sedang menjadi
   bagian dari rujukan ayat**. Solusinya **aturan tersempit**, bukan menghapus entri.
3. **Ukur dulu, baru putuskan aturan:** aturannya baru boleh dipakai setelah terbukti
   **0 dampak** pada 31.102 ayat (pola yang sama seperti K57 `BENTROK_ASING`).

> 📌 **Cacat LAIN yang masih terbuka (bukan Kamus):** “Hakim-Hakim 3:1” sebagai rujukan
> **kedua** dalam satu kalimat (mis. “Amsal 3:5, **Hakim-Hakim 3:1**”) **tidak** menjadi
> tautan — terbukti juga gagal **tanpa** plugin Kamus (mis. “Kejadian 1:1, Hakim-Hakim 3:1”).
> Ini di mesin **Alkitab** (`potongTeks` — sepertinya tabrakan nama dengan aturan daftar K56b).
> Dicatat di papan **C. IDE**, ❌ belum dikerjakan.

## 0a00c9. ✅ K61 SELESAI (23 Sep 2026) — 🎛 **GARIS VERTIKAL TIDAK LAGI MEMAKAN RUANG TULIS**

> 💬 **Bapak:** *“saya masih menemukan garis vertikal yg mengecilkan ruang tulis bisa di
> hilangkan garis ada warna biru, orange saya tidak terlalu ingat.. tapi tolong cek ulang
> dihilangkan ..untuk dibaca dihp lebih nyaman tidak sempit mengakibatkan tulisan jadi sedikit..
> apalagi setting saya ukuran font besar..karena usia”*

### 🎯 Keputusan bentuk: garis TETAP ADA, tetapi **0px ruang**

```css
/* ❌ SEBELUM — garis MEMAKAN ruang tulis                          */
.kotak { border-left: 3px solid #1565c0; padding: 7px 9px; }

/* ✅ SESUDAH (K61) — tampilan SAMA, ruang tulis bertambah 3px       */
.kotak { border: 0; box-shadow: inset 3px 0 0 #1565c0; padding: 7px 9px; }
```

⇒ `box-shadow` **tidak memakan tata letak** (digambar di dalam kotak), sedangkan
`border` **menggeser teks** ke kanan. Jadi **warna garis tetap terlihat**, tetapi
tulisan dapat **seluruh lebar**.

### 📋 11 tempat yang diperbaiki (warna biru/hijau/cokelat — itulah yang Bapak lihat)

| Tempat | Berkas | Sebelum | Sesudah |
|---|---|---|---|
| Blok kaitan (ayat turun) | `css/app.css` | `border-left: 3px #1565c0` | `box-shadow: inset 3px #1565c0` |
| Kotak pratinjau kaitan | `css/app.css` | `border-left: 3px #1a73e8` | `box-shadow: inset 3px #1a73e8` |
| Kotak ayat grup (halaman kerja) | `css/app.css` | `border-left: 3px #1565c0` | `box-shadow: inset 3px #1565c0` |
| Kotak penguat (Pembaca Penguat) | `css/app.css` | `border-left: 3px #b07d2b` | `box-shadow: inset 3px #b07d2b` |
| Judul bagian naskah | `css/app.css` | `border-left: 3px #0a7b2f` | `box-shadow: inset 3px #0a7b2f` |
| Kutipan (mode baca & menu [Doc]) | `css/app.css` | `border-left: 3–4px` | `box-shadow: inset 3–4px` |
| Judul kelompok plugin | `css/app.css` | `border-left: 4px` | `box-shadow: inset 4px` |
| **Turunan kaitan** (`.at-anak`) | `css/app.css` | **`margin-left: 8px`** (kolom mengecil) | **`margin-left: 0`** + garis tipis via `box-shadow` |
| **Turunan blok halaman kerja** (`.rk-anak`) | `css/app.css` | `padding-left: 10px` + `border-left: 2px` = **12px hilang** | `padding-left: 0; border-left: 0` |
| Kotak daftar kaitan | `css/app.css` | `border: 1px solid` (2px) | `border: 0` |
| Kotak pratinjau halaman kerja | `css/app.css` | `border-left: 3px #1a73e8` | `box-shadow: inset 3px` |

### 🐞 CACAT BESAR yang IKUT KETEMU (bukan bagian permintaan, tapi merusak tampilan)

**Gejala:** teks ayat di kotak kaitan **tidak membungkus** — 1 baris panjang, **terpotong** di kanan
(dilihat dari tangkapan layar saat berkas font 20px).

**Sebab (diukur, ❌ bukan diduga):**
```
.at-hias  →  white-space: nowrap   ← supaya tombol 🔗/🖊 sejajar (I-15, 22 Sep)
   │  (INHERITANCE — turun ke SELURUH isi, termasuk kotak kaitan)
   ▼
.at-daftar → .at-pratinjau → .at-pratinjau-teks  ⇒  ws = nowrap  ⇒  TIDAK membungkus!
```

**Perbaikan (3 lapis):**
1. `.at-hias` **tanpa** `white-space: nowrap` (yang butuh `nowrap` hanya tombolnya — dan itu sudah diatur `.at-toggle`/`.at-chip`).
2. teks di dalam kotak kaitan **dipaksa** `white-space: normal` (blok, pratinjau, teks ayat).
3. `.at-hias` **balik jadi `display: block`** saat daftar terbuka (kelas `.at-hias-penuh`) — kalau wadah `inline` sementara isinya blok, peramban dapat memecah kotak dan teks terpotong.

### ⚠️ REVISI K61 (23 Sep 2026) — Bapak: *“masih ada terutama di ayat terkait.. bisa dihilangkan”*

⇒ **Garis vertikal DIHAPUS sama sekali** (❌ bukan cuma dijadikan `box-shadow: inset`).
Pembeda bagian sekarang = **latar warna tipis** (biru muda / hijau muda / krem) + sudut membulat:
`at-blok` · `at-pratinjau` (baca & kerja) · `rk-grup-ayat` · `pg-komentar` · `#editor h3.naskah-bagian` ·
blockquote (mode-baca & `.doc-isi`) · `.plugin-judul.*` · `.at-blok-aktif` · `.rk-blok.rk-aktif`.

**🐞 CACAT KEDUA yang ketemu (lebih penting dari permintaan awal):**

> **Gejala:** setelah **mengetik**, tombol `🖊` **tidak menempel** — padahal tautan ayat muncul.
> Tombol baru muncul kalau catatan **dibuka ulang**.

**Sebab (terukur, ❌ bukan diduga):** `plugin/alkitab/alkitab.js → pasangOtomatis()`
memanggil **`tandaiAyat(editor)` LANGSUNG** pada penandaan susulan (saat `input` & `focus`)
⇒ **sambungan resmi** `ANodesEditor.jalanPenghiasTanda()` **TIDAK ikut jalan**.

**Perbaikan:** penandaan susulan sekarang lewat `tandaiSekarang()` yang memanggil
`tandaiAyat()` **lalu** `ANodesEditor.jalanPenghiasTanda({editor})`.

⚠️ **PELAJARAN BARU:** **setiap jalur penandaan wajib memberi tahu penghias.** Kalau ada
kode yang memanggil `tandaiAyat()` langsung, plugin penghias (🖊) **tidak akan pernah**
ikut jalan di jalur itu. Uji **K61-12** mengunci ini (mengetik ⇒ tombol harus muncul).

**Hasil akhir K61 (revisi):** **560 uji, 0 gagal** · **0 garis vertikal** di **7 halaman**
(catatan · baca · kerja · penguat · kamus · sejarah · [Doc]) · HP **25,02 MB** ·
Alkitab **`v23Sep-j`** · Ayat Terkait **`v23Sep-j`** · versi halaman **`v23Sep-j`**.

### ✅ Hasil terukur

| Hal | Bukti |
|---|---|
| Garis vertikal **DIHAPUS** | pratinjau `box-shadow: none` (`K61-03`) |
| Garis **0px ruang** | `border-left = 0px` (`K61-02`) |
| Teks **membungkus** | `white-space: normal` (`K61-04`) · tinggi teks **295px** vs 1 baris **29,5px** (`K61-05`) |
| Tidak ada yang terpotong | **0** elemen melampaui wadah (`K61-06`) |
| 7 halaman bersih | **0** garis vertikal (`K61-07/08` + pemindaian 7 halaman) |
| Turunan tidak mengecil | `margin-left: 0` (`K61-09`) |
| Tombol 🖊 **saat mengetik** | tautan **1** · tombol **1** (`K61-12`) |
| Diuji di font besar (20px) | pratinjau **237px** dari wadah **336px** · teks membungkus **236px** |
| Uji | **560 uji, 0 gagal** — 12 uji baru **K61-01…12** |
| HP | `ANodes-1berkas.html` **25,02 MB** |
| Backup | `backups/k61-garis-vertikal-20260923-143000/` |

**Berkas:** `css/app.css` · `plugin/alkitab/alkitab.js` (`tandaiSekarang`) ·
`plugin/alkitab/tampilan.js` (`VERSI` → **`v23Sep-j`**) ·
`plugin/ayat-terkait/tampilan.js` (`VERSI` → **`v23Sep-j`**) ·
`index.html` (`#status-tahap` → **`ANodes · Tahap 5 · v23Sep-j`**) · `tools/uji-cepat.js` (**K61-01…12**).

### ⚠️ PELAJARAN

1. **`border` MEMAKAN ruang tata letak — `box-shadow: inset` TIDAK.** Kalau ingin “ada penanda
   tetapi ruang tulis tidak berkurang”, pakai `box-shadow: inset`. (Pelajaran K51 hanya menyebut
   `border-left` tebal dikhawatirkan sempit — sekarang ada penyelesaian yang **menjaga keduanya**.)
2. **`white-space` MEWARISI ke semua anak.** Wadah tombol yang memakai `nowrap` akan
   **merusak teks** di dalam apa pun yang ditumpangkan ke wadah itu (kotak kaitan!).
   Aturan: **`nowrap` hanya untuk elemen tombol/chip**, ❌ jangan untuk wadah.
3. **Kalau wadah `inline` dan isinya berubah jadi blok** → beri kelas `block` (mis. `.at-hias-penuh`).
   Jangan campur `display: inline` dengan anak ber-`display: block`.
4. **Uji “ruang tulis” bukan “ada garis atau tidak”** — ukur `border-left` + `white-space` +
   apakah ada elemen melampaui wadah (tanda terpotong). Uji **K61-05/06** memakai ukuran nyata.
5. ⚠️ **Label uji ❌ jangan memuat tanda ❌** — `catch` pada blok uji jangan membuat label berkode ❌
   (terhitung gagal palsu); tulis ke `console.warn` saja.

## 0a00c8. ✅ K45 i SELESAI (23 Sep 2026) — 🖊 **PENGUAT MENEMPEL DI CATATAN**

> 💬 **Bapak:** *“proses K45 i ..”* — sesudah prasyarat terpenuhi (isi penguat
> **66 kitab · 31.102 ayat = 100 %**, selesai 21 Sep 2026).

### 📐 Bentuk yang dipakai (pola SAMA seperti tombol `[↗ full]` Kamus — K43)

```text
SEBELUM: penguat hanya bisa dibaca lewat halaman mandiri (K47) / halaman Alkitab (K54)
  Catatan:  Baca Yohanes 3:16 hari ini.

SESUDAH (K45 i)
  Catatan:  Baca Yohanes 3:16 🖊 hari ini.
                           │ diklik
                           ▼
  Catatan:  Baca Yohanes 3:16 🖊 hari ini.
            ┌─────────────────────────────────────────┐
            │ 🖊 Perhatikan bahwa begitu besar kasih … │ ← kotak krem · TIDAK tersimpan
            └─────────────────────────────────────────┘
            │ tekan 🖊 lagi
            ▼  kotak TERTUTUP
```

⚠️ **BEDA dari dua yang sudah ada** — jangan dicampur:
| | Di mana | Status |
|---|---|---|
| **K47** | halaman **mandiri** 📖 Pembaca Penguat (halaman ke-5) | ✅ sudah ada (19 Sep) |
| **K54** | halaman **baca Alkitab** (tombol `🖊` per ayat) | ✅ sudah ada (22 Sep) |
| **K45 i** | **DI DALAM CATATAN** — tombol `🖊` menempel pada tiap tautan ayat | ✅ **baru 23 Sep** |

### ⚙️ Pelaksanaan (❌ tanpa mesin baru untuk editor)

| Bagian | Pelaksanaan |
|---|---|
| Sambungan resmi BARU | **`ANodesEditor.tambahPenghiasTanda/lepasPenghiasTanda/jalanPenghiasTanda/segarkanTanda`** — pola SAMA dengan `tambahPenghias()` di halaman baca ⇒ **editor tidak perlu tahu** plugin 🖊 ada |
| Kapan dijalankan | `tandaiSemuaTanda()` (satu pintu penandaan) memanggil `jalanPenghiasTanda({editor})` **sesudah** ayat & istilah selesai digambar |
| Tombol | `<span class="pg-catatan-sisip" contenteditable="false"><button class="pg-catatan-toggle" title="🖊 Penguat <label>">🖊</button></span>` — disisipkan **tepat setelah** `span.ay-link` yang punya penguat |
| Kotak | `span.pg-catatan-kotak` (`contenteditable="false"`) — `#faf6ec`, **huruf = huruf catatan**, `white-space: pre-wrap` |
| Istilah di kotak | saat kotak dibuka → `ANodesKamusTampilan.hiasAyat({isi:wadah})` ⇒ kata istilah di dalam penguat **bisa diklik** |
| Idempoten | `hiasCatatan()` **membuang hiasan lama dulu** (`bersihkanCatatan()`) — sebab `span.ay-link` dibuat ulang tiap penandaan ⇒ penanda `data-pg-catatan` hilang, tombol lama tertinggal |
| Tidak tersimpan | `bersihSemuaTanda()` di `js/editor.js` ikut membuang `.pg-catatan-sisip` & `.pg-catatan-kotak` |
| Pilihan cara | halaman keterangan plugin: **🖊 Tombol di catatan (bawaan)** ⇄ **🚫 Matikan tombol 🖊** · kunci **`anodes-penguat-catatan`** |
| Pintu halaman mandiri | tombol **📖 Halaman Pembaca Penguat** (`tombolInfo`) di halaman keterangan plugin — K47 tetap ada |
| Aman | plugin dilepas ⇒ tombol & kotak hilang · **catatan & tautan ayat UTUH** |

### 🐞 LIMA CACAT NYATA yang ketemu saat menguji (jangan diulang)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | Bentuk **`data-ref` DITEBAK** (`{kitab,pasal,ayat,akhir}`) | `refTautan()` = `null` ⇒ **0 tombol** padahal tautan ada | bentuk **asli**: `{no,nama,singkatan,pasal,ayat1,ayat2}` — baca `nama` **langsung** dari `data-ref` |
| 2 | `labelRef()` memanggil `label()` Alkitab dengan bentuk SALAH | label jadi tulisan **“undefined”** | ambil `nama` dari `data-ref` |
| 3 | `hiasCatatan()` tidak membuang hiasan lama | penandaan ulang ⇒ tombol **4× menumpuk** | `bersihkanCatatan()` **di awal** `hiasCatatan()` |
| 4 | `saatDilepas` melepas penghias, tetapi `saatDipasang` **hanya memuat data** | **pasang → lepas → pasang lagi** ⇒ tombol **TIDAK muncul** walau keadaan bilang hidup | **`siapkanOtomatis()`** di `tampilan.js`, dipanggil dari `plugin.js → saatDipasang()` |
| 5 | `simpanCaraCatatan('tutup')` **hanya menyimpan pilihan** | tombol lama **tetap tertinggal** (uji: “mati 2 · hidup 2”) | mode `tutup` ⇒ `catatanHidup=false` + **`bersihkanCatatan()`** |

### ✅ Hasil terukur (KLIK NYATA di `ANodes-1berkas.html`)

| Hal | Bukti |
|---|---|
| Tombol menempel | **2 tautan ⇒ 2 tombol** (`K45i-03`) · tepat di sebelah nama ayat (`K45i-04`) |
| Terlihat bisa diklik | `cursor: pointer` · latar `rgb(250,246,236)` (`K45i-05`) |
| Klik 🖊 | **kotak penguat TERBUKA** di catatan (`K45i-06`) · latar `rgb(250,246,236)` · `display:block` (`K45i-07`) |
| Isi kotak | **teks penguat ayat itu** (`K45i-08`) |
| Tekan 🖊 lagi | kotak **TERTUTUP** (`K45i-09`) |
| Tidak menumpuk | **2 tombol** walau penandaan diulang (`K45i-10`) |
| **Tidak tersimpan** | `bersihSemuaTanda` ⇒ `"Baca Yohanes 3:16 dan Roma 8:28 hari ini."` (`K45i-11`) |
| Sakelar semua | buka ⇒ **2 kotak** · tutup ⇒ **0** (`K45i-12`) |
| Pilihan “matikan” | `tutup` ⇒ **0 tombol** · balik ⇒ **2** (`K45i-13`) |
| Cabut plugin | tombol **0** · kotak **0** · **tautan 2 tetap** (`K45i-14/15`) |
| Penanda versi | Penguat **`v22Sep-c`** (`K45i-16`) |
| Uji | **547 uji, 0 gagal** — 16 uji baru **K45i-01…16** |
| HP | `ANodes-1berkas.html` **24,99 MB** |

**Berkas:** `plugin/penguat/tampilan.js` (`hiasCatatan` · `bersihkanCatatan` · `sakelarKotakCatatan` ·
`sakelarSemuaCatatan` · `bukaCatatan`/`tutupCatatan` · `caraCatatan`/`simpanCaraCatatan` ·
`siapkanOtomatis` · `daftarPenghiasTanda` · `VERSI` → **`v22Sep-c`**) ·
`plugin/penguat/plugin.js` (versi **1.3** · `pilihanTampil` · `tombolInfo` · `saatDipasang` → `siapkanOtomatis`) ·
`js/editor.js` (**`tambahPenghiasTanda`/`lepasPenghiasTanda`/`jalanPenghiasTanda`/`segarkanTanda`**) ·
`css/app.css` (`.pg-catatan-sisip` · `.pg-catatan-toggle` (+`.aktif`) · `.pg-catatan-kotak`) ·
`tools/uji-cepat.js` (**K45i-01…16**).

### ⚠️ PELAJARAN (WAJIB dibawa ke pekerjaan berikutnya)

1. **`siapkanOtomatis()` WAJIB ADA** di setiap plugin yang mendaftarkan sambungan —
   kalau tidak, fitur **tidak hidup lagi** sesudah **F5** atau sesudah **lepas → pasang ulang**
   (pelajaran SAMA seperti K47e & K55).
2. **Baca bentuk DATA ASLI sebelum menulis kode terhadapnya.** `data-ref` bentuknya
   `{no,nama,singkatan,pasal,ayat1,ayat2}` — bukan `{kitab,pasal,ayat,akhir}`.
3. **“Matikan” ≠ “simpan pilihan”.** Kalau ada yang sudah menempel, mematikan **WAJIB**
   sekaligus **membersihkan**.
4. **Hiasan harus idempoten** — plugin yang menempel di DOM yang **dibongkar-pasang** oleh
   plugin lain wajib membuang hiasannya sendiri dulu.
5. **Label uji ❌ jangan memuat tanda ❌** (penyaring kegagalan memakai `includes('❌')`) —
   pelajaran LAMA yang tetap berlaku.
6. **Kalau uji gagal karena asumsi uji yang salah** (bukan kode) → perbaiki **asumsi ujinya**,
   bukan kodenya — mis. K45i-12 perlu **menormalkan keadaan dulu** sebelum mengukur.

## 0a00c7. ✅ K58 SELESAI (23 Sep 2026) — 🔍 **CARI DI HALAMAN SEJARAH: KATA KETEMU DIBERI WARNA + ◀ ▶**

> 💬 **Bapak:** *“masih di sejarah · ada fitur ‘cari’ · misal cari kata **“dead sea”** lewat fitur
> ‘cari’ jika ketemu **di beri tanda** pada tulisan “dead sea” dan **next atau preview**.. selama
> fitur cari masih ada tulisan “dead sea” **tanda atau warna** pada tulisan “dead sea” **masih ada**..
> sampai **ditutup atau diganti** .. atau dihilangkan”*

### 🔎 Keadaan SEBELUM (diukur, ❌ bukan diduga)

| Hal | Keadaan |
|---|---|
| Kata yang ketemu | ❌ **tidak diberi warna** — hanya ada daftar cuplikan kalimat |
| Pindah temuan | ❌ **tidak ada** tombol ◀ ▶ |
| Penghitung temuan | ❌ **tidak ada** (“3/5”) |
| Sorot lama | ⚠️ menyorot **seluruh paragraf** ±2,6 detik lalu **hilang sendiri** |

### ⚙️ Pelaksanaan

| Bagian | Pelaksanaan |
|---|---|
| **Tanda warna** | kata ketemu dibungkus `<mark class="sj-cari-hit">` lewat **POTONGAN TEKS (TreeWalker)** — pola SAMA seperti cari di catatan (`js/editor.js → bungkusDiEditor`) ⇒ tag HTML tidak tersentuh |
| **Tanda TETAP ada** | ❌ tanpa waktu habis — bertahan **sampai ditutup / diganti / halaman ditinggalkan** |
| **◀ ▶** | tombol di bar cari · **berputar** (setelah temuan terakhir kembali ke pertama) |
| **Penghitung** | `3/5` (`#sj-cari-info`) |
| **Temuan aktif** | kuning lebih tua + garis oranye · temuan lain kuning muda |
| **Enter / Esc** | Enter = temuan **berikutnya** · Esc = bersihkan (pola sama seperti cari di catatan) |
| **✕ / Esc / keluar halaman** | tanda **dibuang semua** |
| **Daftar cuplikan** | tetap ada · diklik ⇒ lompat ke temuan nomor itu |

### ✅ Hasil terukur (KLIK NYATA + `getComputedStyle`)

| Hal | Hasil |
|---|---|
| Cari **“dead sea”** | **1 tanda** · warna **`rgb(255,213,79)`** · penghitung **1/1** |
| Cari **“kitab”** | **79 tanda** · penghitung **1/79** |
| Ganti kata | tanda lama **dibuang**, tanda baru muncul (❌ tidak menumpuk) |
| ▶ / ◀ | `1/79 → 2/79 → 3/79` · balik `3/79 → 2/79` |
| Tanda bertahan | setelah 0,9 detik masih **79 tanda** |
| **✕** | tanda **0** · baris cari tertutup · penghitung kosong |
| **✕ tidak merusak apa pun** | istilah **175** · tautan **9** · teks **16.142 huruf** — sama persis · klik istilah “Taurat” **tetap hidup** |
| Uji | **531 uji, 0 gagal** — **K58-01…K58-13** |
| Penanda versi | Sejarah `v22Sep-h` → **`v22Sep-i`** |
| HP | 24,92 MB → **24,93 MB** |

**Berkas:** `plugin/sejarah/tampilan.js` (`bungkusTemuan` · `bersihkanTandaCari` · `segarkanInfoCari` ·
`keTemuan` · `lompatTemuan` · `daftarCari`/`urutCari` · pengait ◀ ▶ · `VERSI`) ·
`index.html` (`#sj-cari-prev` · `#sj-cari-next` · `#sj-cari-info`) ·
`css/app.css` (`mark.sj-cari-hit` · `.sj-cari-aktif` · `.pg-cari-info`) · `tools/uji-cepat.js` (**K58**).

⚠️ **Tanda ini HANYA tampilan** — tidak masuk data, tidak disimpan, dan **wajib dibereskan** saat
pencarian ditutup (diuji K58-13). Penandaan lewat **potongan teks**, ❌ **bukan** `innerHTML.replace`.

## 0a00c6. ✅ K57 SELESAI (23 Sep 2026) — 🔤 **KATA YANG BENTROK DENGAN NAMA ASING (“sea” di “Dead Sea Scrolls”)**

> 💬 **Bapak:** *“Dead Sea Scrolls <- di ambil arti **sea** · Takaran untuk bahan kering…
> jadi takaran .. ntah apa bisa bedakan **sea < takaran** dengan **dead sea** tentu bukan takaran”*

### 🔎 Diukur dulu (❌ bukan diduga)

| Hal | Angka |
|---|---|
| Entri **“Sea”** di kamus | ✅ **ADA** — takaran bahan kering (¹⁄₃ homer) |
| “sea”/“Sea” di **seluruh Alkitab** (31.102 ayat) | **0 kali** |
| Kata Inggris umum lain di kamus | **0** — dari **53** kata diuji **hanya `sea`** |
| “Dead Sea” di data | **1×** — teks sejarah (Gulungan Laut Mati, 1947) |

### ⚠️ DUA aturan yang DICOBA lalu DITOLAK (diukur merusak yang sah)

| Aturan | Kenapa ditolak |
|---|---|
| “kata sebelumnya berhuruf besar” | menghapus **24 istilah SAH**: `Kristen` · `Perjanjian Lama` · `Taurat` · `Mazmur` · `Nabi` (+ `Israel` di Yosua, `TUHAN` di Imamat) |
| “kata pendek ≤5 huruf jangan ditandai” | `Injil` · `Nabi` · `Roh` · `Imam` · `Puasa` · `Sabat` · `Surat` — **sah & penting** |

⚠️ **PELAJARAN:** kalau ada kata yang salah ditandai, **JANGAN** langsung memakai aturan
umum (huruf besar / panjang kata) — **ukur dulu** berapa istilah SAH yang ikut hilang.
Di sini aturan umum merusak **24+2** istilah sah hanya untuk memperbaiki **1** yang salah.

### ✅ Perbaikan yang dipakai — daftar SEMPIT (`BENTROK_ASING = ['sea']`)

```js
if (BENTROK_ASING.indexOf(tulisan.toLowerCase()) >= 0 &&
    /^[A-Z]/.test(tulisan)) continue;   // “Sea” (Inggris) dilewati · “sea” tetap
```

Dipasang di **dua jalur**: `plugin/kamus/kamus.js` (`temukanIstilah`) **dan**
`plugin/kamus/tampilan.js` (istilah pribadi).

### ✅ Hasil terukur (klik nyata di versi HP)

| Hal | Sebelum | Sesudah |
|---|---|---|
| Istilah di halaman Sejarah | 176 | **175** |
| “Sea” di “Dead Sea Scrolls” | ❌ ditandai | ✅ **tidak ditandai** |
| “sea” huruf kecil | ✅ | ✅ **tetap ditandai** |
| `Israel` · `Injil` · `Kristen` · `Taurat` · `Mazmur` | ✅ | ✅ **tetap semua** |
| Entri kamus | 392 | **392** |
| Uji | 511 uji, 0 gagal | **518 uji, 0 gagal** (K57-01…K57-07) |
| Penanda versi | kamus `v21Sep-g` | kamus **`v21Sep-h`** |
| HP | 24,91 MB | **24,92 MB** |

**Berkas:** `plugin/kamus/kamus.js` · `plugin/kamus/tampilan.js` · `tools/uji-cepat.js`.
📌 **Kalau nanti ketemu kata bentrok baru:** tambahkan ke `BENTROK_ASING` (❌ jangan ubah aturan umum).

## 0a00c5. ✅ K56c SELESAI (23 Sep 2026) — 👁 SEBAB SEBENARNYA: TAUTAN **TIDAK TERLIHAT** (GAYA CSS)

> 💬 **Bapak 23 Sep 2026:** *“saya perhatikan **uji itu sepertinya sudah baku**.. walau perbaikan
> atau revisi dan km uji itu **tidak menguji di tempat**.. dan sekarang yg saya katakan **belum ada
> link kamus istilah dan ayat alkitab.. masih sama**.. saya mau km **uji di tempat revisi**.”*

⚠️ **Bapak BENAR — dan saya salah uji.** Uji K56 hanya **menghitung elemen**
(`querySelectorAll('span.ay-link').length` = 9 · istilah = 176) ⇒ **LULUS**, padahal yang
**terlihat pengguna** = **teks biasa**.

### 🔎 Sebab (diperiksa di `css/app.css`, ❌ bukan diduga)

| Aturan CSS | Wadah yang disebut | Akibat |
|---|---|---|
| `span.ay-link` | **HANYA `#editor`** | di `#sj-isi` tautan **tidak berwarna**, **tanpa garis** ⇒ tampak teks biasa |
| `span.kamus-istilah` | `#editor` · `#baca-isi` · `#pg-isi` | **`#sj-isi` TIDAK disebut** ⇒ istilah tidak bergaris putus |

⇒ Elemennya **ADA di dalam halaman**, tetapi **TIDAK TERLIHAT** sebagai tautan.

### 🔧 Perbaikan (`css/app.css`)

Gaya yang **SAMA** sekarang dipakai di **keempat** wadah `#editor` · `#baca-isi` · `#pg-isi` · `#sj-isi`:

```css
#editor span.ay-link, #baca-isi span.ay-link, #pg-isi span.ay-link, #sj-isi span.ay-link {
  color: #1565c0; border-bottom: 1px dotted #1565c0; cursor: pointer; background: #f2f7ff;
}
#sj-isi span.kamus-istilah { border-bottom: 1px dashed #0a7b2f; cursor: pointer; }
```

### ✅ Hasil terukur (klik NYATA + `getComputedStyle` — ukuran yang MATA lihat)

| Wadah | Sebelum | Sesudah |
|---|---|---|
| `#sj-isi` tautan ayat | ❌ tidak berwarna · tanpa garis | ✅ **`rgb(21,101,192)`** · `dotted` · kursor `pointer` |
| `#sj-isi` istilah | ❌ tanpa gaya | ✅ `dashed` **hijau** `rgb(10,123,47)` · kursor `pointer` |
| `#baca-isi` istilah | ✅ | ✅ **13 istilah** bergaris |
| `#pg-isi` istilah | ✅ | ✅ **46 istilah** bergaris |
| Uji | 506 uji, 0 gagal | **511 uji, 0 gagal** (K56-14 · 14b · 14c · 15 · 15b) |
| Penanda versi | Sejarah `v22Sep-g` | Sejarah **`v22Sep-h`** |
| HP `ANodes-1berkas.html` | 24,9 MB | **24,91 MB** |

**Berkas:** `css/app.css` · `plugin/sejarah/tampilan.js` (`VERSI`) · `tools/uji-cepat.js` (**K56-14…K56-15b**).

### ⚠️⚠️ PELAJARAN PALING PENTING (berlaku untuk SEMUA pekerjaan berikutnya)

> **“Menghitung elemen” ≠ “menguji yang terlihat” — dan uji WAJIB dijadikan di WADAH TEMPAT REVISI.**

1. Uji yang hanya `querySelectorAll(...).length` akan **LULUS** walau elemennya **tak terlihat**
   (tanpa gaya · `hidden` · lebar 0 · tertutup elemen lain).
2. **Uji tampilan WAJIB memakai `getComputedStyle`** (`color` · `borderBottomStyle` · `cursor`) —
   itulah ukuran paling dekat dengan **mata pengguna**.
3. **Uji di wadah yang direvisi** (mis. `#sj-isi`), **bukan** hanya di catatan (`#editor`).
   Wadah yang berbeda punya aturan CSS yang berbeda — gaya yang jalan di catatan
   **belum tentu** jalan di halaman lain.

## 0a00c4. ✅ K56b SELESAI (23 Sep 2026) — 🧹 **TAUTAN AYAT PALSU DARI DAFTAR KITAB DIBERSIHKAN**

> ⚠️ **Bukan laporan Bapak** — cacat ini **ketemu sendiri saat memverifikasi K56**
> di Chrome nyata + versi HP (prosedur “uji dengan KLIK NYATA”, ❌ bukan memanggil fungsi).

### 🐞 Cacat yang ketemu

Kalimat daftar kitab di halaman Sejarah —
*“Kitab: Yosua, Hakim-hakim, **Rut, 1** & **2 Samuel, 1** & **2 Raja-raja, 1** & 2 Tawarikh, …”* —
menghasilkan **3 tautan PALSU**:

| Tautan tampil | Menunjuk | Kenapa salah |
|---|---|---|
| `Rut, 1` | **`Rut 1:0`** | tidak ada ayat 0 |
| `& 2 Samuel, 1` | **`2Sam 1:0`** | tidak ada ayat 0 |
| `& 2 Raja-raja, 1` | **`2Raj 1:0`** | tidak ada ayat 0 |

### 🔎 Sebab (diperiksa, ❌ bukan diduga)

Di `plugin/alkitab/alkitab.js → POLA`, pemisah `:`/`.` **dan** kelompok ayat **opsional**:

```js
const POLA = /\b(\d{1,3})(?:\s*([:.])\s*(\d{1,3})(?:\s*[-–—]\s*(\d{1,3}))?)?/g;
```

⇒ **angka apa pun** sesudah nama kitab yang dikenali langsung menjadi tautan.

### ⚠️ Yang WAJIB dilindungi (jangan sampai rusak)

Rujukan **PASAL-SAJA yang SAH** — terukur di seluruh data sejarah hanya **5**:
**`Amsal 31`** · **`Daniel 9`** · **`Kisah 16`** · **`Mazmur 2`** · **`Yesaya 53`**.
Bukti nyata: *“…kitab ini ditutup dengan pujian terhadap istri yang cakap **(Amsal 31)**…”*.

### 🔧 Perbaikan (❌ tanpa mesin baru — 1 aturan kecil)

Rujukan **tanpa** `:`/`.` yang **dipisahkan KOMA / titik-koma** dari nama kitabnya
= **bagian dari DAFTAR**, ❌ bukan ayat ⇒ **ditolak**.

```js
if (!m[2]) {                                  // rujukan tanpa pemisah : atau .
  const antara = teks.slice(mulai, iAngka);   // teks antara nama kitab ⇄ angka
  if (/[,;]/.test(antara)) continue;          // ada koma/titik-koma ⇒ DAFTAR ⇒ tolak
}
```

### ✅ Hasil terukur (Chrome nyata + versi HP)

| Hal | Sebelum | Sesudah |
|---|---|---|
| Tautan ayat di halaman Sejarah | 12 | **9** |
| Tautan palsu | ❌ 3 | ✅ **0** |
| Rujukan menunjuk **ayat 0** | ❌ 3 | ✅ **0** |
| Istilah di teks sejarah | 176 | **176** (tidak terpengaruh) |
| `Amsal 31` · `Daniel 9` · `Yesaya 53` | ✅ hidup | ✅ **tetap hidup** |
| Ayat biasa di catatan (`Yohanes 3:16` · `Roma 8:28`) | ✅ | ✅ **tetap hidup** |
| Daftar kitab di **catatan** | ⚠️ berisiko | ✅ **0 tautan** (uji **K56-13b**) |
| Uji | 500 uji, 0 gagal | **506 uji, 0 gagal** |
| Penanda versi | Alkitab `v22Sep-e` · Sejarah `v22Sep-f` | Alkitab **`v22Sep-f`** · Sejarah **`v22Sep-g`** |
| HP `ANodes-1berkas.html` | 24,89 MB | **24,9 MB** |
| Backup | — | `backups/k56b-tolak-tautan-palsu-20260923-121500/` |

**Berkas:** `plugin/alkitab/alkitab.js` (`potongTeks` — aturan penolak daftar) ·
`plugin/alkitab/tampilan.js` (`VERSI` → **`v22Sep-f`**) ·
`plugin/sejarah/tampilan.js` (`VERSI` → **`v22Sep-g`**) ·
`tools/uji-cepat.js` (**K56-12 · 12b · 12c · 13 · 13b · 13c** = 6 uji baru).

**⚠️ PELAJARAN (penting):** **JANGAN** langsung melarang rujukan “tanpa pemisah” — itu akan
**mematikan rujukan pasal-saja yang sah** (`Amsal 31`). Cacatnya bukan pada “tanpa pemisah”,
tetapi pada **koma / titik-koma** yang menandakan bagian **DAFTAR**.
Kalau menghadapi cacat serupa: **periksa dulu seluruh data** (berapa yang sah, berapa yang palsu)
⇒ baru putuskan aturan terkecil yang **tidak mengorbankan yang sah** (`Amsal 31`, `Daniel 9`, `Yesaya 53`).

## 0a00c3. ✅ K56 SELESAI (23 Sep 2026) — 🔗 TAUTAN AYAT + ISTILAH DI HALAMAN SEJARAH ALKITAB

> Bapak: *“Pengantar Sejarah Alkitab: Bagaimana Firman Menjadi Tulisan .. ada **kamus istilah dan
> link alkitab belum berfungsi**.. **ulangan 24:4-6 belum ada link** .. kamus istilah juga belum berfungsi”*

### 🔎 DIAGNOSA — diukur di Chrome, ❌ bukan diduga

| Hal | Keadaan SEBELUM |
|---|---|
| `span.ay-link` di `#sj-isi` | ❌ **0** (belum pernah ditandai) |
| `span.kamus-istilah` di `#sj-isi` | ❌ **0** |
| Padahal teksnya memuat | “Ulangan 34:5-6” · “Ulangan 34:10” · “Yesaya 45:1” · “Taurat” · “Tuhan” · “Nabi” |
| Mesin penanda | ✅ **SUDAH ADA & BEKERJA** — `potongTeks('…Ulangan 34:5-6…')` menghasilkan 3 tautan BENAR |

⇒ **Yang kurang = PINTUNYA belum dibuka** untuk halaman ini (bukan mesinnya rusak).

### ⚠️ CATATAN KE BAPAK — “Ulangan 24:4-6” TIDAK ADA di data

Diperiksa di **`plugin/sejarah/data/sejarah.js`** **dan** berkas sumber
**`cat\Pengantar Sejarah Alkitab- Bagaimana Firman Menjadi Tulisan.md`** ⇒
rujukan **“Ulangan 24:4-6” tidak ada**. Yang ada: **Ulangan 34:5-6** (+ **Ulangan 34:10**) —
persis kutipan “kematian dan penguburan Musa” yang Bapak sebutkan.
⇒ kemungkinan Bapak maksud ayat itu.

### ⚙️ Pelaksanaan (❌ TANPA mesin baru — hanya membuka pintu)

| Bagian | Pintu yang dibuka |
|---|---|
| Tautan ayat | `ANodesAlkitab.tandaiWadahHalaman(wadah)` — penandaan halaman **baca-saja** (❌ tanpa kursor · ❌ tanpa `normalize()` ⇒ lebih aman) |
| Klik tautan ayat | `ANodesAlkitabTampilan.pasangKaitAyatHalaman(wadah,'sejarah')` |
| Kembalikan 🏠 | `daftarPemulihHalaman(jenis, fn)` + `ingatAsalAyat()` + `kembaliKeHalamanAsalAyat()` |
| Istilah | `ANodesKamusTampilan.tandaiHalaman(wadah)` — **sekaligus** memasang pengait kliknya |

### ✅ HASIL TERUKUR (klik NYATA di Chrome + versi HP)

| Hal | Hasil |
|---|---|
| Tautan ayat | **12** hidup (dulu **0**) |
| Istilah | **176** hidup (dulu **0**) |
| Klik **“Ulangan 34:5-6”** | ⇒ halaman baca **Ulangan 34:5** · halaman sejarah **tersembunyi rapi** |
| **🏠** dari halaman baca | ⇒ **kembali ke HALAMAN SEJARAH** (66 chip utuh) |
| Klik istilah **“Taurat”** | ⇒ halaman istilah (**458 huruf**) |
| **🏠** dari kamus | ⇒ **kembali ke HALAMAN SEJARAH** |
| Catatan | ❌ **tidak terganggu** (1 tautan + 1 istilah tetap normal) |
| Uji | **500 uji, 0 gagal** — blok **K56: 16 uji** semuanya LULUS |
| Penanda versi | Sejarah **`v22Sep-f`** · Alkitab **`v22Sep-e`** · HP **24,89 MB** |
| Backup | `backups/k56-tautan-halaman-sejarah-20260923-113355/` |

**🐞 3 CACAT NYATA saat menguji (jangan diulang):**

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | Pengait memanggil **pusat perantara yang tidak pernah dipasang** (`window.__anodesAsalAyat.ingat`) | penanda halaman asal tak terbentuk ⇒ 🏠 kembali ke **catatan** | panggil **langsung** `ingatAsalAyat()` |
| 2 | Halaman asal **tidak disembunyikan** | halaman baca & sejarah **menumpuk** | sembunyikan `wadah.closest('.app')` (pola `pindahKeBaca()` hanya menutup `#app-utama`) |
| 3 | Istilah ditandai tetapi **pengait klik belum dipasang** di `#sj-isi` | tanda bergaya tapi **mati** | `tandaiHalaman()` **wajib** memanggil `pasangKaitHalaman()` |

⚠️ **PELAJARAN (pelajaran K52 TERULANG):** “**sudah ditandai**” ≠ “**sudah bisa diklik**”.
Penandaan & pengait klik = **dua hal TERPISAH**, keduanya harus dipasang di **wadah yang sama**.

**Berkas:** `plugin/alkitab/alkitab.js` · `plugin/alkitab/tampilan.js` · `plugin/kamus/tampilan.js` ·
`plugin/sejarah/tampilan.js` · `tools/uji-cepat.js` (**K56-01…K56-11b**).

## 0a00c2. ✅ K55c SELESAI (23 Sep 2026) — 📖 SEJARAH **ALKITAB (PRAKATA)** DI HALAMAN MANDIRI

> 💬 **Bapak 23 Sep 2026:** *“saya mau ubah konsep dari k55c. Jika klik [🧩▼] <- muncul semua plugin.
> 1. catatan plugin sejarah sudah di tempelkan. 2. sekarang plugin [sejarah] > klik **kosong**.
> 3. disini sejarah **“alkitab” (bukan kitab2)** di tampilkan. apakah arahan ini cukup jelas ?”*

### 📌 MAKSUD BAPAK — **BUKAN keluhan**, tetapi **MEMANFAATKAN pintu plugin**

> 💬 **Penegasan Bapak 23 Sep 2026:** *“saya **tidak mengeluh klik kosong** justru saya mau
> **manfaatkan untuk tempat user bisa baca sejarah alkitab < prakata**.. **sejarah perkitab
> sudah ada disetiap kitab dalam alkitab**.. semoga km mengerti apa yg saya arahkan”*

| | Keadaan |
|---|---|
| 📖 **Sejarah PER KITAB** | ✅ **SUDAH ADA** — tombol `📖 sejarah` di **pasal 1** tiap kitab (K55/K55b) · 66 kitab · 692–971 huruf/kitab |
| 📜 **Sejarah ALKITAB keseluruhan (PRAKATA)** | ⬅️ **yang BELUM ada pintunya** — teks “Pengantar Sejarah Alkitab” **15.356 huruf** ada di data, tetapi **hanya bisa dibaca lewat halaman baca Alkitab** (menempel di plugin Alkitab) |
| 🔑 **Pintu plugin `[sejarah]`** | ⬅️ **DIMANFAATKAN** sebagai pintu baca **prakata/sejarah Alkitab** di **halaman sendiri** |

**📖 SEBAB pintunya belum berisi (diperiksa di kode, ❌ bukan diduga):** plugin 📖 Sejarah Kitab
**belum punya `tombolBuka` & `buka()`** — plugin lain semuanya punya:
📖 Alkitab (`▶ Buka Alkitab`) · 🔗 Ayat Terkait (`▶ Buka di Alkitab`) · 📚 Kamus (`▶ Buka daftar istilah`) ·
🖊 Penguat (`▶ Buka`). ⇒ **Butir K55c-a = menambahkan keduanya** supaya pintu itu **bisa dipakai**.

❌ **Yang JANGAN ditulis:** jangan menyebut ini “keluhan” atau “kerusakan” — ini **penambahan pintu baca**.

### ✅ JAWABAN BAPAK (3 pertanyaan saya, 23 Sep 2026) — ini yang dipakai

| # | Pertanyaan | Jawaban Bapak |
|---|---|---|
| **1** | 66 chip kitab di bawah teks pengantar | ✅ **tetap ada** — chip diklik ⇒ **pindah ke pasal 1 kitab itu** di Alkitab (perilaku TIDAK berubah) |
| **2** | Tempat tampil | ✅ **HALAMAN BARU SENDIRI (halaman ke-6)** — sejajar catatan · baca Alkitab · kamus · pembaca penguat |
| **3** | Tombol `📖 sejarah` di PASAL 1 (K55/K55b) | ✅ **tetap dipertahankan** — untuk membaca sejarah saat sedang membaca Alkitab |

### 📐 BENTUK YANG DIPAKAI

```text
SEBELUM (K55b — belum ada pintu)               SESUDAH (K55c — konsep Bapak 23 Sep 2026)
🧩▼ → 📖 Sejarah Kitab                        🧩▼ → 📖 Sejarah Kitab
   => belum membuka apa pun                      ▼ (1 KLIK)
                                              ┌──────────────────────────────────┐
                                              │ [🏠] 📖 SEJARAH ALKITAB (PRAKATA) │
                                              │ Bagaimana Firman menjadi tulisan  │
                                              │ (teks 15.356 huruf)               │
                                              │ 📚 Taurat (5)                     │
                                              │ [1. Kejadian][2. Keluaran] …      │ <= chip DIKLIKE
                                              │ 📚 Injil (4)                      │    ⇒ pasal 1 kitab itu
                                              │ [40. Matius][41. Markus] …        │    di HALAMAN BACA ALKITAB
                                              └──────────────────────────────────┘
```

❌ **YANG TIDAK DIPAKAI:** bar atas `[Kitab ▾][◀][▶]` (pilih kitab dulu) — itu konsep LAMA.
Sekarang yang ditampilkan **sejarah Alkitab keseluruhan**, ❌ bukan panel per kitab.

### 📋 Butir kerja K55c (6 butir — **SEMUANYA SELESAI 23 Sep 2026**)

| Butir | Isi | Status |
|---|---|---|
| **a** | **Pintu plugin dibuka** — tambah **`tombolBuka: '▶ Buka'`** + **`buka()`** di `plugin/sejarah/plugin.js` | ✅ |
| **b** | **Halaman ke-6** `#sejarah-halaman` di `index.html` (anak **`body`**, `.app` 480px, `hidden`) + navbar **1 baris** `[🏠][📖 SEJARAH ALKITAB][🔍]` | ✅ |
| **c** | **Sejarah Alkitab (prakata) DIPINDAH ke halaman mandiri** — `bukaPengantar()` ❌ tidak lagi memakai jalur halaman baca Alkitab; 66 chip diklik ⇒ **pindah ke pasal 1 kitab itu** di Alkitab | ✅ |
| **d** | **Tombol halaman keterangan plugin** (`tombolInfo[]`) diarahkan ke halaman mandiri · panel gudang **ikut tertutup** | ✅ |
| **e** | **Aman & penanda versi** — `saatDilepas` ⇒ halaman ditutup & isi dikosongkan · `VERSI` `v22Sep-d` → **`v22Sep-e`** · **bonus 🔍 cari di teks sejarah** | ✅ |
| **f** | Uji blok **K55c** (20 uji) + build **SEKALI** + perbarui dokumen | ✅ |

### ✅ HASIL TERUKUR (Chrome nyata + versi HP)

| Hal | Bukti |
|---|---|
| 1 klik pintu `[📖 Sejarah]` | ⇒ halaman terbuka · catatan tersembunyi |
| Judul & meta | **📖 Sejarah Alkitab** · “Bagaimana Firman menjadi tulisan · 66 kitab · **v22Sep-e**” |
| Isi | **16.142 huruf** · **88 paragraf** · **66 chip** · **9 kelompok** |
| ❌ tanpa “pilih kitab dulu” | **0** elemen `select` di navbar (konsep LAMA dibuang) |
| Chip kitab diklik | ⇒ **Kejadian 1** di halaman baca (+ tombol `📖 sejarah` hadir) |
| 🔍 cari `kanon` | **4 temuan** — diklik ⇒ gulir + sorot kuning |
| 🏠 / Esc / Ctrl+B | ⇒ halaman ditutup, catatan tampil lagi |
| Navbar | **1 baris 43px** · halaman **anak `body`** (❌ bukan di dalam `#app-utama`) |
| Plugin dilepas | ⇒ halaman ditutup & isi dikosongkan · **catatan & isi Alkitab UTUH** |
| Dipasang lagi | ⇒ pintu bekerja kembali (**66 chip**) |
| Uji | **484 uji, 1 gagal** — yang 1 itu **GAGAL PALSU** (label memuat tanda silang · sudah dibuang) · **K55: 38 uji** + **K55c: 20 uji** — **0 gagal** |
| HP | `ANodes-1berkas.html` **24,86 MB** |
| Backup | `backups/k55c-pintu-plugin-sejarah-20260923-105641/` |

**Berkas:** `plugin/sejarah/plugin.js` (versi **1.2**) · `plugin/sejarah/tampilan.js` (`VERSI` **`v22Sep-e`** ·
`buka` · `bukaHalaman` · `tutupHalaman` · `gambarPengantar` · `bukaKitabDariChip` · `pasangPengait` ·
`mulaiCari` · `sorotTemuan` · `bersihkan`) · `index.html` (`#sejarah-halaman`) ·
`css/app.css` (`.halaman-sejarah` · `.sj-nav`) · `tools/uji-cepat.js` (**K55c-01…K55c-12c**).

🐞 **2 CACAT saat menguji (jangan diulang):** (1) label uji **K55c-05 memuat tanda silang** ⇒
**GAGAL PALSU** (pelajaran LAMA terulang — label uji jangan memuat tanda silang) ·
(2) uji dijalankan **dua kali tanpa `page.reload()`** ⇒ suite kedua **menggantung**
(dua proses menulis variabel hasil bersamaan) ⇒ cukup **sekali**, reload dulu bila mau ulang.

⏭️ **BERIKUTNYA = K45 i** — sistem plugin penguat **yang menempel di catatan** (papan **B urut 2**).

### ⚠️ Yang WAJIB dijaga (jangan diulang)

| # | Hal | Cara mengatasi |
|---|---|---|
| 1 | Elemen halaman **WAJIB anak `body`** (kalau di dalam `#app-utama` ⇒ ikut tersembunyi — pelajaran K8) | pola SAMA seperti `#penguat-halaman` & `#kamus-halaman` |
| 2 | `.app[hidden]` harus `display:none !important` (`display:flex` menimpa `hidden`) | sudah ada di `base.css` |
| 3 | Plugin dilepas ⇒ halaman & tombol ikut hilang, **catatan & isi Alkitab UTUH** | `saatDilepas` → `bersihkan()` |
| 4 | Plugin terpasang lalu **F5** ⇒ halaman tetap jalan | `siapkanOtomatis()` — sudah ada sejak K55b |
| 5 | Perbaikan tampilan **wajib penanda versi** (`ANodesSejarahTampilan.versi()`) | naikkan `VERSI` |
| 6 | Label uji ❌ **jangan** memuat tanda ❌ ⇒ dihitung **GAGAL palsu** | pelajaran berulang (K55-16, I-15) |

⚠️ **PELAJARAN:** kalau Bapak bilang *“klik kosong / tidak ada apa-apa”* ⇒ **periksa dulu apakah pluginnya
punya `buka()`/`tombolBuka`** — lalu **tanyakan maksudnya**: Bapak bisa sedang **memanfaatkan** pintu itu
untuk hal baru (bukan mengeluh kerusakan). Hari ini (23 Sep 2026) itulah yang terjadi — arahannya = **sejarah Alkitab (prakata)**.

## 0a00c1. ✅ I-15 SELESAI (22 Sep 2026) — **TOMBOL SEJAJAR (GAYA C) · TANPA MENGUBAH KONSEP**

> Bapak: *“yg penting satu baris / sejajar.. itu lebih rapih terlihat.. icon itu bisa mewakili
> artinya icon tidak bisa dipakai hal lain.. jadi pilihan saya **C** saja.. sejajar dan rapih”*

### ✅ Cara Bapak memutuskan (ini yang dipakai)

Bapak lebih dulu minta **contoh di Kej 1:1 saja** (*“jangan sentuh yg lain.. setelah sudah benar..
 diterapkan keseluruhan”*) ⇒ dibuat alat sementara `tools/contoh-baris.js` + bilah `[A][B][C]`.
Bapak memilih **C**: ❌ bukan dengan memindahkan tombol, tetapi **membuatnya sejajar**.

```text
SEBELUM (58 baris tombol di Kejadian 1)          SESUDAH (gaya C)
1  Pada mulanya Allah menciptakan ……        1  Pada mulanya Allah menciptakan
   [ 🖊 penguat ]                                langit dan bumi.   🖊  🔗62
   [ ayat terkait (62) ]                     2  Bumi belum berbentuk …  🖊  🔗8
```

### ⚙️ Pelaksanaan (❌ TANPA mesin baru)

| Hal | Pelaksanaan |
|---|---|
| Tombol penguat | **ikon saja** `🖊` — kata dibuang; arti tetap di `title` + `aria-label` |
| Tombol ayat terkait | **ikon + angka** `🔗62` (`segarkanTandaGrup` menulis ulang tulisan) |
| Wadah | `.pg-sisip` & `.at-hias` jadi **`inline`** — ❌ **pakai `inline`, BUKAN `flex`** |
| Mode grup (K37) | **tetap pakai kata** (`ayat terkait (n)`) — saat menyusun beberapa ayat perlu jelas |
| Berkas | `plugin/penguat/tampilan.js` · `plugin/ayat-terkait/tampilan.js` · `css/app.css` |

### ✅ Hasil terukur (Chrome nyata + versi HP — Kejadian 1)

| Hal | Hasil |
|---|---|
| Tinggi **satu ayat** | **138 px → 72 px** = **hemat 48 %** |
| Tinggi **pasal Kejadian 1** | **6.945 px → 5.139 px** = **hemat 26 %** |
| Tombol ayat 1 | `🖊` · `🔗62` sejajar dengan teks ayat |
| Cara kerja | ❌ **tidak berubah** — 🖊 ⇒ seluruh penguat pasal tampil · 🔗 ⇒ daftar kaitan |
| Uji | ✅ **465 uji, 0 gagal** (8 uji baru blok **I-15**) |
| Penanda versi | Penguat **`v22Sep-b`** · Ayat Terkait **`v22Sep-d`** |
| HP | `ANodes-1berkas.html` **24,82 MB** |

### 🐞 CACAT NYATA (jangan diulang)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | Menyembunyikan tulisan via CSS (`font-size:0` + `::before`) | emoji **tetap tergambar** ⇒ **“🖊🖊 penguat”** | tulisan diganti lewat **JS**, ❌ bukan CSS |
| 2 | “Menempel di ujung” dibuat dengan `display:flex` | ayat justru **makin tinggi** (187 vs 138 px) — flex membuat tombol jadi kolom baru | pakai **`inline`** biasa |
| 3 | Uji blok K54 melepas plugin 🖊 di akhir | blok **I-15** gagal **palsu** (tombol tidak ada) | pastikan plugin terpasang sebelum menguji |
| 4 | Label uji memuat tanda ❌ | **GAGAL PALSU** | tanda ❌ dibuang — pelajaran LAMA |

⚠️ **PELAJARAN PALING PENTING:**
1. **Kalau Bapak bilang “rapikan”, coba dulu cara TERKECIL** (CSS + tulisan tombol).
   Perubahan mekanisme (memindah tombol) ❌ **tidak perlu** — dan sudah terbukti salah (K55d).
2. **Bikin contoh dulu di SATU tempat** kalau Bapak ragu ⇒ Bapak bisa **membandingkan**
   dan memilih. Cara ini membuat keputusan Bapak cepat & tepat (berhasil di I-15).
3. **`inline` mengalahkan `flex`** untuk menaruh tombol sejajar di ujung teks ayat.

## 0a00c0. ❌ K55d DIBATALKAN + DIKEMBALIKAN (22 Sep 2026) — **TOMBOL KEMBALI PER AYAT**

> Bapak: *“saya salah menjawab pertanyaan km.. tadi tujuan saya hanya merapihkan menu yg mengambil
> space kebawah terlalu banyak.. hampir tersusun kebawah.. **seharusnya perayat ada ayat kaitannya
> konsep awal itu sudah benar seharusnya secara konsep tidak berubah**.. tujuan saya hanya mau
> merapihkan menu.. apakah bisa dikembalikan ke sebelum perubahan”*
> ⇒ **K55d DIBATALKAN.** Seluruh perubahan dikembalikan ke keadaan **K55b**.

### ✅ Yang dikembalikan (revert)

| Berkas | Dikembalikan ke | Versi |
|---|---|---|
| `plugin/penguat/tampilan.js` | tombol `🖊 penguat` **per ayat** (`wadahPenguat` · `.pg-sisip` · `.pg-baca-toggle`) · semua tombol bertindak sama | **`v22Sep-a`** |
| `plugin/ayat-terkait/tampilan.js` | tombol `ayat terkait (n)` **per ayat** di `.at-hias` · akar rantai dari `.at-hias[data-asal]` | **`v22Sep-c`** |
| `plugin/sejarah/tampilan.js` | tombol `📖 sejarah` di **barisnya sendiri** (`.ay-sejarah-baris`) — tetap **hanya pasal 1** | **`v22Sep-d`** |
| `plugin/alkitab/tampilan.js` | **bar pintasan DIMATIKAN** (`PINTASAN_HIDUP = false`) — kodenya tetap ada kalau nanti perlu | **`v22Sep-d`** |

### ✅ Bukti terukur (Chrome nyata + versi HP — Kejadian 1)

| Hal | Hasil |
|---|---|
| Bar pintasan | ❌ **tidak ada** |
| Tombol `🖊 penguat` per ayat | ✅ **31** |
| Tombol `ayat terkait (n)` per ayat | ✅ **27** |
| Baris `📖 sejarah` | ✅ 1 baris tepat di bawah **31 ayat** (sebelum ayat 1) |
| Ayat 1 | `🖊 penguat` + `ayat terkait (62)` |
| Uji | ✅ **457 uji, 0 gagal** |
| HP | `ANodes-1berkas.html` **24,80 MB** |
| Backup keadaan K55d (sebelum dibatalkan) | `backups/k55d-dibatalkan-20260922-211823/` |

### ⚠️ PELAJARAN TERPENTING

1. **JANGAN menyimpulkan maksud Bapak dari SATU kalimat singkat.** Kalau ragu → **tanyakan dulu
   gambaran yang benar**, jangan langsung mengubah **KONSEP**. K55d mengubah konsep (tombol pindah
   tempat) padahal yang diminta hanya **perapian tampilan**.
2. **Merapikan tampilan TIDAK BOLEH menghilangkan cara kerja yang sudah disetujui.**
   Kalau harus mengubah cara kerja → **tanya dulu**.
3. **`PINTASAN_HIDUP = false`** disediakan supaya bar pintasan bisa hidup lagi tanpa menulis ulang
   kode — tapi **hanya kalau Bapak memintanya**.
4. ⚠️ **Nama ikon `.pg-baca-toggle` & `.at-toggle` masih sama** — uji lama (K37/K38/K39/K54)
   sebaiknya memakai nama itu untuk bentuk per-ayat.

### 📌 Yang BELUM diselesaikan (pindah ke IDE)

**I-15 🎛 RAPIKAN MENU HALAMAN BACA** — tujuan asli Bapak: tombol yang menumpuk tiap ayat
(Kejadian 1 = 58 baris) supaya **tidak memakan ruang ke bawah**. ❌ **BUKAN** dengan memindahkan
tombol ke bar atas (itu K55d, sudah dibatalkan). ⇒ dikerjakan **cara lain** & **TANYA DULU**
ke Bapak (mis. tombol dibuat satu baris rapat, chip kecil sejajar nomor ayat).

## 0a00bf. 🎛 K55d SELESAI (22 Sep 2026) — **BAR PINTASAN DI HALAMAN BACA (RAPIKAN MENU)**

> ⚠️ **BAGIAN INI RIAWAYAT saja — K55d SUDAH DIBATALKAN** (lihat **0a00c0** di atas).
> Disimpan supaya pelajaran teknisnya tidak hilang (sambungan `daftarPintasan` masih ada di kode).

> Bapak 22 Sep 2026: *“saya mau rapihkan menu — `kejadian 1 [📖 sejarah] [🖊 Penguat] [🔗Ayat terkait]
> 1 Pada mulanya Allah menciptakan langit dan bumi.` tujuannya **lebih rapih mengurangi kolom ke bawah**”*

### ✅ JAWABAN BAPAK (2 pertanyaan saya) — ini yang dipakai

| # | Pertanyaan saya | Jawaban Bapak |
|---|---|---|
| **1** | Bentuk mana? A tombol per ayat dirapikan · **B bar pintasan di atas pasal, tombol per ayat DIHAPUS** · C seperti sekarang | ✅ **B — “bar pintasan di atas pasal”** |
| **2** | Klik angka ayat (=pilih untuk 📤) tetap? | ✅ **“Pertahankan: klik angka = pilih ayat (untuk 📤)”** |

### 📐 Bentuk yang dipakai

```text
SEBELUM (K55b)                                   SESUDAH (K55d)
📖 Kejadian 1                                    📖 Kejadian 1
31 ayat                                          31 ayat
1 …  [📖 sejarah] [🖊 penguat] [🔗 ayat…]         [ 📖 sejarah ] [ 🖊 penguat ] [ 🔗 ayat terkait (62) ]
2 …  [🖊 penguat] [🔗 ayat terkait (57)]           1 …  2 …  3 …   (tanpa tombol per ayat)
3 …  [🖊 penguat] [🔗 ayat terkait (49)]          ⋮
⋮    58 baris tombol                             ⇒ 1 baris saja
```

### ⚙️ Sambungan resmi BARU (`plugin/alkitab/tampilan.js`) — pakai ini untuk plugin berikutnya

| Fungsi | Tugas |
|---|---|
| **`daftarPintasan(nama, urut, buat)`** | plugin menaruh **satu** tombol di bar `.ay-pintasan` · `buat()` dipanggil **ulang** tiap bar digambar & boleh `return null` (tombol tidak berlaku untuk pasal itu) |
| **`lepasPintasan(nama)`** | buang pendaftaran (dipakai `bersihkan()` saat plugin dilepas) |
| **`segarkanPintasan()`** | gambar ulang isi bar · **membuat sendiri** bar-nya kalau belum ada |
| urut | **10** sejarah · **20** penguat · **30** ayat-terkait |

Bar `.ay-pintasan` digambar **tepat setelah `.ay-meta`** (di bawah “31 ayat”, di atas ayat 1) —
lewat `pasangBarPintasan()` di `gambarPasal()`.

### ✅ Hasil terukur (Chrome nyata + versi HP)

| Hal | Bukti |
|---|---|
| Bar pintasan | `[📖 sejarah] [🖊 penguat] [🔗 ayat terkait (62)]` di **Kejadian 1** |
| Posisi bar | **di bawah judul + “31 ayat”**, **di atas ayat 1** (uji **K55-08d** — urutan DOM) |
| Tombol per ayat | **0** (dulu **58**) |
| **Tinggi pasal** | **6.789 px → 4.854 px** = **HEMAT 28 %** |
| 🖊 sekali tekan | **31 kotak** penguat tampil · tombol bertanda **aktif** · tekan lagi ⇒ **0 kotak** |
| 🔗 sekali tekan | **1 daftar** + **61 chip** kaitan · tekan lagi ⇒ tutup |
| 📖 ditekan | panel **📖 SEJARAH — KEJADIAN** terbuka · tekan lagi ⇒ tutup |
| **Kejadian 2** | hanya `[🖊 penguat] [🔗 ayat terkait (34)]` — 📖 **tidak muncul** (benar — hanya pasal 1) |
| Akar 🔗 dari bar | **Kej 1:1** (ayat terpilih) ⇒ `✓ pilih` ⇒ halaman kerja berakar **Kej 1:1** (uji nyata) |
| Uji | **457 uji, 0 gagal** |
| Penanda versi | Alkitab **`v22Sep-c`** · Sejarah **`v22Sep-c`** · Ayat Terkait **`v22Sep-b`** · Penguat **`v21Sep-g`** |
| HP | `ANodes-1berkas.html` **24,79 MB** |
| Backup | `backups/k55d-bar-pintasan-20260922-210303/` |

**Berkas:** `plugin/alkitab/tampilan.js` (`daftarPintasan` · `lepasPintasan` · `segarkanPintasan` ·
`isiBarPintasan` · `pasangBarPintasan` · `VERSI` → **`v22Sep-c`**) ·
`plugin/sejarah/tampilan.js` (`hiasAyatBaca` mendaftar urut 10 · `bersihkan` buang penanda) ·
`plugin/penguat/tampilan.js` (`tombolPenguat` · `saatTombolPenguat` · `tutupKotakPenguat` ·
`bersihkan` · `VERSI` → **`v21Sep-g`**) ·
`plugin/ayat-terkait/tampilan.js` (`pasangPintasanTerkait` · `tombolPintasanTerkait` ·
`findWadahTerkait` · `komit` baca `data-akar` · `VERSI` → **`v22Sep-b`**) ·
`css/app.css` (`.ay-pintasan` · `.ay-sejarah-toggle` · `.pg-pintasan-toggle` · `.at-pintasan-toggle` ·
`.at-pintasan-wadah`) · `tools/uji-cepat.js` (blok **K54/K55** disesuaikan).

### 🐞 CACAT NYATA yang ketemu saat mengerjakan (jangan diulang)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | `bersihkan()` di `plugin/ayat-terkait/tampilan.js` punya **dua `const isi`** | **SyntaxError** ⇒ modul **undefined** ⇒ `hias` tidak pernah terdaftar (0 chip kaitan) | buang deklarasi kedua |
| 2 | `saatTombolPenguat()` memanggil **`jalankanPenghias()`** — ikut memanggil `hiasAyatBaca` sendiri | kotak penguat yang baru dibuka **langsung terhapus** ⇒ **0 kotak** padahal keadaan benar | `hiasAyatBaca` **JANGAN** membuang `.pg-komentar.pg-di-baca` (kotak yang sedang terbuka) |
| 3 | Bar pintasan mula-mula **hanya untuk pasal 1** | 🔗 & 🖊 **hilang di pasal lain** | bar digambar untuk **SEMUA pasal** · tiap `buat()` membaca posisi sendiri & boleh `return null` |
| 4 | Plugin mendaftar **sesudah** pasal digambar | bar tidak pernah dibuat | **`segarkanPintasan()` membuat sendiri** bar-nya kalau belum ada |
| 5 | `komit()` tidak menemukan `.at-hias` sebagai akar | blok rantai **tidak pernah dibuat** (tidak pindah halaman kerja) | wadah kaitan diberi **`data-akar`** + cadangan `posisi` + ayat terpilih terakhir |
| 6 | `bersihkan()` **tidak menghapus penanda “sudah daftar”** (`dataset.*Daftar`) | plugin dipasang ulang ⇒ **tidak pernah mendaftar lagi** (tombol tidak muncul) — ketemu uji **K55-20c** | `delete isi.dataset.{sejarahDaftar,penguatDaftar,terkaitDaftar}` di `bersihkan()` |
| 7 | Uji memakai **`getBoundingClientRect()`** | hasil **0** karena halaman baca **tersembunyi** saat uji | pakai **urutan DOM** (`children` index) — pelajaran LAMA yang terulang |

⚠️ **PELAJARAN (penting untuk plugin berikutnya):**
1. **Bar pintasan = cara resmi** supaya halaman baca **tidak makin panjang** tiap plugin ditambah.
   Plugin **tidak perlu tahu** plugin lain — cukup `daftarPintasan()`.
2. **Setiap plugin WAJIB membuang pendaftarannya di `bersihkan()` — termasuk penanda `dataset`**
   (`dataset.*Daftar`). Kalau tidak: dipasang ulang ⇒ **tidak mendaftar lagi**.
3. **Penghias tidak boleh membuang hiasan yang sedang dipakai** plugin itu sendiri
   (`hiasAyatBaca` tidak boleh menghapus `.pg-komentar.pg-di-baca`).
4. Uji **posisi** di halaman baca → pakai **urutan DOM**, ❌ jangan `getBoundingClientRect()`.

## 0a00be. 📖 K55 SELESAI (22 Sep 2026) — **SEJARAH KITAB (ARTIKEL PEMANIS BACAAN)**

### 📌 K55b (22 Sep 2026) — **SEJARAH KITAB DIJADIKAN PLUGIN SENDIRI** ✅

> Bapak: *“sejarah apakah bisa di buatkan plugin seperti orderan saya tadi”* ⇒ ✅ **bisa — dan lebih rapi.**
> Bapak memilih **bentuk B**: plugin sendiri dengan **tanda di halaman baca** (pola SAMA seperti 🖊 Penguat K54).
> (Pilihan **halaman mandiri** — *“pilih kitab ▾ → langsung panel”* — ✅ **disetujui Bapak** ⇒ dikerjakan sebagai **K55c**.)

```
SEBELUM (K55)                         SESUDAH (K55b)
🧩 📖 Alkitab                         🧩 📖 Alkitab          (bersih — ❌ tidak tahu sejarah)
   └ fitur 📖 sejarah di dalamnya     🧩 📖 Sejarah Kitab    ← PLUGIN SENDIRI
        · mesin + data + tampilan          ├ mesin  plugin/sejarah/sejarah.js
        · tombol di halaman keterangan    ├ data   plugin/sejarah/data/sejarah.js (98,1 KB)
                                           ├ tanda  tombol 📖 sejarah di PASAL 1
                                           │        (lewat tambahPenghias() — ❌ tanpa mesin baru)
                                           └ [📖 sejarah] di halaman keterangannya SENDIRI
```

| Butir | Pekerjaan | Status |
|---|---|---|
| **a** | Pindahkan mesin + data + tampilan ke `plugin/sejarah/` (4 berkas) + kartu plugin | ✅ **22 Sep 2026** |
| **b** | Bersihkan plugin 📖 Alkitab (hapus `pasangSejarah` · `gambarSejarah` · `bukaSejarahAlkitab` · `tombolInfo`) | ✅ **22 Sep 2026** — `VERSI` → **`v22Sep-b`** (uji **K55-01d**) |
| **c** | Halaman **mandiri** (pilih kitab ▾ → langsung panel sejarah kitab itu) — ✅ **disetujui Bapak** | ⬜ **berikutnya (K55c)** |
| **d** | Uji **K55** diperbarui (36 uji) + build + 5 dokumen | ✅ **22 Sep 2026** — **450 uji, 0 gagal** · HP **24,76 MB** |

**🐞 CACAT NYATA yang ketemu saat uji (jangan diulang):**

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | **Tidak ada `siapkanOtomatis()`** — `saatDipasang` **hanya jalan saat tombol Pasang ditekan**; kalau halaman **dimuat ulang** (plugin tetap terpasang), pendaftaran penghias **tidak pernah jalan** | setelah **F5 / buka ulang HP**, kotak **📖 sejarah TIDAK muncul** & mesin `siap=false` selamanya — padahal plugin tercatat terpasang (❗ inilah yang membuat Bapak melihat “tidak ada tombol”) | `tampilan.js` ditambah **`siapkanOtomatis()`** yang dipanggil saat `DOMContentLoaded` (pola SAMA seperti `ANodesAlkitab.siapkanOtomatis()`, K14) · uji **K55-01e** |

### ✅ Hasil terukur (Chrome nyata + versi HP)

| Hal | Bukti |
|---|---|
| Plugin terdaftar | `ANodesPlug` memuat **`sejarah`** · kartu **📖 Sejarah Kitab** di gudang (uji **K55-01b**) |
| Alkitab BERSIH | `gambarPasal` ❌ tidak lagi menyebut sejarah (uji **K55-01d**) |
| Tanda di halaman baca | tombol **📖 sejarah** muncul di **Kejadian 1** lewat plugin baru (uji **K55-08**) |
| Panel | **📖 SEJARAH — KEJADIAN** · 🔑 **Kejadian 1:1 · 12:3 · 50:20** (uji **K55-09…12**) |
| Klik ayat kunci | ⇒ pindah ke **Kejadian 1:1** (uji **K55-13**) |
| Tombol di halaman keterangan | ada di halaman keterangan **plugin sejarah** · panel gudang **tertutup** (uji **K55-16c0/16c/16d**) |
| Pengantar | 66 chip kitab + teks > 3.000 huruf (uji **K55-17/17b/17c**) |
| **PLUGIN DILEPAS** | tombol **0** · panel **0** · **isi Alkitab & catatan UTUH** · Alkitab tetap terpasang (uji **K55-20/20b**) |
| Dipasang lagi | tombol **muncul kembali** (uji **K55-20c**) |
| Uji | **450 uji, 0 gagal** — blok **K55** (**38 uji**) |
| Penanda versi | Alkitab **`v22Sep-b`** · Tampilan Sejarah **`v22Sep-a`** |
| HP | `ANodes-1berkas.html` **24,75 MB** |
| Backup | `backups/k55b-plugin-sejarah-20260922-192425/` |

**Berkas:** `plugin/sejarah/{plugin,sejarah,tampilan}.js` + `plugin/sejarah/data/sejarah.js` (dipindah) ·
`plugin/alkitab/tampilan.js` (dibersihkan) · `plugin/alkitab/plugin.js` (`tombolInfo` dibuang) ·
`index.html` (3 tag `<script>` baru) · `tools/buat-1-berkas.js` (jalur data baru) ·
`tools/uji-cepat.js` (**K55-01b/01c/01d · 19b · 20/20b/20c**).

**⚠️ PELAJARAN:** plugin bisa **dipindah utuh** tanpa mesin baru karena sambungan resmi
**`tambahPenghias()`** sudah disiapkan sejak K25 — Alkitab **tidak perlu tahu** plugin lain ada.
Asas “plugin bisa dicabut” diuji dengan **LEPAS plugin nyata** (K55-20): yang hilang hanya
hiasan kita; isi Alkitab & catatan **utuh**.

---

> 📖 **Di bawah ini jejak pekerjaan K55 asli** (sebelum dipindah jadi plugin):

> Bapak 22 Sep 2026: *“alkitab saya ingin menambahkan penulisan artikel pemanis — user hanya
> membaca **Pengantar Sejarah Alkitab**.. apakah km mempunyai eBook atau data.. kalau dalam
> bahasa english di translate ke indonesia.. di tempatkan pada alkitab.. **user perlu mengenal
> masing2 sejarah kitab**.. contoh **kej 1:1 ada tombol [sejarah]** di klik ⇒ info sejarah
> kejadian ditampilkan dan ini untuk **kesemua kitab hingga perjanjian baru** · untuk **sejarah
> alkitab keseluruhan** di tempatkan pada **gudang plugin -> alkitab ada tombol [sejarah]** ·
> apakah km bisa bantu carikan ebook dan dibantu translate”*

### 🔎 TEMUAN PENTING (diperiksa, ❌ bukan diduga) — **data SUDAH ADA**

`C:\data\bible\data\kitab.json` **sudah lengkap** — **66 dari 66 kitab**, tiap kitab punya 7 kunci:
`nama` · `singkatan` · **`penulis`** · `kategori` · `perjanjian` · **`tahun`** · **`sejarah`**.

| Ukuran | Angka |
|---|---|
| Kitab | **66 / 66** |
| `sejarah` per kitab | **692–971 huruf** (rata-rata **830**) |
| Total teks sejarah | **54.748 huruf** (±55 KB) |
| Kosong | **0** |
| Bahasa | **Indonesia** |
| ⇒ **eBook / terjemahan** | ❌ **TIDAK PERLU** |

➕ **TAMBAHAN SAYA (disetujui Bapak “bisa dikombinasikan”)** — supaya lebih mudah dimengerti:

| # | Tambahan | Bentuk |
|---|---|---|
| 1 | 🎯 **Inti kitab** | **1 kalimat** (paling atas — “kalau hanya ingat 1 hal dari kitab ini…”) |
| 2 | 💡 **Tema utama** | 3–4 frasa pendek |
| 3 | 👤 **Tokoh utama** | 3–5 nama |
| 4 | 🔑 **Ayat kunci** | 2–3 rujukan — **BISA DIKLIK** ⇒ langsung ke ayat itu |

### ✅ Jawaban Bapak (22 Sep 2026)

| # | Pertanyaan saya | Jawaban |
|---|---|---|
| 1 | Tombol `[sejarah]` di setiap kitab **pada PASAL 1** | ✅ **setuju** |
| 2 | Data lebih detail boleh dikombinasikan | ✅ **“bisa dikombinasikan”** |
| 3 | Nomor kasus | ✅ **terserah saya** ⇒ dipakai **K55** |

### 📐 Bentuk yang dipakai

```text
HALAMAN BACA ALKITAB — Kejadian 1
 📖 Kejadian 1
 31 ayat
 [ 📖 sejarah ]                    ← TOMBOL (hanya di PASAL 1)
       │ diklik
       ▼
 ┌────────────────────────────────────────────┐
 │ 📖 SEJARAH — KEJADIAN                      │
 │ 🎯 Kitab permulaan — asal mula dunia…      │  ← 1 kalimat paling mudah
 │ Penulis   Musa (atribusi tradisional)      │
 │ Tahun     ±1445–1405 SM                    │  ← 🏷️ fakta singkat
 │ Kategori  Taurat · Perjanjian Lama         │
 │ 💡 Tema utama   [Penciptaan] [Kejatuhan…]  │  ← chip
 │ 👤 Tokoh utama  [Adam][Nuh][Abraham]…      │  ← chip
 │ 📜 Sejarah      …(830 huruf)…              │
 │ 🔑 Ayat kunci — klik untuk membuka         │
 │ [Kejadian 1:1] [Kejadian 12:3] [50:20]     │  ← DIKLIK ⇒ pindah ke ayat itu
 └────────────────────────────────────────────┘
       │ tombol 📖 sejarah ditekan LAGI
       ▼
     panel TERTUTUP
```

```text
🧩 GUDANG PLUGIN → 📖 Alkitab (halaman keterangan)
   ┌ Bacaan tambahan ─────────────────┐
   │  [ 📖 sejarah ]                  │  ← kontrak BARU `tombolInfo[]`
   └──────────────────────────────────┘
        │ diklik
        ▼
   HALAMAN BACA — “📖 Pengantar Sejarah Alkitab”
     • 66 chip kitab dikelompokkan per kategori (Taurat · Sejarah · Puisi/Hikmat ·
       Nabi Besar · Nabi Kecil · Injil · Surat · Wahyu)
     • teks pengantar 15.356 huruf (Bagaimana Firman menjadi tulisan)
     • chip kitab diklik ⇒ langsung ke PASAL 1 kitab itu (di situ ada tombol 📖 sejarah)
```

### ⚙️ Pelaksanaan (❌ tanpa mesin baru untuk tampilan)

| Hal | Pelaksanaan |
|---|---|
| Alat data | **`tools/siapkan-data-sejarah.js`** — gabung `kitab.json` (66 kitab) + `tools/tambahan-sejarah-kitab.js` (inti/tema/tokoh/ayat) + `cat\Pengantar Sejarah Alkitab…md` ⇒ `plugin/alkitab/data/sejarah.js` |
| Tambahan 66 kitab | **`tools/tambahan-sejarah-kitab.js`** — ditulis **66 kitab sekaligus** (kunci `1..66`) |
| Mesin | **`plugin/alkitab/sejarah.js`** (BARU) — `window.ANodesSejarah`: `muat` · `siap` · `meta` · `kitab(n)` · `semua` · `ada(n)` · `pengantar` · `adaPengantar` · `jumlahKitab` · `kelompok()` · `ketikaSiap`/`saatSiap` + **simpanan IndexedDB kunci `sejarah`** |
| Tombol pasal 1 | **`tampilan.js → pasangSejarah(isi, namaKitab, noKitab)`** — dipanggil **hanya kalau `Number(noPasal) === 1`** |
| Panel | **`gambarSejarah(k, …)`** — urutan **🎯 → 🏷️ → 💡 → 👤 → 📜 → 🔑** · gaya krem `#faf6ec` (satu keluarga dengan penguat) |
| Ayat kunci diklik | memakai **`bukaAyatDariLink()`** yang SUDAH ADA (❌ bukan mesin baru) |
| Pengantar | **`bukaSejarahAlkitab()`** — ditampilkan di **halaman baca** (pola SAMA dengan hasil pencarian) |
| Tombol di gudang | **kontrak BARU `tombolInfo[]`** di `js/plugin.js` — halaman keterangan plugin bisa punya tombol tambahan (`[📖 sejarah]`) · pengait klik **WAJIB memanggil `tutupGudang()`** (pola SAMA seperti tombol `[▶ Buka]`) |
| Berkas data di HP | `tools/buat-1-berkas.js` menyisipkan `plugin/alkitab/data/sejarah.js` (**97,6 KB**) |
| Aman | ❌ tidak mengubah catatan · plugin Alkitab dilepas ⇒ mesin sejarah ikut dibersihkan (`saatDilepas`) |

### ✅ Hasil terukur (Chrome nyata)

| Hal | Bukti |
|---|---|
| Data | **66 kitab** · 🎯 inti **66** · 💡 tema **66** · 👤 tokoh **66** · 🔑 ayat **66** (uji **K55-03/04/05**) |
| Pengantar | ada · **15.356 huruf** · **BERSIH dari ekor obrolan** (uji **K55-06/07b**) |
| Tombol 📖 sejarah | **muncul di Kejadian 1** (uji **K55-08**) |
| Sebelum diklik | panel **belum tampil** (uji **K55-08b**) |
| Klik tombol | panel **TERBUKA** · ada 🔑 ayat kunci · 💡 tema + 👤 tokoh · 📜 teks > 200 huruf (uji **K55-09…K55-12**) |
| **Klik ayat kunci** | ⇒ **pindah ke ayat itu** — bukti **Kejadian 1:1** (uji **K55-13**) |
| Tombol lagi | panel **TERTUTUP** · tanda aktif hilang (uji **K55-14/14b**) |
| Pasal 2 | ❌ tombol **TIDAK muncul** (uji **K55-15**) |
| Gudang plugin | tombol **📖 sejarah** di halaman keterangan Alkitab · panel gudang **TERTUTUP** sesudah ditekan (uji **K55-16/16b/16c0/16c/16d**) |
| Pengantar keseluruhan | **66 chip kitab** · teks **> 3.000 huruf** (uji **K55-17/17b/17c**) |
| Catatan | **TIDAK berubah** (uji **K55-18**) |
| Uji | **441 uji, 0 gagal** — blok **K55** (**29 uji**) |
| Penanda versi | Alkitab **`v22Sep-a`** |
| HP | `ANodes-1berkas.html` **24,74 MB** |
| Backup | `backups/k55-sejarah-kitab-20260922-185741/` |

**Berkas:** `plugin/alkitab/sejarah.js` (baru · mesin) · `plugin/alkitab/data/sejarah.js` (baru · data **98,1 KB**) ·
`plugin/alkitab/tampilan.js` (`pasangSejarah` · `sakelarSejarah` · `gambarSejarah` · `sejarahBagian` ·
`bukaSejarahAlkitab` · `pesanAlkitab` · `VERSI = 'v22Sep-a'`) ·
`plugin/alkitab/plugin.js` (**`tombolInfo[]`** · versi **1.1** · `saatDilepas` ikut membersihkan mesin sejarah · fitur baru) ·
`js/plugin.js` (kontrak **`tombolInfo[]`**) · `css/app.css` (`.ay-sejarah-*` · `.plugin-tombol-info`) ·
`tools/tambahan-sejarah-kitab.js` (baru) · `tools/siapkan-data-sejarah.js` (baru) ·
`tools/buat-1-berkas.js` (+ data sejarah) · `tools/uji-cepat.js` (**K55-01…K55-19**) · `index.html` (2 tag `<script>`).

### 🐞 CACAT NYATA yang ketemu saat mengerjakan (jangan diulang)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | **Ekor berkas sumber memuat pertanyaan mesin obrolan** — *“Apakah Anda ingin melanjutkan dengan menyusun Kartu Pertanyaan Kontroversi pertama…”* | kalimat itu **ikut terbaca pengguna** di ujung **Pengantar Sejarah Alkitab** — tampak aneh (padahal pertanyaan itu untuk mesin AI, bukan untuk pembaca) | alat data membuang **kalimat tanya terakhir bergaya obrolan** ⇒ pengantar 15.577 → **15.356 huruf** |
| 2 | **Label uji memuat tanda ❌** | 2 uji dihitung **GAGAL palsu** (penyaring kegagalan memakai `includes('❌')`) | tanda ❌ **dibuang dari label** — pelajaran LAMA yang terulang |
| 3 | **Panel gudang plugin memakai kelas `.buka`**, ❌ bukan atribut `hidden` | saat memeriksa tampilan, panel gudang menutupi halaman baca ⇒ sempat dikira halaman pengantar tidak terbuka | saat menguji pakai **`ANodesPlugin.tutupGudang()`** — ❌ jangan `modal.hidden = true` |
| 4 | **Tombol `[📖 sejarah]` di halaman keterangan plugin TIDAK menutup panel gudang** — ketemu **saat Bapak minta uji Kej 1:1 di `ANodes-1berkas.html`** | halaman pengantar **tertutup panel gudang** ⇒ pengguna tidak melihat pengantarnya | pengait klik `tombolInfo[]` di `js/plugin.js` ditambah **`tutupGudang()`** (pola SAMA seperti tombol `[▶ Buka]`) · uji baru **K55-16c0/16c/16d** |

⚠️ **PELAJARAN:** (1) **periksa dulu isi berkas sumber** sebelum dipakai — berkas yang “sudah ada”
bisa memuat sisa obrolan; (2) panel/modal di ANodes **tidak selalu memakai `hidden`** — periksa kelasnya dulu.

## 0a00bd. ✅ K54 SELESAI (22 Sep 2026) — 🖊 **PENGUAT DITEMPATKAN PADA ALKITAB**

> Order Bapak 21 Sep 2026: *“penguat ditempatkan pada alkitab.. apakah arahan singkat ini dipahami ?
> jangan diproses dulu.. saya mau pastikan gambaran km sudah sama”* → **diproses 22 Sep 2026**.

### ✅ JAWABAN BAPAK (21 Sep 2026) — ini yang dipakai

| # | Pertanyaan saya | Jawaban Bapak |
|---|---|---|
| **1** | Tampil otomatis atau pakai tombol? | ✅ **(b) TOMBOL KECIL `🖊 penguat` per ayat** — diklik baru terbuka · **“semua dan klik lagi tertutup untuk semua”** |
| **2** | Kalau pasal itu belum punya penguat? | ✅ **“ya tidak ada tombol penguat.. sejauh saya perhatikan selalu ada”** ⇒ tombol **hanya muncul** di ayat yang punya penguat |
| **3** | Halaman 🖊 Pembaca Penguat (K47)? | ✅ **tetap ada seperti sekarang** (pintu utama dari gudang plugin / submenu 🧩) |

### 📐 Bentuk yang dipakai

```text
HALAMAN BACA ALKITAB — Yosua 1
 8  Janganlah engkau lupa memperkatakan kitab Taurat ini, …
    [ 🖊 penguat ]              ← TOMBOL KECIL (belum dibuka)
         │ diklik
         ▼
    ┌──────────────────────────────┐
    │ 🖊 … isi penguat ayat 8 …     │  ← kotak krem + garis cokelat
    └──────────────────────────────┘
         │ tekan tombol MANA PUN
         ▼
    SEMUA kotak penguat TERTUTUP
```

### ⚙️ Pelaksanaan (❌ tanpa mesin baru)

| Hal | Pelaksanaan |
|---|---|
| Sambungan | **`tambahPenghias()` / `jalankanPenghias()`** halaman baca — **SUDAH ADA** (dipakai 🔗 Ayat Terkait & 📚 Kamus) → `hiasAyatBaca()` |
| Tombol per ayat | disisipkan di baris `.ayat-baca` (wadah `.pg-sisip`), **hanya** kalau `ANodesPenguat.komentarPasal(kitab,pasal)` punya ayat itu · ditambah tombol **`🖊` di navbar** (`baca-penguat`) |
| Penanda “semua” | **SATU keadaan `semuaTerbuka` untuk SELURUH pasal** — tekan `🖊` sekali ⇒ seluruh penguat TAMPIL · tekan lagi ⇒ seluruh HIDE |
| Aturan klik | semua tombol melakukan hal yang **SAMA** (❌ bukan per ayat) |
| Idempoten | penanda `baris.dataset.pgHias = 'kitab.pasal'` → penghias boleh dipanggil berkali-kali tanpa menghapus kotak yang sedang dibuka |
| Kotak | kelas `.pg-komentar` + `.pg-di-baca` → **latar krem** `#faf6ec` · **huruf = huruf ayat Alkitab** · **❌ tanpa garis cokelat** (3 revisi Bapak 22 Sep) |
| Tanpa penghias sendiri | saat membuka kotak, yang dipanggil hanya **penghias LAIN** (`jalankanPenghiasLain`) — kalau `hiasAyatBaca` ikut jalan, kotak baru langsung **terhapus** |
| Pintu balik | tombol **📖** (`#pg-alkitab`) di halaman Pembaca Penguat → halaman baca Alkitab pada pasal yang sama |
| Aman | ❌ tidak mengubah catatan · plugin dilepas ⇒ tombol & kotak ikut hilang (`bersihkan()`) |

### 🔄 KOREKSI PERILAKU 22 Sep 2026 (⚠️ versi pertama saya SALAH)

> Bapak: *“karena klik penguat .. sebelum saya minta klik penguat.. **semua penguat tampil**
> dan klik lagi ayat penguat **hide**.. sekarang belum sesuai”*

| | Bentuk |
|---|---|
| ❌ **SALAH** (versi pertama) | tekan tombol ayat n ⇒ hanya kotak **ayat n** yang terbuka |
| ✅ **BENAR** (dipakai) | tekan `🖊` sekali ⇒ **SELURUH penguat pasal ini TAMPIL** · tekan lagi ⇒ **SELURUH HIDE** |

⇒ satu keadaan **`semuaTerbuka`** untuk **seluruh pasal** — semua tombol melakukan hal yang SAMA.
Tambahan: tombol **`🖊` di navbar halaman baca** (sebelah 📤) lewat `sakelarSemuaPenguat()`.
**Bukti klik nyata:** 18 kotak ⇄ 0 · tombol navbar juga jalan · **418 uji, 0 gagal** ·
penanda **`v21Sep-e` → `v21Sep-f`** · HP **24,59 MB**.

### 🔄 REVISI BAPAK 22 Sep 2026 (3 hal) — SUDAH DIKERJAKAN

| # | Permintaan Bapak | Perbaikan |
|---|---|---|
| **1** | *“ukuran font lebih kecil dari pada alkitab, kalau di samakan bisa ?”* | kotak penguat memakai **ukuran huruf ayat Alkitab** — dulu **12,5px** vs ayat **16px** ⇒ sekarang **16px** (`.baca-isi .pg-di-baca { font-size: inherit }`) |
| **2** | *“garis vertikal coklat kalau dihilangkan akan lebih besar ruang bacanya”* | **garis cokelat kiri DIHAPUS** (`border: 0`, semua sisi `0px`) · padding dinaikkan 8/10px ⇒ ruang baca lebih lebar · yang membedakan tetap **latar krem** `#faf6ec` (pola SAMA K51) |
| **3** | *“apakah ada kata istilah pada penguat.. kalau ada seharusnya bisa diklik dan pindah halaman istilah saja”* | **ADA** dan dulu **tidak ditandai** ⇒ sekarang ditandai (Yos 1:8 = **5 tanda**, termasuk “Taurat”) · diklik ⇒ **halaman istilah** · 🏠 balik + kata **disorot kuning** · kotak tetap terbuka |

**🐞 Sebab butir 3 (diperiksa, ❌ bukan diduga):** plugin 📚 Kamus mendaftarkan `hiasAyat` ke
**ALKITAB** (halaman baca) — ❌ bukan ke plugin penguat (`hiasPenguat` hanya untuk halaman Pembaca
Penguat). Kotak penguat dibuat **sesudah** penghias Alkitab selesai ⇒ isinya terlewat.
**Perbaikan:** saat kotak dibuka, plugin penguat memanggil **jalur resmi** `jalankanPenghias()`
milik halaman baca ⇒ kamus ikut jalan. **Aman** karena `hiasAyatBaca` punya penjaga idempoten
(baris sudah dihiasi pasal ini ⇒ langsung keluar) ⇒ kotak yang baru dibuka **tidak** terhapus.

**Uji:** **418 uji, 0 gagal** — uji baru **K54-12 · 12b · 12c · 17 · 17b · 18 · 19 · 20** ·
penanda penguat **`v21Sep-e` → `v21Sep-f`** · HP **24,59 MB**.

### ✅ Hasil terukur (Chrome nyata + versi HP)

| Hal | Bukti |
|---|---|
| Tombol per ayat | **18 tombol** di Yosua 1 (semua ayat punya penguat) (uji **K54-03**) |
| Sebelum diklik | **0 kotak** tampil (uji **K54-04**) |
| Klik `🖊` sekali | **SELURUH 18 kotak tampil** · isi tiap kotak = penguat ayat itu (uji **K54-05/05b**) |
| Semua tombol | diberi tanda **aktif** (uji **K54-05d**) |
| **Klik `🖊` lagi** | **SEMUA kotak HIDE** (uji **K54-06/06b**) |
| Klik lagi | seluruh penguat tampil kembali (uji **K54-07/08**) |
| Pulang-pergi pasal | tombol berganti & **muncul lagi** · klik tetap berfungsi (uji **K54-09/10/11**) |
| Huruf & garis | huruf **16px = huruf ayat** · `border 0px` · latar krem tetap (uji **K54-12/12b/12c**) |
| Istilah di penguat | **5 tanda** · klik “Taurat” ⇒ halaman istilah · 🏠 balik + sorot (uji **K54-17/17b/18/19/20**) |
| Tombol 🖊 di navbar | ada & berfungsi (uji **K54-15b**) |
| ❌ tanpa mesin baru | plugin Alkitab **tidak tahu** plugin penguat (uji **K54-13**) |
| Catatan | **TIDAK berubah** (uji **K54-14/14b**) |
| Plugin dilepas | tombol & kotak **ikut hilang** (uji **K54-16**) |
| Uji | **418 uji, 0 gagal** — blok **K54-01…K54-20** (30 uji) |
| Penanda versi | penguat **`v21Sep-e` → `v21Sep-f`** |
| HP | `ANodes-1berkas.html` **24,59 MB** |
| Backup | `backups/k54-penguat-alkitab-20260922/` |

**Berkas:** `plugin/penguat/tampilan.js` (`hiasAyatBaca` · `wadahPenguat` · `saatTombolPenguat` ·
`tutupKotakPenguat` · `bersihkanBaca` · `jalankanPenghiasLain` · `bukaLihatAlkitab` ·
`sakelarSemuaPenguat` · `daftarPenghiasBaca` · `VERSI`) · `plugin/penguat/plugin.js` (versi 1.1 ·
`saatDilepas` ikut membersihkan · fitur/cara diperbarui) · `index.html` (tombol `#pg-alkitab`) ·
`plugin/alkitab/plugin.js` (kontrak `tombol[]` — tombol `baca-penguat` di navbar) ·
`css/app.css` (`.pg-sisip` · `.pg-baca-toggle` · `.pg-baca-toggle.aktif` · `.pg-di-baca`) ·
`tools/uji-cepat.js` (**K54-01…K54-20**).

### 🐞 CACAT NYATA yang ketemu saat uji (jangan diulang)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | `saatTombolPenguat()` memakai **`bersihkanBaca()`** yang membuang **SELURUH `.pg-sisip`** — termasuk **wadah tombol yang SEDANG diklik** | kotak penguat **tidak pernah bisa dibuat** (keadaan benar, kotak hilang) | saat tombol ditekan pakai **`tutupKotakPenguat()`** — **hanya** kotak `.pg-komentar.pg-di-baca` yang dibuang; wadah tombol tetap |
| 2 | Saat membuka kotak, mula-mula memanggil **`jalankanPenghias()`** (termasuk diri sendiri) | kotak yang baru dibuka **langsung terhapus** oleh `hiasAyatBaca` | tambah **`jalankanPenghiasLain()`** (kecuali `hiasAyatBaca`) |
| 3 | Penanda “sudah dihiasi” ditaruh di **wadah** `#baca-isi` | pulang ke pasal yang sama → isi wadah diganti (`innerHTML=''`) tetapi atributnya tetap ⇒ tombol **TIDAK digambar ulang** | penanda dipindah ke **baris ayat**: `baris.dataset.pgHias === 'kitab.pasal'` |
| 4 | Kotak penguat yang baru dibuka **tidak ikut ditandai istilah** | kata istilah di dalam penguat **tidak bisa diklik** (revisi butir 3) | panggil **`jalankanPenghias()`** milik halaman baca saat kotak dibuka (kamus mendaftarkan `hiasAyat` ke **ALKITAB**, ❌ bukan ke plugin penguat) |

⚠️ **Keempatnya hanya ketemu karena uji KLIK NYATA + pemeriksaan langsung lewat `page.evaluate()`
— bukan karena memanggil fungsi dari Console.** (Pelajaran yang sama seperti K47e & K52.)

**⚠️ KOREKSI PERILAKU (versi pertama saya SALAH):** mula-mula saya buat “tekan tombol ayat n ⇒
hanya kotak **ayat n** yang terbuka”. **Bapak menegaskan:** *“klik penguat.. **semua penguat tampil**
dan klik lagi ayat penguat **hide**”* ⇒ sekarang tekan `🖊` sekali = **SELURUH penguat pasal TAMPIL**,
tekan lagi = **SELURUH HIDE** (satu keadaan `semuaTerbuka` untuk seluruh pasal).

>
> 📚 **K51 TUNTAS a+b+c+d (21 Sep 2026)** — **BLOK ISTILAH + `＋ Istilah` ke CATATAN**:
> tiap kolom punya **`✓ pilih`** → keterangan jadi **BLOK TETAP** (menumpuk berlevel, pola SAMA
> 🌿 Ayat Terkait) · rantai bisa diteruskan **dari dalam blok** · tombol **`＋ Istilah`**
> mengirim ke catatan (jalur **K40**, tanpa mesin baru) · **388 uji, 0 gagal** — lihat **0a00bb** ·
> 🔗 **K52 SELESAI 21 Sep 2026** — **TAUTAN ISTILAH DI HALAMAN BACA & PENGUAT**: dulu
> tulisan bergaris putus **MATI** (Yos 1:8 "Taurat") karena pengait klik hanya di `#editor` ·
> sekarang klik → **halaman istilah** · 🏠 **balik ke halaman asal + SOROT KUNING** ·
> chip "📚 Istilah di pasal ini" bisa diklik · halaman 🖊 Penguat dapat **`tambahPenghias()`**
> (teks AYAT + teks PENGUAT ditandai — 45 tanda) · **372 uji, 0 gagal** — lihat **0a00ba** ·
> 📚 **K51 butir a+b SELESAI 21 Sep 2026 (+3 revisi)** — **KOLOM ISTILAH BERLEVEL** (kolom ke-2):
> klik istilah = keterangannya tampil **DI KOLOM BARU DI BAWAH** (menumpuk per level,
> ❌ tidak pindah halaman) · **dua kolom terpisah** (ayat = no.1 · istilah = no.2) ·
> kolom **SELALU selebar layar** (❌ tanpa margin/indent · ❌ tanpa garis hijau kiri) ·
> turunan ditandai **BADGE “Tingkat n”** · **354 uji, 0 gagal** · penanda kamus **`v21Sep-e`** — lihat **0a00b9** ·
> ⚠️ **URUTAN DIBALIK: ISI dulu, SISTEM menyusul** ·
> **I-14 “PENGUAT AYAT”** sudah ada & berfungsi di `bible\lab3.html` ·
> ✅ **TAFSIR ULANG 10 KITAB LAMA SELESAI SEMUA 20 Sep 2026** — lihat **0a00a9** + **0a00aa** + **0a00ab** +
> **0a00ac** + **0a00ad** + **0a00af** + **0a00b0** + **0a00b1** + **0a00b2** + **0a00b3** + **0a00b4** ·
> 🧹 tempel naskah → masuk rapi ·
> 🐞 **K49 (20 Sep 2026) — berkas `.md` yang ISINYA HTML dulu tampil jadi kode** (`<h3>…</h3>` terlihat
> sebagai tulisan). Diperbaiki lewat **`isiHtml()`** + **`htmlKeMarkdownImpor()`** di `js/editor.js`;
> berlaku juga untuk **TEMPEL**. Uji **K49-01…K49-15** · uji cepat **290 uji, 0 gagal** — lihat **0a00b6**.
> **K43 SELESAI** 📚 revisi kamus — catatan Bapak + [full] · **K42 SELESAI butir a–g** 📚 plugin
> Kamus Istilah · **166 uji, 0 gagal** · versi HP 11,67 MB · **K41 SELESAI** 🔄 segarkan [Doc] ·
> **K40** insert hasil ayat ke catatan · **K39** nama ayat **singkat** `Mat 24:31` ·
> **K38** mode grup · **K37** ayat terkait **mode grup**)
> **WAJIB dibaca dulu** sebelum ubah/tambah/hapus apa pun.
> ⚠️ **GARIS PUTUS-PUTUS ISTILAH JANGAN DIHILANGKAN** — Bapak menegaskan itu **penting**
> (18 Sep 2026). ❌ Jangan menawarkan cara tampil `'tombol'` sebagai pengganti.
> ⏸️ **I-11 (Layerbase) & I-12 (sinkron PC↔HP) DITUNDA** atas permintaan Bapak.
> 💡 **I-13 📌 Bookmark ayat** & **I-14 🖊 Penguat ayat** (ide Bapak) — lihat **bagian 0a00a** & **0a00a6** · status terbaru **0a00a7**.
> ✅🎉 **K45 TUNTAS SELURUH ALKITAB — 66 KITAB · 31.102 AYAT (100 %)** — lihat **0a00a5** + **0a00a7** +
> **0a00b4** + **0a00b5** + **0a00b8**.
> ✅ **KITAB KE-12 = 1 SAMUEL SELESAI 100 %** (31 pasal · **810 ayat** · 12 giliran · 19 Sep 2026).
> ✅ **KITAB KE-13 = 2 SAMUEL TUNTAS 100 %** (24 pasal · **695 ayat** · 13 giliran · 19 Sep 2026).
> ✅ **KITAB KE-4 = ULANGAN SELESAI 100 %** (34 pasal · **959 ayat** · 16 giliran · 19 Sep 2026).
> ✅ **TAFSIR ULANG #7 = BILANGAN SELESAI 20 Sep 2026** (36 pasal · **1.288 ayat** · 20 giliran ·
> pola “N hal” **41 % → 0 %** · kata ulang **28 %** · panjang **519 %**) · lihat **0a00b0**.
> 🔴🔴 **ISI ALKITAB SELESAI TOTAL (21 Sep 2026)** — ✅ **10 KITAB TAFSIR ULANG SELESAI SEMUA 20 Sep 2026**
> (Lukas · Ayub · Keluaran · Ulangan · Yesaya · Yehezkiel · Bilangan · Kejadian · Yeremia · **Mazmur**) ·
> ✅ **KITAB BARU PL (1 Raja-raja s/d Maleakhi) SELESAI 20 Sep 2026** ·
> ✅ **SELURUH PERJANJIAN BARU (Matius s/d Wahyu) SELESAI 21 Sep 2026**.
> ➡️ **BERIKUTNYA = K45 i — SISTEM plugin penguat yang MENEMPEL DI CATATAN** (papan **B urut 1**).
> ✅ **HP `ANodes-1berkas.html` kini 24,44 MB · penanda penguat `v21Sep-b`** · sidik `-11c3e3e5`.
> 🔴🔴 **KEPUTUSAN FINAL BAPAK 19 Sep 2026 — TAFSIR ULANG 10 KITAB:**
> *“haaaaa ini sudah benar. versi ini yg saya maksud. yg versi yg sudah dibuat diganti dengan versi ini.”*
> ⇒ **1 Samuel + Matius = PATOKAN yang BENAR (GAYA TAFSIR · pola “N hal” 0 %).**
> 🔴 **10 kitab lama (GAYA RINCIAN pola “N hal”) WAJIB DITULIS ULANG** bergaya TAFSIR:
> **Lukas (1.151) · Ayub (1.070) · Keluaran (1.213) · Ulangan (959) · Yesaya (1.292) ·
> Yehezkiel (1.273) · Bilangan (1.288) · Kejadian (1.533) · Yeremia (1.364) · Mazmur (2.461)**
> = **13.604 ayat**. ✅ **LUKAS SELESAI 19 Sep 2026** (1.151 ayat · 13 giliran) ·
> ✅ **AYUB SELESAI 19 Sep 2026** (1.070 ayat · 15 giliran) ·
> ✅ **KELUARAN SELESAI 19 Sep 2026** (1.213 ayat · 20 giliran · pola 100 %→**0 %**) ·
> ✅ **ULANGAN SELESAI 19 Sep 2026** (959 ayat · 16 giliran · pola 100 %→**0 %** · ulang 26 % · panjang 414 %) ⇒ **sisa 9.211 ayat / 6 kitab**.
> ✅ **YESAYA SELESAI 19 Sep 2026** (1.292 ayat · 21 giliran · pola 77 %→**15 %** · ulang 43 % · panjang 320 %).
> ✅ **YEHEZKIEL SELESAI 20 Sep 2026** (1.273 ayat · 25 giliran · pola 49 %→**0 %** · ulang 27 % · panjang **358 %**).
> ✅ **KEJADIAN SELESAI 20 Sep 2026** (1.533 ayat · 25 giliran · pola 23 %→**0 %** · ulang **18 %** · panjang **368 %**).
> ✅ **YEREMIA SELESAI 20 Sep 2026** (1.364 ayat · 27 giliran · pola 18 %→**0 %** · ulang **35 %** · panjang **253 %**).
> ✅ **MAZMUR SELESAI 20 Sep 2026** (2.461 ayat · 35 giliran · pola 13 %→**0 %** · ulang **28 %** · panjang **414 %**) ⇒ 🎉 **10/10 KITAB TAFSIR ULANG TUNTAS — 13.604 AYAT**.
> 🎉 **KEMUDIAN SELURUH SISA ALKITAB DITUNTASKAN** (kitab **BARU**): 1 Raja-raja · 2 Raja-raja · … · Maleakhi (20 Sep) ·
> **seluruh PERJANJIAN BARU** Matius s/d Wahyu (**21 Sep**) ⇒ ✅ **66 KITAB · 31.102 AYAT = 100 % ALKITAB** (lihat **0a00b8**).
> 💾 Backup: `bible\backup\penguat-SEBELUM-tafsir-ulang-20260919-171313` (12 berkas · 3,03 MB).
> ⚠️ **Kitab sudah ada ⇒ TIDAK perlu 3 langkah setup** — pakai `_batch-<bookId>-<pasal>.json`;
> `tambah-komentar.js` akan **menimpa** (**`ditimpa: N`** = bukti). Setiap giliran **WAJIB**
> `node tools/cek-gaya-penguat.js` untuk membuktikan **pola “N hal” turun**.
> ✅ **K45 SUDAH TUNTAS** — aturan ini berlaku kalau nanti perlu **menyunting** penguat yang sudah ada.
> 📌 Cara menulis + urutan langkah: memory `/memories/repo/tafsir-ulang-10-kitab.md`.
> ⚠️⚠️ **NAMA RESMI DUA GAYA (jangan salah sebut lagi):**
> **GAYA TAFSIR** = gaya **MATIUS** (tidak menyalin ayat, beri keterangan baru) → ✅ **yang Bapak minta** ·
> **GAYA RINCIAN** = pola **“dinyatakan dengan N hal”** (menyalin isi ayat) → ❌ wajib diganti.
> Bapak minta penguat **±150–200 % panjang ayat**.
> ⏭️ **BERIKUTNYA = K45 i** = **SISTEM plugin penguat yang MENEMPEL DI CATATAN** (papan **B urut 1**) —
> dikerjakan sesudah isi Alkitab lengkap (✅ **sekarang LENGKAP 100 %**). **Gaya tulisan tetap TAFSIR.**
> ✅ **K42 SELESAI** — ❌ **I-02 · I-04 · I-05 DISATUKAN & SELESAI** di dalamnya (jangan dicari lagi).
> ⚠️ **Aturan baru 18 Sep 2026:** kalau Bapak bilang *“sudah ada / sudah berfungsi”* →
> **telusuri SELURUH `C:\data`** dulu (jangan hanya folder yang sedang dipakai).
> ⚠️ **Aturan baru 19 Sep 2026 (K47c) — “sudah diperbaiki, Chrome belum berubah”:**
> (1) **SEBAB PALING SERING: Bapak membuka `index.html`, bukan `ANodes-1berkas.html`**
> (berkas menyatu — inilah yang dikirim ke HP). (2) Urutan pasti: tutup tab lama → buka
> `ANodes-1berkas.html` → **Ctrl+Shift+R** → tutup Chrome seluruhnya → periksa penanda versi.
> (3) **SETIAP perbaikan tampilan WAJIB diberi PENANDA VERSI** (mis. `v19Sep-b`) di tempat yang
> mudah dilihat + API `…Tampilan.versi()` — ❌ jangan cuma bilang “sudah ada / coba F5”.
> Panduan Bapak: `panduan.md` bagian **4a-b**.
> 🐞 **K47d (19 Sep 2026) — pesan “Unsafe attempt to load URL” di Console:** sebabnya
> `eksporPDF()` memakai **`window.open('', '_blank')`** → di `file://` jendela kosong itu
> mewarisi URL halaman ANodes → Chrome memperingatkan ancaman keamanan. **Perbaikan:**
> cetak lewat **`<iframe id="bingkai-cetak">` tersembunyi** (1px + `opacity:0`, ❌ **bukan**
> `display:none` — iframe `display:none` tidak ikut tercetak). Fungsi PDF tetap jalan, pesan hilang.
> 🐞 **K47e (19 Sep 2026) — ISI EKSPOR PDF KELUAR TEKS MENTAH:** ketemu lewat **uji di Chrome sungguhan**
> (Bapak: *“apakah km bisa test menggunakan browser chrome”*). `eksporPDF()` menyerahkan hasil
> `isiMarkdown()` (**sudah HTML**) ke `keHtmlSederhana()` yang mengira masukannya **markdown** →
> seluruh HTML **di-escape** jadi teks, sehingga PDF berisi “`<p>Kalimat…</p>`” apa adanya.
> **Perbaikan:** fungsi baru **`keHtmlCetak(html)`** — HTML dibiarkan HTML, `span.ay-link` +
> `contenteditable`/`on…`/`data-ref` dibuang, markdown **sisa** (tebal/kode/miring) jadi elemen.
> Uji **K47d-01…K47d-07**. ⚠️ Uji `window.open` WAJIB buang komentar dulu (else gagal palsu).

## 0a00a9. ✅ K45 — **TAFSIR ULANG #1 = LUKAS TUNTAS (19 Sep 2026) · 24 pasal · 1.151 ayat**

> Order Bapak: *“lanjut lukas”* ⇒ kitab **pertama** dari **10 kitab lama** yang ditulis ulang
> dari **GAYA RINCIAN** (pola “N hal”) menjadi **GAYA TAFSIR** seperti Matius/1–2 Samuel.

| Hal | Sebelum | Sesudah |
|---|---|---|
| Gaya (alat `cek-gaya-penguat.js`) | **pola “N hal” 100 %** · ulang 97 % · panjang 103 % | ✅ **pola 0 %** · ulang 21 % · panjang **327 %** |
| `data/komentar/42.json` | 230,7 KB | **450,3 KB** |
| `android/lab3-offline.html` | 14,91 MB | **15,3 MB** |
| HP `ANodes-1berkas.html` | 15,09 MB | **15,31 MB** · penanda **`v19Sep-g` → `v19Sep-h`** |
| Data penguat ANodes | 3.291,3 KB | **3.510,3 KB** (13 kitab · 16.180 ayat tetap) |

**13 giliran:** 1 (ps 1) · 2 (ps 2–3) · 3 (ps 4–5) · 4 (ps 6–7) · 5 (ps 8–9) · 6 (ps 10–11) ·
7 (ps 12–13) · 8 (ps 14–15) · 9 (ps 16–17) · 10 (ps 18–19) · 11 (ps 20–21) · 12 (ps 22–23) · 13 (ps 24).

✅ **Dibuktikan** `cek-penguat.js 42` → per pasal cocok (p1=80 · **p22=71** · p9=62 · p12=59 · p24=53) ·
`42.1.1 → ADA` · `42.24.53 → ADA` · **berkas terdaftar ADA** · tidak ada kunci kembar.
✅ **Diverifikasi di Chrome NYATA** (`ANodes-1berkas.html`): Lukas **1.151** · penguat 1:1 & 15:20 & 24:32
terbaca gaya TAFSIR · catatan Bapak aman.
🗂️ 15 berkas batch diarsipkan ke `bible/backup/komentar-batch-lukas-tafsirulang/`.

### 🐞🔴 CACAT BESAR KETEMU — **SIDIK DATA TIDAK MEMUAT ISI** (jangan diulang)

> Gejala: sesudah Lukas ditafsir ulang, **halaman 🖊 Pembaca Penguat di Chrome MASIH menampilkan teks LAMA**
> (mis. “Pembukaan kitab dinyatakan dengan dua hal…” padahal berkas data sudah berisi gaya baru).

**Sebabnya (diperiksa, bukan diduga):** `tools/siapkan-data-penguat.js` menghitung
`meta.sidik` **hanya dari `jumlahKitab-jumlahAyat`** (contoh `13-16180-…`). **Angka itu TIDAK BERUBAH**
walau seluruh isi teks diganti ⇒ `plugin/penguat/penguat.js → muat()` menganggap simpanan
IndexedDB lama **masih sah** ⇒ **berkas data baru tidak dipakai**.

**Perbaikan:** `siapkan-data-penguat.js` sekarang menambahkan **SIDIK-JARI ISI TEKS**
(hash 32-bit atas tiap `kunci+teks`) ke `meta.sidik` → contoh **`…-e2fc1de8`**.

⚠️ **INI PENTING UNTUK 8 KITAB BERIKUTNYA:** tafsir ulang **tidak mengubah jumlah ayat sama sekali**.
Tanpa perbaikan ini, hasil tafsir ulang **tidak akan pernah terlihat** oleh Bapak.
**Cara membuktikan:** `node tools/siapkan-data-penguat.js` → baris `sidik data` **WAJIB BERUBAH**
(huruf 8 terakhir beda dari sebelum kitab itu dikerjakan).
* Contoh 19 Sep 2026: Lukas `-e2fc1de8` → sesudah **Ayub** `-d2c1c4f4` (bukti sidik mengikuti ISI).

➕ **Uji baru (Tools `tools/uji-cepat.js`):** **K47-13m** (Lukas baru: “penyelidik” · “berlari” ·
“berkobar”) · **K47-13n** (Lukas tidak lagi bergaya RINCIAN: tidak ada “dinyatakan dengan N hal”) ·
**K47-13o** (panjang > 150 huruf/ayat) · **K47-13p** (Ayub: “penulis kitab” · “Penebusku hidup” ·
“mataku sendiri memandang”) · **K47-13q** (Ayub tidak bergaya RINCIAN) · **K47-13r** (Ayub > 150 huruf).
Semuanya **LULUS**.
📌 **Langkah penutup kitab tafsir ulang (urut):**
`cek-penguat.js <bookId>` → `build-lab3.js` → `siapkan-data-penguat.js` (sidik berubah) →
`siapkan-dokumen.js` → `buat-1-berkas.js` → naikkan penanda versi → arsipkan batch → perbarui dokumen.

⏭️ **BERIKUTNYA: TAFSIR ULANG #3 = KELUARAN** (bookId 2 · 40 pasal · 1.213 ayat · pola “N hal” **100 %**).

## 0a00aa. ✅ K45 — **TAFSIR ULANG #2 = AYUB TUNTAS (19 Sep 2026) · 42 pasal · 1.070 ayat**

> Order Bapak: *“lanjut lukas”* (dikirim sesudah Lukas selesai) ⇒ dibaca sebagai
> **lanjut ke kitab berikutnya** = **AYUB**, kitab **kedua** dari **10 kitab lama** yang ditulis ulang
dari **GAYA RINCIAN** (pola “N hal”) menjadi **GAYA TAFSIR** seperti Matius/1–2 Samuel/Lukas.

| Hal | Sebelum | Sesudah |
|---|---|---|
| Gaya (alat `cek-gaya-penguat.js`) | **pola “N hal” 100 %** · ulang 98 % · panjang 103 % | ✅ **pola 0 %** · ulang 28 % · panjang **364 %** |
| `data/komentar/18.json` | 181,5 KB | **360,5 KB** |
| `android/lab3-offline.html` | 15,3 MB | **15,4 MB** |
| HP `ANodes-1berkas.html` | 15,31 MB | **15,87 MB** · penanda **`v19Sep-h` → `v19Sep-i`** |
| Data penguat ANodes | 3.510,3 KB | **3.689,2 KB** (13 kitab · 16.180 ayat tetap) |

**15 giliran:** 1 (ps 1–2) · 2 (ps 3–5) · 3 (ps 6–8) · 4 (ps 9–11) · 5 (ps 12–14) · 6 (ps 15–17) ·
7 (ps 18–20) · 8 (ps 21–23) · 9 (ps 24–26) · 10 (ps 27–29) · 11 (ps 30–31) · 12 (ps 32–33) ·
13 (ps 34–36) · 14 (ps 37–39) · 15 (ps 40–42).

| Sesudah giliran | Pola “N hal” | Kata ulang | Panjang |
|---|---|---|---|
| 1 (ps 1–2) | 100 % | 98 % | 103 % |
| 2 (ps 3–5) | 88 % | 89 % | 134 % |
| 3 (ps 6–8) | 82 % | 80 % | 152 % |
| 4 (ps 9–11) | 79 % | 78 % | 166 % |
| 5 (ps 12–14) | 73 % | 75 % | 185 % |
| 6 (ps 15–17) | 62 % | 70 % | 205 % |
| 7 (ps 18–20) | 55 % | 65 % | 226 % |
| 8 (ps 21–23) | 47 % | 60 % | 247 % |
| 9 (ps 24–26) | 42 % | 55 % | 262 % |
| 10 (ps 27–29) | 36 % | 52 % | 277 % |
| 11 (ps 30–31) | 29 % | 47 % | 293 % |
| 12 (ps 32–33) | 22 % | 42 % | 309 % |
| 13 (ps 34–36) | 16 % | 39 % | 323 % |
| 14 (ps 37–39) | 7 % | 33 % | 344 % |
| 15 (ps 40–42) | ✅ **0 %** | **28 %** | **364 %** |

✅ **Dibuktikan** `cek-penguat.js 18` → **42 pasal cocok SEMUA** (p25=6 terpendek · p38=41 terpanjang ·
p34=37 · p15=35 · p31=40) · `18.1.1 → ADA` · `18.42.17 → ADA` · **berkas terdaftar ADA** ·
tidak ada kunci kembar.
✅ **Sisa frasa “dinyatakan dengan” di SELURUH Ayub = 0** (2 pemakaian biasa di 18.32.21 & 18.36.33
diganti frasa lain agar tidak membingungkan alat ukur).
✅ **Data ANodes dibuktikan memuat teks BARU**: sidik `-e2fc1de8` → **`-d2c1c4f4`** ·
Ayub 1.070 ayat · rata-rata **325 huruf/ayat**.
🗂️ **15 berkas batch** diarsipkan ke `bible/backup/komentar-batch-ayub-tafsirulang/` (360,9 KB).

⚠️ **Cacat tulisan ketemu & diperbaiki sebelum gabung:** 18.8.11 memuat `dan dan`
(ditangkap `bersih-dan-dan.js` — bukti pemeriksa wajib bekerja) · salah tulis atribusi di
18.1.1 (tertulis “Lukas”, seharusnya “penulis kitab ini” — sisa salin-tempel dari batch Lukas) ·
tanda `Jadi Ayat ini menjelaskan` di 18.31.28 (diperbaiki jadi `Jadi hal itu menjelaskan`).

## 0a00af. ✅ K45 — **TAFSIR ULANG #6 = YEHEZKIEL TUNTAS (20 Sep 2026) · 48 pasal · 1.273 ayat**

> Order Bapak: *“revisi 1. dan langsung proses tafsir Yeh”* ⇒ kitab **keenam** dari
> **10 kitab lama** yang ditulis ulang dari **GAYA RINCIAN** (pola “N hal” **49 %**)
> menjadi **GAYA TAFSIR** seperti Matius/1–2 Samuel/Lukas/Ayub/Keluaran/Ulangan/Yesaya.

| Hal | Sebelum | Sesudah |
|---|---|---|
| Gaya (`cek-gaya-penguat.js`) | **pola “N hal” 49 %** · ulang 92 % · panjang 118 % | ✅ **pola 0 %** · ulang **27 %** · panjang **358 %** |
| `data/komentar/26.json` | 313,3 KB | **675,5 KB** |
| `android/lab3-offline.html` | 16,3 MB | **16,7 MB** |
| HP `ANodes-1berkas.html` | 16,42 MB | **16,80 MB** · penanda **`v19Sep-l` → `v19Sep-m`** |
| Data penguat ANodes | 4.603,8 KB · sidik `-f32ef4ca` | **4.977,2 KB** · sidik **`-0a23b575`** ✅ BERUBAH |

**25 giliran:** 1 (1–2) · 2 (3–4) · 3 (5–6) · 4 (7–8) · 5 (9–10) · 6 (11–12) · 7 (13–14) ·
8 (15–16) · 9 (17) · 10 (18–19) · 11 (20) · 12 (21–22) · 13 (23–24) · 14 (25–26) · 15 (27–28) ·
16 (29–30) · 17 (31–32) · 18 (33–34) · 19 (35–36) · 20 (37–38) · 21 (39–40) · 22 (41–42) ·
23 (43–44) · 24 (45–46) · 25 (47–48).

| Sesudah giliran | Pola “N hal” | Kata ulang | Panjang |
|---|---|---|---|
| 19 (ps 35–36) | 11 % | 43 % | 299 % |
| 20 (ps 37–38) | 10 % | 40 % | 308 % |
| 21 (ps 39–40) | 6 % | 37 % | 321 % |
| 22 (ps 41–42) | 3 % | 34 % | 329 % |
| 23 (ps 43–44) | 2 % | 32 % | 339 % |
| 24 (ps 45–46) | 2 % | 30 % | 347 % |
| 25 (ps 47–48) | ✅ **0 %** | **27 %** | **358 %** |

✅ **Dibuktikan** `cek-penguat.js 26` → **48 pasal cocok SEMUA** (p16=63 terpanjang · p20=49 ·
p23=49 · p40=49 · p36=38 · p48=35 · **p15=8 terpendek**) · `26.1.1 → ADA` · `26.48.35 → ADA` ·
**berkas terdaftar ADA** · tidak ada kunci kembar · `26.json` tetap **1.273 ayat** (murni **ditimpa**).
✅ **Data ANodes dibuktikan memuat teks BARU:** sidik `-f32ef4ca` → **`-0a23b575`** ·
teks `26.1.1` (“penglihatan-penglihatan besar…”) & `26.48.35` (“TUHAN HADIR DI SITU”)
terbaca di `ANodes-1berkas.html` **dan** di Chrome nyata (13 kitab · 16.180 ayat · Yehezkiel **1.273** · versi **`v19Sep-m`**).
➕ **Uji baru (`tools/uji-cepat.js`):** **K47-14b** (Yehezkiel baru: “Kebar” 1:1 · “nafas hidup” 37:5 ·
“TUHAN HADIR DI SITU” 48:35) · **K47-14c** (Yehezkiel tidak lagi bergaya RINCIAN) · **K47-14d**
(panjang > 150 huruf/ayat). Semuanya **LULUS**.
🗂️ **49 berkas batch** (677,9 KB) diarsipkan ke
`bible/backup/komentar-batch-yehezkiel-tafsirulang/`.
📦 **Sidik data baru (13 kitab · 16.180 ayat):**
`13-16180-1:1533,2:1213,4:1288,5:959,9:810,10:695,18:1070,19:2461,23:1292,24:1364,26:1273,40:1071,42:1151-0a23b575`.

### ⚠️ PELAJARAN dari Yehezkiel (jangan diulang)

| # | Pelajaran |
|---|---|
| 1 | **Ayat panjang & bernomor rinci (pasal 40–42, 45–48) tetap wajib ditulis lengkap. Pasal 16 = 63 ayat** harus dipecah 2 berkas (`_batch-26-16a.json` 1–32 + `-16b.json` 33–63). Selalu periksa **`p16=63`**, jangan menebak. |
| 2 | **Pasal 15 hanya 8 ayat** (terpendek di seluruh kitab) — jangan menebak jumlah ayat; pakai `lihat-pasal.js`. |
| 3 | **Cacat tulisan yang ketemu & diperbaiki sebelum gabung:** `_batch-26-3.json` **JSON rusak** (`"26.3.13"` ditutup `'` bukan `"`) · kata asing `now` di batch 13 · `mantral` · “nabi Kisah Para Rasul” & “nabi Imamat” di batch 28 (kitab, bukan nabi) · `batasbatas` di batch 29 · `perlaksana-Nya` · `dihitumg` di batch 36 · `peperanganpun` di batch 38 · kalimat tanya salah tulis di 26.46.4 · karakter tak terlihat di 26.48.26 · `janji janji` di 26.48.29. |
| 4 | **`bersih-dan-dan.js` melaporkan “Bersih”** pada SEMUA batch Yehezkiel (tidak ada `dan dan`) — tetap diperiksa tiap giliran sebagai bukti. |

## 0a00b0. ✅ K45 — **TAFSIR ULANG #7 = BILANGAN TUNTAS (20 Sep 2026) · 36 pasal · 1.288 ayat**

> Order Bapak: *“bilangan 36 pasal .. kira2 perlu berapa lama .. saya kuatir bisa keluar.. atau pengerjaannya per 5 pasal”*
> lalu *“lanjut”* (3×) → *“bisa lanjut sampai selesai ..”* ⇒ kitab **ketujuh** dari
> **10 kitab lama** yang ditulis ulang dari **GAYA RINCIAN** (pola “N hal” **41 %**)
> menjadi **GAYA TAFSIR** seperti Matius/1–2 Samuel/Lukas/Ayub/Keluaran/Ulangan/Yesaya/Yehezkiel.

| Hal | Sebelum | Sesudah |
|---|---|---|
| Gaya (`cek-gaya-penguat.js`) | **pola “N hal” 41 %** · ulang 84 % · panjang 123 % | ✅ **pola 0 %** · ulang **28 %** · panjang **519 %** (TERTINGGI dari 13 kitab) |
| `data/komentar/4.json` | 258,4 KB | **752,3 KB** |
| `android/lab3-offline.html` | 17,0 MB | **17,18 MB** |
| HP `ANodes-1berkas.html` | 16,80 MB | **17,3 MB** · penanda **`v19Sep-m` → `v19Sep-n`** |
| Data penguat ANodes | 4.977,2 KB · sidik `-0a23b575` | **5.471,1 KB** · sidik **`-bac1e563`** ✅ BERUBAH |

**20 giliran:** 1 (1–2) · 2 (3–4) · 3 (5–6) · 4 (7) · 5 (8–10) · 6 (11–12) · 7 (13–14) ·
8 (15–16) · 9 (17–18) · 10 (19–20) · 11 (21–22) · 12 (23–25) · 13 (26) · 14 (27–28) ·
15 (29–30) · 16 (31–32) · 17 (33) · 18 (34–36).

| Sesudah giliran | Pola “N hal” | Kata ulang | Panjang |
|---|---|---|---|
| 14 (ps 27–28) | 10 % | 42 % | 429 % |
| 15 (ps 29–30) | 6 % | 39 % | 440 % |
| 16 (ps 31–32) | 4 % | 34 % | 471 % |
| 17 (ps 33) | 4 % | 32 % | **494 %** |
| 18 (ps 34–36) | ✅ **0 %** | **28 %** | **519 %** |

✅ **Dibuktikan** `cek-penguat.js 4` → **36 pasal cocok SEMUA** (p1=54 · **p7=89 terpanjang** ·
p26=65 · p33=56 · p31=54 · p3=51 · p16=50 · p4=49 · p14=45 · **p36=13 terpendek** ·
p17=13 · p12=16 · p30=16 · p25=18) · `4.1.1 → ADA` · `4.36.13 → ADA` · **berkas terdaftar ADA** ·
tidak ada kunci kembar · `4.json` tetap **1.288 ayat** (murni **ditimpa**).
✅ **Data ANodes dibuktikan memuat teks BARU:** sidik `-0a23b575` → **`-bac1e563`** ·
teks `4.21.9` (“ular tembaga”) & `4.22.17` (“emas dan perak seistana penuh”) & `4.33.53`
(“untuk diduduki”) terbaca di `ANodes-1berkas.html` **dan** di Chrome nyata
(13 kitab · 16.180 ayat · Bilangan **1.288** · versi **`v19Sep-n`**).
➕ **Uji baru (`tools/uji-cepat.js`):** **K47-14e** (Bilangan baru: “ular tembaga” 21:9 ·
“emas dan perak seistana penuh” 22:17 · “untuk diduduki” 33:53) · **K47-14f**
(Bilangan tidak lagi bergaya RINCIAN) · **K47-14g** (panjang > 150 huruf/ayat).
Semuanya **LULUS** — blok K47: **239 uji, 0 gagal** di Chrome nyata.
🗂️ **18 berkas batch** (753,4 KB) diarsipkan ke
`bible/backup/komentar-batch-bilangan-tafsirulang/`.
📦 **Sidik data baru (13 kitab · 16.180 ayat):**
`13-16180-1:1533,2:1213,4:1288,5:959,9:810,10:695,18:1070,19:2461,23:1292,24:1364,26:1273,40:1071,42:1151-bac1e563`.

### ⚠️ PELAJARAN dari Bilangan (jangan diulang)

| # | Pelajaran |
|---|---|
| 1 | **`bersih-dan-dan.js` bisa memakan kata `dan` yang SAH** — terjadi **3×** di Bilangan: `4.21.13` (“…seberang Yordan **dan** menduduki…”), `4.34.12` (“…turun ke sungai Yordan **dan** berakhir…”), `4.35.14` (2×: “…di seberang sungai Yordan **dan** tiga kota di tanah Kanaan…”). **Setiap kali alat melaporkan “🧹 Dibersihkan: N”, PERIKSA ayat yang terkena lalu kembalikan kata yang hilang.** Pola kalimat majemuk dengan “dan” paling rawan. |
| 2 | **Pasal panjang wajib satu giliran sendiri:** **7 = 89 ayat** · **26 = 65 ayat** · **33 = 56 ayat** · **31 = 54 ayat** · **3 = 51 ayat** — jangan digabung dengan pasal lain. **Pasal terpendek 36 = 13** · 17 = 13 · 12 = 16 · 30 = 16 · 25 = 18. |
| 3 | **Cacat tulisan yang ketemu & diperbaiki sebelum gabung:** `_batch-4-3.json` **4.3.22** kata asing `hundred` + kalimat tanya salah tulis · `_batch-4-21.json` **4.22.24** kalimat tanya salah tulis (“sebelah-menyebut? Tidak, …”) — diperbaiki jadi kalimat biasa sebelum digabung. |
| 4 | **Kalimat tanya yang “menjawab sendiri”** (“X? Tidak, Y.”) adalah cacat yang muncul berulang — **selalu periksa** setelah menulis ayat panjang. |

## 0a00b1. ✅ K45 — **TAFSIR ULANG #8 = KEJADIAN TUNTAS (20 Sep 2026) · 50 pasal · 1.533 ayat**

> Order Bapak: *“lanjut kejadian”* ⇒ kitab **kedelapan** dari **10 kitab lama** yang ditulis
> ulang dari **GAYA RINCIAN** (pola “N hal” **23 %**) menjadi **GAYA TAFSIR** seperti
> Matius/1–2 Samuel/Lukas/Ayub/Keluaran/Ulangan/Yesaya/Yehezkiel/Bilangan.

| Hal | Sebelum | Sesudah |
|---|---|---|
| Gaya (`cek-gaya-penguat.js`) | **pola “N hal” 23 %** · ulang 79 % · panjang 102 % | ✅ **pola 0 %** · ulang **18 %** (TERENDAH dari 14 kitab) · panjang **368 %** |
| `data/komentar/1.json` | 249,0 KB | **690,3 KB** |
| `android/lab3-offline.html` | 17,18 MB | **17,61 MB** |
| HP `ANodes-1berkas.html` | 17,3 MB | **17,73 MB** · penanda **`v19Sep-n` → `v19Sep-o`** |
| Data penguat ANodes | 5.471,1 KB · sidik `-bac1e563` | **5.912,4 KB** · sidik **`-70372599`** ✅ BERUBAH |

**25 giliran:** 1 (1–2 · 56) · 2 (3–4 · 50) · 3 (5–6 · 54) · 4 (7–8 · 46) · 5 (9–10 · 61) ·
6 (11–12 · 52) · 7 (13–14 · 42) · 8 (15–16 · 37) · 9 (17–18 · 60) · 10 (19–20 · 56) ·
11 (21–22 · 58) · 12 (23–24 · 87) · 13 (25–26 · 69) · 14 (27 · 46) · 15 (28–29 · 57) ·
16 (30–31 · 98) · 17 (32–33 · 52) · 18 (34–35 · 60) · 19 (36–37 · 79) · 20 (38–39 · 53) ·
21 (40–41 · 80) · 22 (42–43 · 72) · 23 (44–45 · 62) · 24 (46–47 · 65) · 25 (48–50 · 81).

| Sesudah giliran | Pola “N hal” | Kata ulang | Panjang |
|---|---|---|---|
| 19 (ps 36–37) | 7 % | 35 % | 319 % |
| 20 (ps 38–39) | 6 % | 33 % | 328 % |
| 21 (ps 40–41) | 5 % | 29 % | 338 % |
| 22 (ps 42–43) | 3 % | 26 % | 346 % |
| 23 (ps 44–45) | 2 % | 24 % | 351 % |
| 24 (ps 46–47) | 2 % | 21 % | 359 % |
| 25 (ps 48–50) | ✅ **0 %** | **18 %** | **368 %** |

✅ **Dibuktikan** `cek-penguat.js 1` → **50 pasal cocok SEMUA** (p24=67 terpanjang · p41=57 ·
p31=55 · p49=33 · **p16=16 terpendek** · p13/20=18) · `1.1.1 → ADA` · `1.50.26 → ADA` ·
**berkas terdaftar ADA** · tidak ada kunci kembar · `1.json` tetap **1.533 ayat** (murni **ditimpa**).
✅ **Data ANodes dibuktikan memuat teks BARU:** sidik `-bac1e563` → **`-70372599`** ·
teks `1.1.1` (“…kata Ibrani bara…”) & `1.22.18` (“berkat universal”) terbaca di
`ANodes-1berkas.html` **dan** di Chrome nyata (13 kitab · 16.180 ayat · Kejadian **1.533** ·
versi **`v19Sep-o`**).
➕ **Uji baru (`tools/uji-cepat.js`):** **K47-14h** (Kejadian baru: “bara” 1:1 · “universal” 22:18 ·
“memelihara kehidupan” 45:5) · **K47-14i** (Kejadian tidak lagi bergaya RINCIAN) ·
**K47-14j** (panjang > 150 huruf/ayat). Semuanya **LULUS**.
🗂️ **25 berkas batch** (691,8 KB) diarsipkan ke
`bible/backup/komentar-batch-kejadian-tafsirulang/`.
📦 **Sidik data baru (13 kitab · 16.180 ayat):**
`13-16180-1:1533,2:1213,4:1288,5:959,9:810,10:695,18:1070,19:2461,23:1292,24:1364,26:1273,40:1071,42:1151-70372599`.

### ⚠️ PELAJARAN dari Kejadian (jangan diulang)

| # | Pelajaran |
|---|---|
| 1 | **`bersih-dan-dan.js` memakan kata `dan` yang SAH — 4×**: `1.13.12` (“Lembah Yordan **dan** berkemah”) · `1.47.18` (“badan **dan** tanah mereka”) · `1.48.7` (“dari Padan **dan** penguburannya”) · satu lagi di awal kitab. **Setiap laporan “🧹 Dibersihkan: N” WAJIB diperiksa**, lalu kata yang hilang dikembalikan. |
| 2 | **JSON rusak** di `_batch-1-16.json` akibat **kutip mentah `"`** di dalam nilai string (pernah juga salah di `1.30.22`) ⇒ ❌ **jangan** memakai `"` mentah di dalam teks penguat. |
| 3 | **Pengulangan kata berlebihan** — draft pertama `_batch-1-21.json` memakai kata **“keadaan” 7× dalam satu ayat** (`1.41.1`) ⇒ batch **dihapus & ditulis ulang**. Periksa **bunyi kalimat**, bukan hanya lulus alat hitung. Ayat panjang rawan: `1.42.11` · `1.43.7` · `1.44.7/8/26` · `1.46.6`. |
| 4 | **Pasal panjang wajib satu giliran sendiri:** **24 = 67 ayat** · 41 = 57 · 31 = 55 · 27 = 46 · 30 = 43 · 36 = 43. **Terpendek: 16 = 16** · 13/20 = 18 · 23 = 20. |
| 5 | **Cacat tulisan yang ketemu & diperbaiki:** `1.7.24` (“lima ratus hari” salah) · `1.8.2` (“by Tuhan”) · `1.14.1` kutip salah tulis · `1.16.6` kalimat tergesa · `1.21.10` “permimpin” · `1.22.16` “semutlak” · `1.26.26` “seringkali” · `1.30.13` “Yahuda” · `1.37.35` “yakub”. |
| 6 | **Kata kunci uji K47 SANGAT rawan salah tebak** ⇒ ambil dari **data asli** (`node -e "…d['1.1.1']…"`), ❌ bukan dari ingatan. Contoh nyata: `1.1.1` **tidak** memuat “bermula”; yang ada **“bara”** dan **“kehendak Allah”**. |

## 0a00b2. ✅ K45 — **TAFSIR ULANG #9 = YEREMIA TUNTAS (20 Sep 2026) · 52 pasal · 1.364 ayat**

> Order Bapak: *“lanjut yeremia sampai selesai 52 pasal”* ⇒ kitab **kesembilan** dari
> **10 kitab lama** yang ditulis ulang dari **GAYA RINCIAN** (pola “N hal” **18 %**)
> menjadi **GAYA TAFSIR** seperti Matius/1–2 Samuel/Lukas/Ayub/Keluaran/Ulangan/Yesaya/Yehezkiel/Bilangan/Kejadian.

| Hal | Sebelum | Sesudah |
|---|---|---|
| Gaya (`cek-gaya-penguat.js`) | **pola “N hal” 18 %** · ulang 84 % · panjang 117 % | ✅ **pola 0 %** · ulang **35 %** · panjang **253 %** |
| `data/komentar/24.json` | 305,3 KB | **563,7 KB** |
| `android/lab3-offline.html` | 17,8 MB | **17,86 MB** |
| HP `ANodes-1berkas.html` | 17,73 MB | **18,00 MB** · penanda **`v19Sep-o` → `v19Sep-p`** |
| Data penguat ANodes | 5.912,4 KB · sidik `-70372599` | **6.170,9 KB** · sidik **`-9138a153`** ✅ BERUBAH |

**27 giliran:** 1 (1–2) · 2 (3–4) · 3 (5–6) · 4 (7–8) · 5 (9–10) · 6 (11–12) · 7 (13–14) ·
8 (15–16) · 9 (17–18) · 10 (19–21) · 11 (22–23) · 12 (24–25) · 13 (26–28) · 14 (29–30) ·
15 (31) · 16 (32) · 17 (33–34) · 18 (35–37) · 19 (38–39) · 20 (40–42) · 21 (43–45) ·
22 (46–47) · 23 (48) · 24 (49) · 25 (50) · 26 (51) · 27 (52).

| Sesudah giliran | Pola “N hal” | Kata ulang | Panjang |
|---|---|---|---|
| 20 (ps 40–42) | 0 % | 46 % | 214 % |
| 21 (ps 43–45) | 0 % | 44 % | 219 % |
| 22 (ps 46–47) | 0 % | 43 % | 223 % |
| 23 (ps 48) | 0 % | 42 % | 231 % |
| 24 (ps 49) | 0 % | 40 % | 236 % |
| 25 (ps 50) | 0 % | 39 % | 241 % |
| 26 (ps 51) | 0 % | 36 % | 248 % |
| 27 (ps 52) | ✅ **0 %** | **35 %** | **253 %** |

✅ **Dibuktikan** `cek-penguat.js 24` → **52 pasal cocok SEMUA** (p51=64 terpanjang · p48=47 ·
p50=46 · p32=44 · p23=40 · p31=40 · p49=39 · p25=38 · **p45=5 terpendek** · p47=7 · p24=10) ·
`24.1.1 → ADA` · `24.52.34 → ADA` · **berkas terdaftar ADA** · tidak ada kunci kembar ·
`24.json` tetap **1.364 ayat** (murni **ditimpa**).
✅ **Data ANodes dibuktikan memuat teks BARU:** sidik `-70372599` → **`-9138a153`** ·
teks `24.1.5` (“sebelum Yeremia dibentuk dalam rahim”) & `24.29.11` (“damai sejahtera”) &
`24.31.33` (“Perjanjian baru”) & `24.52.34` (“hari matinya”) terbaca di `ANodes-1berkas.html`.
➕ **Uji baru (`tools/uji-cepat.js`):** **K47-14k** (Yeremia baru: “Hilkia” 1:1 · “damai sejahtera” 29:11 ·
“Perjanjian baru” 31:33 · “hari matinya” 52:34) · **K47-14l** (Yeremia tidak lagi bergaya RINCIAN) ·
**K47-14m** (panjang > 150 huruf/ayat). Semuanya **LULUS**.
🗂️ **27 berkas batch** (565,3 KB) diarsipkan ke
`bible/backup/komentar-batch-yeremia-tafsirulang/`.
📦 **Sidik data baru (13 kitab · 16.180 ayat):**
`13-16180-1:1533,2:1213,4:1288,5:959,9:810,10:695,18:1070,19:2461,23:1292,24:1364,26:1273,40:1071,42:1151-9138a153`.

### ⚠️ PELAJARAN dari Yeremia (jangan diulang)

| # | Pelajaran |
|---|---|
| 1 | **Pasal panjang WAJIB satu giliran sendiri:** **51 = 64 ayat** · 48 = 47 · 50 = 46 · 32 = 44 · 23 = 40 · 31 = 40 · 49 = 39 · 25 = 38. **Terpendek:** **45 = 5** · 47 = 7 · 24 = 10 · 43 = 13 · 21 = 14 · 19 = 15 · 40 = 16 · 12/28 = 17. |
| 2 | **Frasa “dinyatakan dengan” dipakai WAJAR di 19 ayat Yeremia** (`24.3.19` · `24.4.12` · `24.4.17` · `24.5.3` · `24.7.13` · `24.10.15` · `24.16.18` · `24.21.8` · `24.26.1` · `24.28.10` …) ⇒ uji **HARUS** memakai pola lengkap **`dinyatakan dengan (satu..tujuh) hal:`** — ❌ **jangan** `indexOf('dinyatakan dengan')` mentah (gagal palsu). |
| 3 | **`cek-hitung-hal.js` menangkap ayat kurang:** `24.23.40` pernah tertinggal (`p23=39`, sumber **40**) ⇒ tiga ayat terakhir ditulis ulang. **Selalu bandingkan hitungan per pasal.** |
| 4 | **Kutip mentah `"` di dalam nilai JSON merusak berkas** — terjadi di `24.10.4` (`"kekuatan"`) & `24.14.27` (`"berapa lama lagi"`) ⇒ hapus tanda kutipnya, ❌ jangan di-escape. |
| 5 | **Cacat tulisan yang ketemu & diperbaiki sebelum gabung:** `24.48.39` “perlakukan”→“perlakuan” · `24.49.17` “permanent”→“tetap” · `24.51.61` “diusa hakan”→“diusahakan”. |
| 6 | **Salah edit bisa menghapus ayat:** saat memperbaiki `24.50.21` saya sempat menghapus `24.50.22` dari berkas batch — ketahuan dari hitungan (`p50=45`, sumber **46**) lalu dipulihkan. **Setiap edit berkas batch WAJIB diikuti pemeriksa hitungan.** |

## 0a00b3. ✅🎉 K45 — **TAFSIR ULANG #10 = MAZMUR TUNTAS (20 Sep 2026) · 150 pasal · 2.461 ayat · 10 KITAB SELESAI**

> Order Bapak: *“lanjut mazmur”* ⇒ kitab **kesepuluh** — dan kitab **TERAKHIR** — dari
> **10 kitab lama** yang ditulis ulang dari **GAYA RINCIAN** (pola “N hal” **13 %**)
> menjadi **GAYA TAFSIR** seperti Matius/1–2 Samuel/Lukas/Ayub/Keluaran/Ulangan/Yesaya/Yehezkiel/Bilangan/Kejadian/Yeremia.

| Hal | Sebelum | Sesudah |
|---|---|---|
| Gaya (`cek-gaya-penguat.js`) | **pola “N hal” 13 %** · ulang 70 % · panjang 123 % | ✅ **pola 0 %** · ulang **28 %** · panjang **414 %** |
| `data/komentar/19.json` | 355,9 KB | **1.009,5 KB** |
| `android/lab3-offline.html` | 12,16 MB → 17,86 MB | **18,50 MB** |
| HP `ANodes-1berkas.html` | 18,00 MB | **18,64 MB** · penanda **`v19Sep-p` → `v19Sep-q`** |
| Data penguat ANodes | 6.170,9 KB · sidik `-9138a153` | **6.824,8 KB** · sidik **`-0cbdb8de`** ✅ BERUBAH |

**35 giliran:** 1 (1–6) · 2 (7–11) · 3 (12–17, 19–20) · 4 (18) · 5 (21–24) · 6 (25–28) ·
7 (29–34) · 8 (35–36) · 9 (37) · 10 (38–43) · 11 (44–50) · 12 (51–58) · 13 (59–67) ·
14 (68) · 15 (69) · 16 (70–73) · 17 (74–77) · 18 (78 · 2 berkas) · 19 (79–83) ·
20 (84–88) · 21 (89) · 22 (90–95) · 23 (96–102) · 24 (103–104) · 25 (105) · 26 (106) ·
27 (107–108) · 28 (109–114) · 29 (115–118) · **30a–30d (119 · 4 berkas)** · 31 (120–129) ·
32 (130–136) · 33 (137–142) · 34 (143–147) · 35 (148–150).

| Sesudah giliran | Pola “N hal” | Kata ulang | Panjang |
|---|---|---|---|
| 31 (ps 120–129) | 33 % | 33 % | 382 % |
| 32 (ps 130–136) | 31 % | 31 % | 392 % |
| 33 (ps 137–142) | 30 % | 30 % | 400 % |
| 34 (ps 143–147) | 28 % | 28 % | 410 % |
| 35 (ps 148–150) | ✅ **0 %** | **28 %** | **414 %** |

✅ **Dibuktikan** `cek-penguat.js 19` → **150 pasal cocok SEMUA** (p119=176 terpanjang ·
p78=72 · p89=52 · p18=50 · p117=2 terpendek · p150=6) · `19.1.1 → ADA` · `19.150.6 → ADA` ·
**berkas terdaftar ADA** · tidak ada kunci kembar · `19.json` tetap **2.461 ayat** (murni **ditimpa**).
✅ **Data ANodes dibuktikan memuat teks BARU:** sidik `-9138a153` → **`-0cbdb8de`** ·
teks `19.23.1` (“gembalaku”) · `19.119.105` (“pelita bagi kakinya”) · `19.150.6` (“segala yang bernafas”)
terbaca di `ANodes-1berkas.html` (13 kitab · 16.180 ayat · Mazmur **2.461** · versi **`v19Sep-q`**).
➕ **Uji baru (`tools/uji-cepat.js`):** **K47-14n** (Mazmur: “gembalaku” 23:1 · “pelita bagi” 119:105 ·
“segala yang bernafas” 150:6) · **K47-14o** (Mazmur tidak lagi bergaya RINCIAN) ·
**K47-14p** (panjang > 150 huruf/ayat). Semuanya **LULUS**.
🗂️ **39 berkas batch** (1.011,8 KB) diarsipkan ke
`bible/backup/komentar-batch-mazmur-tafsirulang/`.
📦 **Sidik data baru (13 kitab · 16.180 ayat):**
`13-16180-1:1533,2:1213,4:1288,5:959,9:810,10:695,18:1070,19:2461,23:1292,24:1364,26:1273,40:1071,42:1151-0cbdb8de`.

### ⚠️ PELAJARAN dari Mazmur (jangan diulang)

| # | Pelajaran |
|---|---|
| 1 | **Mazmur 119 = 176 ayat (TERPANJANG di Alkitab)** wajib dipecah **4 berkas** (`_batch-19-30a` 1–45 · `-30b` 46–90 · `-30c` 91–136 · `-30d` 137–176). **Mazmur 78 = 72 ayat** dipecah 2 (`-18a` 1–36 + `-18b` 37–72). |
| 2 | **Atribusi pengarang WAJIB tepat:** 42–49 · 84–85 · 87–88 = **bani Korah** → “Pemazmur” · 50 · 73–83 = **Asaf** → “Asaf menyatakan bahwa” · 90 = **Musa** → “Musa menyatakan bahwa” · 72 · 127 = **Salomo** · 119 tanpa nama. Salah nama = salah atribusi. |
| 3 | **`bersih-dan-dan.js` TIDAK pernah melaporkan “🧹 Dibersihkan”** sepanjang Mazmur (semua batch “✅ Bersih”) — berbeda dari Kejadian/Bilangan/Yesaya/Ulangan. Kalau suatu saat melapor, tetap periksa ayatnya. |
| 4 | **Rujukan silang yang menunjuk DIRI SENDIRI** (“Bandingkan Mazmur 73:12” pada ayat 73:15) = cacat → ganti rujukan lain. Kena banyak ayat: 19.71.13 · 19.73.15 · 19.74.23 · 19.80.3/19 · 19.89.29 · 19.109.x · 19.116.18 · 19.140.5 · 19.141.9 · 19.142.7. |
| 5 | **Cacat tulisan yang ketemu & diperbaiki:** `19.102.23` “menplacement”→“menempatkan” · `19.68.3` “menghasilkannya dua hal”→“menghasilkan dua hal” · `19.68.13` “berwarna emas berkilau”→“bersalut emas berkilau-kilauan” · `19.69.16` “menjawab dia”→“menjawabnya” · `19.75.x` “meniuplah”→“meniup” · `19.86.3` “kasihani diaku”→“kasihani aku”. |
| 6 | **Jangan menebak jumlah ayat** — selalu baca dari `alkitab-tb.json` (`d.kitab[18].pasal`). Contoh nyata: Mazmur **71 = 24 ayat** (rencana awal salah tulis). |

## ✅🎉 10 KITAB TAFSIR ULANG SELESAI — 13.604 AYAT (20 Sep 2026)

| # | Kitab | bookId | Ayat | pola “N hal” | ulang | panjang | selesai |
|---|---|---|---|---|---|---|---|
| 1 | Lukas | 42 | 1.151 | 100 → **0 %** | 97 → 21 % | 103 → 327 % | 19 Sep |
| 2 | Ayub | 18 | 1.070 | 100 → **0 %** | 98 → 28 % | 103 → 364 % | 19 Sep |
| 3 | Keluaran | 2 | 1.213 | 100 → **0 %** | 93 → 30 % | 100 → 309 % | 19 Sep |
| 4 | Ulangan | 5 | 959 | 100 → **0 %** | 93 → 26 % | 100 → 414 % | 19 Sep |
| 5 | Yesaya | 23 | 1.292 | 77 → **15 %** | 93 → 43 % | 105 → 320 % | 19 Sep |
| 6 | Yehezkiel | 26 | 1.273 | 49 → **0 %** | 92 → 27 % | 118 → 358 % | 20 Sep |
| 7 | Bilangan | 4 | 1.288 | 41 → **0 %** | 84 → 28 % | 123 → 519 % | 20 Sep |
| 8 | Kejadian | 1 | 1.533 | 23 → **0 %** | 79 → 18 % | 102 → 368 % | 20 Sep |
| 9 | Yeremia | 24 | 1.364 | 18 → **0 %** | 84 → 35 % | 117 → 253 % | 20 Sep |
| 10 | **Mazmur** | 19 | **2.461** | 13 → **0 %** | 70 → **28 %** | 123 → **414 %** | **20 Sep** |

⚠️ **MATIUS (0 % · ulang 46 % · 120 %) & 1 SAMUEL (0 % · ulang 33 % · 200 %) = PATOKAN — jangan diubah.**
⏭️ **BERIKUTNYA = kitab ke-15 = 2 RAJA-RAJA** (bookId **12** · 25 pasal) — kitab **BARU** ⇒ **3 langkah setup WAJIB**
(kerangka `data/komentar/12.json` · `DATA_FILES` di `tools/build-lab3.js` · `muatData('komentar-12')` + gabung di `lab3.html` ±baris 3235). **Gaya tetap TAFSIR.**

## 0a00b4. ✅ K45 — **KITAB KE-14 = 1 RAJA-RAJA TUNTAS (20 Sep 2026) · 22 pasal · 816 ayat · GAYA TAFSIR**

> Order Bapak: *“lanjut 1 raja-raja”* ⇒ **kitab BARU** (belum pernah ada) — **kitab ke-14** penguat,
> dan kitab **pertama** sesudah 10 kitab tafsir ulang selesai. **3 langkah setup** dijalani dulu.

| Hal | Sebelum | Sesudah |
|---|---|---|
| Berkas `data/komentar/11.json` | ❌ belum ada | ✅ **ada** (129,5 KB) |
| Cakupan 1 Raja-raja | 0 ayat | ✅ **pasal 1–22 = 816 ayat (100 %)** |
| `tools/build-lab3.js` | 13 kitab | ➕ `data/komentar/11.json` |
| `lab3.html` | 13 × `muatData` | ➕ `muatData('komentar-11', …)` + gabung `komentarData` |
| `android/lab3-offline.html` | 18,50 MB | **18,9 MB** |
| Gaya (`cek-gaya-penguat.js`) | — (kitab baru) | ✅ **pola “N hal” 0 %** · ulang **40 %** · panjang **309 %** |
| Total penguat | 16.180 ayat (13 kitab) | **16.996 ayat (14 kitab · ±55 % Alkitab)** |
| HP `ANodes-1berkas.html` | 18,64 MB | **18,9 MB** · penanda **`v19Sep-q` → `v19Sep-r`** |
| Data penguat ANodes | 6.824,8 KB · sidik `-0cbdb8de` | **7.198,4 KB** · sidik **`-c9eaa3cd`** ✅ BERUBAH |

**13 giliran:** 1 (1–2) · 2 (3–4) · 3 (5–6) · 4 (7) · 5 (8a · 1–35) · 6 (8b · 36–66) · 7 (9) ·
8 (10) · 9 (11–12) · 10 (13–14) · 11 (15–16) · 12 (17–18) · 13 (19–22).

✅ **Dibuktikan** `cek-penguat.js 11` → **22 pasal cocok SEMUA**
(**p8=66 terpanjang** · **p1=53** · p22=53 · p7=51 · p2=46 · p18=46 · **p5=18 terpendek** · p19=21) ·
`11.1.1 → ADA` · `11.22.53 → ADA` · **berkas terdaftar ADA** · tidak ada kunci kembar ·
`11.json` tetap **816 ayat**.
✅ **Data ANodes dibuktikan memuat teks BARU:** sidik `-0cbdb8de` → **`-c9eaa3cd`** ·
teks `11.3.9` (“hati yang faham menimbang”) · `11.17.1` (“embun atau hujan”) · `11.18.38`
(“api TUHAN”) · `11.19.18` (“tujuh ribu”) · `11.22.53` (“beribadah kepada Baal”) terbaca di
`ANodes-1berkas.html`.
➕ **Uji baru (`tools/uji-cepat.js`):** **K47-14q** (1 Raja-raja baru) · **K47-14r** (tidak lagi bergaya RINCIAN) ·
**K47-14s** (panjang > 150 huruf/ayat). Juga diperbarui **K47-08** (13→14 kitab) · **K47-09** (16.180→16.996) ·
**K47-10** (+`PM.kitabAda(11)`) · **K47-11** (+`PM.jumlahAyat(11) === 816`) · **K47-18** (`options.length === 14`).
🗂️ **23 berkas batch** (384,2 KB) diarsipkan ke
`bible/backup/komentar-batch-1raja-raja/`.
📦 **Sidik data baru (14 kitab · 16.996 ayat):**
`14-16996-1:1533,2:1213,4:1288,5:959,9:810,10:695,11:816,18:1070,19:2461,23:1292,24:1364,26:1273,40:1071,42:1151-c9eaa3cd`.

### ⚠️ PELAJARAN dari 1 Raja-raja (jangan diulang)

| # | Pelajaran |
|---|---|
| 1 | **Pasal panjang wajib dipecah:** **1 Raja-raja 8 = 66 ayat** (TERPANJANG) ⇒ `_batch-11-8a.json` (1–35) + `_batch-11-8b.json` (36–66) = 35+31=66 ✅. |
| 2 | **`bersih-dan-dan.js` memakan kata `dan` yang SAH di `11.2.8`** (laporan “🧹 Dibersihkan: 2 perbaikan”) ⇒ ayat ditulis ulang untuk memulihkan struktur kalimat. **Setiap laporan “🧹 Dibersihkan” WAJIB diperiksa.** |
| 3 | **Cacat tulisan yang ketemu & diperbaiki sebelum gabung:** `11.1.14` “menukik menyokong”→“dan menyokong” · `11.2.17` “Bicarkanlah”→“supaya dibicarakan” · `11.2.40` “melanai”→“memasang pelana” · `11.2.44` “yang kuperbuat”→“yang kauperbuat” · `11.5.18` “bagunan”→“bangunan” · `11.10.27` “Luk 12:15”→“Lukas 12:15” · `11.12.31` “mengubahtatanan”→“mengubah tatanan” · `11.15.15` “dahulumenunggu”→“dahulu menunggu” · `11.16.1` “jala kehancurannya”→“jalannya sendiri menuju kehancuran” · `11.22.44` “pemerintahaannya”→“pemerintahannya” · `11.17.13` “daripadaNya”→“daripadanya” · `11.13.34` baris baru liar di nilai JSON. |
| 4 | **Nama kitab di rujukan silang wajib LENGKAP** (“Lukas”, bukan “Luk”) dan nama ALLAH pakai huruf besar semua (“ALLAH”). |
| 5 | **Atribusi kitab dalam kalimat jangan salah** — 1 Raja-raja bukan “Kitab Tawarikh”; pakai “penulis kitab ini” bila ragu. |

## 0a00b5. ✅ K45 — **KITAB BARU PERTENGAHAN (20 Sep 2026): 2 Raja-raja s/d Ester · AMSAL · PENGKHOTBAH**

> Sesudah 10 kitab tafsir ulang + 1 Raja-raja selesai, kitab **BARU** berikutnya dikerjakan
> berurutan sampai **kitab ke-22**. Semua pakai **3 langkah setup** (kerangka `NN.json` dengan
> `meta` · `DATA_FILES` `tools/build-lab3.js` · `muatData('komentar-NN')` + gabung di `lab3.html`)
> dan **gaya TAFSIR**.

| # | Kitab | bookId | Pasal | Ayat | Berkas | pola | ulang | panjang |
|---|---|---|---|---|---|---|---|---|
| 15 | 2 Raja-raja | 12 | 25 | **719** | `12.json` | 0 % | 29 % | 276 % |
| 16 | 1 Tawarikh | 13 | 29 | **942** | `13.json` | 0 % | 29 % | 458 % |
| 17 | 2 Tawarikh | 14 | 36 | **822** | `14.json` | 0 % | 38 % | 298 % |
| 18 | Ezra | 15 | 10 | **280** | `15.json` | 0 % | 35 % | 415 % |
| 19 | Nehemia | 16 | 13 | **406** | `16.json` **178,5 KB** | 0 % | 34 % | 432 % |
| 20 | Ester | 17 | 10 | **167** | `17.json` **81,6 KB** | 0 % | 42 % | 278 % |
| 21 | **AMSAL** | **20** | **31** | **915** | `20.json` **343,2 KB** | 0 % | 33 % | **398 %** |
| 22 | **PENGKHOTBAH** | **21** | **12** | **222** | `21.json` **94,5 KB** | 0 % | 37 % | 325 % |

**Keadaan 20 Sep 2026:** **22 kitab · 21.469 ayat** · `penguat.js` **9.095,7 KB** ·
sidik **`22-21469-…-d25e2a80`** · penanda **`v19Sep-z`** · HP **20,89 MB** ·
build `lab3-offline.html` **20,78 MB** · uji blok **K47: 275 uji, 0 gagal**.
🗂️ Berkas batch diarsipkan per kitab ke `bible/backup/komentar-batch-<kitab>/`.

### 🆕 Cacat tulisan yang SUDAH terbukti (jangan diulang)

| # | Cacat | Kitab yang terkena | Cara memperbaiki |
|---|---|---|---|
| 1 | **“sehingga” DUA KALI dalam satu kalimat** — “…sebab A sehingga B, sehingga kita perlu C…” | **Pengkhotbah 24 ayat** (terbanyak) | buang “sehingga” pertama atau ganti dengan **“, dan”** |
| 2 | **`bersih-dan-dan.js` memakan kata `dan` SAH karena kata berakhiran `-dan`** — “teladan” + “dan” | **Amsal `20.16.29`** | ubah susunan kalimat (pakai “serta” / koma) |
| 3 | **Kata kunci uji salah tebak** — harus dibaca dari data asli | 2 Tawarikh · Ester | `node -e "const d=require('./data/komentar/NN.json').ayat; console.log(d['NN.p.a'].includes('…'))"` |

**Pemeriksa “sehingga” ganda (salin tempel):**
```
node -e "const d=require('./data/komentar/NN.json').ayat; let s=[]; for(const k in d){const t=d[k]; const i=t.indexOf('Pelajarannya'); const c=i>=0?t.slice(i):''; if((c.match(/sehingga/g)||[]).length>1)s.push(k);} console.log(s.length,s.join(','));"
```
⚠️ Kalau ayat **sudah digabung** (berkas batch sudah diarsipkan), perbaiki **langsung di `NN.json`**,
lalu jalankan **`bersih-dan-dan.js`** + **`build-lab3.js`** lagi.

### ⏭️ Langkah penutup kitab (urut — jangan dibalik)

1. `node tools/cek-penguat.js <bookId>` → buktikan semua pasal cocok
2. `node tools/build-lab3.js` → bundel ke `android/lab3-offline.html`
3. `node tools/siapkan-data-penguat.js` (ANodes) → **sidik WAJIB berubah**
4. Naikkan **penanda versi** `plugin/penguat/tampilan.js`
5. `node tools/siapkan-dokumen.js`
6. `node tools/buat-1-berkas.js` (**SEKALI**)
7. Tambah uji **K47** + perbarui angka blok **K47-08/09/10/11/18**
8. Arsipkan berkas batch ke `bible/backup/komentar-batch-<kitab>/`
9. Perbarui **dokumen** (ANodes 5 + `bible/{prompt,agents,CHANGELOG}.md`)
10. Verifikasi di **Chrome nyata** (`ANodes-1berkas.html`)

### ⏭️ Berikutnya = **K45 i** — SISTEM plugin penguat **yang menempel di catatan**

✅ **Seluruh 66 kitab sudah punya penguat** (31.102 ayat · 100 %) ⇒ ❌ **tidak ada kitab kosong lagi**.
Tidak perlu 3 langkah setup lagi kecuali nanti ada **kitab yang disunting**.
❌ bukan halaman mandiri **K47** yang sudah ada.

⚠️ Jumlah ayat **jangan ditebak** → pakai `node -e "const d=require('./data/alkitab-tb.json'); const k=d.kitab[21]; console.log(k.pasal.map(p=>p.no+'='+p.ayat.length).join(' · '));"`
⚠️ Jumlah ayat **jangan ditebak** → pakai `node -e "const d=require('./data/alkitab-tb.json'); const k=d.kitab[21]; console.log(k.pasal.map(p=>p.no+'='+p.ayat.length).join(' · '));"`

## 0a00b6. 🐞 K49 (20 Sep 2026) — **BERKAS `.md` YANG ISINYA HTML TAMPIL JADI KODE**

> Laporan Bapak: *“saya buka file .md di hp menggunakan ANodes-1berkas hasilnya ada script html
> terlihat tapi buka di PC bagus rapih.”*

**Sebabnya (diperiksa di Chrome nyata, ❌ bukan diduga):** berkas
`cat/Pengantar Sejarah Alkitab- Bagaimana Firman Menjadi Tulisan.md` itu **isinya HTML**, **bukan markdown**.
Terukur: **110 dari 131 baris (84 %) dimulai tag** · 23× `&nbsp;` · tag `b/i/p/ul/ol/li/h2/h3/br/hr/span`.
`keHtmlImpor()` menganggapnya markdown → `aman()` men-escape `<` jadi `&lt;` ⇒ **tag TAMPIL SEBAGAI TULISAN**.

⚠️ **Hasilnya SEBENARNYA SAMA di HP & PC** — bedanya hanya **KEADAAN CATATAN**
(di HP catatan sudah berisi tag mentah dari percobaan sebelumnya). Sudah dibuktikan:
panjang hasil & rasio tag **sama persis** di kedua tempat.

### 🔧 Perbaikan (`js/editor.js`) — 3 bagian (❌ jangan dihapus)

| Fungsi | Tugas |
|---|---|
| **`isiHtml(teks)`** | pengenal **hati-hati**: (a) SEMUA baris mulai tag **+** ada tag penutup (boleh pendek), **ATAU** (b) ≥5 baris & ≥35 % mulai tag. Blok kode ```` ``` ```` **selalu dikecualikan**. |
| **`htmlKeMarkdownImpor(html)`** | HTML → markdown lewat penelusuran **TERTULIS** — beda dari `htmlKeMarkdown()` (mode 📖 Rapi) yang **hanya membaca anak langsung**; berkas impor bisa punya `<p>` di dalam `<blockquote>`/`<div>`. Membuang `<script>/<style>/<iframe>/<form>/<input>/<button>`. |
| **`gantiTandaGaris(tmp)`** / **`rapikanTandaGarisHtml(html)`** | pengganti penanda `%%ANODES_GARIS%%` → `span.naskah-garis` — dipakai **kedua** jalur (TEMPEL via `hiaskanNaskah` **dan** IMPOR via `keHtmlImpor`) |

**`keHtmlImpor()` kini:** (0) kalau `isiHtml` → ubah dulu ke markdown, lalu ulangi; (1) pengolah [Doc];
(2) pengolah sederhana; (3) **selalu** `rapikanTandaGarisHtml()`. Pengait **paste** juga memanggil jalur HTML.

### 🐞 BUG NYATA IKUT KETEMU (dari uji K49-14)

Penanda sementara `%%ANODES_GARIS%%` **bocor ke tampilan** saat **IMPOR BERKAS** —
sebab `hiaskanNaskah()` (yang mengganti penanda itu) **hanya dipanggil jalur TEMPEL**.
⇒ diperbaiki dengan `gantiTandaGaris()` + `rapikanTandaGarisHtml()`.

### ✅ Hasil terukur (berkas Bapak)

| Ukuran | Sebelum | Sesudah |
|---|---|---|
| Tag tampil sebagai tulisan (`&lt;`) | ❌ ADA | ✅ **TIDAK ADA** |
| `&nbsp;` mentah | ❌ 23× | ✅ hilang |
| Judul · paragraf · daftar | 0 · 1 raksasa · 0 | ✅ **12 · 24 · 48** |
| Tebal & miring | ❌ hilang | ✅ **terpelihara** |

**⚠️ Regresi dijaga 5 uji** (K49-10…K49-14): markdown biasa · markdown yang MENYEBUT tag di kalimat ·
blok kode ```` ``` ```` berisi HTML · teks pendek · baris tulis `____` — **semuanya tetap seperti dulu**.

**Uji:** **K49-01…K49-15** (15 baru) → **290 uji, 0 gagal** · penanda versi **`v19Sep-aa`** ·
 💾 backup `backups/k49-impor-html-20260920-222440/`.

### ✅ DIKONFIRMASI BAPAK (20 Sep 2026): *“ok sudah benar”*

- Berkas `cat/Pengantar Sejarah Alkitab- Bagaimana Firman Menjadi Tulisan.md` diimpor lewat
  **File → ⤒ Impor…** → tampil **rapi**, dan **tetap rapi** sesudah disimpan + dibuka ulang
  (diuji: 16 judul · 24 paragraf · 48 daftar · 46 tebal · tanpa penanda bocor).
- ⚠️ **PELAJARAN BAHASA TOMBOL:** Bapak menyebut *“lewat open”* padahal maksudnya **menu File**.
  Tombol **📂 Open** di menu File itu **menampilkan panel daftar catatan**, ❌ **bukan** pembuka berkas.
  Berkas `.md`/`.txt` dibuka lewat **⤒ Impor…**. Kalau Bapak menyebut sebuah tombol,
  **periksa dulu apa fungsi tombol itu di kode** — jangan langsung percaya namanya.
- ⚠️ **Catatan LAMA yang isinya masih tag mentah TIDAK memperbaiki diri sendiri** →
  harus **diimpor ulang** (File → ⤒ Impor… → berkas yang sama → **OK** = ganti isi).

## 0a00b8. 🎉🎉 K45 SELESAI TOTAL (21 Sep 2026) — **66 KITAB · 31.102 AYAT = 100 % ALKITAB**

> Order Bapak: *“lanjut ke perjanjian baru sampai selesai.. saya akan keluar dengan anjing lagi..”*
> ⇒ **seluruh Perjanjian Baru** (Matius s/d Wahyu) diselesaikan **sampai tuntas** — dan dengan itu
> **SELURUH 66 KITAB ALKITAB sudah punya penguat**. ❌ **tidak ada lagi kitab yang kosong.**

### 📊 Keadaan akhir (angka terukur dari `meta` berkas data)

| Hal | Angka |
|---|---|
| Kitab tuntas | **66 dari 66 (100 %)** |
| Ayat penguat | **31.102 dari 31.102 ayat Alkitab (100 %)** |
| Berkas data penguat | `plugin/penguat/data/penguat.js` **12.691,7 KB** |
| Sidik data | **`66-31102-1:1533,…,66:404-11c3e3e5`** (`dibangun 2026-09-21`) |
| HP `ANodes-1berkas.html` | **24,44 MB** |
| Penanda versi | penguat **`v21Sep-b`** · kamus **`v21Sep-a`** |

### 📖 11 kitab penutup (sesi 21 Sep 2026) — semuanya **kitab BARU** ⇒ **3 langkah setup**

| Kitab | bookId | Pasal | Ayat | Berkas |
|---|---|---|---|---|
| Titus | 56 | 3 | **46** | `56.json` |
| Filemon | 57 | 1 | **25** | `57.json` |
| Ibrani | 58 | 13 | **303** | `58.json` |
| Yakobus | 59 | 5 | **108** | `59.json` |
| 1 Petrus | 60 | 5 | **105** | `60.json` |
| 2 Petrus | 61 | 3 | **61** | `61.json` |
| 1 Yohanes | 62 | 5 | **105** | `62.json` |
| 2 Yohanes | 63 | 1 | **13** | `63.json` |
| 3 Yohanes | 64 | 1 | **14** | `64.json` |
| Yudas | 65 | 1 | **25** | `65.json` |
| **Wahyu** | 66 | 22 | **404** | `66.json` |

### 📖 Kitab PB lama yang juga diselesaikan 21 Sep 2026 (kitab BARU)

| Kitab | bookId | Ayat | | Kitab | bookId | Ayat |
|---|---|---|---|---|---|---|
| Matius | 40 | **1.071** | | Efesus | 49 | **155** |
| Markus | 41 | **678** | | Filipi | 50 | **104** |
| Lukas | 42 | **1.151** | | Kolose | 51 | **95** |
| Yohanes | 43 | **879** | | 1 Tesalonika | 52 | **89** |
| Kisah Para Rasul | 44 | **1.007** | | 2 Tesalonika | 53 | **47** |
| Roma | 45 | **433** | | 1 Timotius | 54 | **113** |
| 1 Korintus | 46 | **437** | | 2 Timotius | 55 | **83** |
| 2 Korintus | 47 | **257** | | | | |
| Galatia | 48 | **149** | | | | |

### ⚙️ Langkah penutup yang sudah dijalani (urut)

1. `node tools/tambah-komentar.js <batch>` (tiap giliran, dari `c:\data\bible`)
2. `node tools/bersih-dan-dan.js <batch>` + `node tools/cek-hitung-hal.js <batch>` (WAJIB sebelum gabung)
3. `node tools/build-lab3.js`
4. `node tools/cek-penguat.js <bookId>` → **bukti per pasal cocok**
5. `node tools/siapkan-data-penguat.js` → **66 kitab · 31.102 ayat · sidik berubah** ✅
6. `node tools/siapkan-dokumen.js` → `node tools/buat-1-berkas.js` (**SEKALI**) → **24,44 MB**
7. Naikkan penanda versi penguat → **`v21Sep-b`**
8. Arsipkan berkas batch → `bible/backup/komentar-batch-perjanjian-baru/` (112 berkas)
   + `bible/backup/komentar-batch-39-kitab-pl-lain/` (32 berkas sisa) ⇒ **`data/komentar/` bersih (0 berkas `_batch-*`)**
9. Uji blok **K47** diperbarui untuk **66 kitab · 31.102 ayat** + 7 uji baru (**K47-36…K47-42**)

### ✅ Bukti

- `ANodesPenguat.daftarKitab().length` = **66** · `ANodesPenguat.jumlahAyat(66)` = **404** (Wahyu)
- Teks **`66.22.21`** (Wahyu 22:21) terbaca di `ANodes-1berkas.html`
- Penanda **`v21Sep-b`** (penguat) & **`v21Sep-a`** (kamus) ada di berkas HP
- ⚠️ **Uji K47-08/09/10/11/18** dulu menyebut “14 kitab · 16.996 ayat” → kini **66 kitab · 31.102 ayat**

---

## 0a00bc. 📜 K54 — **PENGUAT DITEMPATKAN PADA ALKITAB** (jejak rencana 21 Sep 2026)

> ⚠️ **Bagian ini hanya JEJAK RENCANA** — pekerjaannya **SUDAH SELESAI 22 Sep 2026**
> (lihat **0a00bd** di atas). Disimpan supaya keputusan Bapak tidak hilang.

> 💬 Bapak 21 Sep 2026: *“penguat ditempatkan pada alkitab.. apakah arahan singkat ini dipahami ?
> jangan diproses dulu.. saya mau pastikan gambaran km sudah sama”*

### ✅ JAWABAN BAPAK (3 pertanyaan saya) — INI YANG DIPAKAI

| # | Pertanyaan saya | Jawaban Bapak |
|---|---|---|
| **1** | Tampil otomatis atau pakai tombol? | ✅ **(b) TOMBOL KECIL per ayat** — diklik baru terbuka · **“semua dan klik lagi tertutup untuk semua”** |
| **2** | Kalau pasal itu belum punya penguat? | ✅ **“ya tidak ada tombol penguat.. sejauh saya perhatikan selalu ada”** ⇒ tombol **hanya muncul** di ayat yang punya penguat |
| **3** | Halaman 🖊 Pembaca Penguat (K47)? | ✅ **“seperti penjelasan no.1”** ⇒ tetap ada seperti sekarang |

### 📐 BENTUK YANG DIMINTA

```text
HALAMAN BACA ALKITAB — Yosua 1
 8  Janganlah engkau lupa memperkatakan kitab Taurat ini, …
    [ 🖊 penguat ]              ← TOMBOL KECIL (belum dibuka)
         │ diklik
         ▼
    ┌──────────────────────────────┐
    │ 🖊 … isi penguat ayat 8 …     │  ← kotak krem + garis cokelat
    └──────────────────────────────┘
         │ tekan tombol LAGI (atau tombol ayat lain)
         ▼
    SEMUA kotak penguat TERTUTUP
```

### ⚙️ RENCANA TEKNIS (❌ tanpa mesin baru)

| Hal | Pelaksanaan |
|---|---|
| Sambungan | **`tambahPenghias()` / `jalankanPenghias()`** milik halaman baca — **SUDAH ADA** (dipakai 🔗 Ayat Terkait & 📚 Kamus) |
| Tombol per ayat | disisipkan di baris `.ayat-baca`, hanya untuk ayat yang **ada** penguatnya (`ANodesPenguat.komentarPasal`) |
| Kotak penguat | gaya **SAMA** dengan halaman penguat: `.pg-komentar` (krem `#faf6ec` + garis cokelat `#b07d2b`) |
| Tutup semua | satu penanda keadaan — tombol mana pun saat ada yang terbuka ⇒ **semua** kotak dibuang |
| Aman | ❌ tidak mengubah catatan · plugin dilepas ⇒ semua tombol & kotak ikut hilang |
| Berkas | `plugin/penguat/tampilan.js` (+`hiasAyatBaca()`) · `css/app.css` · `tools/uji-cepat.js` (**K54-01…**) |

**Bukti uji nanti:** Yosua 1 → tombol `🖊` di ayat yang punya penguat → klik ayat 8 ⇒ kotak terbuka ·
klik tombol ayat lain ⇒ **SEMUA tertutup**.

⏭️ **DIPROSES & SELESAI 22 Sep 2026** (papan **B urut 1**) — lihat **0a00bd** di atas.

---

## 0a00bb. K51 butir c+d SELESAI (21 Sep 2026) — BLOK ISTILAH + `+ Istilah` ke CATATAN

> Bapak 21 Sep 2026: *"**metode sama seperti ayat terkait .. kebawah terus**.. dengan
> **head "suci;kudus"** dan **disimpan bisa dipaste ke catatan**"*

### Cara kerjanya (pola SAMA dengan 🌿 Ayat Terkait — tanpa mesin baru)

```text
klik [Yakub]        -> KOLOM keterangan (pratinjau, level 1)
  [ tombol centang ] -> keterangan jadi BLOK TETAP ("Yakub, Tingkat 1")
  dari DALAM blok    -> klik [Israel] -> kolom level 2 -> centang -> BLOK ke-2
  [ + Istilah ]      -> kirim ke CATATAN (jalur K40: terimaPaket/tempelPaket)
```

### Hasil terukur (Chrome nyata)

| Hal | Bukti |
|---|---|
| Bilah `+ Istilah` | ada di halaman arti (uji **K53-02**) |
| Tombol centang | tiap kolom istilah punya `✓ pilih` (uji **K53-03**) |
| Blok tetap | `✓ Yakub` Tingkat 1 - isi 352 huruf - kolom diganti blok, tidak dobel (uji **K53-04/05**) |
| Rantai diteruskan | klik chip di dalam blok -> kolom **level 2** (uji **K53-06/07**) |
| Blok menumpuk | tingkat `1,2` - blok level 1 TIDAK terhapus (uji **K53-07b/07c**) |
| Kepala (head) | baris pertama = istilah utama **"Ibrani"** - 3 baris (uji **K53-08**) |
| Kirim ke catatan | kamus tertutup - catatan tampil - bar paket `Ibrani` (uji **K53-10/11**) |
| Tempel | **847 huruf** masuk ke catatan - catatan lama TIDAK hilang (uji **K53-12/12b**) |
| **Uji** | **388 uji, 0 gagal** - **K53-01...K53-13** (16 uji) |
| Penanda versi | kamus **`v21Sep-f` -> `v21Sep-g`** |
| HP | `ANodes-1berkas.html` **25,12 MB** |
| Backup | `backups/k51-blok-istilah-20260921/` |

### CACAT NYATA yang ketemu saat menguji (jangan diulang)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | **Turunan ikut terhapus saat `✓ pilih`** | memilih level 1 menghapus kolom level 2 yang baru dibuka -> blok berlevel **tidak pernah bisa disusun** | `pilihKolom()` **hanya** mengganti level itu; turunan dibuang di `tampilkanKeteranganIstilah()` (saat KEPALA diganti) |
| 2 | **Rantai tak bisa diteruskan dari blok** | blok hanya berisi teks — tidak ada chip lanjutan | blok kini memuat chip "istilah lain di keterangan ini" (**K53-06**) |
| 3 | **`levelDariChip()` tidak mengenal `.kamus-blok`** | chip di dalam blok terbaca level 1 (harusnya level blok + 1) | ditambah cabang `.kamus-blok` (**K53-07**) |

### Berkas

`plugin/kamus/tampilan.js` (`pilihKolom` - `pastikanWadahBlok` - `teksKeterangan` -
`istilahDalamTeks` - `susunTeksIstilah` - `kirimIstilahKeCatatan` - `pasangBilahKirim` -
`segarkanKirimIstilah`) - `css/app.css` (`.kamus-pilih` - `.kamus-blok*` - `.kamus-kirim-*`) -
`tools/uji-cepat.js` (**K53-01...K53-13**).

⏭️ **K51 kini TUNTAS (a+b+c+d).**

---

## 0a00ba. K52 SELESAI (21 Sep 2026) — **TAUTAN ISTILAH DI HALAMAN BACA & PENGUAT**

> Laporan Bapak: *"misalkan Yos 1:8 di isi ayat ada kata taurat <- kamus istilah sudah ada link
> tapi di klik tidak fungsi.. **1.** apakah semua alkitab bila ada kata istilah apakah ada
> linknya .. termasuk penguat · **2.** jika klik link taurat <- **pindah halaman** tadi istilah
> sama cara kerjanya"*

### TEMUAN (diperiksa langsung di Chrome, bukan dugaan)

| Hal | Keadaan SEBELUM |
|---|---|
| Penandaan istilah di `#baca-isi` | sudah jalan — 13 tanda, termasuk **"Taurat" di Yos 1:8** |
| **Klik tanda itu** | **MATI** — pengait klik hanya dipasang di **`#editor`**; `#baca-isi` & `#pg-isi` tidak punya |
| Chip "Istilah di pasal ini" | belum bisa diklik |
| Halaman Pembaca Penguat | **0 link** — teks ditulis `textContent` (teks biasa) |

PELAJARAN: "sudah ada tanda" != "sudah bisa diklik". Tanda hanya **gaya**; yang membuat hidup
adalah **pengait klik** — dan itu dipasang per-wadah. Selalu uji **KLIK NYATA**.

### JAWABAN BAPAK (3 pertanyaan saya)

| # | Jawaban |
|---|---|
| 1 | Halaman penguat: **teks AYAT *dan* teks PENGUAT** diberi link |
| 2 | Sesudah klik -> tombol rumah **balik ke AYAT di halaman baca + DISOROT KUNING** |
| 3 | Chip "Istilah di pasal ini" **dibuat bisa diklik** |

### Hasil terukur (Chrome nyata)

| Hal | Bukti |
|---|---|
| Klik "Taurat" Yos 1:8 | halaman istilah terbuka (**448 huruf**) · judul **Taurat** (uji **K52-05/05b**) |
| Tombol rumah | berubah jadi **"kembali ke bacaan"** (uji **K52-06**) |
| Kembali + sorot | balik ke **Yos 1:8** · kata **"Taurat"** disorot **kuning** `rgb(255,243,205)` (uji **K52-07/07b/07c**) |
| Chip istilah | **4 chip** — diklik -> istilah terbuka (uji **K52-08**) |
| Halaman penguat | **45 tanda** — ada di **teks ayat** (`.pg-teks`) **dan** **teks penguat** (`.pg-komentar`) (uji **K52-10/10b/10c**) |
| Rumah dari penguat | label **"kembali ke penguat"** · balik + kata **"Ibrani"** disorot (uji **K52-11/11b/12**) |
| **Uji** | **372 uji, 0 gagal** — **K52-01...K52-12** (18 uji) |
| Penanda versi | kamus **`v21Sep-e` -> `v21Sep-f`** · penguat **`v21Sep-b` -> `v21Sep-c`** |
| HP | `ANodes-1berkas.html` **25,10 MB** |
| Backup | `backups/k52-link-baca-penguat-20260921/` |

### CACAT NYATA yang ketemu saat menguji (jangan diulang)

| # | Cacat | Akibat | Perbaikan |
|---|---|---|---|
| 1 | **`ingatAsal(null)` bikin `TypeError`** — membaca `textContent` dari `null` | klik istilah di halaman baca **tidak berbuat apa-apa** walau pengait sudah ada | penjaga di awal: `if (!elemenLink) { asal = null; return; }` |

Cacat ini **hanya ketemu karena diuji dengan KLIK NYATA + pendengar `window.onerror`** —
pemanggilan fungsi langsung dari Console tidak menampakkannya.

### Cara kerjanya (jangan diubah tanpa alasan)

1. **Satu pengait generik** `pasangKaitHalaman(wadah, jenis)` — delegasi pada wadah,
   jadi tetap hidup walau tanda dibongkar-pasang berkali-kali.
2. `jenis` = `baca` (`#baca-isi`) atau `penguat` (`#pg-isi`).
3. **Halaman asal diingat** di `asalHalaman` -> `ingatAsalHalaman()` (cari lewat
   **nomor urut** dulu, baru teks) -> `kembaliKeHalamanAsal()` **memunculkan lagi**
   halaman itu (WAJIB: `bukaHalaman()` menyembunyikan SEMUA `body > .app`) + sorot kuning 4 detik.
4. **Halaman penguat kini punya sambungan resmi** `tambahPenghias()` / `jalankanPenghias()`
   — pola **SAMA** dengan plugin Alkitab. Tidak ada mesin baru.
5. `bukaIstilah(nama, { dariHalaman:{span,jenis} })` — opsi baru; `pertahankanAsal`
   dipakai tombol riwayat (undo istilah) & `pulihDariAlkitab()` (tombol buku) supaya
   halaman asal tidak hilang di tengah jalan.
6. Tanda dibersihkan dari **3 wadah**: `#editor` · `#baca-isi` · `#pg-isi`.

Sisa K51: butir **c** (blok tersendiri + tombol centang) · **d** (simpan + paste ke catatan — jalur **K40**).

---
## 0a00b9. 📚 K51 SELESAI butir a+b (21 Sep 2026) — **KOLOM ISTILAH BERLEVEL (kolom baru di bawah)**

> Permintaan Bapak: *“misal link suci ← klik → tampil seperti pasted image · jika ayat yg berhubungan
> misal kel 28:36 ← klik muncul kolom dibawah isi ayat kel 28:36 · ide ini juga berlaku pada kamus
> istilah … [Yehuwa][Ibrani][Kristen] klik … muncul bergantian pada kolom yg sama”*

### ✅ JAWABAN BAPAK 1–7 (21 Sep 2026) — INI YANG WAJIB DIPAKAI

| # | Jawaban Bapak |
|---|---|
| **1** | ✅ **B. DUA KOLOM TERPISAH** — *“kolom ayat no.1 dan kolom no.2 istilah”* |
| **2** | ✅ Judul/head **tetap** — *“kudus;suci itu **“head”** harus ada”* |
| **3** | ❌ kotak tanggal/jam & kotak ➤ **bukan bagian revisi** — sudah diperiksa di browser: **TIDAK ADA** di ANodes (`index.html` hanya 🏠 · ↩ · judul · 📋 Daftar · 🔍 Cari · kotak cari). Kemungkinan dari keyboard/browser HP |
| **4** | ✅ *“**metode sama seperti ayat terkait .. kebawah terus**.. dengan head “suci;kudus” dan **disimpan bisa dipaste ke catatan**”* ⇒ butir **c–d** |
| **5** | ✅ 📋 Daftar & 🔍 Cari **tetap** |
| **6** | ✅ [full] **tetap** |
| **7** | ✅ **Garis putus-putus tetap** — *“supaya user tau bisa diklik”* ❌ jangan diubah/ditawarkan cara lain |

### 🔴🔴 REVISI BAPAK (21 Sep 2026) — versi PERTAMA **SALAH** (menimpa, seharusnya menumpuk)

> *“masih ada bagian yg kurang tepat.. contoh **penulis;Ahli Taurat** ada 2 istilah -> Ibrani dan
> ahli taurat -> klik Ibrani -> ada 4 istilah didalam ibrani: Yakub Aram Kristus Murid <- klik Yakub
> **sekarang menimpa dikolom Ibrani seharusnya kolom baru dibawahnya** dan seterusnya sama dengan
> ayat .. jadi ada 2 kata istilah dengan **level 0=head level 1-> ibrani Level2= yakub · perlevel per
> kolom · sama dengan ayat** .. jadi **ditimpa pada level yg sama** konsepnya”*

```
LEVEL 0 = head  "Ibrani"
  └─ LEVEL 1  [Yakub]  → kolom Yakub
       └─ LEVEL 2  [Israel] → kolom Israel   ← DI BAWAH, ❌ bukan menimpa
            └─ LEVEL 3  … terus ke bawah
  klik [Aram] (level 1) → menimpa kolom LEVEL 1 saja
```

### 🔧 Fungsi baru di `plugin/kamus/tampilan.js`

| Fungsi | Tugas |
|---|---|
| **`buatKolomIstilah(nama)`** | membuat **isi** satu kolom keterangan (judul · arti · istilah lain · chip ayat) |
| **`tampilKeteranganIstilah(nama, chip, level)`** | menyisipkan kolom di **level** tertentu (timpa hanya kalau level sama) |
| **`buangKolomDari(tunas, level)`** | membuang kolom level **≥ n** saja — level di atasnya **tetap** |
| **`levelDariChip(el)`** | menghitung level dari posisi chip: di dalam kolom level n ⇒ **n + 1** |
| **`#kamus-istilah-tunas`** | wadah kolom bertumpuk (❌ bukan 1 kolom) |
| 🐞 **kait klik `span.kamus-ist-link`** | **tautan di dalam keterangan DULU MATI** — sekarang buka kolom baru |

### 🔴 REVISI BAPAK ke-2 (21 Sep 2026) — KOLOM JANGAN DIKECILKAN

> *“hanya revisi kolom baru **jangan dikecilkan**.. saya tau tujuan untuk menandakan turunan..
> tapi jika ditampil di HP jadi kecil ruang tulisannya apalagi saya besarkan size font..
> jadi **ukuran kolom tetap diukuran pas layar**.. **boleh beri tanda saja**”*

⇒ ❌ **JANGAN pakai `margin-left`/indent untuk menandai turunan** — itu mengecilkan kolom.
✅ **Kolom SELALU selebar layar** · turunan ditandai **BADGE “Tingkat n”** (`.kamus-level-tanda`)
+ garis kiri makin gelap.

### 🔴 REVISI BAPAK ke-3 (21 Sep 2026) — GARIS VERTIKAL HIJAU DIHAPUS

> *“jika garis vertikal warna hijau di hilangkan, bisa lebih lebar..”*

⇒ ❌ **`border-left` tebal (garis hijau) DIHAPUS** — garis itu memakan ruang tulis di kiri.
✅ Sekarang **`border: 1px solid #b7dcc4`** (keempat sisi sama tipis) · penanda turunan
**hanya BADGE “Tingkat n”** (tidak lagi memakai warna garis kiri).
```css
.kamus-istilah-kolom {
  /* ❌ TANPA border-left tebal (garis hijau) — dihapus supaya ruang tulis lebih lebar */
  border: 1px solid #b7dcc4; border-radius: 8px; background: #f5fbf6;
  padding: calc(9px * var(--skala)) calc(10px * var(--skala));
}
```

### ✅ Hasil terukur (Chrome nyata)

| Hal | Bukti |
|---|---|
| Tunas terpisah dari kolom ayat | `#kamus-istilah-tunas` ≠ `#kamus-ayat-kolom` (uji **K51-02**) |
| Klik istilah → kolom L1 | **254 huruf** · judul halaman **TETAP** (uji **K51-06/07/08**) |
| **MENUMPUK** | klik di dalam L1 → **kolom L2** · **L1 TETAP** (uji **K51-11/11b/11c**) |
| **TIMPA level sama** | klik lain di L1 → tetap 1 kolom · klik lain di L2 → timpa L2 saja (uji **K51-10/12**) |
| **KOLOM SELEBAR LAYAR** | lv1 = lv2 = wadah (**354px** PC · **306px** layar 420px) · `margin-left: 0` (uji **K51-15/15b**) |
| **BADGE tingkat** | “Tingkat 1” · “Tingkat 2” di kepala kolom (uji **K51-16**) |
| **TANPA garis hijau kiri** | `border-left = border-right = 0.8px` (uji **K51-17**) · lebar isi **304px** (uji **K51-17b**) |
| **Bukti nyata** | `Ibrani → Yakub (L1) → Israel (L2) → Yakub (L3)` — **3 kolom menumpuk** |
| Kolom ayat tidak rusak | klik chip ayat → **243 huruf** (uji **K51-14**) |
| Head & tombol tetap | “Kudus; Suci” · 📋 Daftar · 🔍 Cari · [full] (uji **K51-03/04/05**) |
| **Uji** | **354 uji, 0 gagal** — **K51-01…K51-17 + 11b/11c/17b LULUS** |
| HP | `ANodes-1berkas.html` **25,09 MB** · penanda kamus **`v21Sep-e`** |
| 💾 Backup | `backups/k51-kolom-lebar-20260921/` → **`backups/k51-tanpa-garis-hijau-20260921/`** |

### ⚠️ PELAJARAN

1. **Tautan yang “kelihatan bisa diklik” bisa saja MATI** — `span.kamus-ist-link` di dalam
   keterangan **tidak pernah punya pengait klik** sejak awal.
2. **Kalau perilaku sengaja diubah → uji lama WAJIB disesuaikan.**
3. **Cek dulu di browser sebelum bertanya** — pertanyaan soal kotak tanggal/jam ternyata
   tidak ada di kode.
4. ⚠️ **“Berganti di kolom yang sama” ≠ “menumpuk per level”.** Bapak minta **struktur berlevel**
   (level 0 = head · level 1 · level 2 …) — pola **SAMA** dengan 🌿 Ayat Terkait.
   ❌ Jangan disederhanakan jadi satu kolom berganti isi.
5. 🔴 **JANGAN menandai turunan dengan `margin-left`/indent** — di HP kolom jadi sempit
   (apalagi kalau ukuran huruf diperbesar). Bapak: *“ukuran kolom tetap diukuran pas layar..
   boleh beri tanda saja”* ⇒ pakai **BADGE “Tingkat n”**.
6. 🔴 **JANGAN pakai `border-left` tebal untuk menandai turunan** — Bapak ke-3×: *“jika garis
   vertikal warna hijau di hilangkan, bisa lebih lebar”*. Semua sisi **1px tipis saja**.
   Penanda tingkat cukup **BADGE “Tingkat n”**.

✅ **K51 TUNTAS (a+b+c+d)** — butir **c** & **d** selesai 21 Sep 2026, lihat **0a00bb**.

---

## 0a00b7. 🐞 K50 SELESAI (21 Sep 2026) — **TAUTAN ISTILAH ADA TAPI ISI “TIDAK DITEMUKAN”**
> Laporan Bapak: *“masalah plugin kamus istilah ada link tapi tidak ada isinya contoh kata suci
> ada link di klik -> pesan **”istilah ”Kudus;Suci”tidak ditemukan”** ada beberapa seperti ini..
> untuk file Pengantar Sejarah Alkitab.md yg ada di folder `C:\data\ANodes\cat\exp md\`
> silahkah di debugging · file ini hasil export dari sistem ANodes sendiri..”*

**Sebabnya (diperiksa di Chrome nyata, ❌ bukan diduga):** **isi kamus TIDAK hilang** —
masalahnya di **pengenal kata**.

| Hal | Keadaan |
|---|---|
| Setiap tautan menyimpan | `data-istilah` = **NAMA RESMI entri** (`{nama, alias[]}`), mis. `Kudus; Suci` |
| Aturan pengenal kata (LAMA) | `HANYA_HURUF = /^[A-Za-z ]+$/` → hanya **huruf + spasi** |
| Akibat | nama resmi yang memuat `;` `(` `)` `-` **tidak pernah masuk `petaTulisan`** ⇒ `istilah("Kudus; Suci")` = **`null`** ⇒ halaman arti **tidak bisa dibuka**, padahal artinya **ADA** (756 huruf) |

**Terukur: 23 entri kena** — **17** (tautan ada, klik gagal) + **6** (tidak terdeteksi sama sekali:
`Hakim-hakim` · `Hari-hari terakhir` · `Kapal-kapal Tarsyis` · `Mut-laben` · `Orang-orang suci` · `Sida-sida`).

### 🔧 Perbaikan (3 berkat diselaraskan — ❌ jangan dihapus)

| Bagian | Pelaksanaan |
|---|---|
| **`petaNama`** (BARU, `plugin/kamus/kamus.js`) | peta **NAMA RESMI → entri** (semua nama, walau bertanda baca) · `istilah()` = `petaTulisan.get(k) \|\| petaNama.get(k) \|\| null` ⇒ **tautan tidak pernah mati** |
| **Tanda hubung diperbolehkan** | `const HANYA_HURUF = /^[A-Za-z][A-Za-z -]*$/` — diselaraskan di **`plugin/kamus/kamus.js`** · **`plugin/kamus/tampilan.js`** · **`tools/siapkan-data-kamus.js`** |
| **Kamus pribadi** (`tampilan.js → siapkanPetaPribadi()`) | nama resmi entri **selalu** didaftarkan, tidak lagi bergantung penyaring |
| **`saatDilepas()`** | ikut membersihkan `petaNama` |

### ✅ Hasil terukur

| Ukuran | Sebelum | Sesudah |
|---|---|---|
| Tulisan siap deteksi | 427 | ✅ **437** |
| Entri (tidak berubah) | 392 | **392** |
| Entri yang **tidak bisa diklik** | ❌ **23** | ✅ **0** |
| Berkas Bapak `Pengantar Sejarah Alkitab.md` | banyak gagal | ✅ **44 istilah diuji → 0 gagal · 0 arti kosong** |
| Kalimat Indonesia biasa salah tanda | — | ✅ tidak ada (uji “Rumah-rumah itu besar…” → 0 tanda) |

- **Uji baru:** **K50-01…K50-14** di `tools/uji-cepat.js` → semuanya **OK** di Chrome nyata
  (klik sungguhan pada tautan “suci” → halaman arti terbuka, **756 huruf**, tanpa pesan “tidak ditemukan”).
- 🏷️ **Penanda versi** `plugin/kamus/tampilan.js` → **`v21Sep-a`** + `ANodesKamusTampilan.versi()`.
- 💾 **Backup rollback:** `backups/kamus-link-kosong-20260921-184444/`.
- ➕ `plugin/kamus/plugin.js` — angka keterangan diperbarui **437 tulisan**.
- ⚠️ **PELAJARAN:** kalau ada **DUA sumber nama** (nama resmi vs alias), pencarian **WAJIB** mengenal
  **keduanya** — jangan hanya alias. **Nama resmi itulah yang disimpan di setiap tautan.**

## 0a00ae. 🧹 K48 (19 Sep 2026) — **KATA “BAPAK” DI SISTEM DIGANTI SEBUTAN UMUM**

> Permintaan Bapak: *“sekilas terbaca ada keterangan pada sistem ANodes ini ada kata bapak ..
> diganti dengan kata yg umum dan jangan personal..”*

**ATURAN BARU (jangan dilanggar):** ❌ **jangan menulis “Bapak” di teks yang TAMPIL DI LAYAR.**
Pakai sebutan umum: **pengguna · Anda · pengguna bisa · catatan pengguna**.

| Tempat | Boleh “Bapak”? |
|---|---|
| **Teks tampil** (keterangan plugin · konfirmasi · tombol · pesan toast) | ❌ **TIDAK** — pakai sebutan umum |
| **Komentar kode** (`// …`, `/* … */`) | ✅ boleh — tidak tampil, berguna sebagai catatan sejarah keputusan |
| **Dokumen `.md`** (rencanakerja · CHANGELOG · panduan · agents · prompt) | ✅ boleh — catatan kerja internal |

**Berkas yang diubah:** `plugin/{alkitab,ayat-terkait,kamus,pengingat,penguat}/plugin.js` ·
`plugin/kamus/{kamus,tampilan}.js` · `js/{plugin,dokumen}.js`.
➕ **Sekalian diperbaiki:** keterangan plugin **Pembaca Penguat** masih menulis data **usang**
(“baru 4 kitab / 6.429 ayat”) → kini **13 kitab / 16.180 ayat**.
✅ **Diperiksa di Chrome nyata:** 5 halaman keterangan plugin + gudang → **bersih**. HP tetap **16,43 MB**.

## 0a00ad. ✅ K45 — **TAFSIR ULANG #5 = YESAYA TUNTAS (19 Sep 2026) · 66 pasal · 1.292 ayat**

> Order Bapak: *“sudah liat bagus / lanjut yesaya”* (sesudah Ulangan diperiksa & disetujui)
> ⇒ kitab **kelima** dari **10 kitab lama** yang ditulis ulang dari **GAYA RINCIAN**
> (pola “N hal” **77 %**) menjadi **GAYA TAFSIR** seperti Matius/1–2 Samuel/Lukas/Ayub/Keluaran/Ulangan.

| Hal | Sebelum | Sesudah |
|---|---|---|
| Gaya (`cek-gaya-penguat.js`) | **pola “N hal” 77 %** · ulang 93 % · panjang 105 % | ✅ **pola 15 %** · ulang **43 %** · panjang **320 %** |
| `data/komentar/23.json` | 290,9 KB | **643,3 KB** |
| `android/lab3-offline.html` | 16,0 MB | **15,99 MB** |
| HP `ANodes-1berkas.html` | 16,07 MB | **16,42 MB** · penanda **`v19Sep-k` → `v19Sep-l`** |
| Data penguat ANodes | 4.251,4 KB · sidik `-aa9d4d10` | **4.603,8 KB** · sidik **`-f32ef4ca`** ✅ BERUBAH |

**21 giliran:** 1 (ps 1–3 · 79) · 2 (4–6 · 49) · 3 (7–9 · 68) · 4 (10–12 · 56) · 5 (13–15 · 63) ·
6 (16–18 · 35) · 7 (19–21 · 48) · 8 (22–24 · 66) · 9 (25–27 · 46) · 10 (28–30 · 86) ·
11 (31–34 · 70) · 12 (35–36 · 32) · 13 (37–38 · 60) · 14 (39–40 · 39) · 15 (41–42 · 54) ·
16 (43–44 · 56) · 17 (45–46 · 38) · 18 (47–48 · 37) · 19 (49–50 · 37) · 20 (51–52 · 38) · 21 (53–54 · 29).

✅ **Dibuktikan** `cek-penguat.js 23` → **66 pasal cocok SEMUA** (p37=38 terpanjang · p10=34 · p30=33 ·
p14=32 · p1=31 · p40=31 · **p4/12/20=6 terpendek**) · `23.1.1 → ADA` · `23.66.24 → ADA` ·
**berkas terdaftar ADA** · tidak ada kunci kembar · `23.json` tetap **1.292 ayat** (murni **ditimpa**).
✅ **Data ANodes dibuktikan memuat teks BARU:** sidik `-aa9d4d10` → **`-f32ef4ca`** ·
Yesaya 6:3 (“kudus, kudus, kudus”) & 40:31 terbaca di `ANodes-1berkas.html` **dan** di Chrome
nyata (13 kitab · 16.180 ayat · Yesaya **1.292** · versi **`v19Sep-l`**).
➕ **Uji baru (`tools/uji-cepat.js`):** **K47-13y** (Yesaya baru: “kudus” 6:3 · “bilur” 53:5 ·
“rajawali” 40:31) · **K47-13z** (Yesaya tidak lagi bergaya RINCIAN) · **K47-14a** (panjang > 150 huruf/ayat).
🗂️ **21 berkas batch** (592,1 KB) diarsipkan ke
`bible/backup/komentar-batch-yesaya-tafsirulang/`.
📦 **Sidik data baru (13 kitab · 16.180 ayat):**
`13-16180-1:1533,2:1213,4:1288,5:959,9:810,10:695,18:1070,19:2461,23:1292,24:1364,26:1273,40:1071,42:1151-f32ef4ca`.

### ⚠️ DUA PELAJARAN dari Yesaya (jangan diulang)

| # | Pelajaran |
|---|---|
| 1 | **`bersih-dan-dan.js` memakan kata sah 2×** — 23.9.1 (“angin **dan** tempat perlindungan”) & 23.34.11 (“burung undan **dan** landak”). **Setiap kali alat melaporkan “🧹 Dibersihkan”, PERIKSA ayat yang terkena** (alat bekerja pada NILAI JSON saja — indenasi aman). |
| 2 | **Frasa “dinyatakan dengan” dipakai WAJAR di Yesaya** (mis. 23.53.5 “dinyatakan dengan sangat jelas”) ⇒ uji **jangan** memakai `indexOf('dinyatakan dengan')` mentah — pakai kunci **bersih** (23.1.18 · 23.11.1 · 23.40.31). |

⚠️ **CATATAN GAYA:** sisa **pola 15 %** bukan sisa gaya RINCIAN — sesudah semua ayat ditulis ulang
bergaya TAFSIR, ayat **panjang** (mis. pasal 10 & 30 — daftar penghukuman) memang alami memuat
rincian berurut sehingga terukur “berpola”, walau kalimatnya **bukan** “dinyatakan dengan N hal”.

## 0a00ac. ✅ K45 — **TAFSIR ULANG #4 = ULANGAN TUNTAS (19 Sep 2026) · 34 pasal · 959 ayat**

> Order Bapak: *“ulangan saya perhatikan sepertinya sudah ada tafsirannya .. apa masih ada pasal yg belum ?”*
> lalu *“iy benar.. saya tidak cek keseluruhan .. iya silahkan di timpa”*
> ⇒ kitab **keempat** dari **10 kitab lama** yang ditulis ulang dari **GAYA RINCIAN**
> (pola “N hal” 100 %) menjadi **GAYA TAFSIR** seperti Matius/1–2 Samuel/Lukas/Ayub/Keluaran.
> ⚠️ **Pelajaran:** isi Ulangan **sudah lengkap 34 pasal · 959 ayat** — yang kurang hanya **GAYAnya**.

| Hal | Sebelum | Sesudah |
|---|---|---|
| Gaya (alat `cek-gaya-penguat.js`) | **pola “N hal” 100 %** · ulang 93 % · panjang 100 % | ✅ **pola 0 %** · ulang **26 %** · panjang **414 %** |
| `data/komentar/5.json` | 238,2 KB | **571,5 KB** |
| `android/lab3-offline.html` | 15,4 MB | **16,0 MB** |
| HP `ANodes-1berkas.html` | 15,73 MB (13 kitab) | **16,07 MB** · penanda **`v19Sep-j` → `v19Sep-k`** |
| Data penguat ANodes | 3.918,1 KB · sidik `-8087671f` | **4.251,4 KB** · sidik **`-aa9d4d10`** ✅ BERUBAH |

**16 giliran:** 1 (ps 1–2) · 2 (ps 3–4) · 3 (ps 5–6) · 4 (ps 7–8) · 5 (ps 9–10) · 6 (ps 11–14) ·
7 (ps 15–16) · 8 (ps 17–18) · 9 (ps 19–20) · 10 (ps 21–22) · 11 (ps 23–24) · 12 (ps 25–26) ·
13 (ps 27–28) · 14 (ps 29–30) · 15 (ps 31–32) · 16 (ps 33–34).

| Sesudah giliran | Pola “N hal” | Kata ulang | Panjang |
|---|---|---|---|
| 14 (ps 29–30) | 13 % | 34 % | 378 % |
| 15 (ps 31–32) | **4 %** | 29 % | 401 % |
| 16 (ps 33–34) | ✅ **0 %** | **26 %** | **414 %** |

✅ **Dibuktikan** `cek-penguat.js 5` → **34 pasal cocok SEMUA** (p28=68 terpanjang · p32=52 · p4=49 ·
p1=46 · p2=37 · p5=33 · 2 terpendek p34=12 · p13=18 · p25/26=19) · `5.1.1 → ADA` · `5.34.12 → ADA` ·
**berkas terdaftar ADA** · tidak ada kunci kembar · `5.json` tetap **959 ayat** (murni **ditimpa**).
✅ **Data ANodes dibuktikan memuat teks BARU:** sidik `-8087671f` → **`-aa9d4d10`** ·
teks `Syema` (5.6.4) & `Akulah Dia` (5.32.39) terbaca di `ANodes-1berkas.html` **dan** di Chrome
nyata (13 kitab · 16.180 ayat · Ulangan **959** · versi **`v19Sep-k`**).
➕ **Uji baru (`tools/uji-cepat.js`):** **K47-13v** (Ulangan baru: “Syema” 6:4 · “Akulah Dia” 32:39 ·
“Musa mati di sana” 34:5) · **K47-13w** (Ulangan tidak lagi bergaya RINCIAN) · **K47-13x**
(panjang > 150 huruf/ayat: 32:39=663 · 28:3=516 · 34:7=564). Semuanya **LULUS**.
🗂️ **16 berkas batch** (572,2 KB) diarsipkan ke
`bible/backup/komentar-batch-ulangan-tafsirulang/`.
📦 **Sidik data baru (13 kitab · 16.180 ayat):**
`13-16180-1:1533,2:1213,4:1288,5:959,9:810,10:695,18:1070,19:2461,23:1292,24:1364,26:1273,40:1071,42:1151-aa9d4d10`.

### ⚠️ DUA PELAJARAN dari Ulangan (jangan diulang)

| # | Pelajaran |
|---|---|
| 1 | **`bersih-dan-dan.js` bisa memakan kata yang sah.** Muncul 3× (5.3.17 hilang “beserta”, 5.25.2 dua kali) — **setiap kali alat melaporkan “🧹 Dibersihkan”, PERIKSA ayat yang terkena.** Alat ini bekerja pada NILAI JSON saja (indenasi aman). |
| 2 | **Frasa “dinyatakan dengan” TIDAK selalu pola lama.** 15 ayat Ulangan memakainya secara wajar (mis. 5.28.3 “dinyatakan dengan pasangan:”, 5.30.11 “dinyatakan dengan jelas”). Pola RINCIAN yang diukur alat hanya **`dinyatakan dengan (satu..tujuh) hal:`**. Uji harus memakai pola lengkap, ❌ jangan sekadar `indexOf('dinyatakan dengan')` — kalau tidak, uji GAGAL PALSU. |

## 0a00ab. ✅ K45 — **TAFSIR ULANG #3 = KELUARAN TUNTAS (19 Sep 2026) · 40 pasal · 1.213 ayat**

> Order Bapak: *“lanjut tafsir keluaran .. sampai selesai.. dan masih dalam aturan tampilan
> layar sedang km proses / kerja .. jangan dalam keadan idle tidak ada yg mengerti sedang apa..”*
> ⇒ kitab **ketiga** dari **10 kitab lama** yang ditulis ulang dari **GAYA RINCIAN**
> (pola “N hal”) menjadi **GAYA TAFSIR** seperti Matius/1–2 Samuel/Lukas/Ayub.
> Bapak minta **selalu tampilkan posisi** di layar (📊 POSISI n dari m) — **dilakukan tiap giliran**.

| Hal | Sebelum | Sesudah |
|---|---|---|
| Gaya (alat `cek-gaya-penguat.js`) | **pola “N hal” 100 %** · ulang 93 % · panjang 100 % | ✅ **pola 0 %** · ulang **30 %** · panjang **309 %** |
| `data/komentar/2.json` | 258,7 KB | **487,6 KB** |
| `android/lab3-offline.html` | 13,79 MB | **15,7 MB** |
| HP `ANodes-1berkas.html` | 15,87 MB (13 kitab) | **15,73 MB** · penanda **`v19Sep-i` → `v19Sep-j`** |
| Data penguat ANodes | 3.689,2 KB · sidik `-d2c1c4f4` | **3.918,1 KB** · sidik **`-8087671f`** ✅ BERUBAH |

**20 giliran:** 1 (ps 1–2) · 2 (ps 3–4) · 3 (ps 5–6) · 4 (ps 7–8) · 5 (ps 9–10) · 6 (ps 11–12) ·
7 (ps 13–14) · 8 (ps 15–16) · 9 (ps 17–18) · 10 (ps 19–20) · 11 (ps 21–22) · 12 (ps 23–24) ·
13 (ps 25–26) · 14 (ps 27–28) · 15 (ps 29–30) · 16 (ps 31–32) · 17 (ps 33–34) · 18 (ps 35–36) ·
19 (ps 37–38) · 20 (ps 39–40).

| Sesudah giliran | Pola “N hal” | Kata ulang | Panjang |
|---|---|---|---|
| 16 (ps 31–32) | 22 % | 45 % | 234 % |
| 17 (ps 33–34) | 18 % | 43 % | 240 % |
| 18 (ps 35–36) | 12 % | 39 % | 264 % |
| 19 (ps 37–38) | 7 % | 35 % | 282 % |
| 20 (ps 39–40) | ✅ **0 %** | **30 %** | **309 %** |

✅ **Dibuktikan** `cek-penguat.js 2` → **40 pasal cocok SEMUA** dengan sumber
(p12=51 terpanjang · **p11=10 terpendek** · 29=46 · 28=43 · 39=43 · 25=40 · 30=38 · 36=38 · 40=38 ·
26=37 · 17=16 · 24=18 · 31=18 · 27=21) · `2.1.1 → ADA` · `2.40.38 → ADA` · **berkas terdaftar ADA** ·
tidak ada kunci kembar · `2.json` tetap **1.213 ayat** (murni **ditimpa**, bukan ditambah).
✅ **Data ANodes dibuktikan memuat teks BARU:** sidik `-d2c1c4f4` → **`-8087671f`** ·
teks `puncak kitab Keluaran` (2.40.34) ada di `plugin/penguat/data/penguat.js` **dan** di
`ANodes-1berkas.html` (grep = 1 di keduanya).
➕ **Uji baru (Tools `tools/uji-cepat.js`):** **K47-13s** (Keluaran baru: “AKU ADALAH AKU” 3:14 ·
“tanda” 12:13 · “puncak kitab Keluaran” 40:34) · **K47-13t** (Keluaran tidak lagi bergaya RINCIAN) ·
**K47-13u** (panjang > 150 huruf/ayat: 14:21=348 · 25:40=410 · 39:43=651). Semuanya **LULUS**.
🗂️ **20 berkas batch** (488,8 KB) diarsipkan ke
`bible/backup/komentar-batch-keluaran-tafsirulang/`.
📦 **Sidik data baru (13 kitab · 16.180 ayat):**
`13-16180-1:1533,2:1213,4:1288,5:959,9:810,10:695,18:1070,19:2461,23:1292,24:1364,26:1273,40:1071,42:1151-8087671f`.

### 🐞 DUA CACAT NYATA ketemu saat mengerjakan (jangan diulang)

| # | Cacat | Akibat | Perbaikan |
|---|-------|--------|-----------|
| 1 | `2.7.20` mulai dengan kata sampah **`demo,`** | teks rusak sebelum kata pertama | ditulis ulang menjadi `Kata 'maka seluruh air yang di sungai Nil berubah menjadi darah' menunjukkan…` |
| 2 | `_batch-2-11.json` **JSON rusak** — `"2.21.24"` ditutup tanda `'` bukan `"` → `SyntaxError: Bad control character in string literal in JSON at position 9209` | berkas batch tidak bisa digabung | diperbaiki lewat **skrip sementara** `tools/_perbaiki-json.js` (dijalankan, lalu **dihapus**) |

⚠️ **PELAJARAN POWERSHELL (jangan diulang):** `node -e "…"` dengan kutip ganda bersarang
bisa **masuk mode lanjutan (`>>`) dan menggantung** (terminal harus dimatikan). Untuk
penggantian teks yang tidak sederhana → **tulis skrip `.js` kecil di `tools/`**, jalankan,
lalu hapus.

## 0a00a8. ✅ K45 — **KITAB KE-13 = 2 SAMUEL TUNTAS (19 Sep 2026) · 24 pasal · 695 ayat · GAYA TAFSIR**

> Bapak: *“apakah bisa lanjut 2 sam ? atau ada usulan dari km”* → saya paparkan pilihan,
> Bapak menyerahkan keputusan: *“terserah km yg penting dikerja satu kitab satu kitab sampai selesai”*
> ⇒ saya pilih **2 Samuel** (kitab **BELUM ADA** → cakupan naik 12 → 13 kitab · kecil · lanjutan
> langsung 1 Samuel = patokan gaya TAFSIR Bapak).

| Hal | Sebelum | Sesudah |
|---|---|---|
| Berkas `data/komentar/10.json` | ❌ belum ada | ✅ **ada** (294,9 KB) |
| Cakupan 2 Samuel | 0 ayat | ✅ **pasal 1–24 = 695 ayat (100 %)** |
| `tools/build-lab3.js` | 12 kitab | ➕ `data/komentar/10.json` |
| `lab3.html` | 12 × `muatData` | ➕ `muatData('komentar-10', …)` + gabung `komentarData` |
| `android/lab3-offline.html` | 14,69 MB | **14,91 MB** |
| **Total penguat** | 15.485 ayat (12 kitab) | **16.180 ayat (13 kitab · ±52 %)** |
| HP `ANodes-1berkas.html` | 14,72 MB | **15,09 MB** · penanda **`v19Sep-g`** |

**13 giliran** (1–2 · 3–4 · 5–6 · 7–8 · 9–10 · 11–12 · 13–14 · 15 · 16–17 · 18–19 · 20–21 · 22 · 23–24).

✅ **Dibuktikan** `cek-penguat.js 10` → **24 pasal cocok SEMUA** (p22=51 terpanjang · p19=43 ·
p3/13/23=39 · p4=12 terpendek) · `10.1.1 → ADA` · `10.24.25 → ADA` · **berkas terdaftar ADA** ·
tidak ada kunci kembar.
✅ **GAYA TAFSIR terbukti** (`cek-gaya-penguat.js`): **pola “N hal” 0 %** · **kata ulang 22 %**
(TERENDAH dari 13 kitab = paling banyak menafsirkan) · panjang tinggi.
✅ **Diverifikasi di Chrome NYATA**: 13 kitab · 16.180 ayat · 2 Samuel **695** ·
penguat 7:12 & 24:25 terbaca · dropdown **13 opsi** · `v19Sep-g`.
🗂️ **Bukti:** 25 berkas batch diarsipkan ke `bible/backup/komentar-batch-2samuel/`.
📦 **Sidik data baru:** `13-16180-1:1533,2:1213,4:1288,5:959,9:810,10:695,18:1070,19:2461,23:1292,24:1364,26:1273,40:1071,42:1151`.

⚠️ **CACAT KETEMU di giliran 1 (bukti alat bekerja):** saya mula-mula menulis **pasal 2 hanya 25 ayat**,
padahal **2 Samuel 2 = 32 ayat**. `cek-hitung-hal.js` menampilkan **`p2=25`** — tidak cocok sumber.
⇒ ditulis ulang lengkap. **Tanpa hitungan per pasal, penguat akan menempel di nomor ayat yang salah**
(ayat 26–32 hilang & tafsiran bergeser). Pelajaran ini sudah tercatat sejak Matius, dan tetap terbukti.

🎉 **PRIORITAS BERGANTI = ISI kitab BARU** — ✅ **10 kitab tafsir ulang SELESAI SEMUA 20 Sep 2026** (termasuk Mazmur) · ✅ **SELURUH 66 KITAB SELESAI TOTAL 21 Sep 2026** (31.102 ayat). ❌ **bukan** mengulang tafsir ulang lagi.
⏭️ **Berikutnya = K45 i** — **SISTEM plugin penguat yang MENEMPEL DI CATATAN** (papan **B urut 1**).

## 0a00a7. 🔴 K45 — **66 KITAB TUNTAS (31.102 ayat)** · ✅ **10 KITAB TAFSIR ULANG SELESAI**

> 🔴🔴 **KEPUTUSAN FINAL BAPAK 19 Sep 2026:** *“haaaaa ini sudah benar. versi ini yg saya maksud.
> yg versi yg sudah dibuat diganti dengan versi ini.”* ⇒ **1 Samuel + Matius = PATOKAN yang BENAR.**

| Hal | Angka |
|---|---|
| Kitab **TUNTAS (berkasnya ada)** | **66 dari 66 (100 %)** — Kejadian (1.533) · Keluaran (1.213) · Imamat (859) · Bilangan (1.288) · Ulangan (959) · Yosua (658) · Hakim-hakim (618) · Rut (85) · 1 Samuel (810) · 2 Samuel (695) · 1 Raja-raja (816) · 2 Raja-raja (719) · 1 Tawarikh (942) · 2 Tawarikh (822) · Ezra (280) · Nehemia (406) · Ester (167) · Ayub (1.070) · Mazmur (2.461) · Amsal (915) · Pengkhotbah (222) · Kidung Agung (117) · Yesaya (1.292) · Yeremia (1.364) · Ratapan (154) · Yehezkiel (1.273) · Daniel (357) · Hosea (197) · Yoel (73) · Amos (146) · Obaja (21) · Yunus (48) · Mikha (105) · Nahum (47) · Habakuk (56) · Zefanya (53) · Hagai (38) · Zakharia (211) · Maleakhi (55) · Matius (1.071) · Markus (678) · Lukas (1.151) · Yohanes (879) · Kisah (1.007) · Roma (433) · 1 Korintus (437) · 2 Korintus (257) · Galatia (149) · Efesus (155) · Filipi (104) · Kolose (95) · 1 Tesalonika (89) · 2 Tesalonika (47) · 1 Timotius (113) · 2 Timotius (83) · Titus (46) · Filemon (25) · Ibrani (303) · Yakobus (108) · 1 Petrus (105) · 2 Petrus (61) · 1 Yohanes (105) · 2 Yohanes (13) · 3 Yohanes (14) · Yudas (25) · Wahyu (404) |
| **Total ayat penguat** | **31.102 (100 % dari 31.102 ayat Alkitab)** |
| Berkas data | `plugin/penguat/data/penguat.js` — **12.691,7 KB** · sidik `66-31102-…-11c3e3e5` |
| Versi HP | `ANodes-1berkas.html` **24,44 MB** · penanda **`v21Sep-b`** |
| Uji | blok **K47: 66 kitab · 31.102 ayat, 0 gagal** (K47-08/09/10/11/18 kini **66 kitab · 31.102 ayat** + K47-36…K47-42) |

### ✅ PRIORITAS: TAFSIR ULANG 10 KITAB — **SELESAI SEMUA (13.604 ayat)**

✅ **SELESAI: LUKAS (42) 19 Sep 2026** — 1.151 ayat · 13 giliran · **pola “N hal” 100 % → 0 %** ·
ulang 97 % → 21 % · panjang 103 % → 327 % · `42.json` **450,3 KB** (dari 230,7) · penanda **`v19Sep-h`**.
✅ **SELESAI: AYUB (18) 19 Sep 2026** — 1.070 ayat · 15 giliran · **pola “N hal” 100 % → 0 %** ·
ulang 98 % → 28 % · panjang 103 % → **364 %** · `18.json` **360,5 KB** (dari 181,5) · penanda **`v19Sep-i`**.
✅ **SELESAI: KELUARAN (2) 19 Sep 2026** — 1.213 ayat · 20 giliran · **pola “N hal” 100 % → 0 %** ·
ulang 93 % → 30 % · panjang 100 % → **309 %** · `2.json` **487,6 KB** (dari 258,7) · penanda **`v19Sep-j`**.
✅ **SELESAI: ULANGAN (5) 19 Sep 2026** — 959 ayat · 16 giliran · **pola “N hal” 100 % → 0 %** ·
ulang 93 % → 26 % · panjang 100 % → **414 %** · `5.json` **571,5 KB** (dari 238,2) · penanda **`v19Sep-k`**.
✅ **SELESAI: YESAYA (23) 19 Sep 2026** — 1.292 ayat · 21 giliran · **pola “N hal” 77 % → 15 %** ·
ulang 93 % → 43 % · panjang 105 % → **320 %** · `23.json` **643,3 KB** (dari 290,9) · penanda **`v19Sep-l`**.
✅ **SELESAI: YEHEZKIEL (26) 20 Sep 2026** — 1.273 ayat · 25 giliran · **pola “N hal” 49 % → 0 %** ·
ulang 92 % → 27 % · panjang 118 % → **358 %** · `26.json` **675,5 KB** (dari 313,3) · penanda **`v19Sep-m`**.
✅ **SELESAI: BILANGAN (4) 20 Sep 2026** — 1.288 ayat · 20 giliran · **pola “N hal” 41 % → 0 %** ·
ulang 84 % → **28 %** · panjang 123 % → **519 %** · `4.json` **752,3 KB** (dari 258,4) · penanda **`v19Sep-n`**.
✅ **SELESAI: KEJADIAN (1) 20 Sep 2026** — 1.533 ayat · 25 giliran · **pola “N hal” 23 % → 0 %** ·
ulang 79 % → **18 %** · panjang 102 % → **368 %** · `1.json` **690,3 KB** (dari 249,0) · penanda **`v19Sep-o`**.
✅ **SELESAI: YEREMIA (24) 20 Sep 2026** — 1.364 ayat · 27 giliran · **pola “N hal” 18 % → 0 %** ·
ulang 84 % → **35 %** · panjang 117 % → **253 %** · `24.json` **563,7 KB** (dari 305,3) · penanda **`v19Sep-p`**.
✅ **SELESAI: MAZMUR (19) 20 Sep 2026** — **2.461 ayat** · 35 giliran · **pola “N hal” 13 % → 0 %** ·
ulang 70 % → **28 %** · panjang 123 % → **414 %** · `19.json` **1.009,5 KB** (dari 355,9) · penanda **`v19Sep-q`**.

🎉 **10/10 KITAB SELESAI — 13.604 AYAT DITULIS ULANG.** ✅ **SELURUH 66 KITAB ALKITAB SELESAI TOTAL 21 Sep 2026** (31.102 ayat · lihat **0a00b8**).

⏭️ **URUTAN RESMI (dikerjakan di `C:\data\bible`, bukan di ANodes):**

| # | Kitab | bookId | Ayat | pola “N hal” sekarang |
|---|---|---|---|---|
| 1 | **Lukas** | 42 | 1.151 | ✅ **0 % — SELESAI 19 Sep 2026** |
| 2 | **Ayub** | 18 | 1.070 | ✅ **0 % — SELESAI 19 Sep 2026** |
| 3 | **Keluaran** | 2 | 1.213 | ✅ **0 % — SELESAI 19 Sep 2026** |
| 4 | **Ulangan** | 5 | 959 | ✅ **0 % — SELESAI 19 Sep 2026** |
| 5 | **Yesaya** | 23 | 1.292 | ✅ **15 % — SELESAI 19 Sep 2026** |
| 6 | **Yehezkiel** | 26 | 1.273 | ✅ **0 % — SELESAI 20 Sep 2026** |
| 7 | **Bilangan** | 4 | 1.288 | ✅ **0 % — SELESAI 20 Sep 2026** |
| 8 | **Kejadian** | 1 | 1.533 | ✅ **0 % — SELESAI 20 Sep 2026** |
| 9 | **Yeremia** | 24 | 1.364 | ✅ **0 % — SELESAI 20 Sep 2026** |
| 10 | **Mazmur** | 19 | 2.461 | ✅ **0 % — SELESAI 20 Sep 2026** |
| 11 | **1 Raja-raja** | 11 | 816 | ✅ **0 % — SELESAI 20 Sep 2026** (kitab BARU) |
| 12 | **2 Raja-raja s/d Wahyu** | 12–66 | **14.106** | ✅ **TAFSIR/GAYA SELESAI SEMUA 20–21 Sep 2026** (semua kitab **BARU**) ⇒ 🎉 **66 KITAB · 31.102 AYAT** |

✅ **MATIUS (0 % · ulang 46 % · 120 %) & 1 SAMUEL (0 % · ulang 33 % · 200 %) = SUDAH BENAR — jangan diubah.**

💾 **Backup sebelum penulisan ulang:** `bible\backup\penguat-SEBELUM-tafsir-ulang-20260919-171313`
(12 berkas · 3,03 MB) — pakai kalau perlu **rollback**.
📌 **Rincian lengkap cara menulis + urutan 8 langkah:** memory **`/memories/repo/tafsir-ulang-10-kitab.md`**.

⚠️ **Kitab sudah ada ⇒ TIDAK perlu 3 langkah setup** (itu hanya untuk kitab BARU).
Pakai **`_batch-<bookId>-<pasal>.json`** → `tambah-komentar.js` akan **menimpa**
(**`ditimpa: N`** di laporan = bukti penggantian berhasil).

⚠️ **Setiap giliran WAJIB diakhiri `node tools/cek-gaya-penguat.js`** untuk membuktikan
**pola “N hal” TURUN** (alat itu mengukur 3 hal: berpola · kata ulang · panjang).

### ✅ Kitab ke-14 (1 Raja-raja) sudah dijalani penutupnya (20 Sep 2026)

1. `node tools/siapkan-data-penguat.js` (ANodes) → **14 kitab · 16.996 ayat** + **sidik baru** ✅ `-c9eaa3cd`
2. `node tools/buat-1-berkas.js` (**SEKALI**) ✅ 18,9 MB
3. Naikkan penanda versi `plugin/penguat/tampilan.js` ✅ `v19Sep-r`
4. Arsipkan batch ke `bible/backup/komentar-batch-1raja-raja/` ✅ 23 berkas · 384,2 KB
5. Perbarui **7 dokumen** (ANodes 5 + `c:\data\bible\{prompt,agents,CHANGELOG}.md`) ✅
6. **BARU** sesudah itu → **kitab ke-15 = 2 RAJA-RAJA** (bookId **12** · 25 pasal · 719 ayat) —
   kitab **BARU** ⇒ 3 langkah setup wajib · **gaya tetap TAFSIR** ← ⏭️ **MULAI DI SINI**

### ⚠️ 4 PELAJARAN WAJIB (jangan diulang)

| # | Pelajaran |
|---|---|
| 1 | **Pasang plugin dulu sebelum mengukur.** `ANodesPenguatTampilan.buka()` tanpa `pasang('penguat')` → muncul “💡 Pasang plugin dahulu”, TETAPI `getElementById` tetap berhasil (elemen ada walau halaman tersembunyi) ⇒ ukuran **tidak sama** dengan yang dilihat Bapak. Selalu `pasang()` → `buka()` → periksa `!hal.hidden` → **baru** ukur. |
| 2 | **Uji fitur lewat KLIK NYATA di Chrome**, bukan hanya memanggil fungsi dari Console (K47e ketemu hanya karena ini). |
| 3 | **PENANDA VERSI wajib** setiap perbaikan tampilan — dan Bapak harus membuka `ANodes-1berkas.html` (❌ bukan `index.html`). |
| 4 | **Simpanan lama IndexedDB bisa menutupi data baru** → sejak 19 Sep `muat()` membaca **BERKAS DATA lebih dulu**, simpanan dipakai **hanya kalau `meta.sidik` SAMA**. Cukup jalankan `siapkan-data-penguat.js`; ❌ jangan minta Bapak hapus IndexedDB manual. |

## 0a00a5. ✅ K45 (18 Sep 2026) — **MATIUS ✅ + MAZMUR ✅ + KEJADIAN ✅ SELESAI 100 %** · ⚠️ **URUTAN KERJA DIBALIK**

> Bapak: *“saya ingin bagian ini mau dimulai untuk **menyelesaikan penguat kitab**.. **setelah
> lengkap baru selesaikan sistem**.. kemarin setelah sistem selesai dan ada contoh beberapa..
> **saya malas melanjutkan**.. karena tunggu lengkap padahal sistem sudah siap.. sekarang saya mau
> **balik penguat alkitab terlebih dahulu dibuat** setelah selesai baru selesaikan sistem.”*
> + *“selesaikan matius dan beri info berikut pasal berapa sedang diproses.. sampai selesai kitab matius”*

⇒ **ISI PENGUAT dulu (papan A) · SISTEM plugin ANodes menyusul (K45 i, papan B urut 1).**
Alasan Bapak masuk akal: kalau mesin selesai tapi isi cuma sedikit → **malas melanjutkan**.

### ✅ HASIL: MATIUS TUNTAS — 28 pasal · 1.071 ayat (1 hari · 11 giliran)

| Hal | Pagi ini | Sekarang |
|---|---|---|
| Cakupan | Matius 1–3 (65 ayat) | ✅ **Matius 1–28 = 1.071 ayat** |
| Dari total Alkitab | 0,2 % | **3,4 %** |
| `data/komentar/40.json` | 13,7 KB | **167,2 KB** |
| `android/lab3-offline.html` | — | **11,82 MB** |

✅ **Dibuktikan** dengan mencocokkan **setiap ayat satu per satu**:
**ayat terlewat: TIDAK ADA** · **salah nomor: TIDAK ADA**.

| Giliran | Pasal | Tambahan | Cakupan |
|---|---|---|---|
| 1 | 4–5 | 73 | 138 |
| 2 | 6–7 | 63 | 201 |
| 3 | 8–13 | 252 | 453 |
| 4 | 14–15 | 75 | 528 |
| 5 | 16–17 | 55 | 583 |
| 6 | 18–19 | 65 | 648 |
| 7 | 20–21 | 80 | 728 |
| 8 | 22–23 | 85 | 813 |
| 9 | 24–25 | 97 | 910 |
| 10 | 26–27 | 141 | 1.051 |
| 11 | 28 | 20 | **1.071 ✅** |

### ✅ HASIL: MAZMUR TUNTAS — 150 pasal · 2.461 ayat (15 giliran · 1 hari)

| Hal | Pagi 18 Sep | Sekarang |
|---|---|---|
| Cakupan | belum ada | ✅ **Mazmur 1–150 = 2.461 ayat** |
| Dari total Alkitab | — | **7,9 %** |
| `data/komentar/19.json` | — | **355,9 KB** |
| `android/lab3-offline.html` | 11,82 MB | **12,16 MB** |
| **Total penguat** | 1.071 ayat | **3.532 ayat** (Matius + Mazmur = **2 kitab tuntas**, 11,4 % Alkitab) |✅ **Dibuktikan** — `TERLEWAT: TIDAK ADA` · `kunci tidak sah: TIDAK ADA`.

| Giliran | Pasal | Tambahan | Cakupan |
|---|---|---|---|
| 1 | 1–10 | 120 | 120 |
| 2 | 11–20 | 132 | 252 |
| 3 | 21–30 | 140 | 392 |
| 4 | 31–40 | 211 | 603 |
| 5 | 41–50 | 149 | 752 |
| 6 | 51–60 | 128 | 880 |
| 7 | 61–70 | 157 | 1.037 |
| 8 | 71–80 | 241 | 1.278 |
| 9 | 81–90 | 178 | 1.456 |
| 10 | 91–100 | 118 | 1.574 |
| 11 | 101–110 | 280 | 1.854 |
| 12 | 111–120 | 288 | 2.142 |
| 13 | 121–130 | 67 | 2.209 |
| 14 | 131–140 | 128 | 2.337 |
| 15 | 141–150 | 124 | **2.461 ✅** |

⚠️ **Mazmur 119 = 176 ayat** (pasal terpanjang di Alkitab) — wajib ditulis lengkap.
⚠️ **Kunci kembar muncul lagi** — saya pernah menulis `19.119.120` dua kali (harusnya `19.119.160`).
Pemeriksa di `tambah-komentar.js` **menangkapnya**. **Selalu jalankan alat itu — jangan gabung manual.**
🗂️ **Bukti:** 15 berkas batch Mazmur diarsipkan ke `bible\backup\komentar-batch-mazmur\`.

### ✅ HASIL: KEJADIAN TUNTAS — 50 pasal · 1.533 ayat (17 giliran · 1 hari)

| Hal | Pagi 18 Sep | Sekarang |
|---|---|---|
| Cakupan | belum ada | ✅ **Kejadian 1–50 = 1.533 ayat** |
| Dari total Alkitab | — | **4,9 %** |
| `data/komentar/1.json` | — | **249,0 KB** |
| `android/lab3-offline.html` | 12,16 MB | **12,41 MB** |
| **Total penguat** | 3.532 ayat | **5.065 ayat** (Matius + Mazmur + Kejadian = **3 kitab tuntas**, **16,3 %** Alkitab) |

✅ **Dibuktikan** — `cek-penguat.js` per pasal cocok semua · `1.1.1 → ADA` · `1.50.26 → ADA`.

| Giliran | Pasal | Tambahan | Cakupan |
|---|---|---|---|
| 1 | 1–3 | 80 | 80 |
| 2 | 4–6 | 80 | 160 |
| 3 | 7–9 | 75 | 235 |
| 4 | 10–12 | 84 | 319 |
| 5 | 13–15 | 63 | 382 |
| 6 | 16–18 | 76 | 458 |
| 7 | 19–21 | 90 | 548 |
| 8 | 22–24 | 111 | 659 |
| 9 | 25–27 | 115 | 774 |
| 10 | 28–30 | 100 | 874 |
| 11 | 31–33 | 107 | 981 |
| 12 | 34–36 | 103 | 1.084 |
| 13 | 37–38 | 66 | 1.150 |
| 14 | 39–41 | 103 | 1.253 |
| 15 | 42–44 | 106 | 1.359 |
| 16 | 45–47 | 93 | 1.452 |
| 17 | 48–50 | 81 | **1.533 ✅** |

⚠️ **Kejadian 24 = 67 ayat** & **Kejadian 31 = 55 ayat** — pasal panjang, wajib ditulis lengkap.
⚠️ **Ayat terlewat pernah terjadi** (`1.26.24`) — ditangkap oleh hitungan per pasal di `cek-penguat.js`.


**Selalu bandingkan hitungan per pasal dengan sumber Alkitab.**
🗂️ **Bukti:** 17 berkas batch Kejadian diarsipkan ke `bible\backup\komentar-batch-kejadian\`.

### ✅ HASIL: YEREMIA TUNTAS — 52 pasal · 1.364 ayat (12 giliran · 2 hari)

| Hal | Sebelum | Sesudah |
|---|---|---|
| Cakupan | belum ada | ✅ **Yeremia 1–52 = 1.364 ayat** |
| `data/komentar/24.json` | — | **305,3 KB** |
| `android/lab3-offline.html` | 12,41 MB | **12,71 MB** |
| **Total penguat** | 5.065 ayat | **6.429 ayat** (4 kitab tuntas · **20,7 %** Alkitab) |

✅ **Dibuktikan** — `cek-penguat.js 24` per pasal cocok semua · `24.1.1 → ADA` · `24.52.34 → ADA`.
⚠️ **Yeremia 23=40 · 32=44 · 48=47 · 50=46 · 51=64 ayat** — pasal panjang wajib lengkap.
🗂️ 11 berkas batch diarsipkan ke `bible/backup/komentar-batch-yeremia/`.

### ✅ HASIL: YESAYA TUNTAS — 66 pasal · 1.292 ayat (18 giliran · 1 hari · 19 Sep 2026)

| Hal | Sebelum | Sesudah |
|---|---|---|
| Cakupan | belum ada | ✅ **Yesaya 1–66 = 1.292 ayat** |
| `data/komentar/23.json` | — | **290,9 KB** |
| `android/lab3-offline.html` | 12,71 MB | **12,99 MB** |
| **Total penguat** | 6.429 ayat | **7.721 ayat** (5 kitab tuntas · **24,8 %** Alkitab) |

✅ **Dibuktikan** — `cek-penguat.js 23` per pasal cocok semua (p1=31 … p66=24) · `23.1.1 → ADA` · `23.66.24 → ADA`.

| Giliran | Pasal | Tambahan | Cakupan |
|---|---|---|---|
| 1 | 1–3 | 79 | 79 |
| 2 | 4–6 | 49 | 128 |
| 3 | 7–9 | 68 | 196 |
| 4 | 10–12 | 56 | 252 |
| 5 | 13–15 | 63 | 315 |
| 6 | 16–18 | 35 | 350 |
| 7 | 19–21 | 48 | 398 |
| 8 | 22–24 | 66 | 464 |
| 9 | 25–27 | 46 | 510 |
| 10 | 28–30 | 86 | 596 |
| 11 | 31–34 | 70 | 666 |
| 12 | 35–38 | 92 | 758 |
| 13 | 39–42 | 93 | 851 |
| 14 | 43–46 | 94 | 945 |
| 15 | 47–50 | 74 | 1.019 |
| 16 | 51–54 | 67 | 1.086 |
| 17 | 55–58 | 60 | 1.146 |
| 18 | 59–62 | 66 | 1.212 |
| 19 | 63–66 | 80 | **1.292 ✅** |

⚠️ **Pasal panjang:** 37=38 · 10=34 · 30=33 · 14=32 · 43=28 · 44=28 — wajib ditulis lengkap.
🗂️ **Bukti:** 19 berkas batch diarsipkan ke `bible/backup/komentar-batch-yesaya/`.
➕ **Kitab baru = 3 langkah tambahan:** (1) `data/komentar/<bookId>.json` kerangka · (2) daftarkan di
`DATA_FILES` `tools/build-lab3.js` · (3) `muatData('komentar-<bookId>', …)` + gabung ke `komentarData`
di `lab3.html` (±baris 3215). ⚠️ Sudah dikerjakan untuk 23 (Yesaya), 4 (Bilangan), 26 (Yehezkiel), 2 (Keluaran), **42 (Lukas)**. Lalu di ANodes: `siapkan-data-penguat.js` → `buat-1-berkas.js`.

### ✅ HASIL: BILANGAN TUNTAS — 36 pasal · 1.288 ayat (20 giliran · 2 hari · 19–20 Sep 2026 · **kitab LAMA ⇒ hanya GAYA ditulis ulang**)

| Hal | Sebelum | Sesudah |
|---|---|---|
| Cakupan | belum ada | ✅ **Bilangan 1–36 = 1.288 ayat** |
| `data/komentar/4.json` | — | **258,4 KB** |
| `android/lab3-offline.html` | 12,99 MB | **13,24 MB** |
| **Total penguat** | 7.721 ayat | **9.009 ayat** (6 kitab tuntas · **29,0 % Alkitab**) |

✅ **Dibuktikan** — `cek-penguat.js 4` per pasal cocok semua
(p1=54 · p2=34 · p3=51 · p7=89 · p16=50 · p26=65 · p31=54 · p33=56 · p36=13) ·
`4.1.1 → ADA` · `4.36.13 → ADA` · tidak ada kunci kembar.

| Giliran | Pasal | Tambahan | Cakupan |
|---|---|---|---|
| 1 | 1–2 | 88 | 88 |
| 2 | 3–4 | 100 | 188 |
| 3 | 5–6 | 58 | 246 |
| 4 | 7 | 89 | 335 |
| 5 | 8–10 | 85 | 420 |
| 6 | 11–12 | 51 | 471 |
| 7 | 13–14 | 78 | 549 |
| 8 | 15 | 41 | 590 |
| 9 | 16 | 50 | 640 |
| 10 | 17–18 | 45 | 685 |
| 11 | 19–20 | 51 | 736 |
| 12 | 21 | 35 | 771 |
| 13 | 22 | 41 | 812 |
| 14 | 23 | 30 | 842 |
| 15 | 24 | 25 | 867 |
| 16 | 25 | 18 | 885 |
| 17 | 26 | 65 | 950 |
| 18 | 27 | 23 | 973 |
| 19 | 28 | 31 | 1.004 |
| 20 | 29–30 | 56 | 1.060 |
| 21 | 31 | 54 | 1.114 |
| 22 | 32 | 42 | 1.156 |
| 23 | 33 | 56 | 1.212 |
| 24 | 34 | 29 | 1.241 |
| 25 | 35–36 | 47 | **1.288 ✅** |

⚠️ **Pasal panjang:** 26=65 · 33=56 · 1=54 · 31=54 · 3=51 · 16=50 · 4=49 · 14=45 ·
32=42 · 15=41 · 22=41 · 29=40 — wajib ditulis lengkap.
🗂️ **Bukti:** 25 berkas batch diarsipkan ke `bible/backup/komentar-batch-bilangan/`.

### ✅ HASIL: YEHEZKIEL TUNTAS — 48 pasal · 1.273 ayat (25 giliran · 1 hari · 19 Sep 2026)

| Hal | Sebelum | Sesudah |
|---|---|---|
| Cakupan | belum ada | ✅ **Yehezkiel 1–48 = 1.273 ayat** |
| `data/komentar/26.json` | — | **302,1 KB** |
| `android/lab3-offline.html` | 13,24 MB | **13,54 MB** |
| **Total penguat** | 9.009 ayat | **10.282 ayat** (7 kitab tuntas · **±33,1 % Alkitab**) |

✅ **Dibuktikan** — `cek-penguat.js 26` per pasal cocok semua (p15=8 · **p16=63** · p20=49 · p23=49 · p40=49 · p48=35) · `26.1.1 → ADA` · `26.48.35 → ADA` · tidak ada kunci kembar.

| Giliran | Pasal | Tambahan | Cakupan |
|---|---|---|---|
| 1 | 1–2 | 38 | 38 |
| 2 | 3–4 | 44 | 82 |
| 3 | 5–6 | 31 | 113 |
| 4 | 7–8 | 45 | 158 |
| 5 | 9–10 | 33 | 191 |
| 6 | 11–12 | 53 | 244 |
| 7 | 13–14 | 46 | 290 |
| 8 | 15–16 | 71 | 361 |
| 9 | 17 | 24 | 385 |
| 10 | 18 | 32 | 417 |
| 11 | 19–20 | 63 | 480 |
| 12 | 21–22 | 63 | 543 |
| 13 | 23–24 | 76 | 619 |
| 14 | 25–26 | 38 | 657 |
| 15 | 27–28 | 62 | 719 |
| 16 | 29–30 | 47 | 766 |
| 17 | 31–32 | 50 | 816 |
| 18 | 33–34 | 64 | 880 |
| 19 | 35–36 | 53 | 933 |
| 20 | 37–38 | 51 | 984 |
| 21 | 39–40 | 78 | 1.062 |
| 22 | 41–42 | 46 | 1.108 |
| 23 | 43–44 | 58 | 1.166 |
| 24 | 45–46 | 49 | 1.215 |
| 25 | 47–48 | 58 | **1.273 ✅** |

⚠️ **Pasal panjang:** 16=63 · 20=49 · 23=49 · 40=49 · 36=38 · 27=36 · 48=35 · 33=33 — wajib ditulis lengkap.
⚠️ **Yehezkiel 15 hanya 8 ayat** (terpendek) — **jangan menebak**, selalu pakai `lihat-pasal.js`.
🗂️ **Bukti:** 25 berkas batch diarsipkan ke `bible/backup/komentar-batch-yehezkiel/`.

### ✅ HASIL: KELUARAN TUNTAS — 40 pasal · 1.213 ayat (20 giliran · 1 hari · 19 Sep 2026)

| Hal | Sebelum | Sesudah |
|---|---|---|
| Cakupan | belum ada | ✅ **Keluaran 1–40 = 1.213 ayat** |
| `data/komentar/2.json` | — | **258,7 KB** |
| `android/lab3-offline.html` | 13,54 MB | **13,79 MB** |
| **Total penguat** | 10.282 ayat | **11.495 ayat** (8 kitab tuntas · **±37,0 % Alkitab**) |

✅ **Dibuktikan** — `cek-penguat.js 2` per pasal cocok semua (p11=10 · **p12=51** · p25=40 · p29=46 · p39=43 · p40=38) · `2.1.1 → ADA` · `2.40.38 → ADA` · tidak ada kunci kembar.
⚠️ **Kitab baru** ⇒ 3 langkah tambahan dikerjakan: kerangka `2.json` · `DATA_FILES` `build-lab3.js` · `muatData('komentar-2')` di `lab3.html`.

| Giliran | Pasal | Tambahan | Cakupan |
|---|---|---|---|
| 1 | 1–2 | 47 | 47 |
| 2 | 3–4 | 53 | 100 |
| 3 | 5–6 | 53 | 153 |
| 4 | 7–8 | 57 | 210 |
| 5 | 9–10 | 64 | 274 |
| 6 | 11–12 | 61 | 335 |
| 7 | 13–14 | 53 | 388 |
| 8 | 15–16 | 63 | 451 |
| 9 | 17–18 | 43 | 494 |
| 10 | 19–20 | 51 | 545 |
| 11 | 21–22 | 67 | 612 |
| 12 | 23–24 | 51 | 663 |
| 13 | 25–26 | 77 | 740 |
| 14 | 27–28 | 64 | 804 |
| 15 | 29–30 | 84 | 888 |
| 16 | 31–32 | 53 | 941 |
| 17 | 33–34 | 58 | 999 |
| 18 | 35–36 | 73 | 1.072 |
| 19 | 37–38 | 60 | 1.132 |
| 20 | 39–40 | 81 | **1.213 ✅** |

⚠️ **Pasal panjang:** 12=51 · 29=46 · 28=43 · 39=43 · 25=40 · 30=38 · 36=38 · 40=38 · 26=37.
⚠️ **Keluaran 11 hanya 10 ayat** (terpendek) & **12 = 51 ayat** (terpanjang) — **jangan menebak**, pakai `lihat-pasal.js`.
🗂️ **Bukti:** **40 berkas batch** diarsipkan ke `bible/backup/komentar-batch-keluaran/`.

### ✅ HASIL: LUKAS TUNTAS — 24 pasal · 1.151 ayat (12 giliran · 1 hari · 19 Sep 2026)

| Hal | Sebelum | Sesudah |
|---|---|---|
| Cakupan | belum ada | ✅ **Lukas 1–24 = 1.151 ayat** |
| `data/komentar/42.json` | — | **230,7 KB** |
| `android/lab3-offline.html` | 13,79 MB | **14,02 MB** |
| **Total penguat** | 11.495 ayat | **12.646 ayat** (9 kitab tuntas · **±40,7 % Alkitab**) |

✅ **Dibuktikan** — `cek-penguat.js 42` per pasal cocok semua
(p1=80 · p2=52 · p8=56 · p9=62 · p12=59 · **p22=71** · p23=56 · p24=53) ·
`42.1.1 → ADA` · `42.24.53 → ADA` · tidak ada kunci kembar.
⚠️ **Kitab baru** ⇒ 3 langkah tambahan dikerjakan: kerangka `42.json` · `DATA_FILES` `build-lab3.js` · `muatData('komentar-42')` di `lab3.html`.

| Giliran | Pasal | Tambahan | Cakupan |
|---|---|---|---|
| 1 | 1 | 80 | 80 |
| 2 | 2–3 | 90 | 170 |
| 3 | 4–5 | 83 | 253 |
| 4 | 6–7 | 99 | 352 |
| 5 | 8–9 | 118 | 470 |
| 6 | 10–11 | 96 | 566 |
| 7 | 12–13 | 94 | 660 |
| 8 | 14–15 | 67 | 727 |
| 9 | 16–17 | 68 | 795 |
| 10 | 18–19 | 91 | 886 |
| 11 | 20–21 | 85 | 971 |
| 12 | 22 | 71 | 1.042 |
| 13 | 23–24 | 109 | **1.151 ✅** |

⚠️ **Pasal panjang:** **1=80** · **22=71** · 9=62 · 12=59 · 8=56 · 23=56 · 11=54 · 24=53 · 2=52 ·
7=50 · 6=49 · 19=48 — wajib ditulis lengkap.
⚠️ **Lukas 17:36 ada** (ayat kurung) — jangan dilewatkan.
🗂️ **Bukti:** **24 berkas batch** diarsipkan ke `bible/backup/komentar-batch-lukas/`.

### ✅ HASIL: AYUB TUNTAS — 42 pasal · 1.070 ayat (22 giliran · 19 Sep 2026)

| Hal | Sebelum | Sesudah |
|---|---|---|
| Cakupan | belum ada | ✅ **Ayub 1–42 = 1.070 ayat** |
| `data/komentar/18.json` | — | **181,5 KB** |
| `android/lab3-offline.html` | 14,02 MB | **14,23 MB** |
| **Total penguat** | 12.646 ayat | **13.716 ayat** (10 kitab tuntas · **±44,1 % Alkitab**) |

✅ **Dibuktikan** — `cek-penguat.js 18` per pasal cocok **semua** (42 pasal):
p25=6 (terpendek) · p38=41 (terpanjang) · p31=40 · p34=37 · p33=33 · p36=33 · p30=31 ·
p1=22 · p42=17 · `18.1.1 → ADA` · `18.42.17 → ADA` · tidak ada kunci kembar.
⚠️ **Kitab baru** ⇒ 3 langkah tambahan dikerjakan: kerangka `18.json` · `DATA_FILES` `build-lab3.js` · `muatData('komentar-18')` di `lab3.html`.

| Giliran | Pasal | Tambahan | Cakupan |
|---|---|---|---|
| 1 | 1–2 | 35 | 35 |
| 2 | 3–4 | 47 | 82 |
| 3 | 5–6 | 57 | 139 |
| 4 | 7–8 | 43 | 182 |
| 5 | 9–10 | 57 | 239 |
| 6 | 11–12 | 45 | 284 |
| 7 | 13–14 | 50 | 334 |
| 8 | 15–16 | 57 | 391 |
| 9 | 17–18 | 37 | 428 |
| 10 | 19–20 | 58 | 486 |
| 11 | 21 | 34 | 520 |
| 12 | 22 | 30 | 550 |
| 13 | 23–24 | 42 | 592 |
| 14 | 25–26 | 20 | 612 |
| 15 | 27–28 | 51 | 663 |
| 16 | 29–30 | 56 | 719 |
| 17 | 31–32 | 62 | 781 |
| 18 | 33–34 | 70 | 851 |
| 19 | 35–36 | 49 | 900 |
| 20 | 37–38 | 65 | 965 |
| 21 | 39–40 | 54 | 1.019 |
| 22 | 41–42 | 51 | **1.070 ✅** |

⚠️ **Pasal panjang:** **38=41** · **31=40** · 34=37 · 33=33 · 36=33 · 30=31 · 39=30 ·
28=28 · 5=27 · 3=26 — wajib ditulis lengkap.
⚠️ **Ayub 25 hanya 6 ayat** (terpendek) & **Ayub 26 hanya 14 ayat**
— **jangan menebak**, selalu pakai `lihat-pasal.js`.
⚠️ **Cacat `dan dan` muncul 2×** (18-21 & 18-22) — ditangkap pemeriksa sebelum gabung.
Selalu jalankan pemeriksa `dan dan` dulu — **alat `tambah-komentar.js` tidak memeriksanya**.
⚠️ **Salah hitung "dinyatakan dengan N hal"** muncul 5× (33.29 · 37.23 · 38.11 · 42.8 · 42.11)
— diperbaiki sendiri sebelum gabung. Ayat panjang wajib dihitung ulang.
🗂️ **Bukti:** **42 berkas batch** diarsipkan ke `bible/backup/komentar-batch-ayub/`.

### ✅ HASIL: ULANGAN TUNTAS — 34 pasal · 959 ayat (15 giliran · 19 Sep 2026) — **kitab BARU**

| Hal | Sebelum | Sesudah |
|---|---|---|
| Berkas `data/komentar/5.json` | ❌ belum ada | ✅ **ada** (238,2 KB) |
| Cakupan Ulangan | 0 ayat | ✅ **pasal 1–34 = 959 ayat (100 %)** |
| `tools/build-lab3.js` | 10 kitab | ➕ `data/komentar/5.json` |
| `lab3.html` | 10 × `muatData` | ➕ `muatData('komentar-5', …)` + gabung `komentarData` |
| `android/lab3-offline.html` | 14,20 MB | **14,43 MB** |
| **Total penguat** | 13.716 ayat | **14.675 ayat** (11 kitab tuntas · ±47,2 % Alkitab) → **15.485 ayat** (12 kitab · ±49,8 %) |

| Giliran | Pasal | Tambahan | Cakupan |
|---|---|---|---|
| 1 | 1–2 | 83 | 83 |
| 2 | 3–4 | 78 | 161 |
| 3 | 5–6 | 58 | 219 |
| 4 | 7–8 | 46 | 265 |
| 5 | 9–10 | 51 | 316 |
| 6 | 11–14 | 111 | 427 |
| 7 | 15–16 | 45 | 472 |
| 8 | 17–18 | 42 | 514 |
| 9 | 19–21 | 64 | 578 |
| 10 | 22–24 | 77 | 655 |
| 11 | 25–27 | 64 | 719 |
| 12 | 28 | 68 | 787 |
| 13 | 29–31 | 79 | 866 |
| 14 | 32 | 52 | 918 |
| 15 | 33–34 | 41 | **959 ✅** |

✅ **Dibuktikan** — `cek-penguat.js 5` → **34 pasal cocok semua** (p28=68 terpanjang · p32=52 ·
p4=49 · p1=46 · p34=12 terpendek) · **berkas terdaftar → ADA** · `5.1.1 → ADA` · `5.34.12 → ADA` ·
tidak ada kunci kembar.
🗂️ **Bukti:** 15 berkas batch diarsipkan ke `bible/backup/komentar-batch-ulangan/`.

⚠️ **Kitab BARU ⇒ 3 langkah setup WAJIB lebih dulu** (kerangka `5.json` · `DATA_FILES` `build-lab3.js` ·
`muatData('komentar-5')` + gabung di `lab3.html` ±baris 3235). Kalau tidak →
`cek-penguat.js` lapor “BERKAS INI BELUM ADA DI BUILD”.

➕ **PERKAKAS BARU `tools/bersih-dan-dan.js`** — pembersih `dan dan` / `, ,` / spasi ≥2,
**WAJIB** dijalankan **SEBELUM** `tambah-komentar.js` (alat itu **tidak** memeriksa cacat ini).
➕ **PERKAKAS BARU `tools/cek-hitung-hal.js`** — pemeriksa hitungan **“dinyatakan dengan N hal”**
(gaya tulisan penguat selalu berpola itu; salah hitung paling sering terjadi pada ayat panjang).
⚠️ **Pelajaran:** pembersih WAJIB bekerja pada **NILAI JSON** saja. Versi pertama saya
`replace` seluruh isi berkas → **indenasi 2 spasi dirapatkan jadi 1** dan berkas jadi berantakan.
Sudah diperbaiki: baca JSON → bersihkan nilai → tulis ulang (`JSON.stringify(data,null,2)`).
⚠️ **Pelajaran pemeriksa:** kata **“serta”** JANGAN dihitung sebagai pemisah rincian —
kata itu sering ada DI DALAM rincian (mis. “tembok tinggi-tinggi **serta** pintu-pintu gerbang”).
Pemisah sah hanya **“, dan ”** dan **“; ”**.
⚠️ **Rekap salah hitung tertangkap `cek-hitung-hal.js` (19 Sep 2026):** 18 (1–21) + 3 (22–24) +
2 (25–27) + 2 (28) + **4 (29–31)** + **6 (32)** + **2 (33–34)** = **37** — semuanya diperbaiki
**sebelum** digabung. Tanpa alat ini, 37 kesalahan masuk ke data akhir.

⏭️ **SESUDAH ULANGAN: kitab ke-12 = 1 SAMUEL** (bookId **9** · 31 pasal · **810 ayat**) —
kitab **BARU** ⇒ **3 langkah setup WAJIB** (kerangka `9.json` · `DATA_FILES` `build-lab3.js` ·
`muatData('komentar-9')` + gabung di `lab3.html` ±baris 3235) — ✅ **SUDAH SELESAI 19 Sep 2026**
(1 Samuel **TUNTAS 810 ayat · GAYA TAFSIR**) — lihat **0a00a7**.
⚠️ **Pasal panjang Ulangan (arsip):** **28=68** (terpanjang) · 32=52 · 4=49 · 1=46 · 2=37.
⚠️ **Ulangan 34 hanya 12 ayat** (terpendek).

### ✅ HASIL: 1 SAMUEL TUNTAS — 31 pasal · 810 ayat (12 giliran · 19 Sep 2026) — **kitab BARU · GAYA TAFSIR**

| Hal | Sebelum | Sesudah |
|---|---|---|
| Berkas `data/komentar/9.json` | ❌ belum ada | ✅ **ada** (267,6 KB) |
| Cakupan 1 Samuel | 0 ayat | ✅ **pasal 1–31 = 810 ayat (100 %)** |
| `tools/build-lab3.js` | 11 kitab | ➕ `data/komentar/9.json` |
| `lab3.html` | 11 × `muatData` | ➕ `muatData('komentar-9', …)` + gabung `komentarData` |
| `android/lab3-offline.html` | 14,43 MB | **14,69 MB** |
| **Total penguat** | 14.675 ayat | **15.485 ayat** (12 kitab tuntas · ±49,8 % Alkitab) |

| Giliran | Pasal | Tambahan | Cakupan |
|---|---|---|---|
| 1 | 1 | 28 | 28 |
| 2 | 2 | 36 | 64 |
| 3 | 3–4 | 43 | 107 |
| 4 | 5–7 | 50 | 157 |
| 5 | 8–10 | 76 | 233 |
| 6 | 11–13 | 63 | 296 |
| 7 | 14–15 | 87 | 383 |
| 8 | 16–18 | 111 | 494 |
| 9 | 19–22 | 104 | 598 |
| 10 | 23–25 | 95 | 693 |
| 11 | 26–28 | 62 | 755 |
| 12 | 29–31 | 55 | **810 ✅** |

✅ **Dibuktikan** — `cek-penguat.js 9` → **31 pasal cocok semua** (p17=58 terpanjang · p14=52 ·
p25=44 · p20=42 · p2=36 · p29=11 terpendek) · `9.1.1 → ADA` · `9.31.13 → ADA` · **berkas
terdaftar ADA** · tidak ada kunci kembar.
✅ **GAYA TAFSIR terbukti** (`cek-gaya-penguat.js 9`): **pola “N hal” 0 %** · **kata ulang 33 %** ·
**panjang 200 %** — paling detail dari seluruh 13 kitab.
⚠️ **Pasal panjang 1 Samuel:** **17=58** · **14=52** · 25=44 · 20=42 · 2=36 · 15=35 · 30=31 ·
18=30 · 23=29 · 1=28 · 9=27 · 10=27 · 12=25 · 26=25 · 28=25.
⚠️ **Terpendek:** 29=11 · 5=12 · 27=12 · 31=13.
⚠️ **6 ayat cacat tulisan** ketemu & diperbaiki sebelum gabung (`9.6.4` · `9.6.5` · `9.16.16` ·
`9.17.11` · `9.20.31` · `9.20.42`) — sebab cacat `dan dan`.
🗂️ **Bukti:** **31 berkas batch** diarsipkan ke `bible/backup/komentar-batch-1samuel/`.

⚠️ **Kitab BARU ⇒ 3 langkah setup WAJIB lebih dulu** (kerangka `9.json` · `DATA_FILES` `build-lab3.js` ·
`muatData('komentar-9')` + gabung di `lab3.html` ±baris 3235).
ℹ️ **Hitungan per pasal 1 Samuel (SUMBER KEBENARAN — jangan menebak):**
`1=28 · 2=36 · 3=21 · 4=22 · 5=12 · 6=21 · 7=17 · 8=22 · 9=27 · 10=27 · 11=15 · 12=25 ·
13=23 · 14=52 · 15=35 · 16=23 · 17=58 · 18=30 · 19=24 · 20=42 · 21=15 · 22=23 · 23=29 ·
24=22 · 25=44 · 26=25 · 27=12 · 28=25 · 29=11 · 30=31 · 31=13` = **810 ayat**

### ⚠️ CACAT NYATA 19 Sep 2026 — SIMPANAN LAMA IndexedDB MENUTUPI DATA BARU (jangan diulang)

> Gejala: Yesaya **sudah tuntas** di `C:\data\bible` (1.292 ayat) & `siapkan-data-penguat.js`
> melaporkan **5 kitab · 7.721 ayat** — TETAPI halaman 🖊 Pembaca Penguat **masih menampilkan 4 kitab**.
> (Kejadian sama bisa terulang tiap kitab baru ditambah — terakhir Ayub: berkas 10 kitab · 13.716 ayat.)

**Sebabnya (diperiksa, bukan diduga):** `plugin/penguat/penguat.js → muat()` membaca
**IndexedDB lebih dulu**; simpanan lama (4 kitab) dianggap sah → berkas data yang baru **tidak dibaca**.
⇒ **`siapkan-data-penguat.js` saja TIDAK CUKUP** kalau simpanan lama masih ada.

**Perbaikan (SUDAH terpasang):**
1. `tools/siapkan-data-penguat.js` menulis **`meta.sidik`** = `jumlahKitab-jumlahAyat-isi per kitab`
   (contoh lama: `8-11495-…` · **contoh TERBARU (14 kitab):** `14-16996-1:1533,2:1213,4:1288,5:959,9:810,10:695,11:816,18:1070,19:2461,23:1292,24:1364,26:1273,40:1071,42:1151-c9eaa3cd`).
2. `plugin/penguat/penguat.js → muat()`: **BERKAS DATA dibaca lebih dulu**, lalu simpanan IndexedDB
   dipakai **hanya kalau sidiknya SAMA**; sidik beda → simpanan **ditimpa** dengan yang baru.

⚠️ **Aturan baru:** setiap menambah kitab penguat, cukup jalankan
`node tools/siapkan-data-penguat.js` → `node tools/buat-1-berkas.js`.
**Jangan** minta Bapak menghapus IndexedDB manual — sekarang beres sendiri.

**Cara membuktikan (bukan menebak):**

| # | Periksa |
|---|---|
| 1 | `node tools/siapkan-data-penguat.js` → harus tertulis **14 kitab · 16.996 ayat** + baris **sidik data** |
| 2 | Buka halaman → Console: `ANodesPenguat.daftarKitab().length` → **14** |
| 3 | `ANodesPenguat.jumlahAyat(10)` → **695** · `ANodesPenguat.jumlahAyat(11)` → **816** · `ANodesPenguat.jumlahAyat(9)` → **810** · `ANodesPenguat.jumlahAyat(5)` → **959** · `ANodesPenguat.jumlahAyat(4)` → **1288** · `ANodesPenguat.jumlahAyat(26)` → **1273** · `ANodesPenguat.jumlahAyat(2)` → **1213** |
| 4 | Uji cepat: blok **K47-08/09/10/11/13h/13j/13k/13l/18** menyebut **14 kitab** & **16.996 ayat** |



### 🔧 Perkakas kerja (dibuat 18 Sep 2026, ada di `C:\data\bible\tools\`)

| Alat | Guna |
|---|---|
| **`lihat-pasal.js`** | `node tools/lihat-pasal.js 40 6` → teks satu pasal. Tanpa nomor pasal → daftar pasal + jumlah ayat. |
| **`tambah-komentar.js`** | `node tools/tambah-komentar.js data/komentar/_batch-40-4.json` → **cadangan otomatis** + gabung + urutkan + lapor berapa ditambah/**ditimpa** + **periksa kunci kembar** + **periksa nomor ayat ada di Alkitab**. |
| **`bersih-dan-dan.js`** | **WAJIB sebelum `tambah-komentar.js`** — membersihkan `dan dan` / `, ,` / spasi ≥2 (alat itu **tidak** memeriksanya). |
| **`cek-hitung-hal.js`** | Memeriksa hitungan **“dinyatakan dengan N hal”** (gaya RINCIAN); salah hitung paling sering pada ayat panjang. |
| **`cek-penguat.js`** | `node tools/cek-penguat.js` → ringkasan cakupan per pasal + **membuktikan kunci benar-benar masuk** ke berkas build. |
| **`cek-gaya-penguat.js`** | `node tools/cek-gaya-penguat.js` → **bukti gaya**: berapa % ayat berpola “N hal” · % kata ulang · % panjang. Untuk pekerjaan **tafsir ulang** ini **WAJIB tiap giliran**. |

**URUTAN TIAP LANGKAH (jangan dibalik):**
```
0. SETUP kitab BARU (hanya kalau berkas belum ada): kerangka data/komentar/<bookId>.json
   + DATA_FILES build-lab3.js + muatData di lab3.html. ⚠️ KITAB LAMA ⇒ LANGSUNG ke langkah 1.
1. node tools/lihat-pasal.js <bookId> <pasal>            ← baca teks pasal
2. tulis data/komentar/_batch-<bookId>-<pasal>.json       ← GAYA TAFSIR {bookId, ayat:{"9.1.1":"…"}}
3. node tools/bersih-dan-dan.js <batch>                  ← WAJIB
4. node tools/cek-hitung-hal.js <batch>                  ← WAJIB (gaya TAFSIR: 0 % berpola = normal)
5. node tools/tambah-komentar.js <batch>                 ← cadangan otomatis + gabung (ditimpa: N)
6. node tools/build-lab3.js
7. node tools/cek-penguat.js <bookId>                    ← buktikan kunci masuk (bukan dugaan)
8. node tools/cek-gaya-penguat.js                        ← buktikan pola “N hal” TURUN (tafsir ulang)
9. perbarui angka cakupan di prompt.md + agents.md + CHANGELOG.md
```
⚠️ **1–2 pasal per giliran** (±25–50 ayat) — Bapak memperbolehkan sampai **4 pasal** kalau ayatnya pendek.
⚠️ **Bentuk data `alkitab-tb.json`:** `d.kitab` = **ARRAY 0–65** (❌ **tidak** punya properti `no`)
→ kitab bookId `n` = **`d.kitab[n - 1]`**. `d.kitab[i].pasal` = array; tiap pasal punya `no` + `ayat[]`.

### ⚠️ 2 PELAJARAN dari pekerjaan Matius (jangan diulang)

1. **Pakai ANGKA dari alat, jangan menebak ukuran berkas.** `cek-penguat.js` menangkap
   **angka yang salah saya tulis** (`29,5 KB` padahal sebenarnya **25,9 KB**).
2. **Kunci kembar berbahaya.** Saya pernah menulis `40.19.22` **dua kali** dalam satu berkas batch
   — JSON menyimpan yang terakhir saja tanpa peringatan. Alat sekarang **menolaknya** (+ memeriksa
   nomor ayat benar-benar ada di Alkitab).

### ⏭️ BERIKUTNYA

✅🎉 **K45 TUNTAS SELURUH ALKITAB — 66 KITAB · 31.102 AYAT = 100 % ALKITAB (21 Sep 2026)** — lihat **0a00b8**.
✅🎉 **10 KITAB TAFSIR ULANG SELESAI SEMUA 20 Sep 2026** — Lukas (1.151) · Ayub (1.070) · Keluaran (1.213) · Ulangan (959) · Yesaya (1.292) · Yehezkiel (1.273) · Bilangan (1.288) · Kejadian (1.533) · Yeremia (1.364) · **Mazmur (2.461)** = **13.604 ayat** ditulis ulang ke **GAYA TAFSIR**.
✅ **Kitab ke-13 = 2 SAMUEL TUNTAS (19 Sep 2026)** — 24 pasal · **695 ayat** · 13 giliran · `10.json` **294,9 KB** · gaya **TAFSIR** (pola “N hal” **0 %** · ulang **22 %** TERENDAH).
✅ **Mazmur TUNTAS (20 Sep 2026)** — 150 pasal · **2.461 ayat** · 35 giliran · `19.json` **1.009,5 KB** · pola **0 %** · ulang **28 %** · panjang **414 %** · sidik **`-0cbdb8de`** · penanda **`v19Sep-q`**.
⏭️ **BERIKUTNYA = K45 i** = **SISTEM plugin penguat yang MENEMPEL DI CATATAN** (papan **B urut 1**) —
✅ **isi Alkitab sudah LENGKAP 100 %** (66 kitab · 31.102 ayat), sekarang giliran **sistemnya**.
⬜ **K45 i** = pola plugin **📚 Kamus** — penguat tampil/terbuka **di dalam catatan** (bukan halaman mandiri
seperti K47). Cara & urutan: **0a00a7** & memory `/memories/repo/tafsir-ulang-10-kitab.md`.
➕ **PERKAKAS BARU (19 Sep 2026):** **`tools/bersih-dan-dan.js`** — pembersih cacat `dan dan` / `, ,` /
spasi ≥2 yang **WAJIB** dijalankan **SEBELUM** `tambah-komentar.js` (alat itu **tidak** memeriksanya) ·
**`tools/cek-hitung-hal.js`** — pemeriksa hitungan **“dinyatakan dengan N hal”**.
⚠️ **Pelajaran:** pembersih WAJIB bekerja pada **NILAI JSON** saja — versi pertama saya `replace`
seluruh isi berkas → **indenasi 2 spasi dirapatkan jadi 1** dan berkas jadi berantakan.
⚠️ **Pelajaran pemeriksa:** kata **“serta”** JANGAN dihitung sebagai pemisah rincian —
kata itu sering ada DI DALAM sebuah rincian (mis. “tembok tinggi-tinggi **serta** pintu-pintu gerbang”)
→ menimbulkan peringatan palsu. Pemisah sah hanya **“, dan ”** dan **“; ”**.
⚠️ **Pelajaran pembersih (19 Sep 2026):** pola `dan dan` **WAJIB pakai lookahead** `dan dan(?![a-z])` —
*“mata air **dan dan**au”* adalah bahasa Indonesia yang BENAR (danau = lake), jangan dianggap cacat.
📊📊 **2 SAMUEL TUNTAS: 2 Samuel 1–24 = 695 ayat (100 %)** · berkas `10.json` **294,9 KB** · build **14,91 MB** · **total penguat 16.180 ayat (±52 % Alkitab · 13 kitab tuntas)**.
➕ **K47 (19 Sep 2026): plugin 🖊 Pembaca Penguat (MANDIRI)** — halaman baca hasil penguat (sekarang **66 kitab · 31.102 ayat · 12.691,7 KB**) · **tidak menyentuh catatan** · blok **K47: 0 gagal** · HP **24,44 MB**.
> 🔍 **K47b — halaman penguat DIPERJELAS (19 Sep 2026):** Bapak mengira *“Matius baru sampai 25 pasal, seharusnya 28”* —
> ternyata **angka itu NOMOR AYAT**, bukan jumlah pasal (Matius 1 memang 25 ayat).
> Data **SUDAH lengkap** (`40.json` 1.071 ayat · p26=75 · p27=66 · p28=20 · **sekarang 66 kitab 31.102 ayat**).
> ⇒ ditambahkan baris **“Pasal n dari m pasal — ganti pasal lewat daftar ▾ di bar atas”** (`.pg-posisi`) +
> label **“Ayat — klik untuk menuju penguatnya:”** (`.pg-lbl-ayat`).
> ⚠️ **PELAJARAN: kalau Bapak bilang “pasal X–Y kurang”, PERIKSA dulu apakah itu kebingungan
> nomor PASAL vs nomor AYAT** — jangan langsung menambah data.
🔴🔴 **ISI ALKITAB SELESAI TOTAL (21 Sep 2026) — 66 KITAB · 31.102 AYAT** — ✅ **10 kitab tafsir ulang selesai semua** (Lukas · Ayub · Keluaran · Ulangan · Yesaya · Yehezkiel · Bilangan · Kejadian · Yeremia · Mazmur) — lihat **0a00b3** · ✅ **seluruh kitab BARU (PL + PB) selesai 20–21 Sep** — lihat **0a00b5** + **0a00b8**.
➡️ **BERIKUTNYA = K45 i** — **SISTEM plugin penguat yang MENEMPEL DI CATATAN** (papan **B urut 1**): penguat
terbuka **di dalam catatan** (pola plugin 📚 Kamus), ❌ bukan halaman mandiri K47 yang sudah ada.
⏭️ **Urutan langkah (jangan dibalik) — hanya perlu kalau ada penguat yang disunting:**
```
0. SETUP kitab BARU: kerangka data/komentar/<bookId>.json + DATA_FILES build-lab3.js + muatData di lab3.html
1. node tools/lihat-pasal.js <bookId> <pasal>
2. tulis data/komentar/_batch-<bookId>-<pasal>.json
3. node tools/bersih-dan-dan.js data/komentar/_batch-<bookId>-<pasal>.json   ← WAJIB
4. node tools/cek-hitung-hal.js data/komentar/_batch-<bookId>-<pasal>.json   ← WAJIB
5. node tools/tambah-komentar.js data/komentar/_batch-<bookId>-<pasal>.json
6. node tools/build-lab3.js
7. node tools/cek-penguat.js <bookId>                                        ← buktikan masuk
```
Setelah kitab TUNTAS → **urutan penutup**: `siapkan-data-penguat.js` + `buat-1-berkas.js` (SEKALI) +
naikkan penanda versi `plugin/penguat/tampilan.js` + perbarui uji K47 + arsipkan batch + perbarui dokumen.
Setelah isi cukup → baru **K45 i** (sistem plugin `plugin/penguat/` di ANodes).

> ⚠️ **lab3 memakai `fetch()`** (dijalankan lewat server `start.bat`). **ANodes murni `file://`**
> ⇒ data **WAJIB ditanam `<script src>`** (pola `plugin/alkitab/data/alkitab-tb.js`) saat
> **K45 i** dikerjakan nanti — ❌ jangan salin mentah dari lab3.
> **SOP lengkap:** `rencanakerja.md` bagian **16.2 B2** · `bible/prompt.md` baris **741+**.

## 0a00a6. 🔎 I-14 (18 Sep 2026) — **“PENGUAT AYAT”** ✅ **SUDAH ADA & BERFUNGSI di lab3**

> Bapak: *“coba telusuri dalam folder `C:\data\bible` **sudah dibuatkan library** atau
> Amplified Bible **bahkan sudah di terjemahkan dalam bahasa indonesia**.. karena lab3
> **sudah berfungsi** hanya masih **belum lengkap**.. **sudah ada dan sudah berfungsi**”*

⚠️ **PELAJARAN TERPENTING — pemeriksaan pertama saya KURANG DALAM.**
Saya hanya melihat `bible\android\lab3-offline.html` (11,9 MB) dan `bible\data\komentar\`
lalu menyimpulkan “belum ada / Amplified Indonesia tidak ada”. **SALAH.**
Yang benar: **`C:\data\bible\lab3.html` (142,8 KB)** = **lab paling baru & paling lengkap**,
dan di situ fiturnya **sudah hidup**.

⇒ **ATURAN BARU:** kalau Bapak bilang “sudah ada / sudah berfungsi”, **telusuri SELURUH
`C:\data`** — jangan hanya folder yang sedang dipakai, dan jangan berhenti pada berkas
`*-offline.html` yang besar. **Berkas kecil (142 KB) justru lab terbaru.**

### Apa itu sebenarnya (angka terukur, bukan dugaan)

| Hal | Fakta |
|---|---|
| Nama di lab3 | **“Penguat Alkitab”** = **komentar/tafsiran per ayat** — ❌ **bukan** kamus istilah |
| Tempat | `bible\lab3.html` ✅ · `bible\android\lab3-offline.html` ✅ · `bible\tools\build-apk\work\assets\lab3-offline.html` ✅ · ±40 salinan `bible\backup\lab3.html.bak-*` ✅ · `lab2.html` · `lab1-data.js` · `android\alkitab-offline.html` ❌ |
| ❌ Di ANodes | **BELUM ADA** — pencarian `komentarData`/`ab-komentar`/`p-komentar` di seluruh `C:\data\ANodes` = **0 hasil** |
| Data | `bible\data\komentar\` — **14 kitab** (1 · 2 · 4 · 5 · 9 · 10 · 11 · 18 · 19 · 23 · 24 · 26 · 40 · 42) · **16.996 ayat** · **3,57 MB** |
| Dari total | **16.996 / 31.102 ayat = ±55 %** · sisa 52 kitab (2 Raja-raja · dst) |
| Sumber isi | *“Ringkasan komentar **public domain** (tradisi **JFB/Matthew Henry**), diterjemahkan ke Indonesia”* + **tafsir GAYA TAFSIR** (keterangan baru) — **dikurasi**, ❌ bukan AI menebak |
| Bentuk kunci | `"40.1.1"` = `bookId.pasal.ayat` (sama pola dengan `silang.json` & `kamus.json`) |

### Nomor baris penting di `bible\lab3.html` (kalau perlu dibaca lagi)

```
237   CSS .ab-komentar  (latar krem #faf6ec · garis kiri cokelat 3px #b07d2b · huruf #5a4a26)
403   CSS .p-komentar
1288  let komentarData = {};   // penguat/komentar ayat → { ayat: { "bookId.pasal.ayat": teks } }
1689  dipakai di PANEL GALI AYAT      → <div class="p-komentar">🖊 <em>…</em></div>
2495  dipakai di HALAMAN BACA PASAL   → kd.className = 'ab-komentar'; '🖊 ' + kom
3215  muatData('komentar-40', 'data/komentar/40.json').catch(() => ({ ayat: {} }))
3220  komentarData = (komentar && komentar.ayat) ? komentar.ayat : {}
```

⚠️ **lab3 memakai `fetch()`** (baris 3203) karena dijalankan lewat server (`start.bat`).
**ANodes murni `file://`** ⇒ data **WAJIB ditanam `<script src>`** (pola
`plugin/alkitab/data/alkitab-tb.js`) — ❌ **jangan salin mentah** dari lab3.

### SOP melengkapi isinya (sudah ada di `bible/prompt.md` baris 757–766)

1. Baca dulu teks pasal dari `data/alkitab-tb.json` (supaya nomor ayat akurat).
2. Susun komentar per ayat (ringkas ±1 kalimat) → tulis ke `40.json` key `40.pasal.ayat`.
3. `node tools/build-lab3.js` · 4. perbarui angka cakupan di `prompt.md`.
⚠️ **1–2 pasal per langkah** (±25–40 ayat) — jangan dipaksa banyak sekaligus.
**Status 21 Sep 2026:** 🎉 **SELESAI TOTAL — 66 kitab · 31.102 ayat (100 % Alkitab)** ·
❌ **tidak ada kitab yang belum punya penguat**. Lihat **0a00b8**.
✅ **PRIORITAS tafsir ulang 10 kitab lama = SELESAI SEMUA 20 Sep 2026** (termasuk Mazmur) — lihat **0a00a9** + **0a00aa** + **0a00ab** + **0a00ac** + **0a00ad** + **0a00af** + **0a00b0** + **0a00b1** + **0a00b2** + **0a00b3** + **0a00b4**.

### Usul kerja **K45** (⚠️ butir a–h **SUDAH SELESAI** — tersisa **K45 i** saja)

| Butir | Isi | Status |
|---|---|---|
| a | Mesin `plugin/penguat/penguat.js` + `tools/siapkan-data-penguat.js` → IndexedDB kunci `komentar` | ✅ |
| b | Kotak 🖊 di halaman baca lewat **`tambahPenghias()`** yang sudah ada (❌ tanpa mesin baru) | ✅ |
| c | Tombol cara tampil `'matikan'` ⇄ `'buka'` (`anodes-penguat-cara` → **wajib** di `KUNCI_AMAN`) | ✅ |
| d | Pintu dari tautan ayat di catatan *(pilihan, boleh ditunda)* | ✅ |
| e | **Isi data** — ❌ bukan sekali jadi | ✅ **66 kitab · 31.102 ayat (100 %)** |
| f | Uji blok **K45-xx** + 5 dokumen | ✅ (K47) |
| **i** | **SISTEM plugin penguat yang MENEMPEL DI CATATAN** — papan **B urut 1**, dikerjakan **setelah isi Alkitab lengkap** (✅ sekarang lengkap) | ⏸️ **berikutnya** |

**Rencana lengkap:** `rencanakerja.md` **bagian 16.2** · papan **C. IDE → I-14**.
💡 **MILT** (versi literal Indonesia berkurung `Tuhan (YAHWEH - 2962)` · © Yayasan Lentera
Bangsa, *not public domain, gratis, non-profit*) = **hal TERPISAH**, datanya **belum ada**
di komputer — bisa jadi **K46** kalau nanti diperlukan.

## 0a00a4. ✅ K44 SELESAI (18 Sep 2026) — 🧹 TEMPEL NASKAH → MASUK RAPI KE ANODES

> Bapak: *“misal dari google AI (gemini) minta buatkan artikel .. pada saat di copy paste
> **kurang keren tampilannya** apakah sistem bisa **otomatis merapihkan**? .. kalau saya dapat
> artikel dari website .. copy paste apakah bisa rapih”*
> ✅ **PENEGASAN Bapak (JANGAN salah paham):** *“halaman sabda itu dijadikan **contoh** ..
> **bukan maksud minta rapihkan halaman sabda itu bukan punya saya**.”*
> ⇒ **Ruang lingkup = HASIL PASTE DI ANODES SAJA.** Halaman web sumber **tidak diapa-apakan**.
> Perintah: *“proses K44 #2”* → **pilihan 2**.

**Hasil:** ① **pintu paste dibuka** — tempelan yang memang **naskah bergaya** langsung dirapikan;
② `**SASARAN**` sendiri → **JUDUL BAGIAN** ③ `1. JUDUL` → **JUDUL BAB**
④ tautan Alkitab diringkas (`[1Yohanes 1:3](…)` → `1Yo 1:3`) ⑤ `____` → **tetap baris untuk menulis**
(maks 3, ❌ tidak jadi `<hr>`) ⑥ `**EVALUASI**` **dikecualikan** (bagian untuk menulis)
⑦ `bisaMarkdown()` diluweskan (dulu naskah tanpa `#` ditolak) ⑧ penanda tidak ikut tersimpan.

**Berkas:** `js/editor.js` (`naskahBergaya` · `rapikanNaskah` · `hiaskanNaskah` · `padatkanGaris` ·
`labelAyatDariTeks` · pengait `paste` · `bersihSemuaTanda`) · `js/dokumen.js` (`bisaMarkdown`) ·
`css/app.css` · `tools/uji-cepat.js` (**K44-01…K44-16**).
**Uji:** **166 uji, 0 gagal** · **Versi HP:** **11,67 MB** · **Backup:** `backups/k44-tempel-rapi-20260918-181532/`.

### ⚠️ 3 cacat nyata yang ketemu saat menguji (sudah diperbaiki — JANGAN diulang)

1. **Baris `____` dibiarkan apa adanya** → pengolah markdown membacanya **GARIS PEMISAH `<hr>`** →
   **baris tulisnya HILANG**. Wajib diganti penanda sementara (`%%ANODES_GARIS%%`) sebelum diolah,
   lalu dibuat ulang jadi baris tulis.
2. **Penanda dibuat lewat `<p>` saja** → penanda **menyatu** dengan paragraf lain lewat `<br>`
   (mis. di bawah “EVALUASI”) sehingga **tidak terdeteksi** → pakai **TreeWalker text node**.
3. **`span.naskah-garis` belum dibuang saat menyimpan** → penanda ikut ke berkas. Ikutkan di
   **`bersihSemuaTanda()`**.

### 💡 Pelajaran

- **Mesinnya sering sudah ada** — masalahnya hanya **pintu** (paste dipaksa teks biasa) & **kata kunci**
  (`bisaMarkdown` terlalu ketat). Periksa dulu apa yang sudah dimiliki proyek sebelum menambah mesin baru.
- **Tempelan biasa (pendek) HARUS tetap apa adanya** — jangan merapikan yang tidak perlu.

## 0a00a3. ✅ K43 SELESAI (18 Sep 2026) — 📚 REVISI KAMUS ISTILAH (2 hal)

> Bapak: *“ini sudah benar.. harus ada garis putus2 seperti ini.. **garis putus2 penting ..
> jangan di hilangkan**.. lanjut ... 1. kadang arti kata yg tersedia terbatas / kurang lengkap ..
> **di atas tombol kembali ke catatan** disediakan kolom user bisa ikut melengkapi **hanya terpisah**
> dengan istilah yg tersedia .. 2. didalam kamus istilah kadang ada ayat .. hanya ditambah tombol
> **[full]** disamping ayat `Kejadian 29:35` [full] <- jika diklik **lompat ke alkitab**.. tapi
> setelah lompat kealkitab **bisa lompat kembali**”*

⚠️ **GARIS PUTUS-PUTUS DIPERTAHANKAN** — ditegaskan Bapak; jangan dihilangkan.

| Butir | Hasil |
|-------|-------|
| **a** | **📝 kolom CATATAN BAPAK** di halaman arti — tepat **di ATAS** tombol `[🏠 kembali ke catatan]` · **TERPISAH** dari keterangan kamus (keterangan kamus **tetap utuh & tetap dipakai**) · ada `💾 Simpan catatan` & `🗑 Kosongkan` · bertahan walau pindah istilah |
| **b** | **tombol `[↗ full]`** di samping **tiap chip ayat** → diklik **lompat ke halaman baca Alkitab** pada ayat itu · tombol kembali di Alkitab berubah jadi **📚** → **lompat balik ke kamus** (istilah sama · chip ayat aktif · kolom ayat terisi lagi) |

**Berkas:** `plugin/kamus/tampilan.js` (`entriUntukHalaman` · `catatanBapak` · `simpanCatatanBapak` ·
`bukaFull` · `dariKamus` · `pulihDariAlkitab` · `segarkanTombolKembaliBaca` · tombol `[full]`) ·
`plugin/alkitab/tampilan.js` (`kembali()` **mendelegasikan** ke Kamus) · `css/app.css`
(`.kamus-ay-bungkus` · `.kamus-full` · `.kamus-catatan-*`) · `tools/uji-cepat.js` (**K43-01…K43-15**).
**Uji:** **150 uji, 0 gagal**. **Versi HP:** **11,64 MB**.

### ⚠️ 3 pelajaran penting K43 (jangan diulang)

1. **Catatan Bapak disimpan di field `catatan`, ❌ BUKAN `arti`.** Kalau entri pribadi hanya punya
   `catatan`, halaman arti memakai **keterangan bawaan + catatan Bapak** (`entriUntukHalaman()`).
   Kalau salah taruh di `arti` → keterangan kamus **tertimpa** jadi “belum ada keterangan”.
2. **Titik aman `asalKamus` wajib dibersihkan** di `tutupHalaman()` · `bukaIstilah()` · `bersihkan()`.
   Kalau tidak → label tombol kembali di halaman baca **tertinggal jadi 📚** padahal bukan dari kamus.
3. **Alkitab tidak perlu tahu plugin Kamus ada.** `kembali()` **bertanya dulu**
   (`K47.dariKamus()`), baru **mendelegasikan**. Kamus yang tahu isinya.

## 0a00a2. ✅ K42 SELESAI (18 Sep 2026) — PLUGIN **📚 KAMUS ISTILAH** (butir a–g)

> ⚠️ **PELAJARAN PENTING (18 Sep 2026): kalau Bapak bilang “fitur X belum berfungsi”,
> PERIKSA DULU keadaan kode — jangan langsung berspekulasi.** Hari ini sebabnya sederhana:
> yang sudah ada baru **butir a** (mesin + data); `tampilan.js` masih **kerangka kosong**.
> Melaporkan fakta (bukan dugaan) + memaparkan pilihan + **perkiraan waktu** membuat
> keputusan Bapak cepat.

> Bapak: *“setelah test kamus istilah.. masih belum berfungsi..”* → **diperiksa (bukan diduga):**
> yang sudah ada **baru butir a** (mesin + data); `plugin/kamus/tampilan.js` masih **kerangka
> kosong** → jadi **memang belum berfungsi**. Bapak memilih: *“proses satu2 tapi sampai tuntas..
> tapi dilayar tampilkan progressnya sudah sampai mana.. berapa persen lagi dan berapa menit lagi
> selesai”* → dikerjakan **b → c → d → e → f → g** berurutan dengan progress di layar.

**Berkas:** `plugin/kamus/{plugin,kamus,tampilan}.js` · `plugin/kamus/data/kamus.js` (**hasil alat**,
jangan diedit tangan) · `index.html` (**`#kamus-halaman`** = halaman ke-4) · `css/app.css`
(`.halaman-kamus` / `.kamus-*`) · `js/editor.js` (`tandaiSemuaTanda` · `bersihSemuaTanda`) ·
`js/plugin.js` (teks “belum siap” jadi generik) · `plugin/alkitab/alkitab.js` (+3 sebutan ·
`window.ANodesTandaKelas` · `diDalamTanda()`) · `tools/uji-cepat.js` (blok **K42a–K42g + K42x**).

**📱 Versi HP:** ✅ `ANodes-1berkas.html` **11,60 MB** (data kamus 133,6 KB ikut).
**🧪 Uji:** **135 uji, 0 gagal** (`tools/uji-cepat.js`, ±70 detik). Uji penuh **belum** (menunggu izin).
**💾 Backup:** `backups/kamus-sampai-tuntas-20260918-151541/`.

### ⚠️ 4 CACAT NYATA yang ketemu saat menguji (sudah diperbaiki — JANGAN diulang)

| # | Cacat | Akibat | Perbaikan |
|---|-------|--------|-----------|
| 1 | **`bisaTandai()` masih menuntut penanda `hidup`** | setelah `bersihkan()` (plugin dilepas-pasang / mesin memuat ulang data), `hidup` tetap `false` → **istilah TIDAK ditandai** walau plugin terpasang & data siap. **Inilah sebab Bapak melihat “kamus belum berfungsi”.** | syarat cukup: **plugin terpasang + data siap + cara `'putus'`** · `hidup` diselaraskan sendiri saat penandaan jalan |
| 2 | **`tandaiWadah()` memulihkan kursor hanya kalau ada istilah baru** | saat kata yang diketik **tidak lagi** istilah, tanda lamanya dibongkar → node tempat kursor hilang → **kursor melompat ke awal baris** | kursor dipulihkan kalau `jumlah > 0` **ATAU** `dibongkar > 0` |
| 3 | teks bawaan halaman keterangan plugin | *“Isi Alkitab (ayatnya) belum dimasukkan”* muncul juga di plugin **Kamus** padahal datanya lengkap → **membingungkan Bapak** | teks jadi **generik** di `js/plugin.js`; plugin boleh mengisi `catatanTahap` sendiri |
| 4 | `plugin/kamus/plugin.js` masih `siap: false` | kartu di gudang **tidak menampilkan tombol ⬇ Pasang** (Bapak harus masuk halaman keterangan dulu) | jadi **`siap: true`** (data 392 entri memang sudah ada) |

### ⚙️ Arsitektur risiko terbesar (butir c) — JANGAN diubah tanpa alasan

**DUA plugin menandai satu editor** → diselesaikan dengan **satu daftar kelas bersama** +
**satu pintu**:

```
window.ANodesTandaKelas = ['ay-link', 'kamus-istilah']   ← SATU daftar bersama
        ├─ plugin/alkitab/alkitab.js → diDalamTanda(node)  ← melewati node bertanda MANA PUN
        └─ plugin/kamus/tampilan.js  → acceptNode()        ← idem
        │
js/editor.js → tandaiSemuaTanda()   ← SATU PINTU: ayat dulu → istilah kemudian
        │
Simpan/Ekspor → bersihSemuaTanda()  ← buang SEMUA tanda (ayat + istilah) sekali jalan
```
⚠️ `bukaTanda()` **boleh** `normalize()` — node milik plugin lain masih berupa `<span>`
sehingga tidak ikut tergabung. ❌ Jangan `normalize()` pada node **bertanda**.

### 📐 Ketentuan UI Bapak yang sudah dijalankan (jangan dilanggar)

- **Halaman PENUH** (`.app` **480px** — **sama persis** ukuran catatan), **MENIMPA catatan**,
  ❌ **bukan** panel kecil / panel samping.
- Susunan arti **WAJIB berurutan**: **① keterangan → ② istilah lain → ③ 📖 AYATNYA**.
- **Kolom ayat = SATU wadah** — klik chip lain ⇒ **isi diganti**, ❌ **bukan** kolom baru.
- **`🏠` ⇒ kembali KE KATA yang diklik** (gulir + **sorot kuning** ±4 dtk) — pola
  `ingatAsal`/`kembaliKeCatatan`; cari lewat **nomor urut** dulu, baru teks.
- `↩` = riwayat istilah **30 langkah**.
- ⏸️ **Ayat terkait TIDAK ditaruh di halaman kamus** (keputusan Bapak) → halaman tetap ramping.
- Cara tampil **`'putus'`** (bawaan, garis putus di catatan) ⇄ **`'tombol'`** (tanpa garis —
  **jalan aman** kalau penandaan bermasalah). Kunci `anodes-kamus-cara` · `anodes-kamus-pribadi`
  (keduanya **wajib** ada di `KUNCI_AMAN` alat uji).

## 0a00a. 📚 K42 (17 Sep 2026) — PLUGIN **KAMUS ISTILAH** · **RENCANA LENGKAP** 📄

> Bapak: *“berikut adalah **plugin baru** · **kamus istilah** · bisa pelajari
> `file:///C:/data/bible/android/lab3-offline.html` dan `C:\data\bible\prompt.md` ·
> semoga mencatat dengan baik km bisa pelajari dokumen lain yg menyangkut kamus istilah ·
> setelah km pahami .. **paparkan pada rencana kerja secara mendetail**”*

✅ **Sudah dipelajari:** `lab3-offline.html` (bagian kamus: `buildKamus`, `termRegex`,
`KAMUS_KEY='alkitab-kamus-pribadi'`, `bangunKamusGabungan`, `renderSatuTerm`,
`isiDetailIstilah`, `richArti(arti, kecualiTerm)`, antrian ⏳/✅, `＋ Istilah`,
`[📋 Salin daftar]`) · `C:\data\bible\prompt.md` (blueprint lab2/lab3) ·
`C:\data\bible\agents.md` **bagian Ide 8** (Kamus Tumbuh) ·
`C:\data\bible\rencanakerja.md` **§12** + **§8 “Gali Ayat”** (4 lapis panel) ·
`C:\data\bible\tmp-test-term.js` (cara lab3 menyaring istilah) ·
`C:\data\bible\data\kamus.json` + `kamus-tambahan.json`.

**📊 Angka TERUKUR (bukan dugaan — dihitung dari data asli 17 Sep 2026):**

| Yang diukur | Angka |
|---|---|
| `kamus.json` | **340 entri** |
| `kamus-tambahan.json` | **69 entri** (manual, menimpa kalau nama sama) |
| **Gabungan** | **409 entri** → 466 tulisan → **426 istilah siap deteksi** (±160 KB) |
| Arti **kosong** | **0** |
| Arti memuat **rujukan ayat** | **374 (91 %)** |
| Arti memuat **istilah lain** | **257 (63 %)** |
| Entri memuat **“Lihat X”** | **78** · hanya **12** istilah unik → ⚠️ `Lihat Lamp.` = **lampiran**, bukan istilah |
| Arti **terpanjang** | **1.324 huruf** (Tartarus) → panel **wajib digulir** |
| Rujukan **koma-lanjutan** (`Kel 21:29, 30`) | **58 arti** → perlu pengembang |
| Rujukan **angka di depan** (`1Sam 16:1`) | **114 arti** |
| **Singkatan kitab** di dalam arti | **83 macam** → **49** cocok · **26** lewat `SEBUTAN` · **3 belum** = `Rm`→Rom · `Hos`→Ho · `Yl`→Yoel |
| Entri berupa **KATA UMUM** (Bait, Imam, Korban, Tanda, Tiang, Domba, Nabi…) | **22 (5 %)** ⚠️ |
| Nama **< 5 huruf** (Roh, Log, Mil, Undi, Wadi, Zeus…) | **47** ⚠️ |
| Nama 1 kata / multi-kata | 264 (65 %) / 145 (35 %) |

**Kesimpulan penting:** mesin Alkitab ANodes **SUDAH SIAP** menerima rujukan dari kamus —
hanya **3 sebutan** (`Rm`/`Hos`/`Yl`) + bentuk **koma-lanjutan** yang perlu ditambah.

**Rencana butir a–g (satu butir per giliran):**

| Butir | Isi | Perkiraan |
|---|---|---|
| **a** | alat pembuat data + mesin kamus (IndexedDB kunci `kamus` + `petaTulisan` + `termRegex` urut terpanjang) | ✅ **SELESAI 17 Sep 2026** |
| **b** | halaman **📚 Kamus Istilah** (halaman ke-4, **seukuran catatan**) + kotak cari | ±20 mnt |
| **c** | **garis putus-putus di catatan** + klik = arti — ⚠️ **PALING RAWAN** | ±20–30 mnt |
| **d** | **HALAMAN ARTI** (menimpa catatan) + **kolom ayat** + berantai + `pecahRujukan()` + `🏠` ke kata asal | ±25–30 mnt |
| **e** | istilah di **halaman baca Alkitab** (lewat `tambahPenghias`) | ±15 mnt |
| **f** | halaman **Ayat & Istilah** di catatan — *gabungan ide lama I-02* | ±15 mnt |
| **g** | **kamus pribadi + antrian istilah** — *gabungan I-05*, boleh ditunda | ±20 mnt |

### ✅ Butir a — HASIL (17 Sep 2026)

**Berkas baru:** `tools/siapkan-data-kamus.js` · `plugin/kamus/kamus.js` (mesin) ·
`plugin/kamus/plugin.js` (keterangan) · `plugin/kamus/tampilan.js` (**kerangka**) ·
`plugin/kamus/data/kamus.js` (hasil alat, 135 KB).
**Berkas diubah:** `index.html` (3 tag `<script>`) · `tools/buat-1-berkas.js` (menyisipkan data kamus).

**📊 Hasil terukur:** `kamus.json` **340** + `kamus-tambahan.json` **69** → **17 ditimpa** →
**392 entri** · **427 tulisan siap deteksi** · **135 KB** · **0 dibuang**.
⚠️ **Angka rencana (409/426) beda dari hasil (392/427)** — sebabnya: (1) **17 nama sama** di kedua
berkas → tambahan menang, tidak dobel; (2) tulisan dihitung **unik** → 427. **Normal, bukan salah.**

**API mesin `ANodesKamus`:** `muat` · `siap` · `meta` · `istilah(tulisan)` · `adaIstilah` ·
`semuaIstilah()` · `cariIstilah(kata)` · `temukanIstilah(teks)` · `istilahDiTeks(teks,maks)` ·
`jumlahIstilah` · `jumlahTulisan` · `ketikaSiap` · `padaSiap` · `saatSiap` · `dipasang` ·
`saatDilepas` · `siapkanOtomatis`.

**Uji:** **K42a-01…K42a-21** → **87 uji, 0 gagal** (`tools/uji-cepat.js`, ±20 detik).
**Versi HP:** ✅ `ANodes-1berkas.html` **11,53 MB** (data kamus 133,6 KB ikut) — diuji di berkas itu →
392 entri · 427 tulisan terbaca.

⚠️ **2 PELAJARAN UJI (keduanya kesalahan UJI, bukan kode — jangan diulang):**
1. **K40-09 bergantung keadaan sebelumnya.** `opsiPaketCatatan` dibaca **SEKALI** saat halaman
   dibuka → `localStorage.removeItem('anodes-insert-ayat')` **TIDAK** mengembalikannya.
   Uji harus **memastikan mulai dari MATI dulu** (`if (hidup) klik(); klik();`).
2. **K42a-11 salah harapan.** `Bul` **memang** istilah 3 huruf (bulan ke-8 kalender Yahudi) →
   harus **tetap** ditandai. Yang dilewati hanya `Ab` (2 huruf). **Jangan menebak isi kamus.**

⚠️ **PELAJARAN KECEPATAN (Bapak menunggu 25 menit):** jangan menunggu uji dengan **menebak waktu**
(`waitForTimeout`) berulang kali. Pakai **polling** (`for` + cek `window.__HASIL_UJI_CEPAT`)
sekali saja. Uji cepat sekarang **87 uji ±20 detik** — sebut angka itu di awal.

⚠️🖥️ **UI — ketentuan Bapak 17 Sep 2026 (GANTI rencana panel kecil):**
Bapak: *“**urusan UI tidak sama harus disesuaikan dengan UI ANodes** · diklik → tampil kata dan
keterangannya · tampilannya **sama ukuran layar** .. atau **menimpa catatan tapi diberi back** ·
harus bisa **kembali ke baris kalimat atau kata** ketika di klik · setiap istilah kadang didukung
ayat, posisinya **setelah** keterangan, **dibawah adalah tampilkan ayat dengan konsep seperti
ayat terkait** · **ayat diklik tampil dikolom yg sama**”*

⇒ Artinya: **HALAMAN PENUH** (`.app` 480px — **sama persis ukuran catatan**), **menimpa catatan**,
bukan panel/kotak kecil. Susunan **WAJIB berurutan**:

```
[🏠]  📚 Istilah: KORBAN                        [🔍] [↩]
─────────────────────────────────────────────────────
1️⃣  KETERANGAN (bisa digulir — arti terpanjang 1.324 huruf)
     “Persembahan yang dipersembahkan… (Kel 21:29; Im 1:2) …”
     📚 istilah lain: [Mezbah] [Imam] [Sabat]      ← diklik = pindah istilah (berantai)
2️⃣  📖 AYATNYA (2)
     [Kel 21:29] [Im 1:2]                          ← chip ayat
     ┌───────────────────────────────────────────┐
     │ 29 Tetapi jika lembu itu…                 │ ← SATU kolom, ganti-ganti (satu slot)
     │ [📖 ayat terkait (9)]                     │ ← konsep sama K25
     └───────────────────────────────────────────┘
[🏠 kembali ke catatan]   ← gulir balik + KATA itu DISOROT KUNING ±4 detik
```

⚠️ **DUA RISIKO BARU yang harus dijaga:**
1. **`🏠` harus kembali KE KATA yang diklik** — bukan hanya ke catatan. Pakai pola yang sudah
   ada: `ANodesAlkitab.ingatAsal()` / `kembaliKeCatatan()` (simpan `{index, teks, gulir}`).
   ⚠️ cari lewat **nomor urut lebih dulu**, baru teks (kalau ada 2 kata sama).
2. **Kolom ayat = SATU wadah tetap** — klik chip ⇒ **isi diganti**, ❌ bukan menambah kolom baru
   (halaman tidak boleh makin panjang).

⏸️ **DITANGGUHKAN (Bapak 17 Sep 2026):** penelusuran **ayat terkait di halaman kamus** —
Bapak: *“sebenarnya bagus. tapi **sementara ditangguhkan untuk masuk ke ayat terkait**.. alasannya
menjadi **keluar fokus user** dan **sistem jadi kompleks**. harus **sederhana tapi canggih**
menolong untuk penggalian”*. ⇒ Halaman kamus **tetap ramping**: keterangan + kolom ayat + 🏠.
❌ **Jangan** menaruh tombol `ayat terkait (n)` di halaman kamus.

💡 **IDE PENGGANTI — DIPISAH (❌ jangan dikerjakan sekarang): 📌 TANDA / BOOKMARK AYAT**
Bapak: *“user bisa **beri tanda** untuk nanti dia akan telusuri — jadi dia beri tanda seperti
**bookmark**.. nanti dia ke **[doc] → ayat terkait → pilih bookmark** ada ayat cuma satu dengan
keterangan.. disana dia bisa telusuri ayat terkait.. ini baru ide · **jangan masuk dalam proses** ·
**dipisah**”* ⇒ tandai **1 klik tanpa pindah halaman** (fokus tidak pecah) → nanti dibuka lewat
**[Doc] → 🌿 Ayat Terkait → 📌 Bookmark** → **dari sana** baru ditelusuri ayat terkaitnya
(pakai **K25/K31** yang sudah ada — ❌ tidak ada mesin baru).
Rencana lengkap + 5 ide tambahan: **`rencanakerja.md` bagian 16.1d** · papan **C. IDE → I-13**.
⚠️ **4 hal harus diputuskan dulu:** ayat saja/istilah juga · tombol di mana saja ·
perlu catatan sendiri · taruh di [Doc] atau halaman sendiri · boleh digabung **I-09**.

⚠️ **DUA PLUGIN MENANDAI SATU EDITOR = risiko terbesar (butir c).** Alkitab menandai
`span.ay-link`, Kamus menandai `span.kamus-istilah`. Jalan yang dipilih: daftar kelas bersama
`window.ANodesTandaKelas = ['ay-link','kamus-istilah']` → **kedua** penanda melewati node
bertanda **mana pun** → urut & sekali jalan lewat **satu** pintu di `js/editor.js` →
**jangan** `normalize()` node bertanda. Kalau gagal **2×** → **HENTIKAN** (aturan Bapak),
pakai `pilihanTampil: 'tombol'` supaya fitur tetap berguna.

⚠️ **Risiko salah tandai (terukur, BUKAN dugaan):** **22 entri (5 %)** berupa kata biasa
(Bait · Imam · Korban · Tanda · Tiang · Domba · Nabi · Sabat · Paskah…) dan **47 entri**
< 5 huruf (`Roh` · `Log` · `Mil` · `Undi` · `Wadi` · `Zeus`) → tulisan bisa penuh garis putus.
Perbaikan termurah: naikkan batas panjang dari 3 → **4 huruf** (satu angka) atau daftar
`JANGAN_TANDAI`. **Belum diubah** — tunggu hasil di catatan nyata Bapak.

**Rencana lengkap** (angka · arsitektur · 13 jebakan · daftar uji K42a–K42g · berkas yang
akan disentuh): **`rencanakerja.md` bagian 16** · ringkasan: **`prompt.md` D-7v3**.
**Ide lama yang DISATUKAN:** **I-04 · I-05 · I-02** (❌ jangan dicari lagi di tabel IDE).
**Status:** ✅ **SELESAI 18 Sep 2026** (butir a–g) — lihat **bagian 0a00a2** di atas.
Butir **a** = pondasi (mesin + data) selesai 17 Sep; **b–g** selesai 18 Sep.

## 0a00b. 🖐 K37 (17 Sep 2026) — AYAT TERKAIT **MODE GRUP** · **SELESAI ✅**

> Bapak: *“saya mau mengulangi penambahan fitur pada ayat terkait dan ada perubahan
> interaksi supaya lebih logis. misal saya menggunakan **Roma 4:2-4** — jadi untuk
> menjalankan ayat terkait Roma 4:2-4 dengan cara **klik ayat 2,3 dan 4** semua
> terseleksi .. masing2 katakan ada ayat terkait: ayat 2 → `ayaterkait(21)` ·
> ayat 3 → `ayat terkait (15)` · ayat 4 → `ayat terkait (4)`. **Jika user klik salah
> satu tombol atau link [ayat terkait(21)] sistem mengerti user sedang menghidupkan
> sistem ayat terkait dalam group** — sistem otomatis **mengikat 3 ayat tersebut pindah
> ke halaman kerja ayat terkait**. Jika user klik ayat 2 yg muncul ayat terkait hanya
> ayat 2 selama belum **[✓ pilih ]**.. **ketiga ayat tsb (2,3 dan 4) bisa ganti2 dalam satu
> kolom sampai user klik [✓ pilih]** ayat mulai turun seperti yg sudah ada.”*
> + *“apakah dengan konsep ini lebih tidak merubah alur ayat terkait jika dipilih 1 ayat”*
> + *“di proses.. semua 1-5 tapi dilayar tampilkan sedang di posisi 1/2/3/4/5 ..
> sebelumnya dibackup plugin ayat terkait .. supaya bisa kembali ke awal yg sudah benar”*

**✅ Jawaban atas pertanyaan Bapak: TIDAK mengubah alur 1 ayat** — mode grup hidup
**hanya kalau ≥2 ayat terpilih.** Tombol `ayat terkait (n)` pada 1 ayat tetap seperti
sekarang (daftar kaitan terbuka **di tempat** → pratinjau → `✓ pilih` → halaman kerja).

```
HALAMAN BACA — Roma 4
 2  …  klik angka 2 → terpilih      3 … klik → terpilih      4 … klik → terpilih
    [ayat terkait (21)] [ayat terkait (15)] [ayat terkait (4)] ← tanda 🔗 (pintu grup)
         │ tekan salah satu  ⇒ 3 ayat DIIKAT
         ▼
HALAMAN KERJA 🌿
    [2] [3] [4]      ← baris pemilih grup (nomor aktif biru)
     │ klik 3 → kolom = kaitan Roma 4:3 saja · klik 2 → kolom berganti
     │ (bolak-balik SELAMA belum ada ✓ pilih · BELUM ada blok)
     ▼
    chip → PRATINJAU → `✓ pilih`
     ⇒ AKAR = ayat grup yang aktif (mis. Roma 4:3) · ayat pilihan TURUN jadi blok
       → sesudah itu ALUR RANTAI BIASA (telusuri ayat demi ayat seperti sekarang)
```

| Bagian | Pelaksanaan |
|--------|-------------|
| Pintu grup | `tampilan.js → ayatDipilih()` (baca `ANodesAlkitabTampilan.pilihan`) + `masukGrup()`; **dicek saat tombol DIKLIK** (bukan saat digambar) supaya tidak basi |
| Tanda visual | kelas `.at-toggle-grup` (+ `🔗`) — diperbarui lewat event **`anodes-pilih-berubah`** yang dikirim `plugin/alkitab/tampilan.js → kabariPilihanBerubah()` setiap `segarkanPilihan()` |
| Pindah halaman | `kerja.js → bukaGrup(kitab, pasal, ayat[], ayatAktif)` — seleksi & bar kirim K20 ditutup (`batalPilih()`) supaya tidak bentrok |
| Baris pemilih grup | `kerja.js → kotakGrup()` di `#kerja-isi` **SEBELUM** rantai turun (`gambar()` memeriksa `grup` lebih dulu) |
| Ganti-ganti | klik nomor → `grup.aktif` berganti → `gambar()` ulang; pratinjau lama dibuang |
| `✓ pilih` | `komitGrup(d)` → akar = `[grup.kitab, grup.pasal, grup.aktif]`, ayat pilihan masuk `pohon.a[0]` → `grup = null` |
| Batalkan grup | `[🗑]` saat `grup && !pohon` → grup dibuang **dan pulang ke halaman baca** (belum ada berkas) |
| Titik aman | `buka()` · `bukaSimpanan()` · `tutup()` · `bersihkan()` semuanya **membuang `grup`** |

**📊 Angka terukur (`silang.js`, 17 Sep 2026):** Roma 4:2 = **21** · 4:3 = **15** · 4:4 = **4**
(persis seperti Bapak sebutkan).
**Berkas:** `plugin/ayat-terkait/kerja.js` · `plugin/ayat-terkait/tampilan.js` ·
`plugin/alkitab/tampilan.js` · `css/app.css` (`.at-toggle-grup` · `.rk-grup*`).
**Uji:** **K37-01…K37-22** di `tools/uji-cepat.js` → **22 uji, 0 gagal** (±15 detik).
Uji yang sama juga ditulis di `tools/uji-toolbar.js` sebagai **RK22–RK28**.
⚠️ **Backup sebelum revisi:** `backups/ayat-terkait-grup-20260917-114121/`
(plugin ayat-terkait + `alkitab-tampilan.js` + `app.css` + `uji-toolbar.js` + `rencanakerja.md`).

⚠️ **Alat uji per blok (butir permintaan Bapak 16 Sep 2026 — sudah jadi):**
- ✅ **`tools/uji-cepat.js`** — uji kecil **±15 detik**, khusus fitur terbaru (sekarang K37). ❌ tanpa build.
- ✅ **`tools/uji-toolbar.js`** — menerima **`window.__UJI_BLOK = ['K37']`** (atau `['RK22']`) → hanya
  blok itu yang **dilaporkan**; blok lain tetap jalan (aman). Daftar blok: `BLOK_PREFIX` di kepala berkas.
- ❌ **Uji penuh 403 uji tetap butuh izin Bapak** (±4 menit).

## 0a00c. 🖐 K38 (17 Sep 2026) — REVISI MODE GRUP: kalimat ayat + nama kitab singkat · **SELESAI ✅**

> Bapak: *“sudah berfungsi tapi ada revisi — terelah dikirim ke halaman kerja .. `[2][3][4]`
> sekarang posisi ayat 2 jadi muncul dibawah ayat terkait untuk ayat 2 `[Kejadian 12:12-13]…`
> **1.** klik **[2]** tampil isi kalimat ayat **[2]** dan klik **[3]** tampilkan isi ayat **[3]**
> dan dibawah ayat terkait seperti ini · **2.** untuk menghemat tempat revisi **nama kitab di
> singkat saja** — `[Kej 12:12-13][Kej 12:18]…[Yos 24:2]` jadi tidak perlu panjang umumnya orang
> mengerti · selanjutnya **proses sama dengan klik 1 ayat**.”*

```
HALAMAN KERJA 🌿 — grup Roma 4
🔗 Ayat terkait — grup Roma 4 (3 ayat)   pilih nomor ayat, lalu klik kaitannya
[2] [3] [4]                             ← klik nomor (aktif biru)
  3  Sebab apakah dikatakan nas Kitab Suci? “Lalu percayalah Abraham …”  ← KALIMAT AYAT 3
[Kej 15:6] [Mzm 106:31] [Yes 8:20] [Mrk 12:10]     ← nama kitab SINGKAT
[Rom 4:5] [Rom 4:9] [Rom 4:11] [Rom 4:22-25] …
  │ klik chip → PRATINJAU → `✓ pilih` → proses SAMA seperti klik 1 ayat
```

| Bagian | Pelaksanaan |
|--------|-------------|
| Kalimat ayat aktif | `kerja.js → kotakGrup()` membuat `.rk-grup-ayat` **sebelum** `.at-kaitan` (pakai `dataRef(ref).ayat`) |
| Nama kitab singkat | fungsi baru **`labelPendekRef(r)`** → memakai `d.labelPendek` dari `ANodesAlkitab.ambilAyatBanyak()` (mis. `Kej 12:12-13`, `1Ko 1:31`) |
| Dipakai di | `chipGrup()` · `kotakPratinjauGrup()` (nama + kaitan lanjutan abu-abu) |
| ⚠️ BATAS | **Hanya mode grup.** Alur 1 ayat (K25) & baris pemilih rentang (K34) tetap **nama panjang** — diuji **K38-07** |
| CSS | `css/app.css → .halaman-kerja .rk-grup-ayat` (garis biru kiri) |

**Uji:** **K38-01…K38-07** → digabung di `tools/uji-cepat.js` menjadi **29 uji, 0 gagal**.
⚠️ **Pelajaran uji:** jangan menebak kalimat ayat dari ingatan — teks Roma 4:2 sebenarnya
*“Sebab **jikalau** Abraham …”* (TB), dan `kaitan()` **belum tersortir** (urut kitab dilakukan
`kaitanRef()`), sehingga chip pertama bukan yang terkecil. **Ambil pembanding dari data asli.**

## 0a00f-b. 🌙 PENUTUP HARI 16 Sep 2026 (arsip — jangan dianggap “besok”)

> Bapak: *“saya sudah mau istirahat.. update ke prompt agents rencanakerja.. panduan..
> changelog.. besok lanjut”*

**Selesai 16 Sep 2026 (5 kasus + 2 perbaikan):**

| # | Yang dikerjakan | Hasil |
|---|-----------------|-------|
| **K36** | 📥 Impor `.md` → tampil mudah dibaca + tombol **“📖 Rapi”** | ✅ 54 tabel · 73 kutipan · 28 blok kode dikenali |
| **K35** | 📄 Menu [Doc]: penanda versi + tombol **“↩ Asli”** | ✅ |
| **K34** | 🌿 Ayat terkait untuk **satu rentang ayat** (Roma 8:6-10) | ✅ |
| **K33** | 🧹 Halaman kerja: bersihkan & buang | ✅ **uji tuntas** |
| — | 🐞 Navbar [Doc] tombol bertumpuk + bug `daftar` di `js/dokumen.js` | ✅ diperbaiki |
| — | 🔑 Papan order: tabel “🔔 TIGA KASUS TERAKHIR” | ✅ |

✅ **Pekerjaan “besok” sudah SELESAI 17 Sep 2026:** **K32/K40** (insert hasil ayat terkait ke
catatan) tercakup **K40** · **K37/K38/K39** (mode grup · kalimat ayat · nama singkat) ✅.

**🧪 Uji otomatis 16 Sep 2026: 403 uji, 0 gagal** di `index.html` **dan** `ANodes-1berkas.html`.
⚠️ Jalankan dengan **viewport 420×900** dan **tab di depan** (kalau tab di latar,
Chrome menahan timer → uji tampak “macet”; itu bukan bug).

## 0a00f. 🔄 K41 (17 Sep 2026) — TOMBOL SEGARKAN DI MENU [Doc] · **SELESAI ✅**

> Bapak: *“[doc] rencanakerja, changelog, panduan, agents, dll .. supaya **terupdate terus
> di [doc]** setiap kali klik [doc] update seluruh .md jadi tidak perlu buka di catatan depan ..
> diperbaiki .. atau ada ide lain?”*

**Masalahnya (fakta, bukan dugaan):** isi 5 berkas `.md` **ditanam** saat halaman dibuka
(`js/dokumen-data.js` dari `tools/siapkan-dokumen.js`). Halaman `file://` **tidak boleh**
membaca berkas lain sendiri (Chrome memblokir fetch/XHR). Jadi setelah `.md` diubah,
halaman harus **dimuat ulang** — kalau tidak, yang terbaca tetap isi lama.

**4 pilihan yang dipaparkan:** A auto-muat-ulang saat [Doc] ditekan · **B tombol 🔄** ·
C tulis balik ke berkas `.md` di disk (butuh jalur manual + tidak jalan di HP) · D peringatan usang.

> ✅ **Bapak memilih B:** *“lebih logis .. karena tidak ada update baru tentu tidak perlu
> klik [🔄]”*

| Bagian | Pelaksanaan |
|--------|-------------|
| Tombol | **`🔄`** di navbar [Doc], sebelah `↩ Asli` (`index.html` → `#doc-segarkan`) |
| Fungsi | `js/dokumen.js → segarkanHalaman()` — **muat ulang halaman** |
| Aman | Catatan disimpan dulu (`ANodesEditor.simpanSekarang()`) · kalau ada editan dokumen belum disimpan → **ditanya dulu** |
| Tampilan | **Ikon saja** (tanpa tulisan) supaya navbar [Doc] tetap **2 baris**; arti lewat `title` |
| ❌ Tidak dipakai | **A** (langsung reload saat [Doc] dibuka) — bisa mengagetkan saat menulis |

**Uji:** **K41-01…K41-05** → digabung di `tools/uji-cepat.js` = **66 uji, 0 gagal**.
⚠️ Uji **tidak mengklik** tombol ini (kalau diklik, halaman dimuat ulang & alat uji mati) —
yang diperiksa: tombol ada · pengait terpasang · keterangan benar · ikon-saja · fungsi tersedia.

### 📅 K41b — penanda build DILIHAT DI DALAM DOKUMEN (17 Sep 2026)

> Bapak: *“klik [🔄] rencanakerja yg ada tgl 15 sept terakhir.. apa seperti masuk file seperti import”*

**Hasil pemeriksaan (fakta):** dokumennya **SUDAH terbaru** — memuat K41/K40/K39.
Yang membuatnya **terasa belum berubah** ada 2 sisa tulisan lama:

| # | Sisa lama | Perbaikan |
|---|-----------|-----------|
| 1 | Kalimat pengarah *“⚡ Mencari K32 / K33 / K34? Ada di tabel TIGA KASUS TERAKHIR”* di kepala berkas | dibuang → diganti *“✅ Kasus terakhir: K41 SELESAI 17 Sep 2026”* |
| 2 | **Penanda 🕒 disembunyikan** dari navbar (K41) → **tidak ada cara melihat waktu build** | `tools/siapkan-dokumen.js` menulis baris **`📅 Dokumen ini dibangun: 17 Sep 2026 16:00`** ke **header `rencanakerja.md`** (baris lama dibuang dulu supaya tidak menumpuk) |

⇒ Sekarang waktu build **terlihat di dalam dokumen** — tidak perlu lagi mengandalkan navbar.
Tabel **🔑 CARI CEPAT** juga diperbarui (K41–K34).

## 0a00e. 📥 K40 (17 Sep 2026) — INSERT HASIL AYAT TERKAIT KE CATATAN · **SELESAI ✅**

> Bapak: *“sekarang proses insert hasil ayat terkait ke catatan · buka **[Doc]** pilih ayat
> terkait berkas tersimpan .. `[🌿 Buka] [insert] [🗑]` ditambah menu `[insert]` untuk copy ke
> catatan .. **user tentukan letak yg dia mau untuk di insert ayat terkait** .. setelah
> ditentukan klik di menu [insert]”*

```
① [Doc] → 🌿 Ayat Terkait → daftar berkas tersimpan
         Roma 4:3
        3 ayat · diubah 17 Sep 12:25     [🌿 Buka]  [ + Ayat ]  [🗑]   ← tombol BARU
         │ tekan [ + Ayat ]  ⇒ pindah ke ② CATATAN (ayat dipegang, BELUM ditempel)
         ▼
② CATATAN — bar info:  Catatan Baru · Kategori:[Umum] · 0 kata · [ + Ayat ]
                                                                    ↑ muncul di sini
         │ ③ user KLIK di tulisan → tentukan LETAK
         ▼
④ tekan [ + Ayat ] di bar info  ⇒ ayat MASUK di tempat itu + disorot kuning
         ⇒ bar paket: [💬 Kalimat] [Singkat⇄Panjang] [↶ Batalkan] [Selesai]
```

| Bagian | Pelaksanaan |
|--------|-------------|
| Sumber teks | `kerja.js → susunTeksRantai(pohonR, {kalimat, panjang})` — akar lalu turunan berurutan; `[💬 Kalimat]` hidup → nomor + kalimat tiap ayat (seperti K20c) |
| Dari [Doc] | `susunDariSimpanan(id, opsi)` → `kirimKeCatatan()` → `ANodesEditor.terimaPaket({teks, nama, sumber})` — **jalur K20 yang sudah ada**, ❌ bukan cara baru |
| Tombol di [Doc] | `js/dokumen.js → gambarRantai()` → `.ss-insert` (`+ Ayat`) di `.ss-aksi` bersama [🌿 Buka] & [🗑] |
| Tombol di bar info | `#info-insert` (`index.html`) + `segarkanTombolInsert()` di `js/editor.js` — **hanya muncul kalau ada rantai dipegang** (keputusan Bapak) |
| Menempel | `tempelPaket()` yang sudah ada — ayat disisipkan **di bawah baris tempat kursor** (baris kosong dipakai); tanpa kursor → paling bawah |
| Pilihan bentuk | `#bp-kalimat` + `#bp-format` di bar paket; disimpan `anodes-insert-ayat`; berubah → **paket disusun ulang** (`susunUlangPaket()`) lewat `sumber` |
| Batal | `[↶ Batalkan]` (`angkatPaket`) · `[Selesai]` / `[Buang]` (`buangPaket`) — pola K20 |

**Berkas:** `plugin/ayat-terkait/kerja.js` · `js/dokumen.js` · `js/editor.js` · `index.html` · `css/app.css`.
**Uji:** **K40-01…K40-18** → digabung di `tools/uji-cepat.js` = **61 uji, 0 gagal**.

⚠️ **DUA PELAJARAN UJI (wajib diingat — keduanya sudah menipu saya):**
1. **Label uji JANGAN memuat tanda ❌.** Tulisan tombol `[❌ Selesai]` dimasukkan ke label uji →
   penyaring kegagalan (`L.filter(x => x.includes('❌'))`) menghitungnya **GAGAL palsu**.
   Tulis `[Selesai]` saja di label.
2. **Pilihan yang diingat (localStorage) WAJIB dinormalkan di awal uji.** Pilihan `[💬 Kalimat]`
   dari uji sebelumnya terbawa → uji berikutnya gagal palsu. Kunci baru WAJIB masuk `KUNCI_AMAN`
   (`anodes-insert-ayat`) + `localStorage.removeItem(...)` sebelum blok uji itu.

## 0a01. 🌿 K34 (16 Sep 2026) — AYAT TERKAIT UNTUK SATU RENTANG AYAT · **SELESAI ✅**

> Bapak: *“misal Roma 8:6 ini sudah bisa .. bagaimana roma 8:6-10 .. semua ayat terkait
> ayat 6-10 dijadikan satu kolom .. user mau mulai dari ayat mana seperti yg sudah berjalan
> sekarang ini.”* + *“tampilkan semua 6,7,8,9,10 **tanpa ayat terkait di bawah ayat** ..
> **di bawah ayat 10 baru tampilkan `[6][7][8][9][10]`** .. user pilih 7 .. baru tampilkan
> ayat terkaitnya.”* + *“jika banyak, `[6]…[20]` tidak merusak tampilan — malah rapih.”*

**Bentuk yang dipakai (BUKAN satu kolom gabungan besar):**

```
Roma 8:  6 · 7 · 8 · 9 · 10        ← ayat-ayat rentang TANPA tombol “ayat terkait” sendiri
         [6] [7] [8] [9] [10]      ← SATU baris pemilih, hanya di bawah ayat terakhir
           │ klik 7
           ▼
         ┌───────────────┐
         │ Ayat terkait Roma 8:7 (25) │ ← kolom kaitan AYAT ITU SAJA (logika lab2 seperti biasa)
         └───────────────┘
```

**Ukuran (dari `silang.js`, 16 Sep 2026):** Roma 8:6 = 16 · **8:7 = 25** · 8:8 = 15 ·
8:9 = **29** · 8:10 = **29** · kalau digabung semua = **114** (belum ada dobel).
⇒ **Per ayat maks ±29 chip = ringan** (batas gambar 60). Menggabung jadi 114 juga bisa,
tapi **asal-usul kaitan hilang** → bentuk Bapak lebih baik.

**Cara kerjanya (jangan diubah tanpa alasan):**

| Bagian | Pelaksanaan |
|--------|-------------|
| Rentang datang dari mana | **tautan berentang di catatan** (`Roma 8:6-10`) → `bukaAyatDariLink()` menyimpan `rentangBuka` → diteruskan lewat `jalankanPenghias({…, rentang})` |
| Ayat dalam rentang | **TIDAK** dipasangi tombol `ayat terkait (n)` (kalau tidak, halaman kembali panjang) |
| Baris pemilih | `barisPemilihRentang()` → `.at-rentang` di bawah **ayat terakhir** rentang; nomor aktif ditandai **biru** (`.at-rentang-aktif`) |
| Klik nomor | kolom kaitan **ayat itu saja** (`daftarKaitan()` seperti biasa) |
| `✓ pilih` | akar halaman kerja = **ayat yang dipilih** (`kotak._akarRef`), mis. `Roma 8:7 → Keluaran 20:5` |
| Ayat di luar rentang | tetap normal (punya tombol sendiri) |
| Lepas plugin | baris pemilih ikut dibuang (uji **RK21c**) |

**Berkas:** `plugin/alkitab/tampilan.js` (`rentangBuka` + `get rentang`) ·
`plugin/ayat-terkait/tampilan.js` (`barisPemilihRentang` + `hias()` melewati ayat rentang) ·
`css/app.css` (`.at-rentang*`) · `tools/uji-toolbar.js` (uji **RK18–RK21c**).
❌ Mesin `terkait.js` · data `silang.js` · `ambilAyatBanyak()` **tidak diubah**.

## 0a02. 🐞 DUA BUG NYATA yang ketemu 16 Sep 2026 (jangan diulang)

| Bug | Akibat | Perbaikan |
|-----|--------|-----------|
| `js/dokumen.js → gambarRantai()` memakai `daftar` **sebelum** dideklarasikan (sisa K33) | halaman **[Doc] → 🌿 Ayat Terkait tampil KOSONG** + uji RK12 **menggantung** (ReferenceError “Cannot access 'daftar' before initialization”) | `const k` & `const daftar` **dipindah ke atas**, sebelum blok tombol “Bersihkan semua” |
| Navbar [Doc] satu baris (`flex-wrap: nowrap`) + kotak cari `flex: 0 1 auto` | tombol **✏️ Tulis terhimpit jadi 30px** → tulisan “Tulis” **membungkus & menimpa ikon** (tangkapan layar Bapak) | navbar **selalu 2 baris** (`flex-wrap: wrap` + `row-gap 10px`); kotak cari `flex: 1 1 100%`; `.doc-nav button { flex: 0 0 auto; white-space: nowrap }`; `overflow-x: auto` **dibuang** |

⚠️ **Pelajaran:** kalau uji **menggantung** di satu langkah, jangan langsung menyalahkan tab browser —
**periksa Console** dulu. Kali ini ada ReferenceError nyata yang menahan langkah berikutnya.

## 0a03. 📄 NAVBAR [DOC] — SELALU 2 BARIS (16 Sep 2026)
```
baris 1:  [🏠] [berkas ▾]  …  [✎ ada editan]  [✏️ Tulis]  [💾 Simpan]
baris 2:  [🔍 cari kata / tanggal…] [◀] [▶] [3/22] [✕]
```

- Kotak cari ditulis **PALING BELAKANG** di dalam `.doc-nav` (index.html) — kalau di tengah,
  susunan barisnya jadi 3 dan bergeser-geser.
- ❌ **JANGAN memakai `order`** untuk mengatur ini — pernah dicoba → ✏️ Tulis naik ke baris
  pertama, 💾 Simpan tertinggal sendiri.
- Terukur **0 tumpuk** di 320/360/420/480/720/1024/1280px.
- ≤460px `.doc-tanda` disembunyikan · ≤380px `.doc-lbl` (tulisan tombol) disembunyikan ·
  ≤340px `.doc-cari-info` disembunyikan + berkas dirapatkan.

## 0a04. 🔔 PAPAN ORDER — “TIGA KASUS TERAKHIR” (16 Sep 2026)

> Bapak: *“belum dimasukkan dalam rencanakerja.md k32 k33 k34 belum ada..”*

Meski ketiganya sudah tertulis, **K32 hanya muncul sebagai satu baris di tabel antrean**
dan K33/K34 terselip di tengah bagian A → sulit ditemukan saat menggulir.

**Perbaikan di `rencanakerja.md`:**

| Tambahan | Isi |
|----------|-----|
| **⚡ catatan di kepala berkas** | “Mencari K32/K33/K34? Ada di tabel 🔔 TIGA KASUS TERAKHIR” |
| **Tabel “🔔 TIGA KASUS TERAKHIR”** (paling atas, setelah CARI CEPAT) | K32 (⬜ belum · antrean 1) · K33 (✅ 4/4) · K34 (✅ 5/5) + **di mana letaknya** |
| **A. KASUS BELUM SELESAI** | **K32 kini jadi kasus resmi** dengan 3 butir (a: tombol 📥 Pakai berfungsi · b: pilihan bentuk masukan · c: tombol 📥 di daftar [Doc]). ⚠️ Pola menempel ke catatan **sudah ada di K20** (`ANodesEditor.terimaPaket/tempelPaket`) — pakai itu |
| **K33** | judul diperbarui → **4 dari 4 butir ✅ · SELESAI 16 Sep 2026** (dulu masih tertulis “3 dari 4 butir beres kode”) |

⚠️ **Pelajaran papan order:** kasus yang masih **satu baris di tabel antrean** mudah
“hilang” dari pandangan. Kalau sudah punya butir pekerjaan, **jadikan kasus resmi** di tabel A.

## 0a06. 📥 IMPOR `.md` → TAMPIL MUDAH DIBACA + TOMBOL “📖 RAPI” (K36 — 16 Sep 2026)

> Bapak: *“di ANodes -> File -> impor -> rencanakerja.md tapi dibuat dalam tampil
> rencanakerja.md mengikuti layar supaya tampil mudah dibaca”*

**Masalahnya:** pengolah impor lama (`keHtmlImpor`) hanya kenal **judul · daftar ·
paragraf** → **tabel** dan **kutipan** ikut jadi paragraf raksasa → tampak berantakan.

**Perbaikan (3 bagian):**

| # | Bagian | Pelaksanaan |
|---|--------|-------------|
| 1 | **Pengolah impor** | `keHtmlImpor()` menyerahkan ke **pengolah markdown milik menu [Doc]** (`ANodesDokumenTampilan.benahiMarkdown` → `keHtml`) kalau berkasnya berbentuk dokumen. Hasil: **54 tabel · 73 kutipan · 28 blok kode · 61 judul** dikenali (dulu 0) |
| 2 | **Tombol “📖 Rapi”** | di **bar info** catatan (`#info-rapi`) — muncul **hanya** kalau isi catatan masih markdown mentah. Ditekan → **mode baca**: isi dirapikan, **tidak bisa diketik** (`contenteditable=false`), tombol berubah jadi **“✏️ Tulis”** |
| 3 | **Catatan lama** | `htmlKeMarkdown()` mengubah HTML catatan kembali ke teks markdown → catatan lama pun bisa ditampilkan rapi |

⚠️ **Isi mentah TIDAK pernah tertimpa:** saat mode baca, `simpan()` & `autoSimpan()`
**berhenti** (isinya hasil olahan). Keluar mode baca → isi mentah kembali **persis**
(uji **Y23e**).

⚠️ **Jebakan yang ketemu (jangan diulang):**
- **`pre` (blok kode) melebar 852px** di layar 186px → **seluruh halaman bisa digeser
  mendatar**. Perbaikan: `#editor.mode-baca pre, table { max-width: 100%; overflow-x: auto }`.
- **`bisaMarkdown()` sempat menolak dokumen proyek** karena isinya memuat **contoh HTML**
  (`<p>`, `<script>`). Perbaikan: `sudahHtml()` hanya menolak kalau tag ada **di awal baris**,
  dan tanda markdown yang jelas (``` / tabel / kutipan / ≥3 judul) **diperiksa lebih dulu**.
- **Aturan judul jangan terlalu longgar** — `judul >= 2` membuat catatan biasa pun dianggap
  dokumen (tombol Rapi muncul di mana-mana). Sekarang **`judul >= 3`**.

**Berkas:** `js/dokumen.js` (`bisaMarkdown` · `benahiMarkdown` · `sudahHtml` + jembatan di
`window.ANodesDokumenTampilan`) · `js/editor.js` (`keHtmlImpor` · `htmlKeMarkdown` ·
`terapkanRapi` · `segarkanTombolRapi`) · `index.html` (`#info-rapi`) · `css/app.css`
(`#editor.mode-baca*` · `button.info-rapi`) · `tools/uji-toolbar.js` (uji **Y21–Y23e**).

**Uji:** **Y21–Y23e (10 uji baru)** → **403 uji, 0 gagal** di kedua versi berkas.

## 0a05. 📄 MENU [DOC]: PENANDA VERSI + “KEMBALIKAN ISI ASLI” (K35 — 16 Sep 2026)

> Bapak: *“sudah F5 -> Doc -> rencanakerja isi masih sama tidak ada K32”*

**Ternyata isinya SUDAH ada** — tetapi ada **dua kekurangan nyata** yang membuat Bapak
mengira isinya belum berubah:

| # | Kekurangan | Akibat | Perbaikan |
|---|-----------|--------|-----------|
| 1 | ❌ tidak ada **penanda versi** dokumen | tidak bisa dibedakan **salinan baru vs lama** → mengira belum diperbarui | `tools/siapkan-dokumen.js` menulis **`dibangun`** (waktu build) → tampil **`🕒 16 Sep 2026 19:48`** di navbar [Doc] (`#doc-versi`) |
| 2 | ❌ tombol **pemulihan tidak pernah dibuat** | `kembalikanAsli()` sudah ada sejak K24 (bahkan **disebut** di pesan konfirmasi `simpan()`), tetapi **tidak ada tombolnya** → kalau ada editan lama tersimpan, user **tidak punya jalan memulihkan** | tombol **`↩ Asli`** (`#doc-asli`) di navbar [Doc] → memanggil `kembalikanAsli()` (buang editan perangkat, kembali ke berkas asli) |

- ⚠️ **Pesan `simpan()` menyebut “tombol 🗑 Kembalikan isi asli”** — sekarang janji itu
  benar-benar ada tombolnya. ❌ Jangan dihapus.
- ⚠️ **Editan lama bisa MENUTUPI berkas asli.** Kalau Bapak melihat isi yang belum berubah
  padahal sudah diperbarui: tekan **`↩ Asli`** dulu, baru **F5**.
- 📅 `dibangun` ditulis alat `tools/siapkan-dokumen.js` — dipanggil otomatis oleh
  `start.bat` dan `tools/buat-1-berkas.js`.
- Uji **Y19 · Y19b · Y19c · Y20 · Y20b · Y20c** → **393 uji, 0 gagal** di kedua versi berkas.

⚠️ **Pelajaran:** kalau user bilang “isinya belum berubah”, jangan cuma bilang “sudah ada” —
**beri cara membuktikannya** (penanda versi) + **cara memulihkan** (tombol).

## 0a00. 🌙 PENUTUP HARI 15 Sep 2026 — **BESOK MULAI DARI SINI**

> Bapak: *“saya sudah mau istirahat.. update agents changelog dan prompt .. rencanakerja ..
> besok lanjut.”*

**Selesai hari ini:** **K31** (🌿 Halaman Kerja Ayat Terkait · 6/6 ✅) · **K25** (logika lab2 ·
11/11 ✅) · **K33 kode** (bersihkan & buang · 3/4 — tinggal uji).

**⚠️ BESOK, urutannya:**

1. **Jalankan uji otomatis** — `tools/uji-toolbar.js` di `index.html` **dan**
   `ANodes-1berkas.html`. Build dulu (`node tools/buat-1-berkas.js`) sebelum yang HP.
   Target **369 uji, 0 gagal**. ⚠️ **Tab WAJIB di depan** — kalau `visibilityState: hidden`,
   Chrome menahan timer → uji tampak “macet” (bukan bug).
2. **Bapak coba tombol baru K33:** [✕] di 🕒 Riwayat Jalur · [🗑 Buang] di halaman kerja ·
   [🗑 Bersihkan semua] di menu [Doc] → 🌿 Ayat Terkait.
3. Baru **K32** (memanggil berkas rantai ke catatan).

---

## 0a0. 🌿 TIGA HALAMAN — catatan · baca Alkitab · **halaman kerja** (K31 · 15 Sep 2026)

> Bapak (15 Sep 2026): *“halaman kerja ayat terkait **bukan kembali pada ANodes** .. tapi
> halaman kerja ayat terkait .. ini masih proses membuat **urutan ayat yg diperlukan user**
> jadi **belum dipindahkan ke note utama atau home**”* dan *“tetap disana user bisa
> **menelusuri ayat demi ayat** .. ini **disimpan dengan nama → ayat pertama atau judul** ..
> nanti file ini diperlukan di **note home** .. akan **dipanggil** untuk diolah dalam kalimat”*

```
 ① #app-utama        catatan (note/home)     → tempat menulis
 ② #baca-alkitab     baca pasal              → ada tombol “ayat terkait (n)”
 ③ #kerja-ayat 🆕    HALAMAN KERJA          → meja kerja: susun + simpan rantai
```

```
① Catatan → ② Baca pasal → [ayat terkait (n)] → chip → PRATINJAU
          → `✓ pilih` → **PINDAH ke ③** (❌ bukan ke ①)
③ telusuri ayat demi ayat (klik chip → pratinjau → `✓ pilih` → blok bertumpuk)
          → 💾 tersimpan sendiri, nama = ayat utama (boleh diganti judul)
          → 🏠 keluar → balik ke ② halaman baca (❌ bukan ①)
① Catatan → [Doc] → baris 🌿 Ayat Terkait → daftar nama → klik → pakai **K32**
```

| Aturan | Pelaksanaan |
|--------|-------------|
| Berkas | **`plugin/ayat-terkait/kerja.js`** → `window.ANodesAyatTerkaitKerja` |
| Pindah | `tampilan.js → komit()` **memanggil** `Kerja.buka(akarRef, ayatTerpilih)` — ❌ jangan menumpuk blok di baris ayat |
| Akar | diambil dari `kotak.closest('.at-hias').dataset.asal` (ayat tempat mulai) |
| Isi | **hanya rantai** — ayat-ayat pasal lain **tidak** ikut |
| Chip | di halaman kerja kaitan tampil **langsung** (❌ tidak perlu tekan tombol lagi) |
| Hapus | **inline** di dalam blok (❌ **bukan** popup — permintaan Bapak) |
| Hapus cabang | [✕] di blok → tanya **inline**; hapus ayat + SELURUH cabang di bawahnya |
| Buang rantai | [🗑 Buang] → **kosongkan meja kerja + HAPUS dari daftar simpanan** (K33) |
| Riwayat Jalur | [✕] di kepala panel → **bersihkan riwayat** — ⚠️ ❌ **TIDAK** menghapus ayat/simpanan (K33) |
| Bersihkan semua | menu **[Doc] → 🌿 Ayat Terkait → [🗑 Bersihkan semua]** (K33) |
| Nama | kotak **inline** di kepala; bawaan = ayat utama; boleh diganti judul |
| Simpan | **otomatis** (tertunda 900 ms) + langsung saat kedalaman **> 3 turunan** + saat keluar |
| Simpanan | localStorage **`anodes-rantai-v1`** → `{daftar:[{id,nama,akar,pohon,jumlahAyat,dibuat,diubah}]}` |
| Daftar | menu **[Doc] → baris 🌿 Ayat Terkait** (`js/dokumen.js`, id khusus `__rantai__`) |
| Lepas plugin | `plugin.js → saatDilepas` + `Kerja.bersihkan()` → halaman ditutup, **catatan utuh** |

⚠️ **Jangan sampai salah paham (penting):** “Riwayat Jalur” = **catatan jalan (navigasi)**,
**bukan** data ayat. Membersihkannya **hanya** mengosongkan daftar jalur — ⚠️ ❌ **JANGAN**
ikut menghapus blok/ayat. Riwayat disimpan sebagai penanda `_rb` di puncak pohon
(`pohonUntukSimpan()`), sehingga tetap kosong walau halaman dibuka ulang.
⚠️ Saat membuang rantai **WAJIB `batalkanSimpan()`** dulu — kalau tidak, timer simpan
tertunda (900 ms) bisa **menghidupkan kembali** rantai yang baru dihapus.

⚠️ **JANGAN dibongkar:** mesin `terkait.js` · data `silang.js` · `ambilAyatBanyak()` ·
`tambahPenghias()`/`jalankanPenghias()` · pintu masuk 🧩 · halaman baca (K25 h–o).

---

## 0a. 🌿 Konsep LAB 2 → plugin Ayat Terkait (K25 h–o · K26 · 15 Sep 2026)

> Bapak (15 Sep 2026): *“supaya tidak perlu ulangin pengarahan tahap demi tahap…
> minta dipelajari dan **pastikan secara logika sama**… penempatan disesuaikan dengan
> ANodes… yg dibuat adalah **logikanya**; penempatan/aturan tetap pakai aturan ANodes sekarang.”*
> juga: *“lab2 belum terhubung ke ANodes — **lab2 ini pola kerja**, hasilnya ditempatkan
> pada ANodes untuk diolah user.”*

| Berkas | Isi |
|--------|-----|
| **`catatan-konsep-lab2.md`** | pengertian konsep lab2 (10 bagian) — dasar pemahaman |
| **`usul-revisi-ayat-terkait.md`** | daftar **bagian mana yang direvisi** (✅ tetap · 🔄 revisi · 🆕 baru · ⛔ jangan disentuh) |

**Logika lab2 yang wajib sama (ini intinya):**

```
klik chip  →  PRATINJAU (1 slot, gantian, belum permanen; kaitan lanjutan abu-abu & MATI)
           →  `✓ pilih`  =  KOMIT
              • label jejak KUMULATIF (dipisah koma)
              • baris chip MENUTUP lagi (rapat)
              • blok permanen muncul DI BAWAH (berurutan)
              • 1 jalur tercatat di Riwayat Jalur
```
- Bentuk final = **blok putih bertumpuk ke bawah** — ❌ **bukan** breadcrumb / pohon lipat
  (Bapak sudah 2–3× menolak).
- Kaitan diurut **urutan kitab**, ❌ bukan votes.
- **1 ayat = 1 blok** (dedup di blok) — **link tetap boleh diklik** (❌ jangan diabu-abukan;
  pernah dicoba lalu dibuang).
- Hapus = **satu ayat + SELURUH cabangnya**, konfirmasi 2 langkah; tidak ada konsep edit.

⚠️ **Yang sudah benar di plugin ANodes — JANGAN dibongkar:** data `silang.js` (5,21 MB ·
344.100 kaitan · IndexedDB `silang`) · mesin `terkait.js` · `ANodesAlkitab.ambilAyatBanyak()` ·
sambungan `tambahPenghias()`/`jalankanPenghias()` · pintu masuk gudang 🧩 + submenu `[🧩 ▼]` ·
urut urutan kitab · berentang ditampilkan lengkap.

✅ **Status 15 Sep 2026 — SUDAH DIKERJAKAN & LULUS UJI (352 uji, 0 gagal)** di kedua versi berkas.
Yang diubah: `plugin/ayat-terkait/tampilan.js` (**ditulis ulang**) · `plugin/ayat-terkait/plugin.js`
(keterangan & `pilihanTampil`/`caraTampil`/`simpanCaraTampil`) · CSS `.at-*` (di `css/app.css`,
blok **LOGIKA LAB 2**) · uji **AF3–AF17 diperluas** di `tools/uji-toolbar.js`.
❌ Tidak ada perubahan pada `index.html`, `js/editor.js`, maupun plugin Alkitab.

**Pelajaran penting dari pekerjaan ini:** pemahaman atas lab2 sudah benar, tetapi **belum
sampai dijadikan kode** — yang ada dulu cuma **bawaan tertutup** (K25 l), sedangkan plugin itu
dibangun menurut varian **lab3** (klik chip → teks langsung terbuka). Jadi jangan puas dengan
rencana/daftar usul: **pastikan logikanya benar-benar ditulis di kode & diuji.**

🐞 **Dua bug yang ketemu saat menguji sendiri (sudah diperbaiki — jangan diulang):**

| Jebakan | Akibat | Perbaikan |
|---------|--------|-----------|
| `gambarKotakPratinjau()` mencari kotak lama dengan `:scope > .at-pratinjau` pada **elemen yang salah** | pratinjau **menumpuk** (bukan gantian) | cari di dalam **`.at-anak`** |
| blok permanen ditaruh di **dalam kotak** (`.at-daftar`) | blok **hilang** sesudah `✓ pilih` (kotak dibongkar saat komit) | taruh di **wadah induk** kotak (`kotak.parentElement`) |
| `caraTampil()` / `simpanCaraTampil()` ikut **terhapus** waktu tampilan ditulis ulang | tombol pilihan cara di halaman keterangan plugin **mati diam-diam** | keduanya **wajib ada** di `tampilan.js` (dipanggil `plugin.js` lewat `window.ANodesAyatTerkaitTampilan`) |
| daftar chip tetap terbuka sesudah komit | halaman jadi panjang (bertentangan lab2) | properti `kotak._rapat = true` → baris chip **menutup**, sisakan **label jejak** + `kaitan lainnya (n)` |

### 0b. 🧵 Cara “menjahit” logika lab2 ke plugin ANodes (keputusan Bapak 15 Sep 2026)

> Bapak menegaskan: *“ini adalah **konsep plugin** seharusnya **lebih aman**.. karena sistem
> dibangun **terpisah** dari semua yg sudah dibangun”* — dan *“penempatan/aturan tetap pakai
> aturan ANodes sekarang”*. Jadi lab2 = **pola kerja**, ❌ bukan tampilannya.

| Aturan | Pelaksanaan |
|--------|-------------|
| Ambil | **logika**: pratinjau → `✓ pilih` → label jejak → blok bertumpuk → hapus cabang |
| ❌ Jangan | menyalin layar lab2 (2 kolom 1060px + panel samping 300px) |
| ✅ Pakai | wadah ANodes: halaman baca 480px · CSS `.at-*` · gudang 🧩 · IndexedDB |
| Pintu sambungan | `tambahPenghias()` / `jalankanPenghias()` (plugin Alkitab **tidak perlu tahu**) |
| Lepas plugin | semua tampilan kaitan **dibuang**; catatan, menu lain & plugin Alkitab **aman** |
| Sisa lab2 | `lab2.html` & `lab3.html` **jangan diutak-atik** (aturan lama) — hanya diambil idenya |

**Riwayat jalur (K27 b):** Bapak minta **coba cara A dulu** — kalau A sudah memadai,
**cara B tidak perlu**. Maksudnya: Riwayat Jalur dibuat **di dalam halaman baca** (cara A),
bukan menambah **panel samping** (cara B). Jadi jangan langsung membuat panel.

## 0a. 🧭 KONSEP INTI (ringkas) — rincian lengkap di `prompt.md` bagian 0

> Bagian ini supaya AI berikutnya **langsung paham cara berpikir ANodes** tanpa harus
> membaca seluruh berkas. ❌ Jangan diganti dengan panel di dalam catatan.

**ANodes** = catatan/penulisan bergaya MarkDown (kepala hitam, isi putih) untuk **menulis
sambil menggali Alkitab**. HTML/CSS/JS vanilla · **tanpa server** · `file://` · tampilan
**selalu gaya HP** (`.app` ±480px dipusatkan).

### 0a.1 Batasan teknis (tidak bisa dinegosiasi)

| Batasan | Akibat pada rancangan |
|---|---|
| tanpa server (`file://`) | ❌ jangan `fetch()` · data besar **ditanam** lewat `<script src>` |
| `localStorage` ±5 MB | data besar ⇒ **IndexedDB** (`anodes-plugin-db` / toko `data`) |
| berkas HP hanya 1 berkas | dibangun `ANodes-1berkas.html` oleh `tools/buat-1-berkas.js` |
| catatan = data pengguna | semua fitur plugin **wajib bisa dicabut** tanpa menyentuh catatan |

### 0a.2 **Sepuluh** halaman — semuanya **anak `body`**, saling menyembunyikan

```
#app-utama (catatan) · #baca-alkitab · #kerja-ayat · #kamus-halaman ·
#penguat-halaman · #sejarah-halaman · #peta-halaman (K68) ·
#bookmark-halaman (K81) · #baca1tahun-halaman (K96) · #berkas-halaman (K28h)
```
⚠️ **`#doc-alkitab` SUDAH DIHAPUS (K28h · 3 Nov 2026)** — diganti **`#berkas-halaman`**
(🗂️ Berkas Tersimpan). Pengolah markdown-nya dipindah ke **`js/markdown.js`** (❌ jangan dihapus —
dipakai Impor `.md` · “📖 Rapi” · rapikan tempelan K44).
1. Halaman **wajib anak `body`** — kalau di dalam `#app-utama`, ia ikut tersembunyi.
2. **`.app[hidden]` wajib `display:none !important`** (`display:flex` menimpa `hidden`).
3. Halaman **menyembunyikan DIRINYA SENDIRI** saat pindah.

### 0a.3 Penyimpanan dibagi 3

| Wadah | Isi |
|---|---|
| `localStorage` (`anodes-…`) | catatan · pengaturan · status plugin · pilihan tampilan · istilah pribadi |
| **IndexedDB** kunci `alkitab-tb` · `silang` · `kamus` · `penguat` · `sejarah` | data besar |
| `js/dokumen-data.js` (dari `.md`) | isi berkas proyek (ditanam, karena `fetch()` diblokir) |

⚠️ Muat data plugin: **berkas data dulu** → IndexedDB dipakai **hanya bila `meta.sidik` sama**.

### 0a.4 Plugin = inti rancangan

Kontrak: `window.ANodesPlug.push({ id, nama, ikon, versi, ringkas, angka[], keterangan,
fitur[], cara[], siap, tombolBuka + buka(), tombol[], tombolInfo[],
pilihanTampil[]/caraTampil()/pilihCara(), saatDipasang(), saatDilepas(), siapkanOtomatis() })`.

- **Plugin tidak boleh tahu plugin lain** — pakai **sambungan resmi**:
  `tambahPenghias/jalankanPenghias` · `daftarPintasan/lepasPintasan/segarkanPintasan` ·
  `tandaiWadahHalaman/bersihTandaWadah` · `pasangKaitAyatHalaman` ·
  `daftarPemulihHalaman/ingatAsalAyat/kembaliKeHalamanAsalAyat` · `tandaiHalaman` ·
  `ANodesEditor.terimaPaket/tempelPaket/angkatPaket/ingatPosisi/pulihPosisi` ·
  **`ANodesEditor.tambahPenghiasTanda/lepasPenghiasTanda/jalanPenghiasTanda/segarkanTanda`** (K45 i) ·
  `window.ANodesTandaKelas`.
- **`siapkanOtomatis()` WAJIB ADA** — kalau tidak, setelah F5 (plugin tetap terpasang)
  fitur tidak hidup lagi. (Pernah jadi sebab “tombol tidak muncul”.)
- **Tombol yang “tidak melakukan apa-apa”** ⇒ periksa dulu apakah plugin punya
  **`tombolBuka` + `buka()`**.
- **Lepas plugin ⇒ hanya hiasannya yang hilang**; catatan & plugin lain utuh (selalu diuji).

### 0a.5 Penandaan ayat & istilah — DUA hal terpisah

```
PENANDAAN (mesin)  → membungkus teks jadi <span class="…">   = tampilan
PENGHAIT  (tampilan) → addEventListener klik pada wadah      = bisa diklik
```

**“Sudah ditandai” ≠ “sudah bisa diklik”** — keduanya wajib di **wadah yang sama**.

Aturan: membungkus lewat **potongan teks (TreeWalker)** (❌ jangan `innerHTML.replace`) ·
tanda **tidak pernah disimpan** (`bersihSemuaTanda` sebelum simpan) · lewati node yang
**sudah bertanda** · kursor **tidak boleh lompat** (potong **hanya** kata di kursor;
posisi kursor = jumlah huruf).

### 0a.6 Perkakas `tools/` (semuanya Node.js)

**Pembangun/penyiap data:** `buat-1-berkas.js` · `siapkan-dokumen.js` ·
`siapkan-data-{alkitab,silang,kamus,penguat,sejarah}.js` · `tambahan-sejarah-kitab.js` (sumber data).

**Pemeriksa mutu data:** `bersih-dan-dan.js` (wajib sebelum gabung; bekerja pada **nilai JSON** saja) ·
`cek-hitung-hal.js` · `cek-penguat.js` · `cek-gaya-penguat.js` · `lihat-pasal.js` ·
`tambah-komentar.js` (cadangan otomatis · periksa kunci kembar · periksa nomor ayat).

**Alat uji:** `uji-cepat.js` (**966 uji**, hanya blok yang disentuh) ·
`uji-toolbar.js` (uji penuh · butuh izin · terima `window.__UJI_BLOK`).
⚠️ Keduanya memelihara `KUNCI_AMAN` (localStorage) — ❌ jangan dihapus.

**Alat sistem (bukan Node.js — PowerShell):** `adobe-mode/` (1 Nov 2026) — matikan/hidupkan
Adobe Creative Cloud saat coding. `adobe-mode.ps1 -Mode status|off|on` + 5 `.bat` pembungkus
+ `Buat-Pintasan-Desktop.bat`. **Pengaman:** kalau Photoshop/Lightroom/Illustrator/dll **terbuka**
⇒ skrip **BERHENTI** (kecuali `-Force`) · `node.exe` hanya dimatikan bila jalurnya memuat `Adobe`.
Terukur: **17 proses · 1.255 MB → 0 proses · 0 MB** (RAM bebas 0,7 → 1,9 GB).
⚠️ Skrip PowerShell **WAJIB ASCII murni** — karakter `—` rusak jadi `â€”` di PowerShell 5.1.

### 0a.7 Angka sistem (6 Nov 2026 — diukur ulang sesudah K102)

`index.html` **987** baris · `css/` **6.832** · `js/` **6.851** · `plugin/` **21.543** (tanpa data) ·
`tools/` **20.167** (tanpa data)
⇒ **56.380 baris kode** (tanpa data) · data tanam **±36,4 MB** ·
`ANodes-1berkas.html` **40.859.698 byte (38,97 MB)** · **±1.084 asersi** di `tools/uji-cepat.js`
(dihitung dari panggilan `ok(`) + **46 uji K85** di `tools/uji-k85.js` + **13 blok sasaran** di `tools/uji-blok/`
(`K28h` · `K64` · `K85t2` · `K86` · **`K87`** · `K90i` · `K92` · `K93` · `K96` · `K98` · `K99` · `K100` · **`K102`**).
Isi: **66 kitab · 1.189 pasal · 31.102 ayat** · penguat **100 %** · kaitan **344.100** ·
kamus **2.978 entri** (3.142 tulisan) · sejarah **66 kitab** · peta **234 nama katalog** ·
**📍 kata lokasi 4.441 ayat (14,3 %)** · **🔤 interlinear 3.778 ayat (4 Injil) · 2.833 Strong** ·
**🔀 paralel AYT 66 kitab · 31.102 ayat (5.073,4 KB)** ·
**📖 judul perikop 2.573 judul · 1.144/1.189 pasal (96,2 %) · 132,5 KB** ·
**🕒 linimasa 450 peristiwa · 9 zaman · 17.570 rujukan ayat · 213,4 KB**.
**12 plugin:** 📖 Alkitab · 🌿 Ayat Terkait · 📚 Kamus · 📖 Sejarah · 🖊 Penguat · 🗺️ Peta ·
🔖 Bookmark Ayat · **🔤 Interlinear** · 🗓️ **Bacaan 1 Tahun** · 🔀 **Paralel Terjemahan** ·
📖 **Judul Perikop** · 🕒 **Linimasa Sejarah** · (🕊️ Pengingat **dilepas** — idenya di papan C **I-09**).
🕒 **K87 (3 Nov 2026):** halaman ke-**11** `#linimasa-halaman` · **`plugin/linimasa/{linimasa,tampilan,plugin}.js`** ·
data **`plugin/linimasa/data/linimasa.js`** (213,4 KB · sidik **`lm-450--4003-57-3f9bc0c1`**) dibuat
**`tools/siapkan-data-linimasa.js`** dari **`tools/_sumber-linimasa/Events.csv`** dengan peta
**`tools/osis.js`** + terjemahan **`tools/linimasa-terjemah.json`** (450) & **`tools/linimasa-bagian.json`** (41) ·
kunci tampilan **`anodes-linimasa-zaman`** / **`anodes-linimasa-kata`** (wajib di `KUNCI_AMAN`).
⚠️ **BOM `\uFEFF`** & **`startDate` campur angka/ISO** = 2 cacat sumber yang wajib ditangani.
📁 **K14 (3 Nov 2026):** `C:\data\bible` **sudah tidak ada** ⇒ 4 pembangun data memakai
**`tools/sumber-data.js`** (`cariSumber()` → `$env:ANODES_SUMBER` · `ANodes\bible\data\` ·
`C:\data\bible\data\`).
🗂️ **K28h (3 Nov 2026):** menu **`[Doc]` DIHAPUS** ⇒ isi 5 berkas `.md` (±1,1 MB) tidak lagi
ditanam ⇒ berkas HP **−2,29 MB**. Pengolah markdown dipindah ke **`js/markdown.js`**
(❌ jangan dihapus — dipakai Impor `.md` · “📖 Rapi” · rapikan tempelan K44) ·
daftar rantai pindah ke halaman **`#berkas-halaman`** (`js/berkas.js`).
❓ **K64 (3 Nov 2026):** tombol **`#btn-bantuan`** di kepala · **`js/bantuan.js`** (**35,3 KB**) berisi
**11 teks bantuan** ditulis di dalam berkas (❌ tidak membaca `panduan.md` — data dokumen tidak
lagi ikut ke HP) · isinya **menyesuaikan halaman** lewat `halamanSekarang()` · modal memakai id
**`bp-*`** (⚠️ **`bt-*` BENTROK** dengan halaman 🗓️ Bacaan 1 Tahun).
👤 **K100 (3 Nov 2026):** **`js/pengguna.js`** ⇒ email **ditanya sekali**, data **6 kunci** terpisah
per email dengan awalan **`u:<email>::`**, baris server **`<email>|kunci`** ⇒ ☁️ sinkron pun terpisah ·
data lama **diwarisi** ke email pertama · `kunciData()` ada di `store` · `setting` · `bookmark` ·
`kerja` · `baca1tahun` · `kamus/tampilan` (**`kunciPribadi()`**).
⚠️ **`window.localStorage` JANGAN dibungkus `Object.defineProperty`** — halaman uji **menggantung 2×**;
pakai awalan eksplisit di tiap berkas.
☁️ **Sinkron K77b–K77i:** alamat Worker + kunci aplikasi **DITANAM** sebagai bawaan ⇒ perangkat baru
langsung bisa sinkron tanpa mengisi apa pun (token Turso tetap hanya di Worker) ·
**K77d** kolom alamat/kunci **dihapus** dari modal · **K77e** jembatan HTTP native (OkHttp)
supaya sinkron jalan di APK · **K77f** catatan contoh **tidak pernah** dikirim/diterima
kalau sudah ada catatan asli · **K77g** alat uji **tidak menyentuh** server (`window.__ANODES_UJI`) ·
**K77h** penghapusan **menyebar** (tombstone `anodes-sinkron-hapus`) ·
**K77i** tampilan **langsung segar** sesudah sinkron masuk (`ANodesStore.muatUlang()` +
`ANodesEditor.muatUlangCatatan()`).

## 0. Aturan Kerja

- 📐 **RINGKASAN KONSEP & METODOLOGI:** **`prompt.md` bagian 0** — memuat **konsep inti**,
  batasan teknis, arsitektur 7 halaman, penyimpanan, sistem plugin + sambungan resmi,
  cara penandaan, aturan kerja, **metode uji**, **perkakas `tools/`**, dan **portofolio angka**.
  Baca itu dulu bila butuh gambaran menyeluruh.
- 🔴 **TIGA METODE YANG BERLAKU (23 Sep 2026):** (1) **“menghitung elemen ≠ menguji yang
  terlihat”** ⇒ uji tampilan **wajib** `getComputedStyle` + diuji **di wadah tempat revisi** ·
  (2) **“ukur data dulu sebelum memutuskan aturan”** ⇒ pakai aturan **tersempit**, jangan
  aturan umum yang merusak banyak hal · (3) **“sudah ditandai ≠ sudah bisa diklik”** ⇒
  penandaan & pengait klik dua hal terpisah, wajib di wadah yang sama.
- ⭐ **ATURAN MUTLAK (diminta user 14 Sep 2026) — JANGAN dilanggar:**
  **setiap order user WAJIB lebih dulu DITULIS ke `rencanakerja.md`**
  (kasus + butir a/b/c dengan status ⬜), **baru dikerjakan SATU PER SATU — jangan sekaligus.**
  Walau user mengetik puluhan order sekaligus, tetap dicatat semua dulu, lalu
  dikerjakan satu butir per giliran (selesai → uji → update dokumen → lapor → lanjut).
  Pengecualian hanya kalau user sendiri bilang “kerjakan sampai selesai”.
- ⭐ **PAPAN ORDER — kerjakan ini lebih dulu tiap kali mulai.**
  Buka `rencanakerja.md` **bagian 0**. Di situ ada 4 tabel:
  **A. KASUS BELUM SELESAI** (per kasus + butir ✅/⬜) · **B. ANTREAN KERJA**
  (sudah disetujui, urut) · **C. IDE** (perlu diperdalam / ditahan / dibuang) ·
  **D. SELESAI** (arsip + tanggal). **User pelupa** — papan ini alat navigasinya;
  jangan sampai usang.
- ⭐ **Sesudah SELESAI kerja apa pun → WAJIB perbarui papan itu**:
  butir selesai diberi ✅ + **tanggal** · butir terakhir ✅ → kasusnya dipindah ke
  **D. SELESAI** · ide yang disetujui → dipindah ke **B** dan barisnya **dihapus** dari C.
  **Satu hal hanya boleh muncul di satu tabel.**
- Kerja **TAHAP DEMI TAHAP**. Satu perintah = satu tahap.
- Fitur baru: paparkan tahapan (a, b, c) → user bilang **"proses"** → baru dikerjakan.
- Perbaikan error/revisi: langsung kerjakan (tetap **backup dulu**).
- **WAJIB debug sendiri dulu** sebelum minta user tes — pakai
  **`tools/uji-toolbar.js`** (**403 uji otomatis**) + uji keyboard nyata.
  Setiap revisi/fitur baru → **tambahkan uji baru** ke file itu, lalu jalankan.
  ⚠️ Alat uji itu **menyimpan & memulihkan** isi `localStorage` sendiri
  (`KUNCI_AMAN`) — ❌ jangan hapus pengaman itu, kalau tidak catatan asli bisa tertimpa.
  ⚠️ Saat menguji **versi satu berkas**, tab browser **harus di depan** — di latar
  belakang timer ditahan, uji jadi lambat & tampak “macet” (itu bukan bug).
- 🔴🔴 **ATURAN UJI — SASARAN, BUKAN KESELURUHAN (Bapak 2 Nov 2026 · WAJIB · sudah ada pagarnya di kode):**
  > Bapak: *“saya mau kritisi soal uji .. agak terlalu lama.. curiga saya konsep uji itu ..
  > sepertinya semua perbaikan apa pun perbaikan pakai uji hanya satu .. sifat uji ini menguji
  > aplikasi keseluruhan.. jadi memang butuh waktu yg sangat lama.. menurut saya secara normal
  > adalah jika uji bukannya seharusnya **uji di lokasi atau di sasaran tepat diminta perbaikan** ..
  > nah posisi itu saja yg di uji sudah benar atau belum... tapi yg saya curigakan uji keseluruhan ..
  > di semua fungsi .. ini **tidak efektif** .. saya tunggu sebenarnya penting uji yg saya minta
  > revisi saja...”* lalu *“mengapa km pakai cara lama lagi.. padahal saya sudah minta bantu untuk
  > tidak km lakukan.. cari cara lain supaya tidak masuk lubang yg sama”*

  ✅ **KRITIK ITU BENAR — terukur (2 Nov 2026):**

  | Hal | Angka |
  |---|---|
  | `tools/uji-cepat.js` | **8.435 baris · 465 KB** |
  | Asersi | **893** |
  | Blok uji | **43** |
  | `pasang`/`lepas` plugin | **44×** |
  | Muat data besar (Alkitab 5 MB · penguat 12 MB · dll) | **12×** |
  | Waktu | **±4–7 menit** |

  🔴 **Sebabnya:** `window.__BLOK` **HANYA MENYARING LAPORAN** — seluruh 893 asersi
  **tetap dijalankan**. Jadi `--blok K92` tetap menguji **SELURUH aplikasi**.

  | Aturan | Pelaksanaan |
  |--------|-------------|
  | **1. Revisi ⇒ WAJIB pakai uji sasaran** | ✅ **`node tools/uji-sasaran.js K92`** — menjalankan **HANYA** `tools/uji-blok/K92.js` · **±10 detik** · terukur **35 uji = 10,9 detik** vs **4–7 menit** (54× lebih ringkas: 156 baris vs 8.435) |
  | **2. `tools/uji-chrome.js --blok` DILARANG** | 🛑 berkas itu sekarang **MENOLAK** `--blok` (exit code **2**) kecuali diberi `--paksa` — jebakan yang sama **tidak bisa terulang** |
  | **3. Membuat blok baru** | Buat `tools/uji-blok/<NAMA>.js` berisi kode browser; **wajib** mengeset `window.__HASIL_SASARAN` dan **memasang sendiri** plugin yang dibutuhkan (profil Chrome uji selalu baru) |
  | **4. Tanpa mengulang cara lama untuk “membandingkan”** | ❌ **JANGAN** menjalankan cara lambat hanya untuk membuktikan bahwa ia lambat. Buktikan dari **isi berkasnya** (jumlah baris/asersi) — itu sudah cukup |
  | **5. Uji menyeluruh** | Hanya kalau Bapak minta / sebelum rilis: `node tools/uji-chrome.js` (tanpa `--blok`) |

  ⚠️ **Pelajaran:** memperbaiki alat **tidak cukup**. Jebakan harus **ditutup di kode**
  (pagar `exit 2`) supaya AI berikutnya — atau saya sendiri — **tidak bisa** mengulanginya.

- ⭐ **ATURAN UJI — KECEPATAN (diminta Bapak 16 Sep 2026, JANGAN dilanggar):**
  > Bapak: *“tolong jangan pakai terus uji otomatis.. ini makan waktu sangat lama..
  > uji di bagian di revisi atau fitur baru.. itu saja.. jika mau jalankan uji otomatis..
  > beri tau.. karena saya harus tunggu lama.. sedangkan projek ini progress sangat lambat.”*

  | Aturan | Pelaksanaan |
  |--------|-------------|
  | **Uji apa** | **HANYA blok uji yang berhubungan** dengan yang direvisi/dibuat (mis. revisi K37 → uji **K37-01…K37-22**) |
  | **Uji cepat** | ✅ **`node tools/uji-sasaran.js K37`** — **±10 detik**, hanya blok itu yang dijalankan (lihat aturan **K94** di atas). ⚠️ **BUKAN** `tools/uji-cepat.js` (itu 893 asersi · ±4–7 menit) |
  | **Uji penuh** | ❌ **JANGAN** dijalankan tanpa izin. **Beri tahu Bapak dulu** (“saya mau jalankan uji menyeluruh ±5 menit”) |
  | **Saring laporan** | ⚠️ `window.__BLOK` **hanya menyaring LAPORAN** — seluruh asersi tetap jalan. Untuk benar-benar memilih, pakai `tools/uji-sasaran.js` |
  | **Versi HP** | Uji di `ANodes-1berkas.html` **hanya** kalau memang menyentuh berkas itu / diminta: `node tools/uji-sasaran.js K92 --berkas ANodes-1berkas.html` |
  | **Lapor** | Sebutkan **blok uji mana** yang dijalankan + hasilnya + **waktu nyata** (mis. “K92-01…17: 17 uji, 0 gagal, 10,9 detik”) |

  ⚠️ **Kenapa:** uji penuh memakan **±4 menit** dan Bapak harus menunggu. Progress proyek
  jadi lambat. Yang penting: **bagian yang diubah benar-benar teruji** sebelum Bapak mencoba.

- ⭐ **ATURAN TAMBAHAN UJI (Bapak 17 Sep 2026 — JANGAN dilanggar):**
  | # | Aturan | Pelaksanaan |
  |---|--------|-------------|
  | 1 | Uji **hanya bagian yang direvisi/ditambah** | Jalankan blok terkait saja; sesudah itu **Bapak** yang menguji |
  | 2 | Uji bermasalah & lama → **JANGAN ulangi cara yang sama** | Cara sama = keadaan sama = **looping error**; ganti pendekatan atau hentikan |
  | 3 | Bagian revisi yang sebabnya **tidak diketahui** & memakan waktu → **HENTIKAN, cari jalan lain** | ❌ jangan mengulang cara yang sama berulang-ulang |
  | 4 | ⏱️ **WAJIB beri PERKIRAAN WAKTU sebelum mulai** | Sebut “±3 menit” / “±5 menit” / “±10 menit”; kalau ternyata lebih lama → **kabari Bapak** |

  ⚠️ **Kenapa:** Bapak pernah menunggu **30 menit hanya untuk update informasi** — itu
  tidak boleh terjadi lagi. Bapak tidak mau duduk menunggu tanpa kejelasan.

- 🔴🔴 **SYARAT WAJIB — PERKIRAAN WAKTU (Bapak 5 Okt 2026, JANGAN pernah dilanggar):**
  > Bapak: *“masuk dalam syarat .. setiap perbaikan atau develop sistem baru **harus atau wajib
  > memberikan perkiraan waktu** kepada saya.. supaya tidak harus tunggu yg tidak jelas ...”*

  | # | Kewajiban |
  |---|-----------|
  | **1** | **SEBELUM mulai** — tulis di layar: **“⏱️ Perkiraan: ± N menit”** (contoh: *“⏱️ Perkiraan: ±3 menit”*). ❌ dilarang mulai tanpa angka |
  | **2** | Angka wajib **nyata** (dari pengalaman), ❌ bukan “sebentar” / “cepat” |
  | **3** | Kalau ternyata **lewat dari perkiraan** ⇒ **langsung kabari** Bapak: sudah berapa lama, sisa berapa |
  | **4** | **Saat selesai** — tulis **waktu nyata**: *“✅ Selesai — nyata ±2 menit (perkiraan ±3)”* |
  | **5** | Berlaku untuk **SEMUA**: perbaikan kecil, revisi, fitur baru, uji, build |
  | **6** | **Pekerjaan panjang** (mis. > 10 menit) ⇒ **pecah** menjadi butir kecil & sebut waktu **tiap butir** |
  | **7** | Kalau Bapak bilang **“proses sampai tuntas”** ⇒ tampilkan **“POSISI n dari m” + sisa perkiraan menit** setiap butir (aturan 18 Sep 2026) |

  ⚠️ **Kenapa:** Bapak tidak mau menunggu tanpa kejelasan — **tidak tahu** sudah sampai mana
  dan **berapa lama lagi**. Angka + kabar = rasa aman.

- 🔴🔴 **ATURAN KERAS KECEPATAN REVISI (Bapak 5 Okt 2026 — DILANGGAR 3×, JANGAN ke-4):**
  > Bapak: *“ini sudah di arahkan ke 3 kali · belum ada perubahan sama sekali · setiap revisi /
  > perbaikan saya harus tunggu hampir 1 jam .. revisi kecil tunggu sangat sangat lama ..
  > **1. uji selalu pada masalah revisi bukan keseluruhan** .. setiap kali di uji saya harus
  > tunggu ‘bego’ dan tidak ada berakhir .. selalu menggunakan ‘KorXYXban’ dijalankan berkali2 ..
  > apakah arahan keras ini sudah dimengerti sekali .. tolong diubah caranya ..
  > saya hanya revisi kecil uji seperti mau ubah 1 negara”*

  | # | Aturan | Cara melaksanakannya |
  |---|--------|----------------------|
  | **1** | **Revisi kecil ⇒ ❌ JANGAN pakai suite sama sekali** | Pakai **pemeriksaan pendek** `page.evaluate` **±10 detik** (baca angka nyata: `getComputedStyle`, jumlah elemen, dsb.) — seperti yang dipakai membuktikan K69f |
  | **2** | Kalau memang perlu suite (`tools/uji-cepat.js`) ⇒ **saring blok** | Setel `window.__BLOK = ['K70']` **sebelum** menempel ⇒ laporan hanya blok itu. ⚠️ **langkahnya tetap jalan** (ini meringkas **laporan**, bukan mempercepat) |
  | **3** | **Satu kali jalan, ❌ jangan ulang berkali-kali** | Kalau gagal ⇒ **perbaiki dulu kodenya**, baru jalankan **sekali lagi** |
  | **4** | **❌ JANGAN build / reload berulang** | `buat-1-berkas.js` (±26 MB) **hanya** kalau versi HP perlu dikirim — ❌ bukan tiap uji |
  | **5** | **Ukur dulu (1 perintah), baru ubah** | `page.evaluate` **sekali** → dari angka itu langsung putuskan perbaikannya |
  | **6** | **⏱️ Perkiraan waktu WAJIB disebut** | “±1 menit”, bukan “sebentar”. Kalau lewat ⇒ **kabari Bapak** |
  | **7** | **Perubahan WAJIB kelihatan** | Kirim **bukti**: angka + **tangkapan layar** sebelum ⇄ sesudah |
  | **8** | **Revisi kecil = ≤ 3 menit total** | Ukur 1× → ubah 1 berkas → periksa pendek → lapor |
  | **9** | 🔴 **GAGAL 2× ⇒ BERHENTI. ❌ JANGAN coba ke-3, apalagi ke-5.** | Bapak 28 Okt 2026: *“jika dicoba 2 kali tidak berhasil jangan diulang ke 3 apalagi 5 kali uji yg efektif”*. Cara sama = keadaan sama. Sesudah 2× gagal ⇒ **berhenti, laporkan apa adanya** (angka + sebab yang sudah terbukti), lalu **minta keputusan Bapak** atau ganti pendekatan yang **berbeda jenis** (bukan mengulang yang sama dengan tambalan kecil) |
  | **10** | 🔴 **Uji HANYA di lokasi revisi** | Bapak 28 Okt 2026: *“jangan selalu uji semua bagian.. tentu ini makan waktu yg lama.. uji pada lokasi revisi atau yg sedang dibuat”*. Kalau `tools/uji-cepat.js` tetap dipakai, **sadari bahwa `window.__BLOK` hanya menyaring LAPORAN** — seluruh langkah tetap jalan. Untuk revisi kecil, **tulis harness pendek sendiri** (`page.evaluate` berisi 10–20 pemeriksaan yang relevan) — **itu yang dipakai membuktikan K79** |

  ⚠️ **Sebab saya gagal 3×:** setiap kali menempel `tools/uji-cepat.js` **seluruhnya**
  (ratusan uji + lepas/pasang semua plugin + muat data besar) lalu diulang, dan
  **build ulang versi HP (26 MB)** berkali-kali. Itu yang membuat Bapak menunggu ±1 jam
  untuk satu perubahan satu baris CSS.

  ⚠️ **Bukti nyata 28 Okt 2026 (K79):** `window.__BLOK = ['K79']` **TIDAK mempercepat** —
  suite tetap menjalankan seluruh 43 blok (>100 detik, bahkan membuka halaman Alkitab).
  Yang **berhasil** = **harness pendek `page.evaluate`** berisi 19 pemeriksaan K79 →
  selesai **±5 detik**. ⇒ **Inilah cara yang benar untuk revisi kecil.**

- ⭐ **Pos 1-2-3-4-5 (Bapak 17 Sep 2026):** untuk pekerjaan besar (beberapa langkah),
  **tampilkan posisi “POSISI n dari m”** di layar supaya Bapak tahu sudah sampai mana.
  ⭐ **PROGRESS + PERKIRAAN WAKTU (Bapak 18 Sep 2026):** kalau Bapak bilang
  **“proses satu2 tapi sampai tuntas”**, kerjakan berurutan **b → c → d …** dan tiap butir
  **tampilkan di layar: sudah berapa persen & perkiraan berapa menit lagi**.
- **Backup** sebelum setiap perubahan → folder `backups/`.
- 🔴 **ATURAN BARU (Bapak 21 Sep 2026) — JANGAN dilanggar:**
  > Bapak: *“mulai sekarang folder bible tidak perlu diupdate.. karena saya tidak pernah
  > mengarahkan untuk update di folder bible..”*

  ⇒ ❌ **JANGAN mengupdate dokumen di `C:\data\bible\`** (`agents.md`, `prompt.md`,
  `CHANGELOG.md`, `rencanakerja.md`, `panduan.md`) **kecuali Bapak menyuruhnya langsung.**
  ⚠️ Ini termasuk **`bible/tools/*.js`** (mis. `build-lab3.js`, `siapkan-dokumen.js`) —
  ❌ jangan dijalankan tanpa perintah Bapak.
  ✅ **Yang tetap diupdate: dokumen ANodes saja** (5 berkas di `C:\data\ANodes\`).
  ℹ️ Folder `bible` sekarang **hanya sumber data** — penguat sudah **LENGKAP 66 kitab ·
  31.102 ayat (100 %)** dan sudah disalin ke `plugin/penguat/data/penguat.js`. Jadi
  **tidak ada lagi alasan menyentuh `bible`** kecuali ada perintah baru.
- Tiap tahap selesai → update `agents.md`, `prompt.md`, `CHANGELOG.md` (+ `panduan.md`,
  `rencanakerja.md`) — **termasuk 📋 PAPAN ORDER di `rencanakerja.md` bagian 0**.
  ⚠️ **Hanya di `C:\data\ANodes\`** — lihat aturan baru di atas soal folder `bible`.
- **Tidak ada server** — aplikasi murni `file://`, cukup buka `index.html`.
- ❌ **Versi Android dibatalkan** (revisi 13 Sep 2026). Folder `android/` kosong — abaikan.
- ❌ **Lab 1/2/3 JANGAN diutak-atik** — hanya boleh ambil idenya.
- 🔴 **Folder `C:\data\bible\` TIDAK PERLU DIUPDATE** (Bapak, 21 Sep 2026) —
  ❌ jangan sentuh dokumen maupun `tools/*.js`-nya kecuali Bapak menyuruh langsung.
  ✅ Update dokumen **hanya di `C:\data\ANodes\`**. `bible` = **sumber data**, bukan
  tempat kerja lagi (penguat sudah LENGKAP 66 kitab · 31.102 ayat · sudah disalin ke plugin).
- Folder `bible/` **belum dipindah** — tunggu arahan user (papan: **K14**).

> 📌 **Untuk "besok/berikutnya": buka 📋 PAPAN ORDER paragraf B**
> (`rencanakerja.md` bagian 0). Di situ urutannya sudah disortir — sekarang
> berikutnya **TAFSIR ULANG 10 KITAB LAMA** (Yeremia dulu — lihat **0a00a7**), sisanya **K45 i** dan **K7 g**
> (kutipan panjang).

## 1. Ringkasan Proyek

**ANodes** = aplikasi catatan/penulisan bergaya aplikasi **MarkDown**
(`C:\data\MarkDown`): **kepala hitam, isi putih, elegan, simple**.

Teknologi: **HTML / CSS / JS vanilla** — tanpa framework, tanpa server.
Dibangun bertahap mulai dari note/editor gaya markdown.

```
index.html  (satu halaman)
   ├── kepala hitam   → ANodes · status · [+ Baru] [Simpan] [Hapus]
   ├── panel kiri     → daftar catatan
   └── panel tengah   → toolbar (H1 H2 H3 ¶ • 1. B I) + area tulis putih
```

## 1b. Pesan untuk AI berikutnya (dibaca sebelum kerja)

1. **Papan order** = `rencanakerja.md` bagian 0.
   ✅ **Selesai terakhir (3 Nov 2026) — K64 + K100:** ❓ **tombol bantuan `[?]`** + 👤 **pemisahan
   data per email.**
   Pemilik proyek: *“help [?] dengan tujuan dan pejelasan perlu sekali .. mungkin satu hari bisa di
   saya share ke teman dekat .. sistem ini tidak bisa di google play atau ditolak karena
   menggunakan sistem webview.. nanti sistem hanya memiliki pemilah data menggunakan atau
   berdasarkan email”* + *“sekalian dibuat untuk isi 1x untuk seterusnya masuk email .. memisahan
   data satu user dengan yg lain .. paling banyak mungkin 20 pengguna... data dipisahkan dengan
   email saja”*.
   ✅ **Keputusan pemilik:** catatan lama **WARISI** (jadi milik email pertama) · email ditanya
   **SEKALI** saat pertama membuka · sinkron **PER EMAIL**.
   🔴 **Diukur dulu (K64):** navbar Alkitab **sudah penuh** — 9 tombol, terukur **324 = 324 px**
   di layar 344 px ⇒ ❌ mustahil menambah tombol `[?]` di tiap navbar. Kepala masih punya ruang
   (6 tombol, 257/257 px di 480 px) ⇒ **SATU tombol `[?]` di kepala**, isinya **12 halaman**
   berbeda (1.283–4.746 huruf), ditulis **di dalam `js/bantuan.js`** (❌ bukan dari `panduan.md` —
   data dokumen tidak lagi ikut ke versi HP sejak K28h).
   🔴 **Cara K100 (paling murah):** data dipisah dari **NAMA KUNCI** —
   `ANodesPengguna.kunci('anodes-x')` ⇒ `u:<email>::anodes-x`. **6 modul** cukup memakai satu
   pembantu `kunciData()`; struktur data **tidak berubah**. Sinkron: `kLokal(k)` untuk lokal,
   `kJauh(k)` = `email|kunci` untuk server ⇒ antar pengguna **tidak saling menimpa**.
   **MIGRASI WARISI** memindah (❌ bukan menduplikasi) kunci lama ke kunci ber-email saat email
   pertama diisi. **📊 HASIL:** **K64 34 uji · 0 gagal · 5,2 dtk** · **K100 34 · 0 · 4,4 dtk**
   (`index.html`) dan **68 · 0 · 6,0 dtk** (HP) · regresi **K92+K93+K96+K99 136 · 0** (HP) ·
   **K86+K98+K99 107 · 0** · **K28h 42 · 0**. HP **40.602.494 B (38,72 MB)** ·
   penanda **`v3Nov-i`** · pengguna **`v3Nov-j`** · sinkron **`v3Nov-b`**.
   **🐞 4 cacat:** `warisi()` memakai kunci mentah sebagai tujuan ⇒ migrasi **tidak pernah jalan** ·
   uji `ANodesStore.simpan()` dengan id karangan · uji pemisahan memakai `anodes-catatan-v1`
   (ditulis ulang editor) · emulasi sentuh dinyalakan otomatis ⇒ **K28h-40 gagal** (kepala 2 baris)
   ⇒ dijadikan **opt-in `--sentuh`**.
   Rincian: **0a00d9y-p** di atas.
   ✅ **Sebelumnya (3 Nov 2026) — K28h:** 🗂️ **menu `[Doc]` DIHAPUS + halaman Berkas Tersimpan.**
   Pemilik proyek: *“[doc] sudah tidak perlu.. karena sistem sudah hampir selesai”* ⇒ dipilih
   **“Hapus `[Doc]` + pindahkan daftar rantai ke halaman plugin 🌿 Ayat Terkait”**.
   🔴 **Diukur dulu:** `js/dokumen.js` (**1.094 baris**) ternyata memuat **3 hal sekaligus** —
   halaman dokumen · **daftar rantai tersimpan** · **pengolah markdown** yang dipakai
   **Impor `.md`/`.txt`**, tombol **“📖 Rapi”**, dan **rapikan tempelan (K44)**.
   ⇒ **Mesin dipindah, bukan dihapus:** **`js/markdown.js`** (BARU · `window.ANodesMarkdown`) ·
   **`js/berkas.js`** (BARU · halaman **🗂️ Berkas Tersimpan** `#berkas-halaman`) ·
   tombol kepala `📄 Doc` → **`🗂️ Berkas`** · daftar rantai pindah **utuh** ke `#bk-isi`
   (🌿 Buka · + Ayat · 🗑 tetap) · `js/editor.js` 4 tempat → `ANodesMarkdown` ·
   `plugin/ayat-terkait/kerja.js` → `berkas-halaman` · **DIHAPUS:** `js/dokumen.js` ·
   `js/dokumen-data.js` · `tools/siapkan-dokumen.js` · halaman `#doc-alkitab` ·
   `start.bat` & `tools/buat-1-berkas.js` tidak lagi menyatukan dokumen.
   **📊 HASIL:** HP **42.944.496 B (40,96 MB) → 40.539.519 B (38,66 MB)** = **−2,29 MB (−5,6 %)** ·
   **42 uji K28h · 0 gagal · 20,2 dtk** (`index.html`) & **42 · 0 · 20,3 dtk** (HP) ·
   regresi **K99+K86+K98 107 · 0** · **K92+K93+K96 94 · 0** · penanda **`v3Nov-h`**.
   **🐞 3 cacat uji:** blok uji tidak memasang plugin 📖 Alkitab (8 gagal palsu) ·
   uji Y21 memakai `ANodesDokumen.daftar` yang sudah tidak ada · uji AG1–AG11 menguji
   kotak cari `[Doc]` yang sudah tidak ada ⇒ ditulis ulang.
   Rincian: **0a00d9y-n** di atas · `rencanakerja.md` **18.5**.
   ✅ **Sebelumnya (3 Nov 2026) — K99:** 📖 **plugin judul perikop.**
   Bapak: *“ngk usah deh ... ada lagi pelengkapan alkitab ?”* ⇒ saya **ukur seluruh lapisan
   Alkitab** (penguat 100 % · sejarah 66/66 · bacaan 1 tahun 100 % · paralel 100 % ·
   **interlinear 97,9 %** · **ayat terkait 94,4 %** · **perikop 0 %**) ⇒ Bapak memilih **perikop**.
   **⚙️:** `tools/siapkan-data-perikop.js` (BARU) · `plugin/perikop/{perikop,tampilan,plugin}.js`
   (BARU) · `plugin/perikop/data/perikop.js` **132,5 KB** sidik `pk-2573-6df3cabe` · CSS blok K99 ·
   sambungan `tambahPenghias()` (❌ tanpa mesin baru).
   **📐 BENTUK:** `.pk-judul` **di atas baris ayat** · sub-judul `.pk-judul.pk-sub` · kaki
   atribusi CC BY-NC. **❌ TANPA TOMBOL NAVBAR** — diukur navbar sudah **9 tombol · 324 = 324 px**
   ⇒ tombol ke-10 meluber; ON/OFF lewat **halaman keterangan plugin** (`pilihanTampil`,
   kunci `anodes-perikop-cara`).
   **🐞 2 CACAT DATA:** penomoran berkas eBible **≠** nomor kitab (`02-GEN`=1 · `40-MAL`=39 ·
   `70-MAT`=40 · `96-REV`=66 · tidak ada `01-*`) ⇒ percobaan pertama hanya **27 kitab** ·
   **30 judul palsu** di Amsal 22–24 (`\s2 "—1—"` … `"—30—"`) ⇒ disaring `judulPalsu()`.
   **📊 HASIL:** **2.573 judul** · **1.144/1.189 pasal = 96,2 %** · Markus 1 = **9 judul**
   (pertama *“Pelayanan Yohanes Pembaptis”* di atas ayat 1) · gaya `rgb(107,79,29)` · `700` ·
   `inset 3px` · `18,75 px` · Mazmur 23/Kejadian 1/Amsal 22 = **1/1/1** · Imamat 22 = **0**
   (tidak error) · mati ⇄ tampil **0 ⇄ 9** · lepas plugin ⇒ **0 judul · 45 ayat utuh** ·
   pasang lagi ⇒ **9** · navbar **tidak berubah**.
   **🧪 42 uji K99 · 0 gagal · 9,0 dtk** (`index.html`) & **42 · 0 · 9,1 dtk** (HP) ·
   regresi **K86 42·0** · **K98 23·0** · **K92+K93 35·0**.
   **🐞 3 cacat uji:** Mazmur 119 punya **22** judul huruf Ibrani (bukan 13) · jumlah tombol
   navbar **tergantung plugin terpasang** · `.at-hias` tidak ada karena Ayat Terkait tidak terpasang.
   **📱** penanda **`v3Nov-g`** · HP **42.944.496 byte (40,96 MB)** · rincian: **0a00d9y-m** di atas
   & `rencanakerja.md` **18.3.4**.
   ✅ **Sebelumnya (3 Nov 2026) — K86:** 🔀 **plugin paralel terjemahan TB ⇄ AYT.**
   Bapak memilih K86 dari papan order. **🔴 KOREKSI BESAR (diukur, ❌ bukan diduga):** rencana
   18.3.1 menyebut **TSI** (`ind_usfm.zip` 1.377.614 byte) — setelah diunduh & diurai, TSI
   **hanya 48 kitab** (18 kitab PL tidak ada: 1CH · 2CH · JOB · PSA · SNG · JER · LAM · EZK ·
   DAN · HOS · JOL · AMO · OBA · MIC · NAM · HAB · ZEP · HAG). Diukur 3 terjemahan Indonesia
   ⇒ **Bapak memilih AYT** (`indayt_usfm.zip` 1.575.061 byte) = **66 kitab · 31.102 ayat**
   (persis sama dengan TB) · lisensi **CC BY-NC 4.0** (pemakaian pribadi).
   **📐 BENTUK:** **bertumpuk per ayat** (TB di atas, kotak AYT di bawah) — ❌ bukan 2 kolom,
   karena `.app` selalu gaya HP (maks 480px) ⇒ 2 kolom hanya ±220px.
   **⚙️:** `tools/siapkan-data-paralel.js` (BARU) · `plugin/paralel/{paralel,tampilan,plugin}.js`
   (BARU) · `plugin/paralel/data/paralel.js` **5.073,4 KB** sidik `ayt-66-31102-8b98ec85` ·
   tombol **`#baca-paralel`** di `.ay-nav-b1` (pola 🔖 K82) · sambungan resmi BARU
   **`ANodesAlkitabTampilan.lepasPenghias()`** · CSS blok K86.
   **🐞 3 CACAT PENGURAI (keduanya TANPA error — teks diam-diam kosong):** tabel USFM
   (`\tr`/`\tc`) ⇒ **Wahyu 7:5–8 hilang** (31.098 ayat) · baris puisi (`\q1`/`\q2`) ⇒
   **isi Mazmur hilang** (Mzm 23:1 = *“Nyanyian Daud.”* saja) · ayat gabung `(22:9)` ⇒
   diberi keterangan *“— (pada AYT ayat ini digabung dengan ayat N)”*.
   **📊 HASIL:** selisih **pasal 0 · ayat 0** · **0** penanda bocor · **0** kosong ·
   **36 kotak/36 ayat** (Yoh 3) · **6/6** (Mzm 23) · kaki atribusi CC BY-NC tampil ·
   navbar **tidak meluber** di 320 · 344 · 360 · 420 · 480 px · lepas plugin ⇒ tombol & kotak
   hilang, ayat TB utuh, pasang lagi ⇒ hidup.
   **🧪 42 uji K86 · 0 gagal · 13,4 dtk** (`index.html`) & **42 · 0 · 13,4 dtk** (HP) ·
   regresi **K98 23·0** · **K92+K93 35·0** · ⚠️ **K96-34 gagal bila dijalankan SESUDAH K98** —
   **terbukti bukan regresi K86** (gagal juga setelah perubahan saya dikembalikan; sebabnya K98
   meninggalkan halaman Alkitab terbuka).
   **📱** penanda **`v3Nov-f`** · HP **41.747,9 KB (40,77 MB)** · rincian: **0a00d9y-l** di atas
   & `rencanakerja.md` **18.3.3**.
   ✅ **Sebelumnya (1 Nov 2026) — K77i:** 🖥 **tampilan WAJIB ikut segar sesudah sinkron
   masuk.** 🔴 **Cacat terukur di APK:** `localStorage` **sudah** berisi catatan asli, tetapi
   **layar tetap menampilkan catatan contoh "Selamat datang di ANodes"** ⇒ pengguna mengira
   sinkron GAGAL. **2 sebab:** (a) `js/sinkron.js → ambil()` mengirim event
   **`anodes-sinkron-masuk`** tetapi **TIDAK ADA pendengarnya**; (b) `ANodesStore` menyimpan
   salinan di **MEMORI** (`let data`) ⇒ menulis langsung ke `localStorage` **tidak terbaca**.
   **Perbaikan:** `js/store.js` ➕ **`muatUlang()`** · `js/editor.js` ➕ **`muatUlangCatatan()`**
   + pendengar event. **BUKTI EMULATOR (APK dipasang BERSIH, sinkron otomatis DIMATIKAN):**
   sebelum layar *"Selamat datang di ANodes"* · judul *"Catatan Pertama"* → tekan sinkron ⇒
   *"Selesai · 5 kunci terkirim · 1 catatan masuk"* → sesudah layar *"Melakukan lebih dari
   diminta , terbaik"* · judul *"Melakukan lebih dari diminta , terbaik"* **tanpa buka ulang
   aplikasi** ✅ · **7 uji K77i · 0 gagal** · penanda **`v1Nov-h`** ·
   HP **32.139.975 byte (30,65 MB)** · **APK 31.769.931 byte (30,30 MB)** ·
   SHA-256 `FB93F30E…28E99` · `versionCode 18` · rincian: **0a00d9v** di atas.
   ⚠️ **`gradlew` langsung TIDAK menyalin aset** — `build-apk.bat` yang menyalin
   `ANodes-1berkas.html` → `app/src/main/assets/anodes.html`. Kalau memanggil `gradlew` sendiri,
   **salin dulu** (terukur: SHA-256 APK **sama persis** dengan build sebelumnya walau sumber berubah).
   ✅ **Sebelumnya (1 Nov 2026) — K77h:** 🗑 **catatan yang dihapus TIDAK BOLEH kembali dari
   server.** 🔴 **Cacat terukur:** PC **1 catatan**, server **5 catatan** ⇒ `ambil()` melaporkan
   **"4 catatan masuk"** ⇒ sinkron **hanya MENAMBAH, tidak pernah MENGHAPUS**. **Perbaikan —
   TOMBSTONE:** kunci **`anodes-sinkron-hapus`** · `catatHapus()` dipanggil `ANodesStore.buang()` ·
   `gabungCatatan()` menyaring id terhapus · `kirim()` menyertakan `d.hapus` di dalam muatan
   `anodes-catatan-v1`. **5 uji K77h · 0 gagal** · server **5 → 1 catatan** + peta `hapus` 3 id ·
   rincian: **0a00d9u** di atas.
   ✅ **Sebelumnya (1 Nov 2026) — K77g:** 🧪 **alat uji TIDAK BOLEH menyentuh server
   sinkron.** 🔴 **Cacat terukur:** menjalankan `tools/uji-cepat.js` di `index.html` membuat
   catatan **UJI** (`awal-1` berisi `"…sertaxyzwqv Taurat…"`) **TERKIRIM ke server sungguhan**
   (sinkron otomatis hidup + `tandaiBerubah()` dipanggil saat uji menyimpan). **Perbaikan:**
   `js/sinkron.js → modeUji()` membaca **`window.__ANODES_UJI`** ⇒ `kirim`/`ambil`/`sekarang`/
   `tandaiBerubah`/`mulaiOtomatis` **semua dilewati**; `tools/uji-cepat.js` menyalakannya di awal
   & mematikannya di akhir. **5 uji K77g · 0 gagal** · server dibersihkan ⇒ **1 catatan** ·
   penanda **`v1Nov-g`** · HP **32.123.891 byte (30,63 MB)** ·
   **APK 31.763.179 byte (30,29 MB)** · `versionCode 17` · rincian: **0a00d9t** di atas.
   ✅ **Sebelumnya (1 Nov 2026) — K77f:** 🧹 **catatan contoh TIDAK BOLEH mengotori
   daftar/server.** 🔴 **2 cacat terukur:** (a) `store.js → rapikan()` menulis
   `if (!c.waktu) c.waktu = Date.now()` ⇒ angka **`0` dianggap kosong** ⇒ perbaikan K77c
   **dibatalkan sendiri**; (b) `sinkron.js → kirim()` mengirim **seluruh** isi
   `anodes-catatan-v1` **tanpa menyaring** ⇒ server terisi **3 catatan** (2 contoh + 1 asli).
   **Perbaikan:** `waktu == null || === ''` · **`saringContoh()`** di `kirim()` (kalau tidak ada
   catatan asli ⇒ **JANGAN kirim**, supaya server tidak ditimpa daftar kosong) · `gabungCatatan()`
   membuang contoh lokal & melewati contoh dari server. **BUKTI DI EMULATOR (APK dipasang
   BERSIH):** sebelum sinkron **1 catatan** · `uji()` ⇒ *“Sambungan berhasil · 5 kunci di
   server”* · `sekarang()` ⇒ *“Selesai · 5 kunci terkirim”* · sesudah **1 catatan** ·
   **server 1 catatan** (tidak tercemar) · **7 uji K77f · 0 gagal** ·
   penanda **`v1Nov-f`** · HP **32.110.089 byte (30,62 MB)** ·
   **APK 31.756.327 byte (30,29 MB)** · `versionCode 16` · rincian: **0a00d9s** di atas.
   ⚠️ **`gradlew clean` WAJIB** sebelum build APK kalau sebelumnya build bertahap —
   tanpa clean dex lama tertinggal ⇒ APK membengkak **30,29 → 40,7 MB** (terukur).
   ✅ **Sebelumnya (1 Nov 2026) — K77e:** 🌉 **jembatan HTTP native — SINKRON DI APK
   AKHIRNYA JALAN.** 🔴 **Sebab terukur:** WebView Android **MEMBLOKIR** `fetch()` dari
   `file://` ke `https://` (CORS) — padahal di Chrome PC **berhasil**. **Perbaikan:**
   permintaan HTTP dikerjakan dari **sisi Android** (OkHttp) lewat
   `ANodesAndroid.httpKirim()`; `js/sinkron.js` memakainya kalau ada. ➕ izin `INTERNET`.
   **BUKTI DI EMULATOR (APK nyata):** `uji()` ⇒ *“Sambungan berhasil · 5 kunci di server”* ·
   `sekarang()` ⇒ *“Selesai · 5 kunci terkirim”* · **9 uji logika + 10 uji di APK · 0 gagal** ·
   penanda **`v1Nov-e`** · HP **30,61 MB** · **APK 31.750.899 byte (30,28 MB)** ·
   `versionCode 15` · rincian: **0a00d9r** di bawah.
   ✅ **Sebelumnya (1 Nov 2026) — K77d:** 🚫 **kolom “Alamat Worker” & “Kunci aplikasi”
   DIHAPUS dari modal sinkron.** 🔎 **Hasil debug:** APK **sudah benar** (alamat + kunci
   tertanam, `siap: true`, kolom terisi otomatis) — yang Bapak maksud adalah **kolomnya
   masih terlihat**. Sekarang modal hanya berisi keterangan + Sinkron otomatis + status +
   **3 tombol** ⇒ **buka File → ☁️ Sinkron → tekan ☁️ Sinkron sekarang**, selesai.
   **18 uji (index.html) + 14 uji (langsung dari `assets/anodes.html` di APK) · 0 gagal** ·
   sambungan **nyata BERHASIL** · penanda **`v1Nov-d`** · HP **30,60 MB** ·
   **APK 31.394.342 byte (29,94 MB)** · `versionCode 14` · rincian: **0a00d9q** di bawah.
   ✅ **Sebelumnya (1 Nov 2026) — K77c:** 🛡 **catatan contoh TIDAK BOLEH menimpa
   catatan asli**. 🔴 **Temuan berbahaya:** karena K77b membuat sinkron **langsung siap**,
   perangkat **BARU** (HP setelah update APK) langsung menyinkron ⇒ catatan **CONTOH**
   (`awal-1`/`awal-2`, `waktu` = sekarang) **mengalahkan** catatan **ASLI** pengguna di
   server ⇒ **data hilang** (terukur `masuk 0 · keluar 2`). **Perbaikan 2 lapis:**
   `waktu: 0` di `js/store.js` + **`TANDA_CONTOH`/`ialahContoh()`** di `js/sinkron.js`
   (supaya perangkat LAMA juga aman). **6 skenario diuji, semuanya AMAN** ·
   **10 uji K77c (index.html) + 9 uji (berkas HP) · 0 gagal** · sambungan **nyata**
   **BERHASIL** · penanda **`v1Nov-c`** · HP **30,59 MB** · rincian: **0a00d9p** di bawah.
   ✅ **Sebelumnya (1 Nov 2026) — K77b:** ☁️ **setelan sinkron dibuat PERMANEN**
   (alamat Worker + kunci aplikasi **ditanam** sebagai bawaan) ⇒ perangkat baru / HP /
   profil Chrome baru **langsung bisa sinkron tanpa mengisi apa pun** · **27 uji K77b +
   29 uji K77 resmi · 0 gagal** · token Turso **tetap hanya di Worker** ·
   rincian: **0a00d9o** di bawah.
   🔴🔴 **BERIKUTNYA = `K87`** (🕒 **plugin linimasa sejarah Alkitab** · ±4 jam ·
   `robertrouse/theographic-bible-metadata` · CC-BY-SA-4.0 · **halaman ke-11**).
   ✅ **K85 tahap 2 (interlinear 62 kitab) SELESAI lewat K90 + K90i + K85t2 tahap 1–3** —
   **cakupan kata isi PB 100 %** · rincian: **0a00d9y-i** di atas.
   ✅ **K86 (🔀 paralel TB ⇄ AYT) SELESAI 3 Nov 2026** — rincian: **0a00d9y-l** di atas.
   ⚠️ **Setiap tahap wajib diberitahu lebih dulu** (perkiraan jam) lalu **menunggu izin**.
   ✅ **Selesai terakhir (30 Okt 2026):** **K84** (🖊 tautan ayat di dalam teks penguat) ·
   **K83** (📚 kamus nama — **2.978 entri**) · **K82** (🔀 dua jalur bar pilihan ayat) ·
   **K81b** (🏠 home bookmark) · **K81** (📌 plugin bookmark) · **K80** (`[Full]` pratinjau) ·
   **K77** (☁️ sinkron PC ⇄ HP) · **K79** (📱 menu 3 tingkat) · **K78** (📦 dua APK dipisahkan) ·
   **K76** (📱 APK WebView).
   ℹ️ Ringkasan konsep & metodologi: **`prompt.md` bagian 0**.
   ⏸️ **Antrean lain (menunggu perintah):** **K87** 🕒 linimasa ·
   **K69 e** 🖍 stabilo peta · **K64 b–e** tombol `[help]` · **K28 h** menu [Doc]
   daftar temuan · **K32** panggil rantai ke catatan (sebagian tergantikan K40) ·
   **K74 d–f** APK native · **K75** editor native (ditunda) · **K16** tulis balik `.md` ·
   **K14** pindah folder `bible` · **K13** logo.
   📌 **Hanya SATU rencana kerja** — `rencanakerja-next.md` sudah **digabung & dihapus**
   1 Nov 2026. ❌ jangan buat berkas `rencanakerja-*.md` lagi.
2. **Uji otomatis wajib jalan sendiri dulu.** `tools/uji-cepat.js` → sekarang
   **966 uji, 0 gagal**. ✅ **HANYA blok yang berhubungan** dengan revisi — uji penuh
   (`tools/uji-toolbar.js`) **butuh izin** karena lama (dinilai dari sisi waktu).
   ⚠️ Jalankan **sekali** per muat halaman; kalau mau ulang ⇒ muat ulang halaman dulu.
   ⚠️ Kalau uji lambat/menggantung di blok lama ⇒ pakai **harness khusus** (lihat catatan di
   `0a00d1` bagian cacat uji).
3. **Versi HP:** selalu **`ANodes-1berkas.html`** (**30,56 MB** — Alkitab 5,08 · kaitan ayat 5,21 ·
   penguat 12,40 · kamus 0,48 · **interlinear 1,71**). ❌ Jangan kirim `index.html`. Wajib
   **build ulang** (`node tools/buat-1-berkas.js`) sebelum uji.
4. **Data besar → IndexedDB**, bukan localStorage. ❌ `fetch()` diblokir di `file://`.
5. **Satu-satunya pengendali `#toolbar.hidden` = `ANodesPlugin.terapkanBar()`.**
6. **Plugin harus bisa dicabut** tanpa menyentuh catatan user — selalu tulis uji untuk itu.
7. **Setiap perubahan tampilan WAJIB diberi PENANDA VERSI** (`const VERSI='v…'` +
   `…Tampilan.versi()`) — supaya bisa dibuktikan berkas mana yang termuat di browser.
8. **Uji tampilan memakai `getComputedStyle`** dan **diuji di wadah tempat revisi** —
   lihat **0. Aturan Kerja** butir 1–3 di atas.

> 📌 Lihat **bagian 7v** (cara kerja plugin Ayat Terkait + **logika lab2**) sebelum
> menyentuh `plugin/ayat-terkait/**` atau `plugin/alkitab/tampilan.js`.

## 2. Keputusan Final

| Topik | Keputusan |
|-------|-----------|
| Nama | **ANodes** |
| Lokasi | `C:\data\Anodes` (semua di dalam folder ini) |
| Teknologi | HTML / CSS / JS saja — tanpa server, buka `file://` |
| Acuan gaya | App MarkDown — atas hitam `#1e2733`, isi putih |
| Ukuran UI | **Selalu gaya HP** — kolom ±480px di tengah, daftar di atas, ukuran huruf/tombol sama di PC & HP |
| Cara tes | Langsung buka `index.html` di browser (PC/HP) |
| `start.bat` | Cukup buka `index.html` |
| Versi Android | ❌ Dibatalkan |
| Pindah `bible` | ⏸️ Ditunda — tunggu arahan |
| Lab 1/2/3 | ❌ Jangan diutak-atik (ambil ide saja) |

## 3. Struktur File

```
C:\data\Anodes\
├── index.html      (APLIKASI — kepala hitam, pengarah layout)
├── start.bat       (buka index.html)
├── css/
│   ├── base.css    (variabel warna + reset + wadah .app)
│   └── app.css     (kepala, panel, toolbar, editor, status, toast)
├── js/
│   ├── store.js    (data catatan — localStorage `anodes-catatan-v1`)
│   ├── setting.js  (pengaturan + pintasan — localStorage `anodes-setting-v1`)
│   ├── plugin.js   (GUDANG PLUGIN — localStorage `anodes-plugin-v1`)
│   └── editor.js   (editor + toolbar + daftar + pencarian + auto-save + pintasan)
├── plugin/
│   ├── alkitab/
│   │   ├── plugin.js   (KETERANGAN plugin — window.ANodesPlug)
│   │   ├── alkitab.js  (MESIN plugin — window.ANodesAlkitab)
│   │   ├── tampilan.js (TAMPILAN: tautan, halaman baca, cari)
│   │   └── data/
│   │       └── alkitab-tb.js (DATA ayat 5,08 MB — dibuat tools/siapkan-data-alkitab.js)
├── tools/
│   ├── uji-toolbar.js  (403 uji otomatis — uji penuh; terima window.__UJI_BLOK untuk saring laporan)
│   ├── uji-cepat.js   (±15 detik — HANYA fitur terbaru; pakai ini saat merevisi satu fitur)
│   ├── buat-1-berkas.js (bikin ANodes-1berkas.html untuk dikirim ke HP)
│   └── siapkan-data-alkitab.js (bikin plugin/alkitab/data/alkitab-tb.js)
├── ANodes-1berkas.html (versi SATU BERKAS — css+js+data menyatu, ±5,2 MB, untuk HP)
├── agents.md       (file ini)
├── prompt.md       (blueprint bangun ulang 100% sama)
├── CHANGELOG.md    (riwayat perubahan)
├── panduan.md      (panduan pengguna, bahasa sederhana)
├── rencanakerja.md (peta jalan)
└── backups/        (cadangan ber-timestamp)
```

## 4. Status Fitur

| Fitur | Status |
|-------|--------|
| Kerangka + kepala hitam + isi putih | ✅ TAHAP 1 |
| Panel daftar catatan (atas, gaya HP) | ✅ TAHAP 1 |
| Editor + toolbar H1 H2 H3 ¶ • 1. B I | ✅ TAHAP 1 |
| Dokumen proyek (5 file) | ✅ TAHAP 1 |
| Simpan permanen (localStorage) + auto-save | ✅ TAHAP 2 |
| Kategori catatan + pindah kategori | ✅ TAHAP 2 |
| Pencarian + saring kategori | ✅ TAHAP 2 |
| Toast "tersimpan jam:menit:detik" + titik status | ✅ TAHAP 2 |
| Ekspor / Impor cadangan (.json) | ✅ TAHAP 2 |
| Editor mode Word (hasil) | ✅ TAHAP 3 |
| Markup ketik cepat (`# `, `- `, `1. `) | ✅ TAHAP 3 |
| Tabel + edit tabel ala Excel | ✅ TAHAP 3 |
| Stabilo + warna huruf + ✕ | ✅ TAHAP 3 |
| Icon (28) + bullet pakai icon | ✅ TAHAP 3 |
| Toolbar hemat ruang (dropdown) + hide/unhide | ✅ TAHAP 3 |
| Pengaturan ⚙ (4 font + ukuran 12-24 + kecerahan) | ✅ selesai |
| Pintasan keyboard (9 aksi) + kustom | ✅ selesai |
| ↶ Batal / ↷ Ulangi (undo/redo) + Ctrl+Z/Ctrl+Y | ✅ selesai |
| 📱 Versi satu berkas untuk HP (`ANodes-1berkas.html`) | ✅ selesai |
| 📄 Menu **[Doc]** (baca + edit berkas proyek) | ✅ **selesai** (bagian 7n) |
| 🔍 **Menu [Doc]: cari kata / tanggal** (kata · tanggal · **◀ back / ▶ next**) | ✅ **selesai** (K28, 15 Sep) |
| 🔍 **Tombol Cari = cari kata DI CATATAN yang dibuka** (bilah cari + Ctrl+F) | ✅ **selesai** (K29, 15 Sep) |
| 📥📤 **File: Impor `.md`/`.txt` · Ekspor `.md`/`.txt`/`.pdf`** | ✅ **selesai** (K30, 15 Sep) |
| 🎯 **Kepala 1 baris** (dulu terlipat 2 baris) | ✅ **diperbaiki** (bagian 7n) |
| 🔍 **Tombol kepala dirapikan** — `Cari catatan ▼` → **`🔍 Cari`** (K27 a) | ✅ **selesai** 15 Sep 2026 |
| 🔍 **Cari kata di catatan yang dibuka** (bilah cari + ◀▶ + Ctrl+F) | ✅ **selesai** (K29, bagian 7w) |
| 📥📤 **Impor `.md`/`.txt` · Ekspor `.md`/`.txt`/`.pdf`** | ✅ **selesai** (K30, bagian 7w) |
| 🔍 **Cari kata/tanggal di menu [Doc]** (◀ back / ▶ next) | ✅ **selesai** (K28, bagian 7w) |
| Fitur lab3 (deteksi istilah, ayat, dst) | ⬜ TAHAP berikut |
| 📖 **Plugin Alkitab** (plugin pertama) | ✅ **TAHAP a–f · h SELESAI** · ⏸️ tahap **g ditahan** (keputusan user 14 Sep) |
| 🧩 **Gudang Plugin** (daftar + info + Pasang/Lepas) | ✅ **TAHAP a** |
| 🎯 **Kepala ringkas + gudang 2 kelompok** | ✅ **diperbaiki** (bagian 7p) |
| 📖 **Baris bar plugin** ❌ **dihapus** — semua urusan plugin lewat 🧩 | ✅ **TAHAP b → dibuang** (bagian 7p) |
| 💾 **Muat data Alkitab ke IndexedDB** | ✅ **TAHAP c** (bagian 7j) |
| 🔵 **Tautan ayat berwarna di catatan** | ✅ **TAHAP d** (bagian 7k) |
| 📖 **Halaman baca sebesar catatan + ↩ sorot** | ✅ **TAHAP e** (bagian 7k) |
| 📚 **Baca penuh + 3 cara cari ayat** | ✅ **TAHAP f** (bagian 7k) |
| 🎯 **Kursor tidak lompat (masalah lab3)** | ✅ **TAHAP h** (bagian 7k) |
| 🔴 **PILIH/KETIK diam setelah refresh (F5)** | ✅ **diperbaiki** (bagian 7l) |
| 🧩 **Gudang plugin tutup sendiri setelah Pasang** | ✅ **diperbaiki** (bagian 7m) |
| 🧩/▦ **Tombol kepala ikon TETAP** (dulu berganti sendiri → 🧩 kembar) | ✅ **diperbaiki** (K17, bagian 7p) |
| 🧩▼ **Tombol plugin di toolbar tulis** (dipulldown = plugin terinstall saja) | ✅ **K18** (bagian 7q) |
| 🐞 **Submenu hilang** karena `.toolbar{overflow-x:auto}` | ✅ **diperbaiki** (K18, bagian 7q) |
| 🐞 **Submenu 🧩 terpotong di PC** (kotak `.app` yang memotong) | ✅ **diperbaiki** (K19, bagian 7q) |
| 📤 **Kirim paket ayat dari Alkitab ke catatan** (klik angka → bar kirim → Tempel) | ✅ **selesai** (K20, bagian 7r) |
| 🏠 **Toolbar baca 1 baris + Cari disatukan** | ✅ **diperbaiki** (bagian 7k) |
| 🔧 **Bar paket ⇄ toolbar tulis bergantian lewat ▦** | ✅ **diperbaiki** (revisi K20, bagian 7r) |
| 🔧 **Pilihan panjang/singkat BENAR-BENAR dipakai** | ✅ **diperbaiki** (revisi K20, bagian 7r) |
| 🔢 **Nomor ayat tampil pada kalimat** yang dikirim | ✅ **ditambahkan** (revisi K20c, bagian 7r) |
| 🔍 **Pencarian Alkitab disempurnakan** (nama tombol · kata ditebalkan · cari lagi · PL/PB · kata dasar) | ✅ **selesai** (K21, bagian 7s) |
| 📖 **Alkitab ingat bacaan terakhir** (bukan Kejadian 1:1 terus) | ✅ **selesai** (K22 a, bagian 7t) |
| 🔍 **Form cari tidak lagi muncul 2×** di halaman hasil | ✅ **diperbaiki** (K22 b, bagian 7t) |
| 📚 **Ikon tombol wilayah dibuang** (Semua · PL · PB bertuliskan saja) | ✅ **diperbaiki** (K22 c, bagian 7t) |
| 🔍 **Cari ayat cukup SATU langkah** (popup dibuang, langsung halaman cari) | ✅ **selesai** (K23, bagian 7u) |
| 🐞 **Menu [Doc] blank** (editan kosong menimpa berkas asli) | ✅ **diperbaiki** (K24) |
| 📋 **Submenu panjang tidak terpotong** | ✅ **diperbaiki** (bagian 7m) |
| 🔗 **Plugin Ayat Terkait** (kaitan antar ayat, konsep lab3) | ✅ **TAHAP a–g SELESAI** (bagian 7v) · ✅ **logika LAB 2 SELESAI** (K25 h–o) · ✅ **HALAMAN KERJA SELESAI** (K31, 15 Sep) · ✅ **RENTANG AYAT SELESAI** (K34, 16 Sep) · ✅ **MODE GRUP SELESAI** (K37, 17 Sep) · ✅ **NAMA SINGKAT SELESAI** (K39, 17 Sep) · ✅ **INSERT KE CATATAN SELESAI** (K40, 17 Sep) |
| 🌐 **Gudang plugin dari internet** | 💬 **IDE didiskusikan** (rencanakerja.md bagian 14) — belum dikerjakan |
| 🗺️ **Plugin Peta Alkitab** (halaman ke-7 · citra relief NASA · 126 lokasi) | ✅ **K68 SELESAI** (4 Okt) · ✅ **K69** (sinkron ke proyek PC, 5 Okt) |
| 📍 **Kata lokasi per ayat di halaman baca** (tombol `📍` ⇒ kolom mini-peta + keterangan · >1 lokasi bergantian) | ✅ **SELESAI** (K69 butir b–e, **5 Okt 2026** — **3.720 ayat (12,0 %)** · **22 uji K69b · 0 gagal**) |
| 📌 **Plugin Bookmark Ayat** (tombol 📌 di navbar · seleksi berurutan · lompat ⇒ 2 bookmark · tanda 📌 · halaman sendiri · Copy/Edit/Hapus · mode edit + stabilo · sinkron) | ✅ **SELESAI** (K81, **30 Okt 2026** — **85 uji (K80+K81) · 0 gagal** · HP **27,90 MB**) |

> 📌 **Untuk STATUS & URUTAN kerja, lihat `rencanakerja.md` bagian 0
> (📋 PAPAN ORDER).** Tabel di atas hanya ringkasan cepat; papan itulah
yang resmi dan selalu disortir.

## 7. 📖 Rencana Plugin Alkitab (keputusan 13 Sep 2026)

> ANodes = **wadah**; Alkitab / istilah-IT / mesin = **plugin** yang bisa dicabut.
> Gaya **seperti WordPress**: daftar plugin + halaman keterangan + tombol **Pasang/Lepas**.

### 7a. Jawaban user atas 5 pertanyaan klarifikasi

| # | Hal | Jawaban user |
|---|-----|--------------|
| 1 | 3 cara cari ayat | ✅ **Pilih dari daftar** · **Ketik nama ayat** · **Cari lewat kata/kutipan** |
| 2 | Kata "senada" | ✅ Cukup **sama persis & mirip** (`kasih` cocok `mengasihi`) — belum pakai daftar sinonim |
| 3 | Data yang dipasang | ✅ **Ayat saja dulu** (±6 MB) |
| 4 | Cara pasang | ✅ **Persis WordPress** (daftar plugin + info + Pasang/Lepas) |
| 5 | Letak tombol | ✅ **Baris ke-2 di bawah bar hitam**, **bergantian** dgn toolbar tulis; keduanya tetap bisa **sembunyi/tampil** |

### 7b. Temuan riset lab3 (penting)

- Lab3 **TIDAK punya** "cari ayat lewat kata/kutipan" → metode ke-3 **dibuat baru**.
- Lab3 punya: **PILIH** (grid kitab→pasal→ayat) + **KETIK** (`abParseKetik`, `abCariKitab`
  dgn `AB_ALIAS_KETIK` + fuzzy Levenshtein `skor<=3`) + baca pasal penuh.
- Lab2 (`CATATAN-METODE-BAK.md` bagian 6) pernah punya **pencarian kata/frasa**
  (gagal/ belum jadi) → bisa diambil idenya: hasil **dikelompokkan per kitab**.
- `rencanakerja.md` bible Tahap 4 no.4 = **"Pencarian: cari kata/frasa di seluruh
  Alkitab, hasil dikelompokkan per kitab"** → acuan pembuatan metode ke-3.

### 7c. Struktur bar (keputusan user — "bergantian")

```
KEPALA HITAM:  ANodes      [▦] [⚙] [File▼] [Cari▼]
BARIS KE-2 (bergantian):
   toolbar tulis → H1 H2 ¶ • B I ▦ ▬ ✅
   bar plugin    → 📖 Alkitab | 🧩 gudang plugin
```

- Tombol `▦` = ganti **toolbar tulis ⇄ bar plugin**; status disimpan di localStorage
  (kunci baru, mis. `anodes-bar`).

### 7d. Aturan wajib plugin

- Data besar → **IndexedDB** (localStorage cuma ±5 MB); tampil “Memuat plugin Alkitab…”.
- Muat plugin via **`<script src>`** — ❌ jangan `fetch()` (diblokir Chrome `file://`).
- ❌ **JANGAN ULANG MASALAH KURSOR lab3** → pakai **A** (posisi kursor = hitungan huruf),
  **B** (warnai dari belakang ke depan), **C** (lewati sementara kata di kursor).
- Tiap revisi → **tambah uji baru** di `tools/uji-toolbar.js`.

### 7e. Tahapan plugin (a–i)

a. ✅ **SELESAI** — Gudang plugin + halaman info gaya WordPress
b. ✅ **SELESAI** (13 Sep) → ❌ **DIBUANG 14 Sep 2026 (K17)** — baris bar plugin tidak dipakai lagi; cukup satu baris toolbar tulis, plugin lewat 🧩 (bagian 5f)
c. ✅ **SELESAI** — Muat data Alkitab ke IndexedDB + tampilan “Memuat…” (bagian 7j)
d. ✅ **SELESAI** — Deteksi + link warna ayat di editor (alias + rentang) + kotak isi ayat
e. ✅ **SELESAI** — Halaman penuh sebesar note + tombol ↩ kembali + sorot tempat klik
f. ✅ **SELESAI** — Menu Baca Alkitab penuh (kitab→pasal→ayat) + 3 cara cari
g. ⬜ Cari lewat kutipan panjang (penyempurnaan cara ke-3)
h. ✅ **SELESAI** — Penutup masalah kursor (A+B+C) — kursor terukur tidak lompat
i. ⬜ Uji otomatis tambahan + update dokumen proyek

> Rincian penuh ada di `rencanakerja.md` bagian 13.

### 7g. ⚙ Cara kerja gudang plugin (TAHAP a — sudah jadi)

**Aturan semua plugin (dari user):** setiap plugin yang dibuka harus bisa **kembali
+ mendarat tepat di tempat klik tadi** (lihat 7f). Berlaku untuk semua plugin.

**File baru:**

```
plugin/alkitab/plugin.js   → KETERANGAN plugin (window.ANodesPlug.push({...}))
js/plugin.js               → mesin gudang plugin (ANodesPlugin)
```

**Kontrak plugin** (objek yang di-`push` ke `window.ANodesPlug`):

| Kunci | Isi |
|-------|-----|
| `id` | nama unik, mis. `'alkitab'` |
| `nama`, `ikon`, `versi`, `penulis`, `ukuran` | identitas |
| `ringkas` | satu baris penjelasan di daftar |
| `angka` | `[{n:'66',l:'kitab'}, …]` kotak angka ringkas |
| `keterangan` | paragraf “apa ini” |
| `fitur[]` | daftar “yang bisa dilakukan setelah dipasang” |
| `cara[]` | langkah pakai (bernomor) |
| `catatan[]` | “sebelum memasang, perlu diketahui” |
| `siap` | `true` kalau data sudah lengkap |
| `saatDipasang()` / `saatDilepas()` | (opsional) jalan saat Pasang/Lepas |

**Simpan status terpasang:** localStorage **`anodes-plugin-v1`** → `{daftar:['alkitab']}`.

**Aturan penting:**
- Plugin dimuat lewat **`<script src="plugin/<id>/plugin.js">`** — ❌ jangan `fetch`
  (Chrome `file://` memblokir fetch, tapi `<script src>` diizinkan).
- Tombol **🧩** di kepala → gudang plugin. Tombol jadi **aktif (putih)** kalau ada
  plugin terpasang + `title` jadi “Gudang Plugin (n terpasang)”.
- `ANodesPlugin.pasang(id)` / `.lepas(id)` → memanggil `saatDipasang/saatDilepas`.
- ❌ Lepas plugin **TIDAK** menyentuh catatan user (uji P16 memastikan).

### 7h. 📖 Baris bar plugin (TAHAP b — 13 Sep 2026, ❌ DIHAPUS 14 Sep 2026 oleh K17)

> ⚠️ **Bagian ini RIAWAYAT.** Baris “bar plugin” (`#bar-plugin`) sudah **tidak ada**.
> Sekarang: `▦` = toolbar tulis (ikon tetap) · `🧩` = semua urusan plugin (1 halaman).
> Aturan baru ada di **7p**.`,

**Letak:** satu baris di bawah kepala hitam, **bergantian** dengan baris toolbar tulis.
Keduanya tidak pernah tampil bersama.

```
KEPALA HITAM : ANodes   [▦] [⚙] [🧩] [File ▼] [🔍 Cari ▼] [Doc]
info         : Judul · Kategori: [▾] · n kata
BARIS KE-2   : toolbar tulis → H1 H2 ¶ • B I ▦ ▬ ✅
               (baris “bar plugin” sudah DIHAPUS — plugin lewat 🧩)
```

**Tombol kepala — ikon TETAP, dua maksud yang jelas (perbaikan 14 Sep 2026):**

| Tombol | Ikon | Aksi |
|--------|------|------|
| `#btn-toolbar` | **▦ tetap** | toolbar tulis: klik = sembunyi/tampilkan · **Alt+klik** = sembunyikan seluruh baris ke-2 |
| `#btn-plugin` | **🧩 tetap** | **semua urusan plugin** dalam satu halaman |

❌ **JANGAN** membuat ikon tombol berganti sendiri. Dulu `#btn-toolbar` menaruh 🧩 saat
ada plugin → **kembar** dengan `#btn-plugin` (🧩) di sebelahnya, user bingung (K17).
❌ **Baris “bar plugin” (`#bar-plugin`) sudah DIHAPUS** — cukup satu baris: toolbar tulis.

**Simpan:** localStorage **`anodes-bar`** → `{nampak:'toolbar'|'plugin', siap:'1'|'0'}`.
Versi lama (`anodes-toolbar='0'`) dimigrasi otomatis saat pertama dibaca.

**Pemilik tampil/sembunyi:** `ANodesPlugin.terapkanBar()` — satu-satunya pengendali.
`js/editor.js` **tidak lagi** mengatur `#toolbar.hidden` (dulu bentrok).
Di `index.html` **tidak ada lagi listener** pada `#btn-toolbar` (dulu dobel).

**Muat 1 baris:** baris ke-2 gaya HP ±480px (muat ±42–43 huruf). Karena itu bar
plugin cukup 2 tombol; **tiga cara cari** (`caraCari`) dipilih di dalam panel Cari,
bukan dijejer di bar.

**Tombol belum siap:** kalau `siap:false`, tombol tetap tampil (sedikit pudar) dan
saat diklik hanya memberi pesan toast “⏳ … menyusul pada tahap berikutnya” —
**tidak error** walau mesin Alkitab belum ada (`panggilAlkitab()` memeriksa dulu).

### 7j. 💾 Data Alkitab & simpanan cepat (TAHAP c — sudah jadi)

**Dua berkas baru:**

```
tools/siapkan-data-alkitab.js   ← dijalankan 1× di PC (Node.js)
plugin/alkitab/data/alkitab-tb.js   (5,08 MB)  window.ANodesAlkitabData = {…}
plugin/alkitab/alkitab.js       ← MESIN plugin (window.ANodesAlkitab)
```

**Cara memuat data & simpanan cepat (urutan di `ANodesAlkitab.muat()`):**

```
1. window.ANodesAlkitabData sudah ada di halaman?  → pakai (versi 1 berkas)
2. sudah ada di IndexedDB (`anodes-plugin-db` / toko `data` / kunci `alkitab-tb`)?
      → pakai (±40 ms, tanpa membaca 5 MB lagi)
3. belum ada → muat berkas lewat <script src> → lalu SIMPAN ke IndexedDB
```

- ❌ **Jangan `fetch()`** berkas data — diblokir Chrome di `file://`.
  Yang dipakai: `document.createElement('script')` + `document.head.appendChild`.
- ❌ **Jangan taruh 5 MB di localStorage** (batas ±5 MB) — pakai **IndexedDB**.
- Saat **Pasang plugin**, `ANodesPlugin.pasang()` memanggil `ANodesAlkitab.dipasang()`
  → menampilkan lapisan **“📖 Memuat plugin Alkitab…”** (elemen `#memuat-plugin`),
  memuat data, menandai tombol bar `siap:true`, lalu menutup lapisan.
- Lapisan memuat dikendalikan `ANodesPlugin.lapisMemuat(nama|null, persen, ket)`.
- ⚠️ Kalau data sudah tersimpan, pemuatan hanya ±40 ms → lapisan diberi **tunda 450 ms**
  supaya tetap terlihat (tidak berkedip hilang).

**Rangkaian skrip di `index.html` (urutan wajib):**

```html
<script src="plugin/alkitab/plugin.js"></script>   <!-- keterangan plugin -->
<script src="plugin/alkitab/alkitab.js"></script>  <!-- mesin plugin -->
<script src="plugin/alkitab/tampilan.js"></script><!-- tampilan plugin -->
<script src="js/store.js"></script>
<script src="js/setting.js"></script>
<script src="js/plugin.js"></script>
<script src="js/editor.js"></script>
```

⚠️ **`ANodesPlugin`, `ANodesSetting`, `ANodesStore` WAJIB dipasang ke `window`.**
Ketiganya ditulis dengan `const` — dan `const` **tidak otomatis** muncul di `window`.
Berkas plugin (`plugin/<id>/*.js`) hanya bisa memanggil lewat `window.*`.
Tanpa itu: lapisan “Memuat…” tidak muncul & tombol bar tetap dianggap belum siap.

⚠️ **Nama variabel di `tools/uji-toolbar.js` harus unik** — dulu pernah bentrok
(`tampilLapis` sudah dipakai) sehingga seluruh uji gagal jalan (SyntaxError).

**API `ANodesAlkitab`:** `muat(lapor)`, `siap()`, `meta()`, `dipasang()`,
`daftarKitab()` → `[{no,nama,singkatan}]`, `ambilPasal(noKitab,noPasal)`,
`ambilAyat(noKitab,noPasal,noAyat)`, `jumlahPasal(noKitab)`, `data`.

**Catatan nomor kitab:** nomor = urutan 1–66. Mis. `Kejadian=1`, `Mazmur=19`,
`Ibrani=58`, `Wahyu=66`.

**Versi satu berkas:** `tools/buat-1-berkas.js` juga **menyertakan data Alkitab**
(disisipkan sebelum `</body>`) → hasilnya ±5,2 MB, dan di HP datanya langsung ada
(tidak perlu baca berkas terpisah).

### 7k. 🔵 Ayat jadi tautan + halaman baca GAYA BUKU + kursor (TAHAP d/e/f/h)

**Berkas:** `plugin/alkitab/tampilan.js` (tampilan) · mesin di `alkitab.js`.

**Struktur halaman (WAJIB):**

```html
<div class="app" id="app-utama"> … </div>            <!-- catatan -->
<div class="app halaman-alkitab" id="baca-alkitab" hidden>
   .alkitab-nav#alkitab-nav                                        <!-- BARIS 1+2 (K63) -->
     ├─ .ay-nav-b1 → #baca-kembali 🏠 · #baca-kitab ▾ · #baca-pilih 📋 PILIH
     │              #baca-ketik 🔍 Cari · (+ 📤 · 🖊 dari plugin)     flex-wrap: wrap
     └─ .ay-nav-b2 → #baca-kitab-nama (kitab) · #baca-pasal ▾
                     #baca-prev ◀ · #baca-next ▶ · #baca-back ↩ · #ay-nav-jml “n ayat”
   .baca-isi#baca-isi   → .ay-judul · .ay-meta · .ayat-baca
</div>
```

⚠️ **K63 (23 Sep 2026):** navbar dibelah **2 baris** (`flex-shrink: 0` ⇒ **di-freeze**, tidak ikut
menggulir) dan berada **DI LUAR** `#baca-isi`. **Baris 2 sekaligus JUDUL pasal** ⇒ `.ay-judul` &
`.ay-meta` di dalam bacaan disembunyikan (`.ay-judul-samar` · `.ay-meta-samar`) — ⚠️ **elemennya
TETAP ADA** karena dipakai sebagai **jangkar** plugin 📖 Sejarah & 🌿 Ayat Terkait.
**Kotak pilihan KITAB tetap ada di baris 1** ⇒ **ganti kitab punya DUA pintu:** kotak
**`[ 1 Samuel ▾ ]`** atau tombol **📋 PILIH**.
🔴 **WAJIB `min-width: 0`** pada `select#baca-kitab` (+ lebar tetap) — kalau tidak, kotak itu
mendorong 🔍 Cari/📤/🖊 ke baris berikutnya ⇒ navbar **3 baris** (sebab kegagalan versi pertama).
Di layar ≤390px teks tombol 📋 PILIH & 🔍 Cari disembunyikan (`.ay-lbl`) ⇒ **ikon saja** (pola I-15).
⚠️ ❌ **JANGAN** pakai `overflow-x: auto` di navbar — anak yang menonjol bisa **terpotong** (K18).

⚠️ `#baca-alkitab` harus **sejajar** dengan `#app-utama` (keduanya anak `body`).
⚠️ Keduanya `.app` → lebar sama = halaman ayat **sebesar catatan**.
⚠️ Wajib `.app[hidden]{display:none!important}` (lihat 5d).

**Format BUKU (meniru lab3):**

| Bagian | Bentuk |
|--------|--------|
| Kepala buku | `.ay-judul` = “Matius 5” · `.ay-meta` = “48 ayat” + garis |
| Ayat | `.ayat-baca` (blok) > `span.no` (nomor kiri) + `span` teks |
| Perkataan Yesus | `span.merah` = `#b3261e` (data `a.merah` dari data TB) |
| Ayat yang dituju | `.ayat-baca.target` — latar `#fdf3d7` + garis `#f5a623` |
| Pindah pasal | `.ay-nav` di bawah bacaan |
| Hasil pencarian | memakai `.ayat-baca` juga, judul `.ay-judul` |
| Tautan ayat di hasil | `.ay-link-kecil` (tombol biru kecil) |

**Navbar baca — ✅ K63 (23 Sep 2026) DIRAPIKAN 2 BARIS + JUDUL DI-FREEZE:**

```
[🏠] [ 1 Samuel ▾ ] [📋 PILIH] [🔍 Cari] [📤] [🖊]        ← baris 1: 5 tombol + KOTAK KITAB
1 Samuel   [ 7 ▾ ]  [◀] [▶]  [↩]                17 ayat    ← baris 2: SEKALIGUS JUDUL
```

| Tombol | Fungsi | Pelaksanaan |
|--------|--------|-------------|
| `#baca-kembali` (🏠) | balik ke catatan + sorot tempat klik | `tampilan.js → kembali()` |
| `#baca-pilih` (📋 PILIH) | grid kitab→pasal→ayat — **pintu ke-1 ganti kitab** | `bukaPilih()` · overlay `#ab-pk-overlay` |
| `#baca-kitab` (▾) | ganti kitab → selalu mulai pasal 1 — **pintu ke-2 ganti kitab** (di baris 1, `width` 88px · 🔴 `min-width: 0`) | `gambarPasal(no, 1, 0, true)` |
| `#baca-pasal` (▾) | ganti pasal (isi = **angka saja**) — **78px** | `gambarPasal(no, pasal)` |
| `#baca-prev/next` | pasal ±1, otomatis non-aktif di ujung | `segarkanTombol()` |
| `#baca-back` (↩) | kembali ke posisi sebelumnya | **riwayat 30 langkah** (`riwayat[]`) — sekarang di **baris 2** |
| `#baca-ketik` (🔍 Cari) | satu kotak: nama ayat **atau** kata/kutipan | `bukaKetik()` · overlay `#ab-ketik-overlay` |
| `#baca-kitab-nama` | **tulisan** nama kitab di baris 2 | diisi `segarkanBaris2()` (dari `isiKepalaPasal()`) |
| `#ay-nav-jml` | **“n ayat”** di ujung baris 2 | diisi `segarkanBaris2()` |

⚠️ **Cara buka Alkitab ❌ TIDAK LAGI dipilih di ⚙ Pengaturan** — pilihan `caraAlkitab`
(`pulldown` ⇄ `pilih`) **DIHAPUS 23 Sep 2026 (K63)** atas arahan Bapak: *“ternyata bisa rapih
tanpa harus diatur pada ⚙ Pengaturan · ⚙ Pengaturan untuk pilih **di hilangkan lagi**”*.
Bentuknya kini **selalu 2 baris**. `caraBaca()` / `terapkanCaraBaca()` / `segarkanSamarJudul()`
tinggal **no-op** supaya pemanggil lama tidak error.
⚠️ **Perbaikan 14 Sep 2026:** tombol **“↑ kembali” diganti `🏠`** (terlalu makan ruang).
⚠️ **`⌨ KETIK` dihapus** — fungsinya **disatukan** dengan `🔍 Cari`.
⚠️ `Ctrl+B` = kembali ke catatan (sama seperti 🏠) supaya aman dari kebiasaan menekan Ctrl+B.
⚠️ `#baca-pasal` isinya **angka saja** (“1”) — bukan “Pasal 1” (penjelasan lewat `title`).
⚠️ Tinggi `.app`/`body` pakai **`dvh`** (`100dvh`), bukan hanya `vh` — kalau tidak, di HP
(alamat browser masih tampil) tinggi app melebihi layar → toolbar atas terpotong.
❌ **JANGAN** pakai `overflow-x: auto` di navbar (pelajaran K18: anak menonjol bisa **terpotong**).

⚠️ **Aturan riwayat:** `gambarPasal(..., tanpaRiwayat)` — klik tautan dari catatan
memakai `true` (riwayat direset), ganti pasal memakai `false` (dicatat).
⚠️ **📋 PILIH** meniru lab3: grid **6 kolom** (4 kolom di layar ≤480px), kitab
**Perjanjian Baru (no ≥ 40)** berlatar gelap (`.ab-pk-kitab.pb`), ada langkah
“← kitab” / “← pasal” dan tulisan langkah di bawah panel.
⚠️ **🔍 Cari** satu kotak serba bisa: nama ayat → tombol “📖 Buka …”;
kalau bukan nama ayat → tombol “🔍 Cari ayat yang memuat …”.
⚠️ **🔍 Cari** di toolbar baca **sekaligus** pintu masuk cari (dulu `⌨ KETIK`
   terpisah) — fungsi disatukan 14 Sep 2026. `#baca-cari` **sudah tidak ada lagi**.
⚠️ **Bar plugin** ❌ **sudah dihapus (K17)** — dulu hanya `[📖 Alkitab]` + `[🧩]`; sekarang semua urusan plugin lewat halaman 🧩.
⚠️ **Gudang plugin TUTUP SENDIRI** setelah tombol **Pasang** ditekan
   (`js/plugin.js` → `tutupGudang()`), tidak dibiarkan terbuka terus.

**Alat pilih cepat:** `#baca-kitab` (66) · `#baca-pasal` (ikut kitab) · `#baca-cari`.
`gambarPasal(noKitab, noPasal, ayatTarget)` — argumen ke-3 opsional untuk sorot ayat.

**Mengenali nama ayat — URUTAN YANG BENAR (pelajaran penting):**

```
1. cari ANGKAnya dulu        → \b(\d{1,3})(?:\s*([:.])\s*(\d{1,3})(?:-\s*(\d{1,3}))?)?
2. lihat 30 huruf ke belakang → ambil 1-3 kata terakhir
3. uji 3 kata → 2 kata → 1 kata; PILIH tebakan TERBAIK (skor terkecil),
   bukan yang pertama ketemu
```

❌ Cara lama (nama kitab dulu di depan) **gagal**: `“dan juga 1 Kor”` terbaca “Daniel 1”.

**Aturan pengenalan kitab yang aman** (semua di `kenaliKitab()`):

| Aturan | Kenapa |
|--------|--------|
| `SEBUTAN` dicocokkan **hanya** ke singkatan yang sama | dulu `ibr` → **Kejadian** (karena sebutan dicek ke semua kitab) |
| ada **`KATA_UMUM`** (dan, ayat, pasal, ya, …) → tolak | `dan 1 Yohanes 4:8` → “Daniel 1” |
| awalan hanya jika tulisan **≥3 huruf** | `ya` → “Yakobus” |
| salah tulis hanya jika tulisan **≥3 huruf** & jarak ≤1 (≤2 untuk nama panjang) | `ya` → “Za” |
| pemisah titik/titik dua **dipertahankan** | `Yohanes 3.16` jangan jadi `3:16` |

**Penanda tautan (`span.ay-link`) TIDAK disimpan.**
`js/editor.js` → `simpan()` memanggil `ANodesAlkitab.bersihTanda(html)` dulu.
Saat catatan dibuka → `tampilkan()` memanggil `tandaiAyat()` lagi.
Saat plugin dilepas → `saatDilepas()` membersihkan penanda & menutup halaman baca.

**🎯 Kursor tidak lompat (masalah tersulit lab3 — inilah penyelesaiannya):**

| Ide | Pelaksanaan |
|-----|-------------|
| **A.** posisi kursor = **hitungan huruf** | `offsetKursor()` (Range + `toString().length`) → `pasangKursor()` (TreeWalker) |
| **B.** bangun ulang per blok, bukan per potongan | satu `<span>` sementara → `DocumentFragment` → `replaceChild` **sekali** per text node |
| **C.** lewati **hanya** nama ayat yang memuat kursor | `potongTeks(teks, daftar, batasKursor)`; syarat `kursorDi >= mulai && kursorDi < akhir` |

⚠️ **Ide C versi lama salah**: melewati **seluruh paragraf** yang memuat kursor → tautan
baru tidak muncul sampai kursor pindah. Harus dibatasi pada nama ayatnya saja.

⚠️ Kalau kursor **tepat di ujung** nama ayat, tautan tetap dibuat
(`kursorDi < akhir`, bukan `<=`) — kursor ada di luar tautan jadi mengetik lanjut tetap aman.

**Hasil terukur:** mengetik 49 huruf sambil ditandai → **0 kali kursor melompat**.

**Cari ayat (3 cara):**

| Cara | Tempat |
|------|--------|
| 1️⃣ pilih dari daftar | `#baca-pilih` (📋 PILIH) → 66 kitab → daftar pasal → pasal → ayat |
| 2️⃣ ketik nama ayat | tombol `#baca-ketik` (**🔍 Cari**) → kotak isian (`why 22:21`) |
| 3️⃣ kata/kutipan | tombol `#baca-ketik` (**🔍 Cari**) → kotak isian (`kasih`) → hasil **dikelompokkan per kitab**, maks 40 ayat/kitab |

Pencocokan cara 3 memakai **“termuat”** (`indexOf >= 0`) sehingga `kasih` cocok `mengasihi`
(sesuai keputusan user: cukup sama persis & mirip, belum pakai daftar sinonim).

### 7i. ↶ Batal / ↷ Ulangi + 📱 versi satu berkas (perbaikan 13 Sep 2026)

**Undo/redo:**
- Tombol **↶** & **↷** paling kiri toolbar (simbol saja — toolbar tetap 1 baris).
- `Ctrl+Z` = batal · `Ctrl+Y` / `Ctrl+Shift+Z` = ulangi (selalu aktif).
- Dua cara: (1) `document.execCommand('undo'/'redo')` — utama; (2) **riwayat sendiri**
  (`catatRiwayat`, 80 langkah, tertunda 450 ms) sebagai cadangan.
- Riwayat **direset tiap buka catatan** (`tampilkan()` → `riwayat=[isi]; riwayatIdx=0`)
  supaya tidak salah membatalkan isi catatan lain.

**Versi satu berkas (untuk HP):**
- ❌ **JANGAN kirim `index.html` ke HP** — `css/`, `js/`, `plugin/` tidak ikut → tampilan polos.
- ✅ Kirim **`ANodes-1berkas.html`** (±121 KB). Dibuat oleh `node tools/buat-1-berkas.js`
  (juga otomatis dijalankan `start.bat`).
- ⚠️ **Jebakan:** di dalam blok `<script>`, teks penutup script **mengakhiri blok walau
  ada di komentar**. Penggabung wajib meng-escape-nya (`amanScript()`);
  komentar JS juga jangan menulis teks penutup itu mentah.

### 7f. ↩ Kembali + sorot tempat klik (fitur yang sempat terlewat)

> User (13 Sep 2026): klik `ibrani 11:1-10` di catatan → halaman ayat terbuka
> **sebesar note** → setelah selesai baca, user lupa tadi klik di bagian mana →
> tombol **↩ kembali** membawa balik + **warnai tempat klik tadi**. Sudah ada di lab3.

```
klik link ayat  →  INGAT {scrollY, teks}  →  halaman ayat (sebesar note)
   →  ↩ kembali  →  gulir ke tempat klik  →  sorot kuning+garis oranye ±4 detik
```

- Diambil dari lab3: `posisiBaca = {scrollY, teks}`, `kembaliKeCatatan()`,
  `mark.scrollIntoView({block:'center'})`, class `mark.hl-sorot` (auto hilang 4000 ms),
  dan `setView()` (ganti tampilan catatan ⇄ alkitab **satu halaman penuh**).
- ⚠️ Perbaikan dari lab3: cari tempat asal pakai **nomor urut** (index), bukan hanya
  teks — supaya kalau ada 2 link berisi teks sama, sorot tidak salah tempat.

### 7l. 🔴 Muat data harus OTOMATIS tiap halaman dibuka (perbaikan 13 Sep 2026)

> **Laporan user:** *“tekan 📋 PILIH atau ⌨ KETIK belum berfungsi.”*

**Penyebab:** data Alkitab **hanya dimuat saat tombol “Pasang” ditekan**.
Setelah **F5 / buka ulang**, isi halaman hilang — mesin Alkitab ada, tapi `data` = null.
Karena `bukaPilih()`/`bukaKetik()` berbaris `if (!m || !m.siap()) return;` →
tombol **diam tanpa pesan** → terasa “tidak berfungsi”. (Halaman baca pun tidak terbuka.)

**Perbaikan (3 lapis):**

| Lapis | Pelaksanaan |
|-------|-------------|
| 1. muat otomatis | `ANodesAlkitab.siapkanOtomatis()` — kalau plugin terpasang, data dimuat sendiri saat halaman dibuka (IndexedDB ±40 ms) + lapisan “📖 Menyiapkan plugin Alkitab…”. Dipanggil lewat `DOMContentLoaded` (atau `setTimeout 0` bila skrip datang belakangan). |
| 2. tombol menunggu | `tampilan.js → saatSiap(fn)`: data belum siap → toast “⏳ Menyiapkan data Alkitab…” lalu lapisan terbuka sendiri; plugin belum dipasang → “💡 Pasang plugin 📖 Alkitab dahulu”. Tidak pernah diam lagi. |
| 3. editor menunggu | `ANodesAlkitab.ketikaSiap(fn)` (+ `kabariSiap()` di `tandaiSiap()`), dipakai `js/editor.js → tandaAyatSekarang()` supaya tautan ayat tetap diwarnai walau catatan dibuka sebelum data siap. |

⚠️ **Aturan baru:** setiap fungsi plugin yang butuh data **wajib** pakai `saatSiap()`
(atau periksa `m.siap()` + beri pesan). ❌ Jangan `return` diam-diam.

⚠️ Uji W6/W7 **mengklik tombolnya sungguhan** (`dispatchEvent`) — bukan memanggil
fungsi langsung. Dulu uji hanya memanggil fungsi, sehingga bug ini lolos.

**Uji:** **164 uji, 0 gagal** (7 uji baru W1–W7) di `index.html` + `ANodes-1berkas.html`.

## 5. Catatan Teknis

- Editor pakai `contenteditable` + `document.execCommand`.
- **Penyimpanan: `localStorage` kunci `anodes-catatan-v1`** — permanen, bekerja juga
  di Chrome Android (HP) saat dibuka `file://`. Bentuk data:
  `{ kategori: [...], catatan: [{id, judul, isi, kategori, waktu}], aktifId }`.
- **Auto-save**: setiap ketik → debounce 700 ms → simpan. Titik kepala:
  kuning = belum tersimpan, hijau = sudah. Simpan juga saat tutup halaman
  (`beforeunload`) dan saat pindah tab / aplikasi ke belakang (`visibilitychange`).
- **Daftar catatan tersembunyi saat start** (selalu). Muncul hanya lewat
  **File → 📂 Open**; ditutup lagi dengan tombol **▲** di panel.
  Saat buka, langsung masuk **catatan terakhir** (`aktifId`).
  *(Tombol `☰ Catatan` sudah dihapus — tidak perlu lagi.)*
- Judul catatan otomatis dari **teks baris pertama** (`teksPertama`, maks 60 huruf).
- **Kategori** meniru "folder" MarkDown (localStorage tak punya folder).
- **Ekspor/Impor** `.json` = cadangan + cara pindah catatan PC ↔ HP.
- Tombol Simpan = `Ctrl+S`. Toast tampil ±2,2 detik.
- Responsif: wadah `.app` lebar ±480px dipusatkan; panel daftar **selalu di atas** (gaya HP) — max-height 40vh.

## 5c. Jebakan penting — scroll editor

- **Setiap wadah flex berisi editor WAJIB punya `min-height: 0`.**
  Tanpa itu, isi panjang memaksa wadah memanjang → catatan **tidak bisa digulir**.
  Gejala: `#editor` tingginya ikut jadi ribuan px.
- Rantai yang perlu dijaga: `.app` (`height:100%`, `max-height:100vh`, `overflow:hidden`)
  → `.wrap`/`.main` (`flex:1`, `min-height:0`) → `.area` (`flex:1 1 auto`, `min-height:0`, `overflow:hidden`)
  → `#editor` (`flex:1 1 auto`, `min-height:0`, `overflow-y:auto`).
- Panel daftar (`max-height: 40vh` + `.daftar { overflow-y:auto }`) sudah bisa digulir.

## 5d. Jebakan lain

- ⚠️ **`display: flex` MENIMPA atribut `hidden` bawaan browser.**
  Setiap elemen yang punya `display` sendiri **WAJIB** diberi
  `el[hidden] { display: none !important; }`.
  Gejala yang pernah terjadi: halaman baca Alkitab & catatan **tampil bersamaan**,
  toolbar catatan tetap terlihat di atas kotak cari Alkitab.
  Sudah diatasi di `base.css` (`.app[hidden]`) & `app.css` (`.halaman-alkitab[hidden]`).
- ⚠️ **Halaman baca (`#baca-alkitab`) WAJIB berada di luar `#app-utama`.**
  Dulu ada tag penutup `</div>` yang hilang sehingga halaman baca (beserta semua
  modal & skrip) **terjebak di dalam** `#app-utama`. Saat `app-utama` disembunyikan,
  halaman baca ikut tersembunyi → user melihat “baca tidak keluar & catatan hilang”.
  Di `index.html` urutannya sekarang: `</main> </div><!-- /wrap --> </div><!-- /app-utama -->`.
  Kalau mengubah struktur, **cek dengan**: `#baca-alkitab.parentElement === document.body`.
- ⚠️ **Ayat merah tidak perlu data tambahan** — properti `merah:true` sudah ada di
  `alkitab-tb.js` (2.059 ayat, sumber `red-letter.json`). `red-letter.json` memakai
  penomoran WEB, jadi **jangan** dipakai langsung untuk TB (bisa geser beberapa ayat).

- **List di dalam sel tabel (`<td>`)**: `blokTerpilih()` WAJIB berhenti di `TD`/`TH` —
  kalau tidak, seluruh `<table>` diangkat dan **tabel hancur**.
  Saat matikan daftar di dalam sel, `<div>` pengganti harus ditaruh **sebelum**
  wadah `<ul>` (jangan `replaceWith`) supaya isi sel tidak ikut hilang.
- **`Enter` di akhir judul/daftar menghasilkan `<div>`** → dirapikan ke `<p>`
  lewat `rapikanHtml()` saat simpan (hanya `<div>` tingkat atas).
- **Jangan pakai `li.textContent = ...`** untuk mengubah daftar — itu membuang
  tebal/miring/warna di dalam item. Pakai `kupasIconNode(li)` (hanya buang
  icon/bullet di awal).
- **`execCommand` untuk list & save-blok** tidak bisa ganti jenis → pakai
  manipulasi DOM (lihat 5b).
- **`window.open`** (jendela kode) diblokir browser → pakai modal dalam aplikasi.
- Kalau klik toolbar pakai `preventDefault`, **seleksi jadi kosong** saat diuji
  lewat `dispatchEvent` — itu normal (di browser nyata seleksi tetap ada).

## 5e. Pengaturan & pintasan (js/setting.js)
- Kunci localStorage: **`anodes-setting-v1`** → `{font, kecerahan, jenisFont, pintas{}}`.
- Kunci localStorage: **`anodes-setting-v1`** → `{font, kecerahan, jenisFont, pintas{}}`.
- **Skala seluruh UI**: `--font-isi` (px) + `--skala` (**angka polos**), diisi
  `terapkan()`. ❌ JANGAN hitung di CSS pakai `calc(px/px)` — tidak sah.
- **Kecerahan**: lapisan `#lapis-cahaya` (fixed, pointer-events none) —
  `rgba(0,0,0,(100-n/100))`.
- **Pintasan**: `aksiUntuk(e)` cocokkan event; `keTeksPintas(e)` untuk merekam.
  Jebakan: saat merekam `Alt+1`, keydown pertama hanya `'Alt'` → **wajib tunggu
  tombol non-modifier** (jangan langsung simpan "Alt").
- Saat merekam: `document.body.dataset.rekamPintas = '1'` supaya handler pintasan
  normal tidak ikut jalan. Wajib ada Ctrl/Alt/Meta, `Esc` batal, `Del` kosongkan.
- 9 aksi pintasan: h1,h2,h3,p,bullet,number,icon,bold,italic.

## 5b. Catatan Teknis Tahap 3 (toolbar lengkap + hemat ruang)

- **Toolbar dropdown hemat ruang** — tombol dikelompokkan:
  `[¶ ▼ Size]` (H1 H2 H3 ¶) · `[• List ▼]` (Titik/Nomor/Icon) · `[B] [I]` ·
  `[▦ ▼]` (Sisip/Edit tabel) · `[▬ ▼]` stabilo 5 warna · `[A ▼]` warna huruf 6 ·
  `[✕]` hapus warna · `[✅ ▼]` ikon 28.
  Tombol dasar klik = aksi terakhir; klik panah ▼ = buka pilihan.
  *(Tombol `<> Row` sudah dihapus — user tidak perlu lihat kode.)*
- **Hide/unhide** (K17): tombol kepala **▦** (ikon tetap) → sembunyi/tampilkan **toolbar tulis**
  (**Alt+klik** = sembunyi seluruh baris ke-2); tombol **🧩** → semua urusan plugin;
  tombol `▲` di panel catatan → sembunyikan daftar (`File → 📂 Open` = tampilkan lagi).
  Status toolbar diingat di `localStorage` (`anodes-bar`).
  ❌ Baris “bar plugin” (bergantian) **sudah dihapus** — cukup satu baris.
- **Tabel**: `▦ Sisip tabel` = 3×3; sel bisa diklik-ketik; `✎ Edit tabel` = modal
  tambah/hapus baris & kolom, baris pertama = judul.
- **Stabilo** = `hiliteColor` (5 warna); **warna huruf** = `foreColor` (6 warna);
  **✕** = `removeFormat` + buang `<mark>`/`<span>` berwarna di blok terpilih.
- **Icon 28** disisip (teks biasa) + **bullet pakai icon** (`✅ List`).
- **Markup ketik cepat**: `# `→H1, `## `→H2, `### `→H3, `- `→bullet, `1. `→nomor
  (dibuat lewat manipulasi DOM supaya tetap jalan saat editor kosong).
- **Daftar (dot/nomor/icon)** diurus **manipulasi DOM sendiri** (bukan `execCommand`):
  ganti jenis **langsung** (UL↔OL ditukar tag), klik jenis sama = toggle OFF,
  icon pakai CSS `::before attr(data-ico)` supaya **formatnya sama dengan dot**.
  Jebakan: jangan pakai `execCommand` untuk daftar — hanya bisa toggle, tidak bisa ganti jenis.
  Jebakan 2: **JANGAN pakai `list-style: none`** untuk daftar icon — browser
  (Chromium) jadi tidak bisa merentangkan seleksi melewati item. Pakai
  `list-style: disc` + `li::marker { color: transparent }` untuk menyembunyikan bullet.
- Paste dibersihkan jadi teks biasa (`paste` handler) supaya gaya asing tidak masuk.

## 6. Pelajaran

- Gaya acuan MarkDown: kepala `#1e2733`, tombol hitam-putih, radius 6-8px.
- **Bar atas hemat**: user ingin hanya `[▦] [File ▼] [🔍 Cari ▼]` — jangan taruh
  tombol berulang (mis. `+ Baru` dua kali). Satu tempat saja per aksi.
- **Menu kepala** memakai pola: `button#btn-x` + `div.menu-kepala#menu-x` di dalam
  `.grup-kepala`; satu listener + `tutupMenuKepala()`.
- Toolbar 480px: muat 1 baris kalau padding 6px 7px, gap 4px, font 12px.
- Tombol toolbar pakai `data-fmt` → mudah ditambah di tahap berikutnya.
- Pisahkan data (`store.js`) dari tampilan (`editor.js`) supaya gampang dikembangkan.
- **Ukuran UI disamakan**: ANodes dibuat **selalu tampil gaya HP** (wadah `.app`
  lebar ±480px dipusatkan), bukan layout lebar khusus PC. Keputusan user 13 Sep 2026.
- Cuplikan teks harus diberi spasi antar blok (`<p>`, `<h1>`, `<li>`, `<br>`)
  supaya tidak menyambung (mis. "ANodesTulis" → "ANodes Tulis").
- localStorage di `file://` bisa diblokir sebagian browser (mis. Safari iOS ketat) —
  maka disiapkan **Ekspor/Impor** sebagai cadangan.
- Kategori dibuat fleksibel: dropdown `＋ Kategori baru...` + pindah kategori lewat dropdown info.
- **Toolbar hemat ruang**: jangan taruh semua tombol berjejer — pakai tombol grup + submenu;
  klik dasar = aksi terakhir, klik panah = pilih. Ini yang diminta user 13 Sep 2026.
- **Ruang kerja luas**: user ingin toolbar & daftar bisa disembunyikan, bukan hanya responsif.
- Handler toolbar: satu listener + cek `dataset.grup` lalu `closest('.submenu')` — hindari listener ganda berkonflik.
- Saat uji di browser otomatis, `document.elementFromPoint` & klik file-dialog bisa mengganggu;
  verifikasi fitur lewat `dispatchEvent` DOM itu sah untuk cek logika.

## 7m. 🎨 Perbaikan tampilan (14 Sep 2026)

Laporan user (5 hal) → semuanya dikerjakan sekaligus:

| # | Keluhan | Perbaikan | Berkas |
|---|---------|-----------|--------|
| 1 | Gudang plugin dibiarkan terbuka terus | setelah **Pasang** berhasil → `tutupGudang()` (langsung menutup sendiri) | `js/plugin.js` |
| 2 | Tombol kepala harus berganti ikon | `terapkanBar()` menaruh **🧩** saat toolbar tulis tampil · **▦** saat bar plugin / baris disembunyikan / tanpa plugin | `js/plugin.js` |
| 3a | `[📖 Alkitab][📖 Baca][🔍 Cari]` terlalu banyak | jadi **`[📖 Alkitab]` + `[🧩]`** (gudang); `🔍 Cari` dipindah ke toolbar halaman baca | `plugin/alkitab/plugin.js` |
| 3b | `[↑ kembali]` makan tempat · `KETIK` terpisah | jadi **`[🏠][Kitab ▾][Pasal ▾][◀][▶][↩][📋 PILIH][🔍 Cari]`** — `⌨ KETIK` **disatukan** ke `🔍 Cari`; `Ctrl+B` juga = kembali | `index.html`, `tampilan.js` |
| 4 | Daftar 28 icon terpotong | `.submenu` diberi **`max-height: min(46vh,300px)` + `overflow-y:auto`**; kalau tidak muat ke bawah → dibuka **ke atas** (kelas `.ke-atas` dari `js/editor.js`) | `app.css`, `editor.js` |
| 5 | Toolbar baca terpotong di atas (HP) | navbar **`flex-wrap: nowrap`** (1 baris, kitab/pasal punya `min-width`, bisa digeser) + tinggi pakai **`100dvh`** + rapatkan di ≤420px & ≤360px | `app.css`, `base.css` |

⚠️ **Jebakan baru:** kalau `#baca-ketik` diberi tulisan **angka saja** untuk pasal
(`Pasal 1` → `1`) pastikan `title` tetap ada supaya artinya jelas.
⚠️ **Jebakan:** ikon tombol kepala **jangan kembar** dengan `#btn-plugin` (🧩).
Karena itu tanpa plugin ikonnya tetap ▦ — bukan 🧩.
⚠️ **Uji lama yang harus ikut diubah** saat tombol berubah nama:
`G1` (sembunyi toolbar = **Alt+klik**), `Q4` (label “Alkitab”), `T16` (urut navbar),
`P11–P13` (gudang menutup sendiri), `S14`, `T16i`, `W7`.

**Uji:** **184 uji, 0 gagal** (uji baru P17a–P23 + Z1–Z9) di `index.html` **dan**
`ANodes-1berkas.html`.

## 7n. 🗂️ Halaman **Berkas Tersimpan** (K28h · 3 Nov 2026) — pengganti menu `[Doc]`

> ⚠️ **Menu `[Doc]` SUDAH DIHAPUS 3 Nov 2026 (K28h).** Pemilik proyek:
> *“[doc] sudah tidak perlu.. karena sistem sudah hampir selesai”*.
> Yang **dipindah**, bukan dihapus: **daftar rantai tersimpan** dan **pengolah markdown**.

**Berkas:** `js/berkas.js` (halaman · `window.ANodesBerkas`) ·
`js/markdown.js` (pengolah markdown · `window.ANodesMarkdown`).

**Letak tombol:** `#btn-berkas` (**🗂️ Berkas**) di bar kepala **paling kanan**
(setelah menu Cari). Klik → halaman `#berkas-halaman` (anak `body`, sejajar
`#app-utama`; keduanya `.app` = lebar sama).

**Isi halaman:** daftar **rantai 🌿 Ayat Terkait** yang tersimpan
(`localStorage` **`anodes-rantai-v1`**) — tiap baris: nama · jumlah ayat · waktu diubah ·
tombol **🌿 Buka** · **+ Ayat** (kirim ke catatan, jalur K40) · **🗑**.
Navbar: `[🏠] 🗂️ Berkas Tersimpan [🌿 Kerja] [🗑 Bersihkan]` · `Esc` = tutup.

| Elemen | Guna |
|--------|------|
| `#bk-isi` | wadah daftar rantai |
| `#bk-kembali` | balik ke catatan (`Esc` / `Ctrl+B`) |
| `#bk-kerja` | buka halaman kerja 🌿 (rantai terakhir) |
| `#bk-bersih` | **🗑 Bersihkan semua** — buang seluruh berkas tersimpan (dengan konfirmasi) |

⚠️ **YANG DIHAPUS (jangan dicari lagi):** `js/dokumen.js` · `js/dokumen-data.js` ·
`tools/siapkan-dokumen.js` · halaman `#doc-alkitab` · tombol `#btn-doc` ·
kunci `anodes-dokumen-v1` · langkah `siapkan-dokumen.js` di `start.bat`.
⇒ **Berkas HP −2,29 MB** (isi 5 berkas `.md` ±1,1 MB tidak lagi ditanam).

⚠️ **YANG TETAP ADA (jangan dihapus):** **`js/markdown.js`** (`window.ANodesMarkdown` —
`keHtml` · `bisaMarkdown` · `benahiMarkdown` · `sudahHtml` · `aman`). Dipakai **3 fitur**:
**Impor `.md`/`.txt`** · tombol **“📖 Rapi”** · **rapikan naskah tempelan (K44)**.
🔴 **Pelajaran K28h:** sebelum menghapus sebuah halaman, **ukur dulu apa saja yang menumpang
di dalamnya** — `[Doc]` tampak “hanya penampil dokumen”, ternyata memuat **3 hal sekaligus**.

**Olah markdown** (`js/markdown.js → keHtml()`): escape dulu (`aman()`), lalu `*tebal*`,
`` `kode` ``, judul, daftar, tabel, blok kode, kutipan, garis, tautan. Tanpa pustaka luar.

⚠️ **Simpan = perangkat ini saja** (dulu localStorage `anodes-dokumen-v1`).
Berkas `.md` di disk **TIDAK berubah**; editan tidak pindah PC ↔ HP.
Menulis balik ke berkas asli = **K16** (antrean).

### 7n-b. 🐞 ~~Menu [Doc] tampil BLANK (K24 — 14 Sep 2026)~~ — **SUDAH TIDAK BERLAKU (K28h)**

> ⚠️ **Menu `[Doc]` dihapus 3 Nov 2026 (K28h)** ⇒ cacat “halaman blank” **ikut hilang**
> bersama halamannya. Bagian ini disimpan hanya sebagai **catatan sejarah**.
>
> **Pelajaran yang tetap berlaku:** jangan langsung percaya “isi tersimpan” —
> periksa apakah isinya masuk akal sebelum dipakai. Editan yang **hanya spasi**
> **tidak boleh** menimpa data asli.

## 7o. 🎯 Kepala jadi 1 BARIS (perbaikan 14 Sep 2026)

Gejala: tombol aksi **sudah terlipat ke baris ke-2** (kepala 83px) — bukan karena
tombol paling kanan, melainkan karena `ANodes + Tahap 5 + titik + 5 tombol` (±471px)
melebihi ruang (±452px).

| Aturan | Pelaksanaan |
|--------|-------------|
| Kepala | `flex-wrap: nowrap`, padding `8/10`, gap `6` |
| Merek | `.merk` `flex-shrink: 0` — **jangan diremas jadi 0** |
| ≤460px | `.tahap` (badge “Tahap 5”) disembunyikan |
| ≤400px | `.merk-teks` (tulisan “ANodes”) + `.panah` (▼) disembunyikan; logo “A” tetap |
| Tombol | `flex-shrink: 0`, `white-space: nowrap` |

⚠️ Tombol **JANGAN** diperkecil/dihapus — itu yang paling penting bagi user.
⚠️ Uji mengukur **hanya unsur yang terlihat** (`height > 0`) — unsur `display:none`
(karena media query) tingginya 0 dan membuat uji gagal palsu.
Hasil: **1 baris 45px** pada 320 · 360 · 412 · 480px.

**Uji (gabungan 7m+7n+7o):** **208 uji, 0 gagal**
(+ P17a–P24 · Q1–Q11 · Z1–Z9 · **Y1–Y16**) di `index.html` **dan** `ANodes-1berkas.html`.

## 7p. 🎯 Kepala ringkas + gudang plugin 2 kelompok (K17 — 14 Sep 2026)

**Bar kepala:**

```
SEBELUM : [A] ANodes  Tahap 5  ●   [🧩][⚙][🧩][File ▼][Cari ▼][Doc]   ← 🧩 kembar
SESUDAH : ANodes  Tahap 5  ●       [▦][⚙][🧩][File ▼][🔍 Cari ▼][Doc]
```

- Kotak logo `[A]` **dibuang**; `.logo` di CSS dihapus.
- Ikon tombol **tetap**: `▦` toolbar tulis · `🧩` semua urusan plugin.
- `#bar-plugin` **dihapus** dari `index.html`; `js/plugin.js` tidak lagi punya
  `renderBar()` / `pluginBerbar()` / `bar.nampak` — cukup `terapkanBar()`.
  ⚠️ Kalau menghapus fungsi, **cari dulu pemanggilnya**: `plugin/alkitab/alkitab.js`
  masih memanggil `renderBar()` (dua tempat) → sumber error, sudah diperbaiki.

**Gudang plugin (`renderDaftar()` di `js/plugin.js`):**

| Kelompok | Isi |
|----------|-----|
| ✔ **Plugin yg terinstall** | **selalu di atas** → plugin baru dipasang otomatis NAIK |
| ▸ **Plugin yg tersedia (belum diinstall)** | sisanya |

- Kartu dibuat satu fungsi `kartuPlugin(p)`;
  tombol cepat **▶ Buka** (terpasang, pakai `p.buka()`/`p.tombolBuka`) ·
  **⬇ Pasang** (siap dipasang). Klik kartu = halaman keterangan.
- Kelas CSS baru: `.plugin-judul.terinstall` / `.tersedia` · `.pk-aksi`.
- ⚠️ **Kartu WAJIB grid kaku**: `grid-template-columns: auto minmax(0,1fr) auto auto`.
  Kalau flex, di panel sempit **teks jatuh ke bawah ikon & badge pindah baris**.
  Di ≤400px: tombol cepat pindah ke baris bawah kolom teks.

**Dua plugin contoh (keterangan saja, `siap:false`):**

```
plugin/pengingat/plugin.js      🕊️ Pengingat Firman   → ide I-09
plugin/ayat-terkait/plugin.js   🔗 Ayat Terkait       → ide I-10 (butuh silang.json)
```

## 7q. 🧩 Tombol plugin di toolbar tulis (K18 — 14 Sep 2026)

> Permintaan user: *“tambahan di toolbar editor… [🧩] kalau dipulldown dari menu..
> keluar yg plugin yg **sudah terinstall saja**.”*

**Bentuk toolbar tulis (12 tombol, tetap 1 baris):**

```
[↶][↷][¶ ▼][• ▼][B][I][▦ ▼][▬ ▼][A ▼][✕][✅ ▼][🧩 ▼]
                                              ↑ baru (ujung kanan)
dipulldown →  ┌──────────────────────┐
              │ 📖  Alkitab        › │  HANYA yang sudah terinstall
              │ 🧩  Gudang Plugin…   │  jalan ke gudang (pasang/lepas)
              └──────────────────────┘
belum ada plugin → "Belum ada plugin terpasang."
```

**Pelaksanaan — `js/plugin.js`:**

| Fungsi | Tugas |
|--------|-------|
| `renderToolbar()` | mengisi `.submenu[data-sub="plugin"]` dengan **plugin terinstall saja** + baris `.ke-gudang` |
| `tandaKepala()` | diakhiri `renderToolbar()` → isi submenu selalu ikut segar saat Pasang/Lepas |
| `terapkanBar()` | tetap satu-satunya pengendali `#toolbar.hidden` (❌ **jangan** `overflow` toolbar) |

- Baris plugin: `.submenu-plugin-baris` > `.smp-ikon` · `.smp-nama` · `.smp-panah`;
  klik → `p.buka()` (mis. Alkitab). Baris gudang memakai kelas tambahan `.ke-gudang`.
- Tombol dasar dapat kelas `.ada-plugin` (pinggir hijau) kalau ada plugin terpasang;
  `title`-nya menyebut jumlah plugin.

**Supaya toolbar tetap 1 BARIS (syarat wajib user):**

| Langkah | Keterangan |
|---------|-----------|
| `flex-wrap: nowrap` | dulu `wrap` → setelah tombol 🧩 ditambah, pecah **2 baris** |
| Label singkat | `setLabelDaftar()` di `js/editor.js` mengisi 2 span: `.lbl-penuh` ("• List") & `.lbl-pendek` ("•" / "1."). Di ≤430px `.lbl-penuh` disembunyikan |
| Rapatkan | ≤430px: gap 2px, padding 5/4, panah 7px, dot 8px · ≤360px: gap 1px, padding 4/3, **titik warna disembunyikan** |
| ⚠️ Urutan CSS | media query **WAJIB di BAWAH** aturan dasar — sempat di atas, kalah cascade, penghematan tidak jalan |
| ❌ Jangan | sembunyikan `.panah` (▼) — tanpa panah, stabilo/warna/icon **tidak bisa dibuka** |

Hasil: **1 baris 32px** di 300 · 320 · 360 · 412 · 430 · 480px, tidak terpotong.

**🐞 JEBAKAN BESAR — submenu HILANG karena `overflow-x: auto`:**

`.toolbar` sempat diberi `overflow-x: auto` (usaha membuat 1 baris).
Akibatnya **SEMUA submenu tidak kelihatan**: kelas `.buka` ada, `getBoundingClientRect()`
juga melaporkan 89px, tapi `document.elementFromPoint()` mengembalikan `#editor`.
Sebabnya: kalau satu sumbu `auto`, **sumbu lainnya yang `visible` ikut dihitung `auto`**
→ submenu yang menonjol keluar kotak toolbar **dipotong 0 px**.

| Perbaikan | Berkas |
|-----------|--------|
| `overflow-x:auto` **dibuang** → `overflow: visible` (12 tombol sudah muat berkat label singkat) | `css/app.css` |
| `pasangSubmenu(sm)`: kalau menonjol ke kanan → `left:auto; right:0`; kalau tidak muat ke bawah → `.ke-atas` | `js/editor.js` |

⚠️ **Pelajaran uji:** uji yang hanya memeriksa `classList.contains('buka')` **LOLOS
walau submenu tidak terlihat**. Uji baru **Z16–Z19** memakai `document.elementFromPoint()`
untuk membuktikan submenu benar-benar ada di atas meja gambar.

**Cara memeriksa sendiri:** buka Console, tempel:

```js
const s = document.querySelector('.submenu[data-sub="plugin"]');
s.classList.contains('buka')                        // true = memang terbuka
s.getBoundingClientRect().height                    // 0 = terpotong (bug overflow)
document.elementFromPoint(50, s.getBoundingClientRect().top + 8)  // harus di dalam submenu
```

## 7q-b. 🐞 Submenu terpotong di PC — kotak `.app` yang memotong (K19 — 14 Sep 2026)

> Laporan user + tangkapan layar: *“submenu [🧩] terpotong”*. Di PC submenu hanya
> tampak separuh; tepi kanannya (nama plugin) hilang.

**Penyebab:** bukan toolbar, bukan layar — tapi **kotak `.app`**:

```css
.app { width: 480px; overflow: hidden; }   /* css/base.css */
```

Di PC `.app` hanya **480px di tengah layar**. Tombol 🧩 di ujung kanan toolbar →
submenu menonjol **keluar kotak `.app`** → dipotong `overflow: hidden`,
**walau layarnya masih luas** (mis. 1024px).

⚠️ **Kesalahan logika lama:** `pasangSubmenu()` membandingkan dengan
**`window.innerWidth`**. Di PC itu **selalu lolos** → dianggap muat, padahal
kotak `.app` sudah habis.

**Perbaikan (`js/editor.js → pasangSubmenu`):**

| Langkah | Pelaksanaan |
|---------|-------------|
| Ukur kotak yang BENAR | `sm.closest('.app')` → `getBoundingClientRect()`; batas = irisan dgn layar |
| Menonjol ke KANAN | `sm.style.left='auto'; sm.style.right='0'` |
| Lalu menonjol ke KIRI | `sm.style.left='0'; sm.style.right='auto'` |
| Tidak muat ke BAWAH | tambah kelas **`.ke-atas`** |

⚠️ **Pelajaran:** yang memotong sebuah kotak adalah **kotak induk yang punya
`overflow`**, ❌ bukan layar. Selalu ukur **induk yang memotong** —
❌ jangan pakai `window.innerWidth` saja.

**Uji:** **Z16/Z19 diperkuat** (`tepiKanan` + `terpotongApp` pakai `elementFromPoint`)
+ **Z20 baru** (layar PC: kotak `.app` di tengah — pastikan tidak terpotong).
Hasil ukur: 344 · 480 · 720 · 1024px → semua tidak terpotong.

**Uji total:** **244 uji, 0 gagal** (+ N1b–N1d & Z16–Z20) di `index.html` **dan** `ANodes-1berkas.html`.

## 7r. 📤 Kirim paket ayat dari Alkitab ke catatan (K20 — 14 Sep 2026)

> Permintaan user: *“dari alkitab kirim paket ke note — klik no. 7 ← yohanes 4:7 …
> keluar menu: Yohanes 4:7 / Yoh 4:7 / Kalimat … apakah memungkinkan?”*

**Alur lengkap (3 langkah):**

```
LANGKAH 1 — halaman Alkitab (mengumpulkan)
  klik angka 7       → BAR KIRIM muncul sebagai BARIS KE-2
                       (bar utama [🏠][Kitab▾][Pasal▾][◀][▶][↩][📋 PILIH][🔍 Cari][📤] TETAP ada)
  klik angka 11      → jadi rentang “7-11”
  klik angka yang sama → dilepas
  BAR KIRIM: [Yoh 4:7-11] [💬 Kalimat] [📖 Yohanes 4:7-11] [📋 Simpan] [✕]
                                   ↑ hidup=kalimat ikut   ↑ panjang ⇄ singkat
        │ tekan [📋 Simpan]
        ▼
LANGKAH 2 — paket dipegang (seperti clipboard), TIDAK langsung menempel
  bar kirim TUTUP · halaman kembali ke CATATAN
  baris ke-2 berganti → BAR PAKET:
  [📋 Yohanes 4:7-11 · N ayat] [Tempel ⇩] [❌ Buang]
        │ klik di catatan tempat yang diinginkan → tekan [Tempel ⇩]
        ▼
LANGKAH 3 — setelah masuk
  paket mendarat + disorot kuning ±4 detik
  baris ke-2 berubah: [✅ Ditempel] [↶ Batalkan] [❌ Selesai]
     ↶ Batalkan → paket diangkat lagi (cari tempat lain)
     ❌ Selesai  → bar TUTUP, TOOLBAR TULIS kembali seperti semula
```

**Keputusan user yang WAJIB diikuti:**
- Bar kirim = **baris ke-2 di bawah bar utama** (bar utama tidak pernah diganti/ditutup).
- **Tidak langsung pindah** ke catatan — paket dikumpulkan dulu, user menentukan letak.
- **1 paket saja** (paket baru **menimpa** yang lama) · **tidak disimpan** ke localStorage
  (hilang kalau aplikasi ditutup — keputusan user).
- **Kembali harus ke posisi tadi**; kalau tidak ada posisi → kursor ke **PALING BAWAH**.
- Tombol panjang/singkat **hanya** untuk nama ayat; kalimat selalu penuh.

**Berkas & API:**

| Berkas | Isi |
|--------|-----|
| `index.html` | `#bar-kirim` (di dalam `#baca-alkitab`) · `#toolbar-paket` (sebelum `#toolbar`) |
| `css/app.css` | `.bar-kirim` · `.bar-paket` · `.no.pilih` · `.ikut-pilih` · `div.paket-ayat` · rapat ≤430px · kata tombol disembunyikan ≤380px |
| `plugin/alkitab/tampilan.js` | `pilihAyat` · `rentangAyat` · `labelPilihan` · `segarkanPilihan` · `susunPaket` · `simpanPaket` · `kirimAyatDariSini` · `pasangTombolPlugin` |
| `plugin/alkitab/plugin.js` | kontrak baru **`tombol[]`** = tombol tambahan di navbar baca (dipasang tampilan.js); Alkitab mengisi `📤 baca-kirim` |
| `js/plugin.js` | `bar.paket` + `bar.paketTampil` + `ANodesPlugin.paket(tampil)`; **hanya `terapkanBar()`** yang menyentuh `#toolbar.hidden` |
| `js/editor.js` | `window.ANodesEditor` (pintu plugin): `terimaPaket` · `tempelPaket` · `angkatPaket` · `paketBuang` · `ingatPosisi` · `pulihPosisi` |

**Cara menempel (jangan diganti tanpa alasan):**
- ❌ `execCommand('insertHTML')` **SELALU memecah pembungkus** (`<span>`/`<div>`/`<p>`)
  supaya dokumen tetap sah → penanda paket tidak bisa dipertahankan, isi terbelah.
- ✅ Paket disisipkan **lewat DOM sendiri**: paragraf-paragraf dimasukkan ke
  `<div class="paket-ayat" data-paket="1">`, ditaruh **di bawah baris tempat kursor**
  (atau **menggantikan baris kosong**); tanpa kursor → paling bawah.
- ✅ Sesudah disisipkan → `catatRiwayat()` supaya bisa dibatalkan.
- ⚠️ **Tempelan DOM tidak ada di tumpukan undo bawaan browser.** Karena itu tombol
  **↶ / ↷ memakai riwayat sendiri untuk langkah paket** — `langkahPaket(arah)`
  membandingkan ada/tidaknya `paket-ayat` pada dua langkah bersebelahan. Kalau tidak,
  tekan ↶ malah membatalkan ketikan lama & paketnya tetap tinggal.
- `syncBarPaket()` membaca isi catatan (bukan penanda tersimpan) → bar paket otomatis
  kembali ke `[Tempel ⇩]` kalau tempelan dibatalkan.

**Tempat kembali:**
- Saat berangkat (klik tautan ayat / tekan 📤 / plugin Alkitab dibuka lewat gudang):
  `ANodesEditor.ingatPosisi()` → `{id catatan, offset (hitungan huruf), gulir}`.
- Saat 🏠: `ANodesEditor.pulihPosisi()` → kursor & gulir persis; kalau tidak ada
  kenangan / catatan sudah berganti → kursor ke **paling bawah**.

**🐞 Jebakan yang sudah ditemukan (jangan diulang):**
- Pengait klik angka **HARUS di `#baca-isi`**, ❌ bukan `#editor`. Angka ayat ada di
  halaman baca → klik tidak pernah naik ke `#editor` (pernah salah, klik angka mati).
- Bar kirim sempat **terpotong** (tombol ✕ hilang) di layar sempit. Perbaikan: chip
  pilihan pakai **bentuk singkat**, dan **kata pada tombol disembunyikan ≤380px**
  (ikon tetap, arti lewat `title`). Terukur 1 baris pada **230–349px**.
- `#toolbar-paket[hidden]` & `.bar-kirim[hidden]` wajib `display:none !important`
  (karena `display:flex` menimpa atribut `hidden`).
- Plugin **Alkitab dilepas** → paket dibuang & halaman baca ditutup (`saatDilepas`).

**🔧 REVISI user 14 Sep 2026 (2 hal) — sudah dikerjakan:**

| # | Keluhan | Perbaikan |
|---|---------|-----------|
| 1 | Selama paket belum ditutup, **toolbar editor tidak bisa dibuka** | `js/plugin.js`: keadaan `bar` dipisah jadi **`paket`** (ada paket?) dan **`paketTampil`** (baris ke-2 sedang menampilkan yang mana). Ada paket → **klik ▦ = bar paket ⇄ toolbar tulis** (bergantian). Bar paket hanya hilang kalau **[❌ Selesai]/[❌ Buang]** ditekan. 🐞 Logikanya sempat salah tulis: `toolbar.hidden = !bar.paketTampil` → toolbar tulis ikut tampil; yang benar **`bar.paketTampil`** |
| 2 | Pilih ayat → **hasil selalu versi panjang** walau sudah pilih singkat | `tampilan.js → susunPaket()` dulu menulis `labelPilihan(true)` (selalu panjang). Sekarang `labelPilihan(opsiPaket.panjang)`. Tombol 📖 **menunjukkan bentuk yang akan dikirim**: `Yohanes 4:7` = panjang · `Yoh 4:7` = singkat. Chip pilihan tetap bentuk singkat (hemat tempat) |

**Uji tambahan:** **AB8b** (panjang/singkat benar-benar ikut ke paket) ·
**AB16b** (▦ bisa membuka toolbar tulis selama paket belum ditutup) · **AB16c**
→ total **247 uji, 0 gagal** di kedua versi berkas.

**🔢 REVISI K20c (14 Sep 2026) — nomor ayat ikut ditampilkan:**

- Permintaan user: *“misal Filemon 1:3-5 … tampil ayatnya juga `3 Kasih karunia …`”*.
- `susunPaket()` sekarang mendahului tiap kalimat dengan nomor ayatnya:

```
Filemon 1:3-5
3 Kasih karunia dan damai sejahtera dari Allah, Bapa kita dan dari Tuhan Yesus Kristus menyertai kamu.
4 Aku mengucap syukur kepada Allahku, setiap kali aku mengingat engkau dalam doaku,
5 karena aku mendengar tentang kasihmu kepada semua orang kudus dan tentang imanmu kepada Tuhan Yesus.
```

- ⚠️ **JANGAN pakai penanda `[3]`** untuk nomor: kurung siku + angka berisiko dibaca
  sebagai **nama ayat** oleh pola pengenal Alkitab (`\d{1,3}:?\d{1,3}`) → muncul
  “tautan ayat” palsu. Tampilan nomor bergaya kecil butuh pengolahan kaya (belum diminta).
- Uji **AB12b** → total **248 uji, 0 gagal**.
- ⚠️ **Pelajaran uji:** `textContent` **menyatukan paragraf TANPA pemisah**
  (`"…:7-97 Maka datanglah…"`) → uji yang memeriksa isi paket harus melihat
  **tiap `<p>`**, bukan `textContent` keseluruhan.

**Uji:** **AB0–AB19 (20 uji baru)** → **244 uji, 0 gagal** di `index.html` **dan**
`ANodes-1berkas.html`. Uji lama yang ikut diperbarui: **T16** (navbar + `📤`) dan
**Z3** (2 daftar + **7** tombol).

## 7s. 🔍 Pencarian Alkitab disempurnakan (K21 — 14 Sep 2026)

> Permintaan user (5 hal): dua tombol “Cari” membingungkan · kata dicari harus
> **tebal** · harus bisa **cari lagi** dari halaman hasil · **ditanya PL/PB** ·
> apakah `tebus` bisa menemukan `penebusan`?

**Hasil di halaman hasil pencarian:**

```
Hasil: "tebus"                            ← judul (menyebut PL/PB kalau disaring)
83 ayat di 21 kitab — klik nama ayat …    ← ringkasan
[ tebus                    ] [🔍 Cari]    ← (c) cari lagi tanpa balik dulu
[📚 Semua] [PL] [PB]                      ← (d) saringan wilayah (aktif = biru)
📖 Keluaran — 8 ayat
Kel 13:13  … terdahulu kau▮tebus▮lah …    ← (b) kata dicari DITEBAL + latar kuning
```

| Butir | Pelaksanaan |
|-------|-------------|
| **a** nama tombol | kepala: **`🔍 Cari ▼`** (berkas — dulu “Cari catatan ▼”, diperpendek 15 Sep 2026) · halaman Alkitab: **`🔍 Cari`**, lapisan berjudul **“🔍 Cari ayat”** |
| **b** tebal | `tebalKata(teks, cariArr)` → `<b class="ay-cari-tebal">`; bentuk ditebalkan hanya yang **≥4 huruf** (supaya `kas` dari `kasih` tidak menebalkan sebagian) |
| **c** cari lagi | `.ay-cari-lagi` (input + tombol) di `gambarHasilCari()`; **Enter** juga menjalankan `mulaiCari()` |
| **d** PL/PB | `KITAB_PB_MULAI = 40`; tombol `.ay-wilayah-btn` (semua/pl/pb) memanggil `pindahWilayah(w)` → gambar ulang |
| **e** kata dasar | `kandidatKata()` + `kembalikanSengau()` + `bentukCari()` |

**⚠️ Cara mencocokkan kata dasar — jangan disederhanakan:**
- ❌ **Jangan** pakai satu rantai berurutan (akhiran dulu, lalu awalan). Sudah dicoba:
  `penebusan` → **`ebus`** (salah) karena `pen-` lebih panjang dari `pe-` lalu `t` terbuang.
- ✅ Pakai **kumpulkan SEMUA kemungkinan kata dasar** (`kandidatKata`) dari setiap
  awalan+akhiran, **termasuk mengembalikan huruf sengau**:
  `pe-` + `tebus` → `penebus` → (`n`→`t`) → **`tebus`**; `me-` + `suci` → `menyuci` → (`ny`→`s`) → `suci`.
- Ayat cocok kalau **ada salah satu** bentuk yang ditemukan.
- Hasil terukur: `penebusan` ↔ `tebus`, `penulis` ↔ `tulis`, `pembaptisan` ↔ `baptis`,
  `keselamatan` ↔ `selamat`. Pencocokan tetap **“termuat”** (belum pakai sinonim).

**Data ukur:** `tebus` = **83 ayat / 21 kitab** · `penebusan` = 6 ayat.

**Uji:** **AC1–AC7b (16 uji baru)** → **264 uji, 0 gagal** di kedua versi berkas.
Cara menjalankan sama seperti uji lain (tempel `tools/uji-toolbar.js` di Console).

## 7t. 📖 K22 · Kenyamanan membaca & mencari (14 Sep 2026)

> Kasus **K22** masih berjalan (butir a–c). Bagian ini mencatat cara tiap butir.

### 7t-a. Alkitab ingat bacaan terakhir ✅ selesai

- **Masalah:** setiap dibuka lewat 🧩 → 📖 Alkitab, yang tampil selalu **Kejadian 1**.
- **Perbaikan (`plugin/alkitab/tampilan.js`):**
  - `simpanBacaan()` dipanggil **setiap** `gambarPasal()` → menulis
    `{kitab,pasal,ayat}` ke localStorage **`anodes-alkitab-bacaan`**.
  - `bacaBacaanTerakhir()` dibaca di `bukaHalamanSekarang()`; kalau ada → langsung
    gambarpasal itu. Kalau **belum pernah** membaca → tetap **Kejadian 1**.
  - Bacaan yang **sedang tampil tidak digambar ulang** (posisi baca aman).
- ⚠️ Kunci memakai awalan `anodes-` **wajib** ditambahkan ke `KUNCI_AMAN` di
  `tools/uji-toolbar.js` supaya ikut diamankan/dipulihkan alat uji.
- Uji **AD1–AD5**. Terukur: baca **Daniel 11** → dibuka lagi → tetap **Daniel 11**.

### 7t-b. Form cari muncul 2× ✅ selesai

- **Masalah:** tekan **🔍 Cari** saat halaman hasil sudah tampil → form cari
  **terbuka lagi**, padahal di halaman hasil sudah ada kotak cari (.ay-cari-lagi)
  → user melihat “2× cari”.
- **Perbaikan:** `bukaKetik()` memeriksa dulu — kalau `#baca-isi` punya
  `.ay-cari-input` **dan** `cariBerjalan.kata` ada → **`fokusKotakCari()`**
  (gulir + fokus + sorot isi kotak), ❌ tidak membuka form.
- Dari halaman **baca biasa** form tetap dibuka seperti biasa.
- Uji **AE1–AE8**.

### 7t-c. Ikon tombol wilayah dibuang ✅ selesai

- Tombol `Semua` · `PL` · `PB` sekarang **tanpa ikon** (dulu `📚 Semua` —
  user merasa ikon itu tampak “berwarna”). Yang **aktif** tetap biru.
- Uji **AC4a** (teks tombol harus huruf saja: `Semua,PL,PB`).

**Uji K22:** **AD1–AD5 · AE1–AE8 · AC4a** → **278 uji, 0 gagal** di kedua versi.

## 7u. 🔍 Cari ayat cukup SATU langkah (K23 — 14 Sep 2026)

> Laporan user: *“cari masih lompat 2× proses cari … yang benar yang ke-2”*.

```
LAMA (2 langkah):  klik 🔍 Cari → POPUP form → ketik → TEKAN TOMBOL
                   → baru masuk halaman hasil yang ada kotak cari + [Semua][PL][PB]
BARU (1 langkah):  klik 🔍 Cari → LANGSUNG halaman pencarian
                   (kotak cari + [Semua][PL][PB] sudah ada) → ketik → ENTER → hasil
```

| Hal | Pelaksanaan |
|-----|-------------|
| `bukaKetik()` | memanggil **`bukaHalamanCari()`** — ❌ tidak lagi membuat popup `#ab-ketik-overlay` |
| `bukaHalamanCari()` | pindah ke halaman baca → kalau kotak cari sudah ada → `fokusKotakCari()`; kalau belum → `gambarHasilCari()` lalu fokus |
| `gambarHasilCari()` | kini **boleh kata kosong** → jadi **halaman awal pencarian** (judul “🔍 Cari ayat” + kotak + wilayah + petunjuk) |
| Nama ayat | diketik di kotak yang sama → muncul tombol **📖 Buka …** (`gambarSaran()` di `#ay-cari-saran`) — pengganti popup lama |
| Popup lama | **DIHAPUS** — `bukaKetikSekarang()` & `periksaKetik()` tinggal sisa kosong supaya pemanggil lama tidak error |

⚠️ **Jangan hidupkan lagi popup cari** — itu yang membuat user merasa “cari 2×”.
Uji **AE1–AE9** (ditulis ulang) + uji lama menyesuaikan: **T16i–T16l · T20 · W7 ·
Z5–Z7** → **279 uji, 0 gagal** di kedua versi berkas.

## 7v. 🔗 Plugin **Ayat Terkait** (K25 — 14 Sep 2026 · **butir a–o SELESAI 15 Sep 2026**)

> ✅ **15 Sep 2026 (K25 h–o):** **LOGIKA LAB 2 sudah diterapkan** — pratinjau → `✓ pilih` →
> label jejak kumulatif → 🕒 Riwayat Jalur → hapus cabang. Baca **bagian 0a** di atas
> (logika) + **0b** (cara menjahitnya ke ANodes) sebelum menyentuh berkas plugin.

> Permintaan user: *“di alkitab ada satu fitur yg tertinggal.. mungkin saya akan
> jadikan plugin saja .. ayat terkait · km bisa akses ke lab3 .. alkitab setiap
> ayat rata2 punya ayat terkait .. ayat di alkitab sekarang tidak tersedia ayat
> terkait”* dan *“sudah dibuat di lab3 … sistem ayat terkait yg dipindahkan konsep
> ke ANodes … beda versi, tapi secara konsep sama”*.

**Berkas:**

```
plugin/ayat-terkait/plugin.js       KETERANGAN (gudang plugin + pilihan cara tampil)
plugin/ayat-terkait/terkait.js      MESIN  → window.ANodesAyatTerkait
plugin/ayat-terkait/tampilan.js     TAMPILAN → window.ANodesAyatTerkaitTampilan
plugin/ayat-terkait/data/silang.js  DATA 5,21 MB (dibuat tools/siapkan-data-silang.js)
tools/siapkan-data-silang.js        pembuat data (dari C:\data\bible\data\silang.json)
```

**Data:** 29.363 ayat · **344.100 kaitan** (OpenBible.info Cross-References, **CC-BY**).
Bentuk: `refs["kitab.pasal.ayat"] = [kitab, pasal, ayatAwal, ayatAkhir, votes]`.
**Nomor kitab 1–66 SAMA** dengan ANodes → ❌ tidak perlu penerjemah.
Disimpan **IndexedDB** (`anodes-plugin-db` / toko `data` / kunci **`silang`** —
gudang sama dengan Alkitab, **kunci beda**). ❌ Jangan localStorage.

**Cara menampilkan (lab2 — bentuk disesuaikan ke ANodes):**

| lab2 | ANodes |
|------|--------|
| klik kaitan → **pratinjau** (belum permanen) | **sama** — `.at-pratinjau` + tombol `✓ pilih` |
| `✓ pilih` → ayat jadi tetap | **sama** — `.at-blok` muncul di bawah ayat |
| label jejak kumulatif (dipisah koma) | **sama** — `.at-jejak` + `.at-jejak-link` |
| panel Riwayat di samping | **Riwayat Jalur menurun DI DALAM halaman baca** (`#at-riwayat`; Bapak: pakai **cara A** dulu, panel samping **tidak perlu**) |
| hapus = ayat + seluruh cabangnya | **sama** — modal 2 langkah, langkah 2 **mendaftar** ayat yang ikut terhapus |
| kaitan lanjutan di dalam pratinjau | **abu-abu & tidak bisa diklik** (`.at-ref-mati`) — cegah ayat perantara ter-skip |
| anti-dobel | **sama** — blok yang sudah ada cukup **disorot kuning** (`.at-sorot`, dulu `.at-kedip`) |
| kaitan berentang → ayat pertama | **sama** (semua ayat rentang ditampilkan) |
| urut **urutan kitab** (`getSilangUrut`) | **sama** (`sort` di `daftarKaitan`) |

**`tampilan.js` — susunan fungsi penting (logika lab2):**

| Fungsi | Tugas |
|--------|-------|
| `hias(ctx)` | pasang `.at-hias` + `pintuKaitan()` pada tiap baris ayat yang punya kaitan · **ganti pasal → `blokMap`/`jalurHistori` direset** · baris yang sudah punya `:scope > .at-hias` **dilewati** |
| `pintuKaitan(...)` | satu tempat memutuskan: `caraSekarang()==='buka'` → daftar langsung terbuka · kalau tidak → tombol `ayat terkait (n)` |
| `tombolKaitan(...)` | `.at-toggle`; ditekan → ganti dirinya dengan `daftarKaitan()` |
| `daftarKaitan(...)` | `.at-daftar` = `.at-kepala` + `.at-kaitan` (chip) + `.at-anak` (pratinjau/blok) · simpan keadaan di elemen (`_semua`,`_dipilih`,`_pratinjau`,`_rapat`) |
| `chipKaitan()` → `pratinjau(kotak,d)` | **klik chip = PRATINJAU** (1 slot, gantian) |
| `gambarKotakPratinjau(kotak)` | teks ayat + `✓ pilih` + kaitan lanjutan **abu-abu mati** |
| `komit(kotak,d)` | **`✓ pilih`** → `_dipilih` bertambah · blok dibuat **di `kotak.parentElement`** · `catatJalur()` · `kotak._rapat = true` → baris **menutup rapat** · `gambarRiwayat()` |
| `segarkanBatang(kotak)` | gambar **label jejak** (kumulatif) · sembunyikan chip saat `_rapat` · tombol **`kaitan lainnya (n)`** untuk melihat chip lagi |
| `buatBlok(d,wadah,senyap)` | `.at-blok` = `📖 label` + `📍` (sorot jalur) + `✕` (hapus) + teks ayat + `.at-anak` berisi tombol lanjut |
| `catatJalur(key)` / `gambarRiwayat()` | **1 `✓ pilih` = 1 jalur**; panel `#at-riwayat` disisipkan **SETELAH `.ay-meta`** (❌ bukan `isi.firstChild` — judul pasal bisa tertimpa) |
| `bukaHapus()` / `hapusBlok()` | modal **2 langkah** (`#at-modal-hapus` dibuat dari JS, ❌ tidak perlu ubah `index.html`) · hapus blok + **seluruh `.at-blok` di bawahnya** + bersihkan jalurnya |
| `bersihkan()` | buang `.at-hias`, `.at-blok`, `#at-riwayat` (saat plugin dilepas / pasal digambar ulang) |
| `caraTampil()` / `simpanCaraTampil()` | **WAJIB ADA** — `plugin/ayat-terkait/plugin.js` memanggilnya lewat `window.ANodesAyatTerkaitTampilan`. Kunci: `anodes-ayat-terkait-cara` (bawaan `chip`) |

**API mesin `ANodesAyatTerkait`:** `muat(lapor)` · `siap()` · `meta()` ·
`kaitan(k,p,a)` · `adaKaitan` · `jumlahKaitanAyat` · **`petaKaitanPasal(k,p)`**
(`{1:10, 2:25, …}` — satu panggilan per pasal) · `jumlahAyat()` · `jumlahKaitan()` ·
`kunciAyat()` · `ketikaSiap` · `padaSiap` · **`saatSiap(tugas)`** · `dipasang` ·
`saatDilepas` · `siapkanOtomatis`.

**Sambungan Alkitab ⇄ plugin (JANGAN diubah tanpa alasan):**
`plugin/alkitab/tampilan.js` punya **`tambahPenghias(fn)`** + **`jalankanPenghias(ctx)`**.
Alkitab **memberi tahu** tiap selesai menggambar pasal (dan saat halaman baca dibuka
lagi) → `{kitab, pasal, isi}`. Plugin kaitan mendaftar. Jadi Alkitab **tidak perlu
tahu** plugin kaitan ada — plugin bisa dicabut kapan saja.
⚠️ `daftarKaitan` memakai `mesinAlkitab().ambilAyatBanyak()` (satu panggilan) —
❌ jangan `ambilAyat()` berulang (satu ayat bisa 97 kaitan).

**Pintu masuk:** kartu di gudang 🧩 (angka 29.363 & 344.100, tombol **▶ Buka di Alkitab**,
**🗑 Lepas plugin**) + baris **🔗 Ayat Terkait** di submenu **[🧩 ▼]** (otomatis).

**Pilihan cara tampil (kontrak baru):** plugin boleh menyediakan
`pilihanTampil[]` + `caraTampil()` + `pilihCara(id)`; `js/plugin.js` menggambar
tombol pilihannya di halaman keterangan. Ayat Terkait: **`chip`** (bawaan — tombol
`ayat terkait (n)`) ⇄ **`buka`** (langsung tampil). Disimpan `anodes-ayat-terkait-cara`.
⚠️ Saat `tampilan.js` ditulis ulang, **`caraTampil`/`simpanCaraTampil` sempat hilang** →
tombol pilihan di halaman keterangan **mati diam-diam** (karena `plugin.js` memeriksa
`t.caraTampil` dulu). Kalau menyentuh berkas itu, **periksa kedua fungsi masih ada**.

🐞 **JEBAKAN yang sudah ditemukan (jangan diulang):**
| Jebakan | Akibat | Perbaikan |
|---------|--------|-----------|
| `hias()` membuang hiasan lama lebih dulu | kaitan yang sedang dibuka **hilang**, klik lagi jadi **DOBEL** | baris yang sudah punya `.at-hias` **dilewati** + pengaman anti-dobel |
| kotak pratinjau dicari dengan `:scope > .at-pratinjau` di **elemen yang salah** | pratinjau **menumpuk** (bukan gantian) | cari di dalam **`.at-anak`** |
| blok permanen ditaruh di **dalam kotak** yang lalu dibongkar | blok **hilang** sesudah `✓ pilih` | taruh di **`kotak.parentElement`** |
| `#at-riwayat` disisipkan `isi.firstChild` | panel **di atas judul pasal** | sisipkan **setelah `.ay-meta`** |
| `window.X = (function(){ … window.X = {…} … })()` | nama **ditulis dua kali** → hasil fungsi (`undefined`) menimpa isinya → modul “tidak ada” | cukup **`return`** objeknya |
| `namespace()` hanya membesarkan huruf pertama | id `ayat-terkait` → `ANodesAyat-terkait` (**nama tidak sah**, tidak pernah ketemu) | pisah tanda hubung, besarkan tiap bagian |
| chip `urut votes` | user menuntut **urut urutan kitab** seperti lab3 | `sort` menurut `[kitab, pasal, ayatawal]` |

**Uji:** **AF3–AF17 (diperluas 15 Sep 2026)** di `tools/uji-toolbar.js` + uji lama **Q4b**
diperbarui → **352 uji, 0 gagal** di kedua versi berkas.
Uji AF yang benar-benar membuktikan logika lab2 = **AF6/AF6b/AF6c** (pratinjau dulu, belum
jadi blok) · **AF6d** (1 slot, gantian) · **AF7/AF7b** (`✓ pilih` = blok) · **AF8/AF8b**
(label jejak kumulatif) · **AF8c** (1 jalur) · **AF10–AF10h** (📍 · tautan riwayat ·
hapus 2 langkah · cabang · batal).

> ✅ **15 Sep 2026 (K27 a):** tombol kepala difokuskan ulang → **`🔍 Cari ▼`**
> (dulu `Cari catatan ▼`); uji **AC7 · AC7d · Y18 · Y18b**.

> ✅ **15 Sep 2026 (K25 l) — BAWAAN BERUBAH:** Bapak: *“saya mau ayat terkait (25) di hide..
> jika user mau baca ayat terkait ← klik terbuka 25 ayat”*. Sekarang **bawaan cara tampil
> = `'chip'`** (`tampilan.js → caraTampil()`), jadi tiap ayat hanya menampilkan **TOMBOL**
> `ayat terkait (n)`; ditekan → daftar terbuka. Terukur **jarak ayat 1→2 = 6px**
> (dulu terselip chip + blok). Pilihan “Langsung tampil” masih ada di halaman keterangan
> plugin, **tapi bukan bawaan**. Uji **AF2c · AF2d · AF13b–AF13d**.
⚠️ Uji AF **dilewati otomatis** kalau plugin belum terdaftar (`AF0`) — supaya tidak
menghitung gagal palsu saat berkas plugin belum ada.
⚠️ **Label uji JANGAN memuat ❌** (pencarian gagal memakai `L.filter(x => x.includes('❌'))`).
⚠️ Tambahkan kunci localStorage baru ke **`KUNCI_AMAN`** (`anodes-ayat-terkait-cara`).

## 7w. 🔍 Cari (3 tempat) + 📥📤 Impor/Ekspor (K28 · K29 · K30 — 15 Sep 2026)

> Satu pola cari dipakai di **tiga tempat**, supaya terasa sama di seluruh aplikasi:
> **kotak → Enter = berikutnya → ◀ ▶ → penghitung `3/17` → Esc = bersih → sorot KUNING**.

| # | Tempat | Tombol | Keterangan |
|---|--------|--------|------------|
| 1 | **Catatan yang sedang dibuka** | tombol kepala **`🔍 Cari`** + **Ctrl+F** | bilah `#bar-cari` di bawah kepala: `cari-isi` + `cari-isi-prev/next` + `cari-isi-info` + `cari-isi-tutup` |
| 2 | **Menu [Doc]** | kotak `#doc-cari` **di navbar** [Doc] | + tombol `#doc-cari-prev/next`, info `#doc-cari-info`, bersih `#doc-cari-bersih` |
| 3 | **Daftar catatan** (antar-catatan) | kotak `#cari` **di panel daftar** | + `#filter-kategori` — pindahan dari menu Cari lama |

**Aturan wajib (kalau menyentuh salah satu):**
- ❌ **Jangan** mengabu-abukan/menyembunyikan temuan — hanya **ditandai kuning**.
- ❌ **Jangan** membuat kotak cari kedua di tempat yang sama — yang ada **difokuskan**.
- Tanda sorot **dibuang sebelum simpan/ekspor** → catatan tetap **teks biasa**
  (`bersihTandaCari()` di `js/editor.js`; `<mark class="doc-cari-hit">` tidak pernah masuk berkas).
- Penandaan **lewat potongan teks** (TreeWalker → `<mark>`) — ❌ jangan `innerHTML.replace`
  (risiko menyisipkan tanda ke dalam tag/atribut).
- **Enter** = berikutnya · **Shift+Enter** = sebelumnya · **Esc** = bersihkan.

**Cari tanggal (menu [Doc]) — “tanggal pintar”.** `kunciTanggal()` + `bentukCari()` di
`js/dokumen.js` membuat semua penulisan setara menghasilkan temuan **sama**:
`15 Sep` = `15 September 2026` = `2026-09-15` = `15/09` = `15-09`. Nama bulan juga
dikenali bentuk pendek (`Agu`/`Ags` = Agustus). ❌ Jangan disederhanakan — dokumen
memakai banyak bentuk tanggal.

**Impor / Ekspor (K30) — `js/editor.js`:**
| Aksi | Pelaksanaan |
|------|-------------|
| Impor `.md` / `.txt` / `.markdown` | ke **catatan yang sedang dibuka** — tanya dulu: **OK = ganti isi**, **Cancel = tambah di akhir** (`keHtmlImpor()` mem-escape dulu → aman dari skrip) |
| Impor `.json` | tetap = **cadangan** (gabung semua catatan, `ANodesStore.impor()`) |
| Ekspor `.md` | isi catatan apa adanya; nama berkas = **judul catatan** (`namaAman()`) |
| Ekspor `.txt` | `isiTeksBiasa()` — penanda markdown dibuang |
| Ekspor `.pdf` | `eksporPDF()` → **jendela cetak** browser (“Simpan sebagai PDF”) — ❌ tanpa pustaka luar |

⚠️ **JEBAKAN BESAR — teks penutup body di dalam kode (jangan diulang):**
`eksporPDF()` menyusun halaman HTML. Dulu teks penutup body ditulis **mentah** → saat
`tools/buat-1-berkas.js` mencari penutup body dengan `replace()` (**kecocokan PERTAMA**),
data Alkitab **5 MB** disisipkan ke **tengah kode** → **versi HP rusak**
(`Invalid or unexpected token`). **Perbaikan 2 lapis (JANGAN diubah):**
1. `js/editor.js` menulis penutup dengan **escape** — `'\x3c/body>'`, `'\x3c/html>'`.
2. Penggabung memakai **`gantiPenutupBody()`** = ambil penutup **PALING BELAKANG**.

**Uji:** blok **AG1–AG11** (cari di [Doc]) · **AH1–AH13** (cari catatan + impor/ekspor)
+ uji lama **K1 · L0–L2** diperbarui → **333 uji, 0 gagal** di kedua versi berkas.