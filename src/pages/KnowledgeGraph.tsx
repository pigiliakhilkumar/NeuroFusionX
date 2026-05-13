import { useState } from 'react';
import { Link } from 'react-router';
import { trpc } from '@/providers/trpc';
import { Network, Brain, Dna, Pill, Activity, MapPin, Circle, ArrowRight } from 'lucide-react';

const nodeColors: Record<string, string> = {
  disease: '#00B4D8',
  gene: '#0077B6',
  drug: '#00B4D8',
  pathway: '#0077B6',
  brain_region: '#00B4D8',
};

const nodeIcons: Record<string, React.ElementType> = {
  disease: Brain,
  gene: Dna,
  drug: Pill,
  pathway: Activity,
  brain_region: MapPin,
};

export default function KnowledgeGraph() {
  const { data: stats } = trpc.knowledgeGraph.getStats.useQuery();
  const [_selectedNode, setSelectedNode] = useState<{ id: number; type: string } | null>(null);

  // Sample nodes for visualization
  const nodes = [
    { id: 1, label: "Alzheimer's Disease", type: "disease", x: 50, y: 30 },
    { id: 2, label: "APP", type: "gene", x: 25, y: 20 },
    { id: 3, label: "PSEN1", type: "gene", x: 75, y: 20 },
    { id: 4, label: "Donepezil", type: "drug", x: 25, y: 50 },
    { id: 5, label: "Lecanemab", type: "drug", x: 75, y: 50 },
    { id: 6, label: "Parkinson's Disease", type: "disease", x: 50, y: 70 },
    { id: 7, label: "SNCA", type: "gene", x: 20, y: 80 },
    { id: 8, label: "LRRK2", type: "gene", x: 80, y: 80 },
  ];

  const edges = [
    { from: 1, to: 2 }, { from: 1, to: 3 }, { from: 1, to: 4 }, { from: 1, to: 5 },
    { from: 6, to: 7 }, { from: 6, to: 8 },
  ];

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-2">
        <Network className="w-6 h-6 text-[#00B4D8]" />
        <h1 className="font-mono text-2xl font-bold text-white uppercase tracking-wider">Knowledge Graph</h1>
      </div>
      <p className="text-white/40 text-sm mb-6">Biomedical knowledge graph linking genes, diseases, drugs, and pathways</p>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="p-4 bg-white/[0.03] border border-white/10 rounded text-center">
          <div className="font-mono text-2xl font-bold text-[#00B4D8]">{stats?.total || 0}</div>
          <div className="text-[10px] text-white/40 font-mono uppercase">Total Relations</div>
        </div>
        {stats?.byRelation?.map((r: any) => (
          <div key={r.type} className="p-4 bg-white/[0.03] border border-white/10 rounded text-center">
            <div className="font-mono text-xl font-bold text-white">{r.count}</div>
            <div className="text-[10px] text-white/40 font-mono uppercase">{r.type}</div>
          </div>
        ))}
      </div>

      {/* Interactive graph visualization */}
      <div className="relative w-full h-[500px] bg-white/[0.02] border border-white/10 rounded mb-8 overflow-hidden">
        <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {/* Edges */}
          {edges.map((edge, i) => {
            const from = nodes.find(n => n.id === edge.from);
            const to = nodes.find(n => n.id === edge.to);
            if (!from || !to) return null;
            return (
              <line key={i} x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                stroke="rgba(0,180,216,0.3)" strokeWidth="0.3">
                <animate attributeName="stroke-opacity" values="0.3;0.6;0.3" dur="3s" repeatCount="indefinite" />
              </line>
            );
          })}
          {/* Nodes */}
          {nodes.map(node => {
            const color = nodeColors[node.type] || '#00B4D8';
            return (
              <g key={node.id} className="cursor-pointer" onClick={() => setSelectedNode({ id: node.id, type: node.type })}>
                <circle cx={node.x} cy={node.y} r="4" fill={`${color}20`} stroke={color} strokeWidth="0.5">
                  <animate attributeName="r" values="4;4.5;4" dur="3s" repeatCount="indefinite" />
                </circle>
                <text x={node.x} y={node.y + 7} textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="3" fontFamily="monospace">
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 flex flex-wrap gap-3">
          {Object.entries(nodeColors).slice(0, 3).map(([type, color]) => {
            const Icon = nodeIcons[type] || Circle;
            return (
              <div key={type} className="flex items-center gap-1.5">
                <Icon className="w-3 h-3" style={{ color }} />
                <span className="text-[10px] text-white/40 font-mono uppercase">{type}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Entity cards */}
      <div className="grid md:grid-cols-3 gap-4">
        {['disease', 'gene', 'drug'].map(type => {
          const Icon = nodeIcons[type] || Circle;
          const color = nodeColors[type] || '#00B4D8';
          return (
            <Link key={type} to={`/${type}s`}
              className="p-4 bg-white/[0.03] border border-white/10 rounded hover:border-[#00B4D8]/40 transition-all flex items-center gap-3">
              <div className="w-10 h-10 rounded flex items-center justify-center" style={{ backgroundColor: `${color}15` }}>
                <Icon className="w-5 h-5" style={{ color }} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white capitalize">{type}s</h3>
                <span className="text-xs text-white/40">Explore all {type} nodes</span>
              </div>
              <ArrowRight className="w-4 h-4 text-white/20 ml-auto" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
