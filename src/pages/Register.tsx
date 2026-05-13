import { useState } from 'react';
import { Link } from 'react-router';
import { trpc } from '@/providers/trpc';
import { Zap, UserPlus, AlertCircle } from 'lucide-react';

export default function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const registerMutation = trpc.localAuth.register.useMutation({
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
    registerMutation.mutate({ username, password, displayName: displayName || undefined, email: email || undefined });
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
          <h1 className="font-mono text-xl font-bold text-white uppercase tracking-wider mb-2">Neural Onboarding</h1>
          <p className="text-sm text-white/40">Create your research account</p>
        </div>

        <div className="p-6 bg-white/[0.03] border border-white/10 rounded">
          {error && (
            <div className="flex items-center gap-2 p-3 mb-4 bg-red-500/10 border border-red-500/20 rounded text-xs text-red-400">
              <AlertCircle className="w-4 h-4 shrink-0" /> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-mono text-white/40 uppercase tracking-wider mb-1.5">Username *</label>
              <input type="text" value={username} onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#00B4D8]/50"
                placeholder="Choose a username" required minLength={3} />
            </div>
            <div>
              <label className="block text-xs font-mono text-white/40 uppercase tracking-wider mb-1.5">Display Name</label>
              <input type="text" value={displayName} onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#00B4D8]/50"
                placeholder="Your display name" />
            </div>
            <div>
              <label className="block text-xs font-mono text-white/40 uppercase tracking-wider mb-1.5">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#00B4D8]/50"
                placeholder="your@email.com" />
            </div>
            <div>
              <label className="block text-xs font-mono text-white/40 uppercase tracking-wider mb-1.5">Password *</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#00B4D8]/50"
                placeholder="Min 6 characters" required minLength={6} />
            </div>
            <button type="submit" disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-[#00B4D8] text-[#03045E] font-mono text-sm font-bold uppercase tracking-wider rounded hover:bg-[#00B4D8]/90 transition-all disabled:opacity-50">
              <UserPlus className="w-4 h-4" />
              {isLoading ? 'Creating Account...' : 'Create Neural Profile'}
            </button>
          </form>

          <div className="mt-4 pt-4 border-t border-white/10 text-center">
            <span className="text-xs text-white/40">Already have access? </span>
            <Link to="/login" className="text-xs text-[#00B4D8] hover:text-white transition-colors">Sign In</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
