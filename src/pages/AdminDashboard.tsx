import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '@/hooks/useAuth';
import { trpc } from '@/providers/trpc';
import { Shield, Users, Brain, Dna, Pill, BookOpen, Database } from 'lucide-react';

export default function AdminDashboard() {
  const { isAdmin, isLoading } = useAuth();
  const navigate = useNavigate();
  const { data: stats } = trpc.admin.getStats.useQuery(undefined, { enabled: isAdmin });
  const { data: usersList } = trpc.admin.getUsers.useQuery(undefined, { enabled: isAdmin });

  useEffect(() => {
    if (!isLoading && !isAdmin) {
      navigate('/');
    }
  }, [isLoading, isAdmin, navigate]);

  if (isLoading) return <div className="p-8 text-center text-[#00B4D8] font-mono animate-pulse">Loading...</div>;
  if (!isAdmin) return null;

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <Shield className="w-6 h-6 text-[#00B4D8]" />
        <h1 className="font-mono text-2xl font-bold text-white uppercase tracking-wider">Control Center</h1>
      </div>
      <p className="text-white/40 text-sm mb-8">System administration and analytics dashboard</p>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="p-4 bg-white/[0.03] border border-white/10 rounded">
          <Users className="w-5 h-5 text-[#00B4D8] mb-2" />
          <div className="font-mono text-2xl font-bold text-white">{(stats?.users?.oauth || 0) + (stats?.users?.local || 0)}</div>
          <div className="text-[10px] text-white/40 font-mono uppercase">Total Users</div>
        </div>
        <div className="p-4 bg-white/[0.03] border border-white/10 rounded">
          <Brain className="w-5 h-5 text-[#00B4D8] mb-2" />
          <div className="font-mono text-2xl font-bold text-white">{stats?.entities?.diseases || 0}</div>
          <div className="text-[10px] text-white/40 font-mono uppercase">Diseases</div>
        </div>
        <div className="p-4 bg-white/[0.03] border border-white/10 rounded">
          <Dna className="w-5 h-5 text-[#00B4D8] mb-2" />
          <div className="font-mono text-2xl font-bold text-white">{stats?.entities?.genes || 0}</div>
          <div className="text-[10px] text-white/40 font-mono uppercase">Genes</div>
        </div>
        <div className="p-4 bg-white/[0.03] border border-white/10 rounded">
          <Pill className="w-5 h-5 text-[#00B4D8] mb-2" />
          <div className="font-mono text-2xl font-bold text-white">{stats?.entities?.drugs || 0}</div>
          <div className="text-[10px] text-white/40 font-mono uppercase">Drugs</div>
        </div>
        <div className="p-4 bg-white/[0.03] border border-white/10 rounded">
          <BookOpen className="w-5 h-5 text-[#0077B6] mb-2" />
          <div className="font-mono text-2xl font-bold text-white">{stats?.entities?.publications || 0}</div>
          <div className="text-[10px] text-white/40 font-mono uppercase">Publications</div>
        </div>
        <div className="p-4 bg-white/[0.03] border border-white/10 rounded">
          <Database className="w-5 h-5 text-[#0077B6] mb-2" />
          <div className="font-mono text-2xl font-bold text-white">{stats?.entities?.datasets || 0}</div>
          <div className="text-[10px] text-white/40 font-mono uppercase">Datasets</div>
        </div>
      </div>

      {/* Users table */}
      <div className="mb-8">
        <h2 className="font-mono text-sm font-bold text-white uppercase tracking-wider mb-4">Users</h2>
        <div className="bg-white/[0.03] border border-white/10 rounded overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left px-4 py-3 text-xs font-mono text-white/40 uppercase">ID</th>
                <th className="text-left px-4 py-3 text-xs font-mono text-white/40 uppercase">Name</th>
                <th className="text-left px-4 py-3 text-xs font-mono text-white/40 uppercase">Email</th>
                <th className="text-left px-4 py-3 text-xs font-mono text-white/40 uppercase">Type</th>
                <th className="text-left px-4 py-3 text-xs font-mono text-white/40 uppercase">Role</th>
              </tr>
            </thead>
            <tbody>
              {usersList?.map((u: any) => (
                <tr key={`${u.type}-${u.id}`} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="px-4 py-3 text-white/60 font-mono text-xs">{u.id}</td>
                  <td className="px-4 py-3 text-white">{u.name || 'N/A'}</td>
                  <td className="px-4 py-3 text-white/60">{u.email || 'N/A'}</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 bg-[#0077B6]/20 text-[#00B4D8] text-[10px] font-mono rounded uppercase">{u.type}</span></td>
                  <td className="px-4 py-3"><span className={`px-2 py-0.5 text-[10px] font-mono rounded uppercase ${u.role === 'admin' ? 'bg-[#00B4D8]/20 text-[#00B4D8]' : 'bg-white/5 text-white/40'}`}>{u.role}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
