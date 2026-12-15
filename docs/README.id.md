[简体中文](../README.md) · [English](README.en.md)

# Referensi desain untuk DSH

Cari palet warna, ukuran huruf, dan jarak antarelemen untuk situs web, aplikasi, atau presentasi di DeepSeek Harness (DSH). Anda bisa menelusuri 134 referensi secara luring, menyalin nilai desain dalam format JSON, dan membuka bagian tertentu dari dokumen asli saat memerlukan penjelasan lebih lanjut.

![Galeri berisi hasil pencarian, palet warna, dan contoh tata letak](gallery.png)

## Panduan cepat

### Memasang versi rilis

Siapkan Node.js 24 dan profil DSH Desktop atau Web dengan alat, keterampilan, dan server web yang aktif. Unduh berkas `.tgz` dari bagian **Assets** di [halaman rilis terbaru](https://github.com/AiranFS/dsh-design-reference/releases/latest). Jalankan perintah ini di folder unduhan. Contoh ini memakai versi 0.2.0. Sesuaikan nomor versi dengan nama berkas yang diunduh dan ganti `desktop` dengan nama profil Anda.

~~~sh
dsh plugin --profile desktop add ./dsh-design-reference-0.2.0.tgz
~~~

Jika profil memerlukan aktivasi manual, aktifkan plugin di halaman pengelolaan plugin, lalu muat ulang antarmuka DSH.

### Mencoba versi pengembangan 0.3.0

Ikuti petunjuk di bawah untuk membangun dan memasang plugin dari kode sumber terlebih dahulu.

1. Pilih **Referensi desain** di menu navigasi DSH di atas daftar ruang kerja. Galeri terbuka di halaman tersendiri di area utama (`main`).
2. Cari `Linear` atau `#5e6ad2`, lalu pilih kartu. Seluruh halaman galeri otomatis mengikuti gaya referensi itu. Anda juga dapat mengikuti tema DSH atau memilih mode terang maupun gelap secara manual.
3. Galeri menampilkan contoh sederhana terlebih dahulu. Buka contoh grafik, formulir, dan daftar sesuai kebutuhan. Dalam mode gambar latar, efek kaca buram semitransparan hanya muncul jika DSH sudah memiliki latar belakang. Anda bisa kembali ke warna polos kapan saja. Tampilan obrolan, bilah samping, dan tema global DSH tetap sama.
4. Periksa warna, ukuran huruf, jarak, dan radius sudut, lalu salin JSON. Saat membuka bagian dokumen, plugin memeriksa cache terlebih dahulu. Plugin baru mengunduh dan memverifikasi dokumen saat Anda memilih untuk memuat teks aslinya.

Untuk memprioritaskan referensi pada pencarian berikutnya, masukkan jalur absolut folder proyek dan simpan preferensi. Preferensi hanya memengaruhi urutan hasil dan dapat dihapus kapan saja.

## Verifikasi lokal dan pembuatan paket

Siapkan Node.js 24, pnpm 11.28.5, dan Chrome. Jalankan perintah berikut dari direktori utama repositori.

~~~sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run check
pnpm run test:browser
pnpm run preview
~~~

Buka alamat lokal yang muncul di terminal dengan Chrome. Pilih dua kartu secara bergantian dan pastikan gaya seluruh halaman galeri ikut berubah. Setelah selesai, tekan Ctrl+C untuk menghentikan pratinjau, lalu buat dan pasang paket pengembangan.

~~~sh
npm pack
dsh plugin --profile desktop add ./dsh-design-reference-0.3.0.tgz
~~~

## Struktur direktori

| Lokasi | Isi |
| --- | --- |
| [src/client/](../src/client/), [src/locales/](../src/locales/) | Antarmuka galeri dan terjemahan |
| [src/core/](../src/core/), [src/host/](../src/host/) | Indeks, pencarian, cache, dan integrasi DSH |
| [data/](../data/), [skills/](../skills/) | Indeks bawaan, informasi sumber, dan keterampilan agen |
| [scripts/](../scripts/), [tests/](../tests/) | Pratinjau, pemeriksaan paket, dan pengujian otomatis |

## Sumber, perubahan, dan lisensi

Indeks mengacu pada [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) di commit [`f263c872e7ca1d41581cfee762df0017ce9018cc`](https://github.com/VoltAgent/awesome-design-md/tree/f263c872e7ca1d41581cfee762df0017ce9018cc). Proyek ini mengekstrak nilai desain, tautan sumber, dan lokasi 4.827 bagian dari 134 dokumen `DESIGN.md`. Dokumen lengkap tetap berada di repositori asal. Pencarian lokal, galeri multibahasa, dan integrasi DSH dikembangkan dalam proyek ini.

Kode plugin menggunakan [lisensi MIT](../LICENSE). [Pemberitahuan pihak ketiga](../THIRD-PARTY.txt) memuat keterangan hak cipta VoltAgent dan teks lisensi MIT. Setiap dokumen tunduk pada ketentuan sumber masing-masing. Nama merek adalah milik pemegang hak masing-masing.

[Panduan kontribusi](../CONTRIBUTING.md) · [Riwayat perubahan](../CHANGELOG.md) · [Laporkan masalah](https://github.com/AiranFS/dsh-design-reference/issues)
