import React, { useEffect, useRef } from 'react';

export const Robot3DCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = (e.clientX - rect.left - rect.width / 2) * 0.05;
      mouseY = (e.clientY - rect.top - rect.height / 2) * 0.05;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      time += 0.025;
      const w = (canvas.width = canvas.parentElement?.clientWidth || 450);
      const h = (canvas.height = canvas.parentElement?.clientHeight || 450);

      ctx.clearRect(0, 0, w, h);

      const centerX = w / 2 + mouseX;
      const centerY = h / 2 + mouseY + Math.sin(time) * 10;

      // 1. Ambient Outer Core Glow
      const glowGrad = ctx.createRadialGradient(centerX, centerY, 20, centerX, centerY, 180);
      glowGrad.addColorStop(0, 'rgba(6, 182, 212, 0.4)');
      glowGrad.addColorStop(0.4, 'rgba(139, 92, 246, 0.25)');
      glowGrad.addColorStop(1, 'rgba(5, 8, 22, 0)');
      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, w, h);

      // 2. Orbital Rings (3D Rotation projection)
      for (let ring = 0; ring < 3; ring++) {
        const radius = 90 + ring * 30;
        const angleOffset = time * (ring % 2 === 0 ? 1 : -1.2) + ring * 1.5;

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(angleOffset * 0.3);
        ctx.scale(1, 0.35 + ring * 0.05); // Isometric tilt

        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.strokeStyle = ring === 0 ? '#06B6D4' : ring === 1 ? '#8B5CF6' : '#EC4899';
        ctx.lineWidth = 2;
        ctx.shadowColor = ctx.strokeStyle;
        ctx.shadowBlur = 15;
        ctx.stroke();

        // Orbital energy beads on ring
        const beadAngle = angleOffset * 2;
        const beadX = Math.cos(beadAngle) * radius;
        const beadY = Math.sin(beadAngle) * radius;

        ctx.beginPath();
        ctx.arc(beadX, beadY, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowColor = '#FFFFFF';
        ctx.shadowBlur = 20;
        ctx.fill();

        ctx.restore();
      }

      // 3. Central AI Head & Visor Shell (Floating Glass Sphere Robot Core)
      ctx.save();
      ctx.translate(centerX, centerY);

      // Main Outer Robot Core Shield
      ctx.beginPath();
      ctx.arc(0, -10, 52, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(11, 16, 38, 0.85)';
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.7)';
      ctx.lineWidth = 2.5;
      ctx.shadowColor = '#06B6D4';
      ctx.shadowBlur = 25;
      ctx.fill();
      ctx.stroke();

      // Cyber Visor Arc (Glowing Cyan / Magenta Pulse)
      ctx.beginPath();
      ctx.ellipse(0, -18, 38, 16, 0, 0, Math.PI * 2);
      const visorGrad = ctx.createLinearGradient(-30, -18, 30, -18);
      visorGrad.addColorStop(0, '#06B6D4');
      visorGrad.addColorStop(0.5, '#3B82F6');
      visorGrad.addColorStop(1, '#8B5CF6');
      ctx.fillStyle = visorGrad;
      ctx.shadowColor = '#06B6D4';
      ctx.shadowBlur = 20;
      ctx.fill();

      // Dual Cyber Visor "Eyes" / Audio Wave Visualizer inside head
      for (let eye = -1; eye <= 1; eye += 2) {
        const eyeX = eye * 16;
        const pulseEye = Math.sin(time * 3 + eye) * 2;
        ctx.beginPath();
        ctx.arc(eyeX, -18, 5 + pulseEye, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowColor = '#FFFFFF';
        ctx.shadowBlur = 15;
        ctx.fill();
      }

      // Robot Base Floating Platform / Neck Collar
      ctx.beginPath();
      ctx.ellipse(0, 38, 42, 12, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(139, 92, 246, 0.4)';
      ctx.strokeStyle = 'rgba(236, 72, 153, 0.6)';
      ctx.lineWidth = 2;
      ctx.fill();
      ctx.stroke();

      ctx.restore();

      // 4. Floating Holographic Data Particles
      for (let p = 0; p < 12; p++) {
        const px = centerX + Math.sin(time + p) * (110 + (p * 8) % 40);
        const py = centerY + Math.cos(time * 0.8 + p * 1.5) * (70 + (p * 10) % 50);
        const size = (p % 3) + 2;

        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fillStyle = p % 2 === 0 ? '#06B6D4' : '#EC4899';
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 10;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full h-[420px] flex items-center justify-center">
      <canvas ref={canvasRef} className="w-full h-full" />
    </div>
  );
};
