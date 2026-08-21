import { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft, Check, X } from 'lucide-react';
import { useTryoutStore } from '../store/useTryoutStore';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { MathRenderer } from '../components/MathRenderer';
import { cn } from '../components/ui/Button';

export function Review() {
  const { id } = useParams();
  const history = useTryoutStore(state => state.history);
  const [filter, setFilter] = useState<'ALL' | 'TWK' | 'TIU' | 'TKP'>('ALL');
  
  const attempt = history.find(h => h.id === id);

  if (!attempt) {
    return <Navigate to="/dashboard" replace />;
  }

  const questions = filter === 'ALL' 
    ? attempt.questions 
    : attempt.questions.filter(q => q.category === filter);

  return (
    <div className="max-w-4xl mx-auto pb-16 animate-fade-in">
      <div className="flex items-center gap-4 mb-8">
        <Link to={`/result/${attempt.id}`}>
          <Button variant="outline" size="sm" className="gap-2">
            <ArrowLeft className="w-4 h-4" /> Kembali
          </Button>
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">Review Pembahasan</h1>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {(['ALL', 'TWK', 'TIU', 'TKP'] as const).map(f => (
          <Button 
            key={f}
            variant={filter === f ? 'primary' : 'outline'}
            onClick={() => setFilter(f)}
            className="min-w-[100px]"
          >
            {f === 'ALL' ? 'Semua Kategori' : f}
          </Button>
        ))}
      </div>

      <div className="space-y-8">
        {questions.map((q) => {
          const ans = attempt.answers[q.id];
          const userSelectedId = ans?.selectedOptionId;
          const isCorrect = q.category === 'TKP' ? (ans?.score === 5) : (userSelectedId === q.answer);

          return (
            <Card key={q.id} className="p-6">
              <div className="flex flex-wrap items-center gap-3 mb-4 border-b pb-4">
                <span className="font-bold text-lg">Soal {attempt.questions.findIndex(x => x.id === q.id) + 1}</span>
                <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-bold">
                  {q.category} - {q.subcategory}
                </span>
                <div className="ml-auto">
                  {userSelectedId ? (
                    isCorrect ? (
                      <span className="flex items-center gap-1 text-emerald-600 text-sm font-bold bg-emerald-50 px-2 py-1 rounded">
                        <Check className="w-4 h-4" /> Poin Maksimal ({ans.score})
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-red-600 text-sm font-bold bg-red-50 px-2 py-1 rounded">
                        <X className="w-4 h-4" /> Kurang Tepat ({ans.score})
                      </span>
                    )
                  ) : (
                    <span className="text-slate-500 text-sm font-bold bg-slate-100 px-2 py-1 rounded">
                      Tidak Dijawab
                    </span>
                  )}
                </div>
              </div>

              <div className="text-slate-800 leading-relaxed mb-6">
                <MathRenderer text={q.question} />
              </div>

              {q.visualData && q.visualData.type === 'svg' && (
                <div className="mb-6 max-w-sm mx-auto" dangerouslySetInnerHTML={{ __html: q.visualData.content }} />
              )}

              <div className="space-y-3 mb-6">
                {q.options.map(opt => {
                  const isUserPick = opt.id === userSelectedId;
                  const isRightAnswer = q.category === 'TKP' 
                    ? q.scores[opt.id] === 5 
                    : opt.id === q.answer;
                  
                  // For TKP, show score for all options
                  const tkpScore = q.category === 'TKP' ? q.scores[opt.id] : null;

                  return (
                    <div 
                      key={opt.id}
                      className={cn(
                        "p-4 rounded-xl border flex items-start gap-4",
                        isRightAnswer ? "border-emerald-500 bg-emerald-50" : 
                        isUserPick && !isRightAnswer ? "border-red-300 bg-red-50" : "border-slate-200"
                      )}
                    >
                      <span className={cn(
                        "flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm",
                        isRightAnswer ? "border-emerald-500 bg-emerald-500 text-white" :
                        isUserPick ? "border-red-500 bg-red-500 text-white" : "border-slate-300 text-slate-500"
                      )}>
                        {opt.id}
                      </span>
                      <div className="flex-1 mt-1 text-slate-700">
                        <MathRenderer text={opt.text} />
                      </div>
                      {tkpScore !== null && (
                        <div className="font-bold text-slate-400 text-sm">
                          Poin: {tkpScore}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-5">
                <h4 className="font-bold text-indigo-900 mb-2 flex items-center gap-2">
                  <span className="bg-indigo-200 text-indigo-800 w-6 h-6 rounded-full flex items-center justify-center text-xs">i</span>
                  Pembahasan
                </h4>
                <div className="text-slate-700 leading-relaxed text-sm">
                  <MathRenderer text={q.explanation} />
                </div>
                <div className="mt-4 pt-4 border-t border-indigo-200/50">
                  <span className="text-xs text-indigo-600 font-medium">Kompetensi yang diuji: {q.competency}</span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
