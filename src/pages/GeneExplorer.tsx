import { useState } from 'react';
import { Link } from 'react-router';
import { trpc } from '@/providers/trpc';
import { Dna, Search, ArrowRight } from 'lucide-react';

export default function GeneExplorer() {
  const [searchQuery, setSearchQuery] = useState('');
  const { data, isLoading } = trpc.gene.list.useQuery({ limit: 50, offset: 0 });
  const { data: searchResults } = trpc.gene.search.useQuery(
    { query: searchQuery },
    { enabled: searchQuery.length > 0 }
  );

  const displayGenes = searchQuery.length > 0 ? searchResults : data?.items;

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <Dna className="w-6 h-6 text-[#00B4D8]" />
        <h1 className="font-mono text-2xl font-bold text-white uppercase tracking-wider">Gene Explorer</h1>
      </div>
      <p className="text-white/40 text-sm mb-6">Search and explore genes, their functions, associated diseases, and expression patterns</p>

      <div className="relative mb-8">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
        <input
          type="text"
          placeholder="Search by gene symbol (e.g., APP, BDNF)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#00B4D8]/50"
        />
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-[#00B4D8] font-mono animate-pulse">Loading gene database...</div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {displayGenes?.map(gene => (
            <Link
              key={gene.id}
              to={`/genes/${gene.id}`}
              className="group p-5 bg-white/[0.03] border border-white/10 rounded hover:border-[#00B4D8]/40 transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-[#00B4D8]/10 flex items-center justify-center">
                    <Dna className="w-5 h-5 text-[#00B4D8]" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#00B4D8] font-mono group-hover:text-white transition-colors">
                      {gene.symbol}
                    </h3>
                    <p className="text-xs text-white/40">{gene.name}</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-white/30">
                  Chr {gene.chromosome}
                </span>
              </div>
              <p className="text-sm text-white/50 mb-3 line-clamp-2">{gene.description}</p>
              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {((gene.associatedDiseases as string[]) || []).slice(0, 3).map(d => (
                    <span key={d} className="px-2 py-0.5 bg-[#0077B6]/20 text-[#00B4D8] text-[10px] font-mono rounded">{d}</span>
                  ))}
                </div>
                <ArrowRight className="w-4 h-4 text-[#00B4D8] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
