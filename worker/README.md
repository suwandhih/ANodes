# Worker sinkronisasi ANodes

Worker baru melayani hanya `/api/sinkron/*`. Rute lama dan tabel `sinkron` tidak dipakai oleh layanan baru. `worker.js` adalah sumber historis, bukan titik masuk untuk pemasangan baru. Tidak ada pemasangan, perubahan layanan, atau migrasi database aktif dari perubahan kode ini.

## Uji lokal tanpa layanan aktif

Dari folder `worker`, dengan Node 24:

```sh
npm ci
npm run check
npm test
npm run build
```

Pengujian memakai penerbit OIDC simulasi dengan token bertanda tangan dan SQLite dalam memori yang menjalankan SQL migrasi yang sama. `npm run build` memakai `wrangler deploy --dry-run` dan menghasilkan paket Worker di `.build/`; tidak memasang layanan. Simulasi tidak membuktikan pengiriman PIN Cloudflare, kebijakan Cloudflare Access, penerimaan callback pada origin sebenarnya, atau koneksi Turso aktif.

## Batas pemasangan

- Konfigurasi bawaan menonaktifkan URL `workers.dev` serta URL pratinjau Worker. Tanpa konfigurasi lengkap dan `SYNC_ENABLED=true`, status adalah `unavailable` dan rute lainnya tidak memulai login atau membuka Turso. Arahkan hanya `/api/sinkron/*` dari origin HTTPS yang disetujui. Catat origin dalam `SYNC_ORIGINS` (dipisahkan koma, tanpa garis miring akhir) dan daftarkan callback persis `<origin>/api/sinkron/auth/callback` pada satu penerbit. Tidak ada CORS atau penggunaan cookie lintas situs.
- Penerus server opsional mempunyai origin masuk HTTPS tersendiri (`SYNC_PROXY_ORIGIN`) dan dipetakan ke satu origin publik yang diizinkan (`SYNC_PROXY_PUBLIC_ORIGIN`). Server meneruskan hanya jalur API itu, mengirim pengenal `X-ANodes-Sync-Proxy` dari rahasia `SYNC_PROXY_SECRET`, tidak menggunakan header tersebut dari browser, dan tidak mengikuti redirect. Pertahankan `Origin`, cookie, query callback, serta masing-masing header `Set-Cookie`. Jangan gunakan penerus Preview untuk data asli tanpa persetujuan terpisah. Gunakan lingkungan uji terisolasi.
- Worker memerlukan `OIDC_ISSUER`, `OIDC_CLIENT_ID`, `OIDC_CLIENT_SECRET`, `TURSO_URL`, `TURSO_TOKEN`, dan `SYNC_SEAL_SECRET`. Simpan rahasia hanya di konfigurasi server. `SYNC_SEAL_SECRET` dan, bila ada, `SYNC_PROXY_SECRET` masing-masing berupa nilai acak independen dari setidaknya 32 byte (misalnya 43 karakter base64url). Worker hanya menerima OIDC code flow dengan PKCE S256 yang diumumkan, penandatanganan RS256, autentikasi `client_secret_post`, dan klaim Boolean `email_verified: true`. Sebelum mengaktifkan, buktikan kecocokan ini, kebijakan PIN dan undangan, kedua callback, serta biaya pada akun pemilik; jangan melonggarkan verifikasi bila kandidat tidak cocok.
- Setelah izin pemilik, jalankan [migrasi aditif](migrations/001_sync_v1.sql) secara eksplisit pada database yang dituju. Tidak ada pembuatan tabel saat startup atau permintaan API. Siapkan undangan secara administratif pada `anodes_v1_invite` menggunakan email contoh untuk pengujian. Buang spasi tepi, ubah hanya domain menjadi huruf kecil, dan jangan menyalin baris dari `sinkron`. Penonaktifan `enabled` atau `account_enabled` mencabut semua sesi ANodes akun itu; pemilik juga perlu mencabut akses di penyedia. Mengaktifkan undangan lagi tidak menghidupkan sesi lama. Awal login dibatasi sepuluh kali per sepuluh menit per origin dan alamat koneksi Cloudflare; trafik via penerus dapat berbagi satu batas.
- Sebelum peralihan yang disetujui, nonaktifkan rute atau Worker **lama** yang masih menerima kunci aplikasi bersama, rotasi kunci itu dan kredensial lama yang perlu diganti, lalu pastikan panggilan lama tidak lagi diterima. Jangan menghapus tabel atau menyalin catatan lama otomatis. Jika perlu kembali, nonaktifkan rute baru dengan `SYNC_ENABLED` dan pertahankan cadangan/impor JSON serta mode offline; jangan menghidupkan kembali rute berkunci bersama.

Isi catatan disimpan sebagai data dan dikirim hanya sebagai JSON; halaman dan alur impor wajib menyaring HTML catatan sebelum merendernya. Tombstone tetap disimpan sehingga kiriman yang tertinggal tidak menghidupkan kembali catatan yang terhapus.
