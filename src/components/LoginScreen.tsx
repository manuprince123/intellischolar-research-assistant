import React, { useState } from 'react';
import { 
  Sparkles, Mail, Lock, LogIn, UserPlus, ArrowRight, BookOpen, 
  Search, MessageSquare, ShieldCheck, Cpu, Database, Eye, EyeOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LoginScreenProps {
  onLoginSuccess: (userEmail: string) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [isLanding, setIsLanding] = useState(true);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Quick helper to read registered users or default accounts from localStorage
  const getStoredUsers = (): Record<string, string> => {
    try {
      const stored = localStorage.getItem('intellischolar_users');
      return stored ? JSON.parse(stored) : { 'alex@studio': 'alex123', 'manuprince8088@gmail.com': 'password' };
    } catch {
      return { 'alex@studio': 'alex123' };
    }
  };

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email) {
      setError('Please provide a valid email address.');
      return;
    }
    if (!password || password.length < 4) {
      setError('Password must be at least 4 characters long.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const users = getStoredUsers();

      if (isSignUp) {
        if (users[email.toLowerCase()]) {
          setError('An account with this email already exists.');
          setLoading(false);
          return;
        }

        // Register new user
        const updatedUsers = { ...users, [email.toLowerCase()]: password };
        localStorage.setItem('intellischolar_users', JSON.stringify(updatedUsers));
        
        // Auto sign-in
        onLoginSuccess(email.toLowerCase());
      } else {
        // Sign in verification
        const savedPassword = users[email.toLowerCase()];
        if (savedPassword && savedPassword === password) {
          onLoginSuccess(email.toLowerCase());
        } else if (email.toLowerCase() === 'alex@studio' && password === 'alex123') {
          onLoginSuccess(email.toLowerCase());
        } else {
          setError('Invalid email or password combination. Try alex@studio with password alex123');
        }
      }
      setLoading(false);
    }, 1200);
  };

  const handleDemoAccess = () => {
    setLoading(true);
    setTimeout(() => {
      onLoginSuccess('alex@studio');
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-dvh h-dvh w-full bg-[#050212] text-white flex flex-col font-sans selection:bg-purple-500/30 selection:text-white overflow-hidden relative" id="login-viewport">
      {/* Dynamic Animated Atmospheric Background Overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1920&q=80"
          alt="Cosmic Data Grid"
          className="w-full h-full object-cover opacity-20 scale-100 mix-blend-screen"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B081E]/40 via-[#060410]/60 to-[#020108]/85"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none animate-pulse-glow"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '1.5s' }}></div>
      </div>

      {/* Main Container */}
      <div className="flex-1 flex flex-col overflow-hidden w-full max-w-7xl mx-auto relative z-10 px-4">
        
        {/* Header - Transparent Glassmorphism Navbar */}
        <header className="py-4 md:py-5 flex items-center justify-between shrink-0 bg-transparent border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-[#7C3AED] via-[#4F46E5] to-[#06B6D4] flex items-center justify-center p-0.5 shadow-md">
              <div className="h-full w-full rounded-[10px] bg-slate-950 flex items-center justify-center">
                <Sparkles className="h-4.5 w-4.5 text-cyan-400 animate-spin-slow" />
              </div>
            </div>
            <div>
              <span className="text-[9px] font-mono tracking-widest text-purple-400 font-black uppercase">IntelliScholar AI</span>
              <h1 className="text-sm font-black text-white font-display tracking-tight leading-none uppercase">
                Enterprise Dashboard
              </h1>
            </div>
          </div>

          <button 
            onClick={() => setIsLanding(!isLanding)}
            className="text-xs font-semibold px-4 py-2 rounded-xl border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white transition-all shadow-sm"
          >
            {isLanding ? 'Sign In' : 'Back to Home'}
          </button>
        </header>

        {/* Dynamic Screen Switches */}
        <div className="flex-1 flex items-center justify-center overflow-y-auto pb-8 min-h-0">
          <AnimatePresence mode="wait">
            {isLanding ? (
              /* ================== PUBLIC LANDING / HOME PAGE ================== */
              <motion.div 
                key="landing"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="w-full max-w-6xl flex flex-col items-center space-y-6 py-2 px-2"
              >
                {/* Stunning Modern SaaS Split-Hero Layout with Live Imagery */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center w-full">
                  
                  {/* Left Column: Headlines, Description and CTAs */}
                  <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-5">
                    {/* Premium Active Badge */}
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-purple-500/15 to-cyan-500/15 border border-purple-500/30 text-purple-300 text-[10px] font-mono font-bold uppercase tracking-wider animate-pulse">
                      <Cpu className="h-3.5 w-3.5 text-purple-400 animate-pulse-glow" /> 
                      Academic Multi-Agent System Active
                    </div>

                    {/* Highly Polished Title with gradient accent */}
                    <div className="space-y-3">
                      <h1 className="text-3xl sm:text-5xl lg:text-5.5xl font-black text-white font-display tracking-tight uppercase leading-none">
                        Discover and Verify <br />
                        <span className="text-gradient-premium">Machine Learning</span> Research
                      </h1>
                      <p className="text-xs sm:text-sm text-slate-300 max-w-xl font-medium leading-relaxed">
                        Analyze peer-reviewed publications and preprints in real-time. IntelliScholar utilizes a state-of-the-art dual-agent pipeline to highlight research gaps, extract contradictions, and generate custom synthesis reports instantly.
                      </p>
                    </div>

                    {/* Primary & Secondary Action CTAs */}
                    <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md pt-1">
                      <button 
                        onClick={() => { setIsLanding(false); setIsSignUp(false); }}
                        className="flex-1 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#7C3AED] via-[#4F46E5] to-[#06B6D4] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-purple-500/20 hover:scale-[1.02] transition-all hover:brightness-105 active:scale-95 cursor-pointer uppercase tracking-wider"
                      >
                        <span>Launch Platform</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={handleDemoAccess}
                        className="flex-1 px-6 py-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm transition-all hover:border-white/20 active:scale-95 cursor-pointer uppercase tracking-wider"
                      >
                        <ShieldCheck className="h-4.5 w-4.5 text-emerald-400" />
                        <span>Quick Demo Login</span>
                      </button>
                    </div>

                    {/* Integrated Trust Statistics counters */}
                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/5 w-full max-w-lg">
                      <div className="text-left">
                        <span className="text-lg sm:text-xl font-black text-white font-display block">2.4M+</span>
                        <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest">Publications</span>
                      </div>
                      <div className="text-left">
                        <span className="text-lg sm:text-xl font-black text-white font-display block">99.8%</span>
                        <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest">RAG Accuracy</span>
                      </div>
                      <div className="text-left">
                        <span className="text-lg sm:text-xl font-black text-white font-display block">&lt;2.5s</span>
                        <span className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest">Synthesis</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Breathtaking Interactive Mockup Dashboard with Live Academic/AI Imagery */}
                  <div className="lg:col-span-5 relative w-full h-[280px] sm:h-[320px] flex items-center justify-center">
                    
                    {/* Glowing background halo */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

                    {/* Premium Cyber Workspace Card */}
                    <div className="w-full h-full bg-[#08051A] border border-purple-500/30 rounded-[24px] overflow-hidden relative shadow-2xl flex flex-col p-4 group">
                      
                      {/* Decorative Workspace bar */}
                      <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-full bg-rose-500"></span>
                          <span className="h-2.5 w-2.5 rounded-full bg-amber-500"></span>
                          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                        </div>
                        <span className="text-[8px] font-mono text-purple-300 bg-purple-950/60 px-2 py-0.5 rounded border border-purple-500/20 uppercase tracking-wider">Secure_RAG_Cluster_V12</span>
                      </div>

                      {/* Display Screen Panel with Real Live Background Photo */}
                      <div className="relative flex-1 rounded-xl overflow-hidden border border-white/10 bg-black/45">
                        
                        {/* Live Unsplash Scientific Graph Background Image with Holographic Overlay */}
                        <div className="absolute inset-0 opacity-40 mix-blend-lighten pointer-events-none z-0">
                          <img 
                            src="https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=600&q=80" 
                            alt="Artificial Neural Network" 
                            className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-1000"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Interactive scanline filter and cyber grid */}
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent animate-pulse pointer-events-none z-10"></div>
                        <div className="absolute inset-0 bg-grid-white opacity-[0.03] bg-[size:14px_14px] pointer-events-none"></div>

                        {/* Top Indicator Widget */}
                        <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md border border-cyan-500/30 px-2 py-1 rounded-lg z-20">
                          <span className="text-[8px] font-mono font-black text-cyan-400 tracking-wider flex items-center gap-1">
                            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping"></span>
                            INTELLIGENCE ENGAGED
                          </span>
                        </div>

                        {/* Center Interactive Icon Glowing Ring */}
                        <div className="absolute inset-0 flex items-center justify-center z-10">
                          <div className="relative flex items-center justify-center">
                            <div className="absolute h-16 w-16 rounded-full border border-purple-500/30 animate-ping opacity-60"></div>
                            <div className="absolute h-12 w-12 rounded-full border border-cyan-500/30 animate-pulse"></div>
                            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-[#7C3AED] via-[#4F46E5] to-[#06B6D4] p-0.5 flex items-center justify-center shadow-lg">
                              <Sparkles className="h-4.5 w-4.5 text-white animate-spin-slow" />
                            </div>
                          </div>
                        </div>

                        {/* Bottom Live-updating paper cataloging display box */}
                        <div className="absolute bottom-3 inset-x-3 bg-slate-950/95 backdrop-blur-md border border-white/10 rounded-xl p-2.5 z-20 text-left flex items-center justify-between">
                          <div className="space-y-0.5">
                            <span className="text-[7px] font-mono font-bold text-slate-400 block uppercase">Ingesting Publication</span>
                            <span className="text-[10px] font-black text-white font-display line-clamp-1">DeepSeek-V3 Technical Report</span>
                          </div>
                          <span className="text-[9px] font-mono font-black text-purple-300 bg-purple-950/70 px-2 py-0.5 rounded border border-purple-500/35 uppercase">Active</span>
                        </div>
                      </div>

                      {/* Micro footer values inside cyber card */}
                      <div className="mt-2.5 flex items-center justify-between text-[7px] font-mono text-slate-400 uppercase">
                        <span>Dual-Agent pipeline: READY</span>
                        <span>State: ESTABLISHED</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Key Features Grid with beautifully styled cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 w-full pt-4 text-left">
                  {/* Feature 1 */}
                  <div className="p-4 bg-white/5 border border-white/10 rounded-[20px] shadow-xl hover:shadow-2xl hover:border-purple-500/30 transition-all flex flex-col justify-between gap-3 group relative overflow-hidden">
                    {/* Live Unsplash background blend overlay */}
                    <div className="absolute inset-0 opacity-[0.04] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                      <img 
                        src="https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=300&q=80" 
                        alt="Deep Library Search" 
                        className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="space-y-2 z-10">
                      <div className="h-8 w-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-400 border border-purple-500/20 group-hover:scale-110 transition-transform">
                        <Search className="h-4 w-4" />
                      </div>
                      <h3 className="text-xs font-black text-white font-display uppercase tracking-tight">Deep Catalog Discovery</h3>
                      <p className="text-[10px] text-slate-300 leading-relaxed font-semibold">
                        Search global preprint feeds and academic libraries using unified semantic filters. Live updates keep you ahead of ML breakthroughs.
                      </p>
                    </div>
                  </div>

                  {/* Feature 2 */}
                  <div className="p-4 bg-white/5 border border-white/10 rounded-[20px] shadow-xl hover:shadow-2xl hover:border-indigo-500/30 transition-all flex flex-col justify-between gap-3 group relative overflow-hidden">
                    {/* Live Unsplash background blend overlay */}
                    <div className="absolute inset-0 opacity-[0.04] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                      <img 
                        src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=300&q=80" 
                        alt="Academic Summarization" 
                        className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="space-y-2 z-10">
                      <div className="h-8 w-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20 group-hover:scale-110 transition-transform">
                        <BookOpen className="h-4 w-4" />
                      </div>
                      <h3 className="text-xs font-black text-white font-display uppercase tracking-tight">Automatic Summaries</h3>
                      <p className="text-[10px] text-slate-300 leading-relaxed font-semibold">
                        Analyze detailed novelty indexes, experimental outlines, and unaddressed contradictions compiled from source publications.
                      </p>
                    </div>
                  </div>

                  {/* Feature 3 */}
                  <div className="p-4 bg-white/5 border border-white/10 rounded-[20px] shadow-xl hover:shadow-2xl hover:border-cyan-500/30 transition-all flex flex-col justify-between gap-3 group relative overflow-hidden">
                    {/* Live Unsplash background blend overlay */}
                    <div className="absolute inset-0 opacity-[0.04] group-hover:opacity-[0.08] transition-opacity pointer-events-none">
                      <img 
                        src="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=300&q=80" 
                        alt="AI Chat Brainstorming" 
                        className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="space-y-2 z-10">
                      <div className="h-8 w-8 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20 group-hover:scale-110 transition-transform">
                        <MessageSquare className="h-4 w-4" />
                      </div>
                      <h3 className="text-xs font-black text-white font-display uppercase tracking-tight">Interactive Brainstorms</h3>
                      <p className="text-[10px] text-slate-300 leading-relaxed font-semibold">
                        Chat directly with pre-trained multi-agent frameworks. Challenge existing claims, propose ideas, and retrieve instant citations.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer Quote */}
                <div className="pt-2 text-[9px] text-slate-400 font-mono flex items-center gap-2">
                  <Database className="h-3 w-3 text-purple-400" />
                  Sourcing real-time research indices on machine learning, architecture, and systems fine-tuning.
                </div>
              </motion.div>
            ) : (
              /* ================== CLASS CARD LOGIN / REGISTER FORM ================== */
              <motion.div 
                key="login-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="w-full max-w-md"
              >
                {/* Centered Glass-Card Wrapper */}
                <div className="p-8 border border-purple-500/20 shadow-2xl rounded-[28px] relative overflow-hidden bg-slate-950/75 backdrop-blur-xl">
                  {/* Subtle top visual element for refining the gradient theme */}
                  <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-500"></div>

                  <div className="text-center space-y-2 mb-6">
                    <h2 className="text-2xl font-black text-white uppercase font-display tracking-tight">
                      {isSignUp ? 'Create Workspace' : 'Portal Access'}
                    </h2>
                    <p className="text-xs text-slate-300 font-medium">
                      {isSignUp 
                        ? 'Join the intelligence platform to manage bibliography workspace.' 
                        : 'Provide credentials to retrieve active workspace indices.'}
                    </p>
                  </div>

                  {/* Error Notification Alert */}
                  {error && (
                    <div className="p-3 bg-rose-950/45 border border-rose-500/30 text-rose-300 text-xs rounded-xl flex items-start gap-2.5 mb-4 animate-shake">
                      <span className="font-bold shrink-0 mt-0.5">⚠️</span>
                      <p className="font-medium">{error}</p>
                    </div>
                  )}

                  {/* Form */}
                  <form onSubmit={handleAuth} className="space-y-4">
                    {isSignUp && (
                      <div className="space-y-1 text-left">
                        <label className="text-[10px] font-mono font-bold uppercase text-slate-400 block">Full Name</label>
                        <div className="relative flex items-center">
                          <input 
                            type="text"
                            placeholder="Alex Mercer"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full pl-4 pr-4 py-2.5 bg-white/5 border border-white/10 focus:border-cyan-400 rounded-xl text-xs font-semibold focus:outline-none transition-all placeholder:text-slate-500 text-white"
                          />
                        </div>
                      </div>
                    )}

                    <div className="space-y-1 text-left">
                      <label className="text-[10px] font-mono font-bold uppercase text-slate-400 block">Email Address</label>
                      <div className="relative flex items-center">
                        <Mail className="absolute left-3.5 h-4 w-4 text-slate-400" />
                        <input 
                          type="email"
                          placeholder="alex@studio"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 focus:border-cyan-400 rounded-xl text-xs font-semibold focus:outline-none transition-all placeholder:text-slate-500 text-white"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-1 text-left">
                      <label className="text-[10px] font-mono font-bold uppercase text-slate-400 block">Password</label>
                      <div className="relative flex items-center">
                        <Lock className="absolute left-3.5 h-4 w-4 text-slate-400" />
                        <input 
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full pl-10 pr-10 py-2.5 bg-white/5 border border-white/10 focus:border-cyan-400 rounded-xl text-xs font-semibold focus:outline-none transition-all placeholder:text-slate-500 text-white"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3.5 text-slate-400 hover:text-white transition-colors"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-purple-500/15 hover:brightness-105 active:scale-95 transition-all disabled:opacity-50 cursor-pointer"
                    >
                      {loading ? (
                        <>
                          <div className="h-4 w-4 border-2 border-white/35 border-t-white rounded-full animate-spin"></div>
                          <span>Authenticating...</span>
                        </>
                      ) : (
                        <>
                          {isSignUp ? <UserPlus className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
                          <span>{isSignUp ? 'REGISTER WORKSPACE' : 'ENTER WORKSPACE'}</span>
                        </>
                      )}
                    </button>
                  </form>

                  {/* Auth switch toggle */}
                  <div className="mt-5 text-center space-y-3 pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => { setError(null); setIsSignUp(!isSignUp); }}
                      className="text-[11px] text-slate-300 hover:text-cyan-400 font-semibold transition-colors"
                    >
                      {isSignUp ? 'Already have credentials? Access Portal' : 'Register a new enterprise workspace account'}
                    </button>
                    
                    <div className="flex items-center justify-center gap-2">
                      <span className="h-px w-8 bg-white/10"></span>
                      <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">or</span>
                      <span className="h-px w-8 bg-white/10"></span>
                    </div>

                    {/* Quick Demo Access Trigger */}
                    <button
                      type="button"
                      onClick={handleDemoAccess}
                      disabled={loading}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 hover:border-cyan-400/30 transition-all cursor-pointer"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                      Instant Sandbox Access
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
