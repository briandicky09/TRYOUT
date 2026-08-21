import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, AlertCircle } from 'lucide-react';
import { generateTWKBlueprint, generateTIUBlueprint, generateTKPBlueprint } from '../services/blueprint';
import type { Blueprint } from '../services/blueprint';
import { generateQuestionsBatch } from '../services/ai';
import { validateQuestion } from '../validators/questionValidator';
import { useTryoutStore } from '../store/useTryoutStore';
import type { Question } from '../types';
import { Button } from '../components/ui/Button';

export function GenerateTryout() {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('Menginisiasi blueprint SKD...');
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const startNewTryout = useTryoutStore(state => state.startNewTryout);
  const generationStarted = useRef(false);

  useEffect(() => {
    if (generationStarted.current) return;
    generationStarted.current = true;
    
    let isMounted = true;
    
    const generate = async () => {
      try {
        const apiKey = import.meta.env.VITE_AI_API_KEY;
        if (!apiKey) {
          throw new Error('API Key tidak ditemukan. Pastikan VITE_AI_API_KEY ada di .env');
        }

        const blueprints: Blueprint[] = [
          ...generateTWKBlueprint(),
          ...generateTIUBlueprint(),
          ...generateTKPBlueprint()
        ];
        
        let allQuestions: Question[] = [];
        let totalGenerated = 0;
        const targetTotal = 110;

        for (let i = 0; i < blueprints.length; i++) {
          if (!isMounted) return;
          
          const bp = blueprints[i];
          setStatus(`Menyusun soal ${bp.category} - ${bp.subcategory}... (${Math.round((totalGenerated / targetTotal) * 100)}%)`);
          
          let validQuestionsForBatch: Question[] = [];
          let retries = 0;
          
          while (validQuestionsForBatch.length < bp.count && retries < 5) { // increased retries just in case
            try {
              const remainingCount = bp.count - validQuestionsForBatch.length;
              const batchBp = { ...bp, count: remainingCount };
              const generated = await generateQuestionsBatch(batchBp, apiKey);
              
              // Validate structure
              const valid = generated.filter(validateQuestion);
              
              // Validate duplicates against current session and history
              const historyQuestions = useTryoutStore.getState().history.flatMap(h => h.questions);
              const allExistingTexts = [...allQuestions, ...validQuestionsForBatch, ...historyQuestions]
                .map(q => q.question.toLowerCase().replace(/[^a-z0-9]/g, ''));
              
              const uniqueValid = valid.filter(q => {
                const qText = q.question.toLowerCase().replace(/[^a-z0-9]/g, '');
                // Check if any existing question is too similar (e.g. string matching exactly or very close)
                // A simple exact normalized string match is usually enough to catch lazy AI repeats
                return !allExistingTexts.includes(qText);
              });

              validQuestionsForBatch = [...validQuestionsForBatch, ...uniqueValid];
              
              if (validQuestionsForBatch.length < bp.count) {
                console.warn(`Validation or uniqueness failed for some questions in ${bp.subcategory}, retrying...`);
                retries++;
              }
            } catch (err: any) {
              const status = err?.status || err?.response?.status || err?.code || 'UNKNOWN';
              const isQuota = status === 429;
              const isUnavailable = status === 503;
              const diagnosis = isQuota ? 'QUOTA/RATE LIMIT' : (isUnavailable ? 'SERVER UNAVAILABLE / HIGH DEMAND' : 'API ERROR');
              
              console.error(`[DIAGNOSTIC] Gemini API Error:`, {
                status,
                diagnosis,
                model: 'gemini-3.6-flash',
                retryAttempt: retries + 1,
                message: err?.message || 'Unknown error'
              });

              retries++;
              // wait before retry
              await new Promise(r => setTimeout(r, 2000));
            }
          }

          if (validQuestionsForBatch.length < bp.count) {
            // Fill with dummy fallback ONLY IF API constantly fails, though prompt says DO NOT use dummy.
            // Based on requirements: "Jangan membuat soal dummy seperti 'Lorem ipsum'. Tampilkan: Terjadi kendala..."
            throw new Error(`Gagal menyusun soal ${bp.category} - ${bp.subcategory} setelah beberapa percobaan. Silakan coba lagi.`);
          }

          allQuestions = [...allQuestions, ...validQuestionsForBatch.slice(0, bp.count)];
          totalGenerated += bp.count;
          setProgress((totalGenerated / targetTotal) * 100);
        }

        if (allQuestions.length === 110) {
          setStatus('Selesai! Mempersiapkan Try Out...');
          startNewTryout(allQuestions);
          setTimeout(() => {
            if (isMounted) navigate('/tryout', { replace: true });
          }, 1000);
        } else {
          throw new Error(`Jumlah soal tidak sesuai (diharapkan 110, didapat ${allQuestions.length})`);
        }

      } catch (err: any) {
        if (isMounted) {
          setError(err.message || 'Terjadi kendala saat membuat Try Out. Silakan coba lagi.');
        }
      }
    };

    generate();

    return () => { isMounted = false; };
  }, [navigate, startNewTryout]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] max-w-md mx-auto text-center space-y-6">
      {error ? (
        <div className="bg-red-50 text-red-700 p-6 rounded-2xl flex flex-col items-center animate-fade-in">
          <AlertCircle className="w-12 h-12 mb-4 text-red-500" />
          <h2 className="text-xl font-bold mb-2">Terjadi Kendala</h2>
          <p className="mb-6">{error}</p>
          <Button onClick={() => navigate('/dashboard')} variant="outline" className="bg-white">
            Kembali ke Dashboard
          </Button>
        </div>
      ) : (
        <div className="space-y-6 w-full animate-fade-in">
          <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto" />
          <h2 className="text-2xl font-bold">Membangun Sesi Try Out...</h2>
          <p className="text-slate-500">{status}</p>
          
          <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-primary h-full rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-slate-400">Proses ini membutuhkan waktu beberapa menit karena AI sedang membuat 110 soal HOTS original dan memvalidasinya secara real-time.</p>
        </div>
      )}
    </div>
  );
}
