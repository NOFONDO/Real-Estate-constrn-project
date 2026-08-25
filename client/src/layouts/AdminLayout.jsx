import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Building2, HardHat, Wrench, MessageSquareQuote, Inbox, LogOut,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/properties', label: 'Properties', icon: Building2 },
  { to: '/admin/projects', label: 'Projects', icon: HardHat },
  { to: '/admin/services', label: 'Services', icon: Wrench },
  { to: '/admin/testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { to: '/admin/enquiries', label: 'Enquiries', icon: Inbox },
];

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen flex bg-stone-100">
      <aside className="w-64 bg-forest-950 text-white flex flex-col shrink-0">
        <div className="h-20 flex items-center px-6 font-display text-lg border-b border-forest-800">
          SCHALOM <span className="text-forest-400 ml-1 text-sm">Admin</span>
        </div>
        <nav className="flex-1 px-3 py-6 space-y-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm font-medium transition-colors ${
                  isActive ? 'bg-forest-700 text-white' : 'text-forest-100/70 hover:bg-forest-800'
                }`
              }
            >
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-forest-800">
          <p className="text-xs text-forest-200/60 px-2 mb-2 truncate">{user?.email}</p>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-sm text-sm text-forest-100/80 hover:bg-forest-800"
          >
            <LogOut size={18} /> Log Out
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <main className="p-6 md:p-10 max-w-7xl mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
