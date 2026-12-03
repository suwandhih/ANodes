/* Catatan lokal dan cache akun. Cache, versi hapus, dan antrean disimpan
   dalam satu record per akun supaya perubahan lokal tidak terpisah dari antrean. */
const ANodesStore = (() => {
  'use strict';
  const KUNCI = 'anodes-catatan-v1';
  const kosong = () => ({ kategori: ['Umum'], catatan: [], aktifId: null, tertunda: [], hapus: [] });
  const contoh = [
    { id: 'awal-1', judul: 'Catatan Pertama', kategori: 'Umum', waktu: 0,
      isi: '<h1>Selamat datang di ANodes</h1><p>Tulis apa saja di sini. Gunakan toolbar di atas untuk membuat <b>tebal</b>, <i>miring</i>, judul, dan daftar.</p><p>Catatan kini <b>tersimpan otomatis</b> di browser ini.</p>' },
    { id: 'awal-2', judul: 'Rencana', kategori: 'Rencana', waktu: 0,
      isi: '<h2>Rencana</h2><ul><li>Bangun kerangka (tahap 1)</li><li>Simpan permanen + auto-save (tahap 2)</li><li>Ketik cepat markdown (tahap 3)</li></ul>' },
  ];
  const lokal = () => window.ANodesPengguna?.kunci(KUNCI) ?? KUNCI;
  const kunciAkun = akun => 'anodes-akun-v1:' + akun;
  const polaId = /^[A-Za-z0-9_-]{1,128}$/;
  const waktuSah = waktu => Number.isSafeInteger(waktu) && waktu >= 0 && waktu <= 8640000000000000;
  const saring = isi => window.ANodesHtmlCatatan.saring(isi);
  const idBaru = () => globalThis.crypto?.randomUUID?.() ?? 'c-' + Date.now() + '-' + Math.random().toString(36).slice(2);
  const catatanValid = c => c && typeof c.id === 'string' && typeof c.judul === 'string' && typeof c.isi === 'string' &&
    (c.kategori == null || typeof c.kategori === 'string');
  const bersih = c => ({ id: c.id, waktu: c.waktu, judul: c.judul, isi: saring(c.isi), kategori: c.kategori || 'Umum' });
  const salin = d => ({ ...d, kategori: [...d.kategori], catatan: [...d.catatan], tertunda: [...d.tertunda], hapus: [...d.hapus] });
  let kunci = lokal();
  let akunAktif = null;
  let versiProfil = 0;
  let data = baca(kunci, true);

  function baca(key, offline) {
    const d = kosong();
    try {
      const mentah = localStorage.getItem(key);
      if (mentah === null && offline) return { ...d, kategori: ['Umum', 'Rencana'], catatan: [...contoh], aktifId: 'awal-1' };
      if (mentah === null) return d;
      const isi = JSON.parse(mentah);
      if (!Array.isArray(isi?.catatan)) throw new Error('Invalid local data');
      d.kategori = Array.isArray(isi.kategori) ? isi.kategori.filter(k => typeof k === 'string') : d.kategori;
      if (!d.kategori.length) d.kategori = ['Umum'];
      d.catatan = isi.catatan.filter(catatanValid).map(c => bersih({ ...c, waktu: waktuSah(c.waktu) ? c.waktu : Date.now() }));
      d.kategori = [...new Set([...d.kategori, ...d.catatan.map(c => c.kategori)])];
      d.aktifId = d.catatan.some(c => c.id === isi.aktifId) ? isi.aktifId : d.catatan[0]?.id ?? null;
      if (!offline) {
        d.tertunda = Array.isArray(isi.tertunda) ? isi.tertunda.filter(id => typeof id === 'string' && polaId.test(id)) : [];
        d.hapus = Array.isArray(isi.hapus) ? isi.hapus.filter(h => h?.hapus === true && typeof h.id === 'string' && polaId.test(h.id) && waktuSah(h.waktu)) : [];
      }
    } catch (e) {
      if (!offline) throw e; // Jangan timpa cache/antrean akun yang tidak bisa dibaca.
    }
    return d;
  }

  function tulis(d, berubah = []) {
    if (akunAktif && berubah.length) d.tertunda = [...new Set([...d.tertunda, ...berubah])];
    try { localStorage.setItem(kunci, JSON.stringify(d)); } catch { return false; }
    data = d;
    if (akunAktif && berubah.length) window.ANodesSinkron?.tandaiBerubah(KUNCI);
    return true;
  }

  function bukaProfil(akun) {
    const key = akun ? kunciAkun(akun) : lokal();
    const d = baca(key, !akun);
    akunAktif = akun;
    kunci = key;
    data = d;
    versiProfil++;
  }

  function antrean(d = data) {
    const ids = new Set(d.tertunda);
    return [
      ...d.catatan.filter(c => ids.has(c.id)).map(c => ({ id: c.id, waktu: c.waktu, hapus: false, judul: c.judul, isi: c.isi, kategori: c.kategori })),
      ...d.hapus.filter(h => ids.has(h.id)),
    ];
  }
  const sama = (a, b) => a && b && a.id === b.id && a.waktu === b.waktu && a.hapus === b.hapus &&
    a.judul === b.judul && a.isi === b.isi && a.kategori === b.kategori;

  function terima(akun, baris) {
    if (akunAktif !== akun) return null;
    const catatan = new Map(data.catatan.map(c => [c.id, c]));
    const hapus = new Map(data.hapus.map(h => [h.id, h]));
    const tertunda = new Map(antrean().map(c => [c.id, c]));
    const kategori = new Set(data.kategori);
    let berubah = false;
    let konflik = 0;
    for (const mentah of baris) {
      const c = mentah.hapus ? mentah : { ...bersih(mentah), hapus: false };
      const l = catatan.get(c.id);
      const h = hapus.get(c.id);
      const p = tertunda.get(c.id);
      if (h && (!c.hapus || h.waktu > c.waktu) || !c.hapus && l && l.waktu > c.waktu) continue;
      if (p) {
        if (!sama(p, c) && !p.hapus) {
          const id = idBaru();
          // Salinan pemulihan tetap lokal, sampai pengguna menyuntingnya sendiri.
          catatan.set(id, { ...l, id, judul: l.judul + ' (salinan lokal)' });
          konflik++;
        }
        tertunda.delete(c.id);
      }
      if (c.hapus) {
        if (catatan.delete(c.id) || !h || h.waktu !== c.waktu || p) berubah = true;
        hapus.set(c.id, c);
      } else {
        if (!sama(l && { ...l, hapus: false }, c) || p) berubah = true;
        const { hapus: _hapus, ...aktif } = c;
        catatan.set(c.id, aktif);
        kategori.add(c.kategori);
      }
    }
    if (!berubah) return { berubah: false, konflik: 0 };
    const catatanBaru = [...catatan.values()];
    const aktifId = catatan.has(data.aktifId) ? data.aktifId : catatanBaru[0]?.id ?? null;
    if (!tulis({ catatan: catatanBaru, hapus: [...hapus.values()], tertunda: [...tertunda.keys()], kategori: [...kategori], aktifId })) return null;
    return { berubah, konflik };
  }

  function akui(akun, terkirim) {
    if (akunAktif !== akun) return false;
    const diakui = new Map(terkirim.map(c => [c.id, c]));
    const d = { ...data, tertunda: antrean().filter(c => !sama(c, diakui.get(c.id))).map(c => c.id) };
    return d.tertunda.length === data.tertunda.length || tulis(d);
  }

  return {
    bukaProfil, terima, antrean, akui, versiProfil: () => versiProfil,
    muatUlang() { bukaProfil(akunAktif); return data.catatan.length; },
    daftar: () => data.catatan.map(c => ({ ...c })),
    daftarKategori: () => data.kategori.slice(),
    tambahKategori(nama) {
      nama = (nama || '').trim();
      if (!nama) return false;
      return data.kategori.includes(nama) || tulis({ ...data, kategori: [...data.kategori, nama] });
    },
    ambil(id) { const c = data.catatan.find(c => c.id === id); return c ? { ...c } : null; },
    aktifId: () => data.aktifId,
    setAktif(id) {
      if (data.catatan.some(c => c.id === id)) tulis({ ...data, aktifId: id });
      return data.aktifId;
    },
    baru(kategori = data.kategori[0] || 'Umum') {
      const c = { id: idBaru(), judul: 'Catatan Baru', isi: '<p></p>', kategori, waktu: Date.now() };
      const d = salin(data);
      d.catatan.unshift(c);
      d.aktifId = c.id;
      if (!d.kategori.includes(kategori)) d.kategori.push(kategori);
      return tulis(d, [c.id]) ? { ...c } : null;
    },
    simpan(id, judul, isi, kategori) {
      const lama = data.catatan.find(c => c.id === id);
      if (!lama) return false;
      judul ||= 'Tanpa Judul';
      isi = saring(isi);
      kategori ||= lama.kategori;
      if (lama.judul === judul && lama.isi === isi && lama.kategori === kategori) return true;
      const c = { ...lama, judul, isi, kategori, waktu: Math.max(Date.now(), (lama.waktu || 0) + 1) };
      const d = salin(data);
      d.catatan[d.catatan.indexOf(lama)] = c;
      if (!d.kategori.includes(kategori)) d.kategori.push(kategori);
      return tulis(d, [id]);
    },
    buang(id) {
      const c = data.catatan.find(c => c.id === id);
      if (!c) return false;
      const d = salin(data);
      d.catatan = d.catatan.filter(n => n !== c);
      if (d.aktifId === id) d.aktifId = d.catatan[0]?.id ?? null;
      if (akunAktif) d.hapus.push({ id, waktu: Math.max(Date.now(), c.waktu + 1), hapus: true });
      return tulis(d, [id]);
    },
    pindahKategori(id, kategori) {
      const c = this.ambil(id);
      return c ? this.simpan(id, c.judul, c.isi, kategori) : false;
    },
    cari(teks) {
      const q = (teks || '').toLowerCase().trim();
      if (!q) return this.daftar();
      const tmp = document.createElement('template');
      return this.daftar().filter(c => {
        tmp.innerHTML = c.isi;
        return c.judul.toLowerCase().includes(q) || tmp.content.textContent.toLowerCase().includes(q);
      });
    },
    ekspor(draf) {
      const { kategori, catatan, aktifId } = data;
      const isi = draf ? catatan.map(c => c.id === draf.id ? bersih(draf) : c) : catatan;
      return JSON.stringify({ app: 'ANodes', versi: 2, dibuat: Date.now(), kategori, catatan: isi, aktifId }, null, 2);
    },
    impor(teks) {
      try {
        const masuk = JSON.parse(teks);
        if (!Array.isArray(masuk?.catatan) || !masuk.catatan.every(c => c && typeof c.judul === 'string' && typeof c.isi === 'string' &&
          (c.kategori == null || typeof c.kategori === 'string'))) return { ok: false, pesan: 'Format cadangan tidak dikenali' };
        const d = salin(data);
        const kategori = new Set(d.kategori);
        const ids = new Map(d.catatan.map(c => [c.id, c]));
        for (const h of d.hapus) ids.set(h.id, h);
        const berubah = [];
        for (const mentah of masuk.catatan) {
          const lama = contoh.find(c => c.id === mentah.id);
          if (akunAktif && lama && (mentah.waktu === 0 || (lama.judul === mentah.judul && lama.isi === mentah.isi))) continue;
          const c = bersih({ ...mentah, kategori: mentah.kategori || 'Umum', waktu: waktuSah(mentah.waktu) && mentah.waktu > 0 ? mentah.waktu : Date.now() });
          const ada = ids.get(c.id);
          if (d.catatan.some(n => n.judul === c.judul && n.isi === c.isi && n.kategori === c.kategori)) continue;
          // Cadangan akun menggunakan ID baru, termasuk jika catatan yang bentrok
          // belum sempat terunduh atau sudah dihapus di perangkat lain.
          if (akunAktif || typeof c.id !== 'string' || !polaId.test(c.id) || ada) c.id = idBaru();
          ids.set(c.id, c);
          d.catatan.push(c);
          kategori.add(c.kategori);
          berubah.push(c.id);
        }
        if (Array.isArray(masuk.kategori)) for (const k of masuk.kategori) if (typeof k === 'string' && k) kategori.add(k);
        d.kategori = [...kategori];
        d.aktifId ||= d.catatan[0]?.id ?? null;
        if (!tulis(d, berubah)) return { ok: false, pesan: 'Ruang penyimpanan perangkat tidak cukup atau tidak dapat diakses' };
        return { ok: true, pesan: berubah.length + ' catatan dimasukkan', masuk: berubah.length };
      } catch { return { ok: false, pesan: 'Berkas cadangan tidak bisa dibaca' }; }
    },
  };
})();
window.ANodesStore = ANodesStore;
