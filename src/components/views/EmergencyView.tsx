import React, { useState, useEffect } from 'react';
import { ShieldAlert, PhoneCall, MapPin, AlertCircle, CheckCircle2, Siren, Flame, Shield, HeartPulse } from 'lucide-react';
import { ViewType } from '../../types';
import { EMERGENCY_CONTACTS } from '../../data/campusData';

interface EmergencyViewProps {
  onSelectView: (view: ViewType) => void;
}

export const EmergencyView: React.FC<EmergencyViewProps> = ({ onSelectView }) => {
  const [sosTriggered, setSosTriggered] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [dispatched, setDispatched] = useState(false);

  useEffect(() => {
    let timer: any;
    if (sosTriggered && countdown > 0) {
      timer = setInterval(() => setCountdown((prev) => prev - 1), 1000);
    } else if (sosTriggered && countdown === 0) {
      setDispatched(true);
    }
    return () => clearInterval(timer);
  }, [sosTriggered, countdown]);

  const handleStartSOS = () => {
    setSosTriggered(true);
    setCountdown(3);
    setDispatched(false);
  };

  const handleCancelSOS = () => {
    setSosTriggered(false);
    setCountdown(3);
    setDispatched(false);
  };

  return (
    <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto space-y-6">
      
      {/* Header */}
      <div className="glass-panel rounded-2xl p-6 border border-red-500/40 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-red-500/20 text-red-400 border border-red-500/50">
            <ShieldAlert className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              Emergency Sentinel & Rapid SOS Dispatch <span className="text-xs px-2.5 py-0.5 rounded-full bg-red-500/20 text-red-300 font-mono">EMERGENCY AI ACTIVE</span>
            </h2>
            <p className="text-xs text-secondary-text">Instant 3D indoor GPS triangulation, security drone dispatch, and safe corridor routing</p>
          </div>
        </div>

        <div className="text-right">
          <div className="text-xs text-red-400 font-mono font-bold">24/7 GUARDIAN PROTOCOL</div>
          <div className="text-sm font-bold text-white">Campus Wide Active Protection</div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Big Interactive SOS Trigger Button */}
        <div className="lg:col-span-5 glass-panel rounded-3xl p-8 border border-red-500/40 flex flex-col items-center justify-center text-center space-y-6 relative overflow-hidden">
          
          <div className="space-y-2">
            <h3 className="text-2xl font-extrabold text-white">Emergency SOS Beacon</h3>
            <p className="text-xs text-secondary-text max-w-xs">
              Pressing SOS immediately broadcasts your precise indoor 3D coordinates to Campus Security & Medical Response.
            </p>
          </div>

          {/* Big Glowing Red SOS Button */}
          {!sosTriggered ? (
            <button
              onClick={handleStartSOS}
              className="relative w-48 h-48 rounded-full bg-gradient-to-tr from-red-600 via-rose-600 to-red-500 text-white font-extrabold text-4xl shadow-2xl flex flex-col items-center justify-center gap-2 hover:scale-105 transition-all group border-4 border-red-400/50"
            >
              <span className="group-hover:scale-110 transition-transform">SOS</span>
              <span className="text-xs font-mono font-medium text-red-200">HOLD FOR ALERT</span>
              <div className="absolute -inset-4 rounded-full border-2 border-red-500/40 animate-ping pointer-events-none" />
            </button>
          ) : !dispatched ? (
            <div className="flex flex-col items-center space-y-4 animate-fadeIn">
              <div className="text-6xl font-extrabold text-red-400 font-mono animate-bounce">{countdown}</div>
              <div className="text-sm font-bold text-white">Broadcasting Emergency Signal in {countdown}s...</div>
              <button
                onClick={handleCancelSOS}
                className="px-6 py-2.5 rounded-xl bg-white/10 text-white font-bold text-xs border border-white/20 hover:bg-white/20"
              >
                CANCEL ALERT
              </button>
            </div>
          ) : (
            <div className="p-6 rounded-3xl bg-red-500/20 border border-red-500/50 text-center space-y-3 animate-fadeIn">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto animate-bounce" />
              <div className="text-lg font-bold text-white">DISPATCH PROTOCOL EXECUTED!</div>
              <div className="text-xs text-red-200">
                Security Drone #04 & Medical Squad dispatched to your GPS location (ETA: 1 min 40s). Stay calm.
              </div>
              <button
                onClick={handleCancelSOS}
                className="px-6 py-2 rounded-xl bg-red-500 text-white text-xs font-bold shadow-neon-pink"
              >
                Reset Beacon
              </button>
            </div>
          )}

          <div className="text-[11px] font-mono text-secondary-text">
            GPS Location: Lat 40.7128 • Long -74.0060 (Zone 4)
          </div>
        </div>

        {/* Right Column: 24/7 Hotline Cards & Fire Exit Info */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Hotline Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {EMERGENCY_CONTACTS.map((c) => (
              <div key={c.id} className="glass-panel-interactive rounded-2xl p-5 border border-red-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {c.type === 'medical' && <HeartPulse className="w-5 h-5 text-red-400" />}
                    {c.type === 'security' && <Shield className="w-5 h-5 text-cyan-400" />}
                    {c.type === 'fire' && <Flame className="w-5 h-5 text-amber-400" />}
                    {c.type === 'counseling' && <Siren className="w-5 h-5 text-purple-400" />}
                    <h4 className="font-bold text-white text-sm">{c.title}</h4>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-red-500/20 text-red-300 font-mono">
                    ETA {c.etaMin}m
                  </span>
                </div>

                <div className="text-xs text-secondary-text">{c.location}</div>

                <a
                  href={`tel:${c.phone}`}
                  className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-red-500/20 border border-white/10 text-xs font-bold text-white flex items-center justify-center gap-2 transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-red-400" />
                  <span>Call {c.phone}</span>
                </a>
              </div>
            ))}
          </div>

          {/* Fire Exit & Corridor Info */}
          <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-3">
            <div className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-4 h-4" /> Nearest Fire Exit & Safe Corridor
            </div>
            <p className="text-xs text-secondary-text leading-relaxed">
              From your current location, Stairwell B (East Corridor) is 18 meters to your right. Automated pressurized smoke doors are currently unlocked and active.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
