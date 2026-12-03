/* Sinkron catatan versi 1. Hanya origin HTTPS yang mengaktifkannya boleh
   memakai API. Cookie sesi tetap dikelola browser dan Worker. */
window.ANodesSinkron = (() => {
  'use strict';
  const api = '/api/sinkron';
  const diTab = window.top === window.self;
  const konfigurasi = document.querySelector('meta[name="anodes-sinkron"]')?.content;
  function tujuanTab() {
    if (location.protocol !== 'https:' || !konfigurasi?.startsWith('https://')) return undefined;
    try {
      const url = new URL(konfigurasi);
      if (url.origin === konfigurasi) return url.href;
    } catch { return undefined; }
  }
  const tabUrl = tujuanTab();
  const aktif = !!tabUrl && tabUrl === location.origin + '/';
  const terbingkai = !diTab && !!tabUrl;
  const offline = 'Sinkron otomatis belum aktif. Catatan tetap di perangkat ini.';
  const idSah = id => typeof id === 'string' && /^[\w-]{1,128}$/.test(id);
  const jumlahByte = teks => new TextEncoder().encode(teks).length;
  const limit = 4 * 1024 * 1024;
  let konteks = null;
  let operasi = null;
  let simpanEditor = () => true;
  let otomatis = true;
  let timer;
  let timerSesi;
  let tahanBuka = false;
  let keadaan = { status: terbingkai ? 'embedded' : aktif ? 'checking' : 'unavailable', pesan: terbingkai
    ? 'Untuk masuk dan sinkron, buka ANodes di tab baru.' : aktif ? 'Memeriksa sesi…' : offline };

  function kabar(status, pesan) {
    keadaan = { status, pesan, email: konteks?.email, akun: konteks?.id, otomatis };
    window.dispatchEvent(new Event('anodes-sinkron-status'));
  }

  const store = () => window.ANodesStore;
  function ubahTampilan() { window.dispatchEvent(new Event('anodes-sinkron-masuk')); }
  function tutupProfil() {
    clearTimeout(timerSesi);
    clearTimeout(timer);
    if (!konteks) return true;
    if (!simpanEditor()) return false;
    const lama = konteks;
    konteks = null;
    store().bukaProfil(null);
    ubahTampilan();
    lama.lepas();
    return true;
  }

  async function bukaProfil(sesi, signal) {
    if (!navigator.locks) {
      kabar('blocked', 'Browser ini belum mendukung penyimpanan akun yang aman. Gunakan browser terbaru.');
      return false;
    }
    const id = sesi.accountId;
    return new Promise((resolve, reject) => {
      void navigator.locks.request('anodes-sync-v1:' + id, { ifAvailable: true }, lock => {
        if (signal.aborted) { resolve(false); return; }
        if (!lock) {
          kabar('blocked', 'Akun ini sudah terbuka di tab lain. Tutup tab itu, lalu pilih “Coba lagi”.');
          resolve(false);
          return;
        }
        if (!simpanEditor()) {
          kabar('blocked', 'Gagal menyimpan perubahan di perangkat. Simpan atau cadangkan sebelum membuka akun.');
          resolve(false);
          return;
        }
        store().bukaProfil(id);
        return new Promise(lepas => {
          konteks = { id, email: sesi.email, lepas };
          ubahTampilan();
          resolve(true);
        });
      }).catch(reject);
    });
  }

  class Galat extends Error {
    constructor(status, pesan) { super(pesan); this.status = status; }
  }
  const dataTidakSah = () => new Galat(502, 'Jawaban layanan tidak dikenali. Antrean tetap di perangkat.');
  const gagalSimpan = () => new Galat(507, 'Gagal menyimpan perubahan di perangkat. Periksa ruang penyimpanan.');

  async function minta(path, signal, id, body) {
    signal.throwIfAborted();
    const headers = { Accept: 'application/json' };
    if (id) headers['X-ANodes-Account'] = id;
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    const r = await fetch(api + path, { method: body === undefined ? 'GET' : 'POST', headers, body,
      credentials: 'same-origin', cache: 'no-store', redirect: 'error', signal });
    signal.throwIfAborted();
    if (!r.ok) throw new Galat(r.status, r.status === 429 ? 'Terlalu banyak permintaan. Coba lagi nanti.'
      : r.status === 403 ? 'Izin sinkronisasi ditolak.' : 'Layanan sinkronisasi tidak dapat dihubungi.');
    if (r.status === 204) return null;
    if (!/^application\/json\b/i.test(r.headers.get('content-type') || '')) throw dataTidakSah();
    const hasil = await r.json();
    signal.throwIfAborted();
    return hasil;
  }

  function sesiBerakhir(pesan, status = 'signed_out') {
    tahanBuka = true;
    if (!tutupProfil()) {
      kabar('blocked', pesan + ' Perubahan belum tersimpan. Cadangkan sebelum menutup halaman.');
      return;
    }
    kabar(status, pesan);
  }

  async function periksa(signal) {
    let sesi;
    try { sesi = await minta('/status', signal); }
    catch (e) {
      if (e.status === 404) { sesiBerakhir(offline, 'unavailable'); return false; }
      throw e;
    }
    if (sesi?.status === 'unavailable') { sesiBerakhir(offline, 'unavailable'); return false; }
    if (sesi?.status === 'signed_out') {
      if (konteks) sesiBerakhir('Sesi berakhir. Masuk lagi untuk melanjutkan sinkronisasi.');
      else kabar('signed_out', 'Gunakan email undangan yang sama di HP dan PC. Catatan lama di perangkat ini tidak ikut pindah otomatis.');
      return false;
    }
    const kedaluwarsa = Date.parse(sesi?.expiresAt);
    if (sesi?.status !== 'signed_in' || !idSah(sesi.accountId) || typeof sesi.email !== 'string' ||
        !sesi.email || !Number.isFinite(kedaluwarsa)) throw dataTidakSah();
    if (kedaluwarsa <= Date.now()) { sesiBerakhir('Sesi berakhir. Masuk lagi untuk melanjutkan sinkronisasi.'); return false; }
    if (konteks && konteks.id !== sesi.accountId) {
      sesiBerakhir('Akun berubah. Pilih “Coba lagi” untuk membuka akun yang sekarang.', 'blocked');
      return false;
    }
    if (tahanBuka) {
      kabar('blocked', 'Pilih “Coba lagi” untuk membuka kembali catatan akun.');
      return false;
    }
    if (!konteks && !await bukaProfil(sesi, signal)) return false;
    signal.throwIfAborted();
    konteks.email = sesi.email;
    clearTimeout(timerSesi);
    timerSesi = setTimeout(() => {
      operasi?.controller.abort();
      sesiBerakhir('Sesi berakhir. Masuk lagi untuk melanjutkan sinkronisasi.');
    }, Math.min(kedaluwarsa - Date.now(), 2_147_483_647));
    return true;
  }

  function pecah(baris) {
    const batch = [];
    let isi = [];
    let ukuran = 12;
    let besar = 0;
    for (const c of baris) {
      const byte = jumlahByte(JSON.stringify(c)) + 1;
      if (byte - 1 > limit - 1024 || !c.hapus && (jumlahByte(c.isi) > 1024 * 1024 ||
          jumlahByte(c.judul) > 1024 || jumlahByte(c.kategori) > 512)) { besar++; continue; }
      if (isi.length === 50 || ukuran + byte > limit) { batch.push(isi); isi = []; ukuran = 12; }
      isi.push(c); ukuran += byte;
    }
    if (isi.length) batch.push(isi);
    return { batch, besar };
  }

  async function kirim(id, signal) {
    const { batch, besar } = pecah(store().antrean());
    let konflik = 0;
    for (const data of batch) {
      const r = await minta('/catatan/batch', signal, id, JSON.stringify({ data }));
      if (!Array.isArray(r?.results) || r.results.length !== data.length) throw dataTidakSah();
      const status = new Map(r.results.map(item => [item?.id, item?.status]));
      if (!data.every(c => ['applied', 'unchanged', 'conflict'].includes(status.get(c.id)))) throw dataTidakSah();
      const diterima = data.filter(c => status.get(c.id) !== 'conflict');
      if (!store().akui(id, diterima)) throw gagalSimpan();
      konflik += data.length - diterima.length;
    }
    return { besar, konflik };
  }

  const barisSah = c => c && idSah(c.id) && Number.isSafeInteger(c.waktu) && c.waktu >= 0 && c.waktu <= 8640000000000000 &&
    (c.hapus === true || c.hapus === false && ['judul', 'isi', 'kategori'].every(k => typeof c[k] === 'string'));
  async function ambil(id, signal) {
    let cursor = null;
    let konflik = 0;
    const dilihat = new Set();
    do {
      const r = await minta('/catatan?limit=25' + (cursor ? '&cursor=' + encodeURIComponent(cursor) : ''), signal, id);
      if (!Array.isArray(r?.data) || r.data.length > 25 || !r.data.every(barisSah) || r.nextCursor !== null &&
        (typeof r.nextCursor !== 'string' || !r.nextCursor || dilihat.has(r.nextCursor) || !r.data.length)) throw dataTidakSah();
      if (!simpanEditor()) throw gagalSimpan();
      const hasil = store().terima(id, r.data);
      if (!hasil) throw gagalSimpan();
      konflik += hasil.konflik;
      if (hasil.berubah) ubahTampilan();
      cursor = r.nextCursor;
      if (cursor) dilihat.add(cursor);
    } while (cursor !== null);
    return konflik;
  }

  function proses(mode, paksa = false) {
    if (!aktif || !diTab) return Promise.resolve();
    if (operasi && (mode !== 'keluar' || operasi.mode === 'keluar')) return operasi.done;
    if (mode === 'keluar' && (!konteks || !simpanEditor())) {
      kabar('blocked', 'Perubahan belum tersimpan. Simpan atau cadangkan sebelum keluar.');
      return Promise.resolve();
    }
    operasi?.controller.abort();
    const controller = new AbortController();
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(60000)]);
    if (paksa) tahanBuka = false;
    const tugas = { controller, mode, done: null };
    operasi = tugas;
    tugas.done = (async () => {
      try {
        kabar('busy', mode === 'keluar' ? 'Menutup sesi…' : 'Memeriksa sesi…');
        if (mode === 'keluar') {
          await minta('/auth/keluar', signal, konteks.id, '{}');
          sesiBerakhir('Sudah keluar. Antrean akun tetap tersimpan di perangkat.');
          return;
        }
        if (!await periksa(signal)) return;
        if (mode === 'status') { kabar('signed_in', 'Akun siap. Tekan “Sinkron sekarang” untuk memperbarui catatan.'); return; }
        const id = konteks.id;
        kabar('busy', 'Menyinkronkan catatan…');
        if (!simpanEditor()) throw gagalSimpan();
        const { besar, konflik } = await kirim(id, signal);
        const salinan = await ambil(id, signal);
        const pesan = [
          besar ? `${besar} catatan terlalu besar untuk dikirim dan tetap tersimpan di perangkat.` : '',
          konflik || salinan ? 'Ada versi yang berbeda. Suntingan lokal yang tergantikan disimpan sebagai salinan.' : '',
          store().antrean().length > besar ? 'Masih ada perubahan yang menunggu sinkronisasi.' : '',
        ].filter(Boolean).join(' ');
        kabar('signed_in', pesan || 'Catatan sudah disinkronkan.');
      } catch (e) {
        if (controller.signal.aborted) return;
        if ([401, 403, 409].includes(e.status)) {
          const pesan = e.status === 403 ? 'Izin sinkronisasi ditolak.' : e.status === 409
            ? 'Akun berubah. Pilih “Coba lagi” untuk membuka akun yang sekarang.'
            : 'Sesi berakhir. Masuk lagi untuk melanjutkan sinkronisasi.';
          sesiBerakhir(pesan, e.status === 409 ? 'blocked' : 'signed_out');
        } else {
          const lokal = simpanEditor();
          kabar(konteks ? 'signed_in' : 'blocked', !lokal ? gagalSimpan().message : e instanceof Galat ? e.message
            : 'Sambungan gagal. Catatan tersimpan di perangkat ini; sinkronisasi tertunda.');
        }
      } finally { if (operasi === tugas) operasi = null; }
    })();
    return tugas.done;
  }

  return {
    keadaan: () => ({ ...keadaan, tabUrl }),
    mulai(simpan) {
      simpanEditor = simpan;
      if (!aktif || !diTab) return;
      void proses('sync');
      window.addEventListener('online', () => { if (konteks && !tahanBuka) void proses(otomatis ? 'sync' : 'status'); });
      window.addEventListener('pageshow', e => { if (e.persisted) void proses(otomatis ? 'sync' : 'status'); });
      document.addEventListener('visibilitychange', () => { if (!document.hidden && konteks && !tahanBuka) void proses(otomatis ? 'sync' : 'status'); });
      setInterval(() => { if (!document.hidden && konteks && !tahanBuka) void proses(otomatis ? 'sync' : 'status'); }, 60000);
    },
    setOtomatis(nilai) { otomatis = nilai; clearTimeout(timer); if (otomatis && konteks && !tahanBuka) void proses('sync'); },
    tandaiBerubah(kunci) {
      if (kunci !== 'anodes-catatan-v1' || !aktif || !diTab || !konteks || tahanBuka || !otomatis) return;
      clearTimeout(timer);
      timer = setTimeout(() => void proses('sync'), 1500);
    },
    periksa: () => proses(otomatis ? 'sync' : 'status', true),
    sekarang: () => proses('sync'),
    keluar: () => proses('keluar'),
  };
})();
