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
Buat TEPAT 6 soal TIU BARU, ORIGINAL, dan TIDAK DUPLIKAT yang wajib meliputi:

1. Silogisme dengan multi premis. Diperlukan deduksi logis murni, bukan asumsi umum.
2. Silogisme lain dengan struktur premis logika yang berbeda (misalnya modus ponens/tollens atau kuantor "Semua/Sebagian").
3. Kalimat Sepola. Fokus pada analisis SPOK (Subjek, Predikat, Objek, Keterangan). Opsi harus punya pola gramatikal mirip, cari yang polanya persis sama dengan soal.
4. Kalimat Sepola lain dengan struktur gramatikal berbeda dari soal 3.
5. Figural (Pola/Transformasi). Gunakan data SVG murni yang valid pada properti "visualData".
6. Figural (Analogi/Klasifikasi/Matriks). Gunakan data SVG murni yang valid pada properti "visualData".

SKEMA JSON (ARRAY OF 6 OBJECTS):
[
  {
    "category": "TIU",
    "subcategory": "Deskripsi",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "question": "Teks pertanyaan (untuk soal Figural, berikan instruksi analisis gambar)",
    "options": [
      { "id": "A", "text": "Teks ATAU <svg>...</svg> jika opsinya adalah gambar figural" },
      { "id": "B", "text": "..." },
      { "id": "C", "text": "..." },
      { "id": "D", "text": "..." },
      { "id": "E", "text": "..." }
    ],
    "answer": "ID Benar (A/B/C/D/E)",
    "scores": { "A": 0, "B": 0, "C": 0, "D": 0, "E": 0 }, // 5 untuk benar
    "explanation": "Penjelasan deduksi logis, analisis SPOK, atau pola rotasi/perpindahan SVG",
    "competency": "Verbal/Figural",
    "visualData": null // ATAU { "type": "svg", "content": "<svg viewBox=\\"0 0 400 100\\">...</svg>" } untuk soal Figural yang soalnya berupa gambar
  }
]

PENTING:
1. OUTPUT HARUS PURE JSON ARRAY. JANGAN ADA TEKS LAIN.
2. Untuk SVG Figural, gunakan elemen dasar seperti <rect>, <circle>, <polygon>, <path>. Jangan gunakan tag atau font eksternal.
`;

const ai = new GoogleGenAI({ apiKey });

async function run() {
  console.log("Generating 6 specific questions...");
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
    
    fs.writeFileSync('test_6_output.json', JSON.stringify(parsed, null, 2));
    console.log("Questions generated and saved to test_6_output.json");
    console.log("Total generated:", parsed.length);
  } catch (err) {
    console.error(err);
  }
}

run();
