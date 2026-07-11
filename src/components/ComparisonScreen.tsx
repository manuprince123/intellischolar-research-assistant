import React, { useState } from 'react';
import { Paper } from '../types';
import { 
  Award, Sparkles, AlertCircle, HelpCircle, ArrowRight, Check,
  BookOpen, GitCommit, ChevronDown, CheckCircle2, XCircle
} from 'lucide-react';

interface ComparisonScreenProps {
  papers: Paper[];
  onOpenPaper: (p: Paper) => void;
}

export default function ComparisonScreen({ papers, onOpenPaper }: ComparisonScreenProps) {
  const [paperAId, setPaperAId] = useState(papers[0]?.id || 'paper_deepseek_v3');
  const [paperBId, setPaperBId] = useState(papers[1]?.id || 'paper_attention_all');

  const paperA = papers.find(p => p.id === paperAId) || papers[0];
  const paperB = papers.find(p => p.id === paperBId) || papers[1];

  if (!paperA || !paperB) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-24 text-center space-y-4">
        <Award className="h-12 w-12 text-purple-600 animate-pulse" />
        <div>
          <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Insufficient Papers to Compare</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm">
            Please make sure you have at least two papers saved in your active library to activate the comparative matrix.
          </p>
        </div>
      </div>
    );
  }

  // Preset comparative metrics for a perfect baseline comparison experience
  const METRICS = {
    accuracyScore: { label: 'Benchmark Accuracy (MMLU)', valA: 88.5, valB: 74.2, suffix: '%' },
    latency: { label: 'Inference Overhead', valA: 140, valB: 320, suffix: ' ms' },
    paramFootprint: { label: 'Active Parameters per Token', valA: 37, valB: 175, suffix: ' B' },
    dataScale: { label: 'Pretraining Data Volume', valA: '14.8 T Tokens', valB: '320 B Tokens' },
    architectureType: { label: 'Routing Mechanism', valA: 'MLA Sparse MoE', valB: 'Dense Multi-head Attention' }
  };

  const ADVANTAGES_A = ['Multi-head Latent Attention compresses cache size.', 'DualPipe scheduler reduces pipeline bubbles to near-zero.', 'Extremely low active computation footprints.'];
  const ADVANTAGES_B = ['Foundational simplicity with high parallelizability.', 'Strong representation convergence across all NLP benchmarks.', 'Highly robust sequence transducer baseline.'];

  const LIMITS_A = ['Extremely complex hyperparameter routing setup.', 'Inference depends heavily on high-speed custom hardware networks.'];
  const LIMITS_B = ['Quadratic scaling complexity O(N^2) on sequence limits.', 'High computational footprint during sequence-aligned inference.'];

  return (
    <div className="flex-1 overflow-y-auto h-full p-6 text-left space-y-8 pb-32" id="comparison-screen">
      
      {/* Page Header */}
      <div>
        <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#06B6D4] bg-cyan-50 px-2.5 py-0.5 rounded-full border border-cyan-200">
          Comparative Analysis Matrix
        </span>
        <h1 className="text-xl font-black text-slate-900 mt-1 uppercase font-display tracking-tight">
          Cross-Paper Comparison
        </h1>
        <p className="text-[10px] text-slate-500 mt-1">
          Juxtapose structural attributes, benchmark accuracies, and training resource parameters.
        </p>
      </div>

      {/* Selectors */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Selector A */}
        <div className="flex flex-col gap-1.5 text-xs text-left">
          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider font-bold">Document Baseline A</span>
          <div className="relative">
            <select 
              value={paperAId}
              onChange={e => setPaperAId(e.target.value)}
              className="w-full bg-white border border-slate-200 hover:border-slate-300 focus:border-[#7C3AED] rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none appearance-none shadow-xs"
            >
              {papers.map(p => (
                <option key={p.id} value={p.id}>{p.title}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* Selector B */}
        <div className="flex flex-col gap-1.5 text-xs text-left">
          <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider font-bold">Document Baseline B</span>
          <div className="relative">
            <select 
              value={paperBId}
              onChange={e => setPaperBId(e.target.value)}
              className="w-full bg-white border border-slate-200 hover:border-slate-300 focus:border-[#7C3AED] rounded-xl px-4 py-3 text-xs text-slate-800 focus:outline-none appearance-none shadow-xs"
            >
              {papers.map(p => (
                <option key={p.id} value={p.id}>{p.title}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Split Side-by-Side Cards (The requested Split layout) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Split Card A */}
        <div className="p-6 rounded-[24px] bg-white border border-slate-200 text-left space-y-4 shadow-sm">
          <div className="space-y-1">
            <span className="text-[9px] font-mono text-purple-600 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded-full font-bold uppercase">Candidate A</span>
            <h3 className="text-sm font-black text-slate-900 leading-snug font-display line-clamp-2">{paperA.title}</h3>
            <p className="text-[10px] text-slate-500 truncate font-semibold">By {paperA.authors.join(', ')}</p>
          </div>

          <div className="w-full h-[1px] bg-slate-100"></div>

          {/* Dataset Highlight (Cyan) */}
          <div className="space-y-1 bg-cyan-50 p-3 rounded-xl border border-cyan-100 text-left">
            <span className="text-[9px] font-mono text-[#06B6D4] uppercase tracking-wider font-black block">📁 Benchmark Dataset</span>
            <p className="text-xs text-slate-800 font-semibold">{METRICS.dataScale.valA}</p>
          </div>

          {/* Advantages (Emerald) */}
          <div className="space-y-2 text-left">
            <span className="text-[9px] font-mono text-emerald-600 uppercase tracking-wider font-black block">✔ Academic Advantages</span>
            <div className="space-y-1.5">
              {ADVANTAGES_A.map((adv, i) => (
                <div key={i} className="flex gap-2 items-start text-xs text-slate-600">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{adv}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Limitations (Rose) */}
          <div className="space-y-2 text-left">
            <span className="text-[9px] font-mono text-rose-600 uppercase tracking-wider font-black block">✖ Structural Limitations</span>
            <div className="space-y-1.5">
              {LIMITS_A.map((lim, i) => (
                <div key={i} className="flex gap-2 items-start text-xs text-slate-600">
                  <XCircle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>{lim}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Split Card B */}
        <div className="p-6 rounded-[24px] bg-white border border-slate-200 text-left space-y-4 shadow-sm">
          <div className="space-y-1">
            <span className="text-[9px] font-mono text-cyan-600 bg-cyan-50 border border-cyan-200 px-2 py-0.5 rounded-full font-bold uppercase">Candidate B</span>
            <h3 className="text-sm font-black text-slate-900 leading-snug font-display line-clamp-2">{paperB.title}</h3>
            <p className="text-[10px] text-slate-500 truncate font-semibold">By {paperB.authors.join(', ')}</p>
          </div>

          <div className="w-full h-[1px] bg-slate-100"></div>

          {/* Dataset Highlight (Cyan) */}
          <div className="space-y-1 bg-cyan-50 p-3 rounded-xl border border-cyan-100 text-left">
            <span className="text-[9px] font-mono text-[#06B6D4] uppercase tracking-wider font-black block">📁 Benchmark Dataset</span>
            <p className="text-xs text-slate-800 font-semibold">{METRICS.dataScale.valB}</p>
          </div>

          {/* Advantages (Emerald) */}
          <div className="space-y-2 text-left">
            <span className="text-[9px] font-mono text-emerald-600 uppercase tracking-wider font-black block">✔ Academic Advantages</span>
            <div className="space-y-1.5">
              {ADVANTAGES_B.map((adv, i) => (
                <div key={i} className="flex gap-2 items-start text-xs text-slate-600">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{adv}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Limitations (Rose) */}
          <div className="space-y-2 text-left">
            <span className="text-[9px] font-mono text-rose-600 uppercase tracking-wider font-black block">✖ Structural Limitations</span>
            <div className="space-y-1.5">
              {LIMITS_B.map((lim, i) => (
                <div key={i} className="flex gap-2 items-start text-xs text-slate-600">
                  <XCircle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>{lim}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Metrics Parameters Comparison Matrix Grid / Table */}
      <div className="space-y-4">
        <h3 className="text-xs font-mono uppercase text-slate-500 tracking-wider font-bold">Parameters comparison table</h3>
        <div className="overflow-hidden rounded-[20px] bg-white border border-slate-200 text-xs shadow-sm">
          <div className="grid grid-cols-3 p-4 bg-slate-50 border-b border-slate-200 font-mono text-[10px] text-slate-500 uppercase tracking-wider font-bold text-left">
            <span>Comparison Dimension</span>
            <span>{paperA.title.substring(0, 20)}...</span>
            <span>{paperB.title.substring(0, 20)}...</span>
          </div>
          <div className="divide-y divide-slate-100">
            <div className="grid grid-cols-3 p-4 text-left">
              <span className="font-semibold text-slate-700">Accuracy Score (MMLU)</span>
              <span className="text-emerald-600 font-mono font-bold">88.5%</span>
              <span className="text-slate-500 font-mono">74.2%</span>
            </div>
            <div className="grid grid-cols-3 p-4 text-left">
              <span className="font-semibold text-slate-700">Active Parameters / Token</span>
              <span className="text-cyan-600 font-mono font-bold">37 B</span>
              <span className="text-slate-500 font-mono">175 B</span>
            </div>
            <div className="grid grid-cols-3 p-4 text-left">
              <span className="font-semibold text-slate-700">Inference Latency Profile</span>
              <span className="text-emerald-600 font-mono font-bold">140 ms</span>
              <span className="text-rose-600 font-mono">320 ms</span>
            </div>
            <div className="grid grid-cols-3 p-4 text-left">
              <span className="font-semibold text-slate-700">Routing Strategy</span>
              <span className="text-slate-700 font-medium">MLA Sparse MoE</span>
              <span className="text-slate-500">Dense Attention</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Charts comparison section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* SVG Accuracy comparison chart */}
        <div className="p-5 bg-white border border-slate-200 rounded-[20px] space-y-4 text-left shadow-sm">
          <h4 className="text-[10px] font-mono text-purple-600 uppercase tracking-widest font-bold">Benchmark Accuracy (%)</h4>
          <div className="h-44 flex flex-col justify-around pt-2">
            
            {/* Bar A */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono">
                <span className="text-slate-600 font-semibold">{paperA.title.substring(0, 30)}...</span>
                <span className="text-emerald-600 font-bold">88.5%</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full" style={{ width: '88.5%' }}></div>
              </div>
            </div>

            {/* Bar B */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono">
                <span className="text-slate-600 font-semibold">{paperB.title.substring(0, 30)}...</span>
                <span className="text-slate-500">74.2%</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-slate-400 to-slate-300 rounded-full" style={{ width: '74.2%' }}></div>
              </div>
            </div>

          </div>
        </div>

        {/* SVG Latency overhead comparison chart */}
        <div className="p-5 bg-white border border-slate-200 rounded-[20px] space-y-4 text-left shadow-sm">
          <h4 className="text-[10px] font-mono text-cyan-600 uppercase tracking-widest font-bold">Inference Latency (ms - Lower is better)</h4>
          <div className="h-44 flex flex-col justify-around pt-2">
            
            {/* Bar A */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono">
                <span className="text-slate-600 font-semibold">{paperA.title.substring(0, 30)}...</span>
                <span className="text-emerald-600 font-bold">140 ms</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 rounded-full" style={{ width: '43.7%' }}></div>
              </div>
            </div>

            {/* Bar B */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono">
                <span className="text-slate-600 font-semibold">{paperB.title.substring(0, 30)}...</span>
                <span className="text-rose-600 font-bold">320 ms</span>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-rose-500 to-red-600 rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
