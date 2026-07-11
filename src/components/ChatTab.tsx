import React, { useState, useRef, useEffect } from 'react';
import { Project, ChatMessage } from '../types';
import { Send, User, Cpu, Sparkles, AlertCircle, FileText, Compass, Award, FlaskConical, HelpCircle, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface ChatTabProps {
  project: Project;
  onSendMessage: (message: string, agentId: string) => Promise<void>;
}

const AGENTS = [
  { id: 'planner', name: 'Research Planner', icon: FileText, desc: 'Maps methodologies, expands questions, and schedules target conferences.', color: 'text-blue-400' },
  { id: 'summarizer', name: 'Summarization Agent', icon: Sparkles, desc: 'Creates structured academic digests and extracts methodology metrics.', color: 'text-amber-400' },
  { id: 'recommender', name: 'Discovery Engine', icon: Compass, desc: 'Evaluates citation graphs and recommends adjacent literature.', color: 'text-purple-400' },
  { id: 'critic', name: 'Reviewer Critic', icon: AlertCircle, desc: 'Locates contradictions, logic errors, and baseline vulnerabilities.', color: 'text-rose-400' },
  { id: 'novelty', name: 'Novelty Analysis', icon: Cpu, desc: 'Computes novelty coefficients and directs project differentiation.', color: 'text-emerald-400' },
  { id: 'experimenter', name: 'Experiment Planner', icon: FlaskConical, desc: 'Drafts reproducible benchmark specs, training loops, and metric targets.', color: 'text-cyan-400' },
  { id: 'reviewer', name: 'Academic Peer Reviewer', icon: Award, desc: 'Performs formal, double-blind conference-grade peer evaluations.', color: 'text-indigo-400' }
];

export default function ChatTab({ project, onSendMessage }: ChatTabProps) {
  const [selectedAgent, setSelectedAgent] = useState('planner');
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [project.chats, loading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const query = input;
    setInput('');
    setLoading(true);

    try {
      await onSendMessage(query, selectedAgent);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getAgentColor = (id: string) => {
    return AGENTS.find(a => a.id === id)?.color || 'text-indigo-400';
  };

  return (
    <div className="flex-1 flex overflow-hidden h-full" id="chat-tab">
      {/* Agents Selection panel (Left column inside Chat tab) */}
      <div className="w-64 border-r border-slate-800 bg-slate-950 p-4 overflow-y-auto space-y-4 shrink-0 flex flex-col justify-between">
        <div className="space-y-4">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block px-1">
            Collaborating Agents
          </span>
          <div className="space-y-1">
            {AGENTS.map(agent => {
              const Icon = agent.icon;
              const isSelected = agent.id === selectedAgent;
              return (
                <button
                  key={agent.id}
                  onClick={() => setSelectedAgent(agent.id)}
                  className={`w-full p-2.5 rounded-lg text-left flex flex-col gap-1 transition-all border ${
                    isSelected
                      ? 'bg-slate-900 border-indigo-500/20 text-slate-100 shadow-md shadow-indigo-500/5'
                      : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon className={`h-4 w-4 ${agent.color}`} />
                    <span className="text-xs font-bold">{agent.name}</span>
                  </div>
                  <p className="text-[9px] text-slate-500 leading-relaxed font-sans mt-0.5">
                    {agent.desc}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
        <div className="text-[9px] font-mono text-slate-600 border-t border-slate-850 pt-3">
          Citations are automatically extracted from the active bibliography index.
        </div>
      </div>

      {/* Active Chat Interface (Right column) */}
      <div className="flex-1 flex flex-col justify-between bg-slate-900/10 overflow-hidden">
        {/* Chat History Viewport */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 min-h-0">
          {project.chats.map((msg, idx) => {
            const isUser = msg.role === 'user';
            const timestamp = new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

            return (
              <div
                key={msg.id || idx}
                className={`flex gap-3 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {/* Avatar */}
                <div className={`h-8 w-8 rounded-lg border flex items-center justify-center shrink-0 ${
                  isUser
                    ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400'
                    : 'bg-slate-950 border-slate-800 text-indigo-400'
                }`}>
                  {isUser ? <User className="h-4 w-4" /> : <Cpu className="h-4 w-4" />}
                </div>

                {/* Message Box */}
                <div className="space-y-1">
                  <div className={`rounded-xl p-4 border text-left space-y-2 ${
                    isUser
                      ? 'bg-slate-900/50 border-slate-800 text-slate-200'
                      : 'bg-slate-950 border-slate-850 text-slate-300'
                  }`}>
                    <div className="prose prose-invert max-w-none text-xs leading-relaxed font-sans space-y-1.5">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>

                    {/* Citations Footer */}
                    {msg.citations && msg.citations.length > 0 && (
                      <div className="pt-2 border-t border-slate-900/50 text-[9px] font-mono text-indigo-400 flex flex-col gap-1">
                        <span className="text-slate-500 uppercase tracking-widest font-bold">Grounding Citations:</span>
                        {msg.citations.map((cite, cIdx) => (
                          <span key={cIdx} className="hover:underline">📖 {cite}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className={`text-[9px] font-mono text-slate-600 px-1 ${isUser ? 'text-right' : ''}`}>
                    {timestamp}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Assistant Loading Response */}
          {loading && (
            <div className="flex gap-3 max-w-[80%] animate-pulse">
              <div className="h-8 w-8 rounded-lg bg-slate-950 border border-slate-800 text-indigo-400 flex items-center justify-center shrink-0">
                <Loader2 className="h-4 w-4 animate-spin" />
              </div>
              <div className="space-y-1.5 flex-1">
                <div className="bg-slate-950 border border-slate-850 rounded-xl p-4 text-xs text-slate-400 flex items-center gap-2">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-400" />
                  <span>Consulting Scholarly Network and Computing Response...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={chatBottomRef} />
        </div>

        {/* Chat Input Bar */}
        <form onSubmit={handleSend} className="p-4 border-t border-slate-800 bg-slate-950 shrink-0">
          <div className="relative flex items-center bg-slate-900 border border-slate-800 rounded-lg pr-1.5 pl-3.5 py-1">
            <input
              type="text"
              placeholder={`Instruct the ${AGENTS.find(a => a.id === selectedAgent)?.name}...`}
              value={input}
              onChange={e => setInput(e.target.value)}
              disabled={loading}
              className="flex-1 bg-transparent py-2 text-xs text-slate-100 placeholder-slate-600 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="p-2 bg-indigo-500 hover:bg-indigo-400 disabled:bg-slate-800 text-slate-950 disabled:text-slate-600 rounded transition-colors shrink-0"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="flex items-center justify-between px-1.5 mt-2">
            <p className="text-[9px] text-slate-500 font-mono">
              Model: Gemini-3.5-Flash
            </p>
            <p className="text-[9px] text-slate-500 font-mono">
              Workspace Context Loaded
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
