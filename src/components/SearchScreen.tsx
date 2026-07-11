import React, { useState } from 'react';
import { Paper, Project } from '../types';
import { 
  Search, BookOpen, Newspaper, Book, Check, Plus, Globe, 
  Loader2, Filter, Calendar, User, Layers, Database, Cpu, HelpCircle
} from 'lucide-react';

interface SearchScreenProps {
  project: Project;
  onAddPaper: (paper: Omit<Paper, 'id'>) => void;
}

export default function SearchScreen({ project, onAddPaper }: SearchScreenProps) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState<'papers' | 'news' | 'books'>('papers');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [sources, setSources] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isFallback, setIsFallback] = useState(false);

  // Advanced Filters State
  const [activeFilter, setActiveFilter] = useState<'all' | 'year' | 'author' | 'publication' | 'dataset' | 'method'>('all');
  const [yearFilter, setYearFilter] = useState('2026');
  const [authorFilter, setAuthorFilter] = useState('');
  const [pubFilter, setPubFilter] = useState('');

  const TRENDING_TOPICS = ['Sparse Mixture of Experts', 'KV CacheMLA', 'Pipeline Parallelism', 'Direct Preference Optimization'];
  const RESEARCH_DOMAINS = ['Machine Learning', 'Natural Language Processing', 'Computer Vision', 'Bioinformatics'];

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setResults([]);
    setSources([]);
    setIsFallback(false);

    try {
      const res = await fetch('/api/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, type })
      });

      if (!res.ok) {
        throw new Error('Search failed to complete on backend.');
      }

      const data = await res.json();
      setResults(data.results || []);
      setSources(data.sources || []);
      setIsFallback(data.isFallback || false);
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

  // Perform client-side filter simulation based on advanced selections
  const filteredResults = results.filter(item => {
    if (activeFilter === 'year' && yearFilter) {
      return String(item.year || '').includes(yearFilter);
    }
    if (activeFilter === 'author' && authorFilter) {
      return item.authors?.some((a: string) => a.toLowerCase().includes(authorFilter.toLowerCase()));
    }
    if (activeFilter === 'publication' && pubFilter) {
      return item.venue?.toLowerCase().includes(pubFilter.toLowerCase());
    }
    return true;
  });

  return (
    <div className="flex-1 overflow-y-auto h-full p-6 text-left space-y-6 pb-32" id="search-screen-view">
      {/* Page Header */}
      <div>
        <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-purple-600 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
          Global Grounded Discovery
        </span>
        <h1 className="text-xl font-black text-slate-900 mt-1 uppercase font-display tracking-tight">
          Deep Search Engine
        </h1>
        <p className="text-[10px] text-slate-500 mt-1">
          Leverage real-time Google Search Grounding to parse, verify, and ingest recent preprints.
        </p>
      </div>

      {/* Search Input Box */}
      <form onSubmit={handleSearch} className="glass-card-no-hover p-4 space-y-4 bg-white border border-slate-200/80 shadow-sm">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
              type="text"
              placeholder="Query keywords, authors, concept names, or direct citations..."
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 hover:border-slate-300 focus:border-purple-500 rounded-xl pl-12 pr-4 py-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition-all"
            />
          </div>
          <button 
            type="submit"
            disabled={loading}
            className="px-6 rounded-xl bg-gradient-premium text-white font-black text-xs hover:opacity-90 transition-all flex items-center gap-2 shrink-0 shadow-md"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            <span>{loading ? 'Consulting' : 'Search'}</span>
          </button>
        </div>

        {/* Source Channels */}
        <div className="flex flex-wrap items-center gap-4 pt-1.5 text-xs">
          <span className="text-[9px] font-mono text-slate-400 font-extrabold uppercase tracking-wider">Channel:</span>
          <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 gap-1 shrink-0">
            <button 
              type="button" 
              onClick={() => setType('papers')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-[10px] font-bold transition-all ${type === 'papers' ? 'bg-white text-purple-600 border border-slate-200/60 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Scientific Papers</span>
            </button>
            <button 
              type="button" 
              onClick={() => setType('news')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-[10px] font-bold transition-all ${type === 'news' ? 'bg-white text-purple-600 border border-slate-200/60 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
            >
              <Newspaper className="h-3.5 w-3.5" />
              <span>Live News</span>
            </button>
            <button 
              type="button" 
              onClick={() => setType('books')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-[10px] font-bold transition-all ${type === 'books' ? 'bg-white text-purple-600 border border-slate-200/60 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
            >
              <Book className="h-3.5 w-3.5" />
              <span>Open Books</span>
            </button>
          </div>
        </div>
      </form>

      {/* Advanced Filters Selection Bar */}
      <div className="glass-card-no-hover p-4 space-y-3 bg-white border border-slate-200/80 shadow-sm">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider font-extrabold flex items-center gap-1.5">
            <Filter className="h-3.5 w-3.5" /> Advanced Extraction Filters
          </span>
          {activeFilter !== 'all' && (
            <button 
              onClick={() => { setActiveFilter('all'); setAuthorFilter(''); setPubFilter(''); }}
              className="text-[10px] font-mono text-rose-500 hover:underline font-bold"
            >
              Reset Filters
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <button 
            type="button"
            onClick={() => setActiveFilter(activeFilter === 'year' ? 'all' : 'year')}
            className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold flex items-center gap-1.5 transition-all ${activeFilter === 'year' ? 'bg-purple-50 border-purple-300 text-purple-700 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800'}`}
          >
            <Calendar className="h-3 w-3" />
            <span>Year ({yearFilter})</span>
          </button>
          <button 
            type="button"
            onClick={() => setActiveFilter(activeFilter === 'author' ? 'all' : 'author')}
            className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold flex items-center gap-1.5 transition-all ${activeFilter === 'author' ? 'bg-purple-50 border-purple-300 text-purple-700 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800'}`}
          >
            <User className="h-3 w-3" />
            <span>Author</span>
          </button>
          <button 
            type="button"
            onClick={() => setActiveFilter(activeFilter === 'publication' ? 'all' : 'publication')}
            className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold flex items-center gap-1.5 transition-all ${activeFilter === 'publication' ? 'bg-purple-50 border-purple-300 text-purple-700 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800'}`}
          >
            <Layers className="h-3 w-3" />
            <span>Publication</span>
          </button>
          <button 
            type="button"
            onClick={() => setActiveFilter(activeFilter === 'dataset' ? 'all' : 'dataset')}
            className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold flex items-center gap-1.5 transition-all ${activeFilter === 'dataset' ? 'bg-purple-50 border-purple-300 text-purple-700 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800'}`}
          >
            <Database className="h-3 w-3" />
            <span>Dataset</span>
          </button>
          <button 
            type="button"
            onClick={() => setActiveFilter(activeFilter === 'method' ? 'all' : 'method')}
            className={`px-3 py-1.5 rounded-lg border text-[10px] font-bold flex items-center gap-1.5 transition-all ${activeFilter === 'method' ? 'bg-purple-50 border-purple-300 text-purple-700 shadow-sm' : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800'}`}
          >
            <Cpu className="h-3 w-3" />
            <span>Method</span>
          </button>
        </div>

        {/* Dynamic Inner Filter Inputs */}
        {activeFilter === 'year' && (
          <div className="pt-2">
            <input 
              type="text" 
              placeholder="Enter target year (e.g. 2026)..."
              value={yearFilter}
              onChange={e => setYearFilter(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/10"
            />
          </div>
        )}
        {activeFilter === 'author' && (
          <div className="pt-2">
            <input 
              type="text" 
              placeholder="Enter scholar surname (e.g. Vaswani)..."
              value={authorFilter}
              onChange={e => setAuthorFilter(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/10"
            />
          </div>
        )}
        {activeFilter === 'publication' && (
          <div className="pt-2">
            <input 
              type="text" 
              placeholder="Enter venue or journal publisher (e.g. NeurIPS)..."
              value={pubFilter}
              onChange={e => setPubFilter(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/10"
            />
          </div>
        )}
      </div>

      {/* Suggested & Trending (only when results are empty) */}
      {results.length === 0 && !loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {/* Trending Searches */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider font-extrabold">🔥 Trending Searches</h3>
            <div className="flex flex-wrap gap-2">
              {TRENDING_TOPICS.map((topic, i) => (
                <button 
                  key={i}
                  type="button"
                  onClick={() => { setQuery(topic); }}
                  className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-xs text-slate-600 hover:text-slate-900 shadow-sm transition-all text-left"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          {/* Research Domains */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase text-slate-400 tracking-wider font-extrabold">🌐 Research Domains</h3>
            <div className="flex flex-wrap gap-2">
              {RESEARCH_DOMAINS.map((domain, i) => (
                <button 
                  key={i}
                  type="button"
                  onClick={() => { setQuery(domain); }}
                  className="px-3.5 py-2 rounded-xl bg-cyan-50 hover:bg-cyan-100/80 text-xs text-cyan-700 border border-cyan-200 transition-all text-left font-semibold"
                >
                  {domain}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Loading & Errors */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <Loader2 className="h-8 w-8 text-purple-600 animate-spin" />
          <div>
            <p className="text-xs font-bold text-slate-800">Consulting Global Scholarly Repositories...</p>
            <p className="text-[10px] text-slate-400 mt-1">Grounding query with multi-agent neural pipelines.</p>
          </div>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/20 text-left text-xs text-red-600 leading-relaxed">
          {error}
        </div>
      )}

      {/* Results List */}
      {!loading && !error && filteredResults.length > 0 && (
        <div className="space-y-4 text-left">
          {isFallback && (
            <div className="p-4 rounded-2xl bg-amber-500/5 border border-[#F59E0B]/25 text-left text-xs text-amber-800 leading-relaxed flex items-start gap-2.5 mb-2 shadow-sm">
              <HelpCircle className="h-4 w-4 text-[#F59E0B] shrink-0 mt-0.5 animate-pulse" />
              <div>
                <span className="font-extrabold uppercase tracking-wider text-[9px] text-amber-700 block mb-1">Local Synthesis Activated</span>
                Due to current Google AI Studio high-demand / quota limit constraints on live search grounding, we have activated our offline research repository containing these preprints. You can still fully build, summary-analyze, and graph-map these papers!
              </div>
            </div>
          )}

          <div className="flex items-center justify-between text-[10px] font-mono font-bold text-purple-600 uppercase tracking-widest">
            <span>Retrieval results ({filteredResults.length} records verified)</span>
          </div>

          <div className="space-y-4">
            {filteredResults.map((item, idx) => {
              const indexed = isAlreadyIndexed(item.title);
              return (
                <div 
                  key={idx}
                  className="p-5 bg-white border border-slate-200/80 hover:border-purple-300 rounded-2xl flex flex-col justify-between gap-4 transition-all text-left shadow-sm hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block">
                        {item.venue || 'ArXiv Prep'} • {item.year || 2026}
                      </span>
                      <h3 className="text-xs font-black text-slate-900 leading-snug">{item.title}</h3>
                      <p className="text-[10px] text-slate-500 font-semibold">By: {item.authors?.join(', ') || 'Unknown authors'}</p>
                    </div>

                    <button 
                      onClick={() => onAddPaper({
                        title: item.title,
                        authors: item.authors || [],
                        venue: item.venue,
                        year: item.year,
                        abstract: item.abstract,
                        url: item.url,
                        type: item.type || 'preprint',
                        tldr: item.tldr || ''
                      })}
                      disabled={indexed}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all flex items-center gap-1 shrink-0 ${indexed ? 'bg-slate-100 text-slate-400 border border-slate-200' : 'bg-[#7C3AED] hover:bg-purple-600 text-white'}`}
                    >
                      {indexed ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                      <span>{indexed ? 'Indexed' : 'Add to Workspace'}</span>
                    </button>
                  </div>

                  <p className="text-[10px] text-slate-600 leading-relaxed line-clamp-3 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-extrabold block mb-1">TL;DR Summary</span>
                    "{item.tldr || 'No micro-summary cached.'}"
                  </p>

                  <p className="text-[10px] text-slate-500 leading-normal line-clamp-2">
                    {item.abstract}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Footnotes Grounding citations */}
          {sources.length > 0 && (
            <div className="glass-card-no-hover p-4 text-left space-y-2 shrink-0 bg-white border border-slate-200/80 shadow-sm">
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-extrabold block">
                Verification footnotes & Web ground links
              </span>
              <div className="flex flex-wrap gap-2">
                {sources.map((src, i) => (
                  <a 
                    key={i}
                    href={src.uri} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-slate-50 border border-slate-200 text-[10px] font-mono text-slate-500 hover:text-purple-600 transition-colors"
                  >
                    <Globe className="h-3 w-3 text-purple-500" />
                    <span>{src.title || 'Citation verification source'}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
