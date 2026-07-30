import React, { useState, useEffect } from 'react';
import { Search, MapPin, User, Calendar, Bus, ShieldAlert, Cpu, Sparkles, X, ArrowRight, CornerDownLeft } from 'lucide-react';
import { ViewType } from '../../types';
import { CAMPUS_BUILDINGS, FACULTY_MEMBERS, CAMPUS_EVENTS, AI_AGENTS } from '../../data/campusData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectView: (view: ViewType) => void;
  onSelectBuilding?: (buildingId: string) => void;
  onSelectQuery?: (query: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectView,
  onSelectBuilding,
  onSelectQuery,
}) => {
  const [search, setSearch] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open handled by parent or state trigger
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredBuildings = CAMPUS_BUILDINGS.filter(
    (b) => b.name.toLowerCase().includes(search.toLowerCase()) || b.code.toLowerCase().includes(search.toLowerCase())
  );

  const filteredFaculty = FACULTY_MEMBERS.filter(
    (f) => f.name.toLowerCase().includes(search.toLowerCase()) || f.department.toLowerCase().includes(search.toLowerCase())
  );

  const filteredEvents = CAMPUS_EVENTS.filter((e) => e.title.toLowerCase().includes(search.toLowerCase()));

  const quickActions = [
    { title: 'Navigate to DSP Robotics Lab', icon: MapPin, action: () => { onSelectView('map'); if (onSelectBuilding) onSelectBuilding('bldg-dsp'); onClose(); } },
    { title: 'Ask Master AI: Where is my next class?', icon: Cpu, action: () => { onSelectView('dashboard'); if (onSelectQuery) onSelectQuery('Where is my next class?'); onClose(); } },
    { title: 'Trigger Campus Emergency SOS', icon: ShieldAlert, action: () => { onSelectView('emergency'); onClose(); } },
    { title: 'Check Real-time Shuttle Bus Telemetry', icon: Bus, action: () => { onSelectView('transport'); onClose(); } },
    { title: 'View Hostel Laundry & Mess Menu', icon: Sparkles, action: () => { onSelectView('hostel'); onClose(); } },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-md animate-fadeIn">
      <div 
        className="w-full max-w-2xl bg-[#0B1026]/95 border border-cyan-500/30 rounded-2xl shadow-2xl overflow-hidden glass-panel"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="relative flex items-center px-4 py-3.5 border-b border-white/10">
          <Search className="w-5 h-5 text-cyan-400 mr-3 animate-pulse" />
          <input
            type="text"
            placeholder="Type a command, building, faculty, or question... (Press Esc to close)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-white placeholder-secondary-text outline-none text-base font-medium"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 text-secondary-text hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="max-h-[420px] overflow-y-auto p-3 space-y-4">
          {/* Quick Actions */}
          {!search && (
            <div>
              <div className="text-xs font-semibold text-cyan-400 uppercase tracking-wider px-3 mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Suggested Quick Actions
              </div>
              <div className="space-y-1">
                {quickActions.map((act, idx) => (
                  <button
                    key={idx}
                    onClick={act.action}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-cyan-500/10 hover:border-cyan-500/30 border border-transparent transition-all group text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-white/5 group-hover:bg-cyan-500/20 text-cyan-400 transition-colors">
                        <act.icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium text-white group-hover:text-cyan-200">{act.title}</span>
                    </div>
                    <CornerDownLeft className="w-4 h-4 text-white/40 group-hover:text-cyan-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Buildings Search Results */}
          {filteredBuildings.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-purple-400 uppercase tracking-wider px-3 mb-2 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" /> Campus Buildings & Labs
              </div>
              <div className="space-y-1">
                {filteredBuildings.map((bldg) => (
                  <button
                    key={bldg.id}
                    onClick={() => {
                      onSelectView('map');
                      if (onSelectBuilding) onSelectBuilding(bldg.id);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-purple-500/10 hover:border-purple-500/30 border border-transparent transition-all group text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white flex items-center gap-2">
                          {bldg.name}
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono">{bldg.code}</span>
                        </div>
                        <div className="text-xs text-secondary-text line-clamp-1">{bldg.description}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Faculty Results */}
          {filteredFaculty.length > 0 && (
            <div>
              <div className="text-xs font-semibold text-blue-400 uppercase tracking-wider px-3 mb-2 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" /> Faculty Directory
              </div>
              <div className="space-y-1">
                {filteredFaculty.map((fac) => (
                  <button
                    key={fac.id}
                    onClick={() => {
                      onSelectView('faculty');
                      onClose();
                    }}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-blue-500/10 hover:border-blue-500/30 border border-transparent transition-all group text-left"
                  >
                    <div className="flex items-center gap-3">
                      <img src={fac.avatar} alt={fac.name} className="w-8 h-8 rounded-full object-cover border border-blue-500/30" />
                      <div>
                        <div className="text-sm font-medium text-white">{fac.name}</div>
                        <div className="text-xs text-secondary-text">{fac.title} • {fac.roomNumber}</div>
                      </div>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-md bg-blue-500/20 text-blue-300 font-medium">
                      {fac.status}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* View Shortcuts */}
          <div>
            <div className="text-xs font-semibold text-secondary-text uppercase tracking-wider px-3 mb-2">
              System Modules
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Jarvis AI Command OS', view: 'dashboard' as ViewType, icon: Cpu },
                { label: '3D Campus Radar Map', view: 'map' as ViewType, icon: MapPin },
                { label: 'Specialized Agent Fleet', view: 'agents' as ViewType, icon: Sparkles },
                { label: 'Schedule & Attendance', view: 'schedule' as ViewType, icon: Calendar },
                { label: 'Smart Shuttle Transit', view: 'transport' as ViewType, icon: Bus },
                { label: 'Emergency Safety Radar', view: 'emergency' as ViewType, icon: ShieldAlert },
              ].map((m, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    onSelectView(m.view);
                    onClose();
                  }}
                  className="flex items-center gap-2.5 p-2.5 rounded-xl bg-white/5 hover:bg-cyan-500/15 border border-white/10 hover:border-cyan-500/40 text-left transition-all group"
                >
                  <m.icon className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-medium text-white">{m.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-white/5 border-t border-white/10 flex items-center justify-between text-xs text-secondary-text">
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 rounded bg-white/10 font-mono text-[10px]">Ctrl + K</span> to toggle anytime
          </div>
          <span>CampusKnights Neural OS v3.2</span>
        </div>
      </div>
    </div>
  );
};
