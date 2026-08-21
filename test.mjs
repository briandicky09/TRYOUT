import fs from 'fs';
import { GoogleGenAI } from '@google/genai';

// Load .env.local manually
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
Buat 1 soal BARU, ORIGINAL, dan TIDAK DUPLIKAT untuk kategori: TIU.
Subkategori: Numerik (P/Q dan X/Y).
Instruksi Khusus: Berikan nilai P dan Q dalam bentuk persamaan algebra atau operasi aritmatika. Tanyakan hubungan P dan Q (P>Q, P<Q, P=Q, atau tidak dapat ditentukan).

SKEMA JSON YANG DIHARAPKAN:
Sebuah array of objects, di mana setiap object adalah soal dengan struktur persis seperti ini:
{
  "category": "TIU",
  "subcategory": "Numerik (P/Q dan X/Y)",
  "questionType": "multiple_choice",
  "difficulty": "medium",
  "question": "Teks pertanyaan di sini. Gunakan format Markdown jika perlu rumus matematika $x^2$.",
  "options": [
    { "id": "A", "text": "Pilihan A" },
    { "id": "B", "text": "Pilihan B" },
    { "id": "C", "text": "Pilihan C" },
    { "id": "D", "text": "Pilihan D" },
    { "id": "E", "text": "Pilihan E" }
  ],
  "answer": "A",
  "scores": {
    "A": 5, "B": 0, "C": 0, "D": 0, "E": 0
  },
  "explanation": "Penjelasan detail mengapa opsi tersebut benar/memiliki skor tertinggi. Sertakan perhitungan matematisnya.",
  "competency": "Numerik",
  "visualData": null
}

PENTING:
1. OUTPUT HARUS BERUPA ARRAY JSON SAJA TANPA MARKDOWN BACKTICKS (ATAU JIKA ADA HARUS VALID JSON).
2. Jangan menggunakan contoh soal generik. Buat soal baru dan angka yang realistis.
3. Pastikan jawaban secara matematis benar dan hanya ada SATU jawaban unik.
`;

const ai = new GoogleGenAI({ apiKey });
console.log("Sending request...");

try {
  const response = await ai.models.generateContent({
    model: 'gemini-3.6-flash',
    contents: prompt,
    config: {
      temperature: 0.7,
      responseMimeType: "application/json",
    }
  });

  const textContent = response.text;
  let parsed;
  try {
    parsed = JSON.parse(textContent);
  } catch (e) {
    const cleanJson = textContent.replace(/^```json/m, '').replace(/```$/m, '').trim();
    parsed = JSON.parse(cleanJson);
  }

  const q = parsed[0];
  
  // Validate
  const expectedIds = ['A', 'B', 'C', 'D', 'E'];
  const isValid = q.options && q.options.length === 5 && 
                  expectedIds.every(id => q.options.map(o => o.id).includes(id)) && 
                  q.answer && q.scores && q.scores[q.answer] === 5;

  console.log(JSON.stringify({
    success: true,
    validationPassed: isValid,
    type: q.subcategory,
    answer: q.answer,
    fullQuestion: q
  }, null, 2));

} catch (err) {
  console.error("Error:", err);
}
