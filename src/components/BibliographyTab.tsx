import React, { useState } from 'react';
import { Project, Paper } from '../types';
import { BookOpen, Cpu, Trash2, ExternalLink, HelpCircle, FileSearch, Sparkles, Loader2 } from 'lucide-react';
import DeepAnalysisModal from './DeepAnalysisModal';

interface BibliographyTabProps {
  project: Project;
  onAnalyzePaper: (paperId: string) => Promise<void>;
  onRemovePaper: (paperId: string) => void;
}

export default function BibliographyTab({
  project,
  onAnalyzePaper,
  onRemovePaper
}: BibliographyTabProps) {
  const [analyzingPaperId, setAnalyzingPaperId] = useState<string | null>(null);
  const [activeAnalysisPaper, setActiveAnalysisPaper] = useState<Paper | null>(null);

  const handleDeepAnalysis = async (paper: Paper) => {
    if (paper.analysis) {
      setActiveAnalysisPaper(paper);
      return;
    }

    setAnalyzingPaperId(paper.id);
    try {
      await onAnalyzePaper(paper.id);
      // Retrieve the updated paper with analysis
      const updatedProjectPapers = project.papers;
      const refreshedPaper = updatedProjectPapers.find(p => p.id === paper.id);
      if (refreshedPaper && refreshedPaper.analysis) {
        setActiveAnalysisPaper(refreshedPaper);
      }
    } catch (err) {
      console.error('Deep analysis triggered an error:', err);
    } finally {
      setAnalyzingPaperId(null);
    }
  };

  return (
    <div className="space-y-6 flex flex-col h-full overflow-hidden p-6" id="bibliography-tab">
      {/* Tab Header */}
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-100 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-indigo-400" /> Workspace Bibliography
          </h2>
          <p className="text-[10px] text-slate-500 mt-1 font-medium">
            Manage files and index peer-reviewed literature added to this project's active context window.
          </p>
        </div>
      </div>

      {/* Bibliography Cards list */}
      <div className="flex-1 overflow-y-auto min-h-0 space-y-4 pr-1">
        {project.papers.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 border border-dashed border-slate-800 rounded-xl text-center p-6 space-y-2">
            <FileSearch className="h-8 w-8 text-slate-700" />
            <div>
              <p className="text-xs font-bold text-slate-400">Workspace is empty</p>
              <p className="text-[10px] text-slate-600 mt-0.5">Use the Search tab to pull scientific resources and peer-reviewed journals.</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.papers.map(paper => {
              const isAnalyzing = analyzingPaperId === paper.id;
              const hasAnalysis = !!paper.analysis;

              return (
                <div
                  key={paper.id}
                  className="p-4 bg-slate-900 border border-slate-800 rounded-xl flex flex-col justify-between hover:border-slate-700 transition-colors text-left space-y-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[9px] font-mono font-bold uppercase text-slate-500 tracking-wider">
                        {paper.venue || 'Peer-Reviewed Source'} • {paper.year || 2025}
                      </span>
                      <button
                        onClick={() => {
                          if (window.confirm(`Remove "${paper.title}" from this workspace?`)) {
                            onRemovePaper(paper.id);
                          }
                        }}
                        className="p-1 rounded text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all shrink-0"
                        title="Remove Paper"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <h3 className="text-xs font-bold text-slate-100 line-clamp-2 leading-snug">
                      {paper.title}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-medium">
                      By: {paper.authors?.join(', ') || 'Unknown authors'}
                    </p>

                    <p className="text-[10px] text-slate-400 leading-relaxed line-clamp-3 pt-1">
                      {paper.abstract}
                    </p>
                  </div>

                  {/* Actions footer inside card */}
                  <div className="flex items-center justify-between pt-3.5 border-t border-slate-800/60 shrink-0 gap-3">
                    {paper.url ? (
                      <a
                        href={paper.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10px] text-slate-500 hover:text-slate-300 transition-colors"
                      >
                        <span>View Publisher Source</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : (
                      <span className="text-[9px] text-slate-600 font-mono">No external url trail</span>
                    )}

                    <button
                      onClick={() => handleDeepAnalysis(paper)}
                      disabled={isAnalyzing}
                      className={`px-3 py-1.5 rounded font-bold text-[10px] transition-all flex items-center gap-1.5 shrink-0 ${
                        isAnalyzing
                          ? 'bg-slate-800 text-slate-500 border border-slate-750 cursor-wait'
                          : hasAnalysis
                          ? 'bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 border border-indigo-500/20'
                          : 'bg-indigo-500 hover:bg-indigo-400 text-slate-950 font-black border border-transparent'
                      }`}
                    >
                      {isAnalyzing ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : hasAnalysis ? (
                        <Sparkles className="h-3.5 w-3.5" />
                      ) : (
                        <Cpu className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {isAnalyzing
                          ? 'Running Multi-Agent Critique...'
                          : hasAnalysis
                          ? 'View Deep Analysis'
                          : 'Deep Multi-Agent Analysis'}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Light box Modal overlay for Deep Analysis */}
      {activeAnalysisPaper && (
        <DeepAnalysisModal
          paper={activeAnalysisPaper}
          onClose={() => setActiveAnalysisPaper(null)}
        />
      )}
    </div>
  );
}
