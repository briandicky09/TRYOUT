import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { Bookmark, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { useTryoutStore } from '../store/useTryoutStore';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { MathRenderer } from '../components/MathRenderer';
import { cn } from '../components/ui/Button';

export function Tryout() {
  const navigate = useNavigate();
  const { currentAttempt, answerQuestion, toggleFlagQuestion, finishTryout } = useTryoutStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // For mobile

  // Protect route
  if (!currentAttempt || currentAttempt.status !== 'in_progress') {
    return <Navigate to="/dashboard" replace />;
  }

  const questions = currentAttempt.questions;
  const currentQuestion = questions[currentIndex];
  const currentAnswer = currentAttempt.answers[currentQuestion?.id];

  const handleNext = () => {
    if (currentIndex < questions.length - 1) setCurrentIndex(currentIndex + 1);
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const handleSubmit = () => {
    const answeredCount = Object.keys(currentAttempt.answers).filter(
      id => currentAttempt.answers[id].selectedOptionId !== null
    ).length;
    
    if (answeredCount < questions.length) {
      const confirm = window.confirm(`Masih ada ${questions.length - answeredCount} soal yang belum dijawab. Apakah Anda yakin ingin menyelesaikan Try Out?`);
      if (!confirm) return;
    } else {
      const confirm = window.confirm('Apakah Anda yakin ingin menyelesaikan Try Out?');
      if (!confirm) return;
    }

    finishTryout();
    navigate(`/result/${currentAttempt.id}`);
  };

  return (
    <div className="flex flex-col md:flex-row gap-6 min-h-[calc(100vh-8rem)]">
      {/* Sidebar Navigation */}
      <div className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-white border-r shadow-lg transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 md:w-72 md:bg-transparent md:border-0 md:shadow-none",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <Card className="h-full md:h-auto md:sticky md:top-24 flex flex-col p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-800">Navigasi Soal</h3>
            <button className="md:hidden p-1 text-slate-500" onClick={() => setIsSidebarOpen(false)}>×</button>
          </div>
          
          <div className="grid grid-cols-5 gap-2 overflow-y-auto max-h-[60vh] p-1">
            {questions.map((q, idx) => {
              const ans = currentAttempt.answers[q.id];
              const isAnswered = ans && ans.selectedOptionId;
              const isFlagged = ans && ans.isFlagged;
              
              return (
                <button
                  key={q.id}
                  onClick={() => {
                    setCurrentIndex(idx);
                    setIsSidebarOpen(false);
                  }}
                  className={cn(
                    "h-10 rounded-md text-sm font-medium border flex items-center justify-center transition-colors",
                    currentIndex === idx ? "ring-2 ring-primary ring-offset-1 border-primary" : "border-slate-200",
                    isFlagged ? "bg-amber-100 text-amber-700 border-amber-300" :
                    isAnswered ? "bg-emerald-100 text-emerald-700 border-emerald-300" :
                    "bg-white text-slate-600 hover:bg-slate-50"
                  )}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t space-y-2 text-sm text-slate-600">
            <div className="flex items-center gap-2"><div className="w-4 h-4 bg-emerald-100 border border-emerald-300 rounded"></div> Sudah Dijawab</div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 bg-white border border-slate-200 rounded"></div> Belum Dijawab</div>
            <div className="flex items-center gap-2"><div className="w-4 h-4 bg-amber-100 border border-amber-300 rounded"></div> Ragu-ragu</div>
          </div>

          <Button variant="destructive" className="mt-6 w-full" onClick={handleSubmit}>
            Selesai Try Out
          </Button>
        </Card>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <div className="md:hidden flex items-center justify-between mb-4 bg-white p-4 rounded-xl border">
          <span className="font-bold">Soal {currentIndex + 1} / {questions.length}</span>
          <Button variant="outline" size="sm" onClick={() => setIsSidebarOpen(true)}>
            Buka Navigasi
          </Button>
        </div>

        <Card className="flex-1 flex flex-col p-6 lg:p-8">
          <div className="flex items-center justify-between border-b pb-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold">
                {currentQuestion.category}
              </span>
              <span className="text-slate-500 text-sm">{currentQuestion.subcategory}</span>
            </div>
            <div className="font-bold text-lg text-slate-800">
              Soal {currentIndex + 1}
            </div>
          </div>

          <div className="flex-1">
            <div className="text-lg text-slate-800 leading-relaxed mb-6">
              <MathRenderer text={currentQuestion.question} />
            </div>

            {currentQuestion.visualData && currentQuestion.visualData.type === 'svg' && (
              <div className="mb-8 max-w-md mx-auto" dangerouslySetInnerHTML={{ __html: currentQuestion.visualData.content }} />
            )}

            <div className="space-y-3 mt-8">
              {currentQuestion.options.map((option) => {
                const isSelected = currentAnswer?.selectedOptionId === option.id;
                return (
                  <button
                    key={option.id}
                    onClick={() => answerQuestion(currentQuestion.id, option.id)}
                    className={cn(
                      "w-full text-left p-4 rounded-xl border-2 transition-all flex items-start gap-4 hover:border-primary/50",
                      isSelected ? "border-primary bg-primary/5" : "border-slate-200 bg-white"
                    )}
                  >
                    <span className={cn(
                      "flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm",
                      isSelected ? "border-primary bg-primary text-white" : "border-slate-300 text-slate-500"
                    )}>
                      {option.id}
                    </span>
                    <span className="mt-1 text-slate-700 leading-relaxed">
                      <MathRenderer text={option.text} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t pt-6 mt-8 flex items-center justify-between">
            <Button
              variant="outline"
              disabled={currentIndex === 0}
              onClick={handlePrev}
              className="gap-2"
            >
              <ChevronLeft className="w-4 h-4" /> Sebelumnya
            </Button>

            <Button
              variant={currentAnswer?.isFlagged ? "secondary" : "outline"}
              onClick={() => toggleFlagQuestion(currentQuestion.id)}
              className={cn("gap-2", currentAnswer?.isFlagged && "bg-amber-100 text-amber-700 hover:bg-amber-200 border-transparent")}
            >
              <Bookmark className={cn("w-4 h-4", currentAnswer?.isFlagged && "fill-current")} />
              {currentAnswer?.isFlagged ? "Ditandai Ragu" : "Tandai Ragu"}
            </Button>

            {currentIndex === questions.length - 1 ? (
              <Button onClick={handleSubmit} className="gap-2 bg-emerald-600 hover:bg-emerald-700">
                Selesai <CheckCircle2 className="w-4 h-4" />
              </Button>
            ) : (
              <Button onClick={handleNext} className="gap-2">
                Berikutnya <ChevronRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </Card>
      </div>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 z-30 md:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
    </div>
  );
}
