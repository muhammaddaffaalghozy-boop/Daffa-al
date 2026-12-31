# Portofolio Link-in-Bio — Muhammad Daffa Al-ghozy (@mr.alghozy)

Website portofolio satu halaman berbasis HTML, CSS, dan JavaScript murni yang siap langsung di-hosting gratis di **GitHub Pages**.

## Struktur File
```
.
├── index.html
├── style.css
├── script.js
├── data.js         ← Edit semua teks, link, sosmed, dan proyek di sini
├── assets/
│   └── profile.jpg ← Letakkan foto profil kamu di sini
└── README.md
```

## Cara Mengganti Data & Foto
1. Buka file `data.js`.
2. Ubah teks pada `profile`, `whatsapp`, `socials`, `projects`, atau `websites`.
   - Bagian yang datanya dikosongkan (`""` atau `[]`) otomatis disembunyikan.
3. Simpan foto profil kamu dengan nama `profile.jpg` di dalam folder `assets/`.
   - Jika foto belum dipasang, halaman otomatis menampilkan placeholder monogram `DA`.

## Cara Upload ke GitHub & Aktifkan GitHub Pages
1. Login ke [GitHub](https://github.com) lalu klik **New repository**.
2. Beri nama repositori (misal: `mr-alghozy-portfolio` atau `usernamekamu.github.io`), pilih **Public**, lalu klik **Create repository**.
3. Klik **uploading an existing file**, tarik seluruh file (`index.html`, `style.css`, `script.js`, `data.js`, dan folder `assets/`), lalu klik **Commit changes**.
4. Masuk ke menu **Settings → Pages**.
5. Di bagian **Build and deployment / Branch**, pilih **main** dan folder **/ (root)**, lalu klik **Save**.
6. Tunggu sekitar 1–2 menit, tautan website online kamu akan muncul di halaman tersebut!
