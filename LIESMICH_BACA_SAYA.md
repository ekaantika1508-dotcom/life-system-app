# The Life System 2027 by PFLEGIORA · Aplikasi web (PWA)

Folder ini adalah aplikasinya, siap di-upload. Tidak perlu build atau instalasi apa pun.

## Isi
- `index.html` : aplikasi (EN/DE/ID, login, data terenkripsi di perangkat)
- `sw.js` : service worker, jadi aplikasi tetap jalan tanpa internet
- `manifest.webmanifest`, `icons/`, `favicon.svg` : supaya bisa dipasang di layar utama
- `fonts/` : Cormorant Garamond + Inter (lisensi SIL OFL, boleh untuk komersial)
- `.htaccess` (hosting Apache) dan `_headers` (Netlify/Cloudflare Pages) : header keamanan

## Cara online-kan (pilih satu)
**A. Di website sendiri (pflegiora.de)**
1. Buka File Manager / FTP di hosting pflegiora.de.
2. Buat folder `app`.
3. Upload SEMUA isi folder ini ke `app` (termasuk `.htaccess`).
4. Buka https://pflegiora.de/app — selesai. Wajib HTTPS.

**B. Netlify (gratis)**
1. Buat akun di netlify.com.
2. Buka app.netlify.com/drop dan seret folder ini ke sana.
3. Netlify memberi alamat (bisa dihubungkan ke subdomain, mis. app.pflegiora.de).

## Cara memasang di perangkat
- iPhone/iPad (Safari): tombol Bagikan → "Ke Layar Utama".
- Android (Chrome): menu ⋮ → "Instal aplikasi".
- Laptop (Chrome/Edge): ikon instal di address bar.

## Penting
- Versi ini menyimpan data terenkripsi di perangkat pengguna (tanpa server). Login berlaku per perangkat.
- Akun online (login dari banyak perangkat, reset kata sandi lewat email, cek pembelian) butuh server auth, lihat dokumen konsep.
- Kalau aplikasi diperbarui, naikkan versi `CACHE` di `sw.js` supaya pengguna menerima versi baru.

## Schriften / Fonts
Alle Schriften liegen in `fonts/` mit Lizenzdatei: SIL Open Font License 1.1 (Cormorant Garamond, Inter, Caveat, Nunito, Lora, Playfair Display, Atkinson Hyperlegible, Pacifico, Shadows Into Light, Bebas Neue, Fredoka) und Apache 2.0 (Permanent Marker). Kommerzielle Nutzung erlaubt.
