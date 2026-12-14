// Data identitas dan profil umum Yayasan Pendidikan Islam Miftahul Hidayah.
// Semua nilai di sini dipakai oleh Navbar, Footer, TopBar, Home, Profile, dll.
// Struktur ini siap dipindahkan ke database dashboard.

// Satu sumber untuk tahun berdiri. Label "Sejak ..." ikut nilai ini.
export const FOUNDED_YEAR = 2000;

export const SITE = {
  shortName: "YASPIMIYAH",
  name: "Yayasan Pendidikan Islam Miftahul Hidayah",
  tagline: "Yayasan Pendidikan Islam",
  foundedYear: FOUNDED_YEAR,
  foundedLabel: `Sejak ${FOUNDED_YEAR}`,
  logo: "/Assets/yayasan/YPI MIFTAHUL HIDAYAH.png",
  description:
    "Yayasan Pendidikan Islam Miftahul Hidayah berkomitmen mencetak generasi muslim yang berilmu, berakhlak mulia, dan siap menghadapi tantangan zaman.",
  metaDescription: "Yayasan Pendidikan Islam Miftahul Hidayah",
};

export const HERO = {
  badge: "Lembaga Pendidikan Islam Berakreditasi Unggul",
  titleLines: [
    "Membangun Generasi Islami",
    "yang Berilmu, Berakhlak,",
    "dan Berprestasi.",
  ],
  subtitle:
    "Yayasan Pendidikan Islam Miftahul Hidayah (YASPIMIYAH) mengintegrasikan kurikulum nasional dengan pendidikan Islam untuk mencetak generasi yang berilmu, berakhlak mulia, dan berprestasi.",
  image: "/Assets/2.png",
  imageAlt: "Kegiatan peserta didik YASPIMIYAH",
  floatingBadge: `Sejak ${FOUNDED_YEAR}`,
  imageCardTitle: "Pendidikan Islam Berkualitas",
  imageCardText: "Membangun generasi Qurani, berilmu, dan berakhlak mulia.",
  primaryCta: { label: "Mengenal Yayasan", to: "/profil" },
  secondaryCta: { label: "Lihat Kegiatan", to: "/kegiatan" },
};

// Umur yayasan dihitung dari tahun berdiri, jadi tetap benar tiap tahun.
const AGE = new Date().getFullYear() - SITE.foundedYear;

export const STATS = [
  { id: 1, value: `${AGE}`, label: "Tahun Berdiri" },
  { id: 2, value: "5", label: "Unit Pendidikan" },
  { id: 3, value: "1000+", label: "Alumni" },
];

export const ABOUT = {
  eyebrow: "TENTANG YAYASAN",
  titleLines: ["Melangkah Bersama Nilai Islam", "Menuju Masa Depan Gemilang"],
  image: "/Assets/yayasan/anak-anak.jpg",
  imageAlt: "Peserta didik YASPIMIYAH",
  paragraphs: [
    "Yayasan Pendidikan Islam Miftahul Hidayah (YASPIMIYAH) hadir sebagai lembaga pendidikan Islam yang berkomitmen mencetak generasi yang unggul dalam ilmu, berakhlak mulia, serta memiliki semangat belajar sepanjang hayat.",
    "Kami mengintegrasikan pendidikan umum dan nilai-nilai Islam dalam lingkungan belajar yang nyaman, aman, dan mendukung perkembangan karakter peserta didik.",
  ],
  highlights: [
    {
      id: 1,
      title: "Pendidikan Berkualitas",
      text: "Kurikulum nasional yang dipadukan dengan nilai-nilai Islam.",
    },
    {
      id: 2,
      title: "Nilai-Nilai Islami",
      text: "Pembiasaan ibadah dan akhlak mulia dalam keseharian.",
    },
    {
      id: 3,
      title: "Guru Profesional",
      text: "Dibimbing tenaga pendidik berpengalaman dan bersertifikasi.",
    },
    {
      id: 4,
      title: "Lingkungan Nyaman",
      text: "Suasana belajar yang aman, bersih, dan ramah anak.",
    },
  ],
};

// Objek, bukan string, supaya nilainya bisa diperbarui dari Supabase.
export const VISION = {
  text: "Terwujudnya generasi yang CERDAS, CERIA, MANDIRI, dan BERAKHLAK MULIA (CERIA).",
};

export const MISSIONS = [
  "Menyelenggarakan pendidikan yang bermutu dan berorientasi pada perkembangan anak.",
  "Menciptakan pembelajaran yang aktif, kreatif, inovatif, dan menyenangkan.",
  "Menanamkan karakter mandiri, disiplin, dan tanggung jawab sejak usia dini.",
  "Membiasakan peserta didik berakhlak mulia sesuai nilai-nilai Islam.",
];

