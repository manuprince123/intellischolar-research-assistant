import React from 'react';
import { Bell, Check, Trash2, ShieldAlert, Sparkles, Database, UserCheck, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Notification {
  id: string;
  title: string;
  desc: string;
  time: string;
  unread: boolean;
  type: 'alert' | 'success' | 'info';
}

interface NotificationPanelProps {
  notifications: Notification[];
  onDismiss: (id: string) => void;
  onClearAll: () => void;
  onClose: () => void;
}

export default function NotificationPanel({
  notifications,
  onDismiss,
  onClearAll,
  onClose
}: NotificationPanelProps) {
  
  const getIcon = (type: string) => {
    switch (type) {
      case 'alert': return <ShieldAlert className="h-4.5 w-4.5 text-rose-500" />;
      case 'success': return <UserCheck className="h-4.5 w-4.5 text-emerald-500" />;
      default: return <Sparkles className="h-4.5 w-4.5 text-purple-600" />;
    }
  };

  return (
    <div className="flex-1 overflow-y-auto h-full p-6 text-left space-y-6 pb-32" id="notification-panel-view">
      
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
            Real-time System Logs
          </span>
          <h1 className="text-xl font-black text-slate-900 mt-1 uppercase font-display tracking-tight">
            Notifications
          </h1>
          <p className="text-[10px] text-slate-500 mt-0.5">
            Review live extraction triggers, compilation outputs, and co-agent task completions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {notifications.length > 0 && (
            <button 
              onClick={onClearAll}
              className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-xs text-rose-600 font-bold transition-all flex items-center gap-1.5 shadow-xs"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Clear All</span>
            </button>
          )}
          <button 
            onClick={onClose}
            className="p-2 rounded-xl bg-white border border-slate-200 hover:border-slate-300 text-slate-500 hover:text-slate-800 transition-all shadow-xs"
            title="Go back to Home"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* List */}
      {notifications.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center space-y-4">
          <div className="h-12 w-12 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 shadow-xs">
            <Bell className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">Workspace is fully synchronized</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm font-semibold">
              All co-agent workflows are quiescent. Any incoming preprints or pipeline updates will log here.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-3.5 max-w-2xl">
          <AnimatePresence mode="popLayout">
            {notifications.map((not) => (
              <motion.div 
                key={not.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30, scale: 0.95 }}
                className={`p-4 bg-white border rounded-2xl flex items-start gap-4 transition-all relative overflow-hidden text-left shadow-xs ${not.unread ? 'border-purple-300 bg-purple-50/20' : 'border-slate-200'}`}
              >
                {/* Active indicator dot */}
                {not.unread && (
                  <div className="absolute top-4 right-4 h-2 w-2 rounded-full bg-purple-600 animate-pulse"></div>
                )}

                {/* Left icon wrapper */}
                <div className="h-9 w-9 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0 shadow-xs">
                  {getIcon(not.type)}
                </div>

                {/* Message text */}
                <div className="space-y-1 pr-6 flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-black text-slate-900 font-sans">{not.title}</h4>
                    <span className="text-[9px] font-mono text-slate-400 shrink-0 font-semibold">{not.time}</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed font-sans">{not.desc}</p>
                </div>

                {/* Dismiss button */}
                <button 
                  onClick={() => onDismiss(not.id)}
                  className="p-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 transition-colors ml-2 shadow-xs"
                  title="Dismiss"
                >
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

    </div>
  );
}
