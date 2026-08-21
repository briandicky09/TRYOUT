import { useParams, Link, Navigate } from 'react-router-dom';
import { CheckCircle2, XCircle, AlertCircle, Trophy, ArrowRight } from 'lucide-react';
import { useTryoutStore } from '../store/useTryoutStore';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { cn } from '../components/ui/Button';

export function Result() {
  const { id } = useParams();
  const history = useTryoutStore(state => state.history);
  
  const attempt = history.find(h => h.id === id);

  if (!attempt) {
    return <Navigate to="/dashboard" replace />;
  }

  // Passing Grade Config (Hardcoded for now as per requirement)
  const PASSING_GRADE = {
    TWK: 65,
    TIU: 80,
    TKP: 166
  };

  const isTWKPassed = attempt.scores.TWK >= PASSING_GRADE.TWK;
  const isTIUPassed = attempt.scores.TIU >= PASSING_GRADE.TIU;
  const isTKPPassed = attempt.scores.TKP >= PASSING_GRADE.TKP;
  const isAllPassed = isTWKPassed && isTIUPassed && isTKPPassed;

  // Analysis
  const questions = attempt.questions;
  const answers = attempt.answers;

  let correctCount = 0;
  let wrongCount = 0;
  let emptyCount = 0;

  questions.forEach(q => {
    const ans = answers[q.id];
    if (!ans || !ans.selectedOptionId) {
      emptyCount++;
    } else if (q.category === 'TKP') {
      // TKP has no "wrong" per se, just lower scores. Let's count score 5 as perfect
      if (ans.score === 5) correctCount++;
      else wrongCount++;
    } else {
      if (q.answer === ans.selectedOptionId) correctCount++;
      else wrongCount++;
    }
  });

  // const accuracy = Math.round((correctCount / questions.length) * 100);

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-16">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-slate-900">Hasil Try Out</h1>
        <p className="text-slate-500">
          Diselesaikan pada {new Date(attempt.date).toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' })}
        </p>
      </div>

      <Card className={cn(
        "p-8 text-center border-t-8 shadow-md",
        isAllPassed ? "border-t-emerald-500" : "border-t-red-500"
      )}>
        <div className="flex justify-center mb-4">
          {isAllPassed ? (
            <Trophy className="w-16 h-16 text-emerald-500" />
          ) : (
            <AlertCircle className="w-16 h-16 text-red-500" />
          )}
        </div>
        <h2 className="text-2xl font-bold mb-2">
          {isAllPassed ? 'Selamat! Anda Memenuhi Nilai Ambang Batas' : 'Tetap Semangat! Nilai Anda Belum Memenuhi Ambang Batas'}
        </h2>
        <div className="text-5xl font-extrabold text-slate-900 my-6">
          {attempt.totalScore} <span className="text-lg text-slate-400 font-normal">/ 550</span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 mt-8">
          <div className="flex items-center gap-2 text-slate-600">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" /> {correctCount} Benar (Poin Maks)
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <XCircle className="w-5 h-5 text-red-500" /> {wrongCount} Kurang Tepat
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <div className="w-4 h-4 rounded-full border-2 border-slate-300 bg-slate-100" /> {emptyCount} Kosong
          </div>
        </div>
      </Card>

      <div className="grid md:grid-cols-3 gap-6">
        <ScoreCard 
          title="TWK" 
          subtitle="Tes Wawasan Kebangsaan"
          score={attempt.scores.TWK} 
          passing={PASSING_GRADE.TWK} 
          isPassed={isTWKPassed}
          total={150}
        />
        <ScoreCard 
          title="TIU" 
          subtitle="Tes Intelegensia Umum"
          score={attempt.scores.TIU} 
          passing={PASSING_GRADE.TIU} 
          isPassed={isTIUPassed}
          total={175}
        />
        <ScoreCard 
          title="TKP" 
          subtitle="Tes Karakteristik Pribadi"
          score={attempt.scores.TKP} 
          passing={PASSING_GRADE.TKP} 
          isPassed={isTKPPassed}
          total={225}
        />
      </div>

      <div className="flex justify-center gap-4 pt-4">
        <Link to={`/review/${attempt.id}`}>
          <Button size="lg" className="gap-2 px-8">
            Review Pembahasan <ArrowRight className="w-5 h-5" />
          </Button>
        </Link>
        <Link to="/dashboard">
          <Button variant="outline" size="lg">
            Kembali ke Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
}

function ScoreCard({ title, subtitle, score, passing, isPassed, total }: { title: string, subtitle: string, score: number, passing: number, isPassed: boolean, total: number }) {
  return (
    <Card className="flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-bold text-lg">{title}</h3>
          <p className="text-xs text-slate-500">{subtitle}</p>
        </div>
        <div className={cn("px-2 py-1 rounded text-xs font-bold", isPassed ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700")}>
          {isPassed ? 'LULUS' : 'TIDAK LULUS'}
        </div>
      </div>
      
      <div className="flex-1 flex flex-col justify-center items-center py-6">
        <div className="text-4xl font-extrabold text-slate-800">{score}</div>
        <div className="text-sm text-slate-400">dari {total}</div>
      </div>

      <div className="border-t pt-4 text-center text-sm">
        Ambang Batas: <span className="font-bold">{passing}</span>
      </div>
    </Card>
  );
}
