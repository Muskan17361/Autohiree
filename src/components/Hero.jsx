import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

export const Hero = ({ onSearch, setView }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particles representing nodes of the brain network
    const particleCount = 48;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1.5,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw trails/connections
      for (let i = 0; i < particleCount; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;

        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        // Draw particle node
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#6366f1'; // Indigo-glowing particle
        ctx.shadowBlur = 4;
        ctx.shadowColor = '#c7d2fe';
        ctx.fill();
        ctx.shadowBlur = 0; // reset

        // Draw connections to nearby particles
        for (let j = i + 1; j < particleCount; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 85) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            const alpha = (1 - dist / 85) * 0.25;
            ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="pt-36 pb-20 px-6 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-12 gap-12 items-center">
        {/* Left column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-6 space-y-8"
        >
          <h1 className="text-5xl md:text-7xl font-sans font-extrabold text-[#111827] leading-[1.1] tracking-tight">
            Hire Smarter <br />
            with <span className="text-[#a855f7] relative">AI.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-[#4b5563] max-w-xl leading-relaxed font-light">
            AutoHire AI connects you instantly with verified freelancers powered by intelligent matching.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              onClick={() => setView('jobs')}
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 hover:shadow-lg hover:shadow-indigo-500/10 text-white font-semibold rounded-xl transition-all hover:-translate-y-0.5"
            >
              I'm Hiring
            </button>
            <button 
              onClick={() => setView('talent')}
              className="px-8 py-4 bg-violet-50 hover:bg-violet-100 border border-violet-200 text-violet-700 font-semibold rounded-xl transition-all hover:-translate-y-0.5"
            >
              I'm a Freelancer
            </button>
          </div>
        </motion.div>

        {/* Right column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="lg:col-span-6"
        >
          <div className="relative w-full aspect-square md:aspect-[4/3] rounded-[24px] overflow-hidden border border-indigo-100 bg-white p-4 flex items-center justify-center shadow-lg">
            {/* Absolute overlay elements for nice grid details */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#f5f3ff_1px,transparent_1px),linear-gradient(to_bottom,#f5f3ff_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-80"></div>
            
            {/* Canvas connecting lines */}
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
            
            {/* Decorative high-tech border */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-indigo-500/30"></div>
            <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-indigo-500/30"></div>
            <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-indigo-500/30"></div>
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-indigo-500/30"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

