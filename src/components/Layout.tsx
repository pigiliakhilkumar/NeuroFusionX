import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router';
import { useAuth } from '@/hooks/useAuth';
import {
  Brain, Search, Activity, Pill, BookOpen,
  Database, Network, MessageSquare, Shield, Menu, X, ChevronRight,
  Dna, Stethoscope, Beaker, LogIn, LogOut, User, Zap
} from 'lucide-react';

const navItems = [
  { icon: Brain, label: 'Home', path: '/' },
  { icon: Search, label: 'AI Search', path: '/search' },
  { icon: Dna, label: 'Gene Explorer', path: '/genes' },
  { icon: Stethoscope, label: 'Disease Hub', path: '/diseases' },
  { icon: Pill, label: 'Drug Discovery', path: '/drugs' },
  { icon: Activity, label: 'BiomarkerX', path: '/biomarkers' },
  { icon: Network, label: 'Pathways', path: '/pathways' },
  { icon: Brain, label: 'Brain Atlas', path: '/brain-atlas' },
  { icon: BookOpen, label: 'Publications', path: '/publications' },
  { icon: Database, label: 'Datasets', path: '/datasets' },
  { icon: Network, label: 'Knowledge Graph', path: '/knowledge-graph' },
  { icon: MessageSquare, label: 'AI Assistant', path: '/ai-assistant' },
];

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAdmin } = useAuth();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  return (
    <div className="flex h-screen bg-[#03045E] overflow-hidden">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#02033d] border-r border-white/10 transform transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 lg:static`}
      >
        <div className="flex items-center justify-between h-16 px-4 border-b border-white/10">
          <Link to="/" className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-[#00B4D8]" />
            <span className="font-mono text-sm font-bold tracking-wider text-white">
              NEUROFUSION<span className="text-[#00B4D8]">X</span>
            </span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white/60 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-3 py-3">
          <div className="text-[10px] font-mono text-[#00B4D8] uppercase tracking-widest mb-2 px-3">
            Neural Modules
          </div>
          <nav className="space-y-0.5">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all duration-200 ${
                    isActive
                      ? 'bg-[#00B4D8]/15 text-[#00B4D8] border border-[#00B4D8]/30'
                      : 'text-white/70 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <item.icon className={`w-4 h-4 ${isActive ? 'text-[#00B4D8]' : ''}`} />
                  <span className="font-medium">{item.label}</span>
                  {isActive && <ChevronRight className="w-3 h-3 ml-auto" />}
                </Link>
              );
            })}
          </nav>
        </div>

        {isAdmin && (
          <div className="px-3 py-2 border-t border-white/10">
            <div className="text-[10px] font-mono text-[#00B4D8] uppercase tracking-widest mb-2 px-3">
              Admin
            </div>
            <Link
              to="/admin"
              className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all ${
                location.pathname === '/admin'
                  ? 'bg-[#00B4D8]/15 text-[#00B4D8] border border-[#00B4D8]/30'
                  : 'text-white/70 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Control Center</span>
            </Link>
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-white/10">
          {user ? (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#00B4D8]/20 flex items-center justify-center">
                <User className="w-4 h-4 text-[#00B4D8]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-white truncate">{user.name}</div>
                <div className="text-[10px] text-white/40 font-mono uppercase">{user.role}</div>
              </div>
              <button onClick={logout} className="text-white/40 hover:text-[#00B4D8] transition-colors">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 px-3 py-2 rounded-md text-sm text-white/70 hover:text-white hover:bg-white/5 transition-all"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="h-16 border-b border-white/10 bg-[#03045E]/80 backdrop-blur-md flex items-center justify-between px-4 z-30">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden text-white/60 hover:text-white p-1"
            >
              <Menu className="w-5 h-5" />
            </button>
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="text"
                placeholder="Search genes, diseases, drugs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-64 md:w-80 pl-9 pr-4 py-1.5 bg-white/5 border border-white/10 rounded text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#00B4D8]/50 focus:ring-1 focus:ring-[#00B4D8]/30 transition-all"
              />
            </form>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00B4D8] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00B4D8]"></span>
              </span>
              <span className="text-[10px] font-mono text-[#00B4D8] uppercase tracking-wider">
                System Online
              </span>
            </div>
            <Link
              to="/ai-assistant"
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#00B4D8]/10 border border-[#00B4D8]/30 rounded text-xs text-[#00B4D8] hover:bg-[#00B4D8]/20 transition-all"
            >
              <Beaker className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">AI Lab</span>
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
