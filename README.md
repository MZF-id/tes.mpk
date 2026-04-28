# 📖 Panduan Website MPK SMK SMTI Padang
### Majelis Permusyawaratan Kelas — SMK SMTI Padang
*Periode 2026/2027 · BP 24 & BP 25*

Website profil & pendaftaran MPK SMK SMTI Padang. Dibuat statis (HTML + CSS + JS murni) sehingga **tidak butuh server, tidak butuh database**, dan **hampir semua isi web diatur dari satu file saja**: `config.js`.

> 📞 Hubungi pengurus jika web error: **Email:** mpksmksmtipadang@gmail.com · **IG:** @mpk_smksmtipadang

---

## 📁 Struktur Folder

```
mpk-website/
├── index.html                ← Kerangka halaman (jangan diedit kecuali perlu)
├── style.css                 ← Tampilan / desain web
├── script.js                 ← Logika web (jangan diedit)
├── config.js                 ← ⭐ FILE UTAMA YANG DIEDIT (semua isi web di sini)
├── README.md                 ← Panduan ini
└── asset/
    ├── logo/                 ← Logo MPK / sekolah
    │   └── unnamed.png
    └── galeri/
        ├── profil/           ← Foto anggota MPK per angkatan
        │   ├── bp20/         ← Badan Pengurus angkatan 2020
        │   ├── bp21/
        │   ├── bp22/
        │   ├── bp23/
        │   ├── bp24/
        │   └── bp25/
        └── keseruan/         ← Foto kegiatan, dipisah per acara
            ├── Seleksi Calon Ketua dan Wakil Ketua OSIS/
            ├── Kampanye Calon Ketua dan Wakil Ketua OSIS/
            ├── Debat Dan Pemilihan Calon Ketua dan Wakil Ketua OSIS/
            ├── Perhitungan Suara Calon Ketua dan Wakil Ketua OSIS/
            ├── Pelantikan Kepengurusan Baru Anggota MPK/
            ├── Acara Makan Bersama 3 Angkatan/
            └── ...dst
```

**Aturan emas:** semua perubahan isi (anggota, foto, kegiatan, link Google Form) dilakukan **hanya di `config.js`**. Tidak perlu menyentuh `index.html`.

---

## 🚀 Cara Menjalankan Web

### Cara 1 — Buka langsung (paling mudah)
1. Buka folder `mpk-website/`.
2. Klik dua kali pada file **`index.html`**.
3. Web akan terbuka di browser (Chrome / Edge / Firefox).

> ⚠️ Beberapa fitur (preview Google Docs) bisa diblokir browser kalau dibuka langsung dari `file://`. Gunakan Cara 2 untuk hasil terbaik.

### Cara 2 — Pakai Live Server (disarankan saat mengedit)
1. Buka folder `mpk-website/` di **Visual Studio Code**.
2. Install ekstensi **Live Server** (oleh Ritwick Dey).
3. Klik kanan `index.html` → **Open with Live Server**.
4. Setiap kali file disimpan, web otomatis refresh di browser.

### Cara 3 — Pakai Python / Node (tanpa VS Code)
Buka terminal di folder `mpk-website/`, jalankan salah satu:
```bash
python3 -m http.server 8000     # lalu buka http://localhost:8000
# atau
npx serve .
```

### Cara 4 — Upload ke hosting
Upload seluruh isi folder `mpk-website/` ke hosting statis seperti:
- **GitHub Pages**
- **Netlify** (drag-and-drop folder, jadi web dalam 30 detik)
- **Vercel**
- cPanel `public_html`

Tidak perlu instalasi apa pun di server.

---

## 🖼️ Cara Menambahkan / Mengganti Foto

Ada **3 jenis foto** di web ini: **Logo**, **Foto Anggota MPK**, dan **Galeri Keseruan**.

