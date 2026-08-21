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

const promptTWK = `
Anda adalah pembuat soal Try Out SKD Kedinasan profesional.
Buat TEPAT 10 soal TWK (Tes Wawasan Kebangsaan) BARU, ORIGINAL, dan TIDAK DUPLIKAT.
Soal TWK BUKAN tes hafalan murni (seperti siapa, kapan), melainkan penalaran kontekstual (HOTS).
Gunakan studi kasus kehidupan bernegara, implementasi nilai kebangsaan dalam pekerjaan/ASN, analisis, dan *ethical judgment*.

Wajib mencakup:
1. Nasionalisme
2. Integritas / antikorupsi
3. Bela Negara
4. Pancasila
5. UUD 1945
6. NKRI & Bhinneka Tunggal Ika
7. Bahasa Indonesia
8. Studi kasus kehidupan bernegara
9. Implementasi nilai kebangsaan dalam pekerjaan
10. Penalaran kontekstual

SKEMA JSON ARRAY OF 10 OBJECTS:
[
  {
    "category": "TWK",
    "subcategory": "Pancasila (Analisis Kontekstual)",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "question": "Teks studi kasus atau skenario.",
    "options": [
      { "id": "A", "text": "Pilihan A" },
      { "id": "B", "text": "Pilihan B" },
      { "id": "C", "text": "Pilihan C" },
      { "id": "D", "text": "Pilihan D" },
      { "id": "E", "text": "Pilihan E" }
    ],
    "answer": "A", // HANYA 1 JAWABAN BENAR
    "scores": { "A": 5, "B": 0, "C": 0, "D": 0, "E": 0 },
    "explanation": "Penjelasan mengapa opsi ini paling sesuai dengan UUD/Pancasila/Fakta Konstitusional.",
    "competency": "Nasionalisme",
    "visualData": null
  }
]
`;

const promptTKP = `
Anda adalah pembuat soal Try Out SKD Kedinasan profesional.
Buat TEPAT 15 soal TKP (Tes Karakteristik Pribadi) BARU, ORIGINAL, dan TIDAK DUPLIKAT.
TKP adalah tes dilema profesional/situasi kerja. Soal harus berbasis skenario realistis sebagai pelayan publik/ASN/profesional.
TIDAK ADA JAWABAN SALAH (0). Kelima opsi harus terlihat rasional, masuk akal, dan merupakan tindakan yang mungkin dilakukan.
Skoring: Setiap soal HARUS memiliki opsi dengan skor 1, 2, 3, 4, dan 5 (tepat 1 opsi untuk setiap skor, TIDAK ADA skor ganda).
Skor 5 adalah tindakan profesional paling etis, efektif, dan sesuai standar kompetensi.

Cakupan 15 soal harus merata:
1. Pelayanan Publik
2. Jejaring Kerja
3. Sosial Budaya
4. Teknologi Informasi & Komunikasi
5. Profesionalisme
6. Anti-Radikalisme

SKEMA JSON ARRAY OF 15 OBJECTS:
[
  {
    "category": "TKP",
    "subcategory": "Profesionalisme",
    "questionType": "multiple_choice",
    "difficulty": "hard",
    "question": "Skenario dilema di tempat kerja...",
    "options": [
      { "id": "A", "text": "Tindakan A" },
      { "id": "B", "text": "Tindakan B" },
      { "id": "C", "text": "Tindakan C" },
      { "id": "D", "text": "Tindakan D" },
      { "id": "E", "text": "Tindakan E" }
    ],
    "answer": "B", // ID yang bernilai 5
    "scores": { "A": 1, "B": 5, "C": 4, "D": 3, "E": 2 }, // NILAI UNIK 1-5
    "explanation": "Penjelasan mengapa opsi B bernilai 5, C bernilai 4, dst.",
    "competency": "Profesionalisme",
    "visualData": null
  }
]
`;

const ai = new GoogleGenAI({ apiKey });

async function generate(prompt, filename, count) {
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
    
    fs.writeFileSync(filename, JSON.stringify(parsed, null, 2));
    console.log(`Saved ${parsed.length} items to ${filename}`);
  } catch (err) {
    console.error(`Error generating ${filename}:`, err);
  }
}

async function run() {
  console.log("Generating TWK...");
  await generate(promptTWK, 'test_twk_output.json', 10);
  console.log("Generating TKP...");
  await generate(promptTKP, 'test_tkp_output.json', 15);
  console.log("Done");
}

run();
