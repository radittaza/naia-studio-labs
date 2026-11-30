/* =========================================================
   DATA PROYEK — tambah / hapus / ubah kartu proyek di sini
   ---------------------------------------------------------
   title    : judul proyek
   category : teks kecil di atas judul
   desc     : deskripsi singkat
   tags     : label teknologi / fitur
   badge    : label di pojok kiri atas foto
   images   : daftar foto/screenshot (rasio 16:10, mis. 1200×750 px)
              → otomatis bergeser ke bawah bergantian.
              Simpan di assets/projects/<nama-proyek>/
   demoUrl  : link demo (mis. "https://demo.naiastudiolabs.com/kasir")
              → kosongkan "" kalau demo belum siap (tombol jadi "Demo segera")
   client   : (opsional) { name: "Nama Klien", logo: "assets/clients/logo.png" }
              → logo kosong / gagal dimuat = otomatis pakai inisial nama
              → hapus field ini kalau proyek tidak punya klien
   concept  : true = proyek konsep/contoh. Ganti dengan proyek asli nanti.
   ========================================================= */
const PROJECTS = [

{
  title: "Sistem Inventaris Gudang",
  client: {
    name: "PT. Mahkota Pamaton Jaya",
    logo: "assets/clients/mpj.png"
  },
  category: "Sistem internal · Industri konstruksi",
  desc: "Sistem manajemen inventaris gudang untuk mengelola proses pembelian barang, pencatatan dan pemantauan stok di beberapa gudang wilayah Jawa dan Kalimantan, pengelolaan ekspedisi, hingga pencatatan barang keluar. Dilengkapi alur approval untuk memastikan setiap transaksi dan aktivitas operasional tercatat serta terkontrol.",
  tags: ["Laravel", "SQLite", "Multi-gudang", "Inventory Tracking", "Role & Approval"],
  badge: "Laravel · VPS",
  images: [
    "assets/projects/inventaris/gudang5.png",
    "assets/projects/inventaris/gudang2.png",
    "assets/projects/inventaris/gudang1.png",
    "assets/projects/inventaris/gudang3.png",
    "assets/projects/inventaris/gudang4.png",
  ],
  demoUrl: "",
},
{
  title: "Sistem Informasi Sumber Daya Manusia",
  client: {
    name: "PT PLN Nusa Daya",
    logo: "assets/clients/pln.png"
  },
  category: "Sistem internal · Human Resource Management",
  desc: "Sistem informasi pengelolaan sumber daya manusia untuk mendukung administrasi dan manajemen data karyawan secara terpusat. Dirancang untuk memudahkan pengelolaan profil dan informasi karyawan, penyimpanan data kepegawaian, serta akses informasi SDM secara digital guna meningkatkan efisiensi proses administrasi perusahaan.",
  tags: ["Human Resource Management", "Employee Database", "Digital Administration", "Data Management"],
  badge: "Web App · HRIS",
  images: [
    "assets/projects/hris/2.png",
    "assets/projects/hris/4.png",
    "assets/projects/hris/1.png",
    "assets/projects/hris/3.png",
    "assets/projects/hris/5.png"
  ],
  demoUrl: "",
},


  /* ---------- PROYEK KONSEP (ganti dengan proyek asli) ---------- */
  

{
  title: "Sistem Informasi Manajemen Pesantren",
  client: {
    name: "Pondok Pesantren Tahfidzh Preneur Zunairah",
    logo: "assets/clients/pondok-pesantren.png"
  },
  category: "Sistem internal · Education Management",
  desc: "Platform manajemen pesantren berbasis web untuk mendukung pengelolaan administrasi dan operasional pondok secara terintegrasi. Membantu pengelolaan data santri, administrasi kelembagaan, informasi akademik, serta aktivitas kepesantrenan dalam satu sistem terpusat guna meningkatkan efisiensi pengelolaan dan kemudahan akses informasi.",
  tags: ["Education Management", "Student Management", "Administrasi Pesantren", "Academic Management", "Web Application"],
  badge: "Web App · EduTech",
  images: [
    "assets/projects/pesantren/3.png",
    "assets/projects/pesantren/2.png",
    "assets/projects/pesantren/1.png",
    "assets/projects/pesantren/4.png",
    "assets/projects/pesantren/5.png",
  ],
  demoUrl: "",
},

  {
  title: "Sistem Finance Kantor",
  client: {
    name: "PT Mahkota Pamaton Jaya & CV Pratama Prakarsa",
    logo: "assets/clients/mpj.png"
  },
  category: "Sistem internal · Keuangan & Akuntansi",
  desc: "Aplikasi manajemen keuangan perusahaan untuk pencatatan pemasukan dan pengeluaran, pengelolaan transaksi, monitoring arus kas, serta penyusunan laporan keuangan secara terintegrasi.",
  tags: ["Finance Management", "Transaksi", "Laporan Keuangan", "Multi-perusahaan"],
  badge: "Web App · Finance",
  images: [
    "assets/projects/finance/2.png",
    "assets/projects/finance/1.png",
    "assets/projects/finance/3.png",
    "assets/projects/finance/4.png"
  ],
  demoUrl: "",
},
{
  title: "Kelas Ceria",
  client: {
    name: "Kelas Ceria",
    logo: "assets/clients/kelas-ceria.png"
  },
  category: "Produk pendidikan · EdTech",
  desc: "Platform pembelajaran digital untuk mendukung kegiatan belajar mengajar di sekolah dasar, dilengkapi pengelolaan materi pembelajaran, aktivitas siswa, serta media pembelajaran interaktif.",
  tags: ["EdTech", "Pembelajaran Digital", "Media Interaktif", "Sekolah Dasar"],
  badge: "Web App · Education",
  images: [
    "assets/projects/kelas-ceria/3.png",
    "assets/projects/kelas-ceria/2.png",
    "assets/projects/kelas-ceria/1.png",
    "assets/projects/kelas-ceria/4.png",
    "assets/projects/kelas-ceria/5.png",
    "assets/projects/kelas-ceria/6.png",
  ],
  demoUrl: "",
},
{
  title: "Sistem Asset Management",
  client: {
    name: "PT PLN Nusa Daya",
    logo: "assets/clients/pln.png"
  },
  category: "Sistem internal · Manajemen Aset",
  desc: "Aplikasi pengelolaan aset perusahaan untuk pencatatan inventaris, pendataan aset, monitoring kondisi dan lokasi aset, serta pengelolaan riwayat pemeliharaan agar aset perusahaan lebih terkontrol.",
  tags: ["Asset Management", "Inventaris Aset", "Monitoring", "Manajemen Data"],
  badge: "Web App · Enterprise",
  images: [
    "assets/projects/aska/2.png",
    "assets/projects/aska/1.png",
    "assets/projects/aska/3.png"
  ],
  demoUrl: "",
},
{
  title: "Sistem Good Corporate Governance Management",
  client: {
    name: "PT PLN Nusa Daya",
    logo: "assets/clients/pln.png"
  },
  category: "Sistem internal · Corporate Governance",
  desc: "Sistem digital untuk mendukung penerapan tata kelola perusahaan yang baik melalui pengelolaan dokumen, monitoring kepatuhan, pencatatan aktivitas governance, serta pemantauan implementasi prinsip Good Corporate Governance (GCG).",
  tags: ["Good Corporate Governance", "Compliance", "Document Management", "Monitoring"],
  badge: "Web App · Enterprise",
  images: [
    "assets/projects/gcg/1.png",
  ],
  demoUrl: "",
},

{
  title: "Sistem Inventaris Gudang",
  client: {
    name: "CV Bintang Makmur Abadi",
    logo: "assets/clients/bma.png"
  },
  category: "Sistem internal · Manajemen Inventaris",
  desc: "Aplikasi manajemen inventaris gudang untuk membantu perusahaan dalam mengelola pendataan barang, pencatatan stok, pemantauan ketersediaan barang, serta pengelolaan barang masuk dan keluar. Dirancang untuk mempermudah kontrol persediaan, mempercepat pencarian data, dan meningkatkan akurasi pencatatan inventaris.",
  tags: ["Inventory Management", "Stock Tracking", "Barang Masuk & Keluar", "Database Management"],
  badge: "Web App · Inventory",
  images: [
    "assets/projects/inventaris-bma/3.png",
    "assets/projects/inventaris-bma/2.png",
    "assets/projects/inventaris-bma/1.png",
    "assets/projects/inventaris-bma/4.png"
  ],
  demoUrl: "",
},


{
  title: "Sistem Arsip Invoice",
  client: {
    name: "PT Mahkota Pamaton Jaya & CV Pratama Prakarsa",
    logo: "assets/clients/mpj.png"
  },
  category: "Sistem internal · Document Management",
  desc: "Aplikasi pengarsipan dokumen keuangan untuk menyimpan dan mengelola seluruh nota, invoice, serta bukti transaksi pekerjaan dan proyek perusahaan secara digital. Dokumen dapat diorganisasikan berdasarkan tahun, kategori, dan kebutuhan proyek, sehingga memudahkan pencarian, penelusuran riwayat transaksi, serta pengelolaan arsip secara terstruktur dan terpusat.",
  tags: ["Digital Archiving", "Invoice Management", "Document Management", "Project Categorization", "Document Search"],
  badge: "Web App · Document Archive",
  images: [
    "assets/projects/arsip-invoice/3.png",
    "assets/projects/arsip-invoice/1.png",
    "assets/projects/arsip-invoice/2.png",
  ],
  demoUrl: "",
},



];
