import React, { useState } from 'react';
import { Paper } from '../types';
import { 
  User, Award, Star, History, Settings, LogOut, CheckCircle, 
  HelpCircle, Eye, Shield, Cpu, RefreshCw, Bookmark, Sliders
} from 'lucide-react';

interface ProfileScreenProps {
  papers: Paper[];
  bookmarkedIds: Set<string>;
  onSelectTab: (tab: string) => void;
  onOpenPaper: (p: Paper) => void;
}

export default function ProfileScreen({
  papers,
  bookmarkedIds,
  onSelectTab,
  onOpenPaper
}: ProfileScreenProps) {
  const [readingGoal, setReadingGoal] = useState('3');
  const [enableTelemetry, setEnableTelemetry] = useState(true);
  const [cacheSize, setCacheSize] = useState('142 MB');

  const ACHIEVEMENTS = [
    { title: 'Master Indexer', desc: 'Ingested and cataloged 10+ major machine learning preprints.', icon: Cpu, color: 'text-purple-400', bg: 'bg-purple-450/10' },
    { title: 'Deep Analyzer', desc: 'Synthesized 5+ complete multi-faceted AI summaries.', icon: Award, color: 'text-cyan-400', bg: 'bg-cyan-450/10' },
    { title: 'Citation Explorer', desc: 'Sourced 20+ co-citations via Google Search grounding.', icon: Star, color: 'text-emerald-400', bg: 'bg-emerald-450/10' }
  ];

  const bookmarkedPapers = papers.filter(p => bookmarkedIds.has(p.id));

  return (
    <div className="flex-1 overflow-y-auto h-full p-6 text-left space-y-8 pb-32" id="profile-screen-viewport">
      
      {/* Page Header */}
      <div>
        <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[#7C3AED] bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
          Intelligence Coordinates
        </span>
        <h1 className="text-xl font-black text-slate-900 mt-1 uppercase font-display tracking-tight">
          User Profile
        </h1>
        <p className="text-[10px] text-slate-500 mt-0.5">
          Manage your researcher profile, academic badges, and persistent workspace settings.
        </p>
      </div>

      {/* Profile Card & Avatar */}
      <div className="p-6 bg-white border border-slate-200 rounded-[24px] shadow-sm relative overflow-hidden flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#06B6D4]/5 rounded-full blur-3xl"></div>
        
        {/* Avatar */}
        <div className="h-16 w-16 rounded-full bg-gradient-to-tr from-[#7C3AED] via-[#4F46E5] to-[#06B6D4] flex items-center justify-center p-0.5 shadow-md shrink-0">
          <div className="h-full w-full rounded-full bg-white flex items-center justify-center text-slate-800 text-xl font-black font-mono">
            AX
          </div>
        </div>

        {/* Info */}
        <div className="space-y-1.5 flex-1">
          <h2 className="text-base font-black text-slate-900 font-display tracking-tight">Alex Mercer</h2>
          <p className="text-xs text-slate-500 font-medium">Senior Research Architect • AI Studio Systems</p>
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start pt-1">
            <span className="text-[9px] font-mono font-bold bg-purple-50 text-purple-700 border border-purple-200 px-2 py-0.5 rounded">ID: 8201-AX</span>
            <span className="text-[9px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded">Grounded RAG Mode</span>
          </div>
        </div>
      </div>

      {/* Custom Academic Achievements Badges */}
      <div className="space-y-4">
        <h3 className="text-xs font-mono uppercase text-slate-500 tracking-wider font-bold">Earned Academic Achievements</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map((ach, i) => {
            const Icon = ach.icon;
            return (
              <div key={i} className="p-4 bg-white border border-slate-200 rounded-[20px] shadow-sm flex flex-col gap-3 text-left">
                <div className="h-9 w-9 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                  <Icon className={`h-4.5 w-4.5 text-purple-600`} />
                </div>
                <div className="space-y-1">
                  <h4 className="text-xs font-black text-slate-800">{ach.title}</h4>
                  <p className="text-[10px] text-slate-500 leading-normal">{ach.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bookmarked Papers panel */}
      <div className="space-y-4">
        <h3 className="text-xs font-mono uppercase text-slate-500 tracking-wider font-bold flex items-center gap-1.5">
          <Bookmark className="h-3.5 w-3.5 text-purple-600" /> Bookmarked & Saved Papers ({bookmarkedPapers.length})
        </h3>
        {bookmarkedPapers.length === 0 ? (
          <div className="p-4 bg-white border border-slate-200 rounded-2xl text-xs text-slate-500 text-left shadow-xs">
            No papers bookmarked yet. Tap the bookmark star on any paper card to save it here for offline reference.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bookmarkedPapers.map((paper) => (
              <div 
                key={paper.id}
                onClick={() => onOpenPaper(paper)}
                className="p-4 bg-white hover:bg-slate-50 border border-slate-200 rounded-2xl flex flex-col justify-between text-left transition-all cursor-pointer shadow-xs hover:shadow-sm"
              >
                <div className="space-y-1">
                  <span className="text-[8px] font-mono text-cyan-600 block uppercase font-bold">{paper.type}</span>
                  <h4 className="text-xs font-black text-slate-800 leading-snug line-clamp-2">{paper.title}</h4>
                  <p className="text-[9px] text-slate-500 truncate font-semibold">By {paper.authors.join(', ')}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Settings Panel */}
      <div className="space-y-4">
        <h3 className="text-xs font-mono uppercase text-slate-500 tracking-wider font-bold flex items-center gap-1.5">
          <Settings className="h-3.5 w-3.5 text-purple-600" /> Researcher Settings
        </h3>
        <div className="p-5 bg-white border border-slate-200 rounded-[20px] space-y-4 text-xs shadow-sm">
          {/* Goal selection */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div className="text-left space-y-0.5">
              <span className="font-bold text-slate-800">Daily Reading Goal Target</span>
              <p className="text-[10px] text-slate-500">Specify the number of complete document readovers scheduled daily.</p>
            </div>
            <select 
              value={readingGoal}
              onChange={e => setReadingGoal(e.target.value)}
              className="bg-white border border-slate-200 text-xs text-slate-800 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-purple-500 shadow-xs"
            >
              <option value="1">1 Paper / day</option>
              <option value="3">3 Papers / day</option>
              <option value="5">5 Papers / day</option>
            </select>
          </div>

          {/* Telemetry switch */}
          <div className="flex items-center justify-between gap-4 pb-3 border-b border-slate-100">
            <div className="text-left space-y-0.5">
              <span className="font-bold text-slate-800">Academic Index Telemetry</span>
              <p className="text-[10px] text-slate-500">Anonymously cache embedding indexes to aid citation discovery networks.</p>
            </div>
            <button 
              onClick={() => setEnableTelemetry(!enableTelemetry)}
              className={`h-5 w-10 rounded-full transition-colors flex items-center p-0.5 shrink-0 ${enableTelemetry ? 'bg-purple-600 justify-end' : 'bg-slate-200 justify-start'}`}
            >
              <span className="h-4 w-4 bg-white rounded-full shadow-xs"></span>
            </button>
          </div>

          {/* Local storage cache size */}
          <div className="flex items-center justify-between gap-4">
            <div className="text-left space-y-0.5">
              <span className="font-bold text-slate-800">Local Cache Allocation</span>
              <p className="text-[10px] text-slate-500">Durable local database index sizing for offline vector matching.</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-600 font-mono font-bold text-xs">{cacheSize}</span>
              <button 
                onClick={() => { setCacheSize('0 B'); alert('Cache successfully cleared!'); }}
                className="px-2.5 py-1 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-[10px] text-slate-600 rounded-lg font-bold transition-all shadow-xs"
              >
                Clear
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer logouts */}
      <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-[9px] font-mono text-slate-400 font-semibold">
          Client build system: v2.4.26-grounded. Enterprise light slate theme default.
        </span>
        <button 
          onClick={() => { alert('Sign out successfully simulated in sandboxed container.'); }}
          className="px-4 py-2 rounded-xl bg-rose-50 hover:bg-rose-100/70 border border-rose-200 text-xs text-rose-600 font-bold transition-all flex items-center gap-2 shrink-0 shadow-xs"
        >
          <LogOut className="h-4 w-4" />
          <span>Simulate Logout</span>
        </button>
      </div>

    </div>
  );
}
