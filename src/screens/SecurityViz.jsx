import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Lock, Unlock, Shield, Key, Eye, Fingerprint, Database, Zap } from 'lucide-react';

const SecurityViz = ({ onBack }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStage(prev => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const stages = [
    { title: "AES-256 GCM", desc: "Data is fragmented and encrypted using 256-bit block ciphers before reaching the disk.", icon: <Lock /> },
    { title: "Secure Enclave", desc: "Encryption keys are stored in hardware-isolated processors, inaccessible to the OS.", icon: <Shield /> },
    { title: "Zero-Trust", desc: "Every local data request is verified via biometric-bound hardware tokens.", icon: <Fingerprint /> },
    { title: "SQLCipher v4", desc: "Database level encryption ensures 0% data leakage even if hardware is stolen.", icon: <Database /> }
  ];

  return (
    <div className="h-full w-full bg-black overflow-hidden flex flex-col">
       {/* Header */}
       <div className="pt-10 pb-6 px-8 flex items-center justify-between">
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="p-3 rounded-2xl glass border-white/10"
          >
            <ArrowLeft size={20} />
          </motion.button>
          <h1 className="text-xl font-bold tracking-tight">Security Engine</h1>
          <div className="w-10" />
       </div>

       <div className="flex-1 px-8 flex flex-col items-center justify-center -mt-10">
          {/* Main Encryption Animation */}
          <div className="relative w-72 h-72 flex items-center justify-center">
             {/* Central Node */}
             <motion.div
               animate={{ 
                 scale: [1, 1.05, 1],
                 borderColor: ['rgba(0,245,255,0.2)', 'rgba(0,245,255,0.4)', 'rgba(0,245,255,0.2)']
               }}
               transition={{ duration: 2, repeat: Infinity }}
               className="w-40 h-40 rounded-[40px] border-2 border-accent-cyan flex items-center justify-center bg-accent-cyan/5 relative z-10"
             >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={stage}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="text-accent-cyan"
                  >
                     {React.cloneElement(stages[stage].icon, { size: 64 })}
                  </motion.div>
                </AnimatePresence>
             </motion.div>

             {/* Orbiting particles (Data blocks) */}
             {Array.from({ length: 12 }).map((_, i) => (
                <OrbitingBlock key={i} index={i} stage={stage} />
             ))}

             {/* Secure Perimeter */}
             <div className="absolute inset-0 border border-white/5 rounded-full" />
             <div className="absolute inset-4 border border-white/5 rounded-full" />
          </div>

          {/* Status Text */}
          <div className="text-center mt-12 max-w-[280px]">
             <motion.h2 
               key={`title-${stage}`}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-2xl font-bold mb-3 tracking-tight"
             >
               {stages[stage].title}
             </motion.h2>
             <motion.p 
                key={`desc-${stage}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs text-text-secondary leading-relaxed"
             >
               {stages[stage].desc}
             </motion.p>
          </div>

          <div className="mt-12 w-full grid grid-cols-4 gap-2">
             {stages.map((s, i) => (
                <div key={i} className={`h-1.5 rounded-full transition-all duration-500 ${i === stage ? 'bg-accent-cyan w-full shadow-[0_0_10px_rgba(0,245,255,0.5)]' : 'bg-white/10 w-full'}`} />
             ))}
          </div>
       </div>

       {/* Security Metrics */}
       <div className="p-8 grid grid-cols-2 gap-4">
          <Metric label="Cipher Strength" value="256-bit" />
          <Metric label="Auth Level" value="Level 4" />
       </div>
    </div>
  );
};

const OrbitingBlock = ({ index, stage }) => {
  const angle = (index / 12) * Math.PI * 2;
  const radius = 120;
  return (
    <motion.div
      animate={{ 
        rotate: 360,
        x: [Math.cos(angle) * radius, Math.cos(angle + 0.1) * radius],
        y: [Math.sin(angle) * radius, Math.sin(angle + 0.1) * radius]
      }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className={`absolute w-3 h-3 rounded-sm border ${stage % 2 === 0 ? 'border-accent-cyan bg-accent-cyan/10' : 'border-accent-purple bg-accent-purple/10'}`}
      style={{ left: 'calc(50% - 6px)', top: 'calc(50% - 6px)' }}
    />
  );
};

const Metric = ({ label, value }) => (
  <div className="glass border-white/5 p-4 rounded-2xl flex flex-col gap-1 items-center">
     <span className="text-[8px] text-text-secondary uppercase tracking-widest font-bold">{label}</span>
     <span className="text-sm font-bold text-success-green">{value}</span>
  </div>
);

export default SecurityViz;
