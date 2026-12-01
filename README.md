# Simulasi Random Forest

Web simulasi Random Forest dengan Entropy, Gain, Split Info dan Gain Ratio (C4.5).
Studi kasus: prediksi mahasiswa lulus tepat waktu (14 data, 4 atribut).

## Struktur
```
index.html            halaman utama
css/style.css         tampilan
js/data.js            dataset dan nilai atribut
js/randomforest.js    bootstrap, entropy, gain ratio, pohon, voting, UI
.github/workflows/    deploy otomatis ke GitHub Pages
```

## Menjalankan
- Buka `index.html` di browser, atau
- `npm start` (membutuhkan Node.js)

## Deploy (GitHub Pages)
1. Push ke repository GitHub (branch `main`).
2. Settings > Pages > Source: **GitHub Actions**.
3. Alamat: `https://USERNAME.github.io/NAMA-REPO/`

## Mengganti studi kasus
Ubah `F`, `V`, `D` dan `T` di `js/data.js`. Label kelas harus bernilai `Ya` atau `Tidak`.
