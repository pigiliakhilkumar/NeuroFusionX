import { useState } from 'react';
import { useSearchParams, Link } from 'react-router';
import { trpc } from '@/providers/trpc';
import { Search, Brain, Dna, Pill, BookOpen, Database, Network, MapPin, Beaker } from 'lucide-react';

const categoryIcons: Record<string, React.ElementType> = {
  diseases: Brain,
  genes: Dna,
  drugs: Pill,
  publications: BookOpen,
  datasets: Database,
  pathways: Network,
  biomarkers: Beaker,
  brainRegions: MapPin,
};

const categoryLabels: Record<string, string> = {
  diseases: 'Diseases',
  genes: 'Genes',
  drugs: 'Drugs',
  publications: 'Publications',
  datasets: 'Datasets',
  pathways: 'Pathways',
  biomarkers: 'Biomarkers',
  brainRegions: 'Brain Regions',
};

const categoryColors: Record<string, string> = {
  diseases: '#00B4D8',
  genes: '#0077B6',
  drugs: '#00B4D8',
  publications: '#0077B6',
  datasets: '#00B4D8',
  pathways: '#0077B6',
  biomarkers: '#00B4D8',
  brainRegions: '#0077B6',
};

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const { data, isLoading } = trpc.search.global.useQuery({ query, limit: 20 }, { enabled: query.length > 0 });

  const allResults = data ? [
    ...((data.diseases || []).map((r: any) => ({ ...r, category: 'diseases', title: r.name, slug: r.slug }))),
    ...((data.genes || []).map((r: any) => ({ ...r, category: 'genes', title: r.symbol }))),
    ...((data.drugs || []).map((r: any) => ({ ...r, category: 'drugs', title: r.name }))),
    ...((data.publications || []).map((r: any) => ({ ...r, category: 'publications', title: r.title }))),
    ...((data.datasets || []).map((r: any) => ({ ...r, category: 'datasets', title: r.title }))),
    ...((data.biomarkers || []).map((r: any) => ({ ...r, category: 'biomarkers', title: r.name }))),
    ...((data.brainRegions || []).map((r: any) => ({ ...r, category: 'brainRegions', title: r.name }))),
    ...((data.pathways || []).map((r: any) => ({ ...r, category: 'pathways', title: r.name }))),
  ] : [];

  const filtered = activeCategory === 'all' ? allResults : allResults.filter((r: any) => r.category === activeCategory);
  const counts = allResults.reduce((acc: Record<string, number>, r: any) => {
    acc[r.category] = (acc[r.category] || 0) + 1;
    return acc;
  }, {});

  const getPath = (r: any) => {
    switch (r.category) {
      case 'diseases': return `/diseases/${r.slug}`;
      case 'genes': return `/genes/${r.id}`;
      case 'drugs': return `/drugs/${r.id}`;
      case 'brainRegions': return `/brain-atlas/${r.id}`;
      default: return `/${r.category}`;
    }
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <Search className="w-6 h-6 text-[#00B4D8]" />
        <h1 className="font-mono text-2xl font-bold text-white uppercase tracking-wider">AI Neuro Search</h1>
      </div>
      <p className="text-white/40 text-sm mb-6">Semantic search across genes, diseases, drugs, pathways, and publications</p>

      {/* Search input */}
      <form className="relative mb-8" onSubmit={(e) => { e.preventDefault(); }}>
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
        <input type="text" defaultValue={query} placeholder="Search across all neuroinformatics data..."
          className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#00B4D8]/50"
        />
      </form>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button onClick={() => setActiveCategory('all')}
          className={`px-3 py-1.5 text-xs font-mono rounded border transition-all ${activeCategory === 'all' ? 'bg-[#00B4D8]/15 border-[#00B4D8]/40 text-[#00B4D8]' : 'bg-white/5 border-white/10 text-white/60 hover:border-white/30'}`}>
          All ({allResults.length})
        </button>
        {Object.entries(counts).map(([cat, count]) => {
          const Icon = categoryIcons[cat] || Search;
          return (
            <button key={cat} onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 text-xs font-mono rounded border transition-all flex items-center gap-1 ${activeCategory === cat ? 'bg-[#00B4D8]/15 border-[#00B4D8]/40 text-[#00B4D8]' : 'bg-white/5 border-white/10 text-white/60 hover:border-white/30'}`}>
              <Icon className="w-3 h-3" /> {categoryLabels[cat]} ({count})
            </button>
          );
        })}
      </div>

      {/* Results */}
      {isLoading ? (
        <div className="text-center py-12 text-[#00B4D8] font-mono animate-pulse">Searching neural database...</div>
      ) : (
        <div className="space-y-3">
          {filtered.map((result: any) => {
            const Icon = categoryIcons[result.category] || Search;
            const color = categoryColors[result.category] || '#00B4D8';
            return (
              <Link key={`${result.category}-${result.id}`} to={getPath(result)}
                className="flex items-start gap-4 p-4 bg-white/[0.03] border border-white/10 rounded hover:border-[#00B4D8]/40 transition-all group">
                <div className="w-10 h-10 rounded flex items-center justify-center shrink-0" style={{ backgroundColor: `${color}15` }}>
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-white group-hover:text-[#00B4D8] transition-colors">
                    {result.title}
                  </h3>
                  <p className="text-xs text-white/40 mt-0.5">{categoryLabels[result.category]}</p>
                  {result.description && <p className="text-xs text-white/30 mt-1 line-clamp-1">{result.description}</p>}
                </div>
              </Link>
            );
          })}
          {filtered.length === 0 && !isLoading && (
            <div className="text-center py-12 text-white/30 font-mono">No results found for "{query}"</div>
          )}
        </div>
      )}
    </div>
  );
}
