import fs from 'fs';
import { GoogleGenAI } from '@google/genai';

const envContent = fs.readFileSync('.env.local', 'utf-8');
let apiKey = '';
for (const line of envContent.split('\n')) {
  if (line.startsWith('VITE_AI_API_KEY=')) {
    apiKey = line.split('=')[1].trim();
  }
}

const ai = new GoogleGenAI({ apiKey });

async function run() {
  try {
    const response = await ai.models.list(); // Actually it might be ai.models.listModels() or something
    for await (const model of ai.models.list()) {
      console.log(model.name);
    }
  } catch (err) {
    console.error(err);
  }
}
run();
