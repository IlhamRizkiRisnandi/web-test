# Katalog Setup TUF (`katalog-setup-tuf`)

Aplikasi web katalog perangkat keras (*personal computing & gaming gear setup*) modern yang dikembangkan menggunakan **Next.js 16 (App Router)**, **Tailwind CSS**, dan **shadcn/ui** sebagai luaran mata kuliah **Praktikum Pemrograman Web (IFRWP5151)** — Institut Teknologi Garut.

- **Pengembang:** Ilham Rizki Risnandi (NIM: `2406070`)
- **Repositori GitHub:** [https://github.com/IlhamRizkiRisnandi/web-test](https://github.com/IlhamRizkiRisnandi/web-test)
- **Live Deployment (Vercel):** [https://katalog-setup-tuf.vercel.app](https://katalog-setup-tuf.vercel.app)

---

## 1. Fitur Utama Aplikasi
- **Katalog Perangkat Terstruktur:** Menampilkan daftar perangkat keras utama dan periferal pendukung lengkap dengan ringkasan spesifikasi teknis.
- **Pencarian & Filter Kategori:** Memudahkan pengguna memfilter perangkat berdasarkan nama atau kategori penggunaan (*Laptop, Peripheral, Mobile, Cooling*).
- **Tampilan Detail & Badge Status:** Komponen kartu interaktif dan *badge* kategori berbasis **shadcn/ui** untuk membedakan peran setiap perangkat dalam ekosistem *setup*.
- **Antarmuka Responsif:** Tata letak adaptif berbasis **Tailwind CSS** yang optimal diakses melalui layar desktop maupun perangkat mobile.

## 2. Daftar Perangkat Terdokumentasi
| No | Nama Perangkat | Kategori | Keterangan Utama |
| :--- | :--- | :--- | :--- |
| 1 | **ASUS TUF Gaming A15 (FA507NUR)** | Laptop Utama | Perangkat komputasi utama untuk pengembangan perangkat lunak & gaming |
| 2 | **POCO F6 (RAM 16 GB)** | Smartphone | Perangkat mobile performa tinggi & koneksi *tethering* Wi-Fi 6 |
| 3 | **ATK VXE R1 SE+** | Mouse Gaming | Mouse wireless ringan dengan konfigurasi *0 ms debounce delay* |
| 4 | **60% Mechanical Keyboard** | Keyboard | Keyboard mekanikal ringkas untuk efisiensi ruang meja kerja |
| 5 | **Vortex Series XP107** | Gamepad | Kontroler eksternal untuk dukungan gim aksi dan platformer |
| 6 | **External Laptop Cooling Pad & Phone Cooler** | Aksesori Pendingin | Sistem pendingin tambahan untuk menjaga stabilitas suhu perangkat |

## 3. Teknologi yang Digunakan (Tech Stack)
- **Framework:** Next.js 16 (App Router, React 19, TypeScript)
- **Styling & UI:** Tailwind CSS, shadcn/ui (`Card`, `Badge`, `Button`, `Input`), Lucide React
- **Deployment:** Vercel Cloud Platform

## 4. Panduan Instalasi Lokal
1. **Clone repositori ini ke komputer lokal:**
   ```bash
   git clone [https://github.com/IlhamRizkiRisnandi/web-test.git](https://github.com/IlhamRizkiRisnandi/web-test.git)
   ```
2. **Masuk ke direktori proyek dan instal seluruh dependensi:**
   ```bash
   cd katalog-setup-tuf
   npm install
   ```
3. **Jalankan server pengembangan lokal:**
   ```bash
   npm run dev
   ```
   Buka browser dan akses `http://localhost:3000`.
4. **Uji *production build* secara lokal (opsional sebelum deploy):**
   ```bash
   npm run build
   npm run start
   ```

## 5. Pengujian Perangkat Lunak
Dokumentasi lengkap skenario dan hasil pengujian fungsional aplikasi menggunakan metode **Black-Box Testing** tersedia pada berkas [`TESTING.md`](./TESTING.md).

## 6. Batasan Sistem (System Limitations)
- Data spesifikasi perangkat pada katalog saat ini dikelola secara statis pada sisi klien (*client-side data*), sehingga belum terintegrasi dengan basis data relasional MySQL (Laragon) untuk penyimpanan dinamis.
- Belum tersedia modul autentikasi pengguna (*login/register*) maupun halaman panel admin untuk melakukan operasi CRUD data perangkat secara langsung melalui antarmuka web.
