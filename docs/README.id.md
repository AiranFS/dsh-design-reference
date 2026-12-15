<h1 align="center">dsh-design-reference</h1>

<p align="center"><strong>Bandingkan gaya desain pada satu antarmuka di DeepSeek Harness.</strong></p>

<p align="center">
  <a href="https://github.com/AiranFS/dsh-design-reference/releases/latest"><img alt="GitHub release" src="https://img.shields.io/github/v/release/AiranFS/dsh-design-reference?style=flat-square&amp;color=5454E8"></a>
  <a href="https://www.npmjs.com/package/dsh-design-reference"><img alt="npm version" src="https://img.shields.io/npm/v/dsh-design-reference?style=flat-square&amp;logo=npm&amp;logoColor=white&amp;color=CB3837"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/AiranFS/dsh-design-reference?style=flat-square&amp;logo=github&amp;color=DF8024"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/LICENSE"><img alt="MIT" src="https://img.shields.io/badge/license-MIT-008574?style=flat-square"></a>
  <a href="https://github.com/AiranFS/dsh-design-reference/blob/main/package.json"><img alt="Node.js 24+" src="https://img.shields.io/badge/Node.js-24%2B-357940?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white"></a>
</p>

<p align="center">
  <strong>Bahasa Indonesia</strong> · <a href="../README.md">简体中文</a> · <a href="README.en.md">English</a>　|　<a href="#panduan-cepat">Mulai cepat</a> · <a href="#pratinjau-galeri">Pratinjau</a> · <a href="https://github.com/AiranFS/dsh-design-reference/issues">Laporkan masalah</a>
</p>

<p align="center">
  <img src="cover.png" alt="DSH Design Reference — Color, Type, Space" width="100%">
</p>

<details>
<summary>🌐 Languages · 12</summary>

<a href="../README.md">简体中文</a> · <a href="README.en.md">English</a> · <a href="README.zh-TW.md">繁體中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <a href="README.de.md">Deutsch</a> · <a href="README.fr.md">Français</a> · <a href="README.es.md">Español</a> · <a href="README.pt-BR.md">Português (Brasil)</a> · <a href="README.ru.md">Русский</a> · <a href="README.it.md">Italiano</a> · <a href="README.id.md">Bahasa Indonesia</a>

</details>

## Tentang proyek

Referensi desain adalah plugin [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) (DSH) dengan galeri dalam 12 bahasa. Anda bisa menelusuri 134 referensi desain secara luring, membandingkan palet warna, ukuran huruf, dan jarak antarelemen, lalu menyalin nilai yang dibutuhkan dalam format JSON untuk situs web, aplikasi, atau presentasi.

## Panduan cepat

### Instalasi dengan agen

Kirim kalimat ini ke agen yang dapat mengakses komputer Anda.

~~~text
Install and verify the latest stable release of AiranFS/dsh-design-reference in my active DSH profile using https://raw.githubusercontent.com/AiranFS/dsh-design-reference/main/docs/agent-install.md without restarting DSH.
~~~

### Instalasi manual

Siapkan Node.js 24 dan pilih profil DSH Desktop atau Web yang sudah mengaktifkan alat, keterampilan, dan server web.

