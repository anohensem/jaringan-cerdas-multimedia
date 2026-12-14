# Platform Jaringan Cerdas Multimedia

Platform web interaktif bertema **Keindahan Laut (Living Ocean Game World)** yang menyajikan **11 karya praktikum & permainan Jaringan Cerdas Multimedia** milik **M. Handriano Marceleno (NIM 2390343079)**.

Seluruh karya dapat **langsung dijalankan dan dimainkan di dalam platform** hanya dengan mengklik kartunya — tanpa memerlukan PHP, MySQL, atau database eksternal!

---

## Daftar 11 Karya Interaktif

| No | Nama Karya | Kategori | Jalankan Langsung |
|---|---|---|---|
| 01 | **Manajemen Aset Multimedia** | Web & Media | Galeri gambar & pemutar MP3 + unggah aset |
| 02 | **AI Network & Server Scanner** | AI & Alat | Resolusi DNS/IP, latensi TCP & analisis server real-time |
| 03 | **Quiz Seru Interaktif** | AI & Alat | Kuis interaktif berwaktu + skor otomatis |
| 04 | **TTS Generator & Flashcard** | Audio | Konversi teks ke suara Bahasa Indonesia + flashcard |
| 05 | **Game Vision AI Multi-Target** | AI & Alat | Deteksi objek AI berbasis TensorFlow.js MobileNet |
| 06 | **Catur** | Permainan | Papan catur interaktif di browser |
| 07 | **WebAmp Music Player** | Audio | Pemutar musik digital + spectrum visualizer |
| 08 | **Snake Neon Arcade** | Permainan | Gim arkade ular bercahaya |
| 09 | **Teka-Teki Silang 25×25** | Permainan | Papan teka-teki silang skala 25×25 |
| 10 | **MONOLITH Puzzle** | Permainan | Puzzle blok kaca obsidian |
| 11 | **MediaVault Library** | Web & Media | Pustaka video & gambar interaktif + CRUD |

---

## Fitur Platform
- **Wallpaper Laut Bergerak Hidup (60fps Canvas)**: Sinar matahari bawah laut bergoyang, kawanan ikan berwarna berenang berlapis (bereaksi terhadap kursor!), pari manta melintas, ubur-ubur berdenyut, gelembung naik, plankton bercahaya, serta rumput laut & terumbu karang bergoyang.
- **3 Suasana Tema Laut**: Tombol **Ganti Tema** (*Terumbu Karang*, *Laut Dalam*, *Senja Samudra*).
- **Arena Kartu Interaktif**: Geser kartu secara bebas (*Drag & Drop*), tombol **Rapikan** dan **Acak**, filter kategori, serta marquee shortcut yang bisa diklik.
- **Eksekusi Langsung (Live Runner)**: Klik kartu mana saja untuk langsung memainkan/menjalankan aplikasi di jendela modal, lengkap dengan tombol *Ulangi*, *Layar Penuh*, dan *Unduh ZIP*.

---

## Menjalankan di Lokal

```bash
npm install
npm run dev
```

Buka browser ke: **http://localhost:3000**

---

## Cara Hosting ke Vercel (Gratis, Tanpa Setup Database / ENV)

1. Push folder proyek ini ke repository GitHub Anda:
   ```bash
   git init
   git add .
   git commit -m "feat: Platform Jaringan Cerdas Multimedia"
   git branch -M main
   git remote add origin https://github.com/USERNAME_ANDA/jaringan-cerdas-multimedia.git
   git push -u origin main
   ```
2. Login ke [https://vercel.com](https://vercel.com) menggunakan akun GitHub.
3. Klik **Add New → Project**, pilih repository `jaringan-cerdas-multimedia`, lalu klik **Import**.
4. Tidak perlu mengisi Environment Variables apa pun — langsung klik **Deploy**!
5. Dalam 1–2 menit, website langsung live dan semua 11 karya bisa langsung dijalankan oleh siapa saja.
