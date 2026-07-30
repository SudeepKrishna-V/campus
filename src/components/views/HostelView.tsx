import React, { useState } from 'react';
import { Home, Sparkles, User, Utensils, Wrench, CheckCircle2, Clock, Plus } from 'lucide-react';
import { ViewType } from '../../types';
import { HOSTEL_DATA } from '../../data/campusData';

interface HostelViewProps {
  onSelectView: (view: ViewType) => void;
}

export const HostelView: React.FC<HostelViewProps> = ({ onSelectView }) => {
  const [complaints, setComplaints] = useState(HOSTEL_DATA.recentComplaints);
  const [newIssue, setNewIssue] = useState('');
  const [showLogModal, setShowLogModal] = useState(false);

  const handleAddComplaint = () => {
    if (!newIssue.trim()) return;
    setComplaints([
      { id: `cmp-${Date.now()}`, issue: newIssue, status: 'In Progress', date: 'Just now' },
      ...complaints
    ]);
    setNewIssue('');
    setShowLogModal(false);
  };

  return (
    <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto space-y-6">
      
      {/* Header */}
      <div className="glass-panel rounded-2xl p-6 border border-pink-500/30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-pink-500/20 text-pink-400 border border-pink-500/40">
            <Home className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              Smart Hostel & Nutri-Mess Dashboard <span className="text-xs px-2.5 py-0.5 rounded-full bg-pink-500/20 text-pink-300 font-mono">HOSTEL AI ACTIVE</span>
            </h2>
            <p className="text-xs text-secondary-text">Room environmental controls, laundry washer live timers, and macro mess menu</p>
          </div>
        </div>

        <div className="text-right">
          <div className="text-xs text-secondary-text font-mono">YOUR RESIDENCE</div>
          <div className="text-lg font-bold text-white">{HOSTEL_DATA.hostelName} • {HOSTEL_DATA.roomNumber}</div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Roommate & Laundry */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Roommate Card */}
          <div className="glass-panel rounded-3xl p-6 border border-pink-500/30 space-y-4">
            <div className="text-xs font-mono text-pink-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <User className="w-4 h-4" /> Roommate AI Match Profile
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-600 flex items-center justify-center text-white font-bold text-xl shadow-neon-pink">
                DZ
              </div>
              <div>
                <div className="text-lg font-bold text-white">{HOSTEL_DATA.roommate.name}</div>
                <div className="text-xs text-secondary-text">{HOSTEL_DATA.roommate.branch}</div>
                <div className="text-xs font-bold text-emerald-400 font-mono mt-1">
                  {HOSTEL_DATA.roommate.compatibility}% Compatibility Score
                </div>
              </div>
            </div>
          </div>

          {/* Real-time Laundry Telemetry */}
          <div className="glass-panel rounded-3xl p-6 border border-cyan-500/30 space-y-4">
            <div className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Clock className="w-4 h-4" /> Live Laundry Machine Telemetry
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                <div className="text-[10px] text-secondary-text font-mono">WASHERS FREE</div>
                <div className="text-2xl font-bold text-cyan-400">{HOSTEL_DATA.laundryStatus.washerAvailable} / {HOSTEL_DATA.laundryStatus.totalWashers}</div>
              </div>

              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
                <div className="text-[10px] text-secondary-text font-mono">DRYERS FREE</div>
                <div className="text-2xl font-bold text-purple-400">{HOSTEL_DATA.laundryStatus.dryerAvailable} / {HOSTEL_DATA.laundryStatus.totalDryers}</div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-xs flex items-center justify-between text-cyan-200">
              <span>My Washer #3 Status:</span>
              <span className="font-mono font-bold text-white">{HOSTEL_DATA.laundryStatus.myWasherTimerMin} min remaining</span>
            </div>
          </div>

        </div>

        {/* Center/Right Column: Smart Mess Menu & Complaints */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Today's Mess Menu Card */}
          <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Utensils className="w-5 h-5 text-amber-400" /> Today's Smart Mess Menu (Nutri-Radar)
              </h3>
              <span className="text-xs font-mono text-amber-300 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400">
                {HOSTEL_DATA.messMenu.calorieEst} kcal Target
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Breakfast */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="text-xs font-mono font-bold text-cyan-400 uppercase">Breakfast (07:30 - 09:30)</div>
                <ul className="space-y-1.5 text-xs text-white">
                  {HOSTEL_DATA.messMenu.breakfast.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Lunch */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="text-xs font-mono font-bold text-purple-400 uppercase">Lunch (12:30 - 02:30)</div>
                <ul className="space-y-1.5 text-xs text-white">
                  {HOSTEL_DATA.messMenu.lunch.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Dinner */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <div className="text-xs font-mono font-bold text-pink-400 uppercase">Dinner (07:30 - 09:30)</div>
                <ul className="space-y-1.5 text-xs text-white">
                  {HOSTEL_DATA.messMenu.dinner.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>

          {/* Room Maintenance Ticket Logger */}
          <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Wrench className="w-5 h-5 text-purple-400" /> Maintenance & AI Triage Tickets
              </h3>
              <button
                onClick={() => setShowLogModal(!showLogModal)}
                className="px-3.5 py-1.5 rounded-xl bg-purple-500/20 text-purple-300 font-bold text-xs border border-purple-400 hover:bg-purple-500/30 transition-all flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" /> Log Ticket
              </button>
            </div>

            {showLogModal && (
              <div className="p-4 rounded-2xl bg-white/5 border border-purple-500/40 space-y-3 animate-fadeIn">
                <input
                  type="text"
                  placeholder="Describe maintenance issue (e.g. AC Bio-Sensor, Smart Window Tint...)"
                  value={newIssue}
                  onChange={(e) => setNewIssue(e.target.value)}
                  className="w-full bg-[#050816] text-white p-3 rounded-xl border border-white/10 outline-none text-xs"
                />
                <div className="flex items-center justify-end gap-2">
                  <button onClick={() => setShowLogModal(false)} className="px-3 py-1.5 text-xs text-secondary-text">Cancel</button>
                  <button onClick={handleAddComplaint} className="px-4 py-1.5 rounded-xl bg-purple-500 text-white font-bold text-xs shadow-neon-purple">
                    Submit to AI Triage
                  </button>
                </div>
              </div>
            )}

            <div className="space-y-2">
              {complaints.map((c) => (
                <div key={c.id} className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white">{c.issue}</div>
                    <div className="text-[11px] text-secondary-text">{c.date}</div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full font-mono text-[10px] font-bold ${c.status === 'Resolved' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>
                    {c.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