### A. Mengganti Logo MPK
1. Siapkan logo baru (disarankan PNG transparan, kotak ±512×512 px).
2. Letakkan di folder: `asset/logo/`
3. Buka `config.js`, ubah:
   ```js
   logo: {
     path : 'asset/logo/nama-logo-baru.png',  // ← path ke file logo
     alt  : 'Logo MPK SMK SMTI Padang',
   },
   ```
4. Refresh browser. Selesai.

---

### B. Menambah / Mengganti Foto Anggota MPK ⭐ (sering dipakai)

Foto anggota dikelompokkan per **angkatan / Badan Pengurus** (BP 20 sampai BP 25, dst).

#### Langkah 1 — Siapkan foto
- Format: **JPG** / **JPEG** / **PNG**
- Rasio terbaik: **4:3** (foto setengah badan)
- Ukuran disarankan: **600×800 px**, file < **300 KB**
- Beri nama sesuai nama lengkap, contoh: `Budi Santoso.jpg`

#### Langkah 2 — Letakkan ke folder angkatan yang sesuai
```
asset/galeri/profil/bp25/Budi Santoso.jpg
```
- `bp25` = Badan Pengurus angkatan 2025
- Jika angkatan baru (mis. BP 26), buat folder baru: `asset/galeri/profil/bp26/`

> 💡 **Tips nama file**:
> - Boleh pakai spasi (web ini sudah mendukung).
> - **Huruf besar/kecil di nama file harus sama persis** dengan yang ditulis di `config.js`.
> - Format yang didukung: `.jpg`, `.jpeg`, `.png`, `.webp`.

#### Langkah 3 — Daftarkan di `config.js`
Buka `config.js`, cari array `profil: [ ... ]`. Cari blok angkatan yang ingin ditambah (mis. `bp25`), lalu tambahkan entri di array `anggota`:

```js
{
  id: 'bp25', label: 'BP 25', tahun: 'Angkatan 2025',
  judul: 'Anggota MPK BP 25',
  deskripsi: '...',
  ketua: {
    nama: 'Nama Ketua',
    foto: 'asset/galeri/profil/bp25/Nama Ketua.jpg',
    deskripsi: '...'
  },
  anggota: [
    { nama: 'Budi Santoso',  foto: 'asset/galeri/profil/bp25/Budi Santoso.jpg' },
    { nama: 'Siti Aminah',   foto: 'asset/galeri/profil/bp25/Siti Aminah.jpg' },
    // ⬇️ tambah di sini
    { nama: 'Anggota Baru',  foto: 'asset/galeri/profil/bp25/Anggota Baru.jpg' },
  ],
},
```

#### Langkah 4 — Refresh browser (Ctrl + F5)
Foto otomatis muncul. Kalau path salah, kartu akan menampilkan **inisial nama** di latar abu-abu — itu petunjuk bahwa path-nya tidak ditemukan.

#### Menambah angkatan baru (mis. BP 26)
1. Buat folder: `asset/galeri/profil/bp26/`
2. Salin foto-foto anggota ke dalamnya.
3. Di `config.js`, tambahkan blok baru di array `profil`:
   ```js
   {
     id: 'bp26', label: 'BP 26', tahun: 'Angkatan 2026',
     judul: 'Anggota MPK BP 26',
     deskripsi: 'Generasi penerus MPK...',
     ketua: { nama: '...', foto: '...', deskripsi: '...' },
     anggota: [
       { nama: '...', foto: 'asset/galeri/profil/bp26/...jpg' },
     ],
   },
   ```

---

### C. Menambah Foto ke Galeri "Keseruan MPK"

Galeri menampilkan dokumentasi kegiatan (seleksi, kampanye, debat, pelantikan, dsb).

#### Langkah 1 — Buat folder kegiatan baru
Di dalam `asset/galeri/keseruan/`, buat folder dengan nama acara:
```
asset/galeri/keseruan/Lomba 17 Agustus 2026/
```

#### Langkah 2 — Letakkan foto-foto di dalamnya
Beri nama berurutan supaya rapi:
```
1.jpg
2.jpg
3.jpg
...
```

