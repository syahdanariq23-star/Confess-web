# Untuk Kamu ❤️ — Website Interaktif

Website statis (HTML/CSS/JS murni, tanpa backend) untuk momen spesial: PIN lock →
ucapan → pertanyaan dengan tombol "Tidak" yang kabur → confetti → galeri kenangan →
halaman penutup.

## Struktur folder

```
project/
│── index.html      → struktur halaman
│── style.css        → semua tampilan & animasi (tema warna via CSS variables)
│── script.js         → semua logika + CONFIG (tempat kamu mengedit isi)
│── assets/
│     ├── music.mp3          → lagu latar (opsional, ganti dengan file kamu)
│     ├── images/            → foto-foto galeri
│     ├── icons/             → ikon tambahan (opsional)
│     └── sounds/click.mp3, yes.mp3 → efek suara (opsional)
└── README.md
```

## Cara mengganti isi (TANPA edit struktur kode)

Buka `script.js`, semua yang perlu kamu ubah ada di objek `CONFIG` pada
bagian paling atas file:

- `pin` → PIN 4 digit
- `greetingTitle`, `greetingSubtitle` → teks halaman ucapan
- `questionTitle`, `yesButtonText`, `noButtonText`, `teaseTexts` → halaman pertanyaan
- `celebrationTitle`, `celebrationSubtitle` → halaman setelah "Iya"
- `slides` → array foto galeri, tambah/hapus objek untuk mengubah jumlah slide:
  ```js
  slides: [
    { photo: "assets/images/foto1.jpg", title: "Judul", description: "Deskripsi" }
  ]
  ```
- `finalTitle`, `finalSubtitle` → halaman penutup
- `emojis` → array emoji dipakai di floating hearts & halaman akhir
- `colors` → semua warna website (hex)
- `loadingDurationMs`, `dodgeMaxAttempts`, `vibrateOnWrongPin`, `particleCount` → perilaku/animasi

Ganti foto: taruh file di `assets/images/` lalu sesuaikan path di `slides`.
Ganti musik: ganti file `assets/music.mp3` (nama file harus sama, atau ubah
`src` di `index.html` pada tag `<audio id="bgMusic">`).

## Menjalankan secara lokal

Cukup buka `index.html` langsung di browser, atau jalankan local server
sederhana (disarankan karena beberapa browser membatasi audio/file lokal):

```
npx serve .
```

## Deploy

Tidak perlu build step atau konfigurasi tambahan — cukup upload folder ini ke:

- **GitHub Pages**: push ke repo, aktifkan Pages dari branch utama.
- **Netlify**: drag-and-drop folder ke Netlify Drop, atau hubungkan repo.
- **Vercel**: `vercel deploy` dari dalam folder project, pilih "Other" sebagai framework.

## Catatan

- Website mobile-first & responsive, sudah diuji layoutnya untuk lebar layar
  kecil (iPhone SE ke atas) hingga desktop.
- Menghormati preferensi `prefers-reduced-motion` pengguna.
- Jika file `assets/music.mp3` atau foto belum diisi, website tetap berjalan
  normal (gambar akan menampilkan gradient placeholder, musik akan gagal
  diam-diam tanpa error yang mengganggu pengguna).
