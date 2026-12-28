# Media Cloud — Frontend (`astro-balcao`)

Frontend web untuk **Media Cloud** yang dibangun menggunakan **Astro**, **Tailwind CSS v4**, dan **SweetAlert2**, terhubung ke backend **Rust (`media-server`)**.

## Fitur Utama

- **Landing Page Bilingual (`EN` & `ID`):** Halaman utama (`/`, `/id/`) dengan tema emerald, mode gelap/terang, fitur, harga (`Free 1 GB` & `Pro 100 GB`), dan FAQ.
- **Autentikasi (`/login`):** Login & Register terhubung ke `/api/v1/auth/login` dan `/api/v1/auth/register` dengan penyimpanan token JWT di `localStorage`.
- **Dashboard (`/dashboard`):**
  - **Overview:** KPI cards (Total File, Storage Terpakai, Total Media, Dokumen), grafik dinamis (*Tren Upload* dengan filter `7D`/`30D`/`90D`, *Komposisi Tipe File*, *File per Kategori*), dan *File Terbaru*.
  - **Files / Storage:** Buat folder, upload file/folder (*drag & drop* & `webkitdirectory`), tabel terstruktur, pindah file ke folder, unduh, dan hapus ke Trash.
  - **Images, Audio, Documents, & Trash:** Tampilan tabel dengan ikon **Lucide**, preview gambar via SweetAlert2, pagination, restore, dan hapus permanen.
  - **Plan & Upgrade:** Pilihan paket `Free` (1 GB) dan `Pro` (100 GB) terintegrasi langsung dengan **Midtrans Snap** modal.
  - **Profil Saya:** Edit nama/username, email, dan foto profil langsung di dalam layout dashboard.

## Konfigurasi `.env`

Buat file `.env` di folder `astro-balcao`:

```env
PUBLIC_API_URL=http://localhost:3000/api/v1
```

## Cara Menjalankan

```bash
npm install
npm run dev
```

Aplikasi berjalan di `http://localhost:4321/`.
