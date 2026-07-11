// ============================================================
//  DATA DUSUN NGASEM BOTODAYAAN
//  Rongkop, Gunungkidul — edit file ini untuk update konten
// ============================================================

const DATA = {

  site: {
    nama:      "Padukuhan Ngasem Botodayaan",
    singkat:   "Ngasem Botodayaan",
    inisial:   "NB",
    sub:       "Rongkop, Gunungkidul",
    tagline:   "Gerbang informasi digital warga — profil dusun, layanan, produk UMKM, hingga berita & kegiatan, dalam satu genggaman.",
    alamat:    "Ngasem Botodayaan, Botodayaan, Rongkop, Gunungkidul 55883",
    telepon:   "(0274) 000-0000",
    email:     "ngasembotodayaan@gmail.com",
    jamKerja:  "Senin–Jumat, 08.00–15.00 WIB",
    wa:        "6281234567890",
    waText:    "Halo%2C%20saya%20warga%20Ngasem%20Botodayaan%20ingin%20bertanya%20tentang%20layanan%20administrasi.",
    baseUrl:   "" // kosongkan jika file lokal, atau isi domain jika sudah deploy
  },

  statistik: [
    { label: "Jiwa Penduduk", nilai: "–",    satuan: "",      ikon: "ti-users"       },
    { label: "Kepala Keluarga", nilai: "–",  satuan: "",      ikon: "ti-home"        },
    { label: "Luas Wilayah",   nilai: "–",   satuan: "ha",    ikon: "ti-map-2"       },
    { label: "Rukun Tetangga", nilai: "–",   satuan: "RT",    ikon: "ti-building-community" }
  ],

  kepala: {
    nama:     "Nama Kepala Dukuh",
    jabatan:  "Kepala Dukuh Ngasem Botodayaan",
    periode:  "2020 – 2026",
    wa:       "6281234567890",
    foto:     "https://placehold.co/120x120/2d6a4f/ffffff?text=KD",
    quote:    "Mari bergotong royong membangun Ngasem Botodayaan yang maju, mandiri, dan tetap menjunjung kearifan lokal kita.",
    sambutan: "Selamat datang di laman resmi Padukuhan Ngasem Botodayaan. Semoga laman ini dapat menjadi sarana informasi yang bermanfaat bagi seluruh warga.",
    tugas: [
      "Memimpin penyelenggaraan pemerintahan padukuhan",
      "Menjadi penghubung antara warga dan pemerintah kalurahan",
      "Memfasilitasi musyawarah dan gotong royong warga",
      "Mengkoordinasikan kegiatan pembangunan padukuhan"
    ]
  },

  profil: {
    visi:  "Terwujudnya Ngasem Botodayaan yang maju, mandiri, dan berbudaya berlandaskan gotong royong.",
    misi: [
      "Meningkatkan pelayanan administrasi yang cepat, transparan, dan ramah warga.",
      "Memperkuat ekonomi warga melalui pemberdayaan UMKM dan pertanian.",
      "Melestarikan budaya, gotong royong, dan kearifan lokal Ngasem Botodayaan.",
      "Membangun infrastruktur padukuhan yang merata dan ramah lingkungan."
    ],
    sejarah: {
      judul: "Asal-usul Ngasem Botodayaan",
      p1: "Konon nama <em>Ngasem</em> berasal dari kata dalam bahasa Jawa yang merujuk pada pohon asam yang dahulu banyak tumbuh di wilayah ini. Pohon asam menjadi <em>tetenger</em> atau penanda bagi para pendatang yang membuka lahan.",
      p2: "Seiring waktu, permukiman di sekitar pohon asam berkembang menjadi padukuhan yang dikenal sebagai Ngasem Botodayaan, bagian dari Kalurahan Botodayaan, Kapanewon Rongkop. Hingga kini, semangat gotong royong para leluhur masih dijaga warga."
    },
    geografis: {
      narasi1: "Padukuhan Ngasem Botodayaan memiliki karakteristik topografi berbukit dengan tanah berkapur khas kawasan Gunungkidul. Sebagian besar wilayah merupakan lahan pertanian tadah hujan.",
      narasi2: "Potensi sumber daya alam meliputi singkong, jagung, kacang tanah, dan peternakan kambing. Berikut batas-batas wilayah padukuhan:",
      batas: {
        utara:   "–",
        timur:   "–",
        selatan: "–",
        barat:   "–"
      },
      urlPeta: "" // isi dengan src iframe Google Maps embed
    }
  },

  struktur: {
    kepala: { jabatan: "Kepala Dukuh", nama: "Nama Kepala Dukuh", wa: "6281234567890", foto: "https://placehold.co/100x100/2d6a4f/ffffff?text=KD" },
    anggota: [
      { jabatan: "Ketua RT 01", nama: "–", wa: "" },
      { jabatan: "Ketua RT 02", nama: "–", wa: "" },
      { jabatan: "Ketua RT 03", nama: "–", wa: "" },
      { jabatan: "Ketua RT 04", nama: "–", wa: "" },
      { jabatan: "Ketua RT 05", nama: "–", wa: "" },
      { jabatan: "Ketua RT 06", nama: "–", wa: "" }
    ]
  },

  produk: [
    {
      id: 1,
      nama: "Keripik Singkong Bu Sari",
      kategori: "Makanan",
      deskripsi: "Keripik singkong renyah dengan varian original, pedas, dan balado. Diolah dari singkong pilihan hasil kebun warga Ngasem Botodayaan.",
      harga: "Rp 10.000",
      hargaSatuan: "mulai",
      foto: "https://placehold.co/400x280/e07b39/ffffff?text=Keripik+Singkong",
      penjual: "",
      wa: ""
    },
    {
      id: 2,
      nama: "Gula Jawa Tradisional",
      kategori: "Hasil Tani",
      deskripsi: "Gula jawa asli diproduksi secara tradisional dari nira kelapa pilihan, tanpa campuran bahan kimia.",
      harga: "Rp 25.000",
      hargaSatuan: "/ kg",
      foto: "https://placehold.co/400x280/d4a017/ffffff?text=Gula+Jawa",
      penjual: "",
      wa: ""
    },
    {
      id: 3,
      nama: "Kambing Ternak Warga",
      kategori: "Peternakan",
      deskripsi: "Kambing ternak warga dengan sistem kandang komunal yang terkelola baik, siap jual bobot 20–35 kg.",
      harga: "Hubungi",
      hargaSatuan: "penjual",
      foto: "https://placehold.co/400x280/2d6a4f/ffffff?text=Kambing+Ternak",
      penjual: "",
      wa: ""
    }
  ],

  berita: [
    {
      id: 1,
      judul: "Musrenbang Desa 2026: Warga Usulkan Perbaikan Jalan & Irigasi",
      label: "Pengumuman",
      tanggal: "2026-06-05",
      baca: "3 menit baca",
      ringkasan: "Musyawarah Perencanaan Pembangunan tahun anggaran 2026 menyepakati prioritas perbaikan infrastruktur padukuhan.",
      isi: "Musyawarah Perencanaan Pembangunan (Musrenbang) Padukuhan Ngasem Botodayaan tahun anggaran 2026 telah dilaksanakan. Warga mengusulkan perbaikan jalan padukuhan dan rehabilitasi saluran irigasi sebagai dua prioritas utama. Selain itu, warga juga mengusulkan penambahan lampu jalan dan perbaikan balai padukuhan.",
      foto: ""
    },
    {
      id: 2,
      judul: "Kerja Bakti Bersihkan Lingkungan Jelang Musim Hujan",
      label: "Kegiatan",
      tanggal: "2026-06-01",
      baca: "2 menit baca",
      ringkasan: "Seluruh warga bergotong royong membersihkan selokan dan lingkungan padukuhan sebagai persiapan musim hujan.",
      isi: "Warga Padukuhan Ngasem Botodayaan bergotong royong melaksanakan kerja bakti membersihkan selokan, rumput liar di pinggir jalan, dan lingkungan sekitar balai padukuhan. Kegiatan ini dilakukan sebagai langkah antisipasi menghadapi musim hujan agar tidak terjadi genangan.",
      foto: ""
    },
    {
      id: 3,
      judul: "Posyandu Balita: Pemberian Makanan Tambahan & Imunisasi",
      label: "Kegiatan",
      tanggal: "2026-05-28",
      baca: "2 menit baca",
      ringkasan: "Posyandu menggelar penimbangan, imunisasi, dan pemberian makanan tambahan bergizi untuk balita.",
      isi: "Kegiatan Posyandu rutin Padukuhan Ngasem Botodayaan berjalan lancar. Puluhan balita mendapatkan penimbangan berat badan, imunisasi, dan pemberian makanan tambahan (PMT) bergizi. Kegiatan ini dihadiri oleh bidan desa dan kader posyandu setempat.",
      foto: ""
    },
    {
      id: 4,
      judul: "Jadwal Penyaluran Bantuan Sosial Tahap II 2026",
      label: "Pengumuman",
      tanggal: "2026-05-24",
      baca: "1 menit baca",
      ringkasan: "Penyaluran bantuan sosial tahap II dijadwalkan segera. Warga penerima dimohon mempersiapkan dokumen.",
      isi: "Penyaluran bantuan sosial tahap kedua tahun 2026 akan segera dilaksanakan. Warga yang terdaftar sebagai penerima manfaat dimohon untuk mempersiapkan KTP dan Kartu Keluarga. Informasi waktu dan tempat penyaluran akan diumumkan lebih lanjut melalui ketua RT masing-masing.",
      foto: ""
    },
    {
      id: 5,
      judul: "Panen Raya, Hasil Pertanian Warga Meningkat",
      label: "Berita",
      tanggal: "2026-05-19",
      baca: "2 menit baca",
      ringkasan: "Musim panen kali ini memberikan hasil yang menggembirakan bagi petani Ngasem Botodayaan.",
      isi: "Musim panen tahun ini memberikan kabar gembira bagi para petani Padukuhan Ngasem Botodayaan. Sejumlah petani melaporkan peningkatan hasil panen singkong dan jagung dibandingkan tahun sebelumnya, berkat penggunaan bibit unggul dan pola tanam yang lebih teratur.",
      foto: ""
    }
  ],

  layanan: [
    {
      id: "kependudukan",
      judul: "Kependudukan",
      ikon: "ti-id-badge",
      deskripsi: "Surat pengantar KTP/KK, pindah domisili, dan keperluan administrasi kependudukan lainnya.",
      syarat: ["Fotokopi KTP pemohon", "Fotokopi KK", "Surat pengantar RT/RW", "Formulir permohonan (tersedia di balai)"],
      waktu: "1–3 hari kerja"
    },
    {
      id: "pengumuman",
      judul: "Pengumuman",
      ikon: "ti-speakerphone",
      deskripsi: "Pengumuman resmi dari Pemerintah Padukuhan, Kalurahan, dan Kapanewon Rongkop.",
      syarat: [],
      waktu: "—"
    },
    {
      id: "bansos",
      judul: "Bantuan Sosial",
      ikon: "ti-heart-handshake",
      deskripsi: "Informasi dan pendaftaran program bantuan sosial: PKH, BPNT, BLT, dan program lainnya.",
      syarat: ["KTP & KK asli", "Surat keterangan tidak mampu (jika perlu)", "Data pendukung lainnya"],
      waktu: "Sesuai jadwal program"
    },
    {
      id: "surat",
      judul: "Surat Keterangan",
      ikon: "ti-file-certificate",
      deskripsi: "Surat keterangan usaha, surat keterangan tidak mampu, surat domisili, dan surat lainnya.",
      syarat: ["Fotokopi KTP", "Fotokopi KK", "Surat pengantar RT"],
      waktu: "1–2 hari kerja"
    }
  ]
};
