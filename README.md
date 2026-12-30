# DIMAS.DEV

Portofolio Dimas Arya Arjuna. Next.js App Router, TypeScript strict, Tailwind CSS, komponen server dan interaksi React. Diuji dengan Node 22.18.0, npm 10.9.3 dan Google Chrome di Windows.

## Menjalankan di Windows CMD

Folder kerja ini sudah berisi dependensi inti dan hasil build. Jika server masih aktif, langsung buka http://127.0.0.1:3000. Untuk menjalankan kembali build yang sudah ada, gunakan CMD.

```bat
cd /d D:\DIMAS.DEV
npm run start -- --hostname 127.0.0.1
```

Untuk pengembangan, hentikan server sebelumnya sebelum menjalankan perintah berikut. Mode dev dan produksi menggunakan direktori .next yang sama.

```bat
cd /d D:\DIMAS.DEV
npm run dev -- --hostname 127.0.0.1
```

## Instalasi bersih dengan akses npm

Gunakan `npm ci --include=optional` di salinan baru dengan koneksi registry. Perintah ini mengganti node_modules. Pertahankan instalasi lokal yang berfungsi selama registry belum tersedia. Cek paket tambahan dengan `npm ls gsap @fontsource-variable/space-grotesk @fontsource/ibm-plex-mono`. Build otomatis menggunakan paket tersebut ketika tersedia.

Preview offline menggunakan wordmark SVG asli, Inter lokal, font sistem untuk teks display dan metadata, serta animasi CSS, requestAnimationFrame dan IntersectionObserver. Paket tambahan mengaktifkan Space Grotesk, IBM Plex Mono serta GSAP dan ScrollTrigger. Bandingkan kembali screenshot setelah ketiga paket terpasang.

## Pemeriksaan

Hentikan server sebelum membangun ulang. Playwright menjalankan server produksi jika port 3000 tersedia. Di Windows, tes memakai Chrome yang sudah terpasang. Untuk Microsoft Edge gunakan `set PW_CHANNEL=msedge`.

```bat
cd /d D:\DIMAS.DEV
npm run lint
npm run typecheck
npm run build
npm test
```

Screenshot ada di `screenshots\<lebar>\`. Trace kegagalan tersimpan di `test-results\`. Pengujian kontak membaca atribut tautan tanpa mengirim pesan atau mengakses situs tujuan.

## Konten dan aset

- Edit profil, dua tujuan DC Technologies, studi kasus, pengalaman dan eksperimen di `data/portfolio.ts`. Urutan array projects mengatur galeri dan Next Project.
- Isi `profile.resume` hanya dengan URL HTTPS publik yang telah diperiksa. Kedua eksperimen yang belum memiliki evaluasi tetap menampilkan Results pending.
- Aset gambar berada di `public/art`, ikon di `public/icons`, dan Inter di `public/fonts`. Ekspor visual proyek saja dari Figma. Hindari menaruh lembar foto sumber di folder publik.
- Aturan layout, breakpoint, gerak dan studi kasus ada di `app/*.css`. Navigasi dan efek berada di `components`.

## Produksi di Vercel

Push ke `main` memicu deployment [DIMAS.DEV](https://dimas-dev-ivory.vercel.app/) di Vercel. Proyek memakai preset Next.js dengan direktori ini sebagai root. Untuk instalasi bersih gunakan Node 22, `npm ci --include=optional` dan `npm run build`.

Jika `SITE_URL` kosong, build produksi memakai `VERCEL_PROJECT_PRODUCTION_URL` untuk gambar pratinjau, tautan berbagi dan sitemap. Build lokal dan preview memakai alamat loopback. Pengindeksan tetap dinonaktifkan sampai `SITE_URL` diisi dengan origin HTTPS resmi tanpa path atau parameter. Nilai tersebut juga menentukan URL canonical.

Periksa kembali versi Next.js yang didukung platform dan pembaruan keamanan sebelum rilis. Jalankan ulang seluruh pemeriksaan pada instalasi bersih.
