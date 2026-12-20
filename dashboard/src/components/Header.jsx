import { LogOut, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { logoutAdmin } from '../services/authService';

export default function Header({ onOpenSidebar }) {
  const { adminProfile, user } = useAuth();

  const handleLogout = async () => {
    await logoutAdmin();
  };

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Open menu"
          className="lg:hidden p-2 rounded-lg text-dark-text hover:bg-slate-100"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h2 className="text-sm sm:text-base font-semibold text-dark-text">
          PerfectZone Management Console
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:block text-right">
          <p className="text-xs font-bold text-dark-text">
            {adminProfile?.name || 'Administrator'}
          </p>
          <p className="text-[11px] text-secondary-text">
            {adminProfile?.email || user?.email}
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-dark-text hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
}
