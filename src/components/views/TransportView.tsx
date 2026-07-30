import React from 'react';
import { Bus, MapPin, Clock, Users, ArrowRight, Zap, RefreshCw } from 'lucide-react';
import { ViewType } from '../../types';
import { BUS_ROUTES } from '../../data/campusData';

interface TransportViewProps {
  onSelectView: (view: ViewType) => void;
}

export const TransportView: React.FC<TransportViewProps> = ({ onSelectView }) => {
  return (
    <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto space-y-6">
      
      {/* Header */}
      <div className="glass-panel rounded-2xl p-6 border border-cyan-500/30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
            <Bus className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              Electric Shuttle Radar & Live Telemetry <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono">TRANSPORT AI ACTIVE</span>
            </h2>
            <p className="text-xs text-secondary-text">Second-by-second shuttle GPS positions, seat capacity visual sensors, and route loops</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={() => onSelectView('map')} className="px-4 py-2.5 rounded-xl bg-cyan-500 text-white font-bold text-xs shadow-neon-cyan flex items-center gap-2">
            <MapPin className="w-4 h-4" /> View Live GPS Map
          </button>
        </div>
      </div>

      {/* Bus Telemetry Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {BUS_ROUTES.map((bus) => (
          <div key={bus.id} className="glass-panel-interactive rounded-3xl p-6 border border-cyan-500/30 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
                  <Bus className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{bus.busNumber}</h3>
                  <div className="text-xs text-cyan-300 font-medium">{bus.name}</div>
                </div>
              </div>

              <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold ${bus.status === 'Approaching' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400 animate-pulse' : 'bg-emerald-500/20 text-emerald-300'}`}>
                {bus.status}
              </span>
            </div>

            {/* Current & Next Stop */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 text-xs">
              <div className="flex items-center justify-between text-secondary-text">
                <span>Current Stop:</span>
                <span className="text-white font-bold">{bus.currentStop}</span>
              </div>
              <div className="flex items-center justify-between text-secondary-text">
                <span>Next Arrival Stop:</span>
                <span className="text-cyan-300 font-bold">{bus.nextStop}</span>
              </div>
              <div className="flex items-center justify-between text-secondary-text pt-1 font-mono">
                <span>Arrival Countdown:</span>
                <span className="text-xl font-extrabold text-cyan-400">{bus.etaNextStopMin} min</span>
              </div>
            </div>

            {/* Seat Capacity Bar */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-secondary-text">Seat Capacity ({bus.seatsAvailable} Left)</span>
                <span className="text-white font-bold">{bus.seatsAvailable} / {bus.totalSeats} Available</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                  style={{ width: `${((bus.totalSeats - bus.seatsAvailable) / bus.totalSeats) * 100}%` }}
                />
              </div>
            </div>

            <button
              onClick={() => onSelectView('dashboard')}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs shadow-neon-cyan hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              <span>Request Pick-up at Next Stop</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
