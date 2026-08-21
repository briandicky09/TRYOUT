import { Link } from 'react-router-dom';
import { History as HistoryIcon, Calendar, ArrowRight, Trash2 } from 'lucide-react';
import { useTryoutStore } from '../store/useTryoutStore';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function History() {
  const { history, clearHistory } = useTryoutStore();
  const completedTryouts = history.filter(h => h.status === 'completed');

  const handleClear = () => {
    if (window.confirm('Apakah Anda yakin ingin menghapus seluruh riwayat Try Out? Aksi ini tidak dapat dibatalkan.')) {
      clearHistory();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-16">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 p-3 rounded-xl">
            <HistoryIcon className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Riwayat Try Out</h1>
            <p className="text-slate-500">Lihat perkembangan nilai simulasi SKD Anda.</p>
          </div>
        </div>
        {completedTryouts.length > 0 && (
          <Button variant="ghost" onClick={handleClear} className="text-red-500 hover:text-red-700 hover:bg-red-50">
            <Trash2 className="w-4 h-4 mr-2" /> Hapus Riwayat
          </Button>
        )}
      </div>

      {completedTryouts.length === 0 ? (
        <Card className="p-12 flex flex-col items-center justify-center text-center">
          <div className="bg-slate-100 p-4 rounded-full mb-4">
            <HistoryIcon className="w-12 h-12 text-slate-400" />
          </div>
          <h2 className="text-xl font-bold text-slate-700 mb-2">Belum Ada Riwayat</h2>
          <p className="text-slate-500 mb-6 max-w-sm">Anda belum menyelesaikan Try Out. Mulai simulasi pertama Anda untuk melihat histori nilai di sini.</p>
          <Link to="/dashboard">
            <Button>Mulai Simulasi</Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-4">
          {completedTryouts.map((attempt, index) => {
            const isTWKPassed = attempt.scores.TWK >= 65;
            const isTIUPassed = attempt.scores.TIU >= 80;
            const isTKPPassed = attempt.scores.TKP >= 166;
            const isAllPassed = isTWKPassed && isTIUPassed && isTKPPassed;

            return (
              <Card key={attempt.id} className="p-0 overflow-hidden hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row">
                  <div className="p-6 flex-1 border-b md:border-b-0 md:border-r border-slate-100">
                    <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
                      <Calendar className="w-4 h-4" />
                      {new Date(attempt.date).toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' })}
                    </div>
                    <div className="flex items-center gap-4 mb-4">
                      <h3 className="text-xl font-bold text-slate-900">Try Out #{completedTryouts.length - index}</h3>
                      <span className={`px-2 py-0.5 rounded text-xs font-bold ${isAllPassed ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                        {isAllPassed ? 'LULUS PG' : 'TIDAK LULUS PG'}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-x-8 gap-y-2 mt-4 text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 w-8">TWK</span>
                        <span className={`font-bold ${isTWKPassed ? 'text-slate-900' : 'text-red-500'}`}>{attempt.scores.TWK}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 w-8">TIU</span>
                        <span className={`font-bold ${isTIUPassed ? 'text-slate-900' : 'text-red-500'}`}>{attempt.scores.TIU}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 w-8">TKP</span>
                        <span className={`font-bold ${isTKPPassed ? 'text-slate-900' : 'text-red-500'}`}>{attempt.scores.TKP}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-6 md:w-48 bg-slate-50 flex flex-row md:flex-col items-center justify-between md:justify-center border-l-4 border-l-transparent" style={{ borderLeftColor: isAllPassed ? '#10b981' : '#ef4444' }}>
                    <div className="text-center">
                      <div className="text-xs font-bold text-slate-500 mb-1">TOTAL SKOR</div>
                      <div className="text-3xl font-extrabold text-slate-900">{attempt.totalScore}</div>
                    </div>
                    <Link to={`/result/${attempt.id}`} className="md:mt-4">
                      <Button variant="outline" size="sm" className="gap-2 bg-white">
                        Detail <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
