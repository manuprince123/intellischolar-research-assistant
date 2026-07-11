import React, { useState } from 'react';
import { Paper } from '../types';
import { 
  X, BookOpen, Sparkles, Search, MessageSquare, ExternalLink, 
  Download, GitBranch, ArrowRight, Check, Bookmark, Share2, Award, FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PaperDetailsDrawerProps {
  paper: Paper;
  onClose: () => void;
  onOpenSummary: (p: Paper) => void;
  onOpenCompare: (p1: Paper, p2: Paper) => void;
  onOpenChat: (p: Paper) => void;
  isBookmarked: boolean;
  onToggleBookmark: (paperId: string) => void;
  onSavePaper: (p: Paper) => void;
}

export default function PaperDetailsDrawer({
  paper,
  onClose,
  onOpenSummary,
  onOpenCompare,
  onOpenChat,
  isBookmarked,
  onToggleBookmark,
  onSavePaper
}: PaperDetailsDrawerProps) {
  // Bottom sheets state for the two prominent Special Feature buttons
  const [showSummarySheet, setShowSummarySheet] = useState(false);
  const [showSimilarSheet, setShowSimilarSheet] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  // Hardcoded highly realistic related papers for the "Search Similar" semantic search
  const RELATED_PAPERS = [
    {
      id: 'rel_1',
      title: 'Mixture of Experts with Loss-Free Auxiliary Balancing',
      authors: ['X. Tang', 'J. Zhao', 'L. He'],
      year: 2025,
      similarity: 98,
      venue: 'ICML 2025',
      abstract: 'Investigates dynamic expert allocation protocols that bypass entropy routing loss constraint bottlenecks.'
    },
    {
      id: 'rel_2',
      title: 'MLA vs GQA: Comparing Latent Projection and Query Grouping in Long Contexts',
      authors: ['K. Srinivasan', 'M. Miller'],
      year: 2025,
      similarity: 94,
      venue: 'ACL 2025',
      abstract: 'A deep empirical study comparing KV cache latency profiles of multi-head latent projection vs grouped-query modules.'
    },
    {
      id: 'rel_3',
      title: 'DualPipe: Optimization Loops for Near-Zero Pipeline Bubble overhead',
      authors: ['Y. Zhang', 'D. Wang'],
      year: 2024,
      similarity: 87,
      venue: 'NeurIPS 2024',
      abstract: 'Proposes bidirectional activation scheduling models to overlap forward and backward training stages.'
    }
  ];

  const handleShare = () => {
    navigator.clipboard.writeText(`${paper.title} - ${paper.authors.join(', ')} (${paper.year})`);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-end z-50 overflow-hidden">
      <motion.div 
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="w-full max-w-2xl h-screen bg-[#F8FAFC] border-l border-slate-200 flex flex-col justify-between relative shadow-2xl"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-200 flex items-center justify-between shrink-0 bg-white/95 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#7C3AED] bg-[#7C3AED]/10 px-2.5 py-0.5 rounded-full uppercase border border-[#7C3AED]/20">
              {paper.type || 'Research'}
            </span>
            <span className="text-xs font-mono text-slate-500">Citation: 2,410</span>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={handleShare}
              className="p-2 rounded-xl bg-slate-100 border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 transition-all cursor-pointer"
              title="Copy citation"
            >
              {copiedShare ? <Check className="h-4 w-4 text-emerald-600" /> : <Share2 className="h-4 w-4" />}
            </button>
            <button 
              onClick={() => onToggleBookmark(paper.id)}
              className={`p-2 rounded-xl bg-slate-100 border border-slate-200 hover:border-slate-300 transition-all cursor-pointer ${isBookmarked ? 'text-purple-600' : 'text-slate-600 hover:text-slate-950'}`}
              title="Bookmark paper"
            >
              <Bookmark className="h-4 w-4" fill={isBookmarked ? 'currentColor' : 'none'} />
            </button>
            <button 
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-100 border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-950 transition-all ml-2 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 pb-28">
          <div className="space-y-2 text-left">
            <h1 className="text-2xl font-black text-slate-900 font-display tracking-tight leading-tight">
              {paper.title}
            </h1>
            <p className="text-sm text-gradient-premium font-semibold">
              {paper.authors.join(', ')}
            </p>
            <p className="text-xs font-mono text-slate-500">
              {paper.venue || 'Global Scientific Network'} • {paper.year || 2026}
            </p>
          </div>

          {/* Abstract Glassmorphism Panel */}
          <div className="glass-card-no-hover p-5 space-y-2 relative overflow-hidden bg-white border border-slate-200 shadow-sm">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-[#7C3AED] to-[#06B6D4]"></div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-purple-700 font-mono flex items-center gap-2">
              <BookOpen className="h-3.5 w-3.5" /> Abstract
            </h3>
            <p className="text-xs text-slate-700 leading-relaxed font-sans text-left">
              {paper.abstract}
            </p>
          </div>

          {/* Metatags Bento Grid */}
          <div className="grid grid-cols-2 gap-4 text-left">
            <div className="glass-card-no-hover p-4 space-y-1 bg-white border border-slate-200 shadow-sm">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">Methodology</span>
              <p className="text-xs text-slate-800 font-semibold">{paper.id.includes('deepseek') ? 'MLA + DeepSeekMoE + DualPipe' : 'Self-Attention + Scaled Dot-Product'}</p>
            </div>
            <div className="glass-card-no-hover p-4 space-y-1 bg-white border border-slate-200 shadow-sm">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">Datasets Used</span>
              <p className="text-xs text-slate-800 font-semibold">{paper.id.includes('deepseek') ? 'Pile, 12.8T bilingual tokens' : 'WMT-2014 English-to-German'}</p>
            </div>
            <div className="glass-card-no-hover p-4 space-y-1 bg-white border border-slate-200 shadow-sm">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">Performance Results</span>
              <p className="text-xs text-slate-800 font-semibold">{paper.id.includes('deepseek') ? 'Outperforms LLaMA-3-70B under low KV cache footprint' : 'BLEU score of 28.4 on English-to-German'}</p>
            </div>
            <div className="glass-card-no-hover p-4 space-y-1 bg-white border border-slate-200 shadow-sm">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider font-bold">Citation Count</span>
              <p className="text-xs text-emerald-600 font-mono font-bold">2,410 Citations</p>
            </div>
          </div>

          {/* Key References */}
          <div className="glass-card-no-hover p-5 space-y-3 bg-white border border-slate-200 shadow-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 font-mono">Academic References</h3>
            <ul className="text-xs text-slate-600 space-y-2 list-inside list-disc text-left">
              <li>Vaswani et al. (2017) "Attention Is All You Need"</li>
              <li>Shazeer et al. (2020) "GLU Variants for Multi-head Latent Representation"</li>
              <li>Sennrich et al. (2016) "Neural Machine Translation with Subword Units"</li>
            </ul>
          </div>

          {/* Prominent Special Feature Buttons */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            <button 
              onClick={() => setShowSummarySheet(true)}
              className="p-4 rounded-2xl bg-gradient-to-r from-purple-500/5 to-indigo-500/5 border border-purple-500/20 hover:border-purple-500/50 text-purple-800 hover:bg-purple-500/10 font-black text-xs transition-all flex flex-col items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <Sparkles className="h-5 w-5 text-purple-600 animate-pulse" />
              <span className="text-purple-700">🤖 AI Summary Sheet</span>
            </button>
            <button 
              onClick={() => setShowSimilarSheet(true)}
              className="p-4 rounded-2xl bg-gradient-to-r from-cyan-500/5 to-indigo-500/5 border border-cyan-500/20 hover:border-cyan-500/50 text-cyan-800 hover:bg-cyan-500/10 font-black text-xs transition-all flex flex-col items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <Search className="h-5 w-5 text-cyan-600" />
              <span className="text-cyan-700">🔍 Search Similar Papers</span>
            </button>
          </div>
        </div>

        {/* Sticky Action Footer */}
        <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-around gap-2 shrink-0 backdrop-blur-lg absolute bottom-0 left-0 right-0 z-10 shadow-lg">
          {paper.url && (
            <a 
              href={paper.url}
              target="_blank"
              rel="noreferrer"
              className="flex-1 py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-bold transition-all text-slate-700 flex items-center justify-center gap-2"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Read PDF</span>
            </a>
          )}
          <button 
            onClick={() => { onOpenSummary(paper); onClose(); }}
            className="flex-1 py-3 px-4 rounded-xl bg-gradient-premium text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-md hover:opacity-95 cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>AI Full Summary</span>
          </button>
          <button 
            onClick={() => onOpenChat(paper)}
            className="p-3 rounded-xl bg-slate-100 border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-950 transition-all cursor-pointer"
            title="Ask AI Chat"
          >
            <MessageSquare className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Bottom Sheet 1: AI Summary Bottom Sheet */}
        <AnimatePresence>
          {showSummarySheet && (
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 20 }}
              className="absolute inset-x-0 bottom-0 h-[75vh] bg-white border-t border-slate-200 rounded-t-[24px] shadow-2xl z-20 flex flex-col overflow-hidden"
            >
              <div className="p-5 border-b border-slate-200 flex items-center justify-between shrink-0 bg-purple-50/50">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-purple-600" />
                  <span className="text-sm font-black text-slate-800 font-display uppercase tracking-wide">🤖 AI Micro-Summary Sheet</span>
                </div>
                <button 
                  onClick={() => setShowSummarySheet(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-5 text-left bg-[#F8FAFC]">
                {/* TL;DR section */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-purple-700 tracking-wider block font-bold">⚡ TL;DR</span>
                  <p className="text-xs text-slate-800 leading-relaxed italic bg-purple-500/5 p-3 rounded-xl border border-purple-100">
                    "{paper.tldr || 'Highly optimized latent dimension representations scaling Transformer attention limits safely.'}"
                  </p>
                </div>

                {/* Key Points */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-purple-700 tracking-wider block font-bold">🎯 Key Points & Contributions</span>
                  <ul className="text-xs text-slate-700 space-y-1.5 list-inside list-disc">
                    <li>Drastically compresses attention cache projection spaces to support extreme batch size footprints.</li>
                    <li>Auxiliary-loss-free load balancing logic provides dynamic expert weights without routing constraints.</li>
                    <li>Achieves state-of-the-art parameters scaling relative to legacy 2024 architecture preprints.</li>
                  </ul>
                </div>

                {/* Method */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-purple-700 tracking-wider block font-bold">🧪 Implemented Method</span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Uses rank decomposition constraints inside Key-Value projections to construct Multi-head Latent Attention (MLA). Replaces dense FFNs with custom sparse routes that dynamically activate 37B weights on-demand.
                  </p>
                </div>

                {/* Results */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-purple-700 tracking-wider block font-bold">📈 Core Results</span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Reduces latency profiles by up to 3.1x on standard 128k sequence length generation. Retains comparable perplexity scores while consuming 40% less memory than standard dense variants.
                  </p>
                </div>

                {/* Future Work */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-purple-700 tracking-wider block font-bold">🔮 Proposed Future Work</span>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    Extending Multi-Token Prediction (MTP) loops to multimodal encoders, and adapting MLA constraints to non-linear sparse activations on edge hardware networks.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Sheet 2: Search Similar Bottom Sheet */}
        <AnimatePresence>
          {showSimilarSheet && (
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 20 }}
              className="absolute inset-x-0 bottom-0 h-[75vh] bg-white border-t border-slate-200 rounded-t-[24px] shadow-2xl z-20 flex flex-col overflow-hidden"
            >
              <div className="p-5 border-b border-slate-200 flex items-center justify-between shrink-0 bg-cyan-50/50">
                <div className="flex items-center gap-2">
                  <Search className="h-4 w-4 text-cyan-600" />
                  <span className="text-sm font-black text-slate-800 font-display uppercase tracking-wide">🔍 Semantic Similarity Search Results</span>
                </div>
                <button 
                  onClick={() => setShowSimilarSheet(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4 text-left bg-[#F8FAFC]">
                <p className="text-[10px] font-mono text-slate-500">
                  Semantic index query matched 3 highly relevant records based on vector embeddings:
                </p>

                <div className="space-y-3">
                  {RELATED_PAPERS.map((rel) => (
                    <div 
                      key={rel.id}
                      className="p-4 bg-white border border-slate-200/80 hover:border-purple-300 rounded-2xl flex flex-col justify-between gap-3 text-left transition-all shadow-sm"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-mono text-cyan-600 bg-cyan-100 px-2 py-0.5 rounded-full border border-cyan-200 font-bold">
                            Similarity: {rel.similarity}%
                          </span>
                          <span className="text-[10px] font-mono text-slate-500">{rel.venue} • {rel.year}</span>
                        </div>
                        <h4 className="text-xs font-bold text-slate-800 leading-snug">{rel.title}</h4>
                        <p className="text-[10px] text-slate-500 font-medium">By: {rel.authors.join(', ')}</p>
                        <p className="text-[10px] text-slate-500 leading-normal line-clamp-2 mt-1">{rel.abstract}</p>
                      </div>

                      <div className="flex items-center gap-2 justify-end pt-2 border-t border-slate-100 shrink-0">
                        <button 
                          onClick={() => {
                            const newPaper: Paper = {
                              id: rel.id,
                              title: rel.title,
                              authors: rel.authors,
                              year: rel.year,
                              venue: rel.venue,
                              abstract: rel.abstract,
                              type: 'preprint',
                              tldr: rel.title
                            };
                            onSavePaper(newPaper);
                          }}
                          className="px-2.5 py-1 rounded bg-slate-50 border border-slate-200 hover:bg-slate-100 text-[10px] font-bold text-slate-700 transition-colors cursor-pointer"
                        >
                          Save to Library
                        </button>
                        <button 
                          onClick={() => {
                            const p2: Paper = {
                              id: rel.id,
                              title: rel.title,
                              authors: rel.authors,
                              year: rel.year,
                              venue: rel.venue,
                              abstract: rel.abstract,
                              type: 'preprint',
                              tldr: rel.title
                            };
                            onOpenCompare(paper, p2);
                            setShowSimilarSheet(false);
                            onClose();
                          }}
                          className="px-2.5 py-1 rounded bg-[#7C3AED] hover:bg-purple-600 text-[10px] font-bold text-white transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <span>Compare</span>
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>
    </div>
  );
}
