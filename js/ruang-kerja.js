/* Tata letak Catatan dan Alkitab. Halaman tetap anak <body> agar plugin lama
   dapat membuka halaman mandiri tanpa memindahkan editor atau pembaca. */
(function () {
  'use strict';

  // Ruang minimum: rujukan 240 + catatan 500 + Alkitab 460 + sela/tepi 40.
  const lebar = window.matchMedia('(min-width: 1240px)');
  const badan = document.body;
  const catatan = document.getElementById('app-utama');
  const alkitab = document.getElementById('baca-alkitab');
  const rujukan = document.getElementById('panel-rujukan');
  const editor = document.getElementById('editor');
  const bacaan = document.getElementById('baca-isi');
  const tabRujukan = [...rujukan.querySelectorAll('[role="tab"]')];
  let tabAktif = tabRujukan[0];
  let ayatAktif = null;
  let tombolAyatAktif = null;
  let terakhir = 'catatan';
  // Berbeda dari hidden: bacaan ruang kerja bisa sedang disembunyikan di layar sempit.
  let pembacaRuang = false;
  // Hanya navigasi keluar dari Catatan yang perlu memulihkan posisi lama.
  let kembaliKePosisiCatatan = false;
  let gulirCatatan = null;
  let gulirAlkitab = null;

  function wilayahElemen(elemen) {
    if (catatan.contains(elemen)) return 'catatan';
    if (alkitab.contains(elemen)) return 'alkitab';
    return null;
  }

  function wilayahAktif() {
    if (catatan.hidden) return alkitab.hidden ? null : 'alkitab';
    if (alkitab.hidden) return 'catatan';
    return wilayahElemen(document.activeElement) || terakhir;
  }

  function rujukanTampil() { return lebar.matches && !catatan.hidden; }

  function kabariRujukan() {
    rujukan.dispatchEvent(new CustomEvent('anodes-rujukan-berubah'));
  }

  function tabRujukanAktif() {
    return rujukanTampil() ? tabAktif.id.slice('ruang-tab-'.length) : null;
  }

  function bukaRujukan(nama, fokus = false) {
    if (!rujukanTampil()) return false;
    const tab = tabRujukan.find(b => b.id === 'ruang-tab-' + nama);
    if (!tab) return false;
    if (tabAktif !== tab) {
      tabAktif = tab;
      tabRujukan.forEach(b => {
        const aktif = b === tab;
        b.setAttribute('aria-selected', String(aktif));
        b.tabIndex = aktif ? 0 : -1;
        document.getElementById(b.getAttribute('aria-controls')).hidden = !aktif;
      });
      kabariRujukan();
    }
    if (fokus) tab.focus({ preventScroll: true });
    return true;
  }

  function pilihAyat(kitab, pasal, ayat, tombol = null) {
    if (tombolAyatAktif) tombolAyatAktif.setAttribute('aria-pressed', 'false');
    tombolAyatAktif = tombol;
    if (tombol) tombol.setAttribute('aria-pressed', 'true');
    ayatAktif = ayat ? { kitab, pasal, ayat } : null;
    kabariRujukan();
  }

  function terapkanTataLetak() {
    const ruangLebar = rujukanTampil();
    const tanpaAlkitab = ruangLebar && alkitab.hidden;
    const tampil = window.ANodesAlkitabTampilan;
    if (tanpaAlkitab && tampil && window.ANodesPlugin?.dipasang('alkitab') && window.ANodesAlkitab?.siap()) {
      // Pembaca memakai jalur buka biasa, tetapi tidak mengambil fokus Catatan.
      tampil.bukaHalamanOtomatis();
      return;
    }
    const berubah = rujukan.hidden === ruangLebar || badan.hasAttribute('data-ruang-tanpa-alkitab') !== tanpaAlkitab;
    badan.toggleAttribute('data-ruang-lebar', ruangLebar);
    badan.toggleAttribute('data-ruang-tanpa-alkitab', tanpaAlkitab);
    rujukan.hidden = !ruangLebar;
    if (berubah) kabariRujukan();
  }

  function saatUkuranBerubah() {
    const asalFokus = document.activeElement;
    const wilayah = wilayahAktif();
    const fokusDiPanelDesktop = rujukan.contains(asalFokus);
    if (lebar.matches && pembacaRuang && wilayah) {
      // Catatan kembali dapat diedit; posisi lama tidak boleh dipaksakan nanti.
      kembaliKePosisiCatatan = false;
      catatan.hidden = false;
      alkitab.hidden = false;
      terapkanTataLetak();
      if (gulirCatatan !== null) editor.scrollTop = gulirCatatan;
      if (gulirAlkitab !== null) bacaan.scrollTop = gulirAlkitab;
      gulirCatatan = gulirAlkitab = null;
    } else {
      if (!lebar.matches && !catatan.hidden && !alkitab.hidden) {
        if (wilayah === 'alkitab') {
          gulirCatatan = editor.scrollTop;
          catatan.hidden = true;
        } else {
          gulirAlkitab = bacaan.scrollTop;
          alkitab.hidden = true;
        }
      }
      terapkanTataLetak();
    }
    if (!lebar.matches && fokusDiPanelDesktop && wilayah) {
      (wilayah === 'alkitab' ? bacaan : editor).focus({ preventScroll: true });
    }
  }

  const asalPlugin = new WeakMap();

  function bukaHalamanPlugin(halaman, { pulih = false } = {}) {
    if (!halaman || !halaman.hidden) return;
    const terlihat = [...badan.querySelectorAll(':scope > .app')].filter(el => !el.hidden);
    const posisiCatatan = catatan.hidden ? gulirCatatan : editor.scrollTop;
    const asal = pulih && asalPlugin.get(halaman);
    if (asal) {
      // Jadwal tetap kembali ke asalnya, tetapi Catatan mungkin sudah digulir saat membaca.
      if (posisiCatatan !== null) asal.posisiCatatan = posisiCatatan;
    } else {
      asalPlugin.set(halaman, {
        terlihat, wilayah: wilayahAktif(), fokus: document.activeElement,
        lebar: lebar.matches, pembacaRuang, kembaliKePosisiCatatan,
        posisiCatatan,
        posisiAlkitab: alkitab.hidden ? gulirAlkitab : bacaan.scrollTop,
        isiAlkitab: bacaan.firstElementChild
      });
    }
    terlihat.forEach(el => { el.hidden = true; });
    halaman.hidden = false;
    terapkanTataLetak();
    halaman.tabIndex = -1;
    halaman.focus({ preventScroll: true });
  }

  function asalHalamanPlugin(halaman) {
    const asal = asalPlugin.get(halaman);
    if (!asal) return null;
    if (asal.wilayah === 'alkitab') return alkitab;
    if (asal.wilayah === 'catatan') return catatan;
    return asal.terlihat[0] || null;
  }

  function tutupHalamanPlugin(halaman) {
    if (!halaman) return;
    const asal = asalPlugin.get(halaman);
    asalPlugin.delete(halaman);
    if (halaman.hidden) return;
    halaman.hidden = true;
    const terlihat = asal ? asal.terlihat.filter(el => el.parentElement === badan) : [];
    if (!terlihat.length) terlihat.push(catatan);
    terlihat.forEach(el => { el.hidden = false; });

    if (asal && asal.wilayah) {
      terakhir = asal.wilayah;
      pembacaRuang = asal.pembacaRuang;
      kembaliKePosisiCatatan = asal.kembaliKePosisiCatatan;
      gulirCatatan = asal.posisiCatatan;
      gulirAlkitab = asal.isiAlkitab === bacaan.firstElementChild ? asal.posisiAlkitab : null;
      // Pilih panel untuk lebar saat ini sebelum mengembalikan posisi gulir.
      if (!lebar.matches && !catatan.hidden && !alkitab.hidden) {
        catatan.hidden = asal.wilayah === 'alkitab';
        alkitab.hidden = !catatan.hidden;
      } else if (!asal.lebar && lebar.matches && pembacaRuang) {
        catatan.hidden = alkitab.hidden = false;
        kembaliKePosisiCatatan = false;
      }
      terapkanTataLetak();
      if (!catatan.hidden && gulirCatatan !== null) {
        editor.scrollTop = gulirCatatan;
        gulirCatatan = null;
      }
      if (!alkitab.hidden && gulirAlkitab !== null) {
        bacaan.scrollTop = gulirAlkitab;
        gulirAlkitab = null;
      }
    } else {
      terapkanTataLetak();
    }

    const fokus = asal && asal.fokus;
    if (fokus && fokus !== badan && fokus.isConnected && !fokus.closest('[hidden], :disabled') && fokus.getClientRects().length) {
      fokus.focus({ preventScroll: true });
    } else if (!catatan.hidden || !alkitab.hidden) {
      (wilayahAktif() === 'alkitab' ? bacaan : editor).focus({ preventScroll: true });
    }
  }

  function bukaAlkitab(dariHalaman = null, { otomatis = false } = {}) {
    const sudahBaca = !alkitab.hidden;
    // Navigasi ayat baru mengatur gulirnya sendiri.
    gulirAlkitab = null;
    const pindahFokus = !otomatis && (!sudahBaca || !alkitab.contains(document.activeElement));
    if (dariHalaman && !dariHalaman.hidden) {
      // Plugin dapat mengirim bacaan ke ruang kerja tanpa membuang jalan kembali.
      dariHalaman.hidden = true;
      pembacaRuang = true;
      kembaliKePosisiCatatan = false;
      gulirCatatan = asalPlugin.get(dariHalaman)?.posisiCatatan ?? null;
    } else if (!catatan.hidden) {
      pembacaRuang = true;
      kembaliKePosisiCatatan = !lebar.matches;
    } else if (!sudahBaca) {
      // Dibuka dari halaman plugin mandiri, bukan dari Catatan.
      pembacaRuang = false;
      kembaliKePosisiCatatan = false;
    }
    catatan.hidden = !lebar.matches || !pembacaRuang;
    alkitab.hidden = false;
    if (!otomatis) terakhir = 'alkitab';
    terapkanTataLetak();
    if (!catatan.hidden && gulirCatatan !== null) {
      editor.scrollTop = gulirCatatan;
      gulirCatatan = null;
    }
    if (pindahFokus) bacaan.focus({ preventScroll: true });
  }

  function bukaCatatan() {
    const pulihkanPosisi = catatan.hidden && kembaliKePosisiCatatan;
    kembaliKePosisiCatatan = false;
    catatan.hidden = false;
    alkitab.hidden = !(lebar.matches && pembacaRuang && !alkitab.hidden);
    terakhir = 'catatan';
    terapkanTataLetak();
    if (gulirCatatan !== null) editor.scrollTop = gulirCatatan;
    gulirCatatan = null;
    editor.focus({ preventScroll: true });
    return pulihkanPosisi;
  }

  function tutupAlkitab() {
    pembacaRuang = false;
    kembaliKePosisiCatatan = false;
    gulirAlkitab = null;
    if (alkitab.hidden) return;
    const perluPindah = catatan.hidden || alkitab.contains(document.activeElement);
    alkitab.hidden = true;
    if (perluPindah) bukaCatatan();
    else terapkanTataLetak();
  }

  function catatWilayah(e) {
    terakhir = wilayahElemen(e.target) || terakhir;
  }
  tabRujukan.forEach((tab, indeks) => {
    const aktifkan = b => bukaRujukan(b.id.slice('ruang-tab-'.length), true);
    tab.addEventListener('click', () => aktifkan(tab));
    tab.addEventListener('keydown', e => {
      let sasaran;
      if (e.key === 'ArrowRight') sasaran = (indeks + 1) % tabRujukan.length;
      else if (e.key === 'ArrowLeft') sasaran = (indeks + tabRujukan.length - 1) % tabRujukan.length;
      else if (e.key === 'Home') sasaran = 0;
      else if (e.key === 'End') sasaran = tabRujukan.length - 1;
      else return;
      e.preventDefault();
      e.stopPropagation();
      aktifkan(tabRujukan[sasaran]);
    });
  });

  document.addEventListener('focusin', catatWilayah);
  document.addEventListener('pointerdown', catatWilayah);
  document.addEventListener('DOMContentLoaded', () => {
    window.ANodesAlkitab?.ketikaSiap(terapkanTataLetak);
  }, { once: true });
  document.addEventListener('anodes-plugin-berubah', e => {
    if (e.detail === 'alkitab') terapkanTataLetak();
  });

  // Halaman plugin mandiri masih boleh mengganti hidden. Alkitab otomatis
  // hanya saat Catatan tampil, agar tidak menimpa halaman mandiri.
  const amati = new MutationObserver(terapkanTataLetak);
  const atribut = { attributeFilter: ['hidden'] };
  amati.observe(catatan, atribut);
  amati.observe(alkitab, atribut);
  if (lebar.addEventListener) lebar.addEventListener('change', saatUkuranBerubah);
  else lebar.addListener(saatUkuranBerubah);
  terapkanTataLetak();

  window.ANodesRuang = {
    bukaCatatan, bukaAlkitab, tutupAlkitab, wilayahAktif,
    bukaHalamanPlugin, tutupHalamanPlugin, asalHalamanPlugin,
    rujukanTampil, bukaRujukan, tabRujukanAktif, pilihAyat,
    get ayatAktif() { return alkitab.hidden ? null : ayatAktif; }
  };
})();
