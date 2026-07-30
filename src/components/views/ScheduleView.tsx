import React from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle2, AlertTriangle, Sparkles, MapPin, ArrowRight } from 'lucide-react';
import { ViewType } from '../../types';
import { TODAY_CLASSES } from '../../data/campusData';

interface ScheduleViewProps {
  onSelectView: (view: ViewType) => void;
  onSelectBuilding?: (bldgId: string) => void;
}

export const ScheduleView: React.FC<ScheduleViewProps> = ({ onSelectView, onSelectBuilding }) => {
  const overallAttendance = 92;

  const exams = [
    { name: 'Neural DSP Mid-Term Exam', date: 'In 3 Days', room: 'DSP Lab 304', match: 'Target 90%+ Attendance Safety' },
    { name: 'Quantum Computing Final Defense', date: 'In 9 Days', room: 'Knowledge Hub', match: 'Project Milestone Complete' },
  ];

  return (
    <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto space-y-6">
      
      {/* Header & Attendance Summary */}
      <div className="glass-panel rounded-2xl p-6 border border-cyan-500/30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
            <CalendarIcon className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              Apple 2032 Smart Schedule & Attendance Ring <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono">SCHEDULE AI ACTIVE</span>
            </h2>
            <p className="text-xs text-secondary-text">Automated class sync, attendance ring safety predictors, and study timeline</p>
          </div>
        </div>

        {/* Circular Attendance Ring Meter */}
        <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-3">
          <div className="relative w-14 h-14 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="28" cy="28" r="22" stroke="rgba(255,255,255,0.1)" strokeWidth="5" fill="transparent" />
              <circle
                cx="28"
                cy="28"
                r="22"
                stroke="#10B981"
                strokeWidth="5"
                strokeDasharray={2 * Math.PI * 22}
                strokeDashoffset={2 * Math.PI * 22 * (1 - overallAttendance / 100)}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>
            <span className="absolute text-xs font-bold text-emerald-400 font-mono">{overallAttendance}%</span>
          </div>

          <div>
            <div className="text-xs font-bold text-white">Attendance Safety Score</div>
            <div className="text-[11px] text-emerald-400 font-medium">Safe to skip 1 class if needed</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Today's Timeline & Upcoming Exams */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Timeline View */}
        <div className="lg:col-span-8 glass-panel rounded-3xl p-6 border border-white/10 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-cyan-400" /> Today's Class Schedule (Monday, July 27)
            </h3>
            <span className="text-xs font-mono text-cyan-300 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400">
              4 CLASSES TOTAL
            </span>
          </div>

          {/* Vertical Timeline Items */}
          <div className="space-y-4 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
            {TODAY_CLASSES.map((cls) => (
              <div key={cls.id} className="relative pl-10">
                {/* Timeline Circle Bullet */}
                <div className={`absolute left-2.5 top-3 w-3 h-3 rounded-full transform -translate-x-1/2 ${cls.status === 'in-progress' ? 'bg-cyan-400 shadow-neon-cyan animate-ping' : cls.status === 'completed' ? 'bg-emerald-400' : 'bg-purple-400'}`} />

                <div className="glass-panel-interactive rounded-2xl p-5 border border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-md bg-white/10 text-cyan-300">
                        {cls.courseCode}
                      </span>
                      <h4 className="text-base font-bold text-white">{cls.courseName}</h4>
                    </div>
                    <div className="text-xs text-secondary-text">{cls.instructor} • {cls.room}</div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-sm font-bold text-white font-mono">{cls.time}</div>
                      <div className="text-[11px] text-emerald-400 font-mono">{cls.attendancePercent}% Attendance</div>
                    </div>

                    <button
                      onClick={() => {
                        onSelectView('map');
                        if (onSelectBuilding) onSelectBuilding(cls.buildingId);
                      }}
                      className="p-2.5 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 transition-all"
                      title="Route to Room"
                    >
                      <MapPin className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar: Upcoming Exams & AI Study Recommendations */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Exam Countdown Card */}
          <div className="glass-panel rounded-3xl p-6 border border-purple-500/30 space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-purple-400" /> Upcoming Exam Deadlines
            </h3>

            <div className="space-y-3">
              {exams.map((ex, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex items-center justify-between font-bold text-white text-sm">
                    <span>{ex.name}</span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-mono">
                      {ex.date}
                    </span>
                  </div>
                  <div className="text-xs text-secondary-text">Location: {ex.room}</div>
                  <div className="text-[11px] text-emerald-400 font-mono">{ex.match}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Schedule AI Insight Card */}
          <div className="glass-panel rounded-3xl p-6 border border-cyan-500/30 space-y-3">
            <div className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> Schedule AI Study Insight
            </div>
            <p className="text-xs text-secondary-text leading-relaxed">
              Schedule AI detected a 3-hour study gap between 12:30 PM and 02:00 PM. Pod #04 in Cybernetic Knowledge Hub is reserved for your Quantum study sprint.
            </p>
            <button
              onClick={() => onSelectView('dashboard')}
              className="w-full py-2.5 rounded-xl bg-cyan-500/20 text-cyan-300 font-bold text-xs border border-cyan-400 hover:bg-cyan-500/30 transition-all flex items-center justify-center gap-2"
            >
              <span>Sync Study Slot to Calendar</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
