import { useParams, Link } from 'react-router';
import { trpc } from '@/providers/trpc';
import { Dna, Brain, ArrowLeft, Activity } from 'lucide-react';

export default function GeneDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: gene } = trpc.gene.getById.useQuery({ id: Number(id) });

  if (!gene) return <div className="p-8 text-center text-[#00B4D8] font-mono animate-pulse">Loading gene data...</div>;

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      <Link to="/genes" className="flex items-center gap-2 text-sm text-white/40 hover:text-[#00B4D8] mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Gene Explorer
      </Link>

      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-lg bg-[#00B4D8]/10 flex items-center justify-center">
          <Dna className="w-7 h-7 text-[#00B4D8]" />
        </div>
        <div>
          <h1 className="font-mono text-2xl font-bold text-[#00B4D8]">{gene.symbol}</h1>
          <p className="text-sm text-white/60">{gene.name}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h2 className="font-mono text-sm font-bold text-white uppercase mb-3">Description</h2>
            <p className="text-sm text-white/60">{gene.description}</p>
          </div>
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h2 className="font-mono text-sm font-bold text-white uppercase mb-3 flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#00B4D8]" /> Function
            </h2>
            <p className="text-sm text-white/60">{gene.function}</p>
          </div>
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h2 className="font-mono text-sm font-bold text-white uppercase mb-3">Expression Regions</h2>
            <div className="flex flex-wrap gap-2">
              {((gene.expressionRegions as string[]) || []).map(r => (
                <span key={r} className="px-3 py-1.5 bg-[#0077B6]/20 text-[#00B4D8] text-xs font-mono rounded">{r}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h3 className="font-mono text-xs text-white/40 uppercase mb-3">Genomic Location</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-white/40">Chromosome</span><span className="text-white">{gene.chromosome}</span></div>
              <div className="flex justify-between"><span className="text-white/40">Start</span><span className="text-white font-mono">{gene.startPosition?.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-white/40">End</span><span className="text-white font-mono">{gene.endPosition?.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-white/40">Strand</span><span className="text-white">{gene.strand}</span></div>
            </div>
          </div>
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h3 className="font-mono text-xs text-white/40 uppercase mb-3 flex items-center gap-2"><Brain className="w-3 h-3 text-[#00B4D8]" /> Associated Diseases</h3>
            {((gene.associatedDiseases as string[]) || []).map(d => (
              <Link key={d} to={`/diseases?search=${d}`} className="block text-sm text-[#00B4D8] hover:text-white py-1 transition-colors">{d}</Link>
            ))}
          </div>
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h3 className="font-mono text-xs text-white/40 uppercase mb-3">Pathways</h3>
            {((gene.pathways as string[]) || []).map(p => (
              <span key={p} className="block text-sm text-white/60 py-0.5">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
