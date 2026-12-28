export const en = {
  meta: {
    title: 'Media Cloud – Personal Cloud Storage & Media Manager',
    description:
      'Store, organize, preview, and share your files, photos, audio, and PDF documents securely in one fast personal cloud.',
  },
  a11y: { skip: 'Skip to content', menu: 'Menu', theme: 'Toggle dark mode', language: 'Language' },
  nav: { services: 'Features', about: 'About', pricing: 'Pricing', faq: 'FAQ', contact: 'Contact' },
  hero: {
    badge: 'Personal Cloud Storage & Media Manager',
    title: 'Your files, photos & media — organized in one place',
    subtitle:
      'Upload folders with drag & drop, preview images, stream audio, manage PDFs, and upgrade storage anytime with instant Midtrans checkout.',
    primary: 'Open Dashboard',
    secondary: 'See features',
    waMessage: 'Hi! I would like to ask about Media Cloud.',
    points: ['1 GB Free Storage', 'Folder & Drag-Drop Upload', 'Fast Rust + PostgreSQL Backend'],
  },
  services: {
    title: 'Features',
    subtitle: 'Everything you need to manage personal files and media effortlessly.',
    items: [
      { icon: 'calendar', title: 'Cloud Storage & Folders', text: 'Upload files or entire folders via drag & drop, organize into folders, and restore from Trash anytime.' },
      { icon: 'sparkles', title: 'Photo Gallery', text: 'Browse all your uploaded images in a clean table with instant preview, download, and delete.' },
      { icon: 'heart', title: 'Audio & Music', text: 'Keep your audio tracks organized with metadata and fast streaming directly from your cloud.' },
      { icon: 'home', title: 'PDF & Documents', text: 'Store, filter, and manage PDFs and office documents in one dedicated workspace.' },
      { icon: 'chat', title: 'Trash & Recovery', text: 'Deleted files move safely to Trash first so you can restore or permanently delete them.' },
      { icon: 'shield', title: 'Midtrans Pro Upgrade', text: 'Start free with 1 GB and upgrade to 100 GB Pro storage seamlessly via Midtrans Snap.' },
    ],
  },
  about: {
    title: 'About Media Cloud',
    text: [
      'Media Cloud is built with a high-performance Rust (Axum) + PostgreSQL backend and a clean, responsive Astro + Tailwind CSS frontend.',
      'Designed for speed, privacy, and simplicity — manage your personal files, photos, audio, and documents without clutter.',
    ],
    facts: [
      { label: 'Backend', value: 'Rust (Axum) + PostgreSQL' },
      { label: 'Frontend', value: 'Astro + Tailwind CSS' },
      { label: 'Payments', value: 'Midtrans Snap Integration' },
    ],
  },
  pricing: {
    title: 'Pricing',
    subtitle: 'Start free and upgrade whenever you need more space.',
    popular: 'Most chosen',
    cta: 'Get Started',
    plans: [
      { name: 'Free Plan', price: 'Rp 0', period: 'per month', features: ['1 GB Cloud Storage', 'Files, Images, Audio & PDF', 'Trash & File Recovery'] },
      { name: 'Pro Plan', price: 'Rp 49.000', period: 'per month', features: ['100 GB Cloud Storage', 'All Free Plan features', 'Instant Midtrans Checkout'], featured: true },
      { name: 'Team / Custom', price: 'Custom', period: 'on request', features: ['Dedicated storage quota', 'Custom deployment', 'Priority support'] },
    ],
  },
  testimonials: {
    title: 'Why Media Cloud',
    note: 'Built for fast personal file & media management.',
    items: [
      { quote: 'Drag & drop folder uploads and instant image previews make organizing assets effortless.', name: 'Fast & Clean', role: 'Modern Dashboard UI' },
      { quote: 'Powered by Rust and PostgreSQL for reliable storage and low-latency API responses.', name: 'High Performance', role: 'Rust Axum Backend' },
      { quote: 'JWT authentication, rate limiting, and safe Trash recovery keep your files protected.', name: 'Secure by Design', role: 'Built-in Protection' },
    ],
  },
  faq: {
    title: 'Frequently asked questions',
    items: [
      { q: 'How do I start using Media Cloud?', a: 'Click Login in the top navbar, sign in or register an account, and you will be taken straight to your dashboard.' },
      { q: 'What file types are supported?', a: 'You can upload any file type — images, audio, video, PDFs, documents, and entire folders.' },
      { q: 'How do I upgrade to 100 GB Pro?', a: 'Open Plan & Upgrade in the dashboard sidebar and click Upgrade ke Pro to pay via Midtrans Snap.' },
      { q: 'Can I recover deleted files?', a: 'Yes! Deleted files go to Trash first, where you can restore them or delete them permanently.' },
    ],
  },
  contact: {
    title: 'Ready to organize your cloud?',
    text: 'Sign in to your dashboard or reach out if you need help.',
    whatsapp: 'Chat on WhatsApp',
    email: 'Send an email',
    emailSubject: 'Media Cloud Inquiry',
  },
  footer: { rights: 'All rights reserved.', made: 'Media Cloud · Built with Astro & Rust' },
};

export type Dict = typeof en;
