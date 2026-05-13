import { useParams, Link } from 'react-router';
import { trpc } from '@/providers/trpc';
import { Pill, ArrowLeft, Target, FlaskConical } from 'lucide-react';

export default function DrugDetail() {
  const { id } = useParams<{ id: string }>();
  const { data: drug } = trpc.drug.getById.useQuery({ id: Number(id) });

  if (!drug) return <div className="p-8 text-center text-[#00B4D8] font-mono animate-pulse">Loading drug data...</div>;

  const targets = (drug.targets as string[]) || [];
  const indications = (drug.indications as string[]) || [];
  const admet = (drug.admet as Record<string, string>) || {};

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      <Link to="/drugs" className="flex items-center gap-2 text-sm text-white/40 hover:text-[#00B4D8] mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Drug Discovery
      </Link>

      <div className="flex items-center gap-4 mb-8">
        <div className="w-14 h-14 rounded-lg bg-[#00B4D8]/10 flex items-center justify-center">
          <Pill className="w-7 h-7 text-[#00B4D8]" />
        </div>
        <div>
          <h1 className="font-mono text-2xl font-bold text-white">{drug.name}</h1>
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/40 font-mono">{drug.drugBankId}</span>
            <span className="px-2 py-0.5 bg-[#0077B6]/20 text-[#00B4D8] text-[10px] font-mono rounded">{drug.phase}</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h2 className="font-mono text-sm font-bold text-white uppercase mb-3">Description</h2>
            <p className="text-sm text-white/60">{drug.description}</p>
          </div>
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h2 className="font-mono text-sm font-bold text-white uppercase mb-3 flex items-center gap-2">
              <FlaskConical className="w-4 h-4 text-[#00B4D8]" /> Mechanism of Action
            </h2>
            <p className="text-sm text-white/60">{drug.mechanism}</p>
          </div>
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h2 className="font-mono text-sm font-bold text-white uppercase mb-3 flex items-center gap-2">
              <Target className="w-4 h-4 text-[#00B4D8]" /> Molecular Properties
            </h2>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><span className="text-white/40">Formula</span><p className="text-white font-mono">{drug.molecularFormula}</p></div>
              <div><span className="text-white/40">Weight</span><p className="text-white font-mono">{drug.molecularWeight} Da</p></div>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h3 className="font-mono text-xs text-white/40 uppercase mb-3">Targets</h3>
            {targets.map(t => (
              <span key={t} className="block text-sm text-[#00B4D8] py-0.5 font-mono">{t}</span>
            ))}
          </div>
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h3 className="font-mono text-xs text-white/40 uppercase mb-3">Indications</h3>
            {indications.map(i => (
              <span key={i} className="block text-sm text-white/60 py-0.5">{i}</span>
            ))}
          </div>
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h3 className="font-mono text-xs text-white/40 uppercase mb-3">ADMET</h3>
            {Object.entries(admet).map(([k, v]) => (
              <div key={k} className="text-xs mb-1"><span className="text-white/40 capitalize">{k}:</span> <span className="text-white/60">{v}</span></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
