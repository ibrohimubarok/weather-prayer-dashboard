# Weather & Prayer Dashboard

Dashboard web untuk melihat **cuaca** dan **jadwal sholat** berdasarkan kota yang dicari. Dibuat dengan React dan memakai API publik tanpa API key.

![Tampilan terang](docs/light.png)
![Tampilan gelap](docs/dark.png)

## Fitur

- Pencarian kota dengan hasil dari geocoding
- Cuaca terkini untuk kota terpilih: suhu, kelembapan, kecepatan angin, dan kondisi cuaca
- Jadwal sholat harian (Subuh, Dzuhur, Ashar, Maghrib, Isya) berdasarkan koordinat kota
- Mode gelap: pada kunjungan pertama mengikuti pengaturan sistem, lalu pilihanmu diingat di browser
- Indikator loading dan pesan error yang terpisah untuk cuaca dan jadwal sholat, sehingga kegagalan satu layanan tidak memengaruhi yang lain
- Menyimpan kota terakhir yang dipilih, jadi data langsung tampil saat aplikasi dibuka lagi

## Teknologi

| Bagian | Teknologi |
|---|---|
| Bahasa | JavaScript (ES6+) |
| Library UI | React |
| Build tool | Vite |
| Cuaca & geocoding | [Open-Meteo API](https://open-meteo.com/) |
| Jadwal sholat | [Aladhan API](https://aladhan.com/prayer-times-api) |

Kedua API gratis dan tidak membutuhkan API key.

## Menjalankan Proyek

Prasyarat: [Node.js](https://nodejs.org/) versi LTS terbaru.

```bash
# clone repositori
git clone https://github.com/ibrohimubarok/weather-prayer-dashboard.git
cd weather-prayer-dashboard

# pasang dependensi
npm install

# jalankan server development
npm run dev
```

Buka `http://localhost:5173` di browser.

## Struktur Folder
 
```
src/
├── components/
│   ├── SearchBar.jsx       # input pencarian kota
│   ├── WeatherCard.jsx     # tampilan data cuaca
│   └── PrayerTimes.jsx     # tampilan jadwal sholat
├── services/
│   └── api.js              # fungsi pemanggil API (geocoding, cuaca, sholat)
├── utils/
│   ├── weatherCodes.js     # terjemahan kode cuaca WMO ke teks dan ikon
│   ├── formatDate.js       # format tanggal untuk Aladhan (HH-BB-TTTT)
│   └── storage.js          # simpan dan baca kota terakhir di localStorage
├── App.jsx                 # state utama dan penghubung antar komponen
├── App.css                 # gaya komponen
├── index.css               # variabel warna, tema terang/gelap, gaya dasar
└── main.jsx
```

## Keterbatasan yang Diketahui
 
- Tanggal yang dikirim ke Aladhan diambil dari jam browser, bukan dari zona waktu kota yang dipilih. Untuk kota di Indonesia hal ini tidak berpengaruh, tetapi untuk kota di zona waktu yang jauh berbeda, jadwal bisa mengikuti tanggal yang salah mendekati pergantian hari.
- Jadwal sholat hanya menampilkan hari ini, tanpa pilihan tanggal lain.
- Tabel kode cuaca belum mencakup semua kode WMO (misalnya salju).

## Rencana Pengembangan
 
- [ ] Prakiraan cuaca beberapa hari ke depan
- [ ] Hitung mundur menuju waktu sholat berikutnya
- [ ] Pilihan unit suhu (Celsius/Fahrenheit)
- [ ] Menyelaraskan tanggal jadwal sholat dengan zona waktu kota
- [ ] Pilihan metode perhitungan sholat
- [ ] Deploy dan tautan demo

## Sumber Data

- Data cuaca dan geocoding oleh [Open-Meteo](https://open-meteo.com/)
- Jadwal sholat oleh [Aladhan](https://aladhan.com/)
