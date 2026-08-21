import { GoogleGenAI } from '@google/genai';
import type { Question } from '../types';
import type { Blueprint } from './blueprint';

// Utility to generate a unique ID
const generateId = () => Math.random().toString(36).substring(2, 9);

/**
 * DEVELOPMENT ONLY WARNING:
 * Currently, the API Key is read from Vite's import.meta.env.
 * This exposes your Gemini API Key to the client browser.
 * For production, this logic MUST be moved to a backend API route.
 * 
 * Example Backend Implementation Flow:
 * 1. Move generateQuestionsBatch to a Node.js/Express server.
 * 2. Frontend calls fetch('/api/generate-questions', { method: 'POST', body: JSON.stringify({ blueprint }) })
 * 3. Backend reads process.env.GEMINI_API_KEY, calls GoogleGenAI, and returns the questions.
 */
export async function generateQuestionsBatch(blueprint: Blueprint, apiKey: string): Promise<Question[]> {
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

  try {
    // Initialize Google Gen AI SDK
    const ai = new GoogleGenAI({ apiKey });
    
    // Using a current stable/GA model suitable for complex JSON/reasoning (in 2026)
    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        temperature: 0.7,
        responseMimeType: "application/json",
      }
    });

    const textContent = response.text;
    
    if (!textContent) {
      throw new Error('Invalid or empty response from AI.');
    }

    let parsed: any[];
    try {
      parsed = JSON.parse(textContent);
    } catch (e) {
      // Robust parsing in case the LLM incorrectly wraps JSON in markdown blocks despite responseMimeType
      const cleanJson = textContent.replace(/^```json/m, '').replace(/```$/m, '').trim();
      parsed = JSON.parse(cleanJson);
    }

    if (!Array.isArray(parsed)) {
      throw new Error('AI did not return a valid array of questions.');
    }
    
    if (parsed.length === 0) {
      throw new Error('AI returned an empty array of questions.');
    }

    // Safely map to internal Question type
    return parsed.map((item: any) => ({
      id: `q_${generateId()}`,
      category: item.category || blueprint.category,
      subcategory: item.subcategory || blueprint.subcategory,
      questionType: item.questionType || 'multiple_choice',
      difficulty: item.difficulty || 'medium',
      question: item.question,
      options: item.options,
      answer: item.answer,
      scores: item.scores,
      explanation: item.explanation,
      competency: item.competency || blueprint.subcategory,
      visualData: item.visualData || null,
    })) as Question[];

  } catch (error) {
    // STRICT REQUIREMENT: No silent fallbacks to mock/dummy questions.
    // We log and re-throw the error so the caller (GenerateTryout.tsx) handles retries or fails gracefully.
    console.error(`[AI Service] Failed to generate batch for ${blueprint.subcategory}:`, error);
    throw error;
  }
}

/**
 * Utility for local development testing to verify AI integration works
 * before attempting a full 110-question generation.
 */
export async function testSingleQuestionGeneration(apiKey: string): Promise<Question[]> {
  const testBlueprint: Blueprint = {
    category: 'TWK',
    subcategory: 'Nasionalisme',
    count: 1,
    instructions: 'Soal uji coba sistem'
  };
  return generateQuestionsBatch(testBlueprint, apiKey);
}
