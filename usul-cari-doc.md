# 🔍 Usul Fitur — **Cari di menu [Doc]** (kata / tanggal)

> Dibuat: 15 September 2026 · untuk **K28** (papan order `rencanakerja.md` bagian 0)
> Permintaan Bapak: *“tambahkan fitur cari pada [doc] rencanakerja.md, changelog, panduan.md,
> agents dan prompt untuk **cari lewat kata atau tanggal** .. supaya **cepat ke topik**”*
>
> **Status: USULAN — belum dibuat.** Menunggu Bapak bilang **`proses`**.

---

## 1. Mengapa ini berguna (masalah yang diselesaikan)

Berkas proyek sekarang sudah **besar**:

| Berkas | Ukuran | Isi |
|--------|--------|-----|
| 📋 `rencanakerja.md` | ± 71 KB | papan order + peta jalan |
| 📜 `CHANGELOG.md` | ± 94 KB | riwayat tiap revisi (paling panjang) |
| 🤖 `agents.md` | ± 73 KB | otak proyek + pelajaran |
| 🧩 `prompt.md` | ± 50 KB | blueprint |
| 📘 `panduan.md` | ± 38 KB | panduan pengguna |

Mencari **“kapan K27 dikerjakan?”** atau **“apa yang diubah 14 Sep?”** sekarang berarti
**menggulir ribuan baris** dengan mata. Fitur ini membuatnya **1–2 detik**:
ketik `K27` atau `15 Sep` → langsung **lompat ke topik** + kata itu **disorot**.

---

## 2. Bentuk di layar (rancangan)

### 2.1 Kotak cari — di NAVBAR halaman [Doc] (bukan di kepala)

```
[🏠] [📋 rencanakerja.md ▾]  [ 🔍 cari kata / tanggal…  ]  [◀ 3/17 ▶]  [ada editan] [✏️ Tulis] [💾 Simpan]
                                  ↑ baru                          ↑ baru
```

- **Satu kotak** saja — bisa menerima **kata** (mis. `K27`, `ayat terkait`, `kursor`)
  **atau tanggal** (mis. `15 Sep`, `15 Sep 2026`, `2026-09-15`).
- Di **layar sempit (HP)** kotak ini **pindah ke baris ke-2** navbar (navbar bisa 2 baris),
  supaya tombol [🏠]/[berkas]/[✏️ Tulis]/[💾] tidak terhimpit.

### 2.2 Cara pakai & hasilnya

```
ketik "K27"  →  tekan Enter
   ┌──────────────────────────────────────────────┐
   │ 🔍 5 temuan untuk “K27”          [ ◀ 1/5 ▶ ] │  ← bilah ringkas di atas isi
   └──────────────────────────────────────────────┘

   …isi berkas… (kata yang dicari berlatar KUNING)
        ▼ melompat ke temuan pertama
   #### K27 · 🔍 Kepala: tombol cari dipendekkan…   ← baris ini disorot kuning tebal
```

- **Enter** = cari · **◀ ▶** = temuan berikutnya/sebelumnya · **Esc** = bersihkan sorotan.
- Setiap temuan ditampilkan **judul bagiannya** dulu (mis. `#### K27 · Kepala …`),
  jadi Bapak tahu sedang berada di topik mana — bukan cuma baris acak.

### 2.3 Daftar temuan (kalau Bapak mau melihat semuanya dulu)

```
🔍 “15 Sep” — 12 temuan
  1. 📋 rencanakerja.md ▸ K27 · Kepala: tombol cari dipendekkan       (baris 2102)
  2. 📋 rencanakerja.md ▸ D. SELESAI (+ K27)                          (baris 3401)
  3. 🤖 agents.md      ▸ 0a. Konsep LAB 2                              (baris 12)
  …
  klik salah satu → lompat ke sana + sorot
```
> Bentuk kecil (daftar menurun) — **bukan jendela baru**, supaya tidak menutupi bacaan.

---

## 3. Cara mencocokkan (teknis, ringkas)

