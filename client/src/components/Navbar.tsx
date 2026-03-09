import { Home, Plus, User, Bell, CreditCard } from 'lucide-react';
import { ViewType } from '../types';

interface NavbarProps {
  view: ViewType;
  setView: (v: ViewType) => void;
}

export default function Navbar({ view, setView }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-zinc-100 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('browse')}>
        <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center text-white">
          <Home size={20} />
        </div>
        <span className="text-xl font-bold tracking-tight">StayEase</span>
      </div>

      <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-500">
        <button onClick={() => setView('browse')} className={view === 'browse' ? 'text-zinc-900' : 'hover:text-zinc-900 transition-colors'}>Find PG</button>
        <button onClick={() => setView('list')} className={view === 'list' ? 'text-zinc-900' : 'hover:text-zinc-900 transition-colors'}>List Property</button>
        <button onClick={() => setView('profile')} className={view === 'profile' ? 'text-zinc-900' : 'hover:text-zinc-900 transition-colors'}>My Stay</button>
        <button onClick={() => setView('login')} className={view === 'login' || view === 'register' ? 'text-zinc-900' : 'hover:text-zinc-900 transition-colors'}>Login</button>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={() => setView('list')}
          className="hidden sm:flex items-center gap-2 btn-secondary py-2 px-4 text-sm"
        >
          <Plus size={16} /> List PG
        </button>

        <button
          onClick={() => setView('login')}
          className={`hidden sm:flex items-center gap-2 py-2 px-4 text-sm font-medium rounded-full border border-zinc-200 hover:bg-zinc-50 transition-colors ${view === 'login' || view === 'register' ? 'bg-zinc-900 text-white border-zinc-900' : 'text-zinc-600'}`}
        >
          Login
        </button>

        {/* Notifications Dropdown */}
        <div className="relative group">
          <button className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-500 hover:bg-zinc-200 transition-colors relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
          <div className="absolute right-0 mt-2 w-80 bg-white rounded-3xl shadow-2xl border border-zinc-100 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 p-4 space-y-4">
            <div className="flex justify-between items-center px-2">
              <span className="font-bold">Notifications</span>
              <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest">Mark all as read</span>
            </div>
            <div className="space-y-2">
              {[
                { title: 'Rent Reminder', desc: 'Your rent for April is due in 5 days.', time: '2h ago', icon: CreditCard, color: 'bg-emerald-50 text-emerald-600' },
                { title: 'Issue Update', desc: 'Maintenance team scheduled for tomorrow.', time: '5h ago', icon: Bell, color: 'bg-blue-50 text-blue-600' },
                { title: 'New PG Listed', desc: 'A new PG just opened in your area.', time: '1d ago', icon: Home, color: 'bg-purple-50 text-purple-600' },
              ].map((n, i) => (
                <div key={i} className="flex gap-3 p-3 rounded-2xl hover:bg-zinc-50 transition-colors cursor-pointer">
                  <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center ${n.color}`}>
                    <n.icon size={18} />
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-bold">{n.title}</div>
                    <div className="text-xs text-zinc-500 line-clamp-2">{n.desc}</div>
                    <div className="text-[10px] text-zinc-400">{n.time}</div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full py-2 text-xs font-bold text-zinc-400 hover:text-zinc-900 transition-colors">View All Notifications</button>
          </div>
        </div>

        <div
          onClick={() => setView('profile')}
          className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-all ${view === 'profile' ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-500 hover:bg-zinc-200'}`}
        >
          <User size={20} />
        </div>
      </div>
    </nav>
  );
}
