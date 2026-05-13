import { trpc } from '@/providers/trpc';
import { BookOpen, ExternalLink, TrendingUp } from 'lucide-react';

export default function Publications() {
  const { data } = trpc.publication.list.useQuery({ limit: 50, offset: 0 });

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <BookOpen className="w-6 h-6 text-[#00B4D8]" />
        <h1 className="font-mono text-2xl font-bold text-white uppercase tracking-wider">Publications</h1>
      </div>
      <p className="text-white/40 text-sm mb-6">Curated collection of high-impact neuroscience publications</p>

      <div className="space-y-4">
        {data?.items?.map(pub => (
          <a key={pub.id} href={pub.url || '#'} target="_blank" rel="noopener noreferrer"
            className="flex items-start gap-4 p-5 bg-white/[0.03] border border-white/10 rounded hover:border-[#00B4D8]/40 transition-all group">
            <div className="w-12 h-12 rounded bg-[#0077B6]/10 flex items-center justify-center shrink-0">
              <BookOpen className="w-6 h-6 text-[#0077B6]" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-white group-hover:text-[#00B4D8] transition-colors mb-1">
                {pub.title}
              </h3>
              <p className="text-xs text-white/40 mb-2">{((pub.authors as string[]) || []).slice(0, 3).join(', ')} et al. &middot; {pub.journal} ({pub.year})</p>
              <div className="flex flex-wrap gap-1.5">
                {((pub.keywords as string[]) || []).slice(0, 4).map(k => (
                  <span key={k} className="px-2 py-0.5 bg-[#0077B6]/20 text-[#00B4D8] text-[10px] font-mono rounded">{k}</span>
                ))}
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="flex items-center gap-1 text-[#00B4D8]">
                <TrendingUp className="w-3 h-3" />
                <span className="font-mono text-sm font-bold">{pub.citations}</span>
              </div>
              <div className="text-[10px] text-white/30">citations</div>
              <ExternalLink className="w-4 h-4 text-white/20 group-hover:text-[#00B4D8] mt-2 ml-auto transition-colors" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
