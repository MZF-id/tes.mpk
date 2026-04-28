/* ================================================================
   MPK SMK SMTI PADANG — config.js
   ----------------------------------------------------------------
   ✦ FILE PUSAT KONFIGURASI WEBSITE ✦
   Edit file ini untuk MENAMBAH / MENGGANTI / MENGHAPUS:
     • Logo & identitas sekolah
     • Foto profil anggota MPK per angkatan (BP 20–BP 25)
     • Foto galeri "Keseruan MPK" per kegiatan
     • Link Google Form & link unduh formulir
     • Tanggal target pemilihan
   Kamu TIDAK perlu mengubah index.html lagi. Cukup taruh foto
   baru di folder `asset/...` lalu daftarkan path-nya di sini.
   ================================================================ */

'use strict';

window.SITE_CONFIG = {

  /* ──────────────── IDENTITAS & LOGO ──────────────── */
  identity: {
    schoolShort : 'MPK SMK SMTI Padang',
    schoolFull  : 'Majelis Permusyawaratan Kelas SMK SMTI Padang',
    periode     : 'Periode 2024/2025',
    address     : 'Jl. Ir. H. Juanda No.2, Padang, Sumatera Barat',
    phone       : '(0751) 705322',
    fax         : '075141924',
  },

  /* Logo navbar — ganti path bila ingin gambar lain */
  logo: {
    path : 'asset/logo/unnamed.png',
    alt  : 'Logo MPK SMK SMTI Padang',
  },

  /* ──────────────── GOOGLE FORM ────────────────
     Link Google Form yang akan ditampilkan (embed) di halaman
     "Formulir Isian". SETIAP TAB punya link sendiri-sendiri:
       • caketos   → ditampilkan saat tab "🔵 Formulir Caketos" aktif
       • cawaketos → ditampilkan saat tab "🔴 Formulir Cawaketos" aktif
       • osis      → form pelaporan kinerja OSIS (section terpisah)
     Gunakan URL versi embed, contoh:
       https://docs.google.com/forms/d/e/XXXXXXXX/viewform?embedded=true
  ─────────────────────────────────────────────────────── */
  gform: {
    /* 🔵 Link Google Form khusus CALON KETUA OSIS (Caketos) */
    caketos  : 'https://docs.google.com/forms/d/e/1FAIpQLSdExX2QzlBaCf43g7Q7exlf1BEx6f-4CuONhNrCLYakJQsmOw/viewform?usp=sharing&ouid=107140327415553313739',
    /* 🔴 Link Google Form khusus CALON WAKIL KETUA OSIS (Cawaketos) */
    cawaketos: 'https://docs.google.com/forms/d/e/1FAIpQLSfHvXOuvT9CzdVnTsoqPaiMMTXRjjyKJ6moMhZc76Rc0oTVLg/viewform?usp=publish-editor',
    /* 📝 Link Google Form pelaporan kinerja OSIS */
    osis     : '',
  },

  /* ──────────────── DOKUMEN PREVIEW ────────────────
     Tampilkan isi dokumen Google Docs / Google Drive (PDF) di kartu
     "Formulir Isian". Tempel link share Google biasa, contoh:
       • Google Docs : https://docs.google.com/document/d/XXXXX/edit
       • Google Drive: https://drive.google.com/file/d/XXXXX/view
     Pastikan akses dokumen sudah di-set "Anyone with the link · Viewer".
     Kosongkan ('') jika tidak ingin menampilkan preview dokumen.
  ─────────────────────────────────────────────────────── */
  dokumen: {
    /* 🔵 Dokumen formulir CALON KETUA OSIS */
    caketos  : 'https://docs.google.com/document/d/1h2w4EL2BtWuPAukDWfGCPfhyDt6583_6/edit?usp=drive_link&ouid=107140327415553313739&rtpof=true&sd=true',
    /* 🔴 Dokumen formulir CALON WAKIL KETUA OSIS */
    cawaketos: 'https://docs.google.com/document/d/1FBipTeYuw4o0BERt6_F98WtrNQMbbtK8/edit?usp=drive_link&ouid=107140327415553313739&rtpof=true&sd=true',
  },

  unduh: {
    caketos  : 'https://docs.google.com/document/d/1h2w4EL2BtWuPAukDWfGCPfhyDt6583_6/edit?usp=drive_link&ouid=107140327415553313739&rtpof=true&sd=true',
    cawaketos: 'https://docs.google.com/document/d/1FBipTeYuw4o0BERt6_F98WtrNQMbbtK8/edit?usp=drive_link&ouid=107140327415553313739&rtpof=true&sd=true',
  },
  targetPemilihan: '2025-10-01T08:00:00',

  /* ──────────────── OPEN REKRUTMEN MPK ────────────────
     Pendaftaran calon anggota baru MPK SMK SMTI Padang.
     - status   : 'open' (terbuka), 'soon' (segera), 'closed' (ditutup)
     - gformUrl : link Google Form pendaftaran (tombol "Daftar Sekarang")
     - periode  : teks periode kepengurusan yang dibuka
     - deadline : teks tanggal batas akhir pendaftaran
  ─────────────────────────────────────────────────────── */
  rekrutmen: {
    status   : 'SOON',  // 'OPEN', 'SOON', atau 'CLOSED'
    periode  : 'Periode 2026/2027',
    angkatan : 'BP26',
    deadline : ' - ',
    kuota    : '20 anggota',
    gformUrl : '',  // contoh: 'https://forms.gle/xxxxxxxxxxxx'
  },

  /* ──────────────── STRUKTUR ORGANISASI ────────────────
     Semua data pada halaman Struktur diatur dari sini.
     Tambah / ganti pengurus cukup ubah nama, jabatan, kelas, foto,
     atau daftar seksi di bawah tanpa mengubah index.html.
  ─────────────────────────────────────────────────────── */
  struktur: {
    periode: 'Periode 2026/2027 · BP 24 &25',
    judul: 'Susunan Pengurus Inti',
    deskripsi: 'Susunan pengurus Majelis Permusyawaratan Kelas SMK SMTI Padang periode 2026/2027.',
    pengurusInti: [
      { jabatan: 'Ketua MPK', nama: 'Siswandi Hidayat', kelas: 'BP 24', foto: 'asset/galeri/profil/bp24/Siswandi Hidayat.jpeg', utama: true },
      { jabatan: 'Wakil Ketua', nama: 'Dimas Febrido', kelas: 'BP 25', foto: 'asset/galeri/profil/bp25/Dimas Febrido.jpeg' },
      { jabatan: 'Sekretaris', nama: 'Girlsefa Qhayra Prima', kelas: 'BP 25', foto: 'asset/galeri/profil/bp25/Girlsefa Qhayra Prima.jpeg' },
    ],
    seksi: [
      {
        nama: 'Seksi Kampanye',
        deskripsi: 'Bertanggung jawab atas kampanye dan sosialisasi pemilihan OSIS',
        anggota: [
          { peran: 'Koordinator', nama: 'Nada Carissa Putri', kelas: 'BP 24', foto: 'asset/galeri/profil/bp24/Nada Carissa Putri .jpeg' },
          { peran: 'Anggota', nama: 'Aisyah Sahra Qolbi', kelas: 'BP 24', foto: 'asset/galeri/profil/bp24/Aisyah Sahra Qolbi.jpeg' },
          { peran: 'Anggota', nama: 'Muhamad Zulfajri', kelas: 'BP 24', foto: 'asset/galeri/profil/bp24/Muhamad Zulfajri.jpeg' },
          { peran: 'Anggota', nama: 'Nabil Alfajri', kelas: 'BP 25', foto: 'asset/galeri/profil/bp25/Nabil Alfajri.jpeg' },

        ],
      },
      {
        nama: 'Seksi Perekrut',
        deskripsi: 'Bertanggung jawab atas seleksi dan rekrutmen anggota OSIS & MPK',
        anggota: [
          { peran: 'Koordinator', nama: 'Aisha Zafirah Zadah', kelas: 'BP 24', foto: 'asset/galeri/profil/bp24/Aisha Zafirah Zadah.jpeg' },
          { peran: 'Anggota', nama: 'Rifhad Zhyvano', kelas: 'BP 24', foto: 'asset/galeri/profil/bp24/Rifhad Zhyvano.jpeg' },
          { peran: 'Anggota', nama: 'Arbi Aditya', kelas: 'BP 25', foto: 'asset/galeri/profil/bp25/Arbi Aditya.jpeg' },
          { peran: 'Anggota', nama: 'Nayla Putri Deandrosse', kelas: 'BP 25', foto: 'asset/galeri/profil/bp25/Nayla Putri Deandrosse.jpeg' },
        ],
      },
      {
        nama: 'Seksi Pengawas',
        deskripsi: 'Bertanggung jawab atas pengawasan kinerja OSIS dan laporan pertanggungjawaban',
        anggota: [
          { peran: 'Koordinator', nama: 'Haniffah Fajrina', kelas: 'BP 24', foto: 'asset/galeri/profil/bp24/Haniffah Fajrina.jpeg' },
          { peran: 'Anggota', nama: 'Fachri Addriansyah', kelas: 'BP 24', foto: 'asset/galeri/profil/bp24/Fachri Addriansyah.jpeg' },
          { peran: 'Anggota', nama: 'Shafira Dwi Putri', kelas: 'BP 25', foto: 'asset/galeri/profil/bp25/Shafira Dwi Putri.jpeg' },
        ],
      },
    ],
  },

  /* ──────────────── PROFIL ANGGOTA PER ANGKATAN ────────────────
     Cara menambah foto/anggota:
       1. Letakkan file foto di:  asset/galeri/profil/<bp>/Nama.jpg
       2. Tambahkan entri pada array `anggota` di angkatan terkait.
       3. Untuk mengganti foto cukup ubah `foto: '...'`.
     Field per angkatan:
       id      : 'bp20' .. 'bp25'  (HARUS unik)
       label   : ditampilkan di tab    (cth. "BP 20")
       tahun   : "Angkatan 2020"
       judul   : judul section
       deskripsi : narasi singkat
       ketua   : { nama, foto, deskripsi }   ← akan tampil di kartu featured ⭐
       anggota : [ { nama, foto, jabatan? } ] ← otomatis jadi grid
     Catatan: jabatan default = "Anggota" jika tidak diisi.
  ─────────────────────────────────────────────────────── */
  profil: [
    {
      id: 'bp20', label: 'BP 20', tahun: 'Angkatan 2020',
      judul: 'Anggota MPK BP 20',
      deskripsi: 'Generasi perintis yang mentransformasi tata kelola organisasi tradisional menuju era digitalisasi dan inovasi teknologi.',
      ketua: {
        nama: 'Maulana Ksatria Nanggroe',
        foto: 'asset/galeri/profil/bp20/Maulana Ksatria Nanggroe.jpg',
        deskripsi: 'Memimpin MPK periode angkatan 2020 dengan semangat dan dedikasi tinggi dalam mengawal kinerja OSIS SMK SMTI Padang.'
      },
      anggota: [
        { nama: 'Desy Putri Maharani',         foto: 'asset/galeri/profil/bp20/Desy Putri Maharani.jpg' },
        { nama: 'Dewi Hijrah Septhia Ningrum', foto: 'asset/galeri/profil/bp20/Dewi Hijrah Septhia Ningrum.jpg' },
        { nama: 'Jovianes Satria',             foto: 'asset/galeri/profil/bp20/Jovianes Satria.jpg' },
        { nama: 'Nayla Leo Melza',             foto: 'asset/galeri/profil/bp20/Nayla Leo Melza.jpg' },
        { nama: 'Noufal Rendi',                foto: 'asset/galeri/profil/bp20/Noufal Rendi.jpg' },
        { nama: 'Septialdo',                   foto: 'asset/galeri/profil/bp20/Septialdo.jpg' },
        { nama: 'Suci Hentha Wahyuli',         foto: 'asset/galeri/profil/bp20/Suci Hentha Wahyuli.jpg' },
      ],
    },
    {
      id: 'bp21', label: 'BP 21', tahun: 'Angkatan 2021',
      judul: 'Anggota MPK BP 21',
      deskripsi: 'Generasi penerus yang memperkuat fondasi organisasi MPK SMK SMTI Padang',
      ketua: {
        nama: 'Muhammad Arik Al-Buchory',
        foto: 'asset/galeri/profil/bp21/Muhammad Arik Al-Buchory.jpg',
        deskripsi: 'Memimpin MPK periode angkatan 2021 dengan fokus pada penguatan sistem pengawasan OSIS dan peningkatan kualitas organisasi.'
      },
      anggota: [
        { nama: 'Adam Rulian',               foto: 'asset/galeri/profil/bp21/Adam Rulian.jpg' },
        { nama: 'Marshanda Regina Putri P.', foto: 'asset/galeri/profil/bp21/Marshanda Regina Putri P..jpg' },
        { nama: 'Muhammad Iqbal',            foto: 'asset/galeri/profil/bp21/Muhammad Iqbal.jpg' },
        { nama: 'Yovita Amelya',             foto: 'asset/galeri/profil/bp21/Yovita Amelya.jpg' },
        { nama: 'Yulia Dewi Safitri',        foto: 'asset/galeri/profil/bp21/Yulia  Dewi Safitri.jpg' },
      ],
    },
    {
      id: 'bp22', label: 'BP 22', tahun: 'Angkatan 2022',
      judul: 'Anggota MPK BP 22',
      deskripsi: 'Generasi yang terus berinovasi dalam meningkatkan kinerja organisasi siswa',
      ketua: {
        nama: 'Fathurrahman Al Faraby',
        foto: 'asset/galeri/profil/bp22/Fathurrahman Al Faraby.jpg',
        deskripsi: 'Memimpin MPK periode angkatan 2022 dengan inovasi dan semangat baru dalam membangun organisasi yang lebih transparan dan akuntabel.'
      },
      anggota: [
        { nama: 'Anggie Ariani Fitria',           foto: 'asset/galeri/profil/bp22/Anggie Ariani Fitria.jpg' },
        { nama: 'Bunga Dwi Laversi',              foto: 'asset/galeri/profil/bp22/Bunga Dwi Laversi.jpg' },
        { nama: 'Elva Laylatul Aysha',            foto: 'asset/galeri/profil/bp22/Elva Laylatul Aysha.jpg' },
        { nama: 'Mohd. Haikal',                   foto: 'asset/galeri/profil/bp22/Mohd.Haikal.jpg' },
        { nama: 'Muhammad Najib Irsyad Ramadhan', foto: 'asset/galeri/profil/bp22/Muhammad Najib Irsyad Ramadhan.jpg' },
        { nama: 'Rayhan Kemal Muzakky',           foto: 'asset/galeri/profil/bp22/Rayhan Kemal Muzakky.jpg' },
        { nama: 'Sri Winanda',                    foto: 'asset/galeri/profil/bp22/Sri Winanda.jpg' },
      ],
    },
    {
      id: 'bp23', label: 'BP 23', tahun: 'Angkatan 2023',
      judul: 'Anggota MPK BP 23',
      deskripsi: 'Generasi aktif yang sedang memimpin organisasi MPK saat ini',
      ketua: {
        nama: 'Ahlan Napria',
        foto: 'asset/galeri/profil/bp23/Ahlan Napria.jpg',
        deskripsi: 'Memimpin MPK periode angkatan 2023 dengan komitmen menjadikan MPK sebagai mitra strategis OSIS dalam membangun budaya organisasi yang sehat.'
      },
      anggota: [
        { nama: 'Tengku Alief Ahmadinejat',  foto: 'asset/galeri/profil/bp23/Tengku Alief Ahmadinejat.jpg' },
        { nama: 'Kesya Alika Izzati',       foto: 'asset/galeri/profil/bp23/Keisha Alika Izzati.jpg' },
        { nama: 'Keysa Pavela Riani Putri',  foto: 'asset/galeri/profil/bp23/keysa Pavela Riani Putri.jpg' },
        { nama: 'Nazhwa Lathifa Irandti',     foto: 'asset/galeri/profil/bp23/Nazhwa Latifa Irandti.jpg' },
        { nama: 'Putri Aisyah',              foto: 'asset/galeri/profil/bp23/Putri Aisyah.jpg' },
      ],
    },
    {
      id: 'bp24', label: 'BP 24', tahun: 'Angkatan 2024',
      judul: 'Anggota MPK BP 24',
      deskripsi: 'Transformasi digital MPK SMK SMTI Padang: Inovasi generasi muda melalui pengembangan platform web resmi dan sistem pemungutan suara elektronik (E-Voting) demi mewujudkan demokrasi sekolah yang akuntabel dan modern.',
      ketua: {
        nama: 'Siswandi Hidayat',
        foto: 'asset/galeri/profil/bp24/Siswandi HIdayat.jpeg',
        deskripsi: 'Memimpin MPK periode angkatan 2024 dengan semangat kolaborasi dan keterbukaan terhadap aspirasi seluruh siswa.'
      },
      anggota: [
        { nama: 'Aisha Zafirah Zadah',  foto: 'asset/galeri/profil/bp24/Aisha Zafirah Zadah.jpeg' },
        { nama: 'Aisyah Sahra Qolbi',   foto: 'asset/galeri/profil/bp24/Aisyah Sahra Qolbi.jpeg' },
        { nama: 'Fachri Addriansyah',   foto: 'asset/galeri/profil/bp24/Fachri Addriansyah.jpeg' },
        { nama: 'Haniffah Fajrina',     foto: 'asset/galeri/profil/bp24/Haniffah Fajrina.jpeg' },
        { nama: 'Nada Carissa Putri',   foto: 'asset/galeri/profil/bp24/Nada Carissa Putri .jpeg' },
        { nama: 'Rifhad Zhyvano',       foto: 'asset/galeri/profil/bp24/Rifhad Zhyvano.jpeg' },
        { nama: 'Muhamad Zulfajri',     foto: 'asset/galeri/profil/bp24/Muhamad Zulfajri.jpeg' },
      ],
    },
    {
      id: 'bp25', label: 'BP 25', tahun: 'Angkatan 2025',
      judul: 'Anggota MPK BP 25',
      deskripsi: 'Generasi terbaru yang siap melanjutkan estafet kepemimpinan MPK',
      ketua: {
        nama: 'Dimas Febrido',
        foto: 'asset/galeri/profil/bp25/Dimas Febrido.jpeg',
        deskripsi: 'Memimpin MPK periode angkatan 2025 dengan visi melanjutkan tradisi kepemimpinan MPK yang amanah dan profesional.'
      },
      anggota: [
        { nama: 'Arbi Aditya',           foto: 'asset/galeri/profil/bp25/Arbi Aditya.jpeg' },
        { nama: 'Nabil Alfajri',         foto: 'asset/galeri/profil/bp25/Nabil Alfajri.jpeg' },
        { nama: 'Girlsefa Qhayra Prima', foto: 'asset/galeri/profil/bp25/Girlsefa Qhayra Prima.jpeg' },
        { nama: 'Nayla Putri Deandrosse',foto: 'asset/galeri/profil/bp25/Nayla Putri Deandrosse.jpeg' },
        { nama: 'Shafira Dwi Putri',     foto: 'asset/galeri/profil/bp25/Shafira Dwi Putri.jpeg' },
      ],
    },
    {
      id: 'bp26', label: 'BP 26', tahun: 'Angkatan 2026',
      judul: 'Anggota MPK BP 26',
      deskripsi: 'Generasi terbaru yang siap menlanjutkan MPK SMK SMTI Padang',
      ketua: {
        nama: 'Next Generation',
        foto: '',
        deskripsi: 'Generasi terbaru yang siap melanjutkan MPK SMK SMTI Padang.'
      },
      anggota: [
        { nama: 'Next Generation',foto: '' },
        { nama: 'Next Generation',foto: '' },
        { nama: 'Next Generation',foto: '' },
        { nama: 'Next Generation',foto: '' },
        { nama: 'Next Generation',foto: '' },
      ],
    },
  ],

  /* ──────────────── KESERUAN MPK (GALERI KEGIATAN) ────────────────
     Cara menambah foto kegiatan:
       1. Letakkan foto di: asset/galeri/keseruan/<Nama Kegiatan>/1.jpg, 2.jpg, ...
       2. Tambahkan blok kegiatan di array di bawah.
       3. Setiap blok punya array `foto` — tinggal tambah/kurangi entri.
     Field per blok:
       judul : nama kegiatan / sub-section
       periode : tampilan sisi kanan (cth. "2024/2025")
       variant : 'v1' | 'v2' | 'v3' | 'v4'  (warna placeholder bila foto kosong)
       foto : [ { src, label } ]
  ──────────────────────────────────────────────────── */
  keseruan: [
    {
      judul: 'Seleksi Calon Ketua dan Wakil Ketua OSIS',
      /*periode: '2024/2025',*/
      variant: 'v1',
      foto: [
        { src: 'asset/galeri/keseruan/Seleksi Calon Ketua dan Wakil Ketua OSIS/1.jpg', label: 'Seleksi 1' },
        { src: 'asset/galeri/keseruan/Seleksi Calon Ketua dan Wakil Ketua OSIS/2.jpg', label: 'Seleksi 2' },
        { src: 'asset/galeri/keseruan/Seleksi Calon Ketua dan Wakil Ketua OSIS/3.jpg', label: 'Seleksi 3' },
        { src: 'asset/galeri/keseruan/Seleksi Calon Ketua dan Wakil Ketua OSIS/4.jpg', label: 'Seleksi 4' },
        { src: 'asset/galeri/keseruan/Seleksi Calon Ketua dan Wakil Ketua OSIS/5.jpg', label: 'Seleksi 5' },
        { src: 'asset/galeri/keseruan/Seleksi Calon Ketua dan Wakil Ketua OSIS/6.jpg', label: 'Seleksi 6' },
        { src: 'asset/galeri/keseruan/Seleksi Calon Ketua dan Wakil Ketua OSIS/7.jpg', label: 'Seleksi 7' },
        { src: 'asset/galeri/keseruan/Seleksi Calon Ketua dan Wakil Ketua OSIS/8.jpg', label: 'Seleksi 8' },
      ],
    },
    {
      judul: 'Kampanye Calon Ketua dan Wakil Ketua OSIS',
      /*periode: '2024/2025',*/
      variant: 'v2',
      foto: [
        { src: 'asset/galeri/keseruan/Kampanye Calon Ketua dan Wakil Ketua OSIS/1.jpg', label: 'Kampanye 1' },
        { src: 'asset/galeri/keseruan/Kampanye Calon Ketua dan Wakil Ketua OSIS/2.jpg', label: 'Kampanye 2' },
        { src: 'asset/galeri/keseruan/Kampanye Calon Ketua dan Wakil Ketua OSIS/3.jpg', label: 'Kampanye 3' },
        { src: 'asset/galeri/keseruan/Kampanye Calon Ketua dan Wakil Ketua OSIS/4.jpg', label: 'Kampanye 4' },
        { src: 'asset/galeri/keseruan/Kampanye Calon Ketua dan Wakil Ketua OSIS/5.jpg', label: 'Kampanye 5' },
        { src: 'asset/galeri/keseruan/Kampanye Calon Ketua dan Wakil Ketua OSIS/6.jpg', label: 'Kampanye 6' },
        { src: 'asset/galeri/keseruan/Kampanye Calon Ketua dan Wakil Ketua OSIS/7.jpg', label: 'Kampanye 7' },
        { src: 'asset/galeri/keseruan/Kampanye Calon Ketua dan Wakil Ketua OSIS/8.jpg', label: 'Kampanye 8' },
      ],
    },
    {
      judul: 'Debat dan Pemilihan Calon Ketua dan Wakil Ketua OSIS',
      /*periode: '2024/2025',*/
      variant: 'v3',
      foto: [
        { src: 'asset/galeri/keseruan/Debat Dan Pemilihan Calon Ketua dan Wakil Ketua OSIS/1.jpg', label: 'Debat 1' },
        { src: 'asset/galeri/keseruan/Debat Dan Pemilihan Calon Ketua dan Wakil Ketua OSIS/2.jpg', label: 'Debat 2' },
        { src: 'asset/galeri/keseruan/Debat Dan Pemilihan Calon Ketua dan Wakil Ketua OSIS/3.jpg', label: 'Debat 3' },
        { src: 'asset/galeri/keseruan/Debat Dan Pemilihan Calon Ketua dan Wakil Ketua OSIS/4.jpg', label: 'Debat 4' },
        { src: 'asset/galeri/keseruan/Debat Dan Pemilihan Calon Ketua dan Wakil Ketua OSIS/5.jpg', label: 'Debat 5' },
        { src: 'asset/galeri/keseruan/Debat Dan Pemilihan Calon Ketua dan Wakil Ketua OSIS/6.jpg', label: 'Debat 6' },
        { src: 'asset/galeri/keseruan/Debat Dan Pemilihan Calon Ketua dan Wakil Ketua OSIS/7.jpg', label: 'Debat 7' },
        { src: 'asset/galeri/keseruan/Debat Dan Pemilihan Calon Ketua dan Wakil Ketua OSIS/8.jpg', label: 'Debat 8' },
      ],
    },
    {
      judul: 'Perhitungan Suara Calon Ketua dan Wakil Ketua OSIS',
      /*periode: '2024/2025',*/
      variant: 'v4',
      foto: [
        { src: 'asset/galeri/keseruan/Perhitungan Suara Calon Ketua dan Wakil Ketua OSIS/1.jpg', label: 'Perhitungan 1' },
        { src: 'asset/galeri/keseruan/Perhitungan Suara Calon Ketua dan Wakil Ketua OSIS/2.jpg', label: 'Perhitungan 2' },
        { src: 'asset/galeri/keseruan/Perhitungan Suara Calon Ketua dan Wakil Ketua OSIS/3.jpg', label: 'Perhitungan 3' },
        { src: 'asset/galeri/keseruan/Perhitungan Suara Calon Ketua dan Wakil Ketua OSIS/4.jpg', label: 'Perhitungan 4' },
        { src: 'asset/galeri/keseruan/Perhitungan Suara Calon Ketua dan Wakil Ketua OSIS/5.jpg', label: 'Perhitungan 5' },
        { src: 'asset/galeri/keseruan/Perhitungan Suara Calon Ketua dan Wakil Ketua OSIS/6.jpg', label: 'Perhitungan 6' },
        { src: 'asset/galeri/keseruan/Perhitungan Suara Calon Ketua dan Wakil Ketua OSIS/7.jpg', label: 'Perhitungan 7' },
        { src: 'asset/galeri/keseruan/Perhitungan Suara Calon Ketua dan Wakil Ketua OSIS/8.jpg', label: 'Perhitungan 8' },
      ],
    },
    {
      judul: 'Pelantikan Kepengurusan Baru Anggota MPK',
      /*periode: '2024/2025',*/
      variant: 'v1',
      foto: [
        { src: 'asset/galeri/keseruan/Pelantikan Kepengurusan Baru Anggota MPK/1.jpg', label: 'Pelantikan 1' },
        { src: 'asset/galeri/keseruan/Pelantikan Kepengurusan Baru Anggota MPK/2.jpg', label: 'Pelantikan 2' },
        { src: 'asset/galeri/keseruan/Pelantikan Kepengurusan Baru Anggota MPK/3.jpg', label: 'Pelantikan 3' },
        { src: 'asset/galeri/keseruan/Pelantikan Kepengurusan Baru Anggota MPK/4.jpg', label: 'Pelantikan 4' },
        { src: 'asset/galeri/keseruan/Pelantikan Kepengurusan Baru Anggota MPK/5.jpg', label: 'Pelantikan 5' },
        { src: 'asset/galeri/keseruan/Pelantikan Kepengurusan Baru Anggota MPK/6.jpg', label: 'Pelantikan 6' },
        { src: 'asset/galeri/keseruan/Pelantikan Kepengurusan Baru Anggota MPK/7.jpg', label: 'Pelantikan 7' },
        { src: 'asset/galeri/keseruan/Pelantikan Kepengurusan Baru Anggota MPK/8.jpg', label: 'Pelantikan 8' },
      ],
    },
   {
      judul: 'Rapat Pleno',
      /*periode: '2024/2025',*/
      variant: 'v2',
      foto: [
        { src: 'asset/galeri/keseruan/Acara Makan Bersama 3 Angkatan/1.jpg', label: 'Makan Bersama 1' },
        { src: 'asset/galeri/keseruan/Acara Makan Bersama 3 Angkatan/2.jpg', label: 'Makan Bersama 2' },
        { src: 'asset/galeri/keseruan/Acara Makan Bersama 3 Angkatan/3.jpg', label: 'Makan Bersama 3' },
        { src: 'asset/galeri/keseruan/Acara Makan Bersama 3 Angkatan/4.jpg', label: 'Makan Bersama 4' },
      ],
    },
    {
      judul: 'Acara Makan Bersama 3 Angkatan',
      /*periode: '2024/2025',*/
      variant: 'v2',
      foto: [
        { src: 'asset/galeri/keseruan/Acara Makan Bersama 3 Angkatan/1.jpg', label: 'Makan Bersama 1' },
        { src: 'asset/galeri/keseruan/Acara Makan Bersama 3 Angkatan/2.jpg', label: 'Makan Bersama 2' },
        { src: 'asset/galeri/keseruan/Acara Makan Bersama 3 Angkatan/3.jpg', label: 'Makan Bersama 3' },
        { src: 'asset/galeri/keseruan/Acara Makan Bersama 3 Angkatan/4.jpg', label: 'Makan Bersama 4' },
      ],
    }
  ],
};
