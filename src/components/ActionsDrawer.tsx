import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Monitor, Gamepad2, Upload, Bug, X, Sparkles, Check, Palette, Info, Send, ExternalLink } from 'lucide-react';
import { CapacitorCard } from './CapacitorCard';
import { triggerHaptic } from '../capacitor';

interface ActionsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  onStartGame: () => void;
  onUploadImage: () => void;
  onToggleScreen: () => void;
  isScreenSharing: boolean;
  showDebug: boolean;
  onToggleDebug: () => void;
  themes?: Record<string, { name: string; primary: string; secondary: string }>;
  currentTheme?: string;
  onSelectTheme?: (themeKey: string) => void;
}

export function ActionsDrawer({
  isOpen,
  onClose,
  title,
  onStartGame,
  onUploadImage,
  onToggleScreen,
  isScreenSharing,
  showDebug,
  onToggleDebug,
  themes,
  currentTheme,
  onSelectTheme,
}: ActionsDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[80] pointer-events-auto"
          />

          {/* Glass Drawer Container */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed bottom-0 inset-x-0 z-[85] max-h-[85vh] bg-slate-950/90 border-t border-cyan-400/40 rounded-t-3xl backdrop-blur-2xl p-5 sm:p-6 overflow-y-auto pointer-events-auto shadow-[0_-10px_40px_rgba(6,182,212,0.3)] max-w-xl mx-auto"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-4 border-b border-cyan-500/20 mb-4">
              <div className="flex items-center gap-2.5">
                <Sparkles className="text-cyan-400 animate-pulse" size={20} />
                <h2 className="text-lg font-bold font-mono tracking-widest text-cyan-100 uppercase">
                  {title || "SHREE MENU & SETTINGS"}
                </h2>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-cyan-950/60 border border-cyan-400/30 flex items-center justify-center text-cyan-300 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Language Support Banner */}
            <div className="mb-5 bg-cyan-950/50 border border-cyan-400/30 rounded-2xl p-3 flex items-center justify-between shadow-[0_0_15px_rgba(6,182,212,0.15)]">
              <div className="flex items-center gap-2.5">
                <span className="text-xl">🇮🇳</span>
                <div className="flex flex-col">
                  <span className="text-[11px] font-bold font-mono tracking-wider text-cyan-200 uppercase">
                    INDIAN BENGALI (বাংলা) & HINDI
                  </span>
                  <span className="text-[9px] text-cyan-400/80 font-mono">
                    West Bengal Bangla, Hinglish & English Voice Enabled
                  </span>
                </div>
              </div>
              <span className="text-[9px] font-bold font-mono px-2 py-1 rounded-full bg-cyan-400/20 text-cyan-200 border border-cyan-400/40">
                ACTIVE
              </span>
            </div>

            {/* Quick Action Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {/* Screen Share */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  triggerHaptic('light');
                  onToggleScreen();
                  onClose();
                }}
                className={`flex flex-col items-center gap-2 p-3 rounded-2xl border text-center transition-all group ${
                  isScreenSharing
                    ? 'bg-cyan-500/25 border-cyan-300 text-white shadow-[0_0_15px_rgba(34,211,238,0.4)]'
                    : 'bg-gradient-to-b from-cyan-900/30 to-blue-950/50 border-cyan-400/30 text-cyan-200'
                }`}
              >
                <div className="p-2.5 rounded-xl bg-cyan-400/10 text-cyan-300 group-hover:text-white group-hover:bg-cyan-400/20 transition-all">
                  <Monitor size={22} />
                </div>
                <span className="text-[10px] font-mono font-bold">
                  {isScreenSharing ? 'SCREEN ON' : 'SHARE SCREEN'}
                </span>
              </motion.button>

              {/* Play Ludo */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  triggerHaptic('light');
                  onStartGame();
                  onClose();
                }}
                className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-gradient-to-b from-cyan-900/30 to-blue-950/50 border border-cyan-400/30 hover:border-cyan-300 text-center transition-all group"
              >
                <div className="p-2.5 rounded-xl bg-cyan-400/10 text-cyan-300 group-hover:text-white group-hover:bg-cyan-400/20 transition-all">
                  <Gamepad2 size={22} />
                </div>
                <span className="text-[10px] font-mono font-bold text-cyan-200">
                  PLAY LUDO
                </span>
              </motion.button>

              {/* Upload Image */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  triggerHaptic('light');
                  onUploadImage();
                  onClose();
                }}
                className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-gradient-to-b from-cyan-900/30 to-blue-950/50 border border-cyan-400/30 hover:border-cyan-300 text-center transition-all group"
              >
                <div className="p-2.5 rounded-xl bg-cyan-400/10 text-cyan-300 group-hover:text-white group-hover:bg-cyan-400/20 transition-all">
                  <Upload size={22} />
                </div>
                <span className="text-[10px] font-mono font-bold text-cyan-200">
                  UPLOAD PIC
                </span>
              </motion.button>

              {/* Debug HUD Toggle */}
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  triggerHaptic('light');
                  onToggleDebug();
                }}
                className={`flex flex-col items-center gap-2 p-3 rounded-2xl border text-center transition-all group ${
                  showDebug
                    ? 'bg-cyan-500/20 border-cyan-300 text-white'
                    : 'bg-gradient-to-b from-cyan-900/30 to-blue-950/50 border-cyan-400/30 text-cyan-200'
                }`}
              >
                <div className="p-2.5 rounded-xl bg-cyan-400/10 text-cyan-300 group-hover:text-white transition-all">
                  <Bug size={22} />
                </div>
                <span className="text-[10px] font-mono font-bold">
                  {showDebug ? 'DEBUG ON' : 'DEBUG HUD'}
                </span>
              </motion.button>
            </div>

            {/* Capacitor Native Integration Module */}
            <div className="mb-6">
              <CapacitorCard />
            </div>

            {/* Theme Selector Section */}
            {themes && onSelectTheme && (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Palette size={16} className="text-cyan-400" />
                  <h3 className="text-xs font-bold font-mono tracking-wider text-cyan-200 uppercase">
                    COLOR THEMES
                  </h3>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(themes).map(([key, t]) => {
                    const isSelected = currentTheme === key;
                    return (
                      <button
                        key={key}
                        onClick={() => onSelectTheme(key)}
                        className={`p-2.5 rounded-xl border flex items-center justify-between transition-all ${
                          isSelected
                            ? 'bg-cyan-500/20 border-cyan-300 text-white shadow-[0_0_10px_rgba(34,211,238,0.3)]'
                            : 'bg-cyan-950/30 border-cyan-500/20 text-cyan-200 hover:border-cyan-400/50'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-white/30"
                            style={{ backgroundColor: t.primary }}
                          />
                          <span className="text-xs font-mono font-medium">{t.name}</span>
                        </div>
                        {isSelected && <Check size={14} className="text-cyan-300" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* About Xpro Team Section */}
            <div className="mt-6 bg-gradient-to-b from-cyan-950/70 to-slate-950/90 border border-cyan-400/40 rounded-2xl p-4 shadow-[0_0_20px_rgba(6,182,212,0.15)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-400/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center gap-2 mb-2.5">
                <div className="p-1.5 rounded-lg bg-cyan-400/20 text-cyan-300">
                  <Info size={18} />
                </div>
                <h3 className="text-xs font-bold font-mono tracking-wider text-cyan-100 uppercase">
                  ABOUT XPRO TEAM
                </h3>
              </div>

              <p className="text-xs text-cyan-200/90 leading-relaxed font-sans mb-3.5">
                Shree is proudly created and maintained by <strong className="text-cyan-300 font-semibold">Xpro Team</strong>. We build ultra-realistic AI virtual companions, interactive tools, and innovative mobile applications.
              </p>

              {/* Telegram Channel Link */}
              <a
                href="https://t.me/xprojectsa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 p-3 rounded-xl bg-gradient-to-r from-cyan-600/30 to-blue-600/40 hover:from-cyan-500/40 hover:to-blue-500/50 border border-cyan-400/50 text-cyan-100 transition-all duration-300 group shadow-[0_0_15px_rgba(6,182,212,0.2)] hover:shadow-[0_0_22px_rgba(6,182,212,0.4)] active:scale-[0.98]"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-cyan-400/20 flex items-center justify-center text-cyan-300 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-colors">
                    <Send size={16} className="-translate-x-0.5 translate-y-0.5" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-bold font-mono tracking-wide text-white">
                      Join Telegram Channel
                    </span>
                    <span className="text-[10px] text-cyan-300/80 font-mono">
                      https://t.me/xprojectsa
                    </span>
                  </div>
                </div>
                <ExternalLink size={16} className="text-cyan-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Developer Credit Footer */}
            <div className="mt-6 pt-4 border-t border-cyan-500/20 text-center flex flex-col items-center justify-center gap-1">
              <span className="text-[10px] font-mono tracking-widest text-cyan-300/80 uppercase font-semibold">
                DEVELOPED BY
              </span>
              <div className="px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-400/40 shadow-[0_0_12px_rgba(34,211,238,0.2)]">
                <span className="text-xs font-black font-sans tracking-wider text-cyan-100 uppercase">
                  Xpro Team
                </span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
