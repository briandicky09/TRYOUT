<div align="center">

<img src="public/favicon.svg" alt="Tryout Kedinasan Logo" width="84" />

<h3>Tryout Kedinasan 2026 — Simulasi Ujian CPNS/Kedinasan Otomatis Berbasis Gemini AI</h3>

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Vite](https://img.shields.io/badge/Vite-8.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-%40google%2Fgenai-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)](https://ai.google.dev)

<p>
  <a href="#fitur-utama">Fitur Utama</a> •
  <a href="#alur-ujian">Alur Ujian</a> •
  <a href="#tech-stack--struktur">Tech Stack</a> •
  <a href="#cara-menjalankan">Cara Menjalankan</a>
</p>

</div>

---

## Tentang Tryout Kedinasan 2026

**Tryout Kedinasan 2026** adalah platform simulasi ujian Seleksi Calon Pegawai Negeri Sipil (CPNS / Sekolah Kedinasan) sebanyak **110 soal** dengan generator soal otomatis real-time menggunakan **Google Gemini API (`@google/genai`)**, rendering rumus matematika **KaTeX**, state management **Zustand**, dan analitik skor TWK, TIU, serta TKP.

---

## Fitur Utama

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>Generator Soal AI &amp; Simulasi Ujian</h3>
      <ul>
        <li><b>Generate Soal Otomatis (110 Soal)</b>: Modul <code>ai.ts</code>, <code>blueprint.ts</code>, dan <code>questionValidator.ts</code> menghasilkan paket soal <b>TWK</b>, <b>TIU</b>, dan <b>TKP</b> yang terstruktur.</li>
        <li><b>Render Soal Matematis (KaTeX)</b>: Komponen <code>MathRenderer.tsx</code> merender persamaan TIU numerik &amp; logika dengan rapi.</li>
        <li><b>Antarmuka Ujian Lengkap</b>: Halaman <code>GenerateTryout</code>, <code>Tryout</code> (pengerjaan soal), serta timer &amp; navigasi responsif lintas perangkat.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>Penilaian Real-Time &amp; Evaluasi</h3>
      <ul>
        <li><b>Penilaian Instan (<code>scoring.ts</code>)</b>: Hitung skor TWK, TIU, dan TKP langsung setelah selesai lengkap dengan ambang batas kelulusan.</li>
        <li><b>Review &amp; Riwayat Tryout</b>: Halaman <code>Result</code>, <code>Review</code> (pembahasan jawaban), dan <code>History</code> untuk melacak perkembangan skor.</li>
        <li><b>Zustand Store Persisten</b>: Penyimpanan progres &amp; riwayat pengerjaan secara responsif melalui <code>useTryoutStore.ts</code>.</li>
      </ul>
    </td>
  </tr>
</table>

---

## Alur Ujian

```mermaid
flowchart LR
    A["Beranda & Dashboard\nPilih Mode Tryout"] --> B["GenerateTryout\nGemini API + Blueprint TWK/TIU/TKP"]
    B --> C["Simulasi Tryout (110 Soal)\nKaTeX Math & State Zustand"]
    C --> D["Real-Time Scoring\nHasil SKD & Riwayat (Result · History)"]
    D --> E["Review Pembahasan\nAnalisis Jawaban"]
```

---

## Tech Stack &amp; Struktur

| Lapisan | Teknologi |
| :--- | :--- |
| **Framework &amp; Bahasa** | React `19.2` • TypeScript `~6.0` • Vite `^8.2` • React Router `v7` |
| **AI &amp; Matematika** | `@google/genai` (`^2.17`) • `katex` + `react-katex` |
| **State &amp; Styling** | `zustand` (`^5.0`) • Tailwind CSS `^4.3` • `lucide-react` • `clsx` + `tailwind-merge` |
| **Linting** | `oxlint` (`.oxlintrc.json`) |

<details>
<summary><b>Struktur Direktori <code>src/</code></b></summary>

```text
TRYOUT/
├── public/                      # favicon.svg & icons.svg
├── src/
│   ├── components/              # Layout, MathRenderer, ui/Button, ui/Card
│   ├── pages/                   # Home, Dashboard, GenerateTryout, Tryout, Result, Review, History
│   ├── services/                # ai.ts (Gemini) & blueprint.ts
│   ├── store/useTryoutStore.ts  # State tryout & riwayat
│   ├── utils/scoring.ts         # Kalkulasi skor TWK/TIU/TKP
│   └── validators/              # questionValidator.ts
├── package.json & vite.config.ts
└── LICENSE                      # MIT License
```

</details>

---

## Cara Menjalankan

```powershell
git clone https://github.com/briandicky09/TRYOUT.git
cd TRYOUT
npm install
```
1. Dapatkan API Key dari [Google AI Studio](https://aistudio.google.com/app/apikey), lalu buat file `.env`:
   ```env
   VITE_GEMINI_API_KEY=your_api_key_here
   ```
2. Jalankan server pengembangan atau build produksi:
```powershell
npm run dev      # http://localhost:5173
# Verifikasi kualitas & build:
npm run lint
npm run build
```

<div align="center">
  <br />
  <img src="public/favicon.svg" alt="Tryout Icon" width="40" />
  <br />
  <sub>Built with React 19, TypeScript &amp; Google Gemini — Tryout Kedinasan 2026</sub>
</div>
