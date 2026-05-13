import { useParams, Link } from 'react-router';
import { trpc } from '@/providers/trpc';
import { Brain, Dna, Pill, Beaker, ArrowLeft, TrendingUp, Activity } from 'lucide-react';

export default function DiseaseDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { data: disease } = trpc.disease.getBySlug.useQuery({ slug: slug || '' });

  if (!disease) {
    return (
      <div className="p-8 text-center">
        <div className="animate-pulse text-[#00B4D8] font-mono">Loading neural data...</div>
      </div>
    );
  }

  const genes = (disease.associatedGenes as string[]) || [];
  const drugsList = (disease.drugs as string[]) || [];
  const biomarkersList = (disease.biomarkers as string[]) || [];
  const symptoms = (disease.symptoms as string[]) || [];

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto">
      <Link to="/diseases" className="flex items-center gap-2 text-sm text-white/40 hover:text-[#00B4D8] transition-colors mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Disease Hub
      </Link>

      <div className="flex items-start gap-4 mb-8">
        <div className="w-14 h-14 rounded-lg bg-[#00B4D8]/10 flex items-center justify-center shrink-0">
          <Brain className="w-7 h-7 text-[#00B4D8]" />
        </div>
        <div>
          <h1 className="font-mono text-2xl font-bold text-white mb-1">{disease.name}</h1>
          <div className="flex items-center gap-3">
            <span className="px-2 py-0.5 bg-[#0077B6]/20 text-[#00B4D8] text-xs font-mono rounded">{disease.category}</span>
            {disease.researchTrend === 'rising' && (
              <span className="flex items-center gap-1 text-xs font-mono text-[#00B4D8]">
                <TrendingUp className="w-3 h-3" /> RISING TREND
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Overview */}
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h2 className="font-mono text-sm font-bold text-white uppercase tracking-wider mb-3">Disease Overview</h2>
            <p className="text-sm text-white/60 leading-relaxed">{disease.description}</p>
          </div>

          {/* Molecular Mechanisms */}
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h2 className="font-mono text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#00B4D8]" /> Molecular Mechanisms
            </h2>
            <p className="text-sm text-white/60 leading-relaxed">{disease.molecularMechanisms}</p>
          </div>

          {/* Symptoms */}
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h2 className="font-mono text-sm font-bold text-white uppercase tracking-wider mb-3">Clinical Symptoms</h2>
            <div className="flex flex-wrap gap-2">
              {symptoms.map(s => (
                <span key={s} className="px-3 py-1.5 bg-[#00B4D8]/10 border border-[#00B4D8]/20 text-[#00B4D8] text-xs font-mono rounded">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Associated Genes */}
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h2 className="font-mono text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <Dna className="w-4 h-4 text-[#00B4D8]" /> Associated Genes
            </h2>
            <div className="flex flex-wrap gap-2">
              {genes.map(g => (
                <Link
                  key={g}
                  to={`/genes?search=${g}`}
                  className="px-3 py-1.5 bg-[#0077B6]/20 text-[#00B4D8] text-xs font-mono rounded hover:bg-[#0077B6]/30 transition-colors"
                >
                  {g}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Stats */}
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h3 className="font-mono text-xs text-white/40 uppercase tracking-wider mb-3">Epidemiology</h3>
            <div className="space-y-3">
              <div>
                <div className="text-xs text-white/40">Prevalence</div>
                <div className="text-sm text-white font-medium">{disease.prevalence}</div>
              </div>
              <div>
                <div className="text-xs text-white/40">Research Trend</div>
                <div className="text-sm text-[#00B4D8] font-medium capitalize">{disease.researchTrend}</div>
              </div>
            </div>
          </div>

          {/* Biomarkers */}
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h3 className="font-mono text-xs text-white/40 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Beaker className="w-3 h-3 text-[#00B4D8]" /> Key Biomarkers
            </h3>
            <div className="space-y-2">
              {biomarkersList.map(b => (
                <div key={b} className="text-sm text-white/60">{b}</div>
              ))}
            </div>
          </div>

          {/* Drugs */}
          <div className="p-5 bg-white/[0.03] border border-white/10 rounded">
            <h3 className="font-mono text-xs text-white/40 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Pill className="w-3 h-3 text-[#00B4D8]" /> Therapeutic Drugs
            </h3>
            <div className="space-y-2">
              {drugsList.map(d => (
                <Link
                  key={d}
                  to={`/drugs?search=${d}`}
                  className="block text-sm text-[#00B4D8] hover:text-white transition-colors"
                >
                  {d}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
