import { useState } from 'react';
import { Link } from 'react-router';
import { trpc } from '@/providers/trpc';
import { Brain, TrendingUp, ArrowRight } from 'lucide-react';

export default function DiseaseHub() {
  const { data } = trpc.disease.list.useQuery({ limit: 50, offset: 0 });

  const categories = ['All', 'Neurodegenerative', 'Brain Tumor', 'Seizure Disorder', 'Headache Disorder', 'Autoimmune', 'Neurodevelopmental', 'Mood Disorder', 'Psychotic Disorder'];
  const [activeCategory, setActiveCategory] = useState('All');
  const filtered = activeCategory === 'All' ? data?.items : data?.items.filter(d => d.category === activeCategory);

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <Brain className="w-6 h-6 text-[#00B4D8]" />
        <h1 className="font-mono text-2xl font-bold text-white uppercase tracking-wider">
          Brain Disease Hub
        </h1>
      </div>
      <p className="text-white/40 text-sm mb-6">Comprehensive disease profiles with molecular mechanisms, biomarkers, and therapeutic targets</p>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 text-xs font-mono rounded border transition-all ${
              activeCategory === cat
                ? 'bg-[#00B4D8]/15 border-[#00B4D8]/40 text-[#00B4D8]'
                : 'bg-white/5 border-white/10 text-white/60 hover:border-white/30'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {filtered?.map(disease => (
          <Link
            key={disease.id}
            to={`/diseases/${disease.slug}`}
            className="group p-5 bg-white/[0.03] border border-white/10 rounded hover:border-[#00B4D8]/40 hover:shadow-[0_4px_24px_rgba(0,180,216,0.1)] transition-all"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-[#00B4D8]/10 flex items-center justify-center">
                  <Brain className="w-5 h-5 text-[#00B4D8]" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-white group-hover:text-[#00B4D8] transition-colors">
                    {disease.name}
                  </h3>
                  <span className="text-xs text-white/40 font-mono">{disease.category}</span>
                </div>
              </div>
              {disease.researchTrend === 'rising' && (
                <span className="flex items-center gap-1 text-[10px] font-mono text-[#00B4D8]">
                  <TrendingUp className="w-3 h-3" /> RISING
                </span>
              )}
            </div>
            <p className="text-sm text-white/50 mb-3 line-clamp-2">{disease.description}</p>
            <div className="flex flex-wrap gap-1.5 mb-3">
              {(disease.associatedGenes as string[] || []).slice(0, 5).map(g => (
                <span key={g} className="px-2 py-0.5 bg-[#0077B6]/20 text-[#00B4D8] text-[10px] font-mono rounded">
                  {g}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-white/30">{disease.prevalence}</span>
              <span className="flex items-center gap-1 text-xs text-[#00B4D8] opacity-0 group-hover:opacity-100 transition-opacity">
                Explore <ArrowRight className="w-3 h-3" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
