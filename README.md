# ANodes

Aplikasi catatan + Alkitab berbasis HTML/CSS/JS murni (tanpa server, tanpa framework).

- Catatan bergaya Markdown (kategori · cari · impor/ekspor · sinkron opsional)
- Alkitab TB 66 kitab · 1.189 pasal · 31.102 ayat
- 13 plugin: penguat ayat · ayat terkait · kamus istilah · sejarah · peta · interlinear
  (Ibrani/Yunani/Perjanjian Baru) · paralel AYT · judul perikop · linimasa · bacaan 1 tahun · bookmark

## Buka langsung di browser

1. Jika aplikasi masih dalam ZIP, ekstrak seluruh isinya ke satu folder.
2. Biarkan `index.html` sejajar dengan folder `css/`, `js/`, dan `plugin/`. Jangan pindahkan `index.html` sendirian: data Alkitab dan plugin berada di subfolder `plugin/`.
3. Buka [index.html](index.html) dari folder itu di browser (`file://`). Di Android, pilih browser yang mengizinkan halaman lokal mengakses berkas pendampingnya. Tidak perlu menjalankan `start.bat`, `npm start`, server lokal, atau mengaktifkan sinkronisasi.

## Gunakan ruang kerja

- Mulai dari lebar jendela 1.240 piksel CSS, Alkitab yang aktif langsung terbuka di kanan Catatan, melanjutkan bacaan terakhir atau mulai dari Kejadian 1. Catatan, Alkitab, dan Rujukan dapat digulir secara terpisah. Alkitab aktif pada pemakaian baru; pilihan plugin yang sudah tersimpan tidak diubah.
- Di kiri, pilih **Istilah** untuk mencari definisi. Pilih **↗** di samping ayat untuk melihat **Ayat Terkait**; memilih rujukan akan membuka ayat di Alkitab kanan tanpa menutup Catatan. Penyusun rangkaian tetap memakai halaman tersendiri.
- Di bawah 1.240 piksel CSS, termasuk di HP atau saat jendela PC dipersempit, ANodes memakai tampilan satu halaman. Gunakan tombol kembali untuk menutup halaman plugin dan kembali ke konteks sebelumnya.

## Struktur

```
index.html          kepala aplikasi
css/                base.css + app.css
js/                 10 berkas (editor, store, plugin, setting, sinkron, pengguna, bantuan, …)
plugin/             13 plugin (mesin + tampilan + data)
worker/             Cloudflare Worker untuk sinkron opsional
```

## Sinkron (opsional)

`worker/worker.js` = perantara Cloudflare Worker ke Turso. Token database **tidak**
ada di repo ini — disimpan sebagai Secret di Cloudflare. Lihat `worker/README.md`.

## Lisensi data

- Teks TB dan data pendukung: sesuai sumber masing-masing.
- Alkitab Yang Terbuka (AYT) © YLSA — **CC BY-NC 4.0**, pemakaian non-komersial.
- Ayat terkait: OpenBible.info Cross-References (CC BY).
- Interlinear: STEPBible TAGNT & morphhb (CC BY 4.0).