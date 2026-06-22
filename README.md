# Rafli & Lia's 4th Anniversary Website 🌸

Website perayaan anniversary romantis yang ke-4 tahun khusus dirancang dengan penuh cinta untuk **Rafli & Lia**. Website ini memiliki desain modern yang responsif, visual piringan hitam interaktif, album galeri ber-lightbox, serta surat cinta terbuat dari tekstur perkamen interaktif.

---

## ✨ Fitur-fitur Utama
1. **Interactive Audio Safeguards (MusicPlayer)**: Memotong pemblokiran kebijakan autoplay browser secara otomatis melalui modal sambutan awal yang lembut, disusul lagu romantis instrumental bawaan.
2. **Falling Blossom Particles (FloatingPetals)**: Animasi kelopak bunga/hati yang rontok dan bergoyang secara alami di latar belakang.
3. **Memories Grid (Galeri Kenangan)**: Grid galeri modern dengan 9 kartu momen bertema ceria, dilengkapi dengan modal Lightbox interaktif.
4. **Music Highlights (Lagu Kita)**: Tiga lagu romantis representatif lengkap dengan piringan piringan hitam (vinyl) 3D yang berputar aktif saat disentuh kursor, diimbangi visualisator gelombang suara dinamis.
5. **Interactive Wax Letter (Surat Cinta)**: Amplop interaktif yang terbuka secara otomatis, membentangkan surat cinta bermotif klasik dan berstempel lilin (wax seal).

---

## 🛠️ Cara Menjalankan Secara Lokal

### Prasyarat
Pastikan Anda sudah menginstal [Node.js](https://nodejs.org/) di perangkat Anda.

### Langkah-Langkah
1. **Ekstrak atau Clone Kode Sumber**:
   Pastikan folder utama dibuka di terminal pilihan Anda.

2. **Pasang Dependensi**:
   ```bash
   npm install
   ```

3. **Jalankan Developer Server**:
   ```bash
   npm run dev
   ```
   Buka peramban (browser) Anda di: `http://localhost:3000`

4. **Kompilasi/Build untuk Produksi**:
   ```bash
   npm run build
   ```

---

## 📸 Cara Mengganti Foto / Album Galeri

Secara default, Galeri di dalam website ini menggunakan gradasi warna pastel dan ikon kamera sebagai placeholder yang menawan. Jika ingin menggantinya dengan foto kenangan Rafli & Lia yang asli:

1. Buat direktori bernama `photos` di dalam `/public/assets/` jika belum ada:
   ```
   public/assets/photos/
   ```
2. Taruh foto-foto pilihan Anda di dalam folder tersebut dan beri nama persis seperti di bawah ini (gunakan format `.jpg`):
   - `photo1.jpg` (untuk Hari Pertama 🌹)
   - `photo2.jpg` (untuk Petualangan Kita 🗺️)
   - `photo3.jpg` (untuk Keseharianmu ☀️)
   - `photo4.jpg` (untuk Tertawa Bersama 😂)
   - `photo5.jpg` (untuk Liburan Bareng ✈️)
   - `photo6.jpg` (untuk Momen Favorit ⭐)
   - `photo7.jpg` (untuk Date Night 🕯️)
   - `photo8.jpg` (untuk Kejutan Kecil 🎁)
   - `photo9.jpg` (untuk Dan Masih Banyak Lagi 💕)

3. Di dalam file `/src/pages/Gallery.tsx`, hapus atau komentari elemen placeholder visual gradasi dan aktifkan tag gambar (`<img>`) yang telah disediakan di komentar kode tersebut.

---

## 🎵 Cara Mengganti Lagu Latar Belakang (BGM)

1. Buat folder bernama `songs` di dalam `/public/assets/` jika belum ada:
   ```
   public/assets/songs/
   ```
2. Tempatkan lagu instrumental romantis pilihan Anda ke dalam folder tersebut dan namai berkasnya menjadi:
   ```
   background.mp3
   ```
3. Buka file `/src/components/MusicPlayer.tsx`, lalu ubah atribut `src` pada tag `<audio>` dari tautan Mixkit default menjadi path lokal Anda:
   ```tsx
   src="/assets/songs/background.mp3"
   ```

---

Dibuat dengan segenap 🤍 untuk kebahagiaan Rafli & Lia selamanya!
