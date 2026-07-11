import React, { useState } from 'react';
import { 
  BarChart3, LineChart, AreaChart, PieChart, TrendingUp, Sparkles, Award
} from 'lucide-react';
import { motion } from 'motion/react';

export default function AnalyticsScreen() {
  const [activeSegment, setActiveSegment] = useState<string | null>(null);

  // High fidelity metrics datasets
  const BY_YEAR = [
    { year: '2026', count: 4, width: '100%' },
    { year: '2025', count: 3, width: '75%' },
    { year: '2024', count: 2, width: '50%' },
    { year: '2023', count: 1, width: '25%' }
  ];

  const COMMON_TOPICS = [
    { topic: 'Mixture of Experts', percentage: 94, color: 'bg-purple-500' },
    { topic: 'Self-Attention Blocks', percentage: 86, color: 'bg-indigo-500' },
    { topic: 'Rank Decomposition Adaptation', percentage: 78, color: 'bg-cyan-500' },
    { topic: 'Grounding Verification', percentage: 65, color: 'bg-emerald-500' }
  ];

  const DOMAINS = [
    { label: 'Large Language Models', val: 55, color: 'bg-purple-500' },
    { label: 'Optimization Systems', val: 25, color: 'bg-cyan-400' },
    { label: 'Evaluation Metrics', val: 20, color: 'bg-emerald-400' }
  ];

  const CITATIONS = [
    { period: 'Q1', value: '1,240', height: 'h-1/3' },
    { period: 'Q2', value: '2,410', height: 'h-2/3' },
    { period: 'Q3', value: '3,820', height: 'h-[85%]' },
    { period: 'Q4', value: '4,820', height: 'h-full' }
  ];

  return (
    <div className="flex-1 overflow-y-auto h-full p-6 text-left space-y-8 pb-32" id="analytics-screen-viewport">
      
      {/* Page Header */}
      <div>
        <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
          Workspace Telemetry Indices
        </span>
        <h1 className="text-xl font-black text-slate-900 mt-1 uppercase font-display tracking-tight">
          Research Analytics
        </h1>
        <p className="text-[10px] text-slate-500 mt-0.5">
          Dissect metrics distribution, citation momentum, and topic densities across saved bibliography indices.
        </p>
      </div>

      {/* Top row: High Impact Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 rounded-[20px] p-4 flex items-center justify-between shadow-xs">
          <div className="space-y-1 text-left">
            <span className="text-[9px] font-mono uppercase text-slate-400 font-extrabold">Citation Momentum</span>
            <p className="text-xl font-black text-slate-900 font-display">+284%</p>
          </div>
          <TrendingUp className="h-8 w-8 text-emerald-500" />
        </div>
        <div className="bg-white border border-slate-200 rounded-[20px] p-4 flex items-center justify-between shadow-xs">
          <div className="space-y-1 text-left">
            <span className="text-[9px] font-mono uppercase text-slate-400 font-extrabold">Active Co-author nodes</span>
            <p className="text-xl font-black text-slate-900 font-display">14 nodes</p>
          </div>
          <Award className="h-8 w-8 text-purple-600" />
        </div>
        <div className="bg-white border border-slate-200 rounded-[20px] p-4 flex items-center justify-between shadow-xs">
          <div className="space-y-1 text-left">
            <span className="text-[9px] font-mono uppercase text-slate-400 font-extrabold">Ingested Preprints</span>
            <p className="text-xl font-black text-slate-900 font-display">4 verified</p>
          </div>
          <Sparkles className="h-8 w-8 text-cyan-500 animate-pulse" />
        </div>
      </div>

      {/* Grid containing Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Chart 1: Research by Year (Horizontal CSS/SVG bar chart) */}
        <div className="bg-white border border-slate-200 rounded-[20px] p-5 space-y-4 text-left shadow-xs">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-purple-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">Research by Publication Year</h3>
          </div>
          <div className="space-y-3.5 pt-2">
            {BY_YEAR.map((item, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-slate-600 font-semibold">Year {item.year}</span>
                  <span className="text-purple-600 font-bold">{item.count} papers</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 rounded-full"
                    style={{ width: item.width }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 2: Publication Trend (Line Chart styling) */}
        <div className="bg-white border border-slate-200 rounded-[20px] p-5 space-y-4 text-left shadow-xs">
          <div className="flex items-center gap-2">
            <LineChart className="h-4 w-4 text-cyan-600" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">Publication Momentum Growth</h3>
          </div>
          <div className="h-44 flex items-end justify-between pt-6 border-b border-slate-200 relative px-4">
            
            {/* Guide grid lines */}
            <div className="absolute inset-x-0 top-1/3 border-t border-slate-100 pointer-events-none"></div>
            <div className="absolute inset-x-0 top-2/3 border-t border-slate-100 pointer-events-none"></div>

            {/* Simulated interactive line vertices */}
            <div className="flex flex-col items-center gap-2">
              <span className="text-[9px] font-mono text-slate-400 font-bold">2023</span>
              <div className="h-10 w-2 bg-slate-200 rounded"></div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-[9px] font-mono text-slate-400 font-bold">2024</span>
              <div className="h-20 w-2 bg-purple-500 rounded shadow-xs"></div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-[9px] font-mono text-slate-400 font-bold">2025</span>
              <div className="h-28 w-2 bg-indigo-500 rounded shadow-xs"></div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-[9px] font-mono text-slate-800 font-black">2026</span>
              <div className="h-36 w-2 bg-cyan-400 rounded shadow-xs"></div>
            </div>
          </div>
        </div>

        {/* Chart 3: Most Common Topics (Distribution) */}
        <div className="bg-white border border-slate-200 rounded-[20px] p-5 space-y-4 text-left shadow-xs">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-emerald-500" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">Most Common Ingested Topics</h3>
          </div>
          <div className="space-y-4 pt-2">
            {COMMON_TOPICS.map((item, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono">
                  <span className="text-slate-600 font-semibold">{item.topic}</span>
                  <span className="text-emerald-600 font-bold">{item.percentage}% match</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.percentage}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 4: Research Domains Donut Ring */}
        <div className="bg-white border border-slate-200 rounded-[20px] p-5 space-y-4 text-left shadow-xs">
          <div className="flex items-center gap-2">
            <PieChart className="h-4 w-4 text-[#06B6D4]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">Domain Distribution Map</h3>
          </div>
          <div className="flex items-center gap-6 pt-2">
            {/* Donut Circle Ring (SVG) */}
            <div className="relative h-28 w-28 shrink-0">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="rgba(0,0,0,0.03)" strokeWidth="3" />
                
                {/* Ring slice LLM (55%) */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#7C3AED" strokeWidth="4" strokeDasharray="55 45" strokeDashoffset="100" />
                
                {/* Ring slice Optimizations (25%) */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#06B6D4" strokeWidth="4" strokeDasharray="25 75" strokeDashoffset="45" />

                {/* Ring slice Evaluations (20%) */}
                <circle cx="18" cy="18" r="15.915" fill="none" stroke="#10B981" strokeWidth="4" strokeDasharray="20 80" strokeDashoffset="20" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-sm font-black text-slate-900 font-display leading-none">55%</span>
                <span className="text-[8px] font-mono text-slate-400 mt-0.5 uppercase font-extrabold">LLM Active</span>
              </div>
            </div>

            {/* Legend interactive details */}
            <div className="space-y-2 text-[10px] font-mono">
              {DOMAINS.map((dom, idx) => (
                <div 
                  key={idx} 
                  onClick={() => setActiveSegment(dom.label)}
                  className={`flex items-center gap-2 cursor-pointer transition-colors ${activeSegment === dom.label ? 'text-slate-900 font-bold' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  <span className={`h-2.5 w-2.5 rounded-full ${dom.color}`}></span>
                  <span>{dom.label} ({dom.val}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chart 5: Citation Growth Area-Chart */}
        <div className="md:col-span-2 bg-white border border-slate-200 rounded-[20px] p-5 space-y-4 text-left shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AreaChart className="h-4 w-4 text-emerald-600" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">Total Cited Growth (Quarterly)</h3>
            </div>
            <span className="text-[9px] font-mono text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200 font-bold">Active Index: 4,820 Citations</span>
          </div>

          <div className="h-32 flex items-end justify-between border-b border-slate-200 pt-6 px-4">
            {CITATIONS.map((cit, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <span className="text-[9px] font-mono font-bold text-slate-600">{cit.value}</span>
                <div className={`w-8 bg-gradient-to-t from-emerald-50 to-emerald-100 border border-emerald-200 rounded-t-lg ${cit.height}`}></div>
                <span className="text-[9px] font-mono text-slate-400">{cit.period}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
