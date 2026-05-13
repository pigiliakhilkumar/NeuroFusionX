import { useState } from 'react';

import { trpc } from '@/providers/trpc';
import { Activity, Beaker } from 'lucide-react';

const diseases = ['All', "Alzheimer's Disease", "Parkinson's Disease", "Glioblastoma", "Multiple Sclerosis", "Depression", "Migraine"];
const types = ['All', 'protein', 'gene', 'metabolite', 'imaging', 'composite'];

export default function BiomarkerEngine() {
  const [activeDisease, setActiveDisease] = useState('All');
  const [activeType, setActiveType] = useState('All');
  const { data } = trpc.biomarker.list.useQuery(
    activeDisease !== 'All' || activeType !== 'All'
      ? { disease: activeDisease !== 'All' ? activeDisease : undefined, type: activeType !== 'All' ? activeType : undefined }
      : {}
  );

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <Activity className="w-6 h-6 text-[#00B4D8]" />
        <h1 className="font-mono text-2xl font-bold text-white uppercase tracking-wider">BiomarkerX Engine</h1>
      </div>
      <p className="text-white/40 text-sm mb-6">AI-ranked biomarker discovery with performance metrics and clinical utility scores</p>

      {/* Filters */}
      <div className="space-y-3 mb-8">
        <div className="flex flex-wrap gap-2">
          {diseases.map(d => (
            <button key={d} onClick={() => setActiveDisease(d)}
              className={`px-3 py-1.5 text-xs font-mono rounded border transition-all ${activeDisease === d ? 'bg-[#00B4D8]/15 border-[#00B4D8]/40 text-[#00B4D8]' : 'bg-white/5 border-white/10 text-white/60 hover:border-white/30'}`}>
              {d}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {types.map(t => (
            <button key={t} onClick={() => setActiveType(t)}
              className={`px-3 py-1.5 text-xs font-mono rounded border transition-all ${activeType === t ? 'bg-[#0077B6]/15 border-[#0077B6]/40 text-[#0077B6]' : 'bg-white/5 border-white/10 text-white/60 hover:border-white/30'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Biomarkers grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data?.items?.map(bm => (
          <div key={bm.id} className="p-5 bg-white/[0.03] border border-white/10 rounded hover:border-[#00B4D8]/40 transition-all">
            <div className="flex items-center gap-2 mb-3">
              <Beaker className="w-5 h-5 text-[#00B4D8]" />
              <span className="px-2 py-0.5 bg-[#0077B6]/20 text-[#0077B6] text-[10px] font-mono rounded uppercase">{bm.type}</span>
            </div>
            <h3 className="text-sm font-semibold text-white mb-1">{bm.name}</h3>
            <p className="text-xs text-white/40 mb-3">{bm.associatedDisease}</p>

            {/* Performance metrics */}
            <div className="space-y-2 mb-3">
              {bm.auc && (
                <div>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-white/40">AUC</span>
                    <span className="text-[#00B4D8] font-mono">{bm.auc}</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-[#00B4D8] rounded-full" style={{ width: `${(bm.auc / 1) * 100}%` }} />
                  </div>
                </div>
              )}
              {bm.sensitivity && (
                <div>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-white/40">Sensitivity</span>
                    <span className="text-[#0077B6] font-mono">{bm.sensitivity}</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-[#0077B6] rounded-full" style={{ width: `${(bm.sensitivity / 1) * 100}%` }} />
                  </div>
                </div>
              )}
              {bm.specificity && (
                <div>
                  <div className="flex justify-between text-[10px] mb-1">
                    <span className="text-white/40">Specificity</span>
                    <span className="text-white/60 font-mono">{bm.specificity}</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-white/30 rounded-full" style={{ width: `${(bm.specificity / 1) * 100}%` }} />
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-white/30">{bm.sampleType}</span>
              <span className="px-2 py-0.5 bg-[#00B4D8]/10 text-[#00B4D8] text-[10px] font-mono rounded">{bm.clinicalUtility}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
