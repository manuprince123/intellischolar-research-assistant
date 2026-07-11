import React, { useState } from 'react';
import { Project, Report } from '../types';
import { FileText, Plus, Calendar, Trash2, Copy, Check, FileCode, Award, Loader2, ListCollapse } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface ReportsTabProps {
  project: Project;
  onGenerateReport: (title: string, type: Report['type']) => Promise<void>;
  onDeleteReport: (id: string) => void;
  apiApiKey?: string;
}

export default function ReportsTab({
  project,
  onGenerateReport,
  onDeleteReport,
  apiApiKey
}: ReportsTabProps) {
  const [selectedReportId, setSelectedReportId] = useState<string | null>(
    project.reports && project.reports.length > 0 ? project.reports[0].id : null
  );
  const [title, setTitle] = useState('');
  const [type, setType] = useState<Report['type']>('literature_review');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || loading) return;

    setLoading(true);
    try {
      await onGenerateReport(title, type);
      setTitle('');
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const selectedReport = project.reports?.find(r => r.id === selectedReportId) || project.reports?.[0];

  const getReportTypeLabel = (typeKey: Report['type']) => {
    switch (typeKey) {
      case 'literature_review':
        return 'Systematic Literature Review';
      case 'novelty_analysis':
        return 'Novelty & Overlap Analysis';
      case 'experiment_plan':
        return 'Research Execution Plan';
      case 'ai_review':
        return 'AI Peer Review';
      default:
        return 'Scientific Report';
    }
  };

  return (
    <div className="flex-1 flex overflow-hidden h-full" id="reports-tab">
      {/* Reports Directory & Generation (Left panel) */}
      <div className="w-80 border-r border-slate-800 bg-slate-950 p-4 overflow-y-auto space-y-5 shrink-0 flex flex-col justify-between">
        <div className="space-y-5">
          {/* Section 1: Generated list */}
          <div className="space-y-3">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block px-1">
              Scholarly Syntheses ({project.reports?.length || 0})
            </span>
            {project.reports && project.reports.length > 0 ? (
              <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                {project.reports.map(rep => {
                  const isActive = rep.id === selectedReportId;
                  return (
                    <div
                      key={rep.id}
                      onClick={() => setSelectedReportId(rep.id)}
                      className={`group flex items-center justify-between p-2.5 rounded-lg border text-left cursor-pointer transition-all ${
                        isActive
                          ? 'bg-slate-900 border-indigo-500/20 text-slate-100 shadow'
                          : 'border-transparent text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-2 max-w-[85%]">
                        <FileText className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-slate-300" />
                        <div className="truncate">
                          <span className="text-[11px] font-bold block truncate">{rep.title}</span>
                          <span className="text-[8px] font-mono text-slate-500">{getReportTypeLabel(rep.type)}</span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (window.confirm('Delete this synthesis report?')) {
                            onDeleteReport(rep.id);
                            if (selectedReportId === rep.id) setSelectedReportId(null);
                          }
                        }}
                        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-rose-500/10 rounded text-slate-500 hover:text-rose-400 transition-all shrink-0"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-3 text-center border border-slate-900 rounded-lg">
                <span className="text-[10px] text-slate-600 italic">No reports synthesized yet.</span>
              </div>
            )}
          </div>

          {/* Section 2: Report compilation form */}
          <div className="border-t border-slate-900 pt-4 space-y-3 text-left">
            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block px-1">
              Report Compiler
            </span>
            
            {project.papers.length === 0 ? (
              <div className="p-4 bg-slate-900/50 border border-slate-850 rounded-lg text-center space-y-1.5">
                <p className="text-[10px] text-slate-400 font-bold leading-snug">Bibliography Empty</p>
                <p className="text-[9px] text-slate-600 leading-normal">
                  You must deep-search and index at least one scientific paper to synthesize custom reports.
                </p>
              </div>
            ) : (
              <form onSubmit={handleGenerate} className="space-y-3 bg-slate-900/40 p-3 border border-slate-900 rounded-lg">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono uppercase text-slate-500 block">Report Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., Attention Routing Feasibility Study"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-[11px] text-slate-200 placeholder-slate-700 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono uppercase text-slate-500 block">Synthesis Paradigm</label>
                  <select
                    value={type}
                    onChange={e => setType(e.target.value as Report['type'])}
                    className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-[11px] text-slate-300 focus:outline-none"
                  >
                    <option value="literature_review">Systematic Literature Review</option>
                    <option value="novelty_analysis">Novelty & Overlap Analysis</option>
                    <option value="experiment_plan">Research Execution Plan</option>
                    <option value="ai_review">AI Peer Review</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2 rounded bg-indigo-500 hover:bg-indigo-400 disabled:bg-slate-800 text-slate-950 disabled:text-slate-600 font-black text-[10px] transition-colors flex items-center justify-center gap-1.5"
                >
                  {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Plus className="h-3.5 w-3.5" />}
                  <span>{loading ? 'Synthesizing...' : 'Compile Synthesis'}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="text-[9px] font-mono text-slate-600 border-t border-slate-900 pt-3 text-center">
          Syntheses are formulated in academic markdown conventions, suitable for LaTeX imports.
        </div>
      </div>

      {/* Report Reading Panel (Right panel) */}
      <div className="flex-1 bg-slate-900/10 p-6 overflow-y-auto flex flex-col justify-between">
        {selectedReport ? (
          <div className="space-y-6 text-left">
            {/* Header info */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 shrink-0">
              <div className="space-y-1">
                <span className="text-[9px] font-mono uppercase bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded font-bold">
                  {getReportTypeLabel(selectedReport.type)}
                </span>
                <h3 className="text-sm font-bold text-slate-100">
                  {selectedReport.title}
                </h3>
                <p className="text-[9px] text-slate-500 font-mono">
                  Report ID: {selectedReport.id} • Created: {new Date(selectedReport.createdAt).toLocaleDateString()}
                </p>
              </div>

              <button
                onClick={() => handleCopy(selectedReport.content)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-800 border border-slate-750 hover:bg-slate-700 hover:border-slate-650 transition-colors text-[10px] font-medium text-slate-200 shrink-0"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied' : 'Copy LaTeX / Markdown'}</span>
              </button>
            </div>

            {/* Markdown Body */}
            <div className="prose prose-invert max-w-none text-slate-300 text-xs leading-relaxed space-y-4">
              <ReactMarkdown>{selectedReport.content}</ReactMarkdown>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 space-y-2">
            <ListCollapse className="h-8 w-8 text-slate-800" />
            <div>
              <p className="text-xs font-bold text-slate-500">No report selected</p>
              <p className="text-[10px] text-slate-650 mt-0.5">Select a report from the directory index or compile a new one using the form.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
