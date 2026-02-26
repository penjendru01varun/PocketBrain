import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const SplashScreen = () => {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const newParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 200 - 100,
      y: Math.random() * 200 - 100,
      size: Math.random() * 4 + 2,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="h-full w-full bg-black flex flex-col items-center justify-center relative overflow-hidden">
      {/* Particle Brain Animation */}
      <div className="relative w-40 h-40 flex items-center justify-center">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ x: p.x * 2, y: p.y * 2, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={{
              duration: 2.5,
              ease: "easeOut",
              delay: Math.random() * 0.5
            }}
            className="absolute bg-accent-cyan rounded-full"
            style={{ width: p.size, height: p.size, filter: 'blur(1px)' }}
          />
        ))}
        
        {/* Core Glow */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: [0, 0.5, 0.2] }}
          transition={{ duration: 3, delay: 1 }}
          className="absolute w-32 h-32 bg-accent-cyan/20 rounded-full blur-3xl"
        />
        
        {/* Animated Ring */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1.2, opacity: [0, 1, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute w-40 h-40 border border-accent-cyan/30 rounded-full"
        />
      </div>

      {/* Text Reveal */}
      <div className="mt-12 text-center pointer-events-none">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
          className="text-4xl font-bold tracking-tighter text-white"
        >
          Pocket<span className="text-accent-cyan">Brain</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.5 }}
          className="text-xs text-text-secondary mt-2 tracking-widest uppercase font-medium"
        >
          Your AI. Your Device. Your Privacy.
        </motion.p>
      </div>

      <div className="absolute bottom-10 flex flex-col items-center gap-2">
         <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1 }}
           className="text-[9px] uppercase tracking-[0.3em] text-text-secondary/40 font-bold"
         >
           Presented by The Mavericks
         </motion.div>
      </div>

      {/* Loading Indicator */}
      <div className="absolute bottom-20 flex flex-col items-center gap-3">
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              className="w-1.5 h-1.5 bg-accent-cyan rounded-full"
            />
          ))}
        </div>
        <motion.span
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-[10px] text-accent-cyan/60 font-mono tracking-tight"
        >
          Initializing Local Models...
        </motion.span>
      </div>
    </div>
  );
};

export default SplashScreen;
