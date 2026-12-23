// All site copy lives here so it can be edited without touching layout code.

export const CONTACT = {
  instagram: '@brightframe.id', // TODO: ganti dengan handle Instagram asli
  instagramUrl: 'https://instagram.com/brightframe.id',
  whatsappUrl: '#kontak', // TODO: ganti dengan https://wa.me/62XXXXXXXXXX
  email: '[EMAIL ANDA]',
  phone: '[NOMOR ANDA]',
  address: '[ALAMAT USAHA ANDA], [KOTA ANDA]',
  nib: '[NOMOR NIB ANDA]',
  promoEnds: '[TANGGAL BERAKHIR]'
};

export const NAV = [
  { href: '#karya', label: 'Karya' },
  { href: '#layanan', label: 'Layanan' },
  { href: '#harga', label: 'Harga' },
  { href: '#proses', label: 'Proses' },
  { href: '#faq', label: 'FAQ' }
];

export const INDUSTRIES = ['Klinik', 'Kafe & Resto', 'Toko Online', 'Logistik', 'Sekolah & Kursus', 'Hotel & Villa', 'UMKM', 'Perusahaan B2B'];

export const WORK = [
  {
    id: 'dental',
    name: 'Arunika Dental',
    kind: 'Website klinik gigi',
    pkg: 'Paket Launch',
    goal: 'Mengubah pencarian Google di sekitar klinik menjadi janji temu.',
    points: ['Booking WhatsApp di setiap halaman', 'Daftar perawatan dengan harga awal', 'Profil dokter & lokasi klinik'],
    accent: '#7FD1C9',
    href: 'concepts/dental.html'
  },
  {
    id: 'coffee',
    name: 'Kopi Lereng',
    kind: 'Toko kopi online',
    pkg: 'Custom & Commerce',
    goal: 'Menjual kopi langsung ke pelanggan, tidak hanya lewat marketplace.',
    points: ['Katalog produk & keranjang', 'Paket langganan bulanan', 'Cerita brand yang membuat harga terasa sepadan'],
    accent: '#E9B48F',
    href: 'concepts/coffee.html'
  },
  {
    id: 'logistics',
    name: 'Baja Nusantara',
    kind: 'Website logistik B2B',
    pkg: 'Paket Signature',
    goal: 'Tampil sepercaya pesaing nasional dan menjaring permintaan penawaran.',
    points: ['Kolom lacak kiriman', 'Formulir permintaan penawaran', 'Halaman dua bahasa'],
    accent: '#FF8A45',
    href: 'concepts/logistics.html'
  }
];

export const FEATURES = [
  { icon: 'bolt', title: 'Cepat dibuka', text: 'Kode ringan, gambar terkompresi, hosting berkualitas. Setiap website kami uji dengan Google PageSpeed sebelum rilis.' },
  { icon: 'phone', title: 'Dirancang untuk HP', text: 'Sebagian besar pengunjung memakai HP. Kami mendesain untuk layar kecil terlebih dahulu dan mengujinya di HP sungguhan.' },
  { icon: 'pen', title: 'Mudah diperbarui', text: 'Ubah teks, foto, dan harga sendiri lewat editor sederhana, atau cukup WhatsApp kami.' },
  { icon: 'search', title: 'Mudah ditemukan', text: 'SEO dasar, Google Search Console, dan profil Google Business agar pelanggan di sekitar Anda menemukan bisnis Anda.' },
  { icon: 'shield', title: 'Aman sejak awal', text: 'SSL (https), formulir anti-spam, dan backup otomatis.' },
  { icon: 'chat', title: 'Terhubung ke WhatsApp', text: 'Tombol chat dan formulir yang langsung masuk ke WhatsApp atau email Anda.' }
];

