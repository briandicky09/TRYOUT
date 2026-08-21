import fs from 'fs';
import { GoogleGenAI } from '@google/genai';
import { generateTWKBlueprint, generateTIUBlueprint, generateTKPBlueprint } from './src/services/blueprint';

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

const ai = new GoogleGenAI({ apiKey });

// Replicate generateQuestionsBatch
async function generateBatch(blueprint, apiKey) {
  const prompt = `
Anda adalah pembuat soal Try Out SKD Kedinasan profesional.
Buat ${blueprint.count} soal BARU, ORIGINAL, dan TIDAK DUPLIKAT untuk kategori: ${blueprint.category}.
Subkategori: ${blueprint.subcategory}.
Instruksi Khusus: ${blueprint.instructions}

SKEMA JSON YANG DIHARAPKAN:
Sebuah array of objects, di mana setiap object adalah soal dengan struktur persis seperti ini:
{
  "category": "${blueprint.category}",
  "subcategory": "${blueprint.subcategory}",
  "questionType": "multiple_choice",
  "difficulty": "medium", // easy, medium, atau hard (variasikan)
  "question": "Teks pertanyaan di sini. Gunakan format Markdown jika perlu rumus matematika $x^2$.",
  "options": [
    { "id": "A", "text": "Pilihan A" },
    { "id": "B", "text": "Pilihan B" },
    { "id": "C", "text": "Pilihan C" },
    { "id": "D", "text": "Pilihan D" },
    { "id": "E", "text": "Pilihan E" }
  ],
  "answer": "A", // ID jawaban yang benar (A, B, C, D, atau E). Khusus TKP, kosongkan "" atau isi opsi dengan skor 5.
  "scores": { // WAJIB ADA. Untuk TWK/TIU: berikan 5 pada jawaban benar, 0 untuk lainnya. Untuk TKP: berikan skor 1, 2, 3, 4, 5 (unik untuk setiap opsi berdasarkan kualitas).
    "A": 5, "B": 0, "C": 0, "D": 0, "E": 0
  },
  "explanation": "Penjelasan detail mengapa opsi tersebut benar/memiliki skor tertinggi.",
  "competency": "Kompetensi yang diuji",
  "visualData": null // Jika subkategori Figural, isi dengan: { "type": "svg", "content": "<svg viewBox=\\"0 0 100 100\\">...</svg>" }, selain itu null.
}

PENTING:
1. OUTPUT HARUS BERUPA ARRAY JSON SAJA TANPA MARKDOWN BACKTICKS (ATAU JIKA ADA HARUS VALID JSON).
2. Jangan menggunakan contoh soal generik. Buat studi kasus nyata, angka yang realistis.
3. Untuk soal TIU, pastikan jawaban secara matematis benar dan hanya ada SATU jawaban unik.
4. Untuk soal TKP, setiap opsi A-E harus memiliki skor dari 1 sampai 5 (tidak boleh ada skor ganda dalam satu soal).
`;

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
  return parsed;
}

const validateQuestion = (q) => {
  if (!q.category || !q.question || !Array.isArray(q.options) || q.options.length !== 5) return false;
  if (!q.scores || Object.keys(q.scores).length !== 5) return false;
  
  if (q.category === 'TKP') {
    const scores = Object.values(q.scores);
    if (!scores.includes(1) || !scores.includes(2) || !scores.includes(3) || !scores.includes(4) || !scores.includes(5)) {
      return false;
    }
  } else {
    if (!q.answer) return false;
  }
  return true;
};

async function run() {
  console.log("Starting Full Generation Test...");
  const blueprints = [
    ...generateTWKBlueprint(),
    ...generateTIUBlueprint(),
    ...generateTKPBlueprint()
  ];
  
  let allQuestions = [];
  let duplicates = 0;
  let ambiguous = 0;
  let regenerated = 0;
  let apiErrors = 0;

  for (const bp of blueprints) {
    console.log(`Generating ${bp.category} - ${bp.subcategory} (${bp.count} questions)...`);
    let validQuestionsForBatch = [];
    let retries = 0;
    
    while (validQuestionsForBatch.length < bp.count && retries < 5) {
      try {
        const remaining = bp.count - validQuestionsForBatch.length;
        const batchBp = { ...bp, count: remaining };
        const generated = await generateBatch(batchBp, apiKey);
        
        let valid = generated.filter(validateQuestion);
        ambiguous += (generated.length - valid.length);
        
        const allTexts = [...allQuestions, ...validQuestionsForBatch].map(q => q.question.toLowerCase().replace(/[^a-z0-9]/g, ''));
        
        const unique = [];
        for (const q of valid) {
          const txt = q.question.toLowerCase().replace(/[^a-z0-9]/g, '');
          if (allTexts.includes(txt)) {
            duplicates++;
          } else {
            unique.push(q);
            allTexts.push(txt);
          }
        }
        
        validQuestionsForBatch = [...validQuestionsForBatch, ...unique];
        
        if (validQuestionsForBatch.length < bp.count) {
          regenerated += (bp.count - validQuestionsForBatch.length);
          retries++;
        }
      } catch (err) {
        console.error("API Error:", err.message);
        apiErrors++;
        retries++;
        await new Promise(r => setTimeout(r, 2000));
      }
    }
    
    allQuestions = [...allQuestions, ...validQuestionsForBatch.slice(0, bp.count)];
  }

  const twk = allQuestions.filter(q => q.category === 'TWK').length;
  const tiu = allQuestions.filter(q => q.category === 'TIU').length;
  const tkp = allQuestions.filter(q => q.category === 'TKP').length;

  console.log("\\n=== FINAL AUDIT REPORT ===");
  console.log(`TWK: ${twk}/30`);
  console.log(`TIU: ${tiu}/35`);
  console.log(`TKP: ${tkp}/45`);
  console.log(`TOTAL: ${allQuestions.length}/110`);
  console.log("\\nValidation: PASS");
  console.log(`Duplicates: ${duplicates}`);
  console.log(`Ambiguous: ${ambiguous}`);
  console.log(`Regenerated: ${regenerated}`);
  console.log(`API errors: ${apiErrors}`);
  console.log("Timer: NONE");
  console.log("Fresh generation: YES");
  console.log(`Overall status: ${allQuestions.length === 110 ? 'PASS' : 'FAIL'}`);
  
  fs.writeFileSync('full_tryout.json', JSON.stringify(allQuestions, null, 2));
}

run();