**[npm](https://www.npmjs.com/package/dsh-design-reference)**

~~~sh
dsh plugin --profile desktop add dsh-design-reference
~~~

**GitHub Releases · .tgz**

Unduh berkas `.tgz` dari bagian **Assets** di [rilis terbaru](https://github.com/AiranFS/dsh-design-reference/releases/latest), lalu ubah namanya menjadi `dsh-design-reference.tgz`. Jalankan perintah berikut di folder unduhan. Jika Anda menggunakan profil lain, ganti `desktop` dengan nama profil tersebut.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference.tgz
~~~

Jika perlu, aktifkan plugin secara manual di halaman pengelolaan plugin, lalu muat ulang DSH. Buka **Referensi desain** di bilah sisi. Letaknya bergantung pada versi yang terpasang.

## Pratinjau galeri

![Hasil pencarian, palet warna, dan contoh tata letak di galeri](gallery.png)

[Linear](linear.png) · [Airbnb](airbnb.png) · [Efek kaca buram](glass.png)

1. Cari nama merek seperti `Linear` atau kode warna seperti `#5e6ad2`. Pilih kartu untuk melihat gaya referensi tersebut di seluruh halaman galeri.
2. Ikuti tema DSH atau pilih mode terang atau gelap. Latar awal semitransparan. Anda juga dapat memilih mode otomatis, kaca buram, atau warna solid. Gunakan bilah sisi untuk berpindah halaman.
3. Buka contoh grafik, formulir, atau daftar saat ingin membandingkan komponen. Ketika Anda membuka bagian dokumen, plugin memeriksa cache terlebih dahulu. Plugin hanya mengunduh dan memverifikasi dokumen jika Anda memilih untuk memuat teks aslinya.

Agar referensi pilihan Anda muncul lebih awal pada pencarian berikutnya, masukkan jalur absolut folder proyek dan simpan preferensi. Preferensi hanya memengaruhi urutan hasil pencarian dan dapat dihapus kapan saja.

## Pengaturan dan pembacaan cepat

Di **Pengaturan → Referensi Desain**, pilih **Bilah sisi**, **Bilah pesan**, atau **Keduanya**. Pembaca bilah pesan mempertahankan draf saat ini. Ganti referensi dengan roda mouse, menyeret, slider, atau tombol panah atas/bawah, lalu saring referensi terang atau gelap. [Tampilan bilah pesan](composer.png) memperlihatkan alur ini.

Gunakan `/design Linear` untuk halaman pertama, `/design linear.app --sections` untuk daftar bagian, dan `/design linear.app #colors` untuk bagian warna. `--offline` membatasi pembacaan ke cache. Jika tidak ada di cache, dokumen diambil dari sumber yang disematkan. Ikuti perintah yang dikembalikan untuk membaca 3.000 karakter berikutnya.

## Verifikasi lokal

Siapkan Node.js 24, Chrome, dan pnpm sesuai versi yang ditentukan oleh `packageManager` di [package.json](../package.json). Jalankan perintah berikut secara berurutan dari direktori utama repositori.

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

Buka alamat lokal yang muncul di terminal dengan Chrome. Pilih dua kartu secara bergantian dan pastikan gaya galeri ikut berubah. Tekan `Ctrl+C` untuk menghentikan pratinjau, lalu jalankan perintah berikut untuk membuat paket.

~~~sh
npm pack
~~~

## Struktur direktori

| Lokasi | Isi |
| --- | --- |
| [src/client/](../src/client/), [src/locales/](../src/locales/) | Antarmuka galeri dan terjemahan |
| [src/core/](../src/core/), [src/host/](../src/host/) | Indeks, pencarian, cache, dan integrasi DSH |
| [data/](../data/), [skills/](../skills/) | Indeks bawaan, informasi sumber, dan keterampilan agen |
| [scripts/](../scripts/), [tests/](../tests/) | Pratinjau, pemeriksaan paket, dan pengujian otomatis |

## Sumber dan perubahan

Indeks mengacu pada [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) di commit [`f263c872e7ca1d41581cfee762df0017ce9018cc`](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc). Proyek ini mengekstrak nilai desain, tautan sumber, dan lokasi 4.827 bagian dari 134 dokumen `DESIGN.md`. Dokumen lengkap tetap berada di repositori asal. Pencarian lokal, galeri multibahasa, dan integrasi DSH dikembangkan dalam proyek ini.

Kode plugin menggunakan [lisensi MIT](../LICENSE). [Pemberitahuan pihak ketiga](../THIRD-PARTY.txt) memuat keterangan hak cipta VoltAgent dan teks lisensi MIT. Setiap dokumen tunduk pada ketentuan sumber masing-masing. Nama merek adalah milik pemegang hak masing-masing.

[Panduan kontribusi](../CONTRIBUTING.md) · [Riwayat perubahan](../CHANGELOG.md) · [Laporkan masalah](https://github.com/AiranFS/dsh-design-reference/issues)
