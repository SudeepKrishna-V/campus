import React, { useState, useEffect } from 'react';
import { 
  Cpu, Compass, GraduationCap, Calendar, Sparkles, Bus, Home, ShieldAlert, 
  Activity, CheckCircle2, Zap, Play, RotateCcw, Sliders, Database, Layers, 
  Terminal, Shield, ArrowRight, Network, Check, Sparkle, BarChart3, Bot, FileText, CheckCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ViewType, AIAgent } from '../../types';
import { AI_AGENTS as initialAgents } from '../../data/campusData';

interface AgentsViewProps {
  onSelectView: (view: ViewType) => void;
}

export const AgentsView: React.FC<AgentsViewProps> = ({ onSelectView }) => {
  const [agents, setAgents] = useState<AIAgent[]>(initialAgents);
  const [activeTab, setActiveTab] = useState<'matrix' | 'trainer' | 'fleet'>('matrix');

  // Selected agent for training
  const [selectedAgentId, setSelectedAgentId] = useState<string>('hostel');

  // Training Hyperparameters state
  const [epochs, setEpochs] = useState<number>(30);
  const [learningRate, setLearningRate] = useState<string>('0.0003');
  const [batchSize, setBatchSize] = useState<number>(32);
  const [optimizer, setOptimizer] = useState<'AdamW' | 'Lion' | 'SGD'>('AdamW');
  const [selectedDataset, setSelectedDataset] = useState<string>('Hostel Smart Living Telemetry & Mess Menu Data v3');
  const [systemPromptInput, setSystemPromptInput] = useState<string>('');

  // Interactive Training Run state
  const [isTraining, setIsTraining] = useState(false);
  const [currentEpoch, setCurrentEpoch] = useState(0);
  const [currentLoss, setCurrentLoss] = useState(2.45);
  const [currentAccuracy, setCurrentAccuracy] = useState(84.2);
  const [trainingLogs, setTrainingLogs] = useState<string[]>([]);
  const [trainingLossHistory, setTrainingLossHistory] = useState<number[]>([]);
  const [trainingSuccessMsg, setTrainingSuccessMsg] = useState<string | null>(null);

  // Test bench state
  const [testPrompt, setTestPrompt] = useState('');
  const [testResponse, setTestResponse] = useState<string | null>(null);
  const [isEvaluating, setIsEvaluating] = useState(false);

  // Master OS Workflow Dispatcher state
  const [activeWorkflowPipeline, setActiveWorkflowPipeline] = useState<{
    id: string;
    title: string;
    description: string;
    agentsTriggered: string[];
    steps: { agentName: string; stepName: string; status: 'idle' | 'running' | 'done'; output: string }[];
  } | null>(null);

  const selectedAgent = agents.find((a) => a.id === selectedAgentId) || agents[0];

  useEffect(() => {
    if (selectedAgent) {
      setSystemPromptInput(selectedAgent.systemPrompt || '');
      setSelectedDataset(selectedAgent.knowledgeDataset || 'Campus Neural Telemetry v4.2');
    }
  }, [selectedAgentId]);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu': return Cpu;
      case 'Compass': return Compass;
      case 'GraduationCap': return GraduationCap;
      case 'Calendar': return Calendar;
      case 'Sparkles': return Sparkles;
      case 'Bus': return Bus;
      case 'Home': return Home;
      default: return ShieldAlert;
    }
  };

  // Trigger Training Simulation
  const handleStartTraining = () => {
    if (isTraining) return;
    setIsTraining(true);
    setCurrentEpoch(0);
    setCurrentLoss(2.85);
    setCurrentAccuracy(82.0);
    setTrainingLogs([
      `[MASTER OS CORE] Initiating SFT / RLHF Fine-Tuning Pipeline for ${selectedAgent.name}...`,
      `[DATASET] Loaded target knowledge layer: "${selectedDataset}"`,
      `[HYPERPARAMS] Epochs=${epochs}, LR=${learningRate}, BatchSize=${batchSize}, Optimizer=${optimizer}`,
      `[CUDA / NPU] Allocating 16 Tensor Cores, memory gradient checkpointing active.`
    ]);
    setTrainingLossHistory([2.85]);
    setTrainingSuccessMsg(null);

    let epochCount = 0;
    const interval = setInterval(() => {
      epochCount += 1;
      setCurrentEpoch(epochCount);

      // Decrement loss smoothly, increment accuracy
      const newLoss = Math.max(0.015, Number((2.85 * Math.exp(-0.09 * epochCount) + (Math.random() * 0.05)).toFixed(3)));
      const newAcc = Math.min(99.9, Number((82.0 + (17.9 * (epochCount / epochs)) + (Math.random() * 0.4)).toFixed(1)));

      setCurrentLoss(newLoss);
      setCurrentAccuracy(newAcc);
      setTrainingLossHistory((prev) => [...prev, newLoss]);

      setTrainingLogs((prev) => [
        ...prev.slice(-6),
        `Epoch ${epochCount}/${epochs} | Loss: ${newLoss.toFixed(3)} | Accuracy: ${newAcc.toFixed(1)}% | Step Latency: ${(Math.random() * 4 + 2).toFixed(1)}ms`
      ]);

      if (epochCount >= epochs) {
        clearInterval(interval);
        setIsTraining(false);

        // Update trained agent stats
        const updatedVersion = `v${(parseFloat(selectedAgent.modelVersion?.replace('v', '') || '3.0') + 0.1).toFixed(1)}-CustomFT`;
        setAgents((prev) =>
          prev.map((ag) =>
            ag.id === selectedAgentId
              ? {
                  ...ag,
                  epochsTrained: (ag.epochsTrained || 30) + epochs,
                  accuracyScore: newAcc,
                  modelVersion: updatedVersion,
                  systemPrompt: systemPromptInput,
                  knowledgeDataset: selectedDataset,
                  isCustomTrained: true,
                  health: 100,
                  responseTime: '3ms'
                }
              : ag
          )
        );

        setTrainingLogs((prev) => [
          ...prev,
          `[COMPILER SUCCESS] Fine-tuning complete! Model weights exported to binary tensor store.`,
          `[MASTER OS SYNC] Master OS registered neural weights: ${updatedVersion} for ${selectedAgent.name}.`
        ]);

        setTrainingSuccessMsg(`Successfully trained & deployed ${selectedAgent.name} (${updatedVersion}) to Master OS Core!`);

        try {
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 }
          });
        } catch (e) {
          // ignore fallback
        }
      }
    }, 180);
  };

  // Run Test Bench Inference
  const handleRunEvaluation = () => {
    if (!testPrompt.trim()) return;
    setIsEvaluating(true);
    setTestResponse(null);

    setTimeout(() => {
      setIsEvaluating(false);
      if (selectedAgent.id === 'hostel') {
        setTestResponse(`[${selectedAgent.name} ${selectedAgent.modelVersion || 'v3.4'}] Hostel Alpha Mess menu for today: Protein Omelette & Oats (Breakfast 720 kcal), Paneer Butter Masala (Lunch 850 kcal). Washer #4 is available in 6 mins.`);
      } else if (selectedAgent.id === 'transport') {
        setTestResponse(`[${selectedAgent.name} ${selectedAgent.modelVersion || 'v4.0'}] EV Shuttle #02 is 180m away (ETA 1 min 45 sec). 12/24 seats vacant. Next stop: Science & CS Complex.`);
      } else if (selectedAgent.id === 'master') {
        setTestResponse(`[Master OS Core Orchestrator] Inter-agent consensus achieved across Hostel AI + Transport AI. Routing optimal student itinerary to 3D Radar.`);
      } else {
        setTestResponse(`[${selectedAgent.name} ${selectedAgent.modelVersion}] Synchronized query execution completed. High confidence score (99.8%) with custom fine-tuned weights.`);
      }
    }, 900);
  };

  // Pre-configured Multi-Agent Integration Pipelines for Master OS
  const runPresetPipeline = (type: 'morning' | 'emergency' | 'academic') => {
    if (type === 'morning') {
      setActiveWorkflowPipeline({
        id: 'pipe-morning',
        title: 'Morning Campus Routine Pipeline (Hostel AI + Transport AI + Schedule AI)',
        description: 'Master OS queries Hostel AI (Gostel AI) for breakfast & laundry, Transport AI for shuttle reservation, and Schedule AI for morning lecture prep.',
        agentsTriggered: ['master', 'hostel', 'transport', 'schedule'],
        steps: [
          { agentName: 'Master OS Core', stepName: 'Parsing student morning schedule', status: 'done', output: 'Identified CS-601 at 09:00 AM in CS Tower' },
          { agentName: 'Hostel AI (Gostel AI)', stepName: 'Fetching Mess Nutrition & Washer status', status: 'done', output: 'Breakfast: Oats & Omelette (650 kcal). Washer #2 free.' },
          { agentName: 'Transport AI', stepName: 'Reserving EV Shuttle seat', status: 'done', output: 'Shuttle Bus #01 reserved. Pickup at Hostel Block A in 4 mins.' },
          { agentName: 'Schedule AI', stepName: 'Verifying course attendance buffer', status: 'done', output: 'Attendance at 92%. Buffer: 3 bunks remaining.' }
        ]
      });
    } else if (type === 'emergency') {
      setActiveWorkflowPipeline({
        id: 'pipe-emergency',
        title: 'Campus Emergency Protocol Pipeline (Emergency AI + Nav AI + Transport AI)',
        description: 'Master OS triggers zero-latency SOS protocol with Navigation 3D indoor triangulation and priority EV dispatch.',
        agentsTriggered: ['master', 'emergency', 'nav', 'transport'],
        steps: [
          { agentName: 'Master OS Core', stepName: 'SOS Beacon Intercepted', status: 'done', output: 'Priority-0 Signal Received' },
          { agentName: 'Emergency AI', stepName: 'Triangulating 3D Coordinates', status: 'done', output: 'Building DSP-01, 3rd Floor East Wing' },
          { agentName: 'Navigation AI', stepName: 'Safe Corridor Pathfinding', status: 'done', output: 'Stairwell B cleared for first responders' },
          { agentName: 'Transport AI', stepName: 'Priority EV Emergency Dispatch', status: 'done', output: 'Medical EV Unit #03 dispatched (ETA 90 sec)' }
        ]
      });
    } else {
      setActiveWorkflowPipeline({
        id: 'pipe-academic',
        title: 'Academic & Research Match Pipeline (Faculty AI + Schedule AI + Event AI)',
        description: 'Master OS syncs professor office hours, course requirements, and matching hackathons.',
        agentsTriggered: ['master', 'faculty', 'schedule', 'event'],
        steps: [
          { agentName: 'Master OS Core', stepName: 'Analyzing Student Project Requirements', status: 'done', output: 'Target: Quantum Robotics & Neural Hardware' },
          { agentName: 'Faculty AI', stepName: 'Locating Professor Office Hours', status: 'done', output: 'Dr. Aris Thorne available 02:00 PM - 04:00 PM in DSP-304' },
          { agentName: 'Schedule AI', stepName: 'Finding Free Time Slot', status: 'done', output: 'Found open slot today at 02:30 PM' },
          { agentName: 'Event AI', stepName: 'Matching Hackathons', status: 'done', output: 'Quantum AI Hackathon match: 98% compatibility' }
        ]
      });
    }
  };

  return (
    <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto space-y-8">
      
      {/* Top Banner Header */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-cyan-500/30 bg-gradient-to-r from-cyan-950/40 via-[#050816] to-blue-950/40 relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -left-16 -bottom-16 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-wrap items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="p-4 rounded-2xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 shadow-glass">
              <Cpu className="w-8 h-8 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Master OS & Multi-Agent Neural Fleet
                </h1>
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  MASTER OS INTEGRATED
                </span>
              </div>
              <p className="text-xs sm:text-sm text-secondary-text max-w-3xl">
                Master OS orchestrates 8 specialized autonomous agents (Hostel AI, Transport AI, Nav AI, Faculty AI, Schedule AI, Event AI, Emergency AI) with real-time fine-tuning capabilities.
              </p>
            </div>
          </div>

          {/* Mode Navigation Tabs */}
          <div className="flex items-center p-1.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
            <button
              onClick={() => setActiveTab('matrix')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'matrix'
                  ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20 font-extrabold'
                  : 'text-secondary-text hover:text-white'
              }`}
            >
              <Network className="w-4 h-4" />
              <span>Master OS Integration</span>
            </button>

            <button
              onClick={() => setActiveTab('trainer')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'trainer'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/20 font-extrabold'
                  : 'text-secondary-text hover:text-white'
              }`}
            >
              <Sliders className="w-4 h-4" />
              <span>Train AI Agent</span>
            </button>

            <button
              onClick={() => setActiveTab('fleet')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'fleet'
                  ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20 font-extrabold'
                  : 'text-secondary-text hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Agent Fleet Stats</span>
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: MASTER OS INTEGRATION & MULTI-AGENT PIPELINE MATRIX */}
      {activeTab === 'matrix' && (
        <div className="space-y-8">
          
          {/* Orchestration Topology Map */}
          <div className="glass-panel rounded-3xl p-6 border border-cyan-500/20 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Network className="w-5 h-5 text-cyan-400" />
                  Master OS Inter-Agent Neural Bus & Dispatch Topology
                </h3>
                <p className="text-xs text-secondary-text">
                  Central Master OS routes user intents directly into specialized sub-agents: Hostel AI, Transport AI, Navigation AI, etc.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs text-emerald-400 font-mono flex items-center gap-1.5 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/30">
                  <CheckCircle className="w-3.5 h-3.5" /> 8/8 AGENTS SYNCED TO MASTER OS
                </span>
              </div>
            </div>

            {/* Hub & Spoke Visual Representation */}
            <div className="relative p-8 rounded-2xl bg-[#030612] border border-white/10 overflow-hidden min-h-[380px] flex items-center justify-center">
              <div className="absolute inset-0 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:24px_24px] opacity-20" />
              
              {/* Central Master OS Core Node */}
              <div className="relative z-20 flex flex-col items-center">
                <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 p-0.5 shadow-2xl shadow-cyan-500/50 animate-pulse">
                  <div className="w-full h-full rounded-[22px] bg-[#050816] flex flex-col items-center justify-center text-center p-2">
                    <Cpu className="w-8 h-8 text-cyan-400 mb-1" />
                    <span className="text-xs font-bold text-white leading-tight">MASTER OS</span>
                    <span className="text-[10px] text-cyan-300 font-mono">NEURAL CORE</span>
                  </div>
                </div>
              </div>

              {/* Sub Agents Orbiting Grid */}
              <div className="absolute inset-0 grid grid-cols-2 md:grid-cols-4 gap-6 p-6 pointer-events-none items-center justify-items-center">
                {agents.filter(a => a.id !== 'master').map((agent) => {
                  const IconC = getIcon(agent.icon);
                  return (
                    <div 
                      key={agent.id} 
                      className="pointer-events-auto flex flex-col items-center gap-2 p-3 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-400/50 hover:bg-cyan-500/10 transition-all backdrop-blur-md cursor-pointer group"
                      onClick={() => {
                        setSelectedAgentId(agent.id);
                        setActiveTab('trainer');
                      }}
                    >
                      <div className={`p-2.5 rounded-xl bg-gradient-to-br ${agent.color} text-white shadow-md group-hover:scale-110 transition-transform`}>
                        <IconC className="w-5 h-5" />
                      </div>
                      <div className="text-center">
                        <div className="text-xs font-bold text-white group-hover:text-cyan-300">{agent.name}</div>
                        <div className="text-[10px] text-secondary-text font-mono">{agent.modelVersion || 'v3.0'}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Preset Multi-Agent Pipeline Launchers */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                Run Integrated Master OS Cross-Agent Workflows
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => runPresetPipeline('morning')}
                  className="p-4 rounded-2xl bg-gradient-to-br from-cyan-900/30 to-blue-900/20 border border-cyan-500/30 hover:border-cyan-400 transition-all text-left space-y-2 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-cyan-400 font-mono">PIPELINE #01</span>
                    <ArrowRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <div className="font-bold text-white text-sm">Hostel AI + Transport AI + Schedule AI</div>
                  <p className="text-xs text-secondary-text">
                    Queries mess breakfast menu & washer availability, reserves shuttle bus, and checks class attendance.
                  </p>
                </button>

                <button
                  onClick={() => runPresetPipeline('emergency')}
                  className="p-4 rounded-2xl bg-gradient-to-br from-red-900/30 to-rose-900/20 border border-red-500/30 hover:border-red-400 transition-all text-left space-y-2 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-red-400 font-mono">PIPELINE #02</span>
                    <ArrowRight className="w-4 h-4 text-red-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <div className="font-bold text-white text-sm">Emergency AI + Nav AI + Transport AI</div>
                  <p className="text-xs text-secondary-text">
                    Triggers 3D beacon triangulation, safe emergency corridor routing, and priority EV ambulance dispatch.
                  </p>
                </button>

                <button
                  onClick={() => runPresetPipeline('academic')}
                  className="p-4 rounded-2xl bg-gradient-to-br from-purple-900/30 to-pink-900/20 border border-purple-500/30 hover:border-purple-400 transition-all text-left space-y-2 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-purple-400 font-mono">PIPELINE #03</span>
                    <ArrowRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <div className="font-bold text-white text-sm">Faculty AI + Schedule AI + Event AI</div>
                  <p className="text-xs text-secondary-text">
                    Syncs professor office hours, matches study slots, and registers hackathon teams automatically.
                  </p>
                </button>
              </div>

              {/* Active Pipeline Execution Visualizer */}
              {activeWorkflowPipeline && (
                <div className="p-6 rounded-2xl bg-cyan-950/30 border border-cyan-500/40 space-y-4 animate-fadeIn">
                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="font-bold text-white text-base">{activeWorkflowPipeline.title}</h5>
                      <p className="text-xs text-secondary-text">{activeWorkflowPipeline.description}</p>
                    </div>
                    <button
                      onClick={() => setActiveWorkflowPipeline(null)}
                      className="text-xs text-cyan-400 hover:underline font-mono"
                    >
                      Clear Execution
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-2">
                    {activeWorkflowPipeline.steps.map((st, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1 font-mono text-xs">
                        <div className="flex items-center justify-between text-cyan-300 font-bold">
                          <span>STEP 0{idx + 1}</span>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        </div>
                        <div className="text-white font-sans font-bold">{st.agentName}</div>
                        <div className="text-[11px] text-emerald-300">{st.output}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: INTERACTIVE AI AGENT TRAINER STUDIO */}
      {activeTab === 'trainer' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Agent Selector & Hyperparameter Configuration */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Agent Selector Card */}
            <div className="glass-panel rounded-3xl p-6 border border-white/10 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Bot className="w-5 h-5 text-purple-400" />
                Select Target Agent to Train
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {agents.map((ag) => {
                  const IconComp = getIcon(ag.icon);
                  const isSelected = ag.id === selectedAgentId;
                  return (
                    <button
                      key={ag.id}
                      onClick={() => setSelectedAgentId(ag.id)}
                      className={`p-3 rounded-2xl border transition-all flex flex-col items-center gap-2 text-center ${
                        isSelected
                          ? 'bg-purple-500/20 border-purple-400 text-white shadow-lg shadow-purple-500/20 ring-1 ring-purple-400'
                          : 'bg-white/5 border-white/10 text-secondary-text hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <div className={`p-2 rounded-xl bg-gradient-to-br ${ag.color} text-white`}>
                        <IconComp className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold leading-tight line-clamp-1">{ag.name}</span>
                      <span className="text-[9px] font-mono text-cyan-300">{ag.modelVersion || 'v3.0'}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Training Hyperparameters Panel */}
            <div className="glass-panel rounded-3xl p-6 border border-purple-500/30 space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-purple-400" />
                  Hyperparameter Controls & Dataset
                </h3>
                {selectedAgent.isCustomTrained && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40">
                    FINE-TUNED CHECKPOINT ACTIVE
                  </span>
                )}
              </div>

              {/* Dataset Selection */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-cyan-300 font-mono flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5" /> Target Training Dataset
                </label>
                <select
                  value={selectedDataset}
                  onChange={(e) => setSelectedDataset(e.target.value)}
                  className="w-full bg-[#080d22] border border-white/20 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-purple-400"
                >
                  <option value="Hostel Smart Living Telemetry & Mess Menu Data v3">Hostel Smart Living Telemetry & Mess Menu Data v3 (Hostel AI)</option>
                  <option value="EV Fleet GPS Telemetry & Sensor Stream v4">EV Fleet GPS Telemetry & Sensor Stream v4 (Transport AI)</option>
                  <option value="LiDAR Spatial Map Data & Building Schematics 2026">LiDAR Spatial Map Data & Building Schematics 2026 (Nav AI)</option>
                  <option value="CampusKnights Core Neural Pipeline v4.2">CampusKnights Core Neural Pipeline v4.2 (Master OS)</option>
                  <option value="Academic Timetable & Attendance Telemetry v3">Academic Timetable & Attendance Telemetry v3 (Schedule AI)</option>
                  <option value="Campus Emergency Protocol & First-Responder Network v5">Campus Emergency Protocol & First-Responder Network v5 (Emergency AI)</option>
                </select>
              </div>

              {/* Epochs Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-secondary-text">Fine-Tuning Epochs</span>
                  <span className="text-purple-300 font-bold">{epochs} Epochs</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  step="5"
                  value={epochs}
                  onChange={(e) => setEpochs(Number(e.target.value))}
                  className="w-full accent-purple-500 bg-white/10 rounded-lg h-2"
                />
              </div>

              {/* Learning Rate & Optimizer */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-secondary-text">Learning Rate</label>
                  <select
                    value={learningRate}
                    onChange={(e) => setLearningRate(e.target.value)}
                    className="w-full bg-[#080d22] border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                  >
                    <option value="0.001">1e-3 (Aggressive)</option>
                    <option value="0.0003">3e-4 (Recommended)</option>
                    <option value="0.0001">1e-4 (Fine)</option>
                    <option value="0.00005">5e-5 (Ultra-Fine)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-mono text-secondary-text">Optimizer</label>
                  <select
                    value={optimizer}
                    onChange={(e) => setOptimizer(e.target.value as any)}
                    className="w-full bg-[#080d22] border border-white/20 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400"
                  >
                    <option value="AdamW">AdamW (Decay)</option>
                    <option value="Lion">Lion (Evo)</option>
                    <option value="SGD">SGD Momentum</option>
                  </select>
                </div>
              </div>

              {/* System Prompt Customization */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-cyan-300 font-mono flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" /> Agent System Directive Prompt
                </label>
                <textarea
                  value={systemPromptInput}
                  onChange={(e) => setSystemPromptInput(e.target.value)}
                  rows={3}
                  className="w-full bg-[#080d22] border border-white/20 rounded-xl p-3 text-xs text-white focus:outline-none focus:border-purple-400 resize-none font-mono"
                  placeholder="Enter system instruction prompt..."
                />
              </div>

              {/* Start Training Run Button */}
              <button
                onClick={handleStartTraining}
                disabled={isTraining}
                className={`w-full py-3.5 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-3 shadow-lg ${
                  isTraining
                    ? 'bg-purple-900/50 text-purple-300 cursor-not-allowed border border-purple-500/30'
                    : 'bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 text-white hover:opacity-95 shadow-purple-500/30'
                }`}
              >
                {isTraining ? (
                  <>
                    <RotateCcw className="w-4 h-4 animate-spin text-purple-300" />
                    <span>Fine-Tuning Neural Weights... ({currentEpoch}/{epochs})</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current text-white" />
                    <span>Start Fine-Tuning Run ({selectedAgent.name})</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Live Training Visualizer, Loss Curve & Inference Test Bench */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Live Training Execution & Loss Visualizer */}
            <div className="glass-panel rounded-3xl p-6 border border-purple-500/30 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-purple-400" />
                    Neural Loss Curve & Training Telemetry
                  </h3>
                  <p className="text-xs text-secondary-text">
                    Target: {selectedAgent.name} • {selectedDataset}
                  </p>
                </div>

                <div className="flex items-center gap-4 font-mono text-xs">
                  <div>
                    <span className="text-secondary-text">Loss: </span>
                    <span className="text-pink-400 font-bold text-sm">{currentLoss.toFixed(3)}</span>
                  </div>
                  <div className="w-px h-6 bg-white/10" />
                  <div>
                    <span className="text-secondary-text">Accuracy: </span>
                    <span className="text-emerald-400 font-bold text-sm">{currentAccuracy.toFixed(1)}%</span>
                  </div>
                </div>
              </div>

              {/* Animated Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-secondary-text">Epoch Progress</span>
                  <span className="text-purple-300 font-bold">{Math.round((currentEpoch / epochs) * 100)}%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden p-0.5 border border-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-400 transition-all duration-300"
                    style={{ width: `${(currentEpoch / epochs) * 100}%` }}
                  />
                </div>
              </div>

              {/* Simulated Loss Curve Graphic */}
              <div className="h-40 w-full rounded-2xl bg-[#040714] border border-white/10 p-4 flex items-end gap-1 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(#a855f7_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />
                {trainingLossHistory.map((l, i) => {
                  const heightPct = Math.max(10, Math.min(100, (l / 3.0) * 100));
                  return (
                    <div
                      key={i}
                      className="flex-1 bg-gradient-to-t from-purple-600 to-pink-400 rounded-t-sm transition-all duration-300"
                      style={{ height: `${heightPct}%` }}
                    />
                  );
                })}
              </div>

              {/* Console Logs Terminal */}
              <div className="rounded-2xl bg-[#030510] border border-white/10 p-4 font-mono text-xs text-emerald-400 space-y-1 max-h-40 overflow-y-auto">
                <div className="text-secondary-text border-b border-white/10 pb-1 mb-2 flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                  <span>LIVE TRAINING TERMINAL LOGS</span>
                </div>
                {trainingLogs.length === 0 ? (
                  <div className="text-secondary-text italic">Ready for fine-tuning run. Click "Start Fine-Tuning Run" to launch...</div>
                ) : (
                  trainingLogs.map((log, idx) => (
                    <div key={idx} className="leading-relaxed">{log}</div>
                  ))
                )}
              </div>

              {trainingSuccessMsg && (
                <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono flex items-center gap-3 animate-fadeIn">
                  <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                  <span>{trainingSuccessMsg}</span>
                </div>
              )}
            </div>

            {/* Interactive Model Inference Test Bench */}
            <div className="glass-panel rounded-3xl p-6 border border-cyan-500/30 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-cyan-400" />
                Live Model Inference & Evaluation Sandbox
              </h3>
              <p className="text-xs text-secondary-text">
                Test the newly trained weights of <span className="text-cyan-300 font-bold">{selectedAgent.name}</span> in real time.
              </p>

              <div className="flex gap-3">
                <input
                  type="text"
                  value={testPrompt}
                  onChange={(e) => setTestPrompt(e.target.value)}
                  placeholder={`Ask ${selectedAgent.name} a question (e.g. "What is mess menu today?" or "Check shuttle ETA")...`}
                  className="flex-1 bg-[#080d22] border border-white/20 rounded-2xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-400"
                  onKeyDown={(e) => e.key === 'Enter' && handleRunEvaluation()}
                />
                <button
                  onClick={handleRunEvaluation}
                  disabled={isEvaluating}
                  className="px-6 py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-black font-bold text-xs transition-all flex items-center gap-2"
                >
                  {isEvaluating ? <RotateCcw className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
                  <span>Evaluate</span>
                </button>
              </div>

              {testResponse && (
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 animate-fadeIn">
                  <div className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">Inference Output</div>
                  <p className="text-xs text-white font-mono leading-relaxed">{testResponse}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: AGENT FLEET TELEMETRY GRID */}
      {activeTab === 'fleet' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {agents.map((agent) => {
            const IconComp = getIcon(agent.icon);
            return (
              <div
                key={agent.id}
                className="glass-panel-interactive rounded-3xl p-6 border border-white/10 flex flex-col justify-between space-y-6 relative overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${agent.color} text-white shadow-glass`}>
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      {agent.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-white mb-0.5">{agent.name}</h3>
                    {agent.isCustomTrained && (
                      <span className="text-[9px] font-mono px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                        TRAINED
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-cyan-400 font-medium mb-3">{agent.role}</div>
                  <p className="text-xs text-secondary-text leading-relaxed">{agent.description}</p>
                </div>

                <div className="space-y-3 pt-3 border-t border-white/10">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-secondary-text">Model Version</span>
                    <span className="text-purple-300 font-bold">{agent.modelVersion || 'v3.0'}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-secondary-text">Latency</span>
                    <span className="text-cyan-300 font-bold">{agent.responseTime}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-secondary-text">Accuracy Score</span>
                    <span className="text-emerald-400 font-bold">{agent.accuracyScore ? `${agent.accuracyScore}%` : '99.2%'}</span>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-1.5">
                    {agent.capabilities.map((cap, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-lg bg-white/5 border border-white/10 text-[10px] text-secondary-text">
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedAgentId(agent.id);
                    setActiveTab('trainer');
                  }}
                  className="w-full py-2.5 rounded-xl bg-purple-500/10 hover:bg-purple-500/20 text-xs font-semibold text-purple-300 border border-purple-500/30 hover:border-purple-400 transition-all flex items-center justify-center gap-2"
                >
                  <span>Train {agent.name}</span>
                  <Sliders className="w-3.5 h-3.5 text-purple-400" />
                </button>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
