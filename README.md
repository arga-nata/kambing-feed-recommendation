# Kambing Feed Recommendation

Aplikasi rekomendasi kebutuhan pakan kambing harian berbasis metode Fuzzy Mamdani.

## Tentang

Aplikasi ini menghitung rekomendasi pakan berdasarkan:

- Umur kambing
- Berat badan
- Jenis kambing

Hasil rekomendasi mencakup:

- Silase
- Konsentrat
- Hijauan segar

Aplikasi juga menyediakan fitur konversi dosis pakan berdasarkan ekuivalensi bahan kering.

## Metode

Alur perhitungan:

1. Fuzzifikasi umur dan berat badan
2. Inferensi menggunakan rule base Fuzzy Mamdani
3. Agregasi output
4. Defuzzifikasi dengan metode centroid
5. Perhitungan total bahan kering berdasarkan berat badan
6. Konversi bahan kering ke pakan segar

## Teknologi

- HTML
- Tailwind CSS
- Vanilla JavaScript
- LocalStorage
- Fuzzy Mamdani

## Menjalankan Project

Install dependency:

```bash
npm install
```

Build Tailwind CSS:

```bash
npm run build
```

Jalankan server lokal:

```bash
python -m http.server 3000
```

Buka halaman aplikasi:

```text
http://127.0.0.1:3000/home.html
```

## Struktur Project

```text
.
├── assets/
├── dist/
│   └── output.css
├── partials/
│   └── navbar.html
├── src/
│   └── input.css
├── hitung.html
├── home.html
├── script.js
└── package.json
```

## Catatan

Hasil rekomendasi bergantung pada rule base, fungsi keanggotaan, fraksi bahan kering, dan konstanta kebutuhan bahan kering yang digunakan dalam aplikasi.
