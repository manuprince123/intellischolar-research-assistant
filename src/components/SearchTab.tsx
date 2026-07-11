import React, { useState } from 'react';
import { Paper, Project } from '../types';
import { Search, BookOpen, Newspaper, Book, HelpCircle, Plus, Check, Globe, Loader2 } from 'lucide-react';

interface SearchTabProps {
  project: Project;
  onAddPaper: (paper: Omit<Paper, 'id'>) => void;
  apiApiKey?: string;
}

export default function SearchTab({ project, onAddPaper, apiApiKey }: SearchTabProps) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState<'papers' | 'news' | 'books'>('papers');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [sources, setSources] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setResults([]);
    setSources([]);

    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json'
      };
      if (apiApiKey) {
        headers['x-gemini-api-key'] = apiApiKey;
      }

      const res = await fetch('/api/search', {
        method: 'POST',
        headers,
        body: JSON.stringify({ query, type })
      });

      if (!res.ok) {
        throw new Error('Search failed to complete on backend.');
      }

      const data = await res.json();
      setResults(data.results || []);
      setSources(data.sources || []);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An error occurred during search retrieval.');
    } finally {
      setLoading(false);
    }
  };

  const isAlreadyIndexed = (title: string) => {
    return project.papers.some(p => p.title.toLowerCase() === title.toLowerCase());
  };

  return (
    <div className="space-y-6 flex flex-col h-full overflow-hidden p-6" id="search-tab">
      {/* Search Header */}
      <div>
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-100 flex items-center gap-2">
          <Globe className="h-4 w-4 text-indigo-400" /> Deep Search & Curation
        </h2>
        <p className="text-[10px] text-slate-500 mt-1 font-medium">
          Leverage real-time Google Search Grounding to index recent 2026 academic literature, news coverage, or books.
        </p>
      </div>

      {/* Search Bar Form */}
      <form onSubmit={handleSearch} className="space-y-4 shrink-0 bg-slate-950 p-4 border border-slate-800 rounded-xl">
        <div className="flex gap-2">
          {/* Query Input */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-600" />
            <input
              type="text"
              placeholder="Enter research keywords, authors, or direct concepts..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
            />
          </div>
          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="px-5 rounded-lg bg-indigo-500 hover:bg-indigo-400 disabled:bg-indigo-500/50 text-slate-950 font-black text-xs transition-colors flex items-center gap-2"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            <span>{loading ? 'Retrieving' : 'Deep Search'}</span>
          </button>
        </div>

        {/* Source Filters Toggle */}
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider">
            Index Pipeline:
          </span>
          <div className="flex bg-slate-900 p-0.5 border border-slate-850 rounded-lg gap-0.5">
            <button
              type="button"
              onClick={() => setType('papers')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded text-[10px] font-bold transition-all ${
                type === 'papers'
                  ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <BookOpen className="h-3 w-3" />
              <span>Scientific Papers</span>
            </button>
            <button
              type="button"
              onClick={() => setType('news')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded text-[10px] font-bold transition-all ${
                type === 'news'
                  ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <Newspaper className="h-3 w-3" />
              <span>Live News</span>
            </button>
            <button
              type="button"
              onClick={() => setType('books')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded text-[10px] font-bold transition-all ${
                type === 'books'
                  ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <Book className="h-3 w-3" />
              <span>Open Books</span>
            </button>
          </div>
        </div>
      </form>

      {/* Search Results / Content Area */}
      <div className="flex-1 overflow-y-auto min-h-0 space-y-4 pr-1">
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
            <Loader2 className="h-8 w-8 text-indigo-400 animate-spin" />
            <div>
              <p className="text-xs font-bold text-slate-300">Consulting Global Scholarly Databases...</p>
              <p className="text-[10px] text-slate-500 mt-1">Grounding query with real-time academic feeds.</p>
            </div>
          </div>
        )}

        {error && (
          <div className="bg-rose-500/10 border border-rose-500/20 rounded-xl p-5 text-left space-y-2">
            <h4 className="text-xs font-bold text-rose-400">Search Protocol Terminated</h4>
            <p className="text-[11px] text-rose-300/80 leading-relaxed">{error}</p>
          </div>
        )}

        {!loading && !error && results.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 border border-dashed border-slate-800 rounded-xl text-center p-6 space-y-2">
            <HelpCircle className="h-8 w-8 text-slate-700" />
            <div>
              <p className="text-xs font-bold text-slate-400">No active literature search queries</p>
              <p className="text-[10px] text-slate-600 mt-0.5">Submit a topic above to pull papers, journals, news, or books into this workspace.</p>
            </div>
          </div>
        )}

        {!loading && !error && results.length > 0 && (
          <div className="space-y-4">
            <div className="text-[10px] font-mono font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/5 border border-indigo-500/10 p-2.5 rounded-lg flex items-center justify-between">
              <span>Grounding Results ({results.length} records retrieved)</span>
              {results[0]?.isFallback && <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.2 rounded font-bold lowercase">offline cache mode</span>}
            </div>

            <div className="space-y-3">
              {results.map((resItem, idx) => {
                const indexed = isAlreadyIndexed(resItem.title);
                return (
                  <div
                    key={idx}
                    className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-3.5 hover:border-slate-700 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1 max-w-[82%]">
                        <span className="text-[9px] font-mono font-bold uppercase text-slate-400 tracking-wider">
                          {resItem.venue || 'ArXiv Preprint'} • {resItem.year || 2026}
                        </span>
                        <h3 className="text-xs font-bold text-slate-100 leading-snug">
                          {resItem.title}
                        </h3>
                        <p className="text-[10px] text-slate-400 font-medium">
                          By: {resItem.authors?.join(', ') || 'Unknown Scholars'}
                        </p>
                      </div>
                      
                      {/* Index / Add action */}
                      <button
                        onClick={() => onAddPaper({
                          title: resItem.title,
                          authors: resItem.authors || [],
                          venue: resItem.venue,
                          year: resItem.year,
                          abstract: resItem.abstract,
                          url: resItem.url,
                          type: resItem.type || 'preprint',
                          tldr: resItem.tldr || ''
                        })}
                        disabled={indexed}
                        className={`px-3 py-1.5 rounded-lg font-bold text-[10px] transition-all flex items-center gap-1 shrink-0 ${
                          indexed
                            ? 'bg-slate-800 text-slate-400 border border-slate-750 cursor-default'
                            : 'bg-indigo-500 hover:bg-indigo-400 text-slate-950 font-black border border-transparent'
                        }`}
                      >
                        {indexed ? <Check className="h-3 w-3 text-indigo-400" /> : <Plus className="h-3 w-3" />}
                        <span>{indexed ? 'Indexed' : 'Add to Workspace'}</span>
                      </button>
                    </div>

                    <div className="space-y-2 text-left">
                      <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-850">
                        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold mb-1">
                          Consolidated TL;DR
                        </span>
                        <p className="text-[11px] text-slate-300 italic leading-snug">
                          "{resItem.tldr || 'No snapshot summary extracted.'}"
                        </p>
                      </div>
                      
                      <p className="text-[10px] text-slate-400 leading-relaxed line-clamp-3">
                        <span className="text-[9px] font-mono uppercase text-slate-500 font-bold block mb-1">Abstract Excerpt</span>
                        {resItem.abstract}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Retrieval Sources metadata */}
            {sources && sources.length > 0 && (
              <div className="bg-slate-950 border border-slate-850 rounded-lg p-4 space-y-2.5 text-left">
                <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">
                  Grounding Footnotes & URL Trails
                </span>
                <div className="flex flex-wrap gap-2">
                  {sources.map((src, sIdx) => (
                    <a
                      key={sIdx}
                      href={src.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-slate-900 border border-slate-800 hover:border-slate-700 text-[10px] text-slate-400 hover:text-slate-200 transition-colors font-mono"
                    >
                      <Globe className="h-3 w-3 text-indigo-400" />
                      <span>{src.title || 'Source Citation'}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
