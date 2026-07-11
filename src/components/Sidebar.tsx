import React, { useState } from 'react';
import { Project } from '../types';
import { Layers, Plus, Trash2, Folder, Calendar, X, Sparkles } from 'lucide-react';

interface SidebarProps {
  projects: Project[];
  activeProjectId: string | null;
  onSelectProject: (id: string) => void;
  onCreateProject: (name: string, description: string) => void;
  onDeleteProject: (id: string) => void;
}

export default function Sidebar({
  projects,
  activeProjectId,
  onSelectProject,
  onCreateProject,
  onDeleteProject
}: SidebarProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onCreateProject(name, description);
    setName('');
    setDescription('');
    setIsModalOpen(false);
  };

  return (
    <div className="w-80 bg-slate-950 border-r border-slate-800 flex flex-col justify-between shrink-0" id="workspace-sidebar">
      {/* Sidebar Header */}
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-indigo-500 to-teal-400 flex items-center justify-center text-slate-950 font-black text-sm tracking-wider">
            IS
          </div>
          <div>
            <h1 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5">
              INTELLISCHOLAR
              <span className="text-[9px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-1.5 py-0.2 rounded font-bold uppercase tracking-normal">
                v2.6
              </span>
            </h1>
            <p className="text-[10px] text-slate-500 font-medium">Multi-Agent Research Intelligence</p>
          </div>
        </div>
      </div>

      {/* Projects List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="flex items-center justify-between px-2 text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
          <span>Active Workspaces</span>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="p-1 rounded bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 transition-colors border border-indigo-500/20"
            title="Create Workspace"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="space-y-1.5">
          {projects.map(proj => {
            const isActive = proj.id === activeProjectId;
            const paperCount = proj.papers?.length || 0;
            const reportCount = proj.reports?.length || 0;
            
            return (
              <div 
                key={proj.id}
                onClick={() => onSelectProject(proj.id)}
                className={`group relative flex flex-col p-3.5 rounded-lg text-left cursor-pointer transition-all border ${
                  isActive 
                    ? 'bg-slate-900 border-indigo-500/30 shadow-lg shadow-indigo-500/5' 
                    : 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 max-w-[80%]">
                    <Folder className={`h-4 w-4 shrink-0 ${isActive ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-400'}`} />
                    <span className="text-xs font-semibold text-slate-100 truncate">{proj.name}</span>
                  </div>
                  {/* Delete button (prevent triggering select) */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (window.confirm(`Delete workspace "${proj.name}"? This action is irreversible.`)) {
                        onDeleteProject(proj.id);
                      }
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-rose-500/10 text-slate-500 hover:text-rose-400 transition-all shrink-0"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                
                <p className="text-[10px] text-slate-400 line-clamp-2 mt-1.5 font-sans leading-relaxed">
                  {proj.description || 'No description provided.'}
                </p>

                <div className="flex items-center gap-3 mt-3 pt-2.5 border-t border-slate-800/40 text-[9px] font-mono text-slate-500">
                  <span className="flex items-center gap-1">
                    📖 {paperCount} {paperCount === 1 ? 'paper' : 'papers'}
                  </span>
                  <span className="flex items-center gap-1">
                    📋 {reportCount} {reportCount === 1 ? 'report' : 'reports'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* New Project Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="px-5 py-4 border-b border-slate-800 bg-slate-950 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-indigo-400" /> Create Workspace
              </span>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded text-slate-500 hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase text-slate-400 block font-bold">
                  Workspace Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Sparse Mixture of Experts"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-mono uppercase text-slate-400 block font-bold">
                  Research Description
                </label>
                <textarea
                  placeholder="Detail the core research scope, domains of interest, or target benchmarks."
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-3 border-t border-slate-800/40">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-850 hover:bg-slate-800 text-slate-300 text-xs transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-slate-950 font-black text-xs transition-colors"
                >
                  Initialize Workspace
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer Area */}
      <div className="p-4 border-t border-slate-800 text-[10px] text-slate-500 flex flex-col items-center gap-1 text-center font-mono">
        <div>Connected to Express Gateway</div>
        <div className="text-emerald-500/80 font-bold flex items-center gap-1 justify-center mt-1">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping"></span>
          <span>SYSTEM ONLINE</span>
        </div>
      </div>
    </div>
  );
}
