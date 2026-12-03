# 🎵 Ambon Music Intelligence

Katalog digital dan dashboard data lagu daerah Ambon.
*Dari Data ke Budaya: Mendigitalisasi Suara Ambon.*

Website statis (tanpa server) yang membaca data dari Google Sheet, membersihkannya di browser
(standarisasi ID `AMB02` menjadi `AMB-0002`, normalisasi nama pencipta, validasi tahun dan link Drive),
lalu menampilkan KPI, grafik, katalog pencarian, dan peringatan kualitas data.

## Struktur

```
ambon-music-intelligence/
├── index.html                       # halaman utama
├── assets/
│   ├── config.js                    # ID Google Sheet & pengaturan
│   ├── app.js                       # logika: parsing, cleaning, grafik, katalog
│   └── style.css                    # tampilan (mode terang/gelap otomatis)
├── data/
│   └── lagu.csv                     # snapshot cadangan dari Google Sheet
├── notebooks/
│   └── Ambon_Music_Intelligence.ipynb   # pipeline Python untuk Google Colab
├── .github/workflows/update-data.yml    # auto-update snapshot tiap 6 jam
├── .nojekyll
└── README.md
```

## Alur data

```
Google Sheet --(fetch langsung)--> app.js --> cleaning --> dashboard + katalog
      |                               ^
      +-(GitHub Actions, 6 jam)--> data/lagu.csv   (dipakai jika Sheet tidak bisa diakses)
```

## Deploy ke GitHub Pages

1. Buat repository **public** di GitHub, misalnya `ambon-music-intelligence`.
2. Upload semua isi folder ini (termasuk folder tersembunyi `.github` dan file `.nojekyll`).
   Via terminal:
   ```bash
   git init
   git add .
   git commit -m "first commit"
   git branch -M main
   git remote add origin https://github.com/USERNAME/ambon-music-intelligence.git
   git push -u origin main
   ```
3. Buka **Settings > Pages**. Pada *Build and deployment* pilih **Deploy from a branch**,
   branch **main**, folder **/ (root)**, lalu **Save**.
4. Tunggu 1-2 menit. Situs tampil di `https://USERNAME.github.io/ambon-music-intelligence/`.
5. Buka **Settings > Actions > General > Workflow permissions**, pilih **Read and write permissions**
   agar update snapshot otomatis bisa melakukan commit.

## Syarat Google Sheet

- Share sheet sebagai **Anyone with the link > Viewer**.
- Nama kolom: `Timestamp`, `Id_Lagu`, `Judul Lagu`, `Pencipta`, `Sumber_Pengumpulan`, `Tahun_Rilis`, `Pengumpulan Data`.
- Link arsip Drive juga harus dibagikan "Anyone with the link" agar tombol *Buka arsip* bisa dipakai pengunjung.
- Jika data ada di tab selain yang pertama, isi `gid` di `assets/config.js`
  (angka setelah `gid=` pada URL tab tersebut).

## Jalankan di komputer sendiri

```bash
python -m http.server 8000
# buka http://localhost:8000
```
Jangan buka `index.html` dengan klik dua kali; browser memblokir pengambilan data dari file lokal.

## Notebook Colab

`notebooks/Ambon_Music_Intelligence.ipynb` berisi pipeline Python (cleaning, SQLite, dashboard Plotly, export).
Buka di colab.research.google.com lewat *File > Upload notebook*.

## Catatan

- Pastikan Anda memiliki izin atas arsip audio/video sebelum dipublikasikan.
- Ganti `USERNAME` pada perintah di atas dengan nama akun GitHub Anda.
