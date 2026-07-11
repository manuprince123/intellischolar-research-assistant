import React, { useState, useRef, useEffect } from 'react';
import { Project, ChatMessage } from '../types';
import { 
  Send, User, Cpu, Sparkles, Compass, Award, FlaskConical, AlertCircle, FileText, Loader2, ArrowRight
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from 'motion/react';

interface AIChatScreenProps {
  project: Project;
  onSendMessage: (message: string, agentId: string) => Promise<void>;
  loading: boolean;
}

const AGENTS = [
  { id: 'planner', name: 'Research Planner', icon: FileText, desc: 'Maps methodologies, expands questions, and schedules target conferences.', color: 'text-blue-600', bg: 'bg-blue-50' },
  { id: 'summarizer', name: 'Summarizer Agent', icon: Sparkles, desc: 'Creates structured academic digests and extracts methodology metrics.', color: 'text-amber-600', bg: 'bg-amber-50' },
  { id: 'critic', name: 'Reviewer Critic', icon: AlertCircle, desc: 'Locates contradictions, logic errors, and baseline vulnerabilities.', color: 'text-rose-600', bg: 'bg-rose-50' },
  { id: 'experimenter', name: 'Experiment Planner', icon: FlaskConical, desc: 'Drafts reproducible benchmark specs, training loops, and metric targets.', color: 'text-cyan-600', bg: 'bg-cyan-50' }
];

export default function AIChatScreen({
  project,
  onSendMessage,
  loading
}: AIChatScreenProps) {
  const [selectedAgent, setSelectedAgent] = useState('planner');
  const [input, setInput] = useState('');
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Suggested Prompts
  const SUGGESTED_PROMPTS = [
    'Explain this paper in plain English',
    'Summarize Key Contributions',
    'Compare papers methodology',
    'Generate comprehensive literature review',
    'Find major research gaps'
  ];

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [project.chats, loading]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;
    setInput('');
    try {
      await onSendMessage(textToSend, selectedAgent);
    } catch (err) {
      console.error(err);
    }
  };

  const activeAgentName = AGENTS.find(a => a.id === selectedAgent)?.name || 'AI Specialist';

  return (
    <div className="flex-1 flex overflow-hidden h-full relative" id="ai-chat-screen-container">
      
      {/* Floating AI Assistant pulsing orb (interactive!) */}
      <div className="absolute top-4 right-4 z-10 flex items-center gap-2 pointer-events-none">
        <span className="text-[9px] font-mono font-bold bg-[#06B6D4]/10 text-cyan-700 border border-[#06B6D4]/20 px-2 py-0.5 rounded-full uppercase">
          {activeAgentName} Online
        </span>
        <div className="relative h-6 w-6">
          <div className="absolute inset-0 bg-[#06B6D4] rounded-full animate-ping opacity-25"></div>
          <div className="h-6 w-6 rounded-full bg-gradient-to-tr from-[#7C3AED] to-[#06B6D4] flex items-center justify-center border border-white/20 shadow-lg shadow-purple-500/20">
            <Cpu className="h-3.5 w-3.5 text-white animate-pulse" />
          </div>
        </div>
      </div>

      {/* Agents Selector Side rail (Left column inside Chat screen) */}
      <div className="w-56 border-r border-slate-200 bg-slate-50 p-4 overflow-y-auto space-y-4 shrink-0 flex flex-col justify-between text-left hidden md:flex">
        <div className="space-y-4">
          <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block px-1">
            Co-agents on call
          </span>
          <div className="space-y-1.5">
            {AGENTS.map(agent => {
              const Icon = agent.icon;
              const isSelected = agent.id === selectedAgent;
              return (
                <button
                   key={agent.id}
                   onClick={() => setSelectedAgent(agent.id)}
                   className={`w-full p-3 rounded-xl text-left flex flex-col gap-1 transition-all border ${
                     isSelected
                       ? 'bg-white border-slate-200 text-slate-800 shadow-sm'
                       : 'border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                   }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className={`h-3.5 w-3.5 ${agent.color}`} />
                    <span className="text-xs font-bold font-sans">{agent.name}</span>
                  </div>
                  <p className="text-[9px] text-slate-500 leading-normal font-sans">
                    {agent.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
        <div className="text-[9px] font-mono text-slate-400 border-t border-slate-200 pt-3">
          Verbatim bibliography index loaded for RAG alignment.
        </div>
      </div>

      {/* Main chat view (Right column) */}
      <div className="flex-1 flex flex-col justify-between overflow-hidden bg-white relative">
        
        {/* Chat History scroll panel */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 min-h-0 pb-56">
          
          {/* Welcome Message from assistant if chat is empty */}
          {project.chats.length === 0 && (
            <div className="p-5 bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-100 text-left max-w-md space-y-3 rounded-2xl shadow-sm">
              <Sparkles className="h-5 w-5 text-purple-600" />
              <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-display">Multi-agent Synthesis Studio</h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Greetings, Alex. I am your specialized **{activeAgentName}**. Select any co-agent from the sidebar, or send a quick prompt below to map coordinates, locate logic leaks, or synthesis experiment steps.
              </p>
            </div>
          )}

          {project.chats.map((msg, idx) => {
            const isUser = msg.role === 'user';
            const timestamp = new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            return (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={msg.id || idx}
                className={`flex gap-3 max-w-[85%] text-left ${isUser ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {/* Avatar */}
                <div className={`h-8 w-8 rounded-xl border flex items-center justify-center shrink-0 ${isUser ? 'bg-purple-100 border-purple-200 text-purple-600' : 'bg-slate-100 border-slate-200 text-slate-700'}`}>
                  {isUser ? <User className="h-4 w-4" /> : <Cpu className="h-4 w-4" />}
                </div>

                {/* Glass Bubble Message content */}
                <div className="space-y-1 max-w-full">
                  <div className={`p-4 rounded-2xl border text-left space-y-2.5 ${isUser ? 'bg-[#7C3AED] border-transparent text-white' : 'bg-slate-50 border-slate-200 text-slate-800'}`}>
                    <div className="prose max-w-none text-xs leading-relaxed font-sans space-y-2">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>

                    {/* Citations block */}
                    {msg.citations && msg.citations.length > 0 && (
                      <div className="pt-2 border-t border-slate-200 text-[9px] font-mono text-purple-600 flex flex-col gap-1">
                        <span className="text-slate-500 uppercase tracking-widest font-black">Grounding Citations:</span>
                        {msg.citations.map((cite, cIdx) => (
                          <span key={cIdx} className="hover:underline">📖 {cite}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className={`text-[9px] font-mono text-slate-400 px-1 ${isUser ? 'text-right' : ''}`}>
                    {timestamp}
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Loading bubble */}
          {loading && (
            <div className="flex gap-3 max-w-[80%] text-left animate-pulse">
              <div className="h-8 w-8 rounded-xl bg-slate-100 border border-slate-200 text-purple-600 flex items-center justify-center shrink-0">
                <Loader2 className="h-4 w-4 animate-spin" />
              </div>
              <div className="space-y-1.5 flex-1">
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs text-slate-500 flex items-center gap-2">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-purple-600" />
                  <span>Invoking {activeAgentName} and parsing database indices...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={chatBottomRef} />
        </div>

        {/* Suggested Prompts panel (Scrolls horizontally above input bar) */}
        <div className="absolute bottom-[164px] inset-x-0 px-4 py-2 flex gap-2 overflow-x-auto scrollbar-none z-10 bg-gradient-to-t from-white via-white/85 to-transparent">
          {SUGGESTED_PROMPTS.map((prompt, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleSend(prompt)}
              className="px-3.5 py-1.5 rounded-full bg-slate-50 hover:bg-purple-50 border border-slate-200 hover:border-purple-200 text-[10px] font-bold text-slate-600 hover:text-purple-600 transition-all shrink-0 shadow-sm"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Chat Input Bar fixed at bottom */}
        <div className="absolute bottom-24 inset-x-0 p-4 border-t border-slate-200 bg-white/95 backdrop-blur-md z-10 shrink-0">
          <div className="relative flex items-center bg-slate-50 border border-slate-200 rounded-xl pr-1.5 pl-4 py-1.5">
            <input 
              type="text"
              placeholder={`Instruct the ${activeAgentName}...`}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend(input)}
              disabled={loading}
              className="flex-1 bg-transparent py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-0"
            />
            <button 
              onClick={() => handleSend(input)}
              disabled={loading || !input.trim()}
              className="p-2.5 bg-[#7C3AED] hover:bg-purple-600 disabled:bg-slate-200 text-white disabled:text-slate-400 rounded-lg transition-colors shrink-0 shadow-sm"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
