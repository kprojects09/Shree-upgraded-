import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldAlert,
  Users,
  BarChart3,
  Send,
  Key,
  Sparkles,
  Trash2,
  RefreshCw,
  Check,
  X,
  ExternalLink,
  Lock,
  Unlock,
  Settings,
  Activity,
  Clock,
  Smartphone,
  Eye,
  EyeOff,
  UserCheck,
  Cpu,
  MessageSquare
} from 'lucide-react';
import { triggerHaptic } from '../capacitor';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  userName: string;
  onUpdateUserName: (name: string) => void;
  customApiKey: string;
  isActive: boolean;
  transcription: { user: string; shree: string };
  currentTheme: string;
}

export function AdminPanel({
  isOpen,
  onClose,
  userName,
  onUpdateUserName,
  customApiKey,
  isActive,
  transcription,
  currentTheme
}: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  
  // Custom Telegram Link State (saved in localStorage)
  const [telegramUrl, setTelegramUrl] = useState<string>(() => {
    return localStorage.getItem('xpro_telegram_url') || 'https://t.me/xpro_official';
  });
  const [editingTelegramUrl, setEditingTelegramUrl] = useState<string>(telegramUrl);
  const [isTelegramSaved, setIsTelegramSaved] = useState<boolean>(false);

  // Stats stored in localStorage
  const [sessionCount, setSessionCount] = useState<number>(() => {
    const count = parseInt(localStorage.getItem('shree_analytics_sessions') || '1', 10);
    return isNaN(count) ? 1 : count;
  });
  const [interactionCount, setInteractionCount] = useState<number>(() => {
    const count = parseInt(localStorage.getItem('shree_analytics_interactions') || '0', 10);
    return isNaN(count) ? 0 : count;
  });

  // Track session on mount
  useEffect(() => {
    if (isOpen && isAuthenticated) {
      const count = parseInt(localStorage.getItem('shree_analytics_sessions') || '1', 10);
      setSessionCount(isNaN(count) ? 1 : count);
      const inter = parseInt(localStorage.getItem('shree_analytics_interactions') || '0', 10);
      setInteractionCount(isNaN(inter) ? 0 : inter);
    }
  }, [isOpen, isAuthenticated]);

  // Handle password submission
  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerHaptic('light');
    const cleanPass = passwordInput.trim().toLowerCase();
    
    // Accept valid passwords: xpro, xpro123, 1234, admin, xpro2026
    if (cleanPass === 'xpro' || cleanPass === 'xpro123' || cleanPass === '1234' || cleanPass === 'admin' || cleanPass === 'xpro2026') {
      setIsAuthenticated(true);
      setErrorMsg('');
      setPasswordInput('');
      triggerHaptic('medium');
    } else {
      setErrorMsg('Incorrect Password! Hint: Try "xpro" or "1234"');
      triggerHaptic('heavy');
    }
  };

  const handleSaveTelegramUrl = () => {
    triggerHaptic('light');
    let url = editingTelegramUrl.trim();
    if (url && !url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }
    setTelegramUrl(url || 'https://t.me/xpro_official');
    localStorage.setItem('xpro_telegram_url', url || 'https://t.me/xpro_official');
    setIsTelegramSaved(true);
    setTimeout(() => setIsTelegramSaved(false), 2000);
  };

  const handleResetAnalytics = () => {
    triggerHaptic('medium');
    localStorage.setItem('shree_analytics_interactions', '0');
    setInteractionCount(0);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[150] bg-black/90 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto pointer-events-auto"
      >
        {!isAuthenticated ? (
          /* --- ADMIN PASSWORD PROMPT --- */
          <motion.div
            initial={{ scale: 0.85, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.85, y: 20 }}
            className="w-full max-w-sm bg-slate-950/95 border border-cyan-400/60 rounded-3xl p-6 shadow-[0_0_50px_rgba(6,182,212,0.4)] flex flex-col items-center text-center relative overflow-hidden"
          >
            <button
              onClick={onClose}
              className="absolute top-3 right-3 p-2 rounded-full text-cyan-400/80 hover:text-white hover:bg-cyan-500/20 transition-all"
            >
              <X size={18} />
            </button>

            <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300 mb-3 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
              <Lock size={28} />
            </div>

            <h2 className="text-lg font-black font-mono text-cyan-100 tracking-wider mb-1 uppercase">
              XPRO ADMIN LOGIN
            </h2>
            <div className="text-[10px] font-mono tracking-widest text-cyan-400/90 uppercase font-bold bg-cyan-950/80 border border-cyan-500/30 px-3 py-0.5 rounded-full mb-4">
              Developed by Xpro team
            </div>

            <form onSubmit={handlePasswordSubmit} className="w-full space-y-4">
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder="Enter Admin Password..."
                  autoFocus
                  className="w-full bg-slate-900/90 border border-cyan-400/50 rounded-xl px-4 py-3 text-sm font-mono text-cyan-100 placeholder:text-cyan-500/50 focus:outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-400/50 text-center pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-cyan-400/70 hover:text-cyan-200"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>

              {errorMsg && (
                <p className="text-xs font-mono text-rose-400 bg-rose-950/50 border border-rose-500/40 rounded-lg p-2">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-mono font-bold text-xs py-3 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all active:scale-95 flex items-center justify-center gap-2 uppercase tracking-wider"
              >
                <Unlock size={16} />
                ACCESS ADMIN PANEL
              </button>
            </form>
          </motion.div>
        ) : (
          /* --- FULL ADMIN DASHBOARD PANEL --- */
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="w-full max-w-2xl bg-slate-950/95 border border-cyan-400/60 rounded-3xl p-5 sm:p-7 shadow-[0_0_60px_rgba(6,182,212,0.4)] flex flex-col my-auto max-h-[90vh] overflow-y-auto relative"
          >
            {/* Dashboard Header */}
            <div className="flex items-center justify-between pb-4 border-b border-cyan-500/30 mb-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-2xl bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                  <ShieldAlert size={22} />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-black font-mono tracking-wider text-cyan-100 uppercase flex items-center gap-2">
                    XPRO ADMIN PANEL
                  </h2>
                  <p className="text-[10px] font-mono text-cyan-400/80">
                    System Analytics & Channel Management • Developed by Xpro team
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsAuthenticated(false)}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold hover:bg-cyan-900/40 transition-all"
                >
                  LOGOUT
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-cyan-950/60 border border-cyan-400/40 text-cyan-200 hover:text-white hover:bg-cyan-500/30 transition-all"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* 📢 TELEGRAM CHANNEL JOIN BANNER */}
            <div className="mb-6 bg-gradient-to-r from-sky-900/60 via-blue-900/50 to-cyan-900/60 border-2 border-sky-400/60 rounded-2xl p-4 shadow-[0_0_25px_rgba(56,189,248,0.3)] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/20 border border-sky-400/50 flex items-center justify-center text-sky-300 shadow-[0_0_15px_rgba(56,189,248,0.4)] shrink-0">
                  <Send size={24} className="-rotate-12" />
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="text-sm font-black font-mono tracking-wider text-sky-100 uppercase">
                    JOIN OFFICIAL TELEGRAM CHANNEL
                  </h3>
                  <p className="text-xs font-sans text-sky-200/90 mt-0.5">
                    Get instant updates, feature news & community support from Xpro team!
                  </p>
                </div>
              </div>

              <a
                href={telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-mono font-bold text-xs px-5 py-3 rounded-xl shadow-[0_0_20px_rgba(56,189,248,0.5)] transition-all active:scale-95 flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <Send size={15} />
                JOIN TELEGRAM
                <ExternalLink size={13} />
              </a>
            </div>

            {/* USER ANALYTICS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {/* Card 1: User Identity */}
              <div className="bg-slate-900/70 border border-cyan-500/30 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-cyan-400 uppercase flex items-center gap-1.5">
                      <UserCheck size={14} /> USER PROFILE
                    </span>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                      ACTIVE
                    </span>
                  </div>
                  <div className="text-lg font-bold font-mono text-cyan-100">
                    {userName ? userName : <span className="text-amber-400">Not Set (Default)</span>}
                  </div>
                  <p className="text-[11px] font-sans text-cyan-300/70 mt-1">
                    Name stored in device localStorage for Shree voice greeting.
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-cyan-500/20 flex items-center justify-between text-[11px] font-mono text-cyan-300">
                  <span>Theme: {currentTheme}</span>
                  <button
                    onClick={() => {
                      const newName = prompt('Enter new user name:', userName || '');
                      if (newName !== null) {
                        onUpdateUserName(newName);
                      }
                    }}
                    className="text-cyan-400 hover:underline text-[10px] uppercase font-bold"
                  >
                    CHANGE NAME
                  </button>
                </div>
              </div>

              {/* Card 2: Voice Interaction Stats */}
              <div className="bg-slate-900/70 border border-cyan-500/30 rounded-2xl p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-cyan-400 uppercase flex items-center gap-1.5">
                      <BarChart3 size={14} /> APP ANALYTICS
                    </span>
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                      TRACKING
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    <div>
                      <span className="text-[10px] font-mono text-cyan-400/80 block">TOTAL SESSIONS</span>
                      <span className="text-xl font-extrabold font-mono text-white">{sessionCount}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-cyan-400/80 block">VOICE TURNS</span>
                      <span className="text-xl font-extrabold font-mono text-cyan-300">{interactionCount}</span>
                    </div>
                  </div>
                </div>
                <div className="mt-3 pt-2 border-t border-cyan-500/20 flex items-center justify-between text-[10px] font-mono text-cyan-300">
                  <span>Status: {isActive ? 'LIVE CONNECTED' : 'IDLE'}</span>
                  <button
                    onClick={handleResetAnalytics}
                    className="text-rose-400 hover:underline text-[10px] uppercase font-bold"
                  >
                    RESET COUNTS
                  </button>
                </div>
              </div>

              {/* Card 3: Live Audio/API Health */}
              <div className="bg-slate-900/70 border border-cyan-500/30 rounded-2xl p-4 sm:col-span-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono font-bold tracking-wider text-cyan-400 uppercase flex items-center gap-1.5">
                    <Cpu size={14} /> LIVE SYSTEM HUD
                  </span>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-200 border border-cyan-400/30">
                    GEMINI LIVE AUDIO
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-2 text-xs font-mono">
                  <div className="bg-slate-950/60 p-2.5 rounded-xl border border-cyan-500/20">
                    <span className="text-[9px] text-cyan-400/80 block">VOICE ENGINE</span>
                    <span className="font-bold text-cyan-100">Lyra (Gemini 2.0)</span>
                  </div>
                  <div className="bg-slate-950/60 p-2.5 rounded-xl border border-cyan-500/20">
                    <span className="text-[9px] text-cyan-400/80 block">API KEY SOURCE</span>
                    <span className="font-bold text-emerald-300">
                      {customApiKey ? 'Custom Key' : 'System Key'}
                    </span>
                  </div>
                  <div className="bg-slate-950/60 p-2.5 rounded-xl border border-cyan-500/20">
                    <span className="text-[9px] text-cyan-400/80 block">PLATFORM</span>
                    <span className="font-bold text-cyan-100">Web / Android</span>
                  </div>
                  <div className="bg-slate-950/60 p-2.5 rounded-xl border border-cyan-500/20">
                    <span className="text-[9px] text-cyan-400/80 block">DEVELOPMENT</span>
                    <span className="font-bold text-cyan-300">Xpro Team</span>
                  </div>
                </div>

                {/* Transcription Preview */}
                <div className="mt-3 bg-slate-950/80 border border-cyan-500/30 p-3 rounded-xl text-xs font-mono space-y-1">
                  <div className="flex gap-2">
                    <span className="text-cyan-400 font-bold shrink-0">USER:</span>
                    <span className="text-cyan-100 truncate">{transcription.user || '(No live voice input yet)'}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-cyan-300 font-bold shrink-0">SHREE:</span>
                    <span className="text-cyan-200 truncate">{transcription.shree || '(No response generated yet)'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ADMIN CONFIGURATION SETTINGS */}
            <div className="bg-slate-900/80 border border-cyan-500/40 rounded-2xl p-4 space-y-4">
              <h3 className="text-xs font-bold font-mono tracking-wider text-cyan-200 uppercase flex items-center gap-1.5">
                <Settings size={14} /> EDIT TELEGRAM LINK & SETTINGS
              </h3>

              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={editingTelegramUrl}
                    onChange={(e) => setEditingTelegramUrl(e.target.value)}
                    placeholder="Enter Telegram Channel URL..."
                    className="w-full bg-slate-950 border border-cyan-500/30 rounded-xl px-3.5 py-2.5 text-xs font-mono text-cyan-100 focus:outline-none focus:border-cyan-400"
                  />
                </div>
                <button
                  onClick={handleSaveTelegramUrl}
                  className="bg-cyan-600 hover:bg-cyan-500 text-white font-mono font-bold text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-1 shrink-0"
                >
                  <Check size={14} />
                  {isTelegramSaved ? 'SAVED!' : 'SAVE LINK'}
                </button>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-6 pt-3 border-t border-cyan-500/20 text-center text-[10px] font-mono text-cyan-400/70">
              {userName?.trim() ? `${userName.trim().toUpperCase()}'S` : "SHREE'S"} VIRTUAL SYSTEM • XPRO ADMIN HUD • DESIGNED BY XPRO TEAM
            </div>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
