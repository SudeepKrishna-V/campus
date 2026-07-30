import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Navigation, Compass, Layers, Info, ArrowRight, User, Calendar, ShieldAlert, Bus, Zap, Sparkles } from 'lucide-react';
import { Building, ViewType } from '../../types';
import { CAMPUS_BUILDINGS, FACULTY_MEMBERS, BUS_ROUTES } from '../../data/campusData';

interface MapViewProps {
  selectedBuildingId?: string;
  onSelectView: (view: ViewType) => void;
}

export const MapView: React.FC<MapViewProps> = ({ selectedBuildingId, onSelectView }) => {
  const [activeBuilding, setActiveBuilding] = useState<Building>(
    CAMPUS_BUILDINGS.find((b) => b.id === selectedBuildingId) || CAMPUS_BUILDINGS[0]
  );

  const [fromBuildingId, setFromBuildingId] = useState<string>('bldg-cs');
  const [toBuildingId, setToBuildingId] = useState<string>('bldg-dsp');
  const [isPathActive, setIsPathActive] = useState<boolean>(true);
  const [transportMode, setTransportMode] = useState<'walk' | 'shuttle'>('walk');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const fromBldg = CAMPUS_BUILDINGS.find((b) => b.id === fromBuildingId) || CAMPUS_BUILDINGS[1];
  const toBldg = CAMPUS_BUILDINGS.find((b) => b.id === toBuildingId) || CAMPUS_BUILDINGS[0];

  // Calculate distance & ETA
  const dx = toBldg.x - fromBldg.x;
  const dy = toBldg.y - fromBldg.y;
  const distanceMeter = Math.round(Math.sqrt(dx * dx + dy * dy) * 12);
  const walkTimeMin = Math.max(1, Math.round(distanceMeter / 60));
  const shuttleTimeMin = Math.max(1, Math.round(distanceMeter / 200));

  // Render 3D Canvas Isometric Map
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame: number;
    let time = 0;

    const render = () => {
      time += 0.03;
      const w = (canvas.width = canvas.parentElement?.clientWidth || 900);
      const h = (canvas.height = 580);

      ctx.clearRect(0, 0, w, h);

      // Grid background
      const gridSize = 40;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw Campus Road Corridors
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.2)';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(w * 0.15, h * 0.45);
      ctx.lineTo(w * 0.5, h * 0.3);
      ctx.lineTo(w * 0.85, h * 0.45);
      ctx.lineTo(w * 0.75, h * 0.75);
      ctx.lineTo(w * 0.25, h * 0.75);
      ctx.closePath();
      ctx.stroke();

      // Render Shortest Path Corridor if Active
      if (isPathActive) {
        const startX = (fromBldg.x / 100) * w;
        const startY = (fromBldg.y / 100) * h;
        const endX = (toBldg.x / 100) * w;
        const endY = (toBldg.y / 100) * h;

        ctx.save();
        ctx.strokeStyle = transportMode === 'walk' ? '#06B6D4' : '#8B5CF6';
        ctx.lineWidth = 4;
        ctx.setLineDash([10, 8]);
        ctx.lineDashOffset = -time * 25;
        ctx.shadowColor = ctx.strokeStyle;
        ctx.shadowBlur = 15;

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo((startX + endX) / 2, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        // Pulsating Destination Pin
        ctx.restore();
        ctx.beginPath();
        ctx.arc(endX, endY, 14 + Math.sin(time * 3) * 4, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(6, 182, 212, 0.3)';
        ctx.fill();
      }

      // Render Moving Shuttle Bus animation on road
      const busAngle = time * 0.5;
      const busX = w * 0.5 + Math.cos(busAngle) * (w * 0.3);
      const busY = h * 0.5 + Math.sin(busAngle) * (h * 0.2);

      ctx.beginPath();
      ctx.arc(busX, busY, 8, 0, Math.PI * 2);
      ctx.fillStyle = '#06B6D4';
      ctx.shadowColor = '#06B6D4';
      ctx.shadowBlur = 15;
      ctx.fill();

      // Draw Buildings (Isometric 3D Glowing Blocks)
      CAMPUS_BUILDINGS.forEach((bldg) => {
        const bx = (bldg.x / 100) * w;
        const by = (bldg.y / 100) * h;
        const isSelected = bldg.id === activeBuilding.id;

        // Building Shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.4)';
        ctx.beginPath();
        ctx.ellipse(bx, by + 12, 28, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        // Building Isometric Pillar Body
        const pillarHeight = isSelected ? 45 : 30;
        ctx.fillStyle = isSelected ? 'rgba(6, 182, 212, 0.4)' : 'rgba(11, 16, 38, 0.85)';
        ctx.strokeStyle = isSelected ? '#06B6D4' : bldg.category === 'emergency' ? '#EF4444' : 'rgba(255, 255, 255, 0.25)';
        ctx.lineWidth = isSelected ? 2.5 : 1.5;

        if (isSelected) {
          ctx.shadowColor = '#06B6D4';
          ctx.shadowBlur = 20;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.beginPath();
        ctx.rect(bx - 22, by - pillarHeight, 44, pillarHeight);
        ctx.fill();
        ctx.stroke();

        // Roof Glowing Cap
        ctx.fillStyle = isSelected ? '#06B6D4' : bldg.category === 'emergency' ? '#EF4444' : '#8B5CF6';
        ctx.beginPath();
        ctx.rect(bx - 22, by - pillarHeight, 44, 8);
        ctx.fill();

        // Label Tag
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 10px Plus Jakarta Sans';
        ctx.textAlign = 'center';
        ctx.fillText(bldg.code, bx, by + 25);
      });

      animFrame = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animFrame);
  }, [activeBuilding, fromBuildingId, toBuildingId, isPathActive, transportMode]);

  return (
    <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto space-y-6">
      
      {/* Top Header Controls */}
      <div className="glass-panel rounded-2xl p-4 border border-cyan-500/30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
            <Compass className="w-5 h-5 animate-spin-slow" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              Interactive 3D Campus Radar <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono">SPATIAL ENGINE</span>
            </h2>
            <p className="text-xs text-secondary-text">Micro-elevation pathfinding • Live shuttle bus radar • Indoor location lookup</p>
          </div>
        </div>

        {/* Pathfinding Route Selector */}
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-2xl p-1.5 text-xs">
          <span className="text-secondary-text pl-2 font-medium">Route:</span>
          <select
            value={fromBuildingId}
            onChange={(e) => setFromBuildingId(e.target.value)}
            className="bg-[#050816] text-white px-2.5 py-1.5 rounded-xl border border-white/10 outline-none text-xs"
          >
            {CAMPUS_BUILDINGS.map((b) => (
              <option key={b.id} value={b.id}>{b.name} ({b.code})</option>
            ))}
          </select>
          <ArrowRight className="w-4 h-4 text-cyan-400" />
          <select
            value={toBuildingId}
            onChange={(e) => setToBuildingId(e.target.value)}
            className="bg-[#050816] text-white px-2.5 py-1.5 rounded-xl border border-white/10 outline-none text-xs"
          >
            {CAMPUS_BUILDINGS.map((b) => (
              <option key={b.id} value={b.id}>{b.name} ({b.code})</option>
            ))}
          </select>

          <button
            onClick={() => setIsPathActive(!isPathActive)}
            className={`px-3 py-1.5 rounded-xl font-bold transition-all ${isPathActive ? 'bg-cyan-500 text-white shadow-neon-cyan' : 'bg-white/10 text-secondary-text'}`}
          >
            {isPathActive ? 'Route Active' : 'Plot Path'}
          </button>
        </div>
      </div>

      {/* Main Map & Building Drawer Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Interactive 3D Canvas Map Canvas */}
        <div className="lg:col-span-8 glass-panel rounded-3xl p-4 border border-white/10 relative min-h-[580px] overflow-hidden flex flex-col justify-between">
          <canvas ref={canvasRef} className="w-full h-[520px] rounded-2xl cursor-pointer" />

          {/* Canvas Floating Overlay Controls */}
          <div className="absolute top-8 left-8 flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-xl bg-[#0B1026]/90 border border-cyan-500/40 backdrop-blur-md text-xs font-mono text-cyan-300 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>LIVE SHUTTLE 01: APPROACHING DSP LAB</span>
            </div>
          </div>

          {/* Quick Select Pill Buttons */}
          <div className="absolute bottom-8 left-8 right-8 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {CAMPUS_BUILDINGS.map((bldg) => (
              <button
                key={bldg.id}
                onClick={() => setActiveBuilding(bldg)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${activeBuilding.id === bldg.id ? 'bg-cyan-500 text-white shadow-neon-cyan border border-cyan-300' : 'bg-[#0B1026]/80 text-secondary-text hover:text-white border border-white/10'}`}
              >
                {bldg.code} — {bldg.name}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Building Details Drawer */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Building Card */}
          <div className="glass-panel rounded-3xl p-6 border border-cyan-500/30 space-y-4">
            <div className="relative h-44 rounded-2xl overflow-hidden border border-white/10">
              <img src={activeBuilding.image} alt={activeBuilding.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1026] via-transparent to-transparent" />
              <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-cyan-500/30 text-cyan-200 text-xs font-mono font-bold border border-cyan-400 backdrop-blur-md">
                {activeBuilding.code}
              </span>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white mb-1">{activeBuilding.name}</h3>
              <p className="text-xs text-secondary-text leading-relaxed">{activeBuilding.description}</p>
            </div>

            {/* Telemetry Stats */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-[10px] text-secondary-text uppercase font-mono">Live Occupancy</div>
                <div className="text-xl font-bold text-cyan-400">{activeBuilding.occupancy}% Full</div>
              </div>
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                <div className="text-[10px] text-secondary-text uppercase font-mono">Building Height</div>
                <div className="text-xl font-bold text-purple-400">{activeBuilding.height}m</div>
              </div>
            </div>

            {/* Active Faculty inside */}
            {activeBuilding.activeFaculty && activeBuilding.activeFaculty.length > 0 && (
              <div className="space-y-2 pt-2">
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-purple-400" /> Active Faculty On Site
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeBuilding.activeFaculty.map((fac, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-xl bg-purple-500/20 text-purple-300 text-xs font-medium border border-purple-500/30">
                      {fac}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Distance & Routing Details Card */}
          <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-3">
            <div className="text-xs font-bold text-white flex items-center gap-2">
              <Navigation className="w-4 h-4 text-cyan-400" /> Path Telemetry: {fromBldg.code} ➔ {toBldg.code}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/30">
                <div className="text-[10px] font-mono text-cyan-300">WALKING ETA</div>
                <div className="text-lg font-bold text-white">{walkTimeMin} min ({distanceMeter}m)</div>
              </div>
              <div className="p-3 rounded-2xl bg-purple-500/10 border border-purple-500/30">
                <div className="text-[10px] font-mono text-purple-300">SHUTTLE ETA</div>
                <div className="text-lg font-bold text-white">{shuttleTimeMin} min (Express)</div>
              </div>
            </div>

            <button
              onClick={() => onSelectView('dashboard')}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-xs shadow-neon-cyan hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              <span>Send Route to AI Assistant</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
