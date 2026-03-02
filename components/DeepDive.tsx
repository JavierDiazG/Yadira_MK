import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const DeepDive: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Animations for Product 1 (Lipstick)
  const scale1 = useTransform(scrollYProgress, [0.05, 0.25], [0.5, 1.5]);
  const opacity1 = useTransform(scrollYProgress, [0.05, 0.2, 0.3], [0, 1, 0]);
  const textOpacity1 = useTransform(scrollYProgress, [0.1, 0.2, 0.25], [0, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0.05, 0.25], [100, -100]);

  // Animations for Product 2 (Compact)
  const scale2 = useTransform(scrollYProgress, [0.3, 0.55], [0.5, 1.5]);
  const opacity2 = useTransform(scrollYProgress, [0.3, 0.45, 0.6], [0, 1, 0]);
  const textOpacity2 = useTransform(scrollYProgress, [0.35, 0.45, 0.55], [0, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.3, 0.55], [100, -100]);

  // Animations for Product 3 (Serum)
  const scale3 = useTransform(scrollYProgress, [0.6, 0.85], [0.5, 1.5]);
  const opacity3 = useTransform(scrollYProgress, [0.6, 0.75, 0.9], [0, 1, 0]);
  const textOpacity3 = useTransform(scrollYProgress, [0.65, 0.75, 0.85], [0, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.6, 0.85], [100, -100]);

  return (
    <div ref={containerRef} id="deep-dive" className="relative h-[400vh] bg-brand-black text-white">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden perspective-[1000px]">
        
        {/* Ambient Background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-pink/20 via-brand-black to-brand-black"></div>
        
        {/* Floating Particles */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 mix-blend-overlay"></div>

        {/* Stage 1: Lipstick */}
        <motion.div 
          style={{ scale: scale1, opacity: opacity1, y: y1 }}
          className="absolute z-10 w-64 h-64 md:w-96 md:h-96"
        >
          <img 
            src="https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&q=80&w=800&remove-bg=true" 
            alt="Lipstick" 
            className="w-full h-full object-contain drop-shadow-[0_0_30px_rgba(219,39,119,0.5)]"
          />
        </motion.div>
        <motion.div 
          style={{ opacity: textOpacity1 }}
          className="absolute z-20 top-1/2 left-4 md:left-20 -translate-y-1/2 max-w-xs"
        >
          <h3 className="text-4xl font-serif italic text-brand-neon mb-2">Velvet Touch</h3>
          <p className="text-sm font-light text-gray-300 border-l-2 border-brand-pink pl-4">
            24-hour pigment lock technology. Transfer-proof matte finish that feels like nothing.
          </p>
        </motion.div>

        {/* Stage 2: Compact */}
        <motion.div 
          style={{ scale: scale2, opacity: opacity2, y: y2 }}
          className="absolute z-10 w-64 h-64 md:w-96 md:h-96"
        >
           <img 
            src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=800" 
            alt="Compact" 
            className="w-full h-full object-contain rounded-full drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]"
          />
        </motion.div>
        <motion.div 
          style={{ opacity: textOpacity2 }}
          className="absolute z-20 top-1/2 right-4 md:right-20 -translate-y-1/2 text-right max-w-xs"
        >
          <h3 className="text-4xl font-serif italic text-white mb-2">Luminous Skin</h3>
          <p className="text-sm font-light text-gray-300 border-r-2 border-brand-pink pr-4">
            Micronized pearl powder meets vegan collagen. Blur reality with a single swipe.
          </p>
        </motion.div>

        {/* Stage 3: Serum */}
        <motion.div 
          style={{ scale: scale3, opacity: opacity3, y: y3 }}
          className="absolute z-10 w-48 h-80 md:w-64 md:h-[500px]"
        >
           <img 
            src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800" 
            alt="Serum" 
            className="w-full h-full object-contain drop-shadow-[0_0_40px_rgba(240,171,252,0.6)]"
          />
        </motion.div>
        <motion.div 
          style={{ opacity: textOpacity3 }}
          className="absolute z-20 bottom-20 left-1/2 -translate-x-1/2 text-center max-w-md"
        >
          <h3 className="text-5xl font-serif italic text-brand-pink mb-4">Cellular Rebirth</h3>
          <p className="text-sm font-light text-gray-300 bg-black/50 backdrop-blur-md p-4 rounded-lg border border-white/10">
            Active botanicals infused with gold nanoparticles. Time is now optional.
          </p>
        </motion.div>

        <div className="absolute bottom-8 text-white/30 text-[10px] tracking-[0.3em] uppercase animate-pulse">
          Scroll to Explore
        </div>
      </div>
    </div>
  );
};

export default DeepDive;