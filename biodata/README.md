# Biodata Website

Website statis sederhana berisi halaman biodata.

## Struktur

- `index.html`
- `style.css`
- `script.js`

## Cara menjalankan di komputer lain

1. Salin seluruh folder `biodata` ke komputer tujuan.
2. Buka folder tersebut.
3. Pilih salah satu cara di bawah ini:

### Cara A: Buka langsung tanpa server

- Double-click `index.html`, atau
- Drag `index.html` ke browser.

### Cara B: Jalankan dengan server lokal sederhana

Jika ingin menggunakan server lokal:

- **Dengan Node/npm** (jika sudah terpasang):
  ```bash
  npx serve .
  ```
- **Dengan Python 3**:
  ```bash
  python -m http.server
  ```
  Lalu buka `http://localhost:8000` di browser.

## Mengedit isi

Semua konten berada di file `index.html`. Ubah teks langsung di sana.

Gambar atau file tambahan dapat diletakkan di dalam folder yang sama dan dipanggil dari `index.html` jika diperlukan.
