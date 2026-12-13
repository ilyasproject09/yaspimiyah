// Data pimpinan dan tenaga pendidik YASPIMIYAH.

export const FOUNDATION_LEADER = {
  name: "K.M Romli Mansyur, S.Pd.I",
  role: "Pemegang Yayasan & Pimpinan Pondok Pesantren",
  photo: "/Assets/yayasan/zahro%204r%20DSCF4896.JPG.jpeg",
  quote:
    "Pendidikan adalah investasi terbaik untuk membangun generasi yang berilmu, beriman, dan berakhlak mulia.",
};

export const FOUNDATION_STRUCTURE = [
  {
    id: 1,
    name: "K.M Romli Mansyur, S.Pd.I",
    role: "Pemegang Yayasan",
    level: "leader",
    description:
      "Pendiri dan pengarah visi keislaman yayasan serta pemangku kebijakan strategis.",
    photo: "/Assets/yayasan/zahro%204r%20DSCF4896.JPG.jpeg",
  },
  {
    id: 2,
    name: "Muhammad Aji Ismail Buchori",
    role: "Kepala Sekolah SMA IT YASPIMIYAH",
    level: "unit",
    description: "Memimpin penyelenggaraan pendidikan SMA IT YASPIMIYAH.",
    photo: "/Assets/yayasan/Guru/Aji-Ismail-Buchary.jpeg",
  },
  {
    id: 3,
    name: "Siti Ikrimah Nurul Alpiyah, S.Pd",
    role: "Kepala Sekolah SMP IT YASPIMIYAH",
    level: "unit",
    description: "Memimpin penyelenggaraan pendidikan SMP IT YASPIMIYAH.",
    photo: "/Assets/yayasan/Guru/",
  },
  {
    id: 4,
    name: "Neng Siti Khotimah Jahroh, S.Pd.",
    role: "Mudir MDT Miftahul Hidayah",
    level: "unit",
    description:
      "Memimpin penyelenggaraan Madrasah Diniyah Takmiliyah Miftahul Hidayah.",
    photo: "/Assets/yayasan/Guru/siti-khotimah-zahroh.jpeg",
  },
  {
    id: 5,
    name: "Ai Alwah Syamsiah, S.Pd.",
    role: "Kepala Sekolah TK Kober YASPIMIYAH",
    level: "unit",
    description:
      "Memimpin penyelenggaraan pendidikan anak usia dini TK Kober YASPIMIYAH.",
    photo: "/Assets/yayasan/Guru/alwah-syamsiyah.jpeg",
  },
];

// Satu orang hanya satu data. Kepala sekolah ada di FOUNDATION_STRUCTURE
// dengan tingkat unit, dan ikut masuk daftar guru di halaman struktur
// dan kartu guru di halaman profil. Guru belum tentu kepala sekolah.
// Nomor guru umum mulai 101 supaya tidak sama dengan nomor kepala sekolah.
export const TEACHERS = [
  ...FOUNDATION_STRUCTURE.filter((p) => p.level === "unit" || p.level === "guru"),
  {
    id: 101,
    name: "Dewan Guru YASPIMIYAH",
    role: "Tenaga Pendidik",
    level: "guru",
    photo: "/Assets/yayasan/Guru/1.jpeg",
  },
  {
    id: 102,
    name: "Dewan Guru YASPIMIYAH",
    role: "Tenaga Pendidik",
    level: "guru",
    photo: "/Assets/yayasan/Guru/4.jpeg",
  },
  {
    id: 103,
    name: "Dewan Guru YASPIMIYAH",
    role: "Tenaga Pendidik",
    level: "guru",
    photo: "/Assets/yayasan/Guru/5.jpeg",
  },
  {
    id: 104,
    name: "Dewan Guru YASPIMIYAH",
    role: "Tenaga Pendidik",
    level: "guru",
    photo: "/Assets/yayasan/Guru/6.jpeg",
  },
  {
    id: 105,
    name: "Dewan Guru YASPIMIYAH",
    role: "Tenaga Pendidik",
    level: "guru",
    photo: "/Assets/yayasan/Guru/7.jpeg",
  },
  {
    id: 106,
    name: "Dewan Guru YASPIMIYAH",
    role: "Tenaga Pendidik",
    level: "guru",
    photo: "/Assets/yayasan/Guru/8.jpeg",
  },
  {
    id: 107,
    name: "Dewan Guru YASPIMIYAH",
    role: "Tenaga Pendidik",
    level: "guru",
    photo: "/Assets/yayasan/Guru/novia-fauziah.jpeg",
  },
];
