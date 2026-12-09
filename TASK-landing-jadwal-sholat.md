# Task: Landing Al-Hikmah (lippbyte/al-hikmah-landpage)

Basis kode: commit `13c4899` (clone dangkal, 4 Des 2026).
Sumber jadwal: kalkulator lokal (tanpa API luar), seperti keputusan wilayah di repo aplikasi.

## Keadaan repo saat ini (temuan)

- Hero memakai gambar `src/assets/images/mockup.png`, bukan bingkai CSS. Layar ponsel perlu dibuat ulang.
- Nomor WhatsApp di `Contact.jsx` masih placeholder `6281234567890` (dua tempat). Harus diganti `6289668501500`.
- Istilah "pilot" ada di `Navbar.jsx`, `Hero.jsx`, `Contact.jsx` (teks tampilan; id `program-pilot` dan `daftar-pilot` boleh tetap, hanya diganti jika perlu).
- Belum ada kode jadwal sholat maupun konfigurasi kontak terpusat.

## Daftar task

### T1. Konfigurasi terpusat
- [ ] Buat `src/config.js`: `CONTACT` (WhatsApp `https://wa.me/6289668501500`), `DEVELOPER` (nama "EDILAKSO GROUP", email `edilaksogroup@gmail.com`), `JADWAL` (wilayah default `jakarta`).
- [ ] Pakai `CONTACT` di Hero, Contact, Navbar agar nomor tidak tersebar.

### T2. Kalkulator jadwal sholat lokal
- [ ] Buat `src/lib/jadwalSholat.js` dengan parameter Kemenag: Subuh 20°, Isya 18°, Ashar Syafi'i, ihtiyat 2 menit, zona WIB (UTC+7) tetap.
- [ ] Wilayah: Jakarta & sekitarnya (-6.2088, 106.8456), Bandung & sekitarnya (-6.9175, 107.6191).
- [ ] Verifikasi: 4 Des 2026 Jakarta Subuh 04:06, Dzuhur 11:45, Ashar 15:11, Maghrib 17:58, Isya 19:14. Bandung Subuh 04:02, Dzuhur 11:42, Ashar 15:08, Maghrib 17:56, Isya 19:12.

### T3. Tanggal Hijriah
- [ ] `Intl.DateTimeFormat("id-u-ca-islamic-umalqura", …, timeZone: "Asia/Jakarta")`.
- [ ] Tampilkan sebagai perkiraan (menunggu sidang isbat). Contoh 4 Des 2026: "Jumat, 24 Jumadilakhir 1448 H".

### T4. Komponen jadwal di landing
- [ ] Buat `src/components/landing/PrayerSchedule.jsx`: tanggal Masehi + Hijriah, daftar 5 waktu, tombol pilih Jakarta / Bandung (`aria-pressed`).
- [ ] Simpan pilihan wilayah di localStorage (`al-hikmah-wilayah`); bawaan Jakarta.
- [ ] Letakkan di Hero di bawah bingkai ponsel. Tanpa fetch API eksternal.

### T5. Layar ponsel gaya referensi gambar
- [ ] Ganti `<img mockup.png>` di Hero dengan bingkai CSS: gelap tebal, takik di atas, bayangan keras bergeser warna marun (`primary`), kemiringan kecil.
- [ ] Isi layar dengan pratinjau fitur Al Hikmah (jadwal hari ini, pertanyaan Tanya), bukan referensi harinesia.id.
- [ ] Pastikan mobile tetap rapi (lebar 340–400px).

### T6. Ganti istilah "pilot"
- [ ] Navbar: "Program Pilot" → "Ajakan Sekolah"; "Daftar Pilot" → "Ajak Sekolah Anda".
- [ ] Hero: tombol ke `#program-pilot` tetap, teks tidak berubah.
- [ ] Contact: "Memulai pilot sekolah kami sangat mudah" → "Ajak sekolah Anda memakai Al-Hikmah saat Ramadan". Paragraf: sebut ajakan memakai Al-Hikmah di bulan Ramadan 2027.
- [ ] Tombol "Ajukan Pilot Sekolah" → "Ajak Sekolah Kami"; teks WA ikut diganti.
- [ ] Footer: "Program Pilot Terbatas Ramadan 2027 • Kuota 1–3 Sekolah Mitra (Tanpa Biaya)" → "Ajakan Terbatas Ramadan 2027 • Kuota 1–3 Sekolah (Tanpa Biaya)".

### T7. Kontak developer
- [ ] Di Contact (atau footer): blok "Dikembangkan oleh EDILAKSO GROUP" dengan email `edilaksogroup@gmail.com` (mailto) dan WhatsApp `https://wa.me/6289668501500`.

### T8. Verifikasi
- [ ] `npm install` (tanpa mengubah lockfile), `npm run lint`, `npm run build`.
- [ ] Cek grep: tidak ada `pilot` di teks tampilan; tidak ada `6281234567890`.
- [ ] Cek visual di lebar 390 dan 1280 (bingkai, jadwal, footer).
- [ ] Sesuai aturan tim: tidak ada klaim "dilatih" pada teks landing.

## Di luar scope (belum diputuskan)
- Chatbot / Tanya sungguhan (backend belum selesai).
- Commit dan push: repo ini hanya bisa dibaca dari sesi ini. Perubahan dikirim sebagai patch.

## Pertanyaan terbuka
1. Repo landing utama: `lippbyte/al-hikmah-landpage` (dipakai task ini) atau `inouerakan/al-hikmah` (versi lama dengan PhoneFrame dan PrayerHijri)?
2. Teks pada T6 (judul dan ajakan) dipakai sebagai usulan awal; mohon konfirmasi.
