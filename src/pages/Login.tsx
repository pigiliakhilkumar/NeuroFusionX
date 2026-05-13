import { useState } from 'react';
import { Link } from 'react-router';
import { trpc } from '@/providers/trpc';
import { Zap, LogIn, AlertCircle } from 'lucide-react';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const loginMutation = trpc.localAuth.login.useMutation({
    onSuccess: (data) => {
      localStorage.setItem('local_user', JSON.stringify(data));
      window.location.href = '/';
    },
    onError: (err) => {
      setError(err.message);
      setIsLoading(false);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    loginMutation.mutate({ username, password });
  };

  return (
    <div className="min-h-screen bg-[#03045E] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <Zap className="w-6 h-6 text-[#00B4D8]" />
            <span className="font-mono text-lg font-bold tracking-wider text-white">
              NEUROFUSION<span className="text-[#00B4D8]">X</span>
            </span>
          </Link>
          <h1 className="font-mono text-xl font-bold text-white uppercase tracking-wider mb-2">Neural Access</h1>
          <p className="text-sm text-white/40">Sign in to access the neuroinformatics ecosystem</p>
        </div>

        <div className="p-6 bg-white/[0.03] border border-white/10 rounded">
          {error && (
            <div className="flex items-center gap-2 p-3 mb-4 bg-red-500/10 border border-red-500/20 rounded text-xs text-red-400">
              <AlertCircle className="w-4 h-4 shrink-0" /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-white/40 uppercase tracking-wider mb-1.5">Username</label>
              <input
                type="text" value={username} onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#00B4D8]/50"
                placeholder="Enter username" required
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-white/40 uppercase tracking-wider mb-1.5">Password</label>
              <input
                type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#00B4D8]/50"
                placeholder="Enter password" required
              />
            </div>
            <button
              type="submit" disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#00B4D8] text-[#03045E] font-mono text-sm font-bold uppercase tracking-wider rounded hover:bg-[#00B4D8]/90 transition-all disabled:opacity-50"
            >
              <LogIn className="w-4 h-4" />
              {isLoading ? 'Authenticating...' : 'Initialize Session'}
            </button>
          </form>

          <div className="mt-4 pt-4 border-t border-white/10 text-center">
            <span className="text-xs text-white/40">No neural access? </span>
            <Link to="/register" className="text-xs text-[#00B4D8] hover:text-white transition-colors">Register</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
