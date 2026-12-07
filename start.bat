@echo off
title ANodes

rem ---- siapkan DATA AYAT TERKAIT (plugin perkaitan ayat) ----
rem Sekali saja perlu; kalau berkasnya sudah ada, langkah ini dilewati
rem supaya membuka ANodes berikutnya tetap cepat.
if not exist "%~dp0plugin\ayat-terkait\data\silang.js" (
  if exist "C:\data\bible\data\silang.json" (
    where node >nul 2>nul
    if %errorlevel%==0 (
      node "%~dp0tools\siapkan-data-silang.js"
    )
  ) else (
    echo [catatan] Data ayat terkait belum ada (sumber silang.json tidak ditemukan).
    echo            Plugin Ayat Terkait belum bisa dipasang.
  )
)

rem ---- buat ULANG versi SATU BERKAS (untuk dikirim ke HP) ----
rem Versi satu berkas = ANodes-1berkas.html (css + js sudah menyatu).
rem Kalau dikirim index.html saja, tampilannya jadi polos di HP
rem karena berkas css/ dan js/ TIDAK ikut terkirim.
where node >nul 2>nul
if %errorlevel%==0 (
  node "%~dp0tools\buat-1-berkas.js"
) else (
  echo [catatan] Node.js tidak ada - versi satu berkas tidak dibuat ulang.
  echo            Untuk HP, kirim berkas: ANodes-1berkas.html
)

start "" "%~dp0index.html"
exit
