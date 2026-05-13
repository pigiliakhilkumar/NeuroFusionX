import { trpc } from '@/providers/trpc';
import { Network } from 'lucide-react';

export default function PathwayExplorer() {
  const { data } = trpc.pathway.list.useQuery({ limit: 50, offset: 0 });

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <Network className="w-6 h-6 text-[#00B4D8]" />
        <h1 className="font-mono text-2xl font-bold text-white uppercase tracking-wider">Pathway Explorer</h1>
      </div>
      <p className="text-white/40 text-sm mb-6">Interactive pathway maps with gene networks and disease associations</p>

      <div className="grid md:grid-cols-2 gap-4">
        {data?.items?.map(pw => (
          <div key={pw.id} className="p-5 bg-white/[0.03] border border-white/10 rounded hover:border-[#00B4D8]/40 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded bg-[#00B4D8]/10 flex items-center justify-center">
                <Network className="w-5 h-5 text-[#00B4D8]" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">{pw.name}</h3>
                <span className="text-xs text-white/40 font-mono">{pw.keggId || pw.reactomeId}</span>
              </div>
            </div>
            <p className="text-sm text-white/50 mb-3">{pw.description}</p>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {((pw.genesInvolved as string[]) || []).slice(0, 6).map(g => (
                <span key={g} className="px-2 py-0.5 bg-[#0077B6]/20 text-[#00B4D8] text-[10px] font-mono rounded">{g}</span>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-white/30">{pw.category}</span>
              <span className="text-xs text-[#00B4D8]">{((pw.genesInvolved as string[]) || []).length} genes</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
