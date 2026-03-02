import React from 'react';
import { motion } from 'framer-motion';

interface IntroOverlayProps {
  onComplete: () => void;
}

const IntroOverlay: React.FC<IntroOverlayProps> = ({ onComplete }) => {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-black text-white overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 1, delay: 2.5, ease: "easeInOut" }}
      onAnimationComplete={onComplete}
    >
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-6xl md:text-9xl font-black tracking-tighter mix-blend-difference"
        >
          YADIRA<span className="text-brand-pink">_MK</span>
        </motion.div>
        
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 200 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
          className="h-1 bg-brand-pink mt-4"
        />

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-6 text-sm font-bold tracking-[0.3em] uppercase text-brand-silver"
        >
          Belleza y Confianza
        </motion.p>
      </div>

      {/* Animated Background Lines */}
      <motion.div 
        className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"
      />
      <motion.div
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.5, ease: "circInOut" }}
        className="absolute inset-0 bg-brand-pink origin-bottom mix-blend-color-dodge opacity-20"
      />
    </motion.div>
  );
};

export default IntroOverlay;