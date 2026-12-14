// Data lengkap 5 unit pendidikan YASPIMIYAH.
// Dipakai oleh halaman Unit, Profile, Footer, dan siap dipindahkan ke database.

export const UNITS = [
  {
    id: 1,
    slug: "pondok-pesantren",
    name: "Pondok Pesantren Miftahul Hidayah",
    shortName: "Ponpes Miftahul Hidayah",
    level: "Pondok Pesantren",
    logo: "/Assets/pesantren/logo.png",
    heroImage: "/Assets/pesantren/1.jpg",
    tagline: "Pondok Pesantren",
    description:
      "Pondok Pesantren Miftahul Hidayah merupakan lembaga pendidikan Islam yang membina santri agar memiliki aqidah yang kokoh, akhlak mulia, hafalan Al-Qur'an, serta wawasan ilmu agama dan ilmu pengetahuan sebagai bekal menghadapi kehidupan.",
    features: [
      "Program Tahfidz Muttun dengan hafalan dan murojaah setiap hari bersama pembimbing.",
      "Pembinaan Akhlak Islami berdasarkan Al-Qur'an dan Sunnah.",
      "Asrama Nyaman dengan lingkungan islami yang aman, nyaman, dan disiplin.",
    ],
    stats: [
      { id: 1, value: "100+", label: "Santri" },
      { id: 2, value: "24 Jam", label: "Pembinaan" },
      { id: 3, value: "Iman • Ilmu • Amal", label: "Pendidikan Islam Terpadu" },
    ],
    students: 100,
    programLabel: "Tahfidz Muttun",
    programsTitle: "Pendidikan Berkualitas Berlandaskan Nilai Islam",
    programsText:
      "Berbagai program unggulan dirancang untuk membentuk santri yang beriman, berilmu, berakhlak mulia, dan siap menghadapi tantangan zaman.",
    programs: [
      {
        id: 1,
        title: "Tahfidz Muttun",
        text: "Program hafalan kitab jurumiyah, kaelani dan alfiyah yang dibimbing langsung oleh para ustadz dengan metode murojaah yang terstruktur.",
      },
      {
        id: 2,
        title: "Kajian Kitab Kuning",
        text: "Pembelajaran kitab-kitab klasik sebagai bekal memahami ilmu agama secara mendalam.",
      },
      {
        id: 3,
        title: "Public Speaking",
        text: "Melatih santri agar percaya diri dalam berdakwah, berpidato, dan menyampaikan ilmu di tengah masyarakat.",
      },
      {
        id: 4,
        title: "Leadership",
        text: "Membentuk jiwa kepemimpinan, tanggung jawab, dan kemampuan bekerja sama melalui berbagai kegiatan organisasi santri.",
      },
    ],
    leader: {
      name: "K.M Romli Mansyur, S.Pd.I",
      role: "Pimpinan Pondok Pesantren",
      photo: "/Assets/yayasan/zahro 4r DSCF4896.JPG.jpeg",
    },
    speech: {
      title: "Membangun Generasi Berilmu, Berakhlak, dan Bertakwa",
      lead: "Pendidikan terbaik adalah yang mampu melahirkan insan beriman, berilmu, dan bermanfaat bagi umat.",
      paragraphs: [
        "Segala puji bagi Allah SWT atas limpahan rahmat-Nya. Pondok Pesantren Miftahul Hidayah hadir sebagai lembaga pendidikan Islam yang berkomitmen membina generasi muslim agar memiliki aqidah yang kokoh, akhlak yang mulia, serta ilmu yang bermanfaat.",
        "Melalui pembelajaran Al-Qur'an, kajian kitab, pendidikan formal, dan pembinaan karakter, kami berharap setiap santri tumbuh menjadi pribadi yang siap mengabdi kepada agama, bangsa, dan masyarakat.",
      ],
    },
    profile: {
      title: "Informasi Pondok Pesantren Miftahul Hidayah",
      subtitle:
        "Informasi resmi mengenai identitas dan legalitas Pondok Pesantren Miftahul Hidayah di bawah naungan Yayasan Pendidikan Islam Miftahul Hidayah.",
      items: [
        { label: "Nama Lembaga", value: "MIFTAHUL HIDAYAH" },
        { label: "Jenis Lembaga", value: "Pondok Pesantren" },
        { label: "NSPP", value: "510032050052" },
        { label: "Mudir / Pimpinan", value: "Moh Romli Mansyur, S.Pd.I" },
        {
          label: "Alamat",
          value: "KP. Cinisti, Desa Cinisti, Kabupaten Garut",
        },
      ],
    },
    curriculum: null,
  },
  {
    id: 2,
    slug: "tk-kober",
    name: "TK Kober YASPIMIYAH",
    shortName: "TK Kober YASPIMIYAH",
    level: "Pendidikan Anak Usia Dini",
    logo: "/Assets/tk-kober/TK YASPIMIYAH.png",
    heroImage: "/Assets/tk-kober/2.jpeg",
    tagline: "TK KOBER YASPIMIYAH",
    description:
      "Tempat terbaik bagi putra-putri Anda untuk tumbuh menjadi anak yang berakhlak mulia, kreatif, percaya diri, mandiri, serta mencintai Al-Qur'an melalui proses belajar yang menyenangkan.",
    features: [
      "Belajar Sambil Bermain dengan metode yang aktif dan menyenangkan.",
      "Pendidikan Karakter Islami untuk membentuk akhlak mulia sejak usia dini.",
      "Kreativitas Anak melalui pengembangan bakat, seni, dan motorik.",
    ],
    stats: [
      { id: 1, value: "120+", label: "Peserta Didik" },
      { id: 2, value: "12", label: "Guru" },
      { id: 3, value: "15+", label: "Kegiatan Edukatif" },
    ],
    students: 120,
    programLabel: "Tahfidz • Calistung • Seni & Kreativitas",
    programsTitle: "Karakteristik Pembelajaran",
    programsText:
      "Kami menerapkan pembelajaran yang menyenangkan, berpusat pada anak, serta membangun karakter Islami untuk mengembangkan seluruh potensi peserta didik.",
    programs: [
      {
        id: 1,
        title: "Nilai Islami",
        text: "Membiasakan anak menerapkan nilai-nilai Islam, beribadah, dan berakhlak mulia dalam kehidupan sehari-hari.",
      },
      {
        id: 2,
        title: "Belajar Sambil Bermain",
        text: "Proses belajar dikemas secara kreatif melalui permainan agar anak lebih aktif, antusias, dan menyenangkan.",
      },
      {
        id: 3,
        title: "Model Sentra",
        text: "Kegiatan belajar dilakukan melalui berbagai sentra untuk mengembangkan seluruh aspek perkembangan anak.",
      },
      {
        id: 4,
        title: "Pendekatan Saintifik",
        text: "Anak diajak mengamati, mencoba, bertanya, dan menyimpulkan melalui pengalaman nyata.",
      },
    ],
    leader: {
      name: "Ai Alwah Syamsiah, S.Pd",
      role: "Kepala Sekolah TK Kober YASPIMIYAH",
      photo: "/Assets/yayasan/Guru/alwah-syamsiyah.jpeg",
    },
    speech: null,
    profile: {
      title: "Informasi TK YASPIMIYAH",
      subtitle:
        "Informasi resmi mengenai identitas dan legalitas TK YASPIMIYAH di bawah naungan Yayasan Pendidikan Islam Miftahul Hidayah.",
      items: [
        { label: "NPSN", value: "20260339" },
        { label: "Akreditasi", value: "B" },
        { label: "Status", value: "Swasta" },
        { label: "Bentuk Pendidikan", value: "TK" },
        { label: "Status Kepemilikan", value: "Yayasan" },
        { label: "Kepala Sekolah", value: "Ai Alwah Syamsiah, S.Pd" },
        { label: "SK Operasional", value: "421.1/1050-DISDIK" },
        { label: "Tanggal SK", value: "2 Maret 2006" },
        {
          label: "Alamat",
          value:
            "Kp. Cinisti RT 01/RW 07, Desa Bayongbong, Kecamatan Bayongbong, Kabupaten Garut, Jawa Barat.",
        },
      ],
    },
    curriculum: {
      title: "Kurikulum Tingkat Satuan Pendidikan",
      subtitle: "KTSP",
      text: "Kurikulum Tingkat Satuan Pendidikan (KTSP) merupakan pedoman penyelenggaraan kegiatan pembelajaran di TK YASPIMIYAH dalam mengembangkan potensi peserta didik secara optimal, kreatif, berkarakter Islami, serta siap menghadapi jenjang pendidikan berikutnya.",
      file: "/Assets/tk-kober/ktsp.png",
      downloadLabel: "Download PDF",
    },
    extra: {
      title: "Muatan Lokal",
      text: "Muatan lokal menjadi bagian penting dalam pembelajaran untuk mengenalkan budaya daerah serta menumbuhkan kepedulian terhadap lingkungan sejak usia dini.",
      items: [
        {
          id: 1,
          title: "Bahasa Sunda",
          text: "Peserta didik dibiasakan mencintai budaya Sunda melalui Poe Nyunda setiap hari Rabu dengan menggunakan bahasa Sunda, mengenakan pakaian adat seperti kebaya dan pangsi, serta memainkan kaulinan barudak (permainan tradisional Sunda).",
          tags: ["Bahasa Sunda", "Kebaya & Pangsi", "Kaulinan Barudak"],
        },
        {
          id: 2,
          title: "Pendidikan Lingkungan Hidup",
          text: "Anak diajak mengenal pentingnya menjaga kebersihan, merawat tanaman, membuang sampah pada tempatnya, serta mencintai alam melalui kegiatan belajar yang menyenangkan dan penuh praktik.",
          tags: ["Peduli Alam", "Kebersihan", "Cinta Lingkungan"],
        },
      ],
      extracurricular: [
        "Melukis",
        "Tari",
        "Komputer Kids",
        "Bahasa Inggris",
        "Renang",
        "Outbound",
      ],
      assessments: [
        "Observasi kegiatan harian",
        "Checklist capaian perkembangan",
        "Catatan anekdot guru",
        "Dokumentasi hasil karya anak",
        "Laporan perkembangan kepada orang tua",
      ],
    },
  },
  {
    id: 3,
    slug: "mdt-miftahul-hidayah",
    name: "MDT Miftahul Hidayah",
    shortName: "MDT Miftahul Hidayah",
    level: "Madrasah Diniyah Takmiliyah",
    logo: "/Assets/diniyah/MDTA MIFTAHUL HIDAYAH CINISTI.png",
    heroImage: "/Assets/diniyah/1.jpg",
    tagline: "MDT MIFTAHUL HIDAYAH",
    description:
      "Membentuk generasi muslim yang berakhlakul karimah, mencintai Al-Qur'an, memahami ilmu agama, serta mengamalkan nilai-nilai Islam dalam kehidupan sehari-hari.",
    features: [
      "Tahsin & Tahfidz Al-Qur'an: membiasakan membaca dan menghafal Al-Qur'an.",
      "Ilmu Keislaman: Fiqih, Aqidah, Akhlak, Hadits & Bahasa Arab.",
      "Pembinaan Akhlak Islami: membiasakan adab dan ibadah sejak dini.",
    ],
    stats: [
      { id: 1, value: "180+", label: "Santri" },
      { id: 2, value: "15", label: "Ustadz/Ustadzah" },
      { id: 3, value: "12+", label: "Tahun Mengabdi" },
    ],
    students: 79,
    programLabel: "Tahfidz • Tahsin • Fiqih • Akhlak",
    programsTitle: "Program Pendidikan Madrasah",
    programsText:
      "Pembelajaran keislaman yang membina akhlak, hafalan Al-Qur'an, dan praktik ibadah santri setiap hari.",
    programs: [
      {
        id: 1,
        title: "Tahsin & Tahfidz",
        text: "Membiasakan membaca dan menghafal Al-Qur'an dengan bimbingan ustadz dan ustadzah.",
      },
      {
        id: 2,
        title: "Ilmu Keislaman",
        text: "Fiqih, Aqidah, Akhlak, Hadits, dan Bahasa Arab.",
      },
      {
        id: 3,
        title: "Pembinaan Akhlak Islami",
        text: "Membiasakan adab dan ibadah sejak dini.",
      },
    ],
    leader: {
      name: "Neng Siti Khotimah Jahroh, S.Pd.",
      role: "Mudir / Pimpinan MDT Miftahul Hidayah",
      photo: "/Assets/yayasan/Guru/siti-khotimah-zahroh.jpeg",
    },
    speech: null,
    profile: {
      title: "Informasi MDT Miftahul Hidayah",
      subtitle:
        "Madrasah Diniyah Takmiliyah di bawah naungan Yayasan Pendidikan Islam Miftahul Hidayah yang berkomitmen membentuk generasi muslim yang berilmu, beriman, dan berakhlakul karimah.",
      items: [
        { label: "NSPP", value: "311232050100" },
        { label: "Jenis Lembaga", value: "Madrasah Diniyah" },
        {
          label: "Mudir / Pimpinan",
          value: "Neng Siti Khotimah Jahroh, S.Pd.",
        },
        { label: "Total Santri", value: "79 Orang" },
        { label: "Santri Putra", value: "38 Orang" },
        { label: "Santri Putri", value: "41 Orang" },
        { label: "Ustadz", value: "2 Orang" },
        { label: "Ustadzah", value: "3 Orang" },
        { label: "Rombel", value: "6 Rombel" },
        {
          label: "Alamat",
          value:
            "KP. Cinisti RT 01/RW 07, Desa Cinisti, Kecamatan Bayongbong, Kabupaten Garut, Jawa Barat.",
        },
      ],
    },
    curriculum: null,
    emis: {
      label: "EMIS 2025/2026",
      stats: [
        { id: 1, value: "79", label: "Total Santri" },
        { id: 2, value: "5", label: "Ustadz/Ustadzah" },
        { id: 3, value: "6", label: "Rombel" },
      ],
      note: "Data lembaga telah diperbarui pada sistem EMIS Semester Genap Tahun Pelajaran 2025/2026.",
      file: "/Assets/dokumen/BAP_2025_2026_Genap_510032050052.pdf",
    },
  },
  {
    id: 4,
    slug: "smp-it-yaspimiyah",
    name: "SMP IT YASPIMIYAH",
    shortName: "SMP IT YASPIMIYAH",
    level: "Sekolah Menengah Pertama",
    logo: "/Assets/smp/SMP IT YASIMIYAH.png",
    heroImage: "/Assets/smp/1.jpg",
    tagline: "SMP IT YASPIMIYAH",
    description:
      "Membangun generasi muslim yang unggul dalam ilmu pengetahuan, berkarakter Qurani, berprestasi, serta siap menghadapi tantangan masa depan melalui pendidikan Islam yang berkualitas.",
    features: [
      "Kurikulum Terpadu: Nasional & Pendidikan Islam.",
      "Prestasi Akademik: aktif mengikuti kompetisi.",
      "Guru Berpengalaman: profesional & inspiratif.",
    ],
    stats: [
      { id: 1, value: "250+", label: "Siswa" },
      { id: 2, value: "25", label: "Guru" },
      { id: 3, value: "35+", label: "Prestasi" },
    ],
    students: 250,
    programLabel: "Tahfidz • English Class • IT Class",
    programsTitle: "Program Unggulan SMP IT",
    programsText:
      "Pembelajaran akademik dan pembinaan karakter Islami yang mempersiapkan siswa berdaya saing.",
    programs: [
      {
        id: 1,
        title: "Tahfidz Al-Qur'an",
        text: "Program hafalan Al-Qur'an dengan bimbingan guru tahfidz.",
      },
      {
        id: 2,
        title: "English Class",
        text: "Pembiasaan bahasa Inggris melalui percakapan dan kegiatan kelas.",
      },
      {
        id: 3,
        title: "IT Class",
        text: "Pembelajaran teknologi informasi untuk keterampilan digital siswa.",
      },
    ],
    leader: {
      name: "Siti Ikrimah Nurul Alpiyah, S.Pd",
      role: "Kepala Sekolah SMP IT YASPIMIYAH",
      photo: "/Assets/yayasan/Guru/.jpeg",
    },
    speech: null,
    profile: {
      title: "Informasi SMP IT YASPIMIYAH",
      subtitle:
        "Informasi resmi mengenai identitas dan legalitas SMP IT YASPIMIYAH di bawah naungan Yayasan Pendidikan Islam Miftahul Hidayah.",
      items: [
        { label: "NPSN", value: "69786618" },
        { label: "Bentuk Pendidikan", value: "SMP" },
        { label: "Status Sekolah", value: "Swasta" },
        { label: "Status Kepemilikan", value: "Yayasan" },
        { label: "Kepala Sekolah", value: "Siti Ikrimah Nurul Alpiyah, S.Pd" },
        { label: "SK Izin Operasional", value: "425.11/3659-DISDIK" },
        { label: "Tanggal SK", value: "06 November 2013" },
        {
          label: "Alamat",
          value:
            "Kp. Cinisti RT 01/RW 07, Desa Cinisti, Kecamatan Bayongbong, Kabupaten Garut, Jawa Barat.",
        },
        { label: "Dusun", value: "Cinisti" },
        { label: "RT / RW", value: "01 / 07" },
      ],
    },
    curriculum: null,
  },
  {
    id: 5,
    slug: "sma-it-yaspimiyah",
    name: "SMA IT YASPIMIYAH",
    shortName: "SMA IT YASPIMIYAH",
    level: "Sekolah Menengah Atas",
    logo: "/Assets/sma/SMA IT YASPIMIYAH.png",
    heroImage: "/Assets/sma/1.jpg",
    tagline: "SMA IT YASPIMIYAH",
    description:
      "Mempersiapkan generasi muslim yang beriman, berprestasi, berwawasan global, serta siap melanjutkan pendidikan ke perguruan tinggi maupun menjadi pemimpin masa depan yang berakhlakul karimah.",
    features: [
      "Kurikulum Nasional & Islam: membentuk lulusan berilmu dan berakhlak.",
      "Pembelajaran Berbasis Sains & Teknologi: mengembangkan kreativitas dan inovasi siswa.",
      "Persiapan Kuliah & Karier: bimbingan akademik dan pengembangan karakter.",
    ],
    stats: [
      { id: 1, value: "320+", label: "Siswa" },
      { id: 2, value: "32", label: "Guru" },
      { id: 3, value: "50+", label: "Prestasi" },
    ],
    students: 320,
    programLabel: "Tahfidz • English Club • Digital Class",
    programsTitle: "Program Unggulan SMA IT",
    programsText:
      "Pembelajaran sains dan teknologi yang berlandaskan nilai Islam untuk menyiapkan lulusan siap kuliah dan berkarya.",
    programs: [
      {
        id: 1,
        title: "Tahfidz Al-Qur'an",
        text: "Pembinaan hafalan Al-Qur'an berkelanjutan.",
      },
      {
        id: 2,
        title: "English Club",
        text: "Pengembangan kemampuan bahasa Inggris siswa.",
      },
      {
        id: 3,
        title: "Digital Class",
        text: "Pembelajaran berbasis teknologi digital.",
      },
    ],
    leader: {
      name: "Muhammad Aji Ismail Buchori",
      role: "Kepala Sekolah SMA IT YASPIMIYAH",
      photo: "/Assets/yayasan/Guru/Aji-Ismail-Buchary.jpeg",
    },
    speech: null,
    profile: {
      title: "Informasi SMA IT YASPIMIYAH",
      subtitle:
        "Informasi resmi mengenai identitas dan legalitas SMA IT YASPIMIYAH di bawah naungan Yayasan Pendidikan Islam Miftahul Hidayah.",
      items: [
        { label: "NPSN", value: "70048201" },
        { label: "Bentuk Pendidikan", value: "SMA" },
        { label: "Status Sekolah", value: "Swasta" },
        { label: "Status Kepemilikan", value: "Yayasan" },
        { label: "Kepala Sekolah", value: "Muhammad Aji Ismail Buchori" },
        { label: "SK Izin Operasional", value: "15/011050/DPMPTSP/V/2024" },
        { label: "Tanggal SK", value: "27 Mei 2024" },
        {
          label: "Alamat",
          value:
            "Kp. Cinisti RT. 01/RW. 07, Desa Cinisti, Kecamatan Bayongbong, Kabupaten Garut, Jawa Barat.",
        },
        { label: "Nama Dusun", value: "Cinisti" },
        { label: "RT / RW", value: "01 / 07" },
      ],
    },
    curriculum: null,
  },
];

export function getUnitBySlug(slug) {
  return UNITS.find((unit) => unit.slug === slug);
}
