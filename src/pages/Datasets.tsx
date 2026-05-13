import { trpc } from '@/providers/trpc';
import { Database, Download, HardDrive } from 'lucide-react';

const dataTypeColors: Record<string, string> = {
  rnaseq: '#00B4D8',
  wgs: '#0077B6',
  proteomics: '#00B4D8',
  imaging: '#0077B6',
  clinical: '#00B4D8',
  multiomics: '#0077B6',
};

export default function Datasets() {
  const { data } = trpc.dataset.list.useQuery({ limit: 50, offset: 0 });

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <Database className="w-6 h-6 text-[#00B4D8]" />
        <h1 className="font-mono text-2xl font-bold text-white uppercase tracking-wider">Dataset Marketplace</h1>
      </div>
      <p className="text-white/40 text-sm mb-6">Browse, preview, and download neuroinformatics datasets</p>

      <div className="grid md:grid-cols-2 gap-4">
        {data?.items?.map(ds => (
          <div key={ds.id} className="p-5 bg-white/[0.03] border border-white/10 rounded hover:border-[#00B4D8]/40 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded flex items-center justify-center" style={{ backgroundColor: `${dataTypeColors[ds.dataType || 'rnaseq']}15` }}>
                <Database className="w-5 h-5" style={{ color: dataTypeColors[ds.dataType || 'rnaseq'] }} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-white truncate">{ds.title}</h3>
                <span className="text-xs text-white/40 font-mono">{ds.accession}</span>
              </div>
              <span className="px-2 py-0.5 text-[10px] font-mono rounded uppercase" style={{ backgroundColor: `${dataTypeColors[ds.dataType || 'rnaseq']}15`, color: dataTypeColors[ds.dataType || 'rnaseq'] }}>
                {ds.dataType}
              </span>
            </div>
            <p className="text-sm text-white/50 mb-3 line-clamp-2">{ds.description}</p>
            <div className="flex items-center gap-4 text-xs text-white/30 mb-3">
              <span className="flex items-center gap-1"><HardDrive className="w-3 h-3" /> {ds.size}</span>
              <span>{ds.samples?.toLocaleString()} samples</span>
              <span>{ds.organism}</span>
            </div>
            {ds.downloadUrl && (
              <a href={ds.downloadUrl} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#00B4D8]/10 border border-[#00B4D8]/30 rounded text-xs text-[#00B4D8] hover:bg-[#00B4D8]/20 transition-all">
                <Download className="w-3 h-3" /> Download Dataset
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
