import React, { useState, useEffect } from 'react';
import { Shield, Sparkles, Cpu, Search, Mic, ShieldAlert, LogIn, ChevronRight, LayoutDashboard, Globe } from 'lucide-react';
import { ViewType } from '../../types';

interface NavbarProps {
  currentView: ViewType;
  onSelectView: (view: ViewType) => void;
  onOpenCommandPalette: () => void;
  onOpenVoiceModal: () => void;
  onOpenSignIn: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onSelectView,
  onOpenCommandPalette,
  onOpenVoiceModal,
  onOpenSignIn,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${scrolled || currentView !== 'landing' ? 'bg-[#050816]/80 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button
          onClick={() => onSelectView('landing')}
          className="flex items-center gap-3 group text-left"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-purple-600 p-[1px] shadow-neon-cyan group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#050816] rounded-[11px] flex items-center justify-center">
              <Shield className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-bold text-lg tracking-tight text-white group-hover:text-cyan-300 transition-colors">
              CampusKnights
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono border border-cyan-500/30">
                2032 OS
              </span>
            </div>
            <div className="text-[10px] text-secondary-text tracking-wider uppercase font-medium">
              Multi-Agent AI Campus Explorer
            </div>
          </div>
        </button>

        {/* Center Menu Links (Landing View or Global Navigation) */}
        <nav className="hidden lg:flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-md">
          <button
            onClick={() => onSelectView('landing')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${currentView === 'landing' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-neon-cyan' : 'text-secondary-text hover:text-white'}`}
          >
            Overview
          </button>

          <button
            onClick={() => onSelectView('dashboard')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 ${currentView === 'dashboard' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-neon-cyan' : 'text-secondary-text hover:text-white'}`}
          >
            <Cpu className="w-3.5 h-3.5 text-cyan-400" /> AI OS Chat
          </button>

          <button
            onClick={() => onSelectView('map')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${currentView === 'map' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-neon-cyan' : 'text-secondary-text hover:text-white'}`}
          >
            3D Map
          </button>

          <button
            onClick={() => onSelectView('agents')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${currentView === 'agents' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-neon-cyan' : 'text-secondary-text hover:text-white'}`}
          >
            AI Agents
          </button>

          <button
            onClick={() => onSelectView('faculty')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${currentView === 'faculty' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-neon-cyan' : 'text-secondary-text hover:text-white'}`}
          >
            Faculty
          </button>

          <button
            onClick={() => onSelectView('schedule')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${currentView === 'schedule' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-neon-cyan' : 'text-secondary-text hover:text-white'}`}
          >
            Schedule
          </button>

          <button
            onClick={() => onSelectView('events')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${currentView === 'events' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-neon-cyan' : 'text-secondary-text hover:text-white'}`}
          >
            Events
          </button>

          <button
            onClick={() => onSelectView('analytics')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${currentView === 'analytics' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-neon-cyan' : 'text-secondary-text hover:text-white'}`}
          >
            Kaggle Data
          </button>


          <button
            onClick={() => onSelectView('emergency')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1 ${currentView === 'emergency' ? 'bg-red-500/30 text-red-300 border border-red-500/50' : 'text-red-400 hover:bg-red-500/10'}`}
          >
            <ShieldAlert className="w-3.5 h-3.5" /> SOS
          </button>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          {/* Ctrl+K Search Palette Trigger */}
          <button
            onClick={onOpenCommandPalette}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-secondary-text hover:text-white hover:border-cyan-500/40 text-xs font-medium transition-all group"
          >
            <Search className="w-3.5 h-3.5 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span>Search</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-mono text-cyan-300">Ctrl K</kbd>
          </button>

          {/* Voice Mic Trigger */}
          <button
            onClick={onOpenVoiceModal}
            className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-cyan-500/20 hover:border-cyan-400/50 text-cyan-400 transition-all hover:scale-105"
            title="Launch Voice AI"
          >
            <Mic className="w-4 h-4" />
          </button>

          {/* Sign In Button */}
          <button
            onClick={onOpenSignIn}
            className="hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-white/90 hover:text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
          >
            <LogIn className="w-3.5 h-3.5 text-purple-400" />
            <span>Sign In</span>
          </button>

          {/* Launch App / OS Mode Button */}
          <button
            onClick={() => onSelectView(currentView === 'landing' ? 'dashboard' : 'landing')}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-semibold text-xs shadow-neon-cyan hover:opacity-95 transition-all hover:scale-105"
          >
            {currentView === 'landing' ? (
              <>
                <LayoutDashboard className="w-4 h-4" /> Launch App OS
              </>
            ) : (
              <>
                <Globe className="w-4 h-4" /> Landing View
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
