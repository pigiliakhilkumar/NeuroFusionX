import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { trpc } from '@/providers/trpc';
import {
  Brain, Dna, Pill, Activity, Network, Database,
  BookOpen, Microscope, ArrowRight, Zap, TrendingUp,
  Users, Globe, BarChart3
} from 'lucide-react';

function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    if (!ctx) return;

    let w = canvas.width = window.innerWidth;
    let h = canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; r: number }[] = [];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 2 + 1,
      });
    }

    let animId: number;
    function draw() {
      ctx.fillStyle = 'rgba(3, 4, 94, 0.15)';
      ctx.fillRect(0, 0, w, h);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = '#00B4D8';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 150) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(0, 180, 216, ${0.2 * (1 - d / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animId = requestAnimationFrame(draw);
    }
    draw();

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

const quickModules = [
  { icon: Dna, label: 'Gene Explorer', desc: 'Search 20K+ genes', path: '/genes', color: '#00B4D8' },
  { icon: Brain, label: 'Disease Hub', desc: '10 brain diseases', path: '/diseases', color: '#0077B6' },
  { icon: Pill, label: 'Drug Discovery', desc: '8 drug compounds', path: '/drugs', color: '#00B4D8' },
  { icon: Activity, label: 'BiomarkerX', desc: 'AI biomarker ranking', path: '/biomarkers', color: '#0077B6' },
  { icon: Network, label: 'Pathways', desc: '6 key pathways', path: '/pathways', color: '#00B4D8' },
  { icon: Brain, label: 'Brain Atlas', desc: '10 brain regions', path: '/brain-atlas', color: '#0077B6' },
  { icon: BookOpen, label: 'Publications', desc: '7 key papers', path: '/publications', color: '#00B4D8' },
  { icon: Database, label: 'Datasets', desc: '6 omics datasets', path: '/datasets', color: '#0077B6' },
];

const stats = [
  { icon: Brain, label: 'Diseases', value: '10' },
  { icon: Dna, label: 'Genes', value: '10' },
  { icon: Pill, label: 'Drugs', value: '8' },
  { icon: Database, label: 'Datasets', value: '6' },
];

export default function Home() {
  const { data: trendingDiseases } = trpc.disease.getTrending.useQuery();
  const { data: trendingPubs } = trpc.publication.getTrending.useQuery();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <NeuralCanvas />
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Zap className="w-5 h-5 text-[#00B4D8]" />
            <span className="font-mono text-xs text-[#00B4D8] uppercase tracking-[0.3em]">
              NeuroFusionX v2.0
            </span>
          </div>
          <h1 className="font-mono text-4xl md:text-6xl font-bold text-white uppercase tracking-[0.1em] mb-4">
            Cognitive<span className="text-[#00B4D8]">Bridge</span>
          </h1>
          <p className="text-lg text-white/60 mb-8 max-w-2xl mx-auto leading-relaxed">
            One Intelligence Layer for the Entire Brain Research Universe.
            Neural-to-digital mapping for genes, diseases, drugs, and beyond.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              to="/search"
              className="px-6 py-3 bg-[#00B4D8] text-[#03045E] font-mono text-sm font-bold uppercase tracking-wider rounded hover:bg-[#00B4D8]/90 transition-all"
            >
              Initialize Uplink
            </Link>
            <Link
              to="/genes"
              className="px-6 py-3 border border-[#00B4D8] text-[#00B4D8] font-mono text-sm font-bold uppercase tracking-wider rounded hover:bg-[#00B4D8]/10 transition-all"
            >
              Explore Data
            </Link>
          </div>
        </div>

        {/* Floating stats */}
        <div className="absolute bottom-8 left-0 right-0 z-10">
          <div className="flex items-center justify-center gap-8 md:gap-16">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="flex items-center justify-center gap-1.5 mb-1">
                  <s.icon className="w-4 h-4 text-[#00B4D8]" />
                  <span className="font-mono text-2xl font-bold text-white">{s.value}</span>
                </div>
                <div className="font-mono text-[10px] text-white/40 uppercase tracking-wider">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Modules */}
      <section className="py-20 px-4 md:px-8 bg-[#03045E]">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <Microscope className="w-5 h-5 text-[#00B4D8]" />
            <h2 className="font-mono text-xl font-bold text-white uppercase tracking-wider">
              Bio-Metric Command Deck
            </h2>
          </div>
          <p className="text-white/40 text-sm mb-8">Direct access to all neural modules</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickModules.map((mod) => (
              <Link
                key={mod.path}
                to={mod.path}
                className="group p-4 bg-white/[0.03] border border-white/10 rounded hover:border-[#00B4D8]/40 hover:bg-[#00B4D8]/[0.05] hover:shadow-[0_4px_24px_rgba(0,180,216,0.15)] transition-all duration-300"
              >
                <mod.icon className="w-6 h-6 mb-3" style={{ color: mod.color }} />
                <h3 className="text-sm font-semibold text-white mb-1">{mod.label}</h3>
                <p className="text-xs text-white/40">{mod.desc}</p>
                <div className="flex items-center gap-1 mt-3 text-[#00B4D8] opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs font-mono">Access</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-20 px-4 md:px-8 bg-[#02033d]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Trending Diseases */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-5 h-5 text-[#00B4D8]" />
                <h2 className="font-mono text-lg font-bold text-white uppercase tracking-wider">
                  Rising Research Trends
                </h2>
              </div>
              <div className="space-y-3">
                {trendingDiseases?.map((d) => (
                  <Link
                    key={d.id}
                    to={`/diseases/${d.slug}`}
                    className="flex items-center gap-4 p-3 bg-white/[0.03] border border-white/10 rounded hover:border-[#00B4D8]/40 transition-all"
                  >
                    <div className="w-10 h-10 rounded bg-[#00B4D8]/10 flex items-center justify-center">
                      <Brain className="w-5 h-5 text-[#00B4D8]" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-white">{d.name}</h3>
                      <p className="text-xs text-white/40">{d.category}</p>
                    </div>
                    <span className="text-xs font-mono text-[#00B4D8] uppercase">{d.researchTrend}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Trending Publications */}
            <div>
              <div className="flex items-center gap-2 mb-6">
                <BookOpen className="w-5 h-5 text-[#00B4D8]" />
                <h2 className="font-mono text-lg font-bold text-white uppercase tracking-wider">
                  Most Cited Publications
                </h2>
              </div>
              <div className="space-y-3">
                {trendingPubs?.map((pub) => (
                  <a
                    key={pub.id}
                    href={pub.url || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-3 bg-white/[0.03] border border-white/10 rounded hover:border-[#00B4D8]/40 transition-all"
                  >
                    <div className="w-10 h-10 rounded bg-[#0077B6]/10 flex items-center justify-center shrink-0">
                      <BookOpen className="w-5 h-5 text-[#0077B6]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-white truncate">{pub.title}</h3>
                      <p className="text-xs text-white/40">{pub.journal} ({pub.year})</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="font-mono text-sm font-bold text-[#00B4D8]">{pub.citations}</div>
                      <div className="text-[10px] text-white/40">citations</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Transmission */}
      <section className="py-12 px-4 bg-[#023E8A] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative h-24 flex items-center">
            <div className="absolute whitespace-nowrap animate-[scroll-left_20s_linear_infinite]">
              <span className="font-mono text-6xl md:text-8xl font-bold text-transparent [-webkit-text-stroke:1px_#00B4D8] uppercase tracking-wider">
                NEUROFUSION &nbsp; NEUROFUSION &nbsp; NEUROFUSION &nbsp; NEUROFUSION &nbsp;
              </span>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#00B4D8]" />
              <span className="font-mono text-xs text-white/40">NEUROFUSIONX &copy; 2024</span>
            </div>
            <div className="flex items-center gap-6 text-xs text-white/40">
              <span className="flex items-center gap-1"><Globe className="w-3 h-3" /> Global Access</span>
              <span className="flex items-center gap-1"><Users className="w-3 h-3" /> Research Community</span>
              <span className="flex items-center gap-1"><BarChart3 className="w-3 h-3" /> Real-time Analytics</span>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes scroll-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
