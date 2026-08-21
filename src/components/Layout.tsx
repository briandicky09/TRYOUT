import { Link, Outlet, useLocation } from 'react-router-dom';
import { Home, LayoutDashboard, History, BookOpen } from 'lucide-react';
import { cn } from './ui/Button';

export function Layout() {
  const location = useLocation();

  const links = [
    { to: '/', label: 'Beranda', icon: Home },
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/history', label: 'Riwayat', icon: History },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="sticky top-0 z-50 w-full border-b bg-white shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-primary font-bold text-xl">
            <BookOpen className="w-6 h-6" />
            <span>Try Out Kedinasan AI</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                    'flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary',
                    isActive ? 'text-primary' : 'text-slate-600'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main className="flex-1 container mx-auto px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t py-6 bg-white text-center text-sm text-slate-500">
        <p>&copy; 2026 AI Try Out SKD Kedinasan. Dibuat untuk latihan simulasi (Bukan Soal Resmi BKN).</p>
      </footer>
    </div>
  );
}
