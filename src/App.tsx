import React, { useState, useEffect } from 'react';
import { Project, Paper, ChatMessage } from './types';
import { 
  Home, BookOpen, Search, Sparkles, MessageSquare, User, 
  GitBranch, Award, BarChart3, Bell, Check, Loader2, Plus, 
  RefreshCw, X, AlertCircle, LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Import our modular subcomponents
import HomeScreen from './components/HomeScreen';
import PaperDetailsDrawer from './components/PaperDetailsDrawer';
import AISummaryScreen from './components/AISummaryScreen';
import SearchScreen from './components/SearchScreen';
import AIChatScreen from './components/AIChatScreen';
import KnowledgeGraphScreen from './components/KnowledgeGraphScreen';
import ComparisonScreen from './components/ComparisonScreen';
import AnalyticsScreen from './components/AnalyticsScreen';
import NotificationPanel from './components/NotificationPanel';
import ProfileScreen from './components/ProfileScreen';
import LoginScreen from './components/LoginScreen';

const PRESET_PAPERS: Paper[] = [
  {
    id: 'paper_deepseek_v3',
    title: 'DeepSeek-V3 Technical Report',
    authors: ['DeepSeek-AI Team', 'W. Liang', 'B. Liu'],
    venue: 'ArXiv Preprint',
    year: 2024,
    abstract: 'We present DeepSeek-V3, a strong Mixture-of-Experts (MoE) language model with 671B total parameters, of which 37B are active per token. DeepSeek-V3 adopts Multi-head Latent Attention (MLA) for efficient cache allocation, and DeepSeekMoE architecture for sparse computation. We also introduce auxiliary-loss-free load balancing and multi-token prediction training objectives.',
    type: 'preprint',
    tldr: 'DeepSeek-V3 introduces MLA and loss-free sparse MoE training to achieve state-of-the-art LLM performance with unmatched inference efficiency.',
    analysis: {
      tldr: 'Highly optimized 671B MoE architecture utilizing Multi-head Latent Attention and DualPipe pipeline parallelism.',
      detailedSummary: 'DeepSeek-V3 represents a monumental efficiency leap in large scale LLM training. By implementing Multi-head Latent Attention (MLA), the model reduces key-value (KV) cache size during inference to a fraction of standard models, allowing massive batch sizes. The sparse Mixture-of-Experts configuration activates only 37B parameters per token, maximizing computing efficiency.',
      technicalSummary: 'Uses 671B total parameters with a Routing Network that allocates tokens to 16 shared experts and 64 routed experts. Incorporates DualPipe parallelism, achieving near-zero bubble overhead in pipeline parallel training. Implements Multi-Token Prediction (MTP) with 2 sequential prediction heads.',
      contradictions: 'While auxiliary-loss-free routing guarantees load balancing, it relies heavily on fine-tuned bias adjustments which could degrade routing diversity in highly specialized downstream domains.',
      gaps: 'Inference latency profiles for extremely long contexts (>128k) remain heavily dependent on custom hardware interconnects, with standard PCIe platforms showing communication bottlenecks.',
      noveltyScore: 98,
      experimentPlan: 'Compare MLA cache constraints against standard Grouped-Query Attention (GQA) across sequence lengths of 8k to 64k. Benchmark token generation throughput under various expert capacity factors.',
      reviewComments: 'Strengths: Absolute breakthrough in cost-to-performance efficiency. Weaknesses: Extremely complex training framework with hardware-dependent optimization loops.'
    }
  },
  {
    id: 'paper_attention_all',
    title: 'Attention Is All You Need',
    authors: ['A. Vaswani', 'N. Shazeer', 'N. Parmar', 'J. Uszkoreit', 'L. Jones'],
    venue: 'NeurIPS',
    year: 2017,
    abstract: 'The dominant sequence transduction models are based on complex recurrent or convolutional neural networks in an encoder-decoder configuration. We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely.',
    type: 'peer-reviewed',
    tldr: 'The foundational Transformer paper introducing self-attention mechanisms, replacing recurrent networks for sequence transduction.',
    analysis: {
      tldr: 'Foundational paper introducing self-attention to eliminate recurrent computations.',
      detailedSummary: 'This paper introduces the Transformer, the first sequence transduction model relying entirely on self-attention to compute representations of its input and output without using sequence-aligned RNNs or convolution. It achieves superior translation quality, is more parallelizable, and requires significantly less time to train.',
      technicalSummary: 'Introduces Scaled Dot-Product Attention: Attention(Q, K, V) = softmax(QK^T / sqrt(d_k))V, and Multi-Head Attention, allowing the model to jointly attend to information from different representation subspaces at different positions.',
      contradictions: 'Directly contradicts contemporary assumptions that sequential recurrence is necessary for maintaining semantic long-range coherence in natural language.',
      gaps: 'The quadratic complexity O(N^2) with respect to sequence length limits native scaling to very long context windows, left as an open area for future linear-attention investigations.',
      noveltyScore: 100,
      experimentPlan: 'Benchmark translation performance on WMT-2014 English-to-German task comparing recurrence-based LSTM models against the multi-head self-attention block.',
      reviewComments: 'Strengths: Shifted the entire NLP paradigm. Weaknesses: Computational scaling is quadratic with context length.'
    }
  },
  {
    id: 'paper_lora_adapt',
    title: 'LoRA: Low-Rank Adaptation of Large Language Models',
    authors: ['E. Hu', 'Y. Shen', 'P. Wallis', 'Z. Allen-Zhu', 'Y. Li'],
    venue: 'ICLR',
    year: 2022,
    abstract: 'We propose Low-Rank Adaptation, or LoRA, which freezes the pre-trained model weights and injects trainable rank decomposition matrices into each layer of the Transformer architecture, greatly reducing the number of trainable parameters for downstream tasks.',
    type: 'peer-reviewed',
    tldr: 'Low-Rank Adaptation reduces parameter fine-tuning footprints by injecting small rank decomposition matrices into layers.',
    analysis: {
      tldr: 'Injects trainable rank-decomposition matrices into frozen Transformer layers to democratize LLM fine-tuning.',
      detailedSummary: 'LoRA proposes to freeze the pre-trained model weights and inject trainable rank decomposition matrices into each layer of the Transformer architecture. For GPT-3 175B, LoRA reduces the number of trainable parameters by 10,000 times and GPU memory requirements by 3 times while performing on-par or better than full fine-tuning.',
      technicalSummary: 'Parameter update delta W is represented as B * A, where B is d x r and A is r x k, with rank r << min(d, k). During training, pre-trained W_0 is frozen, and only A and B are updated. Scaled by alpha / r.',
      contradictions: 'Challenges the prevailing fine-tuning paradigm which assumed updating all model parameters was essential for maintaining high adaptation capacity.',
      gaps: 'Determining the optimal rank r for non-text modal tasks (e.g., vision, audio) remains semi-heuristic, requiring exhaustive grid searches.',
      noveltyScore: 92,
      experimentPlan: 'Evaluate GLUE benchmarks across multiple ranks r in [2, 4, 8, 16, 32] on RoBERTa-large to analyze parameter efficiency against model performance.',
      reviewComments: 'Strengths: Unbelievably practical, widely adopted. Weaknesses: May introduce slight latency during combined inference if weights are not pre-merged.'
    }
  }
];

export default function App() {
  const [user, setUser] = useState<string | null>(() => {
    return localStorage.getItem('intellischolar_user');
  });

  const handleLoginSuccess = (email: string) => {
    localStorage.setItem('intellischolar_user', email);
    setUser(email);
  };

  const handleLogout = () => {
    localStorage.removeItem('intellischolar_user');
    setUser(null);
  };

  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>('home');
  const [loading, setLoading] = useState(true);
  const [chatLoading, setChatLoading] = useState(false);

  // Floating Overlays & States
  const [selectedPaperForDetails, setSelectedPaperForDetails] = useState<Paper | null>(null);
  const [selectedSummaryPaper, setSelectedSummaryPaper] = useState<Paper | null>(null);
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set(['paper_deepseek_v3']));
  
  // Real-time dismissable notifications list
  const [notifications, setNotifications] = useState<any[]>([
    { id: 'not_1', title: 'Preprint Ingested', desc: 'Successfully mapped DeepSeek-V3 parameters to ontology tree.', time: '10 min ago', unread: true, type: 'success' },
    { id: 'not_2', title: 'RAG Index Updated', desc: 'Sourced 2,410 citations for Attention Is All You Need.', time: '1 hour ago', unread: true, type: 'info' },
    { id: 'not_3', title: 'Multi-Agent Summary ready', desc: 'Planner completed the literature review comparative draft.', time: '4 hours ago', unread: false, type: 'success' }
  ]);

  // Fetch all research workspaces on mount
  const fetchProjects = async (selectId?: string) => {
    try {
      const res = await fetch('/api/projects');
      if (res.ok) {
        const data = await res.json();
        setProjects(data);
        if (data.length > 0) {
          const targetId = selectId || activeProjectId || data[0].id;
          setActiveProjectId(targetId);
        } else {
          // Auto create a default project if none exists so user always has active playground
          const createRes = await fetch('/api/projects', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: 'Academic AI Playground', description: 'Premium synthesis dashboard workspace.' })
          });
          if (createRes.ok) {
            const newProj = await createRes.json();
            setProjects([newProj]);
            setActiveProjectId(newProj.id);
          }
        }
      }
    } catch (err) {
      console.error('Error fetching workspaces:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const activeProject = projects.find(p => p.id === activeProjectId) || null;

  // Persist project changes on backend database
  const updateProjectOnBackend = async (updated: Project) => {
    try {
      const res = await fetch(`/api/projects/${updated.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
      if (res.ok) {
        setProjects(prev => prev.map(p => p.id === updated.id ? updated : p));
      }
    } catch (err) {
      console.error('Error synchronizing database:', err);
    }
  };

  // Synchronize paper bookmarks
  const handleToggleBookmark = (paperId: string) => {
    setBookmarkedIds(prev => {
      const next = new Set(prev);
      if (next.has(paperId)) {
        next.delete(paperId);
      } else {
        next.add(paperId);
      }
      return next;
    });
  };

  // Add paper to bibliography workspace
  const handleAddPaper = async (newPaperData: Omit<Paper, 'id'>) => {
    if (!activeProject) return;

    const newPaper: Paper = {
      ...newPaperData,
      id: 'paper_' + Math.random().toString(36).substring(2, 11)
    };

    const updatedProj: Project = {
      ...activeProject,
      papers: [...activeProject.papers, newPaper]
    };

    await updateProjectOnBackend(updatedProj);
    // Open newly saved paper summary instantly
    setSelectedSummaryPaper(newPaper);
    setActiveTab('summary');
  };

  // Remove paper from workspace
  const handleRemovePaper = async (paperId: string) => {
    if (!activeProject) return;
    const updatedProj: Project = {
      ...activeProject,
      papers: activeProject.papers.filter(p => p.id !== paperId)
    };
    await updateProjectOnBackend(updatedProj);
  };

  // Grounded Brainstorm chat message dispatch
  const handleSendMessage = async (content: string, agentId: string) => {
    if (!activeProject) return;

    const userMsg: ChatMessage = {
      id: 'msg_' + Math.random().toString(36).substring(2, 11),
      role: 'user',
      content,
      timestamp: new Date().toISOString()
    };

    const nextChats = [...activeProject.chats, userMsg];

    setProjects(prev => prev.map(p => p.id === activeProject.id ? { ...p, chats: nextChats } : p));
    setChatLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextChats,
          papers: activeProject.papers.length > 0 ? activeProject.papers : PRESET_PAPERS,
          agentId,
          idea: activeProject.idea || ''
        })
      });

      if (!res.ok) {
        throw new Error('Brainstorming request timed out.');
      }

      const replyData = await res.json();

      const assistantMsg: ChatMessage = {
        id: 'msg_' + Math.random().toString(36).substring(2, 11),
        role: 'assistant',
        content: replyData.content,
        timestamp: new Date().toISOString(),
        citations: replyData.citations || []
      };

      const finalChats = [...nextChats, assistantMsg];

      const updatedProj: Project = {
        ...activeProject,
        chats: finalChats
      };

      await updateProjectOnBackend(updatedProj);
    } catch (err) {
      console.error('Brainstorming error:', err);
      const errorMsg: ChatMessage = {
        id: 'msg_' + Math.random().toString(36).substring(2, 11),
        role: 'assistant',
        content: `⚠️ **Multi-Agent Connection Timeout**: Unable to finalize brainstorming pipeline with active agent. Please review connection or retry.`,
        timestamp: new Date().toISOString()
      };
      const errorChats = [...nextChats, errorMsg];
      await updateProjectOnBackend({ ...activeProject, chats: errorChats });
    } finally {
      setChatLoading(false);
    }
  };

  // Notification dismissers
  const handleDismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleClearAllNotifications = () => {
    setNotifications([]);
  };

  const unreadNotificationsCount = notifications.filter(n => n.unread).length;

  // Aggregate active papers list: uses project bibliography, or falls back to standard preset preprints
  const activePapersList = activeProject && activeProject.papers.length > 0 
    ? activeProject.papers 
    : PRESET_PAPERS;

  // Active Summary selection fallback
  const currentSummaryPaper = selectedSummaryPaper || activePapersList[0] || null;

  if (!user) {
    return <LoginScreen onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="h-dvh max-h-dvh bg-[#F8FAFC] text-slate-800 flex flex-col font-sans selection:bg-purple-100 selection:text-purple-900 overflow-hidden relative" id="applet-main-container">
      
      {/* Background radial overlays for premium aesthetics */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-200/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-200/35 rounded-full blur-3xl pointer-events-none"></div>
 
      {/* Main viewport area */}
      <div className="flex-1 flex flex-col overflow-hidden w-full max-w-7xl mx-auto relative z-10">
        
        {/* Top Header Panel (Glow glassmorphism) */}
        <header className="p-4 border-b border-slate-200/80 flex items-center justify-between shrink-0 bg-white/70 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-[#7C3AED] via-[#4F46E5] to-[#06B6D4] flex items-center justify-center p-0.5 shadow-lg shadow-purple-500/10">
              <div className="h-full w-full rounded-[10px] bg-white flex items-center justify-center">
                <Sparkles className="h-4.5 w-4.5 text-purple-600 animate-spin-slow" />
              </div>
            </div>
            <div>
              <span className="text-[9px] font-mono tracking-widest text-purple-600 font-black uppercase">Discover • Analyze • Verify • Innovate</span>
              <h1 className="text-base font-black text-slate-900 font-display tracking-tight leading-none uppercase mt-0.5">
                IntelliScholar AI <span className="text-[9px] font-mono font-bold text-slate-400 lowercase tracking-normal bg-slate-100 px-1.5 py-0.5 rounded-md ml-1 border border-slate-200">v1.2</span>
              </h1>
            </div>
          </div>
 
          <div className="flex items-center gap-2">
            {/* Notification Badge floating trigger */}
            <button 
              onClick={() => setActiveTab('notifications')}
              className="p-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 transition-all relative shrink-0 shadow-sm"
              title="Notifications"
            >
              <Bell className="h-4.5 w-4.5" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white rounded-full text-[8px] font-bold flex items-center justify-center border border-[#F8FAFC] animate-bounce">
                  {unreadNotificationsCount}
                </span>
              )}
            </button>
            <span className="text-xs font-mono font-bold text-slate-500 hidden sm:inline bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1 shadow-sm uppercase">
              {user.split('@')[0]}@INTELLISCHOLAR
            </span>
            <button 
              onClick={handleLogout}
              className="p-2 rounded-xl bg-rose-50 border border-rose-100 text-rose-600 hover:bg-rose-100 hover:text-rose-700 transition-all shadow-sm flex items-center gap-1 cursor-pointer"
              title="Log Out"
            >
              <LogOut className="h-4 w-4" />
              <span className="text-[10px] font-bold hidden md:inline">Exit</span>
            </button>
          </div>
        </header>

        {/* View Switcher based on Active Tab */}
        <main className="flex-1 overflow-hidden relative">
          <AnimatePresence mode="wait">
            {activeTab === 'home' && (
              <HomeScreen 
                papers={activePapersList}
                onSelectTab={setActiveTab}
                onOpenPaper={(p) => setSelectedPaperForDetails(p)}
                onOpenSummary={(p) => { setSelectedSummaryPaper(p); setActiveTab('summary'); }}
                bookmarkedIds={bookmarkedIds}
                onToggleBookmark={handleToggleBookmark}
                onOpenSimilar={(p) => setSelectedPaperForDetails(p)}
                unreadNotificationsCount={unreadNotificationsCount}
              />
            )}

            {activeTab === 'library' && (
              <div className="flex-1 overflow-y-auto h-full p-6 text-left space-y-6 pb-32">
                <div>
                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-purple-600 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
                    Active Bibliography Index
                  </span>
                  <h1 className="text-xl font-black text-slate-900 mt-1 uppercase font-display tracking-tight">
                    Library Workspace
                  </h1>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    Browse all cataloged papers, trigger multi-agent analyses, and compile reports.
                  </p>
                </div>

                {activePapersList.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-500 bg-white border border-slate-200 rounded-2xl shadow-sm">
                    No documents saved. Use the global search index to add recent machine learning preprints.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {activePapersList.map(paper => (
                      <div 
                        key={paper.id}
                        className="p-5 bg-white border border-slate-200/80 hover:border-purple-300 rounded-3xl flex flex-col justify-between gap-4 text-left transition-all shadow-sm hover:shadow-md"
                      >
                        <div className="space-y-2">
                          <span className="text-[9px] font-mono text-cyan-600 font-bold uppercase tracking-wider block">{paper.type || 'Research'}</span>
                          <h3 className="text-xs font-black text-slate-900 leading-snug font-display">{paper.title}</h3>
                          <p className="text-[10px] text-slate-500 font-semibold truncate">By {paper.authors.join(', ')}</p>
                        </div>
                        <div className="flex gap-2 justify-end pt-2 border-t border-slate-100">
                          <button 
                            onClick={() => handleRemovePaper(paper.id)}
                            className="px-2.5 py-1.5 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600 text-[10px] font-bold transition-all"
                          >
                            Remove
                          </button>
                          <button 
                            onClick={() => { setSelectedSummaryPaper(paper); setActiveTab('summary'); }}
                            className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-800 text-[10px] font-bold transition-all"
                          >
                            AI Summary
                          </button>
                          <button 
                            onClick={() => setSelectedPaperForDetails(paper)}
                            className="px-3 py-1.5 rounded-lg bg-[#7C3AED] hover:bg-purple-600 text-white text-[10px] font-bold transition-all"
                          >
                            Read Full Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'search' && activeProject && (
              <SearchScreen 
                project={activeProject}
                onAddPaper={handleAddPaper}
              />
            )}

            {activeTab === 'summary' && (
              <AISummaryScreen 
                selectedPaper={currentSummaryPaper}
                onSelectTab={setActiveTab}
                onSavePaper={handleAddPaper}
                onOpenPaper={(p) => setSelectedPaperForDetails(p)}
              />
            )}

            {activeTab === 'chat' && activeProject && (
              <AIChatScreen 
                project={activeProject}
                onSendMessage={handleSendMessage}
                loading={chatLoading}
              />
            )}

            {activeTab === 'profile' && (
              <ProfileScreen 
                papers={activePapersList}
                bookmarkedIds={bookmarkedIds}
                onSelectTab={setActiveTab}
                onOpenPaper={(p) => setSelectedPaperForDetails(p)}
              />
            )}

            {activeTab === 'graph' && activeProject && (
              <KnowledgeGraphScreen project={activeProject} />
            )}

            {activeTab === 'compare' && (
              <ComparisonScreen 
                papers={activePapersList}
                onOpenPaper={(p) => setSelectedPaperForDetails(p)}
              />
            )}

            {activeTab === 'analytics' && (
              <AnalyticsScreen />
            )}

            {activeTab === 'notifications' && (
              <NotificationPanel 
                notifications={notifications}
                onDismiss={handleDismissNotification}
                onClearAll={handleClearAllNotifications}
                onClose={() => setActiveTab('home')}
              />
            )}
          </AnimatePresence>
        </main>

        {/* Floating Bottom Navigation Bar (The requested core feature!) */}
        <nav className="fixed bottom-6 inset-x-4 max-w-xl mx-auto z-40 bg-white/90 backdrop-blur-lg border border-slate-200/80 rounded-full p-2 flex items-center justify-around shadow-xl shadow-slate-300/40">
          {/* Home */}
          <button 
            onClick={() => setActiveTab('home')}
            className={`flex flex-col items-center gap-1 p-2 rounded-full transition-all text-xs font-semibold ${activeTab === 'home' ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white px-4.5 py-2.5 shadow-lg shadow-purple-500/20 animate-pulse-glow' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <Home className="h-4.5 w-4.5 shrink-0" />
            <span className={activeTab === 'home' ? 'text-[9px] uppercase font-mono font-black tracking-wider' : 'hidden'}>Home</span>
          </button>

          {/* Library */}
          <button 
            onClick={() => setActiveTab('library')}
            className={`flex flex-col items-center gap-1 p-2 rounded-full transition-all text-xs font-semibold ${activeTab === 'library' ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white px-4.5 py-2.5 shadow-lg shadow-purple-500/20 animate-pulse-glow' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <BookOpen className="h-4.5 w-4.5 shrink-0" />
            <span className={activeTab === 'library' ? 'text-[9px] uppercase font-mono font-black tracking-wider' : 'hidden'}>Library</span>
          </button>

          {/* Search */}
          <button 
            onClick={() => setActiveTab('search')}
            className={`flex flex-col items-center gap-1 p-2 rounded-full transition-all text-xs font-semibold ${activeTab === 'search' ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white px-4.5 py-2.5 shadow-lg shadow-purple-500/20 animate-pulse-glow' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <Search className="h-4.5 w-4.5 shrink-0" />
            <span className={activeTab === 'search' ? 'text-[9px] uppercase font-mono font-black tracking-wider' : 'hidden'}>Search</span>
          </button>

          {/* AI Summary */}
          <button 
            onClick={() => setActiveTab('summary')}
            className={`flex flex-col items-center gap-1 p-2 rounded-full transition-all text-xs font-semibold ${activeTab === 'summary' ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white px-4.5 py-2.5 shadow-lg shadow-purple-500/20 animate-pulse-glow' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <Sparkles className="h-4.5 w-4.5 shrink-0 animate-pulse-glow" />
            <span className={activeTab === 'summary' ? 'text-[9px] uppercase font-mono font-black tracking-wider' : 'hidden'}>Summary</span>
          </button>

          {/* AI Chat */}
          <button 
            onClick={() => setActiveTab('chat')}
            className={`flex flex-col items-center gap-1 p-2 rounded-full transition-all text-xs font-semibold ${activeTab === 'chat' ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white px-4.5 py-2.5 shadow-lg shadow-purple-500/20 animate-pulse-glow' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <MessageSquare className="h-4.5 w-4.5 shrink-0" />
            <span className={activeTab === 'chat' ? 'text-[9px] uppercase font-mono font-black tracking-wider' : 'hidden'}>Chat</span>
          </button>

          {/* Profile */}
          <button 
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center gap-1 p-2 rounded-full transition-all text-xs font-semibold ${activeTab === 'profile' ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white px-4.5 py-2.5 shadow-lg shadow-purple-500/20 animate-pulse-glow' : 'text-slate-500 hover:text-slate-800'}`}
          >
            <User className="h-4.5 w-4.5 shrink-0" />
            <span className={activeTab === 'profile' ? 'text-[9px] uppercase font-mono font-black tracking-wider' : 'hidden'}>Profile</span>
          </button>
        </nav>

        {/* Paper Details sticky overlay modal (drawer) */}
        <AnimatePresence>
          {selectedPaperForDetails && (
            <PaperDetailsDrawer 
              paper={selectedPaperForDetails}
              onClose={() => setSelectedPaperForDetails(null)}
              onOpenSummary={(p) => { setSelectedSummaryPaper(p); setActiveTab('summary'); }}
              onOpenCompare={(p1, p2) => { setSelectedSummaryPaper(p1); setActiveTab('compare'); }}
              onOpenChat={(p) => { setActiveTab('chat'); }}
              isBookmarked={bookmarkedIds.has(selectedPaperForDetails.id)}
              onToggleBookmark={handleToggleBookmark}
              onSavePaper={handleAddPaper}
            />
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
