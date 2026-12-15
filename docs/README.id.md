# DSH Design Reference · Panduan singkat

[English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Русский](README.ru.md) · [Italiano](README.it.md) · [Bahasa Indonesia](README.id.md)

[Rilis v0.3.0](https://github.com/AiranFS/dsh-design-reference/releases/tag/v0.3.0)

## Instalasi

Gunakan Node.js 24 dan profil DSH Web atau Desktop dengan alat, keterampilan, dan server Web aktif. Unduh paket `.tgz` dari halaman rilis di atas. Jalankan perintah berikut di folder unduhan. Ganti `desktop` dengan nama profil Anda jika perlu.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

Pilih **Referensi desain** di bilah sisi, tepat di atas ruang kerja. Entri bawaan `sidebar.panellist` membuka galeri di panel utama (`main`). Jika entri belum muncul, muat ulang antarmuka dan pastikan plugin aktif.

## Menggunakan galeri

1. **Cari secara lokal** dengan `Linear` atau `#5e6ad2`, lalu saring hasil menurut tag. Pilih kartu untuk melihat palet, tipografi, dan spasi. Anda bisa menyalin token desain beserta sumbernya dalam format JSON.
2. **Coba contoh interaktif.** Lihat ringkasan, ubah isi formulir, dan telusuri daftar aktivitas. Perubahan hanya berlaku dalam contoh lokal.
3. **Pilih bahasa.** Menu **Bahasa** menyediakan 12 bahasa. Pilih **Bahasa Indonesia** atau kembali ke **Otomatis** untuk mengikuti bahasa antarmuka. Teks sumber tetap dalam bahasa aslinya.
4. **Simpan preferensi** jika ingin memakai referensi yang sama lagi. Masukkan jalur absolut direktori proyek, lalu pilih **Tetapkan referensi proyek**. Preferensi hanya memengaruhi urutan hasil. Pilih **Hapus preferensi** untuk menghapusnya.

## Pembaruan manual dan sumber data

Di **Pembaruan indeks**, kosongkan kolom **Commit** untuk memeriksa `main` atau masukkan SHA commit lengkap. Pilih **Periksa pembaruan**, tinjau perubahan dan lisensinya, lalu pilih **Terapkan pembaruan**. Untuk kembali ke versi sebelumnya, pilih versi yang tersimpan lalu klik **Pulihkan**. Pembaruan plugin dilakukan secara terpisah.

Indeks lokal memuat nilai desain dan informasi sumber yang diambil dari [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md). Saat membaca dokumen, periksa cache terlebih dahulu. Pilih **Muat teks sumber** untuk mengunduh dokumen yang dipilih. Periksa ketentuan tiap sumber dan [pemberitahuan pihak ketiga](../THIRD-PARTY.txt).
