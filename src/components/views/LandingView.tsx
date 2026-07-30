import React from 'react';
import { Shield, Sparkles, ArrowRight, Play, Cpu, Compass, GraduationCap, Calendar, Bus, Home, ShieldAlert, Zap, Layers, Activity, Users, CheckCircle2 } from 'lucide-react';
import { Robot3DCanvas } from '../common/Robot3DCanvas';
import { ViewType } from '../../types';
import { AI_AGENTS } from '../../data/campusData';

interface LandingViewProps {
  onSelectView: (view: ViewType) => void;
  onOpenVoiceModal: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onSelectView, onOpenVoiceModal }) => {
  const featureCards = [
    { id: 'nav', title: 'Navigation AI', desc: 'Real-time 3D indoor pathfinding, micro-elevation routes, and crowd heatmaps.', icon: Compass, stat: '99.9% Accuracy', gradient: 'from-blue-500/20 to-cyan-500/20', border: 'border-blue-500/40', accent: '#3B82F6' },
    { id: 'faculty', title: 'Faculty AI', desc: 'Professor office availability predictor, paper summaries, and direct meeting booking.', icon: GraduationCap, stat: '40+ Professors', gradient: 'from-purple-500/20 to-pink-500/20', border: 'border-purple-500/40', accent: '#8B5CF6' },
    { id: 'schedule', title: 'Schedule AI', desc: 'Apple 2032 calendar sync, attendance safety thresholds, and exam study planners.', icon: Calendar, stat: 'Zero Conflicts', gradient: 'from-emerald-500/20 to-teal-500/20', border: 'border-emerald-500/40', accent: '#10B981' },
    { id: 'event', title: 'Event AI', desc: 'Autonomous event matching by student profile skills, instant RSVP & team finder.', icon: Sparkles, stat: '98% Skill Match', gradient: 'from-amber-500/20 to-orange-500/20', border: 'border-amber-500/40', accent: '#F59E0B' },
    { id: 'transport', title: 'Transport AI', desc: 'Live electric shuttle GPS radar with second-by-second ETA and seat sensor telemetry.', icon: Bus, stat: 'Live GPS Fleet', gradient: 'from-cyan-500/20 to-blue-500/20', border: 'border-cyan-500/40', accent: '#06B6D4' },
    { id: 'emergency', title: 'Emergency AI', desc: 'Instant SOS triangulation, automated security dispatch, and safe corridor routing.', icon: ShieldAlert, stat: '< 2s Response', gradient: 'from-red-500/20 to-rose-500/20', border: 'border-red-500/40', accent: '#EF4444' },
    { id: 'hostel', title: 'Hostel AI', desc: 'Washer machine live cycle timers, roommate compatibility index, mess nutri-radar.', icon: Home, stat: 'Smart Living', gradient: 'from-pink-500/20 to-rose-500/20', border: 'border-pink-500/40', accent: '#EC4899' },
    { id: 'master', title: 'Master Core AI', desc: 'Central neural orchestrator combining all 8 agents into one seamless natural interface.', icon: Cpu, stat: '4ms Latency', gradient: 'from-indigo-500/20 to-purple-500/20', border: 'border-indigo-500/40', accent: '#8B5CF6' },
  ];

  return (
    <div className="pt-24 pb-16 space-y-24">
      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: 3D Robot Canvas */}
          <div className="lg:col-span-5 relative flex items-center justify-center order-2 lg:order-1">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-purple-500/20 to-pink-500/20 blur-2xl pointer-events-none" />
            <div className="w-full relative z-10 glass-panel rounded-3xl p-4 border border-cyan-500/30 shadow-2xl">
              <Robot3DCanvas />
              <div className="mt-2 p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-white font-medium">Agentic Neural Core: Active</span>
                </div>
                <span className="text-cyan-400 font-mono text-[11px]">8 Agents Connected</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Content */}
          <div className="lg:col-span-7 space-y-8 order-1 lg:order-2 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold backdrop-blur-md">
              <Zap className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span>Campus OS Year 2032 Architecture</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-tight">
                Campus<span className="text-gradient-cyan">Knights</span>
              </h1>
              <p className="text-2xl sm:text-3xl font-semibold text-gradient-purple">
                "The World's First Multi-Agent AI Campus Explorer"
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-secondary-text font-medium text-base pt-2">
              {['Navigate.', 'Discover.', 'Collaborate.', 'Learn.'].map((word, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span className="text-white font-semibold">{word}</span>
                </div>
              ))}
            </div>

            <p className="text-secondary-text text-base max-w-xl leading-relaxed">
              One intelligent neural system powering multiple autonomous AI agents. CampusKnights transforms academic life into a frictionless futuristic AI Operating System interface.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <button
                onClick={() => onSelectView('map')}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white font-bold text-sm shadow-neon-cyan hover:scale-105 transition-all flex items-center gap-2 group"
              >
                <span>Explore Campus 3D</span>
                <Compass className="w-4 h-4 group-hover:rotate-45 transition-transform" />
              </button>

              <button
                onClick={() => onSelectView('dashboard')}
                className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/15 border border-cyan-500/40 text-white font-semibold text-sm backdrop-blur-md hover:border-cyan-400 transition-all flex items-center gap-2 shadow-glass"
              >
                <Cpu className="w-4 h-4 text-cyan-400" />
                <span>Launch AI OS</span>
              </button>

              <button
                onClick={onOpenVoiceModal}
                className="px-5 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-secondary-text hover:text-white font-medium text-sm transition-all flex items-center gap-2"
              >
                <Play className="w-4 h-4 text-purple-400" />
                <span>Voice Demo</span>
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* Feature Section Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-purple-400" /> Specialized Agent Fleet
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            8 Autonomous AI Agents Working as One
          </h2>
          <p className="text-secondary-text max-w-2xl mx-auto text-sm sm:text-base">
            Each agent specializes in a distinct layer of campus infrastructure, orchestrating data in micro-seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featureCards.map((card) => (
            <div
              key={card.id}
              onClick={() => {
                if (card.id === 'nav') onSelectView('map');
                else if (card.id === 'faculty') onSelectView('faculty');
                else if (card.id === 'schedule') onSelectView('schedule');
                else if (card.id === 'event') onSelectView('events');
                else if (card.id === 'transport') onSelectView('transport');
                else if (card.id === 'emergency') onSelectView('emergency');
                else if (card.id === 'hostel') onSelectView('hostel');
                else onSelectView('dashboard');
              }}
              className={`group cursor-pointer rounded-3xl p-6 glass-panel-interactive border ${card.border} relative overflow-hidden flex flex-col justify-between`}
            >
              {/* Top Card Icon & Stat */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${card.gradient} border border-white/10 group-hover:scale-110 transition-transform`}>
                    <card.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-300">
                    {card.stat}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                  {card.title}
                </h3>
                <p className="text-xs text-secondary-text leading-relaxed">
                  {card.desc}
                </p>
              </div>

              {/* Bottom mini animation line */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-cyan-400 group-hover:translate-x-1 transition-transform">
                <span>Launch Agent</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Multi-Agent Architecture Showcase Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-cyan-500/30 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">Multi-Agent Workflow Protocol</span>
              <h3 className="text-3xl font-extrabold text-white">
                Live Query Triangulation & Execution Graph
              </h3>
              <p className="text-secondary-text text-sm leading-relaxed">
                When you submit a natural language question, the Master Core Agent instantly decomposes the prompt, delegates sub-tasks to Navigation, Faculty, and Schedule agents simultaneously, and merges the responses with zero latency.
              </p>

              <div className="flex items-center gap-6 pt-2">
                <div>
                  <div className="text-2xl font-bold text-cyan-400 font-mono">14ms</div>
                  <div className="text-xs text-secondary-text">Avg Pipeline Latency</div>
                </div>
                <div className="w-px h-10 bg-white/10" />
                <div>
                  <div className="text-2xl font-bold text-purple-400 font-mono">99.8%</div>
                  <div className="text-xs text-secondary-text">Execution Accuracy</div>
                </div>
              </div>
            </div>

            {/* Architecture Node Visual */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="px-4 py-2 rounded-xl bg-cyan-500/20 border border-cyan-400 text-cyan-200 text-xs font-bold font-mono animate-pulse">
                  User Question
                </div>
                <ArrowRight className="w-4 h-4 text-cyan-400" />
                <div className="px-4 py-2 rounded-xl bg-purple-500/30 border border-purple-400 text-purple-200 text-xs font-bold font-mono">
                  Master Core AI
                </div>
              </div>

              <div className="w-full h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />

              <div className="grid grid-cols-3 gap-2 w-full">
                {['Nav AI', 'Faculty AI', 'Schedule AI'].map((name, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-center text-xs font-medium text-secondary-text">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block mr-1.5 animate-pulse" />
                    {name}
                  </div>
                ))}
              </div>

              <ArrowRight className="w-4 h-4 text-purple-400 rotate-90" />

              <div className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold text-xs shadow-neon-cyan">
                Synthesized 2032 OS Response
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
