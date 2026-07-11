import React, { useState } from 'react';
import { Paper } from '../types';
import { X, BookOpen, Cpu, AlertTriangle, HelpCircle, Award, FlaskConical, Copy, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface DeepAnalysisModalProps {
  paper: Paper;
  onClose: () => void;
}

export default function DeepAnalysisModal({ paper, onClose }: DeepAnalysisModalProps) {
  const [activeSubTab, setActiveSubTab] = useState<'summary' | 'technical' | 'conflicts' | 'replication' | 'review'>('summary');
  const [copied, setCopied] = useState(false);

  const analysis = paper.analysis;
  if (!analysis) return null;

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const currentContent = {
    summary: analysis.detailedSummary,
    technical: analysis.technicalSummary || 'No technical details extracted.',
    conflicts: `### Contradictions\n${analysis.contradictions || 'No contradictions flagged.'}\n\n### Research Gaps\n${analysis.gaps || 'No research gaps annotated.'}`,
    replication: analysis.experimentPlan || 'No experiment plan prepared.',
    review: analysis.reviewComments || 'No reviewer comments logged.'
  }[activeSubTab];

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div 
        id="deep-analysis-modal"
        className="w-full max-w-4xl h-[85vh] bg-slate-900 border border-slate-800 rounded-xl flex flex-col overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200"
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-lg">
              <Cpu className="h-5 w-5" />
            </div>
            <div className="max-w-2xl">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded">
                Multi-Agent Deep Analysis
              </span>
              <h2 className="text-sm font-semibold text-slate-100 truncate mt-1">
                {paper.title}
              </h2>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Modal Grid Layout */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Column: Stats & Sub-tabs */}
          <div className="w-64 border-r border-slate-800 bg-slate-950 p-4 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Novelty Score Gauge */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4 text-center">
                <span className="text-[10px] font-mono font-bold uppercase text-slate-400 tracking-wider">
                  Novelty Score
                </span>
                <div className="relative flex items-center justify-center my-3">
                  {/* Circular progress SVG */}
                  <svg className="w-24 h-24 transform -rotate-90">
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      className="text-slate-800"
                      strokeWidth="6"
                      stroke="currentColor"
                      fill="transparent"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      className="text-indigo-500 transition-all duration-1000"
                      strokeWidth="6"
                      strokeDasharray={251.2}
                      strokeDashoffset={251.2 - (251.2 * analysis.noveltyScore) / 100}
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="transparent"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center justify-center">
                    <span className="text-xl font-mono font-bold text-slate-100">{analysis.noveltyScore}</span>
                    <span className="text-[9px] text-slate-400">/ 100</span>
                  </div>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  Strong original value against current active 2026 preprints.
                </p>
              </div>

              {/* Navigation list */}
              <div className="space-y-1">
                <button
                  onClick={() => setActiveSubTab('summary')}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-xs transition-colors ${
                    activeSubTab === 'summary'
                      ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-medium'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900 border border-transparent'
                  }`}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>Executive Summary</span>
                </button>
                <button
                  onClick={() => setActiveSubTab('technical')}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-xs transition-colors ${
                    activeSubTab === 'technical'
                      ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-medium'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900 border border-transparent'
                  }`}
                >
                  <Cpu className="h-3.5 w-3.5" />
                  <span>Technical & Parameters</span>
                </button>
                <button
                  onClick={() => setActiveSubTab('conflicts')}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-xs transition-colors ${
                    activeSubTab === 'conflicts'
                      ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-medium'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900 border border-transparent'
                  }`}
                >
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Conflicts & Gaps</span>
                </button>
                <button
                  onClick={() => setActiveSubTab('replication')}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-xs transition-colors ${
                    activeSubTab === 'replication'
                      ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-medium'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900 border border-transparent'
                  }`}
                >
                  <FlaskConical className="h-3.5 w-3.5" />
                  <span>Replication Suite</span>
                </button>
                <button
                  onClick={() => setActiveSubTab('review')}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left text-xs transition-colors ${
                    activeSubTab === 'review'
                      ? 'bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-medium'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900 border border-transparent'
                  }`}
                >
                  <Award className="h-3.5 w-3.5" />
                  <span>Peer Review Critique</span>
                </button>
              </div>
            </div>

            <div className="text-[10px] font-mono text-slate-500 text-center border-t border-slate-800 pt-3">
              Grounded Model ID: v3.5-flash
            </div>
          </div>

          {/* Right Column: Markdown viewer */}
          <div className="flex-1 bg-slate-900/40 p-6 overflow-y-auto flex flex-col justify-between">
            <div className="prose prose-invert max-w-none text-slate-300 text-xs leading-relaxed space-y-4">
              <ReactMarkdown>{currentContent}</ReactMarkdown>
            </div>

            {/* Utility action footer */}
            <div className="mt-8 pt-4 border-t border-slate-800 flex items-center justify-between shrink-0">
              <p className="text-[10px] text-slate-500">
                Double-check citations or run replication suite locally.
              </p>
              <button
                onClick={() => handleCopyText(currentContent)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-800 border border-slate-700 hover:bg-slate-700 hover:border-slate-600 transition-colors text-[11px] font-medium text-slate-200"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Section Markdown'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
