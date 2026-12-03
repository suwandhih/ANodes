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
  const pembuka = document.getElementById('panel-buka-alkitab');
  const editor = document.getElementById('editor');
  const bacaan = document.getElementById('baca-isi');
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

  function terapkanTataLetak() {
    const ruangLebar = lebar.matches && !catatan.hidden;
    badan.toggleAttribute('data-ruang-lebar', ruangLebar);
    rujukan.hidden = !ruangLebar;
    pembuka.hidden = !ruangLebar || !alkitab.hidden;
  }

  function saatUkuranBerubah() {
    const asalFokus = document.activeElement;
    const wilayah = wilayahAktif();
    const fokusDiPanelDesktop = rujukan.contains(asalFokus) || pembuka.contains(asalFokus);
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

  function bukaAlkitab() {
    const sudahBaca = !alkitab.hidden;
    // Navigasi ayat baru mengatur gulirnya sendiri.
    gulirAlkitab = null;
    const pindahFokus = !sudahBaca || !alkitab.contains(document.activeElement);
    if (!catatan.hidden) {
      pembacaRuang = true;
      kembaliKePosisiCatatan = !lebar.matches;
    } else if (!sudahBaca) {
      // Dibuka dari halaman plugin mandiri, bukan dari Catatan.
      pembacaRuang = false;
      kembaliKePosisiCatatan = false;
    }
    catatan.hidden = !lebar.matches || !pembacaRuang;
    alkitab.hidden = false;
    terakhir = 'alkitab';
    terapkanTataLetak();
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
  document.addEventListener('focusin', catatWilayah);
  document.addEventListener('pointerdown', catatWilayah);
  document.getElementById('btn-ruang-alkitab').addEventListener('click', () => {
    const plugin = window.ANodesPlugin;
    if (plugin.dipasang('alkitab')) plugin.ambil('alkitab').buka();
    else plugin.bukaGudang();
  });

  // Halaman plugin lama masih boleh mengganti hidden. Ikuti tata letaknya tanpa
  // membuka ulang halaman yang sengaja mereka tutup.
  const amati = new MutationObserver(terapkanTataLetak);
  const atribut = { attributeFilter: ['hidden'] };
  amati.observe(catatan, atribut);
  amati.observe(alkitab, atribut);
  if (lebar.addEventListener) lebar.addEventListener('change', saatUkuranBerubah);
  else lebar.addListener(saatUkuranBerubah);
  terapkanTataLetak();

  window.ANodesRuang = { bukaCatatan, bukaAlkitab, tutupAlkitab, wilayahAktif };
})();
