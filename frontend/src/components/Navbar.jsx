import { useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const initials = user?.full_name
    ? user.full_name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
    : '?';

  async function handleLogout() {
    await api.post('/api/auth/logout');
    logout();
    navigate('/login');
  }

  return (
    <header className="border-b border-zinc-800 bg-black sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="text-white text-base font-bold leading-none select-none">▲</span>
          <span className="text-zinc-700 text-lg font-light">/</span>
          <span className="font-semibold text-white text-sm tracking-tight">TaskFlow</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center shrink-0">
              <span className="text-xs font-semibold text-zinc-300 leading-none">{initials}</span>
            </div>
            <span className="text-sm text-zinc-400 hidden sm:block">{user?.full_name}</span>
          </div>
          <div className="w-px h-4 bg-zinc-800" />
          <button
            onClick={handleLogout}
            className="text-xs px-3 py-1.5 rounded-lg border border-zinc-800 hover:bg-zinc-900 hover:border-zinc-700 text-zinc-400 hover:text-zinc-300 transition-colors"
          >
            Log out
          </button>
        </div>
      </div>
    </header>
  );
}
