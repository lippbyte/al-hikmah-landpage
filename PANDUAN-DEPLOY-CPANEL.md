# Deploy landing page Al-Hikmah ke cPanel

Paket `al-hikmah-cpanel.zip` berisi hasil build landing page saat paket dibuat. Upload isi paket ke document root domain atau subdomain khusus Al-Hikmah. Paket ini ditujukan untuk situs pada root domain/subdomain (contoh `https://alhikmah.example.com/`), bukan subfolder URL. Hosting hanya perlu melayani file statis; tidak memerlukan Node.js, database, atau backend untuk landing page ini.

## Langkah di cPanel

1. Siapkan nama domain atau subdomain yang akan digunakan dan pastikan DNS-nya diarahkan ke hosting Jagoan Hosting. Gunakan data DNS/IP yang diberikan penyedia hosting dan kelola record di penyedia DNS aktif; jangan mengganti record situs atau email lain tanpa memastikan dampaknya.
2. Di **Domains**, jika domain belum terdaftar di akun, pilih **Create a New Domain** dan masukkan namanya tanpa `https://` atau garis miring. Untuk situs Al-Hikmah yang terpisah, biarkan **Share document root** tidak dicentang. Periksa document root yang dibuat cPanel dan catat lokasinya. Jangan gunakan root bersama `lippbyte.my.id` jika isinya harus berbeda. Jika domain sudah ada, gunakan document root yang tercantum pada daftar Domains.
3. Di **File Manager**, buka document root domain tersebut. Jika sudah ada situs atau file, buat cadangan terlebih dahulu dan pastikan foldernya benar sebelum mengganti file.
4. Upload `al-hikmah-cpanel.zip`, pilih file tersebut, lalu **Extract** di document root. Pastikan `index.html` dan folder `assets` langsung berada di document root, bukan di dalam folder tambahan. Setelah berhasil, hapus ZIP dari server agar paket tidak tersedia untuk publik.
5. Pastikan DNS sudah mengarah dengan benar, lalu periksa/aktifkan sertifikat di menu **Free SSL** atau fitur SSL yang disediakan hosting. Setelah sertifikat aktif, buka situs lewat HTTPS dan aktifkan pengalihan HTTPS jika tersedia.
6. Periksa tampilan desktop dan ponsel, logo, navigasi, jadwal sholat, tombol WhatsApp, dan email. Jika ada masalah, periksa document root, DNS, SSL, dan cache browser.

## Sebelum publikasi

- Pastikan nomor WhatsApp `+62 896-6850-1500` dan email `edilaksogroup@gmail.com` di `src/config.js` memang benar.
- Jadwal sholat dihitung di browser untuk Jakarta dan Bandung; cocokkan dengan sumber jadwal resmi yang dipilih sebelum mengandalkannya. Tanggal Hijriah ditampilkan sebagai perkiraan.
- Font Google memerlukan koneksi ke Google Fonts. Periksa hasilnya pada jaringan yang digunakan pengunjung.
- Paket ini hanya landing page; aplikasi dan backend di folder proyek lain tidak termasuk.

## Memperbarui paket

Setelah perubahan sumber, jalankan `npm run build` di folder `al-hikmah`, kemudian buat ZIP baru dari **isi** folder `dist` (bukan folder `dist` itu sendiri). Upload dan ekstrak ulang ke document root yang benar. Simpan cadangan file lama sebelum mengganti.

Referensi: [cPanel File Manager](https://docs.cpanel.net/cpanel/files/file-manager/), [pengelolaan domain cPanel](https://docs.cpanel.net/cpanel/domains/domains/manage-the-domain/130/).
