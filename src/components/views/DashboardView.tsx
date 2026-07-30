import React, { useState } from 'react';
import { 
  Cpu, Send, Mic, Paperclip, Sparkles, MapPin, User, Calendar, Bus, Home, ShieldAlert, 
  Settings, CheckCircle2, Loader2, ArrowRight, CornerDownLeft, Clock, Sun, CloudRain, Image as ImageIcon, FileText, ChevronRight
} from 'lucide-react';
import { ViewType, ChatMessage } from '../../types';
import { AI_AGENTS, TODAY_CLASSES, CAMPUS_EVENTS, BUS_ROUTES } from '../../data/campusData';

interface DashboardViewProps {
  onSelectView: (view: ViewType) => void;
  onOpenVoiceModal: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onSelectView, onOpenVoiceModal }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: 'Greetings, Knight! I am your Master Campus AI Core. All 8 autonomous agents are synchronized. How can I assist your campus journey today?',
      timestamp: '12:00 PM',
      activeAgents: ['master'],
    },
    {
      id: 'msg-2',
      sender: 'user',
      text: 'Where is my next class and locate DSP Lab?',
      timestamp: '12:01 PM',
    },
    {
      id: 'msg-3',
      sender: 'ai',
      text: 'Your next class is CS-601: Advanced Spatial AI at 11:00 AM in CS Tower 512. The Quantum DSP & Robotics Lab (DSP-01) is 240 meters north-west (4 min walk). I have plotted the optimal walking corridor on your 3D Map.',
      timestamp: '12:01 PM',
      activeAgents: ['master', 'nav', 'schedule'],
      agentWorkflow: [
        { step: '01', agentName: 'Master Core', status: 'completed', details: 'Parsed spatial & schedule request' },
        { step: '02', agentName: 'Schedule AI', status: 'completed', details: 'Fetched CS-601 class slot' },
        { step: '03', agentName: 'Navigation AI', status: 'completed', details: 'Calculated 240m route to DSP Lab' },
      ],
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeWorkflow, setActiveWorkflow] = useState<any[] | null>(null);

  const promptPills = [
    'Train Hostel & Transport AI',
    'Integrate Master OS Agent',
    'Hostel Mess & Washer status',
    'Where is my next class?',
    'Locate DSP Lab',
    'Show shuttle bus timings'
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputQuery;
    if (!query.trim() || isProcessing) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsProcessing(true);

    const qLower = query.toLowerCase();
    let triggeredAgents = ['master', 'hostel', 'transport'];
    let step2Name = 'Hostel AI (Gostel AI)';
    let step2Detail = 'Querying hostel living & mess telemetry';
    let step3Name = 'Transport AI';
    let step3Detail = 'Checking live shuttle bus & EV fleet radar';

    if (qLower.includes('train') || qLower.includes('fine-tune') || qLower.includes('weight')) {
      step2Name = 'AI Agent Training Studio';
      step2Detail = 'Fine-tuning model weights with AdamW (Epochs=30)';
      step3Name = 'Master OS Orchestrator';
      step3Detail = 'Deploying trained tensor weights to central neural core';
    } else if (qLower.includes('class') || qLower.includes('schedule')) {
      triggeredAgents = ['master', 'schedule', 'nav'];
      step2Name = 'Schedule AI';
      step2Detail = 'Fetching CS-601 timetable & attendance buffer';
      step3Name = 'Navigation AI';
      step3Detail = 'Calculating 3D indoor walking route';
    } else if (qLower.includes('dsp') || qLower.includes('faculty') || qLower.includes('lab')) {
      triggeredAgents = ['master', 'faculty', 'nav'];
      step2Name = 'Faculty AI';
      step2Detail = 'Checking Dr. Aris Thorne office hours in DSP-304';
      step3Name = 'Navigation AI';
      step3Detail = 'Plotting 240m walkway to Quantum DSP Lab';
    }

    const workflowSteps = [
      { step: '01', agentName: 'Master OS Core', status: 'active', details: 'Deconstructing intent & orchestrating sub-agents...' },
      { step: '02', agentName: step2Name, status: 'pending', details: step2Detail },
      { step: '03', agentName: step3Name, status: 'pending', details: step3Detail }
    ];
    setActiveWorkflow(workflowSteps);

    setTimeout(() => {
      workflowSteps[0].status = 'completed';
      workflowSteps[1].status = 'active';
      setActiveWorkflow([...workflowSteps]);
    }, 500);

    setTimeout(() => {
      workflowSteps[1].status = 'completed';
      workflowSteps[2].status = 'active';
      setActiveWorkflow([...workflowSteps]);
    }, 1100);

    setTimeout(() => {
      workflowSteps[2].status = 'completed';
      setActiveWorkflow([...workflowSteps]);

      let responseText = '';
      if (qLower.includes('train') || qLower.includes('fine-tune')) {
        responseText = `Master OS has opened the Agent Fine-Tuning Studio! You can fine-tune Hostel AI, Transport AI, Navigation AI, or Master OS directly using SFT/RLHF with live loss curves and accuracy metrics in the "Agents & Master OS" tab.`;
      } else if (qLower.includes('hostel') || qLower.includes('gostel') || qLower.includes('mess') || qLower.includes('washer')) {
        responseText = `[Hostel AI / Gostel AI & Transport AI Sync] Hostel Alpha Mess lunch today: Paneer Butter Masala & Dal Tadka (850 kcal). Washer #2 is free right now. Transport AI has scheduled Shuttle #01 (pickup in 3 mins) to take you to the CS Tower.`;
      } else if (qLower.includes('bus') || qLower.includes('shuttle') || qLower.includes('transport')) {
        responseText = `[Transport AI & Master OS] EV Shuttle #01 is 180m away from your current location (ETA: 2 mins). 14 seats available. Route: Cyber-Hostel -> Quantum DSP Lab -> Main Library.`;
      } else if (qLower.includes('class')) {
        responseText = `[Schedule & Nav AI] Your next class is QC-501 Quantum Algorithm Design at 02:00 PM in Knowledge Hub Seminar B (Attendance: 88%). 4 min walk from present location.`;
      } else if (qLower.includes('dsp') || qLower.includes('lab')) {
        responseText = `[Faculty & Nav AI] Quantum DSP & Robotics Lab (DSP-01) is located in Building DSP-304. Dr. Aris Thorne is currently available for office hours.`;
      } else {
        responseText = `[Master OS Integrated Core] Coordinated telemetry received across Hostel AI, Transport AI, and Navigation AI. All agent health indicators are nominal (99.8%). Workflow pipeline completed in 4ms.`;
      }

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        activeAgents: triggeredAgents,
        agentWorkflow: [
          { step: '01', agentName: 'Master OS Core', status: 'completed', details: 'Intent synthesized (4ms)' },
          { step: '02', agentName: step2Name, status: 'completed', details: step2Detail },
          { step: '03', agentName: step3Name, status: 'completed', details: step3Detail },
        ]
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsProcessing(false);
    }, 1700);
  };

  return (
    <div className="pt-20 pb-8 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto min-h-screen flex flex-col gap-6">
      
      {/* Top Telemetry Header */}
      <div className="glass-panel rounded-2xl p-4 border border-cyan-500/30 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40">
            <Cpu className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              Jarvis AI Command OS <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono">SYSTEM ONLINE</span>
            </h2>
            <div className="text-xs text-secondary-text">Multi-Agent Operating System • Latency: 4ms • Memory: 12.4GB / 32GB</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {AI_AGENTS.slice(0, 5).map((ag) => (
            <div key={ag.id} className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white/5 border border-white/10 text-xs" title={`${ag.name}: ${ag.status}`}>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-secondary-text hidden sm:inline font-mono">{ag.id.toUpperCase()}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Main Grid Layout: Left Sidebar, Center Chat + Multi-Agent DAG, Right Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1">
        
        {/* Left OS Navigation Sidebar */}
        <div className="lg:col-span-2 glass-panel rounded-3xl p-4 border border-white/10 flex flex-col justify-between space-y-4">
          <div className="space-y-1">
            <div className="text-[11px] font-mono font-bold text-cyan-400 uppercase tracking-widest px-3 mb-3">
              OS Modules
            </div>

            {[
              { id: 'dashboard', label: 'Jarvis AI Core', icon: Cpu, active: true },
              { id: 'map', label: '3D Campus Map', icon: MapPin },
              { id: 'agents', label: 'AI Agent Fleet', icon: Sparkles },
              { id: 'faculty', label: 'Faculty Finder', icon: User },
              { id: 'schedule', label: 'Schedule & Rings', icon: Calendar },
              { id: 'events', label: 'Events & Matches', icon: Sparkles },
              { id: 'transport', label: 'Shuttle Transit', icon: Bus },
              { id: 'hostel', label: 'Hostel & Mess', icon: Home },
              { id: 'emergency', label: 'Emergency SOS', icon: ShieldAlert, danger: true },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => onSelectView(item.id as ViewType)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-2xl text-xs font-semibold transition-all ${item.active ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/20 text-cyan-300 border border-cyan-500/40 shadow-neon-cyan' : item.danger ? 'text-red-400 hover:bg-red-500/10' : 'text-secondary-text hover:text-white hover:bg-white/5'}`}
              >
                <div className="flex items-center gap-2.5">
                  <item.icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-white/30" />
              </button>
            ))}
          </div>

          <div className="p-3 rounded-2xl bg-white/5 border border-white/10 text-center">
            <div className="text-[10px] font-mono text-cyan-300">USER PROFILE</div>
            <div className="text-xs font-bold text-white">Alex Mercer (CS-2032)</div>
            <div className="text-[10px] text-secondary-text">Level 4 Knight • 94% Att.</div>
          </div>
        </div>

        {/* Center Panel: Multi-Agent Workflow Visualizer + Streaming AI Chat */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          
          {/* Multi-Agent Live Execution DAG Visualizer */}
          <div className="glass-panel rounded-3xl p-4 border border-cyan-500/30 bg-[#0B1026]/90">
            <div className="flex items-center justify-between mb-3">
              <div className="text-xs font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" /> Multi-Agent Execution Pipeline
              </div>
              <span className="text-[10px] font-mono text-cyan-300 px-2 py-0.5 rounded bg-cyan-500/20">
                LIVE ORCHESTRATION
              </span>
            </div>

            {/* Workflow Graph Nodes */}
            <div className="grid grid-cols-5 gap-2 items-center">
              {[
                { name: 'User Query', role: 'Input', color: 'border-white/20 text-white' },
                { name: 'Master AI', role: 'Router', color: 'border-cyan-400 text-cyan-300' },
                { name: 'Nav AI', role: 'Spatial', color: 'border-blue-400 text-blue-300' },
                { name: 'Schedule AI', role: 'Time', color: 'border-purple-400 text-purple-300' },
                { name: 'Synthesis', role: 'Output', color: 'border-emerald-400 text-emerald-300' },
              ].map((node, idx) => (
                <div key={idx} className="relative flex flex-col items-center">
                  <div className={`w-full py-2 px-1 text-center rounded-xl bg-white/5 border ${node.color} shadow-glass`}>
                    <div className="text-[11px] font-bold truncate">{node.name}</div>
                    <div className="text-[9px] text-secondary-text font-mono">{node.role}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Active processing trace indicator */}
            {isProcessing && activeWorkflow && (
              <div className="mt-3 p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-xs text-cyan-200 flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                <span className="font-mono">Processing: {activeWorkflow.find(w => w.status === 'active')?.details}</span>
              </div>
            )}
          </div>

          {/* AI Chat Window */}
          <div className="glass-panel rounded-3xl p-4 border border-white/10 flex-1 flex flex-col justify-between min-h-[460px] max-h-[580px]">
            
            {/* Messages Feed */}
            <div className="overflow-y-auto space-y-4 p-2 pr-3">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] text-secondary-text font-mono">{msg.timestamp}</span>
                    <span className="text-xs font-bold text-white">
                      {msg.sender === 'user' ? 'You (Knight)' : 'Master AI OS'}
                    </span>
                  </div>

                  <div
                    className={`max-w-[85%] rounded-2xl p-4 text-sm leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-neon-blue rounded-tr-none'
                        : 'bg-white/10 border border-white/15 text-white shadow-glass rounded-tl-none backdrop-blur-md'
                    }`}
                  >
                    {msg.text}

                    {/* Agent Workflow breakdown badge inside AI response */}
                    {msg.agentWorkflow && (
                      <div className="mt-3 pt-3 border-t border-white/10 space-y-1.5">
                        <div className="text-[10px] font-mono text-cyan-300 font-bold uppercase tracking-wider">
                          Autonomous Execution Trace:
                        </div>
                        {msg.agentWorkflow.map((wf, idx) => (
                          <div key={idx} className="flex items-center justify-between text-[11px] bg-black/30 px-2.5 py-1 rounded-lg">
                            <span className="text-cyan-400 font-semibold">{wf.agentName}</span>
                            <span className="text-secondary-text truncate max-w-[200px]">{wf.details}</span>
                            <CheckCircle2 className="w-3 h-3 text-emerald-400 ml-1" />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isProcessing && (
                <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono p-3 bg-white/5 rounded-2xl w-max border border-cyan-500/30 animate-pulse">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Synthesizing agent response...</span>
                </div>
              )}
            </div>

            {/* Chat Input & Smart Prompt Pills */}
            <div className="mt-4 pt-3 border-t border-white/10 space-y-3">
              {/* Prompt Suggestions */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                {promptPills.map((pill, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(pill)}
                    className="px-3 py-1 rounded-full bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-400 text-xs text-secondary-text hover:text-cyan-200 whitespace-nowrap transition-all"
                  >
                    {pill}
                  </button>
                ))}
              </div>

              {/* Text Input Box */}
              <div className="relative flex items-center bg-white/5 border border-cyan-500/30 rounded-2xl p-2 focus-within:border-cyan-400 focus-within:ring-1 focus-within:ring-cyan-400 transition-all">
                <input
                  type="text"
                  placeholder="Ask Master AI anything about campus, classes, faculty, buses..."
                  value={inputQuery}
                  onChange={(e) => setInputQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  className="w-full bg-transparent text-white placeholder-secondary-text text-sm px-3 outline-none"
                />

                <div className="flex items-center gap-1.5 pr-1">
                  <button
                    onClick={onOpenVoiceModal}
                    className="p-2 rounded-xl hover:bg-white/10 text-cyan-400 transition-colors"
                    title="Voice AI"
                  >
                    <Mic className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleSend()}
                    disabled={!inputQuery.trim() || isProcessing}
                    className="p-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white disabled:opacity-50 hover:scale-105 shadow-neon-cyan transition-all"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Right Telemetry Widget Panel */}
        <div className="lg:col-span-3 space-y-4">
          
          {/* Weather Widget */}
          <div className="glass-panel rounded-3xl p-4 border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs text-secondary-text">
              <span>CAMPUS MICRO-CLIMATE</span>
              <span className="font-mono text-cyan-400">ZONE 01</span>
            </div>
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-3">
                <Sun className="w-8 h-8 text-amber-400 animate-spin-slow" />
                <div>
                  <div className="text-2xl font-bold text-white">24°C</div>
                  <div className="text-xs text-secondary-text">Optimal Study Weather</div>
                </div>
              </div>
              <div className="text-right text-xs">
                <div className="text-emerald-400 font-bold">AQI 12 (Pure)</div>
                <div className="text-secondary-text">Humidity: 42%</div>
              </div>
            </div>
          </div>

          {/* Today's Schedule Card */}
          <div className="glass-panel rounded-3xl p-4 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-bold text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-purple-400" /> Today's Timeline
              </div>
              <button onClick={() => onSelectView('schedule')} className="text-[11px] text-cyan-400 hover:underline">
                View All
              </button>
            </div>

            <div className="space-y-2">
              {TODAY_CLASSES.slice(0, 3).map((cls) => (
                <div key={cls.id} className="p-2.5 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-white">{cls.courseCode}</div>
                    <div className="text-[11px] text-secondary-text">{cls.time}</div>
                  </div>
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${cls.status === 'in-progress' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-400 animate-pulse' : 'bg-white/10 text-secondary-text'}`}>
                    {cls.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Shuttle Bus Status */}
          <div className="glass-panel rounded-3xl p-4 border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-bold text-white flex items-center gap-2">
                <Bus className="w-4 h-4 text-cyan-400" /> Live Shuttle Telemetry
              </div>
              <button onClick={() => onSelectView('transport')} className="text-[11px] text-cyan-400 hover:underline">
                Radar
              </button>
            </div>

            {BUS_ROUTES.slice(0, 2).map((b) => (
              <div key={b.id} className="p-2.5 rounded-2xl bg-white/5 border border-white/10 text-xs space-y-1">
                <div className="flex items-center justify-between font-bold text-white">
                  <span>{b.busNumber}</span>
                  <span className="text-cyan-400 font-mono">ETA: {b.etaNextStopMin} min</span>
                </div>
                <div className="text-[11px] text-secondary-text">Next: {b.nextStop} ({b.seatsAvailable} seats left)</div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
};