export const VALUES = [
  {
    id: 1,
    title: "Iman & Taqwa",
    text: "Menanamkan keimanan serta ketaatan kepada Allah SWT sebagai pondasi utama kehidupan.",
    icon: "heart",
  },
  {
    id: 2,
    title: "Akhlak Mulia",
    text: "Membentuk pribadi yang santun, jujur, amanah, disiplin, dan bertanggung jawab.",
    icon: "award",
  },
  {
    id: 3,
    title: "Ilmu Pengetahuan",
    text: "Mengembangkan wawasan dan keterampilan untuk menghadapi tantangan masa depan.",
    icon: "book",
  },
  {
    id: 4,
    title: "Kepedulian",
    text: "Menumbuhkan semangat saling menghargai, bekerja sama, dan peduli terhadap sesama.",
    icon: "users",
  },
  {
    id: 5,
    title: "Profesional",
    text: "Memberikan pelayanan pendidikan secara amanah, berkualitas, dan penuh tanggung jawab.",
    icon: "shield",
  },
];

export const PROFILE_INTRO = {
  image: "/Assets/2.png",
  subtitle:
    "Yayasan Pendidikan Islam Miftahul Hidayah merupakan lembaga pendidikan Islam yang berkomitmen membentuk generasi beriman, berilmu, berakhlakul karimah, serta mampu memberikan manfaat bagi agama, bangsa, dan negara.",
  stats: [
    { id: 1, value: `${AGE}`, label: "Tahun Berdiri" },
    { id: 2, value: "5", label: "Unit Pendidikan" },
    { id: 3, value: "1000+", label: "Alumni" },
  ],
};

export const HISTORY = [
  "Yayasan Pendidikan Islam Miftahul Hidayah (YASPIMIYAH) didirikan oleh para tokoh ulama dan pendidik pada tahun 2000 dengan cita-cita menghadirkan lembaga pendidikan Islam terpadu yang memadukan keunggulan madrasah dan pesantren dengan kurikulum modern.",
  "Berawal dari majelis ta'lim dan pembinaan tahfiz santri, kepercayaan masyarakat terus menguat sehingga yayasan membuka jenjang pendidikan formal: TK/Kober, Madrasah Diniyah Takmiliyah, Pondok Pesantren, SMP IT, dan SMA IT YASPIMIYAH.",
];

export const CONTACT = {
  address:
    "Kp. Cinisti RT 01/RW 07, Desa Cinisti, Kecamatan Bayongbong, Kabupaten Garut, Jawa Barat.",
  addressLabel: "Kp. Cinisti RT 01/RW 07, Kab. Garut",
  phone: "+62-856-2441-7168",
  whatsapp: "+62-856-2441-7168",
  email: "miftahulhidayathgrt@gmail.com",
  hours: "Senin - Sabtu",
  hoursDetail: "07.00 - 16.00 WIB",
  mapsUrl:
    "https://maps.google.com/?q=Kp.+Cinisti+Desa+Cinisti+Bayongbong+Garut",
  heroBadge: "HUBUNGI KAMI",
  heroTitle: "Kontak & Lokasi Yayasan",
  heroSubtitle:
    "Silakan hubungi sekretariat kami untuk pertanyaan seputar program, pendaftaran, dan kerjasama.",
  heroImage: "/Assets/1.jpeg",
  social: [
    { id: 1, label: "Facebook", href: "#", icon: "facebook" },
    { id: 2, label: "Instagram", href: "#", icon: "instagram" },
    { id: 3, label: "YouTube", href: "#", icon: "youtube" },
  ],
};

export const CTA = {
  badge: "Pendaftaran Dibuka",
  titleLines: [
    "Mari Wujudkan",
    "Generasi Islami",
    "yang Berilmu &",
    "Berakhlak Mulia",
  ],
  text: "Jadilah bagian dari keluarga besar Yayasan Pendidikan Islam Miftahul Hidayah. Bersama kami, putra-putri Anda akan tumbuh dalam lingkungan yang religius, nyaman, dan berkualitas.",
  year: "Tahun Ajaran 2026 / 2027",
  points: [
    "Pendidikan Islami Terpadu",
    "Guru Profesional & Berpengalaman",
    "Lingkungan Aman & Nyaman",
    "Fasilitas Lengkap",
  ],
  primaryCta: { label: "Daftar Sekarang", to: "/kontak" },
  secondaryCta: { label: "Hubungi Kami", to: "/kontak" },
};

