import type { Dict } from './en';

export const id: Dict = {
  meta: {
    title: 'Media Cloud – Penyimpanan Cloud & Pengelola Media Pribadi',
    description:
      'Simpan, kelola, pratinjau, dan bagikan file, foto, audio, serta dokumen PDF Anda dengan aman dalam satu cloud pribadi yang cepat.',
  },
  a11y: { skip: 'Lewati ke konten', menu: 'Menu', theme: 'Ubah mode gelap', language: 'Bahasa' },
  nav: { services: 'Fitur', about: 'Tentang', pricing: 'Harga', faq: 'FAQ', contact: 'Kontak' },
  hero: {
    badge: 'Penyimpanan Cloud & Pengelola Media Pribadi',
    title: 'Semua file, foto & media Anda — rapi di satu tempat',
    subtitle:
      'Unggah folder dengan seret & lepas, pratinjau gambar, putar audio, kelola PDF, dan upgrade penyimpanan kapan saja lewat Midtrans.',
    primary: 'Buka Dashboard',
    secondary: 'Lihat fitur',
    waMessage: 'Halo! Saya ingin bertanya tentang Media Cloud.',
    points: ['Gratis 1 GB Storage', 'Upload Folder & Drag-Drop', 'Backend Rust + PostgreSQL Cepat'],
  },
  services: {
    title: 'Fitur Utama',
    subtitle: 'Semua yang Anda butuhkan untuk mengelola file dan media pribadi dengan mudah.',
    items: [
      { icon: 'calendar', title: 'Cloud Storage & Folder', text: 'Unggah file atau seluruh folder lewat drag & drop, rapikan ke dalam folder, dan pulihkan dari Trash.' },
      { icon: 'sparkles', title: 'Galeri Foto', text: 'Lihat seluruh gambar Anda dalam tabel rapi lengkap dengan pratinjau instan, unduh, dan hapus.' },
      { icon: 'heart', title: 'Audio & Musik', text: 'Simpan koleksi audio Anda dengan metadata rapi dan streaming cepat langsung dari cloud.' },
      { icon: 'home', title: 'Dokumen & PDF', text: 'Simpan, filter, dan kelola file PDF serta dokumen kerja dalam satu ruang terdedikasi.' },
      { icon: 'chat', title: 'Trash & Pemulihan', text: 'File yang dihapus masuk ke Trash terlebih dahulu agar bisa dipulihkan atau dihapus permanen.' },
      { icon: 'shield', title: 'Upgrade Pro Midtrans', text: 'Mulai gratis dengan 1 GB dan upgrade ke Pro 100 GB dengan mudah lewat Midtrans Snap.' },
    ],
  },
  about: {
    title: 'Tentang Media Cloud',
    text: [
      'Media Cloud dibangun dengan backend Rust (Axum) + PostgreSQL yang super cepat dan frontend Astro + Tailwind CSS yang bersih serta responsif.',
      'Dirancang untuk kecepatan, privasi, dan kemudahan — kelola file, foto, audio, dan dokumen pribadi Anda tanpa ribet.',
    ],
    facts: [
      { label: 'Backend', value: 'Rust (Axum) + PostgreSQL' },
      { label: 'Frontend', value: 'Astro + Tailwind CSS' },
      { label: 'Pembayaran', value: 'Integrasi Midtrans Snap' },
    ],
  },
  pricing: {
    title: 'Harga',
    subtitle: 'Mulai gratis dan upgrade kapan saja saat Anda butuh ruang lebih besar.',
    popular: 'Paling populer',
    cta: 'Mulai Sekarang',
    plans: [
      { name: 'Free Plan', price: 'Rp 0', period: 'per bulan', features: ['1 GB Cloud Storage', 'Files, Images, Audio & PDF', 'Trash & Pemulihan File'] },
      { name: 'Pro Plan', price: 'Rp 49.000', period: 'per bulan', features: ['100 GB Cloud Storage', 'Semua fitur Free Plan', 'Checkout Instan Midtrans'], featured: true },
      { name: 'Tim / Kustom', price: 'Kustom', period: 'sesuai kebutuhan', features: ['Kuota storage khusus', 'Deploy sesuai kebutuhan', 'Dukungan prioritas'] },
    ],
  },
  testimonials: {
    title: 'Mengapa Media Cloud',
    note: 'Dibangun untuk pengelolaan file & media pribadi yang cepat.',
    items: [
      { quote: 'Upload folder drag & drop dan pratinjau gambar instan membuat pengelolaan file jadi sangat mudah.', name: 'Cepat & Rapi', role: 'UI Dashboard Modern' },
      { quote: 'Ditenagai Rust dan PostgreSQL untuk penyimpanan yang andal dan respons API berkecepatan tinggi.', name: 'Performa Tinggi', role: 'Backend Rust Axum' },
      { quote: 'Autentikasi JWT, rate limiter, dan pemulihan Trash menjaga file Anda tetap aman.', name: 'Aman Terintegrasi', role: 'Proteksi Bawaan' },
    ],
  },
  faq: {
    title: 'Pertanyaan yang sering diajukan',
    items: [
      { q: 'Bagaimana cara mulai menggunakan Media Cloud?', a: 'Klik Login di navbar atas, masuk atau daftar akun baru, dan Anda akan langsung diarahkan ke dashboard.' },
      { q: 'Tipe file apa saja yang didukung?', a: 'Anda dapat mengunggah berbagai tipe file — gambar, audio, video, PDF, dokumen, maupun seluruh folder.' },
      { q: 'Bagaimana cara upgrade ke Pro 100 GB?', a: 'Buka menu Plan & Upgrade di sidebar dashboard lalu klik Upgrade ke Pro untuk membayar lewat Midtrans Snap.' },
      { q: 'Apakah file yang terhapus bisa dikembalikan?', a: 'Ya! File yang dihapus akan masuk ke Trash terlebih dahulu sehingga bisa di-restore atau dihapus permanen.' },
    ],
  },
  contact: {
    title: 'Siap merapikan cloud Anda?',
    text: 'Masuk ke dashboard Anda atau hubungi kami jika butuh bantuan.',
    whatsapp: 'Chat via WhatsApp',
    email: 'Kirim email',
    emailSubject: 'Pertanyaan Media Cloud',
  },
  footer: { rights: 'Hak cipta dilindungi.', made: 'Media Cloud · Dibangun dengan Astro & Rust' },
};
