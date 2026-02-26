import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Cpu, Brain, Github, ChevronRight } from 'lucide-react';

const slides = [
  {
    title: "100% Offline",
    subtitle: "Your secrets stay yours. Period.",
    description: "Runs entirely on your device hardware. Zero data leaves your phone, ever.",
    icon: <Shield size={80} className="text-success-green" />,
    color: "from-success-green/20",
    animation: "shield"
  },
  {
    title: "On-Device Intelligence",
    subtitle: "Powerful AI on your hardware",
    description: "Utilizes NPU/GPU acceleration for lightning-fast Llama 3 8B inference.",
    icon: <Cpu size={80} className="text-accent-cyan" />,
    color: "from-accent-cyan/20",
    animation: "chip"
  },
  {
    title: "Personal Context",
    subtitle: "Learns you, never shares you",
    description: "Securely indexes your calendar, notes, and contacts for tailored assistance.",
    icon: <Brain size={80} className="text-accent-purple" />,
    color: "from-accent-purple/20",
    animation: "context"
  },
  {
    title: "Open Source Core",
    subtitle: "Transparent and Auditable",
    description: "Built on open-source ML frameworks. Fully auditable and HIPAA ready.",
    icon: <Github size={80} className="text-white" />,
    color: "from-white/10",
    animation: "open"
  }
];

const Onboarding = ({ onComplete }) => {
  const [index, setIndex] = useState(0);

  const next = () => {
    if (index === slides.length - 1) {
      onComplete();
    } else {
      setIndex(index + 1);
    }
  };

  return (
    <div className="h-full w-full bg-black flex flex-col items-center p-8 relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          className="flex-1 flex flex-col items-center justify-center text-center w-full"
        >
          {/* Main Visual */}
          <div className={`relative w-64 h-64 rounded-full bg-gradient-to-b ${slides[index].color} to-transparent flex items-center justify-center mb-12`}>
             <motion.div
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
             >
               {slides[index].icon}
             </motion.div>
             
             {/* Animation specific to slide */}
             {index === 0 && <ShieldAnimation />}
             {index === 1 && <ChipAnimation />}
          </div>

          <h2 className="text-3xl font-bold mb-2 tracking-tight">{slides[index].title}</h2>
          <h3 className={`text-sm font-semibold mb-4 uppercase tracking-widest ${slides[index].color.replace('from-', 'text-')}`.replace('/20', '')}>{slides[index].subtitle}</h3>
          <p className="text-text-secondary text-sm leading-relaxed max-w-[280px]">
            {slides[index].description}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Progress Dots */}
      <div className="flex gap-2 mb-8">
        {slides.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? 'w-8 bg-accent-cyan' : 'w-2 bg-white/20'}`}
          />
        ))}
      </div>

      {/* Next Button */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={next}
        className="w-full py-4 rounded-2xl bg-white text-black font-bold flex items-center justify-center gap-2 group overflow-hidden relative"
      >
        <div className="absolute inset-0 bg-accent-cyan/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
        <span className="relative z-10">{index === slides.length - 1 ? 'Get Started' : 'Next'}</span>
        <ChevronRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
      </motion.button>
    </div>
  );
};

const ShieldAnimation = () => (
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
    {[1, 2, 3].map((i) => (
      <motion.div
        key={i}
        animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
        className="absolute w-32 h-32 border border-success-green/30 rounded-full"
      />
    ))}
  </div>
);

const ChipAnimation = () => (
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
     <div className="grid grid-cols-4 gap-2 opacity-20">
       {Array.from({ length: 16 }).map((_, i) => (
         <motion.div
           key={i}
           animate={{ opacity: [0.1, 1, 0.1] }}
           transition={{ duration: 1, delay: Math.random() * 2, repeat: Infinity }}
           className="w-4 h-4 bg-accent-cyan rounded-sm"
         />
       ))}
     </div>
  </div>
);

export default Onboarding;