#### Langkah 3 — Daftarkan di `config.js`
Cari array `keseruan: [ ... ]`, tambahkan blok baru:
```js
{
  judul: 'Lomba 17 Agustus 2026',
  /*periode: '2026/2027',*/
  variant: 'v1',                            // pilih: v1 / v2 / v3 / v4 (warna placeholder)
  foto: [
    { src: 'asset/galeri/keseruan/Lomba 17 Agustus 2026/1.jpg', label: 'Lomba 1' },
    { src: 'asset/galeri/keseruan/Lomba 17 Agustus 2026/2.jpg', label: 'Lomba 2' },
    { src: 'asset/galeri/keseruan/Lomba 17 Agustus 2026/3.jpg', label: 'Lomba 3' },
  ],
},
```

#### Langkah 4 — Simpan & refresh browser
Galeri otomatis terupdate.

> ⚠️ Jangan lupa **tanda koma `,`** di akhir setiap baris dan setiap blok `},`. Kalau salah satu hilang, web bisa blank.

#### Cara menghapus kegiatan dari galeri
Hapus satu blok `{ ... },` di array `keseruan`. Foto fisik di folder boleh dihapus juga supaya hemat tempat.

---

## ✏️ Mengubah Teks, Identitas, & Link

Buka `config.js`, semua bisa diganti di sini:

| Bagian | Lokasi di `config.js` | Isi yang bisa diganti |
|---|---|---|
| Nama sekolah, periode, alamat, telp | `identity` | semua field |
| Logo navbar | `logo` | path & alt |
| Link Google Form (Caketos / Cawaketos / OSIS) | `gform` | URL form |
| Preview dokumen Google Docs | `dokumen` | URL share |
| Link unduh formulir | `unduh` | URL dokumen |
| Tanggal pemilihan (countdown) | `targetPemilihan` | format `YYYY-MM-DDTHH:MM:SS` |
| Status open rekrutmen MPK | `rekrutmen` | status, periode, kuota, deadline, link form |
| Pengurus inti (Ketua/Wakil/Sekretaris) | `struktur.pengurusInti` | nama, jabatan, kelas, foto |
| Daftar seksi & anggotanya | `struktur.seksi` | nama seksi, deskripsi, anggota |
| Daftar anggota per angkatan | `profil` | sesuai panduan di atas |
| Galeri kegiatan | `keseruan` | sesuai panduan di atas |

---

## 📝 Mengganti Link Google Form

1. Buat / buka Google Form.
2. Klik **Send** → tab **<>** (embed) → copy URL `https://docs.google.com/forms/d/e/.../viewform?embedded=true`.
3. Buka `config.js`, tempelkan ke field yang sesuai:
   ```js
   gform: {
     caketos  : 'https://docs.google.com/forms/d/e/XXXX/viewform?embedded=true',  // 🔵 Caketos
     cawaketos: 'https://docs.google.com/forms/d/e/YYYY/viewform?embedded=true',  // 🔴 Cawaketos
     osis     : 'https://docs.google.com/forms/d/e/ZZZZ/viewform?embedded=true',  // 📝 OSIS
   },
   ```
4. Pastikan akses Google Form: **Anyone with the link can respond**.
5. Refresh browser.

---

## 📨 Mengganti Email & Instagram

Email dan Instagram di kartu Sekretariat sudah **otomatis bisa diklik**:
- **Email** → membuka **Gmail** (compose ke alamat MPK) di tab baru.
- **Instagram** → membuka **profil Instagram** (otomatis ke aplikasi Instagram di HP jika terpasang, atau browser di desktop).

Untuk mengubah alamat, buka `index.html` dan **Find & Replace** (Ctrl + H):
- `mpksmksmtipadang@gmail.com` → email baru (muncul di 8 tempat)
- `mpk_smksmtipadang` → username Instagram baru (muncul di 8 tempat)

---

## 🧭 Halaman & Menu Web

