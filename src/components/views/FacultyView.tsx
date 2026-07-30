import React, { useState } from 'react';
import { GraduationCap, MapPin, Mail, Clock, BookOpen, Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ViewType, FacultyMember } from '../../types';
import { FACULTY_MEMBERS } from '../../data/campusData';

interface FacultyViewProps {
  onSelectView: (view: ViewType) => void;
  onSelectBuilding?: (bldgId: string) => void;
}

export const FacultyView: React.FC<FacultyViewProps> = ({ onSelectView, onSelectBuilding }) => {
  const [selectedDept, setSelectedDept] = useState<string>('All');

  const departments = ['All', 'Digital Signal Processing & AI', 'Computer Science', 'Interactive Design & HCI'];

  const filteredFaculty = selectedDept === 'All'
    ? FACULTY_MEMBERS
    : FACULTY_MEMBERS.filter((f) => f.department === selectedDept);

  return (
    <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto space-y-6">
      
      {/* Header & Filter */}
      <div className="glass-panel rounded-2xl p-6 border border-cyan-500/30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-purple-500/20 text-purple-400 border border-purple-500/40">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              Faculty Directory & AI Office Hours <span className="text-xs px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-mono">FACULTY AI ACTIVE</span>
            </h2>
            <p className="text-xs text-secondary-text">Real-time status tracking, course syllabi, research summaries, and room pathfinding</p>
          </div>
        </div>

        {/* Department Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {departments.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${selectedDept === dept ? 'bg-purple-500 text-white shadow-neon-purple' : 'bg-white/5 text-secondary-text hover:text-white border border-white/10'}`}
            >
              {dept}
            </button>
          ))}
        </div>
      </div>

      {/* Faculty Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredFaculty.map((fac) => (
          <div
            key={fac.id}
            className="glass-panel-interactive rounded-3xl p-6 border border-purple-500/30 flex flex-col justify-between space-y-6 relative overflow-hidden"
          >
            {/* Top Profile Header */}
            <div className="flex items-start gap-4">
              <img
                src={fac.avatar}
                alt={fac.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-purple-500/40 shadow-neon-purple"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white">{fac.name}</h3>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold ${fac.status === 'Office Hours' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 animate-pulse' : fac.status === 'In Class' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-blue-500/20 text-blue-300'}`}>
                    {fac.status}
                  </span>
                </div>
                <div className="text-xs text-purple-300 font-medium">{fac.title}</div>
                <div className="text-xs text-secondary-text mt-0.5">{fac.department}</div>
              </div>
            </div>

            {/* AI Summary Box */}
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs text-secondary-text space-y-1">
              <div className="text-[10px] font-mono text-purple-400 font-bold uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Faculty AI Research Digest
              </div>
              <p className="leading-relaxed text-white/90">{fac.aiSummary}</p>
            </div>

            {/* Room, Email, Office Hours */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <div>
                  <div className="text-[10px] text-secondary-text font-mono">ROOM NUMBER</div>
                  <div className="font-bold text-white">{fac.roomNumber}</div>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-2">
                <Clock className="w-4 h-4 text-purple-400" />
                <div>
                  <div className="text-[10px] text-secondary-text font-mono">OFFICE HOURS</div>
                  <div className="font-bold text-white truncate">{fac.officeHours}</div>
                </div>
              </div>
            </div>

            {/* Courses Taught */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-mono text-secondary-text">ACTIVE COURSES</div>
              <div className="flex flex-wrap gap-2">
                {fac.courses.map((course, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-xl bg-purple-500/10 text-purple-300 text-xs font-mono border border-purple-500/20">
                    {course}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => {
                  onSelectView('map');
                  if (onSelectBuilding) onSelectBuilding(fac.buildingId);
                }}
                className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-bold shadow-neon-purple hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                <span>Navigate to Office</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`mailto:${fac.email}`}
                className="px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs font-medium border border-white/10 transition-colors flex items-center gap-2"
              >
                <Mail className="w-4 h-4 text-cyan-400" /> Email
              </a>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};