export const PLANS = [
  {
    tier: 'Hemat', name: 'One-Page', was: 'Rp 1.150.000', price: 'Rp 800.000', save: 30, meta: 'sekali bayar · 5 hari kerja',
    desc: 'Satu halaman rapi untuk bisnis baru, produk, atau kampanye iklan.',
    items: ['1 halaman panjang, hingga 6 bagian', 'Desain sesuai warna brand', 'Tombol WhatsApp & formulir kontak', 'Domain, hosting & SSL tahun pertama', 'SEO dasar & Google Analytics', '1 kali revisi'],
    cta: 'Pilih One-Page'
  },
  {
    tier: 'Hemat', name: 'Launch', was: 'Rp 5.000.000', price: 'Rp 3.490.000', save: 30, meta: 'sekali bayar · 10 hari kerja',
    desc: 'Website company profile lengkap untuk usaha yang ingin tampil terpercaya.',
    items: ['Hingga 5 halaman', 'Semua fitur One-Page', 'Editor mudah untuk update konten', 'Setup Google Maps & Google Business', 'Email bisnis (nama@perusahaan.co.id)', '2 kali revisi', 'Gratis perbaikan 30 hari setelah rilis'],
    cta: 'Pilih Launch'
  },
  {
    tier: 'Premium', name: 'Signature', was: 'Rp 17.500.000', price: 'Rp 12.900.000', save: 26, meta: 'sekali bayar · 3–5 minggu', featured: true,
    desc: 'Desain custom penuh untuk bisnis yang ingin tampil beda dan dapat lebih banyak calon pelanggan.',
    items: ['Hingga 12 halaman, didesain dari nol', 'Semua fitur Launch', 'Sesi strategi & preview desain', 'Animasi & interaksi halus', 'Copywriting Indonesia & Inggris', 'SEO lanjutan & optimasi kecepatan', '3 kali revisi', 'Brightframe Care 3 bulan'],
    cta: 'Pilih Signature'
  },
  {
    tier: 'Premium+', name: 'Custom & Commerce', was: 'Mulai Rp 39jt', price: 'Mulai Rp 29jt', save: 25, meta: 'harga pasti setelah konsultasi',
    desc: 'Toko online, sistem booking, portal, dan aplikasi web.',
    items: ['Semua fitur Signature', 'Katalog produk, keranjang & checkout', 'Pembayaran QRIS, e-wallet & bank', 'Booking, area member & dashboard', 'Pembayaran dalam 3 tahap'],
    cta: 'Minta penawaran'
  }
];

export const STEPS = [
  { n: '01', label: 'Hari 1', title: 'Konsultasi gratis', text: 'Panggilan 30 menit tentang tujuan bisnis Anda. Penawaran tertulis dan jadwal kerja Anda terima di minggu yang sama.' },
  { n: '02', label: 'Desain', title: 'Anda menyetujui tampilan', text: 'Kami kirim preview desain lebih dulu. Tidak ada yang dibangun sebelum Anda puas.' },
  { n: '03', label: 'Pembuatan', title: 'Kami bangun & uji', text: 'Pengembangan, uji kecepatan dan tampilan di HP, setup SEO, serta link pribadi untuk Anda tinjau.' },
  { n: '04', label: 'Rilis', title: 'Online & serah terima', text: 'Website online, semua akses login dan video panduan kami serahkan, dan kami tetap siaga untuk perbaikan.' }
];

export const FAQS = [
  { q: 'Bagaimana sistem pembayarannya?', a: '50% di awal dan 50% saat rilis, via transfer bank atau QRIS, dengan invoice resmi. Proyek custom dibagi menjadi 3 tahap pembayaran.' },
  { q: 'Apakah website sepenuhnya milik saya?', a: 'Ya. Domain didaftarkan atas nama perusahaan Anda, dan saat rilis Anda menerima semua akses login dan file.' },
  { q: 'Saya belum punya teks atau foto. Bisa dibantu?', a: 'Bisa. Kami berikan formulir sederhana untuk diisi, lalu teksnya kami rapikan. Paket Signature sudah termasuk copywriting lengkap, dan kami bisa merekomendasikan fotografer.' },
  { q: 'Bisakah saya mengubah isi website sendiri?', a: 'Paket Launch ke atas dilengkapi editor yang mudah dan video panduan. Kalau tidak sempat, Brightframe Care mencakup perubahan bulanan.' },
  { q: 'Bisakah mulai dari paket kecil lalu upgrade?', a: 'Bisa. Biaya One-Page atau Launch yang sudah dibayar dihitung sebagai potongan upgrade dalam 6 bulan.' },
  { q: 'Berapa biaya setelah tahun pertama?', a: 'Hanya perpanjangan domain dan hosting yang kami informasikan di awal, atau Brightframe Care Rp 350.000 per bulan yang sudah mencakup keduanya.' }
];
