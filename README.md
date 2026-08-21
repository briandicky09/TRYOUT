# Tryout Kedinasan 2026

Simulasi ujian Seleksi Calon Pegawai Negeri Sipil (CPNS) 2026 dengan sistem otomatis berbasis **AI Gemini CLI**. Platform ini menghadirkan pengalaman tryout yang mendekati ujian asli dengan soal-soal yang di-generate secara real-time.

## 📋 Informasi Tryout

- **Total Soal**: 110 Soal
- **Komposisi Soal**:
  - **TKP (Tes Karakteristik Pribadi)**: Mengukur integritas, komitmen, dan dedikasi pada pelayanan publik
  - **TWK (Tes Wawasan Kebangsaan)**: Menguji pemahaman tentang sejarah, nilai-nilai Pancasila, dan NKRI
  - **TIU (Tes Intelegensi Umum)**: Mengukur kemampuan verbal, numerik, dan figural
  - **Soal Sisanya**: Disesuaikan dengan kebutuhan dan perkembangan terkini

## 🚀 Fitur Utama

- ✅ **Soal Auto-Generated**: Menggunakan Gemini CLI untuk generate soal secara otomatis
- ✅ **Real-time Scoring**: Sistem penilaian instan dengan feedback detail
- ✅ **Responsive Design**: Kompatibel dengan desktop, tablet, dan mobile
- ✅ **Progress Tracking**: Pantau progress dan analisis kinerja Anda
- ✅ **Interaktif & User-Friendly**: Antarmuka yang intuitif dan mudah digunakan

## 🛠️ Tech Stack

- **Frontend**: React + TypeScript + Vite
- **AI Integration**: Google Gemini API (via Gemini CLI)
- **Styling**: CSS + Tailwind CSS
- **Build Tool**: Vite
- **State Management**: React Hooks

## 📊 Komposisi Bahasa

- TypeScript: 74.8%
- JavaScript: 19.3%
- CSS: 5.5%
- HTML: 0.4%

## 🎯 Cara Menggunakan

### Prerequisites
- Node.js (v16 atau lebih tinggi)
- npm atau yarn
- Google Gemini API Key

### Instalasi

```bash
# Clone repository
git clone https://github.com/briandicky09/tryout-kedinasan-2026.git

# Masuk ke directory
cd tryout-kedinasan-2026

# Install dependencies
npm install
```

### Setup Gemini API

1. Dapatkan API Key dari [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Buat file `.env` di root project:
   ```env
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

### Development

```bash
# Jalankan dev server
npm run dev

# Server akan berjalan di http://localhost:5173
```

### Build untuk Production

```bash
# Build project
npm run build

# Preview build
npm run preview
```

## 📖 Dokumentasi Fitur

### Generate Soal
Soal di-generate menggunakan Gemini CLI dengan prompt yang terstruktur untuk memastikan kualitas dan relevansi soal dengan standar CPNS.

### Sistem Penilaian
- Setiap soal bernilai poin yang sama
- Skoring otomatis untuk jawaban yang benar
- Analisis detail untuk setiap kategori (TKP, TWK, TIU)

### Fitur Pembelajaran
- Review soal yang dijawab salah
- Penjelasan detail untuk setiap jawaban
- Tips dan trik untuk meningkatkan skor

## 🤝 Kontribusi

Kami terbuka untuk kontribusi! Jika Anda ingin menambahkan fitur atau memperbaiki bug:

1. Fork repository ini
2. Buat branch fitur (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📝 License

Proyek ini dilisensikan di bawah MIT License - lihat file [LICENSE](LICENSE) untuk detailnya.

## ⚠️ Disclaimer

Tryout ini adalah simulasi dan tidak secara resmi berafiliasi dengan BKN atau lembaga pemerintah terkait. Soal-soal yang di-generate adalah untuk tujuan pembelajaran dan persiapan ujian semata.

## 📞 Kontak & Support

Jika ada pertanyaan atau saran, silakan hubungi melalui:
- Issues: [GitHub Issues](https://github.com/briandicky09/tryout-kedinasan-2026/issues)
- Discussions: [GitHub Discussions](https://github.com/briandicky09/tryout-kedinasan-2026/discussions)

---

**Selamat belajar dan semoga sukses dalam ujian CPNS 2026!** 🎓
