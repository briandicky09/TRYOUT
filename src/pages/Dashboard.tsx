import { Link, useNavigate } from 'react-router-dom';
import { Play, TrendingUp, History, Target, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useTryoutStore } from '../store/useTryoutStore';

export function Dashboard() {
  const navigate = useNavigate();
  const { history, currentAttempt } = useTryoutStore();

  const handleMulaiTryout = () => {
    if (currentAttempt && currentAttempt.status === 'in_progress') {
      const isConfirmed = window.confirm('Anda memiliki Try Out yang sedang berjalan. Yakin ingin mengulang dari awal? Progres saat ini akan hilang.');
      if (!isConfirmed) return;
    }
    navigate('/tryout/generate');
  };

  const handleLanjutTryout = () => {
    navigate('/tryout');
  };

  const completedTryouts = history.filter(h => h.status === 'completed');
  const bestScore = completedTryouts.reduce((max, h) => Math.max(max, h.totalScore), 0);
  const avgScore = completedTryouts.length > 0 
    ? Math.round(completedTryouts.reduce((sum, h) => sum + h.totalScore, 0) / completedTryouts.length)
    : 0;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Persiapan Sekolah Kedinasan 2026</h1>
          <p className="text-slate-500 mt-2">Pantau progres belajar dan mulai simulasi baru.</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-primary to-indigo-700 text-white border-0 shadow-md">
          <div className="flex flex-col h-full justify-between gap-4">
            <div>
              <p className="text-indigo-100 font-medium">Try Out Full</p>
              <h2 className="text-2xl font-bold mt-1">110 Soal SKD</h2>
            </div>
            {currentAttempt && currentAttempt.status === 'in_progress' ? (
              <div className="flex flex-col gap-2">
                <Button onClick={handleLanjutTryout} className="w-full bg-white text-primary hover:bg-slate-100">
                  Lanjutkan Try Out
                </Button>
                <Button onClick={handleMulaiTryout} variant="ghost" className="w-full text-indigo-100 hover:text-white hover:bg-white/10">
                  Mulai Ulang
                </Button>
              </div>
            ) : (
              <Button onClick={handleMulaiTryout} className="w-full bg-white text-primary hover:bg-slate-100 shadow-sm gap-2">
                <Play className="w-4 h-4 fill-current" /> Mulai Try Out Baru
              </Button>
            )}
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3 text-slate-600 mb-2">
            <History className="w-5 h-5 text-blue-500" />
            <h3 className="font-medium">Try Out Selesai</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">{completedTryouts.length}</p>
          <p className="text-sm text-slate-500 mt-2">Sesi telah diselesaikan</p>
        </Card>

        <Card>
          <div className="flex items-center gap-3 text-slate-600 mb-2">
            <Target className="w-5 h-5 text-emerald-500" />
            <h3 className="font-medium">Skor Terbaik</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">{bestScore}</p>
          <p className="text-sm text-slate-500 mt-2">Poin maksimal 550</p>
        </Card>

        <Card>
          <div className="flex items-center gap-3 text-slate-600 mb-2">
            <TrendingUp className="w-5 h-5 text-amber-500" />
            <h3 className="font-medium">Rata-rata Skor</h3>
          </div>
          <p className="text-3xl font-bold text-slate-900">{avgScore}</p>
          <p className="text-sm text-slate-500 mt-2">Dari seluruh percobaan</p>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-bold mb-4">Mode Latihan (Segera Hadir)</h3>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start text-left" disabled>
              Latihan Khusus TWK
            </Button>
            <Button variant="outline" className="w-full justify-start text-left" disabled>
              Latihan Khusus TIU
            </Button>
            <Button variant="outline" className="w-full justify-start text-left" disabled>
              Latihan Khusus TKP
            </Button>
            <Button variant="outline" className="w-full justify-start text-left" disabled>
              Latihan HOTS (Hard)
            </Button>
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-bold mb-4">Riwayat Terakhir</h3>
          {completedTryouts.length > 0 ? (
            <div className="space-y-4">
              {completedTryouts.slice(0, 3).map((attempt, index) => (
                <div key={attempt.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border">
                  <div>
                    <p className="font-medium text-slate-900">Try Out #{completedTryouts.length - index}</p>
                    <p className="text-xs text-slate-500">{new Date(attempt.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">{attempt.totalScore}</p>
                    <Link to={`/result/${attempt.id}`} className="text-xs text-blue-600 hover:underline">Lihat Hasil</Link>
                  </div>
                </div>
              ))}
              {completedTryouts.length > 3 && (
                <Link to="/history">
                  <Button variant="ghost" className="w-full mt-2 text-sm">Lihat Semua Riwayat</Button>
                </Link>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center text-slate-500">
              <AlertCircle className="w-8 h-8 mb-2 opacity-50" />
              <p>Belum ada riwayat Try Out.</p>
              <p className="text-sm">Mulai simulasi pertama Anda sekarang.</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
