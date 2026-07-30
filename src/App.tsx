import React, { useState } from 'react';
import { ViewType } from './types';
import { AuroraBackground } from './components/common/AuroraBackground';
import { Navbar } from './components/navigation/Navbar';
import { CommandPalette } from './components/common/CommandPalette';
import { VoiceModal } from './components/common/VoiceModal';
import { LandingView } from './components/views/LandingView';
import { DashboardView } from './components/views/DashboardView';
import { MapView } from './components/views/MapView';
import { AgentsView } from './components/views/AgentsView';
import { FacultyView } from './components/views/FacultyView';
import { ScheduleView } from './components/views/ScheduleView';
import { EventsView } from './components/views/EventsView';
import { TransportView } from './components/views/TransportView';
import { HostelView } from './components/views/HostelView';
import { EmergencyView } from './components/views/EmergencyView';
import { AnalyticsView } from './components/views/AnalyticsView';
import { X, Lock, Shield, Cpu, ArrowRight } from 'lucide-react';


export function App() {
  const [currentView, setCurrentView] = useState<ViewType>('landing');
  const [selectedBuildingId, setSelectedBuildingId] = useState<string>('bldg-dsp');

  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);

  const handleSelectBuilding = (bldgId: string) => {
    setSelectedBuildingId(bldgId);
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white relative selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Interactive Aurora & Starfield Background Canvas */}
      <AuroraBackground />

      {/* Top Glass Navbar */}
      <Navbar
        currentView={currentView}
        onSelectView={setCurrentView}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        onOpenVoiceModal={() => setIsVoiceModalOpen(true)}
        onOpenSignIn={() => setIsSignInOpen(true)}
      />

      {/* View Router */}
      <main className="relative z-10">
        {currentView === 'landing' && (
          <LandingView
            onSelectView={setCurrentView}
            onOpenVoiceModal={() => setIsVoiceModalOpen(true)}
          />
        )}

        {currentView === 'dashboard' && (
          <DashboardView
            onSelectView={setCurrentView}
            onOpenVoiceModal={() => setIsVoiceModalOpen(true)}
          />
        )}

        {currentView === 'map' && (
          <MapView
            selectedBuildingId={selectedBuildingId}
            onSelectView={setCurrentView}
          />
        )}

        {currentView === 'agents' && (
          <AgentsView onSelectView={setCurrentView} />
        )}

        {currentView === 'faculty' && (
          <FacultyView
            onSelectView={setCurrentView}
            onSelectBuilding={handleSelectBuilding}
          />
        )}

        {currentView === 'schedule' && (
          <ScheduleView
            onSelectView={setCurrentView}
            onSelectBuilding={handleSelectBuilding}
          />
        )}

        {currentView === 'events' && (
          <EventsView
            onSelectView={setCurrentView}
            onSelectBuilding={handleSelectBuilding}
          />
        )}

        {currentView === 'transport' && (
          <TransportView onSelectView={setCurrentView} />
        )}

        {currentView === 'hostel' && (
          <HostelView onSelectView={setCurrentView} />
        )}

        {currentView === 'emergency' && (
          <EmergencyView onSelectView={setCurrentView} />
        )}

        {currentView === 'analytics' && (
          <div className="pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <AnalyticsView />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 px-4 text-center text-xs text-secondary-text bg-[#050816]/90 backdrop-blur-md mt-16">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-bold text-white">
            <Shield className="w-4 h-4 text-cyan-400" />
            <span>CampusKnights AI Operating System © 2032</span>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={() => setCurrentView('landing')} className="hover:text-white transition-colors">Overview</button>
            <button onClick={() => setCurrentView('dashboard')} className="hover:text-white transition-colors">Jarvis AI</button>
            <button onClick={() => setCurrentView('map')} className="hover:text-white transition-colors">3D Map</button>
            <button onClick={() => setCurrentView('emergency')} className="text-red-400 hover:underline">SOS Emergency</button>
          </div>

          <div className="text-[11px] font-mono text-cyan-400">
            Powered by 8 Autonomous Neural Agents
          </div>
        </div>
      </footer>

      {/* Global Command Palette Modal (Ctrl+K) */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectView={setCurrentView}
        onSelectBuilding={handleSelectBuilding}
      />

      {/* Global Voice Assistant Modal */}
      <VoiceModal
        isOpen={isVoiceModalOpen}
        onClose={() => setIsVoiceModalOpen(false)}
        onVoiceCommandSubmit={() => setCurrentView('dashboard')}
      />

      {/* Sign In Modal */}
      {isSignInOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-lg animate-fadeIn">
          <div className="w-full max-w-md bg-[#0B1026] border border-cyan-500/40 rounded-3xl p-6 shadow-2xl glass-panel relative text-left space-y-5">
            <button
              onClick={() => setIsSignInOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-secondary-text hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Student Biometric Login</h3>
                <div className="text-xs text-secondary-text">CampusKnights Neural Auth v3.2</div>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-secondary-text font-mono mb-1 block">STUDENT NEURAL ID</label>
                <input
                  type="text"
                  defaultValue="alex.mercer@campusknights.edu"
                  className="w-full bg-[#050816] text-white p-3 rounded-xl border border-white/10 outline-none text-xs"
                />
              </div>

              <div>
                <label className="text-xs text-secondary-text font-mono mb-1 block">BIOMETRIC PASSKEY</label>
                <input
                  type="password"
                  defaultValue="••••••••••••"
                  className="w-full bg-[#050816] text-white p-3 rounded-xl border border-white/10 outline-none text-xs"
                />
              </div>
            </div>

            <button
              onClick={() => {
                setIsSignInOpen(false);
                setCurrentView('dashboard');
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs shadow-neon-cyan hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              <span>Authenticate & Launch OS</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
export default App;
