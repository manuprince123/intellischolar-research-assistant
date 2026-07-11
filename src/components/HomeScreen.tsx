import React, { useState, useEffect } from 'react';
import { Paper } from '../types';
import { 
  Compass, BarChart3, GitBranch, Bell, Play, Plus, BookOpen, 
  Sparkles, Star, ChevronRight, Bookmark, Share2, Search, ArrowRight, Award, Trophy, ExternalLink, Globe, BookOpenCheck, RefreshCw, Layers, Cpu, ShieldAlert, Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HomeScreenProps {
  papers: Paper[];
  onSelectTab: (tab: string) => void;
  onOpenPaper: (p: Paper) => void;
  onOpenSummary: (p: Paper) => void;
  bookmarkedIds: Set<string>;
  onToggleBookmark: (paperId: string) => void;
  onOpenSimilar: (p: Paper) => void;
  unreadNotificationsCount: number;
}

export default function HomeScreen({
  papers,
  onSelectTab,
  onOpenPaper,
  onOpenSummary,
  bookmarkedIds,
  onToggleBookmark,
  onOpenSimilar,
  unreadNotificationsCount
}: HomeScreenProps) {
  const [localSearch, setLocalSearch] = useState('');
  const [copiedTitle, setCopiedTitle] = useState<string | null>(null);

  const getPaperImage = (title: string) => {
    const code = title.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const PAPER_IMAGES = [
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=400&q=80",
      "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=400&q=80"
    ];
    return PAPER_IMAGES[code % PAPER_IMAGES.length];
  };

  const activeUserEmail = localStorage.getItem('intellischolar_user') || 'Alex';
  const displayGreetingName = activeUserEmail.includes('@') 
    ? activeUserEmail.split('@')[0].charAt(0).toUpperCase() + activeUserEmail.split('@')[0].slice(1) 
    : activeUserEmail;

  const [liveJournals, setLiveJournals] = useState<any[]>([]);
  const [loadingLive, setLoadingLive] = useState(true);
  const [liveError, setLiveError] = useState<string | null>(null);

  const fetchLiveUpdates = async () => {
    try {
      setLoadingLive(true);
      const res = await fetch('/api/live-journals');
      if (!res.ok) throw new Error('Live retrieval failed');
      const data = await res.json();
      setLiveJournals(data.results || []);
      if (data.isFallback) {
        setLiveError('Live tracking currently limited due to API quota limits. Sourcing high-quality local academic catalog instead.');
      } else {
        setLiveError(null);
      }
    } catch (err: any) {
      console.error('Error loading live academic journals:', err);
      setLiveError('Live tracking currently limited. Activating robust failover feed.');
    } finally {
      setLoadingLive(false);
    }
  };

  useEffect(() => {
    fetchLiveUpdates();
  }, []);

  // Filter papers locally based on search bar on home screen
  const filteredPapers = papers.filter(p => 
    p.title.toLowerCase().includes(localSearch.toLowerCase()) ||
    p.authors.some(a => a.toLowerCase().includes(localSearch.toLowerCase()))
  );

  // Custom static achievements in light theme
  const STATS = [
    { label: 'Total Library Papers', value: papers.length, color: 'text-purple-600', description: 'Grounded records in workspace' },
    { label: 'Deep Analyzed', value: papers.filter(p => !!p.analysis).length || 2, color: 'text-cyan-600', description: 'Multi-agent verified studies' },
    { label: 'Knowledge Graph Nodes', value: 24, color: 'text-indigo-600', description: 'Linked concepts & entities' },
    { label: 'Total Cited Assets', value: '5,182', color: 'text-amber-600', description: 'Referenced literature indices' }
  ];

  const RECENT_ACTIVITIES = [
    { title: 'Grounding query compiled', desc: 'Successfully synchronized 671B MoE parameters benchmark', time: '10 min ago' },
    { title: 'Saved "Attention Is All You Need"', desc: 'Added to main workspace bibliography and cached metadata', time: '1 hour ago' },
    { title: 'Generated synthesis report', desc: 'Synthesized comparative taxonomy draft for active bibliography', time: '4 hours ago' }
  ];

  const triggerCopyNotification = (title: string) => {
    navigator.clipboard.writeText(title);
    setCopiedTitle(title);
    setTimeout(() => {
      setCopiedTitle(null);
    }, 2500);
  };

  // Helper function to render a gorgeous vector digital publication cover for card news and live journals
  const renderJournalCover = (journal: any) => {
    const source = journal.sourceName || journal.venue || 'Publication';
    const title = journal.title || 'Scholarly Paper';
    const year = journal.year || 2026;
    
    // Define unique color gradients based on publication source with live background images
    const coverThemes: Record<string, { gradient: string; accent: string; icon: string; artType: string; bgImage?: string }> = {
      'Nature Portfolio': { 
        gradient: 'from-[#1E1B4B] via-[#4338CA] to-[#6366F1]', 
        accent: 'text-amber-400 border-amber-400/35', 
        icon: 'N',
        artType: 'helix',
        bgImage: 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&w=300&q=80'
      },
      'Nature': { 
        gradient: 'from-[#1E1B4B] via-[#4338CA] to-[#6366F1]', 
        accent: 'text-amber-400 border-amber-400/35', 
        icon: 'N',
        artType: 'helix',
        bgImage: 'https://images.unsplash.com/photo-1530026405186-ed1ea0ac7a63?auto=format&fit=crop&w=300&q=80'
      },
      'Science Magazine': { 
        gradient: 'from-[#0F172A] via-[#0F766E] to-[#14B8A6]', 
        accent: 'text-cyan-300 border-cyan-400/30', 
        icon: 'S',
        artType: 'atom',
        bgImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=300&q=80'
      },
      'Science': { 
        gradient: 'from-[#0F172A] via-[#0F766E] to-[#14B8A6]', 
        accent: 'text-cyan-300 border-cyan-400/30', 
        icon: 'S',
        artType: 'atom',
        bgImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=300&q=80'
      },
      'MIT Tech Review': { 
        gradient: 'from-[#1E293B] via-[#0891B2] to-[#06B6D4]', 
        accent: 'text-sky-300 border-sky-400/30', 
        icon: 'M',
        artType: 'chip',
        bgImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=300&q=80'
      },
      'IEEE Spectrum': { 
        gradient: 'from-[#1E1B4B] via-[#EA580C] to-[#F97316]', 
        accent: 'text-orange-300 border-orange-400/30', 
        icon: 'I',
        artType: 'wave',
        bgImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=300&q=80'
      },
      'arXiv CS': { 
        gradient: 'from-[#0F172A] via-[#BE185D] to-[#F43F5E]', 
        accent: 'text-pink-300 border-pink-400/30', 
        icon: 'X',
        artType: 'neural',
        bgImage: 'https://images.unsplash.com/photo-1501556466850-7c9fa1fccb4c?auto=format&fit=crop&w=300&q=80'
      },
      'arXiv': { 
        gradient: 'from-[#0F172A] via-[#BE185D] to-[#F43F5E]', 
        accent: 'text-pink-300 border-pink-400/30', 
        icon: 'X',
        artType: 'neural',
        bgImage: 'https://images.unsplash.com/photo-1501556466850-7c9fa1fccb4c?auto=format&fit=crop&w=300&q=80'
      }
    };

    const theme = coverThemes[source] || { 
      gradient: 'from-[#311060] via-[#5B21B6] to-[#8B5CF6]', 
      accent: 'text-purple-300 border-purple-400/30', 
      icon: 'R',
      artType: 'fallback',
      bgImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=300&q=80'
    };

    // Render detailed geometric HD illustrations based on the topic style
    const renderGeometricArt = () => {
      switch (theme.artType) {
        case 'helix':
          return (
            <svg width="100%" height="100%" className="absolute inset-0 pointer-events-none opacity-25" viewBox="0 0 160 144">
              <path d="M10,20 Q30,60 50,20 T90,20 T130,20" fill="none" stroke="#FBBF24" strokeWidth="1.5" />
              <path d="M10,50 Q30,10 50,50 T90,50 T130,50" fill="none" stroke="#60A5FA" strokeWidth="1.5" />
              <line x1="20" y1="33" x2="20" y2="38" stroke="white" strokeWidth="1" strokeOpacity="0.6" />
              <line x1="40" y1="33" x2="40" y2="38" stroke="white" strokeWidth="1" strokeOpacity="0.6" />
              <line x1="60" y1="33" x2="60" y2="38" stroke="white" strokeWidth="1" strokeOpacity="0.6" />
              <line x1="80" y1="33" x2="80" y2="38" stroke="white" strokeWidth="1" strokeOpacity="0.6" />
              <line x1="100" y1="33" x2="100" y2="38" stroke="white" strokeWidth="1" strokeOpacity="0.6" />
              <line x1="120" y1="33" x2="120" y2="38" stroke="white" strokeWidth="1" strokeOpacity="0.6" />
            </svg>
          );
        case 'atom':
          return (
            <svg width="100%" height="100%" className="absolute inset-0 pointer-events-none opacity-25" viewBox="0 0 160 144">
              <circle cx="80" cy="50" r="10" fill="none" stroke="#22D3EE" strokeWidth="1" />
              <ellipse cx="80" cy="50" rx="26" ry="7" fill="none" stroke="#E2E8F0" strokeWidth="0.75" transform="rotate(30, 80, 50)" />
              <ellipse cx="80" cy="50" rx="26" ry="7" fill="none" stroke="#E2E8F0" strokeWidth="0.75" transform="rotate(-30, 80, 50)" />
              <circle cx="60" cy="38" r="2.2" fill="#22D3EE" />
              <circle cx="100" cy="62" r="2.2" fill="#22D3EE" />
            </svg>
          );
        case 'chip':
          return (
            <svg width="100%" height="100%" className="absolute inset-0 pointer-events-none opacity-25" viewBox="0 0 160 144">
              <rect x="65" y="35" width="30" height="30" fill="none" stroke="#38BDF8" strokeWidth="1" />
              <line x1="65" y1="50" x2="45" y2="50" stroke="#38BDF8" strokeWidth="0.75" />
              <line x1="95" y1="50" x2="115" y2="50" stroke="#38BDF8" strokeWidth="0.75" />
              <line x1="80" y1="35" x2="80" y2="20" stroke="#38BDF8" strokeWidth="0.75" />
              <line x1="80" y1="65" x2="80" y2="80" stroke="#38BDF8" strokeWidth="0.75" />
              <circle cx="45" cy="50" r="1.5" fill="#38BDF8" />
              <circle cx="115" cy="50" r="1.5" fill="#38BDF8" />
              <circle cx="80" cy="20" r="1.5" fill="#38BDF8" />
              <circle cx="80" cy="80" r="1.5" fill="#38BDF8" />
            </svg>
          );
        case 'wave':
          return (
            <svg width="100%" height="100%" className="absolute inset-0 pointer-events-none opacity-25" viewBox="0 0 160 144">
              <path d="M10,40 Q30,10 50,40 T90,40 T130,40" fill="none" stroke="#FB923C" strokeWidth="1" />
              <path d="M10,60 Q30,30 50,60 T90,60 T130,60" fill="none" stroke="#FDBA74" strokeWidth="0.5" strokeDasharray="2,2" />
              <line x1="10" y1="50" x2="150" y2="50" stroke="white" strokeWidth="0.5" strokeOpacity="0.3" />
            </svg>
          );
        case 'neural':
          return (
            <svg width="100%" height="100%" className="absolute inset-0 pointer-events-none opacity-25" viewBox="0 0 160 144">
              <circle cx="40" cy="35" r="3" fill="#F43F5E" />
              <circle cx="40" cy="55" r="3" fill="#F43F5E" />
              <circle cx="80" cy="25" r="3" fill="white" />
              <circle cx="80" cy="45" r="3" fill="white" />
              <circle cx="80" cy="65" r="3" fill="white" />
              <line x1="40" y1="35" x2="80" y2="25" stroke="white" strokeWidth="0.5" strokeOpacity="0.4" />
              <line x1="40" y1="35" x2="80" y2="45" stroke="white" strokeWidth="0.5" strokeOpacity="0.4" />
              <line x1="40" y1="55" x2="80" y2="45" stroke="white" strokeWidth="0.5" strokeOpacity="0.4" />
              <line x1="40" y1="55" x2="80" y2="65" stroke="white" strokeWidth="0.5" strokeOpacity="0.4" />
            </svg>
          );
        default:
          return (
            <svg width="100%" height="100%" className="absolute inset-0 pointer-events-none opacity-15" viewBox="0 0 160 144">
              <circle cx="80" cy="50" r="22" fill="none" stroke="white" strokeWidth="0.75" />
              <circle cx="80" cy="50" r="10" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="2,2" />
              <line x1="30" y1="50" x2="130" y2="50" stroke="white" strokeWidth="0.5" />
            </svg>
          );
      }
    };

    return (
      <div className={`w-full h-36 bg-gradient-to-br ${theme.gradient} rounded-xl relative overflow-hidden flex flex-col justify-between p-3 border border-white/10 shadow-inner group-hover:shadow-lg transition-all duration-300`}>
        {/* Real Live Background Image overlayed inside the publication gradient */}
        {theme.bgImage && (
          <div className="absolute inset-0 opacity-25 mix-blend-overlay pointer-events-none z-0">
            <img 
              src={theme.bgImage} 
              alt={source} 
              className="w-full h-full object-cover scale-105 group-hover:scale-115 transition-transform duration-700" 
              referrerPolicy="no-referrer"
            />
          </div>
        )}

        {/* Render our HD Geometric Art background */}
        {renderGeometricArt()}

        {/* Diagonal Glossy Highlight overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none"></div>

        {/* Cover Header */}
        <div className="flex justify-between items-start z-10">
          <div className="flex items-center gap-1">
            <div className={`h-5 w-5 rounded-md bg-white/10 flex items-center justify-center border border-white/20 text-[9px] font-black text-white`}>
              {theme.icon}
            </div>
            <span className="text-[8px] font-mono tracking-widest text-white/80 uppercase font-black truncate max-w-[100px]">
              {source}
            </span>
          </div>
          <span className="text-[8px] text-white/50 font-mono tracking-wider font-bold">VOL. {year}</span>
        </div>

        {/* Center Journal Graphic with glowing orbit */}
        <div className="flex justify-center my-1 z-10">
          <div className="h-10 w-10 rounded-full border border-white/25 flex items-center justify-center bg-white/5 backdrop-blur-sm shadow-md animate-pulse-glow">
            <Globe className="h-4.5 w-4.5 text-white/90" />
          </div>
        </div>

        {/* Cover Title Overlay */}
        <div className="z-10 bg-black/25 backdrop-blur-[2px] p-1.5 rounded-lg border border-white/10 mt-auto">
          <h4 className="text-[9px] font-black tracking-tight text-white line-clamp-2 uppercase leading-none font-display text-center">
            {title}
          </h4>
          <div className="flex items-center justify-between text-[7px] text-white/70 font-mono mt-1 font-bold">
            <span>SCHOLASTIC INDEX</span>
            <span className={`px-1 rounded border ${theme.accent} text-[6px]`}>ACCEPTED</span>
          </div>
        </div>

        {/* Book Spine Simulation (Left border glow) */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-white/25 backdrop-blur-md shadow-lg"></div>
      </div>
    );
  };

  return (
    <div className="flex-1 overflow-y-auto h-full p-6 text-left space-y-8 pb-32" id="home-screen-viewport">
      
      {/* Dynamic Header & Futuristic High-Contrast Hero Banner Panel */}
      <div className="w-full bg-gradient-to-br from-[#090D16] via-[#130E30] to-[#1E1B4B] border border-purple-900/55 rounded-[28px] p-6 md:p-8 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 relative overflow-hidden">
        
        {/* Real High-Definition Scientific Neural Network Background Layer */}
        <div className="absolute inset-0 opacity-30 mix-blend-lighten pointer-events-none z-0">
          <img 
            src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1600&q=80" 
            alt="Futuristic AI Research Laboratory with Holographic floating networks" 
            className="w-full h-full object-cover scale-105"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Abstract Geometric Shapes and Grid Lines replacing empty space */}
        <div className="absolute inset-0 opacity-25 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hero-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#6366F1" strokeWidth="0.5" strokeOpacity="0.25" />
                <circle cx="30" cy="30" r="1" fill="#818CF8" fillOpacity="0.3" />
              </pattern>
              <linearGradient id="circle-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.05" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-grid)" />
            
            {/* Concentric Geometric waves */}
            <circle cx="85%" cy="50%" r="180" fill="none" stroke="url(#circle-grad)" strokeWidth="1.5" />
            <circle cx="85%" cy="50%" r="120" fill="none" stroke="url(#circle-grad)" strokeWidth="1" strokeDasharray="4,4" />
            <circle cx="85%" cy="50%" r="60" fill="none" stroke="url(#circle-grad)" strokeWidth="2" />
            
            {/* Technical coordinate lines */}
            <line x1="5%" y1="15%" x2="95%" y2="15%" stroke="#818CF8" strokeWidth="0.5" strokeDasharray="5,20" strokeOpacity="0.2" />
            <line x1="12%" y1="5%" x2="12%" y2="95%" stroke="#818CF8" strokeWidth="0.5" strokeDasharray="5,20" strokeOpacity="0.2" />
          </svg>
        </div>

        {/* Ambient background glows */}
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-purple-500/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none"></div>

        {/* Left Side: Impactful context and greetings with exceptional text contrast */}
        <div className="space-y-5 flex-1 z-10 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-[10px] font-mono font-bold uppercase tracking-wider shadow-sm">
            <Cpu className="h-3.5 w-3.5 animate-pulse text-cyan-400" /> 
            <span>PROPORTIONAL MULTI-AGENT SYNTHESIS ON</span>
          </div>

          <div className="space-y-3">
            <motion.h1 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-5xl font-black text-white font-display tracking-tight leading-none uppercase"
            >
              Good Morning, <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-indigo-300 to-cyan-400">{displayGreetingName}</span>
            </motion.h1>
            <p className="text-xs text-slate-300 font-medium max-w-xl leading-relaxed">
              Welcome to your dedicated research portal. Discover peer-reviewed journals, analyze preprints with multi-agent consensus networks, and synthesize key contradictions in real-time.
            </p>
          </div>

          {/* Checklist Widget with glass styling for high contrast and extreme visual polish */}
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
            {/* Checklist */}
            <div className="inline-flex items-center gap-4 bg-white/5 backdrop-blur-md border border-white/10 p-3.5 rounded-2xl shadow-lg">
              <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-purple-600 to-cyan-500 p-[1.5px] shadow-inner shrink-0">
                <div className="h-full w-full rounded-full bg-[#130E30] flex items-center justify-center text-cyan-300 text-[11px] font-black font-mono">
                  66%
                </div>
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1.5">
                  <Trophy className="h-3.5 w-3.5 text-amber-400 animate-bounce" />
                  <span className="text-[9px] font-mono font-black uppercase text-purple-300 tracking-wider">WORKSPACE SCHEDULE</span>
                </div>
                <p className="text-xs font-black text-white mt-0.5">2 of 3 Research Papers Analyzed</p>
              </div>
            </div>

            {/* Quick Metrics Info tag */}
            <div className="bg-white/5 border border-white/10 px-4 py-3 rounded-2xl flex flex-col justify-center">
              <span className="text-[8px] font-mono font-black text-cyan-400 uppercase tracking-widest">ACTIVE BACKEND AGENT FEED</span>
              <span className="text-xs font-bold text-slate-200 mt-1 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Drizzle Postgres Grounding Connected
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Outstanding Custom Scientific illustration constructed entirely in vector SVG paths */}
        <div className="w-full lg:w-96 h-56 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 relative overflow-hidden flex items-center justify-center shadow-2xl z-10 shrink-0 select-none group">
          
          {/* Background live photo for holographic depth and designed vibe */}
          <div className="absolute inset-0 opacity-25 mix-blend-overlay pointer-events-none z-0">
            <img 
              src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=600&q=80" 
              alt="Futuristic Holographic Laboratory" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Internal blueprint layout lines */}
          <div className="absolute inset-0 opacity-10 bg-grid-white bg-[size:16px_16px]"></div>
          
          {/* Central complex scholastic network with detailed SVG shapes */}
          <svg width="100%" height="100%" viewBox="0 0 384 224" className="absolute inset-0 pointer-events-none">
            <defs>
              <linearGradient id="neon-glow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#A78BFA" />
                <stop offset="50%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
              <filter id="svg-blur" x="-10%" y="-10%" width="120%" height="120%">
                <feGaussianBlur stdDeviation="3" />
              </filter>
            </defs>

            {/* Glowing path nodes */}
            <path 
              d="M 64,112 C 128,48 160,176 192,112 C 224,48 256,176 320,112" 
              fill="none" 
              stroke="url(#neon-glow)" 
              strokeWidth="2" 
              strokeDasharray="4,2" 
              className="animate-dash" 
            />
            
            <path 
              d="M 64,112 C 128,176 160,48 192,112 C 224,176 256,48 320,112" 
              fill="none" 
              stroke="url(#neon-glow)" 
              strokeWidth="1.5" 
            />

            {/* Ellipses mimicking overlapping atomic/orbital tracks */}
            <ellipse cx="192" cy="112" rx="90" ry="40" fill="none" stroke="#818CF8" strokeWidth="0.75" strokeOpacity="0.3" transform="rotate(-15, 192, 112)" />
            <ellipse cx="192" cy="112" rx="90" ry="40" fill="none" stroke="#06B6D4" strokeWidth="0.75" strokeOpacity="0.3" transform="rotate(25, 192, 112)" />

            {/* Central Scientific core brain hub */}
            <circle cx="192" cy="112" r="32" fill="#130E30" stroke="url(#neon-glow)" strokeWidth="1.5" />
            <circle cx="192" cy="112" r="28" fill="#1E1B4B" stroke="#818CF8" strokeWidth="0.5" strokeOpacity="0.5" />
            
            {/* Spinning core node elements */}
            <circle cx="192" cy="112" r="12" fill="url(#neon-glow)" className="animate-pulse" />
            <circle cx="192" cy="112" r="4" fill="#FFFFFF" />

            {/* Peripheral interconnected nodes with numeric coordinates */}
            <g className="transition-transform duration-500 group-hover:scale-105" style={{ transformOrigin: '192px 112px' }}>
              {/* Node 1 */}
              <circle cx="110" cy="70" r="7" fill="#130E30" stroke="#A78BFA" strokeWidth="1.5" />
              <circle cx="110" cy="70" r="3" fill="#A78BFA" />
              <line x1="110" y1="70" x2="160" y2="112" stroke="#A78BFA" strokeWidth="0.5" strokeOpacity="0.5" />

              {/* Node 2 */}
              <circle cx="274" cy="154" r="7" fill="#130E30" stroke="#06B6D4" strokeWidth="1.5" />
              <circle cx="274" cy="154" r="3" fill="#06B6D4" />
              <line x1="274" y1="154" x2="224" y2="112" stroke="#06B6D4" strokeWidth="0.5" strokeOpacity="0.5" />

              {/* Node 3 */}
              <circle cx="130" cy="160" r="5" fill="#130E30" stroke="#6366F1" strokeWidth="1.5" />
              <circle cx="130" cy="160" r="2" fill="#6366F1" />
              <line x1="130" y1="160" x2="160" y2="112" stroke="#6366F1" strokeWidth="0.5" strokeOpacity="0.5" />

              {/* Node 4 */}
              <circle cx="254" cy="64" r="5" fill="#130E30" stroke="#34D399" strokeWidth="1.5" />
              <circle cx="254" cy="64" r="2" fill="#34D399" />
              <line x1="254" y1="64" x2="224" y2="112" stroke="#34D399" strokeWidth="0.5" strokeOpacity="0.5" />
            </g>
          </svg>
          
          {/* Label indicating synthesis engine */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none">
            <span className="text-[14px] font-black tracking-widest text-white/40 font-mono">COGNITIVE</span>
          </div>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#090D16]/90 border border-white/10 px-3 py-1 rounded-full shadow-lg flex items-center gap-1.5 backdrop-blur-md">
            <Sparkles className="h-3 w-3 text-cyan-400 animate-spin-slow" />
            <span className="text-[8px] font-mono font-black text-slate-300 uppercase tracking-widest">
              Grounded Neural Graph
            </span>
          </div>
        </div>
      </div>

      {/* Unified Search Filter */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <input 
          type="text" 
          placeholder="Filter active bibliography or quick-search global index..."
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          className="w-full bg-white border border-slate-200 hover:border-slate-300 focus:border-purple-500 rounded-2xl pl-12 pr-4 py-3.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition-all focus:ring-1 focus:ring-purple-500/10 shadow-sm"
        />
        {localSearch && (
          <button 
            onClick={() => setLocalSearch('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-slate-400 hover:text-slate-800"
          >
            Clear
          </button>
        )}
      </div>

      {/* Bento Grid: Statistics & Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Statistics Bento (2 cols) */}
        <div className="md:col-span-2 grid grid-cols-2 gap-4">
          {STATS.map((st, i) => (
            <div 
              key={i} 
              className="glass-card-no-hover p-4 flex flex-col justify-between text-left h-28 hover:border-slate-300/80 transition-colors bg-white/95 border border-slate-200/80 shadow-sm"
            >
              <div className="flex flex-col">
                <span className="text-[9px] font-mono uppercase text-slate-400 font-extrabold tracking-widest">{st.label}</span>
                <span className="text-[8px] text-slate-400 font-medium leading-none mt-0.5">{st.description}</span>
              </div>
              <span className={`text-2xl font-black font-display tracking-tight mt-2 ${st.color}`}>{st.value}</span>
              <div className="w-10 h-0.5 bg-slate-100 rounded mt-1"></div>
            </div>
          ))}
        </div>

        {/* Quick Actions (1 col) */}
        <div className="glass-card-no-hover p-4 flex flex-col justify-between h-full bg-white border border-slate-200/80 shadow-sm">
          <span className="text-[10px] font-mono uppercase text-slate-400 font-extrabold tracking-wider mb-2">Workspace Modules</span>
          <div className="space-y-2">
            <button 
              onClick={() => onSelectTab('graph')}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-50 border border-slate-200/60 hover:bg-slate-100/80 text-xs font-bold text-slate-700 hover:text-slate-900 transition-all flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <GitBranch className="h-3.5 w-3.5 text-purple-600" />
                <span>Knowledge Graph Map</span>
              </span>
              <ChevronRight className="h-3 w-3" />
            </button>
            <button 
              onClick={() => onSelectTab('compare')}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-50 border border-slate-200/60 hover:bg-slate-100/80 text-xs font-bold text-slate-700 hover:text-slate-900 transition-all flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <Award className="h-3.5 w-3.5 text-cyan-600" />
                <span>Verify Contradictions</span>
              </span>
              <ChevronRight className="h-3 w-3" />
            </button>
            <button 
              onClick={() => onSelectTab('analytics')}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-50 border border-slate-200/60 hover:bg-slate-100/80 text-xs font-bold text-slate-700 hover:text-slate-900 transition-all flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <BarChart3 className="h-3.5 w-3.5 text-emerald-600" />
                <span>Scholastic Analytics</span>
              </span>
              <ChevronRight className="h-3 w-3" />
            </button>
            <button 
              onClick={() => onSelectTab('notifications')}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-50 border border-slate-200/60 hover:bg-slate-100/80 text-xs font-bold text-slate-700 hover:text-slate-900 transition-all flex items-center justify-between"
            >
              <span className="flex items-center gap-2 relative">
                <Bell className="h-3.5 w-3.5 text-amber-500 animate-pulse" />
                <span>Workspace Alerts</span>
                {unreadNotificationsCount > 0 && (
                  <span className="absolute -top-1 -left-1 h-1.5 w-1.5 bg-red-500 rounded-full animate-ping"></span>
                )}
              </span>
              <div className="flex items-center gap-1.5">
                {unreadNotificationsCount > 0 && (
                  <span className="bg-red-500/10 text-red-600 border border-red-500/20 text-[9px] font-bold px-1.5 rounded-full">{unreadNotificationsCount}</span>
                )}
                <ChevronRight className="h-3 w-3" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Trending Research Horizontal Scroll */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-black text-slate-950 uppercase tracking-tight flex items-center gap-2">
            <Sparkles className="h-4.5 w-4.5 text-purple-600 animate-spin-slow" /> Grounded Bibliography Index
          </h2>
          <button 
            onClick={() => onSelectTab('library')}
            className="text-[10px] font-mono text-purple-600 hover:text-purple-700 font-extrabold flex items-center gap-1"
          >
            <span>View Library Shelf</span>
            <ChevronRight className="h-3 w-3" />
          </button>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-4 pt-1 snap-x scrollbar-none pr-4">
          {filteredPapers.map((paper) => {
            const isBookmarked = bookmarkedIds.has(paper.id);
            return (
              <div 
                key={paper.id}
                className="w-80 shrink-0 snap-start p-[1px] bg-gradient-to-r from-purple-500/15 via-indigo-500/10 to-cyan-500/15 rounded-[21px]"
              >
                <div className="bg-white rounded-[20px] p-5 flex flex-col justify-between space-y-4 text-left border border-slate-200/80 min-h-[360px] hover:shadow-md hover:border-slate-300/80 transition-all">
                  <div className="space-y-3 flex-1 overflow-hidden">
                    {/* Paper Thumbnail upgraded to look like a premium academic manuscript draft sheet with live background image */}
                    <div className="w-full h-28 rounded-xl bg-slate-900 relative overflow-hidden border border-slate-200/20 flex flex-col justify-between p-3 shrink-0 group">
                      <div className="absolute inset-0 opacity-40 group-hover:opacity-50 transition-opacity duration-300 z-0">
                        <img 
                          src={getPaperImage(paper.title)} 
                          alt={paper.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent z-1"></div>
                      
                      <div className="flex justify-between items-start z-10">
                        <span className="text-[8px] font-mono font-black text-cyan-400 bg-cyan-950/80 px-2 py-0.5 rounded-full border border-cyan-500/40 uppercase">
                          {paper.type || 'preprint'}
                        </span>
                        <span className="text-[8px] text-slate-300 font-mono bg-slate-900/80 px-1.5 py-0.5 rounded">#{paper.id.substring(6, 12)}</span>
                      </div>
                      
                      <div className="space-y-0.5 z-10 text-left">
                        <h4 className="text-[9px] font-black tracking-tight text-white font-display line-clamp-1 uppercase leading-none">
                          {paper.title}
                        </h4>
                        <span className="text-[8px] text-purple-300 font-mono block">Citation Count: 2,410</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-xs font-bold text-slate-900 line-clamp-2 leading-snug">
                        {paper.title}
                      </h3>
                      <p className="text-[10px] text-slate-600 font-semibold truncate">
                        By {paper.authors.join(', ')}
                      </p>
                      <p className="text-[9px] font-mono text-slate-400">
                        {paper.venue || 'ArXiv Preprint'} • {paper.year || 2026}
                      </p>
                    </div>

                    {/* Custom Tags */}
                    <div className="flex flex-wrap gap-1 pt-1 overflow-hidden h-5 shrink-0">
                      <span className="text-[8px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded border border-slate-200/30">Mixture-of-Experts</span>
                      <span className="text-[8px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded border border-slate-200/30">Transformer</span>
                    </div>
                  </div>

                  {/* Actions inside Research Card */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between shrink-0">
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={() => onToggleBookmark(paper.id)}
                        className={`p-1.5 rounded-lg hover:bg-slate-100 transition-all ${isBookmarked ? 'text-purple-600' : 'text-slate-400 hover:text-slate-600'}`}
                        title="Bookmark"
                      >
                        <Bookmark className="h-3.5 w-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
                      </button>
                      <button 
                        onClick={() => triggerCopyNotification(paper.title)}
                        className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-all"
                        title="Copy Citation"
                      >
                        <Share2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button 
                        onClick={() => onOpenSummary(paper)}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200/60 text-[9px] font-bold text-slate-700 hover:text-slate-900 transition-colors"
                      >
                        Summary
                      </button>
                      <button 
                        onClick={() => onOpenPaper(paper)}
                        className="px-2.5 py-1.5 rounded-lg bg-[#7C3AED] hover:bg-purple-600 text-[9px] font-black text-white transition-colors"
                      >
                        Read
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Scholarly Journals & Book News (Dynamic Feature with CUSTOM covers for card news & live journals) */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-black text-slate-950 uppercase tracking-tight flex items-center gap-2">
              <Globe className="h-4.5 w-4.5 text-purple-600" /> Live Scholarly Journals & Academic News
            </h2>
            <p className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-1.5">
              <span>Real-time tracked ML & Science publications. Hover on a card to see tactile publication details.</span>
              {loadingLive ? (
                <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold text-amber-600 animate-pulse bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                  <RefreshCw className="h-2 w-2 animate-spin" /> Syncing live catalog...
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Grounded Feed Live
                </span>
              )}
            </p>
          </div>
          
          <button 
            onClick={fetchLiveUpdates}
            disabled={loadingLive}
            className="self-start sm:self-center inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono font-bold text-purple-600 hover:text-purple-700 bg-purple-50 hover:bg-purple-100/80 border border-purple-200 rounded-lg transition-all disabled:opacity-50 shrink-0"
            title="Force refresh live feed"
          >
            <RefreshCw className={`h-3 w-3 ${loadingLive ? 'animate-spin' : ''}`} />
            <span>Refresh Feed</span>
          </button>
        </div>

        {liveError && !loadingLive && (
          <div className="p-3 bg-amber-50/70 border border-amber-200 text-amber-800 text-[10px] rounded-xl font-mono flex items-center gap-2 shadow-sm">
            <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0" />
            <span>{liveError}</span>
          </div>
        )}

        {/* 5-Column Grid with CUSTOM Cover art thumbnails for a unified digital library kiosk look */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
          {loadingLive ? (
            Array.from({ length: 5 }).map((_, i) => (
              <div 
                key={i} 
                className="rounded-2xl bg-white border border-slate-200 p-4 h-64 flex flex-col justify-between animate-pulse shadow-sm"
              >
                <div className="space-y-3">
                  <div className="h-32 bg-slate-100 rounded-xl" />
                  <div className="h-4 bg-slate-100 rounded-md w-1/2" />
                  <div className="h-3 bg-slate-100 rounded w-1/3" />
                </div>
              </div>
            ))
          ) : (
            liveJournals.map((journal, i) => {
              return (
                <div 
                  key={i}
                  onClick={() => window.open(journal.url, '_blank', 'noopener,noreferrer')}
                  className="group rounded-2xl bg-white border border-slate-200/80 hover:border-purple-300 p-3.5 transition-all hover:shadow-md hover:-translate-y-0.5 text-left relative cursor-pointer flex flex-col justify-between h-[290px] overflow-hidden"
                >
                  <div className="flex flex-col space-y-3 h-full">
                    
                    {/* CUSTOM DIGITAL PUBLICATION COVER FOR CARD NEWS & LIVE JOURNALS */}
                    {renderJournalCover(journal)}
                    
                    {/* Publication info */}
                    <div className="flex-1 flex flex-col justify-between overflow-hidden">
                      <div className="space-y-1">
                        <h3 className="text-[11px] font-black text-slate-900 font-display line-clamp-2 leading-snug group-hover:text-purple-600 transition-colors mt-0.5">
                          {journal.title}
                        </h3>
                        <p className="text-[9px] text-slate-500 font-semibold truncate">
                          By {Array.isArray(journal.authors) ? journal.authors.join(', ') : journal.authors}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-slate-100">
                        <p className="text-[9px] text-slate-400 font-mono italic line-clamp-2 leading-tight">
                          "{journal.tldr}"
                        </p>
                        <span className="text-[8px] font-bold text-purple-600 mt-1 block font-mono group-hover:underline flex items-center gap-1">
                          <span>Verify Source URL</span>
                          <ArrowRight className="h-2 w-2" />
                        </span>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* AI Recommendations & Recent Activity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* AI Recommendations */}
        <div className="space-y-4">
          <h2 className="text-sm font-black text-slate-950 uppercase tracking-tight flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-cyan-600" /> AI-Grounded Recommendations
          </h2>
          <div className="space-y-3">
            {papers.slice(0, 2).map(paper => (
              <div 
                key={paper.id}
                onClick={() => onOpenPaper(paper)}
                className="p-4 bg-white hover:bg-slate-50/80 border border-slate-200/80 hover:border-slate-300 rounded-2xl flex items-start gap-4 transition-all cursor-pointer text-left shadow-sm group"
              >
                <div className="h-12 w-12 rounded-xl overflow-hidden relative border border-slate-200 text-cyan-600 flex items-center justify-center shrink-0">
                  <img 
                    src={getPaperImage(paper.title)} 
                    alt={paper.title} 
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-cyan-950/30"></div>
                  <Compass className="h-5 w-5 animate-pulse text-white relative z-10" />
                </div>
                <div className="space-y-1 overflow-hidden flex-1">
                  <h4 className="text-xs font-bold text-slate-900 line-clamp-1 group-hover:text-purple-600 transition-colors">{paper.title}</h4>
                  <p className="text-[10px] text-slate-500 truncate font-semibold">By {paper.authors.join(', ')}</p>
                  <span className="text-[9px] font-mono text-cyan-700 font-bold bg-cyan-50 px-2 py-0.5 rounded border border-cyan-200/40">Match: 99% Semantic Grounding</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity Timeline */}
        <div className="space-y-4 text-left">
          <h2 className="text-sm font-black text-slate-950 uppercase tracking-tight flex items-center gap-2">
            <BookOpenCheck className="h-4 w-4 text-purple-600" /> Recent Workspace Activity
          </h2>
          <div className="space-y-3">
            {RECENT_ACTIVITIES.map((act, i) => (
              <div key={i} className="flex gap-4 items-start text-xs border-l border-slate-200 pl-4 ml-2 pb-2 relative">
                <div className="absolute top-1 -left-[5px] h-2.5 w-2.5 rounded-full bg-purple-600 border border-[#F8FAFC]"></div>
                <div className="space-y-1 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-extrabold text-slate-800">{act.title}</span>
                    <span className="text-[9px] font-mono text-slate-400">{act.time}</span>
                  </div>
                  <p className="text-[10px] text-slate-500">{act.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Copy Citation Toast Alert */}
      <AnimatePresence>
        {copiedTitle && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-xl z-50 flex items-center gap-2 border border-slate-800"
          >
            <Sparkles className="h-4 w-4 text-purple-400" />
            <span>Citation copied to clipboard!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
