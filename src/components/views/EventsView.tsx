import React, { useState } from 'react';
import { Sparkles, Calendar, MapPin, Users, CheckCircle2, Trophy, Filter, ArrowRight } from 'lucide-react';
import { ViewType, CampusEvent } from '../../types';
import { CAMPUS_EVENTS } from '../../data/campusData';

interface EventsViewProps {
  onSelectView: (view: ViewType) => void;
  onSelectBuilding?: (bldgId: string) => void;
}

export const EventsView: React.FC<EventsViewProps> = ({ onSelectView, onSelectBuilding }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [rsvpEvents, setRsvpEvents] = useState<string[]>([]);

  const categories = ['All', 'Hackathon', 'AI Workshop', 'E-Sports'];

  const filteredEvents = selectedCategory === 'All'
    ? CAMPUS_EVENTS
    : CAMPUS_EVENTS.filter((e) => e.category === selectedCategory);

  const toggleRsvp = (eventId: string) => {
    if (rsvpEvents.includes(eventId)) {
      setRsvpEvents(rsvpEvents.filter((id) => id !== eventId));
    } else {
      setRsvpEvents([...rsvpEvents, eventId]);
    }
  };

  return (
    <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto space-y-6">
      
      {/* Header */}
      <div className="glass-panel rounded-2xl p-6 border border-cyan-500/30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              Campus Events & AI Match Engine <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono">EVENT AI ACTIVE</span>
            </h2>
            <p className="text-xs text-secondary-text">Autonomous skill-matching algorithms, live hackathon countdowns, and ticket RSVPs</p>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${selectedCategory === cat ? 'bg-cyan-500 text-white shadow-neon-cyan' : 'bg-white/5 text-secondary-text hover:text-white border border-white/10'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEvents.map((evt) => {
          const isRSVPed = rsvpEvents.includes(evt.id);
          return (
            <div
              key={evt.id}
              className="glass-panel-interactive rounded-3xl p-6 border border-cyan-500/30 flex flex-col justify-between space-y-6 relative overflow-hidden"
            >
              {/* Banner Top Gradient Header */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-mono font-bold border border-cyan-500/40">
                    {evt.category}
                  </span>

                  {/* AI Compatibility Badge */}
                  <span className="px-3 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-mono font-bold shadow-neon-pink flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> {evt.aiMatchScore}% Skill Match
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold text-white leading-tight">{evt.title}</h3>
                <p className="text-xs text-secondary-text leading-relaxed">{evt.description}</p>
              </div>

              {/* Event Metadata */}
              <div className="space-y-3 pt-3 border-t border-white/10 text-xs">
                <div className="flex items-center gap-2 text-white">
                  <Calendar className="w-4 h-4 text-cyan-400" />
                  <span className="font-semibold">{evt.dateTime}</span>
                </div>

                <div className="flex items-center gap-2 text-white">
                  <MapPin className="w-4 h-4 text-purple-400" />
                  <span>{evt.location}</span>
                </div>

                <div className="flex items-center justify-between text-secondary-text pt-1 font-mono">
                  <span>Organizer: {evt.organizer}</span>
                  <span className="text-cyan-300 font-bold">{evt.attendeesCount} Registered</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => toggleRsvp(evt.id)}
                  className={`flex-1 py-3 rounded-2xl font-bold text-xs transition-all flex items-center justify-center gap-2 ${isRSVPed ? 'bg-emerald-500 text-white shadow-neon-cyan' : 'bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 text-white shadow-neon-cyan hover:scale-105'}`}
                >
                  {isRSVPed ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" /> RSVP Confirmed
                    </>
                  ) : (
                    <>
                      <Trophy className="w-4 h-4" /> Instant RSVP Ticket
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    onSelectView('map');
                    if (onSelectBuilding) onSelectBuilding(evt.buildingId);
                  }}
                  className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/10 transition-colors"
                  title="Show Venue on Map"
                >
                  <MapPin className="w-4 h-4 text-cyan-400" />
                </button>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
};
