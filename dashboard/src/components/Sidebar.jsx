import { NavLink } from 'react-router-dom';
import {
  BookOpen,
  Droplets,
  FolderTree,
  LayoutDashboard,
  MessageSquareQuote,
  Package,
  Settings,
  UserCheck,
  Users,
  Wrench,
  X,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/products', label: 'Products', icon: Package },
  { to: '/categories', label: 'Categories', icon: FolderTree },
  { to: '/services', label: 'Services', icon: Wrench },
  { to: '/enquiries', label: 'Enquiries', icon: Users },
  { to: '/testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { to: '/blogs', label: 'Blog Posts', icon: BookOpen },
  { to: '/settings', label: 'Website Settings', icon: Settings },
  { to: '/profile', label: 'Admin Profile', icon: UserCheck },
];

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-900/50 lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-sidebar-bg text-slate-300 flex flex-col transition-transform duration-200 ${
          open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center">
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <span className="text-base font-bold text-white block leading-none">
                PerfectZone
              </span>
              <span className="text-[10px] text-water-cyan uppercase tracking-widest">
                Admin Panel
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`
              }
            >
              <item.icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800 text-[11px] text-slate-500">
          PerfectZone CMS v1.0
        </div>
      </aside>
    </>
  );
}