Web ini terdiri dari beberapa section:
- **Beranda** — sambutan & hero
- **Tentang MPK** — profil & sejarah singkat
- **Visi & Misi**
- **Struktur Organisasi** — pengurus inti & seksi-seksi
- **Profil Anggota** — daftar anggota per angkatan (BP 20 → BP 25)
- **Program Kerja**
- **Open Rekrutmen** — pendaftaran calon anggota baru
- **Formulir Isian** — Google Form Caketos / Cawaketos / pelaporan OSIS
- **Galeri Keseruan** — dokumentasi kegiatan
- **Kontak / Sekretariat** — alamat, email, IG

Semua menu bisa diklik untuk scroll ke bagian terkait.

---

## 📱 Tampilan Responsif

Web sudah otomatis menyesuaikan ukuran layar:
- 📱 **HP kecil** (≤ 360 px): grid 2 kolom rapat
- 📱 **HP** (≤ 480 px): grid anggota 2 kolom, tombol full-width
- 📱 **HP besar / Tablet kecil** (≤ 768 px): kartu pengurus inti vertikal
- 💻 **Tablet** (≤ 1024 px): grid lebih rapat
- 🖥️ **Laptop / Desktop** (> 1024 px): tampilan penuh

Tidak perlu setting apa pun — cukup buka di perangkat masing-masing.

---

## ❓ Troubleshooting

**Foto tidak muncul (tampil inisial di latar abu-abu)?**
- Cek nama file: huruf besar/kecil & spasi **harus sama persis** dengan path di `config.js`.
- Cek lokasi folder: path harus mengikuti struktur `asset/galeri/profil/bpXX/`.
- Cek ekstensi: `.jpg` ≠ `.jpeg` ≠ `.png`. Tulis sesuai file aslinya.

**Web tiba-tiba blank putih setelah edit `config.js`?**
- Biasanya ada salah ketik:
  - **Koma `,` hilang** di akhir baris/blok
  - **Kurung `}` atau `]` tidak tertutup**
  - **Tanda kutip `'` atau `"` tidak seimbang**
- Buka browser → klik kanan → **Inspect** → tab **Console**. Pesan error muncul di sana, biasanya menunjuk baris yang salah.
- Kalau bingung, kembalikan perubahan terakhir.

**Google Form tidak muncul / "refused to connect"?**
- Pastikan URL form versi **embed** (ada `?embedded=true` di akhir).
- Pastikan akses form: **Anyone with the link**.

**Perubahan tidak terlihat?**
- Browser cache. Tekan **Ctrl + F5** (Windows/Linux) atau **Cmd + Shift + R** (Mac).

**Instagram tidak buka aplikasi?**
- Aplikasi Instagram belum terpasang di HP, atau dibuka di desktop. Akan terbuka di browser sebagai gantinya — tetap berfungsi.

**Mau ubah warna / desain?**
- Edit file `style.css`. Disarankan hanya jika sudah paham CSS dasar.

---

## 🔄 Backup & Versi

Sebelum melakukan banyak perubahan, **selalu backup** folder `mpk-website/` dulu (copy ke folder lain atau zip). Kalau terjadi error besar, tinggal kembalikan.

---

## 📞 Kontak

Untuk pertanyaan, laporan error, atau bantuan modifikasi:
- **Email:** mpksmksmtipadang@gmail.com
- **Instagram:** [@mpk_smksmtipadang](https://www.instagram.com/mpk_smksmtipadang/)
- **Sekretariat:** Jl. Ir. H. Juanda No.2, Padang Barat, Kota Padang, Sumatera Barat 25129


Jika web mengalami error atau perlu bantuan modifikasi:
- **WhatsApp:** 0831-6961-6849
- **Instagram:** [@fajribsg](https://instagram.com/fajribsg) (Fajri MPK24)

---

> 🤝 *Majelis Permusyawaratan Kelas — SMK SMTI Padang*
> *"Mengawal kinerja OSIS dengan integritas, transparansi, dan dedikasi."*
