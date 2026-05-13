import { useState } from 'react';
import { Link } from 'react-router';
import { trpc } from '@/providers/trpc';
import { Brain, MapPin, ArrowRight } from 'lucide-react';

const lobes = ['All', 'Frontal', 'Temporal', 'Occipital', 'Subcortical', 'Midbrain', 'Hindbrain'];

export default function BrainAtlas() {
  const [activeLobe, setActiveLobe] = useState('All');
  const { data } = trpc.brainRegion.list.useQuery(
    activeLobe !== 'All' ? { lobe: activeLobe, limit: 50, offset: 0 } : { limit: 50, offset: 0 }
  );

  // Simplified 3D-like brain visualization
  const regionPositions = [
    { name: 'Prefrontal Cortex', x: 50, y: 15, lobe: 'Frontal' },
    { name: 'Primary Motor Cortex', x: 50, y: 30, lobe: 'Frontal' },
    { name: 'Broca\'s Area', x: 35, y: 25, lobe: 'Frontal' },
    { name: 'Hippocampus', x: 55, y: 55, lobe: 'Temporal' },
    { name: 'Amygdala', x: 45, y: 50, lobe: 'Temporal' },
    { name: 'Thalamus', x: 50, y: 45, lobe: 'Subcortical' },
    { name: 'Striatum', x: 42, y: 42, lobe: 'Subcortical' },
    { name: 'Substantia Nigra', x: 50, y: 58, lobe: 'Midbrain' },
    { name: 'Visual Cortex (V1)', x: 50, y: 82, lobe: 'Occipital' },
    { name: 'Cerebellum', x: 50, y: 90, lobe: 'Hindbrain' },
  ];

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <Brain className="w-6 h-6 text-[#00B4D8]" />
        <h1 className="font-mono text-2xl font-bold text-white uppercase tracking-wider">Interactive Brain Atlas</h1>
      </div>
      <p className="text-white/40 text-sm mb-6">3D brain region explorer with functional annotations and disease mappings</p>

      {/* Brain visualization */}
      <div className="relative w-full max-w-lg mx-auto mb-10">
        <svg viewBox="0 0 100 100" className="w-full h-auto">
          {/* Brain outline */}
          <ellipse cx="50" cy="45" rx="30" ry="38" fill="none" stroke="rgba(0,180,216,0.3)" strokeWidth="0.5" />
          <ellipse cx="50" cy="45" rx="28" ry="35" fill="rgba(0,180,216,0.05)" stroke="rgba(0,180,216,0.15)" strokeWidth="0.3" />
          {/* Corpus callosum */}
          <path d="M 20 45 Q 50 35 80 45" fill="none" stroke="rgba(0,180,216,0.2)" strokeWidth="0.3" />
          {/* Lobe dividers */}
          <line x1="35" y1="10" x2="30" y2="35" stroke="rgba(0,180,216,0.2)" strokeWidth="0.3" />
          <line x1="65" y1="10" x2="70" y2="35" stroke="rgba(0,180,216,0.2)" strokeWidth="0.3" />
          <line x1="30" y1="35" x2="25" y2="65" stroke="rgba(0,180,216,0.2)" strokeWidth="0.3" />
          <line x1="70" y1="35" x2="75" y2="65" stroke="rgba(0,180,216,0.2)" strokeWidth="0.3" />
          {/* Cerebellum */}
          <circle cx="50" cy="88" r="10" fill="none" stroke="rgba(0,180,216,0.2)" strokeWidth="0.3" />
          {/* Region nodes */}
          {regionPositions.map((r) => (
            <g key={r.name}>
              <circle cx={r.x} cy={r.y} r="2" fill="#00B4D8" opacity="0.8" />
              <circle cx={r.x} cy={r.y} r="3" fill="none" stroke="#00B4D8" strokeWidth="0.3" opacity="0.5">
                <animate attributeName="r" values="3;4;3" dur="3s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.5;0.2;0.5" dur="3s" repeatCount="indefinite" />
              </circle>
              <text x={r.x + 3} y={r.y + 1} fill="rgba(255,255,255,0.7)" fontSize="3" fontFamily="monospace">{r.name}</text>
            </g>
          ))}
        </svg>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {lobes.map(lobe => (
          <button key={lobe} onClick={() => setActiveLobe(lobe)}
            className={`px-3 py-1.5 text-xs font-mono rounded border transition-all ${
              activeLobe === lobe
                ? 'bg-[#00B4D8]/15 border-[#00B4D8]/40 text-[#00B4D8]'
                : 'bg-white/5 border-white/10 text-white/60 hover:border-white/30'
            }`}>
            {lobe}
          </button>
        ))}
      </div>

      {/* Regions list */}
      <div className="grid md:grid-cols-2 gap-4">
        {data?.items?.map(region => (
          <Link key={region.id} to={`/brain-atlas/${region.id}`}
            className="group p-5 bg-white/[0.03] border border-white/10 rounded hover:border-[#00B4D8]/40 transition-all">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded bg-[#00B4D8]/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-[#00B4D8]" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white group-hover:text-[#00B4D8] transition-colors">{region.name}</h3>
                <span className="text-xs text-white/40 font-mono">{region.lobe} &middot; {region.hemisphere}</span>
              </div>
              <ArrowRight className="w-4 h-4 text-[#00B4D8] opacity-0 group-hover:opacity-100 ml-auto transition-opacity" />
            </div>
            <p className="text-sm text-white/50 line-clamp-2">{region.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