export const EMIS = {
  eyebrow: "Data EMIS",
  title: "Profil Data EMIS Lembaga",
  description:
    "Data berikut merupakan hasil updating Education Management Information System (EMIS) Pondok Pesantren Miftahul Hidayah Semester Genap Tahun Pelajaran 2025/2026.",
  verified: "Data EMIS Terverifikasi",
  lastSync: "08 Mei 2026",
  institution: {
    name: "MIFTAHUL HIDAYAH",
    type: "Pondok Pesantren",
    subtitle: "Pondok Pesantren • Yayasan Pendidikan Islam Miftahul Hidayah",
    nspp: "510032050052",
    leader: "Moh Romli Mansyur, S.Pd.I",
    address: "KP. Cinisti, Desa Cinisti, Kabupaten Garut",
    library: "Belum Memiliki",
  },
  statistics: [
    { id: 1, label: "Total Santri", value: 0 },
    { id: 2, label: "Total Ustadz", value: 0 },
    { id: 3, label: "Santri Putra", value: 0 },
    { id: 4, label: "Santri Putri", value: 0 },
    { id: 5, label: "Ruang Belajar Baik", value: 0 },
    { id: 6, label: "Ruang Lain Rusak", value: 0 },
  ],
  document: {
    title: "Bukti Updating Data EMIS Semester Genap TP 2025/2026",
    label: "Lihat Dokumen EMIS",
    file: "/Assets/dokumen/BAP_2025_2026_Genap_510032050052.pdf",
  },
};

export const DONATE = {
  badge: "DONASI & INFAQ",
  title: "Mari Berbagi, Mari Peduli",
  subtitle:
    "Donasi Anda membantu biaya pendidikan, beasiswa santri, dan sarana belajar peserta didik YASPIMIYAH.",
  image: "/Assets/2.png",
  intro:
    "Yayasan Pendidikan Islam Miftahul Hidayah menerima infaq dan donasi untuk mendukung pendidikan peserta didik. Setiap donasi berapapun nilainya sangat berarti bagi kami.",
  categories: [
    { id: 1, label: "Pendidikan & Operasional", desc: "Sarana belajar dan kebutuhan harian lembaga." },
    { id: 2, label: "Beasiswa Santri Yatim & Dhuafa", desc: "Bantuan biaya bagi santri yang membutuhkan." },
    { id: 3, label: "Pembangunan & Fasilitas", desc: "Perbaikan dan pengembangan fasilitas lembaga." },
    { id: 4, label: "Lainnya", desc: "Kebutuhan lain sesuai arahan donatur." },
  ],
  presets: [10000, 25000, 50000, 100000, 250000, 500000],
    // Tiga cara berdonasi. Detail bank dan e-wallet diisi di sini bila data resminya sudah ada.
  methods: [
    {
      id: 1,
      key: "bank",
      label: "Bank",
      buttonLabel: "Kirim via Bank",
      desc: "Transfer ke rekening resmi yayasan.",
    },
    {
      id: 2,
      key: "ewallet",
      label: "E-Wallet",
      buttonLabel: "Kirim via E-Wallet",
      desc: "Bayar lewat e-wallet atau pindai kode QRIS.",
    },
    {
      id: 3,
      key: "tunai",
      label: "Tunai",
      buttonLabel: "Donasi Tunai",
      desc: "Serahkan langsung di kantor yayasan.",
    },
  ],
  // Kosong dulu. Isi dari data resmi yayasan, tampilannya langsung berubah.
  bankDetail: { bankName: "", accountNumber: "", accountHolder: "" },
  ewalletDetail: { walletName: "", accountNumber: "", accountHolder: "", qrisImage: "" },
};

export const FACILITIES = [
  {
    id: 1,
    title: "Ruang Kelas Nyaman",
    text: "Ruangan belajar yang bersih, nyaman, dan mendukung kegiatan pembelajaran aktif.",
    image: "/Assets/smp/galeri/belajarinteraktif.jpg",
  },
  {
    id: 2,
    title: "Laboratorium Komputer",
    text: "Mendukung pembelajaran teknologi dan keterampilan digital siswa.",
    image: "/Assets/sma/1.jpg",
  },
  {
    id: 3,
    title: "Perpustakaan",
    text: "Koleksi buku yang lengkap untuk menunjang literasi dan wawasan peserta didik.",
    image: "/Assets/pesantren/galeri/1.jpg",
  },
  {
    id: 4,
    title: "Musholla",
    text: "Tempat ibadah yang nyaman sebagai sarana pembinaan spiritual.",
    image: "/Assets/diniyah/1.jpg",
  },
  {
    id: 5,
    title: "Lapangan Olahraga",
    text: "Mendukung aktivitas olahraga, ekstrakurikuler, dan kegiatan siswa.",
    image: "/Assets/pesantren/galeri/2.jpg",
  },
  {
    id: 6,
    title: "Area Parkir Luas",
    text: "Area parkir yang aman dan nyaman untuk kendaraan pengunjung maupun tenaga pendidik.",
    image: "/Assets/1.jpeg",
  },
];
