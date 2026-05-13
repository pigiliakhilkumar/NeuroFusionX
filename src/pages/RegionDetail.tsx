import { useParams, Link } from 'react-router';
import { trpc } from '@/providers/trpc';
import { Brain, ArrowLeft, Activity } from 'lucide-react';

export default function RegionDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: region } = trpc.brainRegion.getById.useQuery({ id: Number(id) });

  if (!region) return <div className="p-8 text-center text-[#00B4D8] font-mono animate-pulse">Loading brain region...</div>;

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      <Link to="/brain-atlas" className="flex items-center gap-2 text-sm text-white/40 hover:text-[#00B4D8] mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Brain Atlas
      </Link>

      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-lg bg-[#00B4D8]/10 flex items-center justify-center">
          <Brain className="w-7 h-7 text-[#00B4D8]" />
        </div>
        <div>
          <h1 className="font-mono text-2xl font-bold text-white">{region.name}</h1>
          <span className="text-xs text-white/40 font-mono">{region.lobe} &middot; {region.hemisphere}</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h2 className="font-mono text-sm font-bold text-white uppercase mb-3">Description</h2>
            <p className="text-sm text-white/60">{region.description}</p>
          </div>
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h2 className="font-mono text-sm font-bold text-white uppercase mb-3 flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#00B4D8]" /> Functions
            </h2>
            <div className="flex flex-wrap gap-2">
              {((region.functions as string[]) || []).map(f => (
                <span key={f} className="px-3 py-1.5 bg-[#00B4D8]/10 border border-[#00B4D8]/20 text-[#00B4D8] text-xs font-mono rounded">{f}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h3 className="font-mono text-xs text-white/40 uppercase mb-3">Properties</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-white/40">Volume</span><span className="text-white font-mono">{region.volume} cm&sup3;</span></div>
              <div className="flex justify-between"><span className="text-white/40">Hemisphere</span><span className="text-white">{region.hemisphere}</span></div>
              <div className="flex justify-between"><span className="text-white/40">Lobe</span><span className="text-white">{region.lobe}</span></div>
            </div>
          </div>
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h3 className="font-mono text-xs text-white/40 uppercase mb-3">Associated Diseases</h3>
            {((region.associatedDiseases as string[]) || []).map(d => (
              <span key={d} className="block text-sm text-[#00B4D8] py-0.5">{d}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
