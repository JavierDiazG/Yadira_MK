import React, { useRef } from 'react';
import { Phone, Heart, BookOpen } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PROMOTER_PHONE_NUMBER } from '../constants';

interface HeroProps {
  onShopClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onShopClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const handleBookCall = () => {
    const message = encodeURIComponent("¡Hola Yadira! Me interesa una consultoría de belleza personalizada.");
    window.open(`https://wa.me/${PROMOTER_PHONE_NUMBER}?text=${message}`, '_blank');
  };

  // Canvas Animation Logic
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;
    
    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;
    
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    handleResize();

    // Particles
    const particles: {x: number, y: number, size: number, speed: number, opacity: number}[] = [];
    for(let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2,
        speed: Math.random() * 0.5 + 0.1,
        opacity: Math.random() * 0.5
      });
    }

    // Wave parameters
    let time = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.01;

      // Draw Particles
      particles.forEach(p => {
        p.y -= p.speed;
        if (p.y < 0) p.y = height;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity * (0.5 + 0.5 * Math.sin(time * 2))})`;
        ctx.fill();
      });

      // Draw Interactive Waves (Lines only)
      const waves = [
        { y: height * 0.5, amplitude: 30, frequency: 0.002, speed: 0.02, color: 'rgba(255, 255, 255, 0.3)' },
        { y: height * 0.6, amplitude: 40, frequency: 0.0015, speed: 0.015, color: 'rgba(255, 255, 255, 0.2)' },
        { y: height * 0.7, amplitude: 35, frequency: 0.001, speed: 0.01, color: 'rgba(255, 255, 255, 0.15)' },
        { y: height * 0.8, amplitude: 20, frequency: 0.003, speed: 0.03, color: 'rgba(255, 255, 255, 0.1)' }
      ];

      waves.forEach((wave, index) => {
        ctx.beginPath();
        
        for (let x = 0; x < width; x++) {
          // Calculate distance from mouse to wave point
          const dist = Math.abs(x - mouseX);
          const interaction = Math.max(0, 1 - dist / 300); // Wider effect range for lines
          
          // Dynamic amplitude based on mouse
          const dynamicAmp = wave.amplitude + (interaction * 60); 

          const y = wave.y + Math.sin(x * wave.frequency + time + index) * dynamicAmp;
          
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.strokeStyle = wave.color;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section ref={containerRef} id="hero" className="relative h-screen min-h-[700px] overflow-hidden bg-brand-pink flex items-center justify-center">
      {/* Background Gradients */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0"
      >
         {/* Radial Gradient for depth */}
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-neon/40 via-brand-pink to-brand-pink" />
         
         {/* Subtle animated blobs for movement */}
         <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-[100px] animate-pulse-slow" />
         <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-brand-white/20 rounded-full blur-[100px] animate-pulse-slow delay-1000" />
      </motion.div>

      {/* Interactive Canvas Background */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 z-10"
      />

      {/* Content Overlay - Centered Mission Statement */}
      <div className="relative z-20 w-full max-w-5xl px-6 text-center flex flex-col items-center justify-center h-full">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          {/* Main Hero Logo */}
          <div className="mb-8 w-20 h-20 md:w-28 md:h-28 drop-shadow-2xl">
            <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="100" height="100" rx="28" fill="white" fillOpacity="0.15" />
              <path 
                d="M32 32 L50 58 L68 32" 
                stroke="white" 
                strokeWidth="8" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
              <line 
                x1="50" y1="58" x2="50" y2="80" 
                stroke="white" 
                strokeWidth="8" 
                strokeLinecap="round"
              />
              <circle cx="75" cy="75" r="5" fill="#f0abfc" />
            </svg>
          </div>

          <div className="mb-6">
             <span className="inline-flex items-center gap-2 px-6 py-2 border border-white/40 rounded-full text-xs font-bold tracking-[0.2em] uppercase text-white bg-white/10 backdrop-blur-md shadow-lg">
                <Heart size={12} fill="currentColor" /> Consultoría Exclusiva
             </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-tight drop-shadow-lg tracking-tight">
            Tu Belleza, <br/>
            <span className="text-brand-neon font-serif italic font-normal text-shadow-glow">Tu Poder.</span>
          </h1>

          <p className="text-white text-lg md:text-2xl font-medium leading-relaxed mb-12 drop-shadow-md max-w-2xl mx-auto">
            Mi misión es resaltar tu autenticidad y confianza a través de la excelencia de Mary Kay. Descubre una experiencia de cuidado personal diseñada solo para ti.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full flex-wrap">
            <button 
                onClick={onShopClick}
                className="w-full sm:w-auto px-12 py-5 bg-white text-brand-pink font-black uppercase tracking-widest hover:bg-brand-neon hover:text-white transition-all duration-300 shadow-[0_10px_30px_rgba(219,39,119,0.4)] hover:shadow-[0_10px_40px_rgba(240,171,252,0.6)] hover:-translate-y-1 rounded-full"
            >
                Ver Colección
            </button>

            {/* Winter Catalog Button */}
            <a 
                href="https://drive.google.com/file/d/1ul4np8U8crywe4UPZARpOfw5WxmR5zZu/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-10 py-5 bg-brand-neon text-brand-black font-bold uppercase tracking-widest hover:bg-white hover:text-brand-pink transition-all duration-300 shadow-[0_10px_30px_rgba(240,171,252,0.4)] hover:-translate-y-1 rounded-full flex items-center justify-center gap-2"
            >
                <BookOpen size={18} />
                <span>Catálogo Invierno</span>
            </a>

            <button 
                onClick={handleBookCall}
                className="w-full sm:w-auto px-10 py-5 border-2 border-white text-white font-bold uppercase tracking-widest hover:bg-white hover:text-brand-pink transition-all duration-300 rounded-full flex items-center justify-center gap-3 backdrop-blur-sm"
            >
                <Phone size={18} /> 
                <span>Agendar Asesoría</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;