| Hal | Rencana |
|-----|---------|
| **Kata** | dicocokkan **tanpa membedakan huruf besar/kecil** (`K27` = `k27`). Beberapa kata dipisah spasi = dicari berurutan. |
| **Tanggal** | satu **“tanggal pintar”**: mendukung penulisan yang **benar-benar ada** di dokumen |
| **Format tanggal yang dicocokkan** | `15 Sep` · `15 September 2026` · `2026-09-15` · `15/09/2026` — **semua** bentuk ini dianggap sama |
| **Bentuk ringkas bulan** | `Jan Feb Mar Apr Mei Jun Jul Agu/Sep Okt Nov Des` (termasuk `Agu` yang dipakai dokumen) |
| **Batas lompatan** | temuan **maksimum** dibatasi (mis. 200) + pesan “tampilkan semua” — supaya berkas besar tidak berat |
| **Mode ✏️ Tulis** | cari juga jalan: lompat + sorot **di dalam kotak tulis** (pakai `selectionStart`) |
| **Keamanan** | cari **hanya membaca** — ❌ tidak pernah mengubah isi berkas · sorotan **tidak ikut tersimpan** |

⚠️ **Pelajaran dari cari ayat (K21/K22) yang harus diikuti:**
1. Sorot **jangan diabu-abukan** — pakai latar kuning (`.doc-cari`).
2. Kotak cari **jangan muncul dua kali** — satu kotak saja, dan `Ctrl+F` **memfokuskan** kotak
   yang sudah ada (bukan membuat baru).
3. Kalau sudah ada pencarian berjalan, tekan cari lagi = **fokus ke kotak itu**, gulir +
   pilih isinya (jangan buat form baru).
4. Nomor temuan harus **stabil**: `3/17` tidak berubah-ubah saat pindah temuan.

---

## 4. Berkas yang disentuh (rencana)

| Berkas | Perubahan |
|--------|-----------|
| `index.html` | **tambah** kotak `#doc-cari` + tombol `#doc-cari-prev/next` + bilah `#doc-cari-info` di navbar [Doc] |
| `js/dokumen.js` | fungsi baru: `cariMulai()` · `cariLompat(arah)` · `bersihCari()` · `sorotTemuan()` · `cariDiKotakTulis()` (mode ✏️) |
| `css/app.css` | `.doc-cari`, `.doc-cari-info`, `.doc-cari-hit` (latar kuning), `.doc-cari-aktif` (temuan aktif), rapatkan di layar sempit |
| `tools/uji-toolbar.js` | uji baru (blok **AG**) |
| `agents.md` · `prompt.md` · `panduan.md` · `CHANGELOG.md` · `rencanakerja.md` | catatan fitur + cara pakai |

**Tidak disentuh:** `js/editor.js` · `plugin/**` · `js/plugin.js` · `js/store.js` ·
**isi berkas `.md`** (cari hanya membaca).

---

## 5. Tahapan kerja (dikerjakan SATU PER GILIRAN setelah Bapak bilang `proses`)

| Tahap | Isi | Selesai = |
|-------|-----|-----------|
| **a** | **Kotak cari + lompat kata** — kotak di navbar, Enter mencari, lompat + sorot kuning, `Esc` bersihkan | ketik `K27` di `rencanakerja.md` → lompat ke topik itu + kuning |
| **b** | **Tombol ◀ ▶ + penghitung temuan** (`3/17`) | bisa menyusuri temuan satu-satu tanpa mengulang dari atas |
| **c** | **Tanggal pintar** — `15 Sep` = `15 September 2026` = `2026-09-15` | ketik `15 Sep 2026` / `2026-09-15` → temuan yang sama |
| **d** | **Daftar temuan** (judul bagian + sepenggal kalimat, klik = lompat) | Bapak lihat semua temuan dulu, lalu pilih |
| **e** | **Cari di mode ✏️ Tulis** (lompat + pilih di kotak tulis) | cari tetap jalan saat menulis |
| **f** | **Uji baru (blok AG) + dokumen** | **uji hijau** di `index.html` **dan** `ANodes-1berkas.html` |

> 🔎 Saran saya: **a + b dulu** (dua itu sudah membuat “cepat ke topik” terasa),
> baru **c → d → e**. Tapi terserah Bapak.

---

## 6. Yang saya tunggu

1. Setujui **bentuknya** — kotak cari di **navbar** halaman [Doc] (±110px, pindah baris di
   layar sempit)? Atau Bapak mau **tombol 🔍 di kepala** (nanti kotak muncul di bawah kepala)?
2. Perlukah **daftar temuan** (tahap d), atau cukup **lompat + ◀ ▶** saja?
3. `Ctrl+F` dipakai sebagai pintasan cari di dalam [Doc] — setuju?
   (kalau tidak, biarkan `Ctrl+F` seperti biasa dan cari hanya lewat kotaknya)

Kalau sudah — bilang **`proses`**, lalu saya kerjakan **satu butir per giliran**
(selesai → uji → update dokumen → lapor → lanjut), sesuai aturan kerja `agents.md`.
