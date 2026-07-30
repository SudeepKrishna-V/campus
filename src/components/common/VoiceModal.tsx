import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, X, Sparkles, CheckCircle2 } from 'lucide-react';

interface VoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onVoiceCommandSubmit?: (transcript: string) => void;
}

export const VoiceModal: React.FC<VoiceModalProps> = ({
  isOpen,
  onClose,
  onVoiceCommandSubmit,
}) => {
  const [isListening, setIsListening] = useState(true);
  const [transcript, setTranscript] = useState('Listening for voice command...');
  const [spokenResponse, setSpokenResponse] = useState('');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    // Simulate speech recognition progression
    const phrases = [
      'Listening for voice input...',
      '"Where is my next class at 2 PM?"',
      'Processing query across Master AI & Schedule Agent...',
      '"Your Quantum Algorithm class is in Knowledge Hub Seminar B (5 min walk)."'
    ];

    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step === 1) {
        setTranscript('Where is my next class at 2 PM?');
      } else if (step === 2) {
        setTranscript('Processing via Master AI & Schedule Agent...');
      } else if (step === 3) {
        setIsListening(false);
        setSpokenResponse('Your Quantum Algorithm class is in Knowledge Hub Seminar B (5 min walk). Route uploaded to 3D Map.');
        if (onVoiceCommandSubmit) {
          onVoiceCommandSubmit('Where is my next class at 2 PM?');
        }
      }
    }, 1800);

    return () => clearInterval(interval);
  }, [isOpen, onVoiceCommandSubmit]);

  // Audio wave canvas animation
  useEffect(() => {
    if (!isOpen) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrame: number;
    let time = 0;

    const renderWave = () => {
      time += 0.08;
      const w = (canvas.width = canvas.parentElement?.clientWidth || 360);
      const h = (canvas.height = 100);

      ctx.clearRect(0, 0, w, h);

      const bars = 32;
      const barWidth = 4;
      const spacing = (w - bars * barWidth) / (bars + 1);

      for (let i = 0; i < bars; i++) {
        const x = spacing + i * (barWidth + spacing);
        const amp = isListening ? Math.sin(time + i * 0.4) * 35 + 40 : Math.sin(time * 0.5 + i * 0.2) * 10 + 15;
        const barHeight = Math.max(6, amp);
        const y = (h - barHeight) / 2;

        const grad = ctx.createLinearGradient(0, y, 0, y + barHeight);
        grad.addColorStop(0, '#06B6D4');
        grad.addColorStop(0.5, '#8B5CF6');
        grad.addColorStop(1, '#EC4899');

        ctx.fillStyle = grad;
        ctx.shadowColor = '#06B6D4';
        ctx.shadowBlur = isListening ? 12 : 4;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, 4);
        ctx.fill();
      }

      animFrame = requestAnimationFrame(renderWave);
    };

    renderWave();
    return () => cancelAnimationFrame(animFrame);
  }, [isOpen, isListening]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-lg animate-fadeIn">
      <div className="w-full max-w-lg bg-[#0B1026] border border-cyan-500/40 rounded-3xl p-6 shadow-2xl glass-panel relative flex flex-col items-center text-center">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-secondary-text hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Pulse Orb Icon */}
        <div className="relative mb-6 mt-2">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${isListening ? 'bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 shadow-neon-cyan animate-pulse' : 'bg-cyan-500/20 border border-cyan-400'}`}>
            {isListening ? (
              <Mic className="w-10 h-10 text-white animate-bounce" />
            ) : (
              <Volume2 className="w-10 h-10 text-cyan-300" />
            )}
          </div>
          {isListening && (
            <div className="absolute -inset-3 rounded-full border-2 border-cyan-400/40 animate-ping" />
          )}
        </div>

        <h3 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-cyan-400" /> CampusKnights Voice Assistant
        </h3>
        <p className="text-xs text-secondary-text mb-4">Neural Speech-to-Intent Neural Engine</p>

        {/* Audio Waveform Canvas */}
        <div className="w-full h-24 my-2 flex items-center justify-center bg-white/5 rounded-2xl border border-white/10 p-2 overflow-hidden">
          <canvas ref={canvasRef} className="w-full h-full" />
        </div>

        {/* Live Transcript / Response */}
        <div className="w-full min-h-[70px] bg-[#050816]/80 rounded-2xl p-4 border border-white/10 text-left my-3 flex flex-col justify-center">
          <div className="text-xs text-cyan-400 font-mono mb-1 flex items-center gap-1.5">
            {isListening ? 'USER VOICE INPUT:' : 'AI SYNTHESIZED RESPONSE:'}
          </div>
          <p className="text-sm font-medium text-white italic">
            {spokenResponse ? spokenResponse : transcript}
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 mt-2 w-full">
          <button
            onClick={() => setIsListening(!isListening)}
            className={`flex-1 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${isListening ? 'bg-red-500/20 text-red-300 border border-red-500/40 hover:bg-red-500/30' : 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-neon-cyan'}`}
          >
            {isListening ? (
              <>
                <MicOff className="w-4 h-4" /> Stop Listening
              </>
            ) : (
              <>
                <Mic className="w-4 h-4" /> Speak Again
              </>
            )}
          </button>

          <button
            onClick={onClose}
            className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
