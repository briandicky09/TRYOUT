import fs from 'fs';
import { GoogleGenAI } from '@google/genai';

const envContent = fs.readFileSync('.env.local', 'utf-8');
let apiKey = '';
for (const line of envContent.split('\n')) {
  if (line.startsWith('VITE_AI_API_KEY=')) {
    apiKey = line.split('=')[1].trim();
  }
}

if (!apiKey) {
  console.error("API Key missing");
  process.exit(1);
}

const prompt = `
Anda adalah pembuat soal Try Out SKD Kedinasan profesional.
Tugas Anda adalah membuat TEPAT 10 soal TIU BARU, ORIGINAL, dan TIDAK DUPLIKAT.
Soal-soal ini harus berkualitas tinggi, membutuhkan nalar (HOTS), tidak bias, dan tidak menggunakan angka-angka yang artifisial secara berlebihan.
Hasilkan 10 soal ini dengan mematuhi pola-pola berikut (masing-masing 1 soal):

1. Perbandingan kuantitatif (P/Q atau X/Y).
2. Aritmatika pecahan / desimal / campuran (kontekstual/cerita).
3. Perbandingan senilai (Direct proportion).
4. Perbandingan berbalik nilai (Inverse proportion).
5. Pekerjaan / produktivitas (misal: tambahan pekerja atau waktu yang dibutuhkan).
6. Kecepatan-Jarak-Waktu (misal: menyusul atau berpapasan).
7. Logika rute / jalur perjalanan dengan kendala/syarat.
8. Deret angka (dengan pola logis konsisten, tidak ambigu).
9. Analogi verbal / silogisme / hubungan kalimat (bukan sekadar sinonim/antonim).
10. Posisi duduk / urutan posisi (logika analitik).

SKEMA JSON:
Output harus BERUPA ARRAY of OBJECTS dengan persis 10 objek. Format masing-masing objek:
{
  "category": "TIU",
  "subcategory": "Deskripsi singkat subkategori (misal: Kecepatan Jarak Waktu)",
  "questionType": "multiple_choice",
  "difficulty": "medium", // atau hard
  "question": "Teks pertanyaan",
  "options": [
    { "id": "A", "text": "Pilihan A" },
    { "id": "B", "text": "Pilihan B" },
    { "id": "C", "text": "Pilihan C" },
    { "id": "D", "text": "Pilihan D" },
    { "id": "E", "text": "Pilihan E" }
  ],
  "answer": "ID Jawaban Benar (A/B/C/D/E)",
  "scores": { "A": 0, "B": 0, "C": 0, "D": 0, "E": 0 }, // Beri 5 pada ID jawaban benar, 0 untuk lainnya
  "explanation": "Penjelasan detail dan hitungan matematis",
  "competency": "Kompetensi (misal: Numerik, Figural, Verbal)"
}

PENTING:
1. OUTPUT HARUS PURE JSON ARRAY. JANGAN ADA TEKS LAIN.
2. Pastikan setiap soal memiliki EXACTLY SATU jawaban benar.
3. Lakukan verifikasi matematis secara internal sebelum menghasilkan soal.
`;

const ai = new GoogleGenAI({ apiKey });

async function run() {
  console.log("Generating 10 questions...");
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        temperature: 0.7,
        responseMimeType: "application/json",
      }
    });

    let textContent = response.text;
    let parsed;
    try {
      parsed = JSON.parse(textContent);
    } catch (e) {
      textContent = textContent.replace(/^```json/m, '').replace(/```$/m, '').trim();
      parsed = JSON.parse(textContent);
    }
    
    fs.writeFileSync('test_10_output.json', JSON.stringify(parsed, null, 2));
    console.log("Questions generated and saved to test_10_output.json");
    console.log("Total generated:", parsed.length);
  } catch (err) {
    console.error(err);
  }
}

run();
