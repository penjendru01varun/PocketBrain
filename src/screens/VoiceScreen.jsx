import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Mic, X, Volume2, Globe, Sparkles } from 'lucide-react';

const VoiceScreen = ({ onBack }) => {
  const [isListening, setIsListening] = useState(true);
  const [transcript, setTranscript] = useState('');
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    if (isListening) {
      const interval = setInterval(() => {
        setPulse(p => (p + 1) % 10);
      }, 100);
      
      const text = "Remind me to submit the ideathon report tomorrow at 5 PM";
      let i = 0;
      const typeInterval = setInterval(() => {
        if (i < text.length) {
          setTranscript(text.substring(0, i + 1));
          i++;
        } else {
          clearInterval(typeInterval);
          setTimeout(() => {
            setIsListening(false);
            // Simulate navigation back to chat with the result
            setTimeout(() => onBack(), 1500);
          }, 1000);
        }
      }, 50);

      return () => {
        clearInterval(interval);
        clearInterval(typeInterval);
      };
    }
  }, [isListening]);

  return (
    <div className="h-full w-full bg-black flex flex-col items-center justify-between p-12 relative overflow-hidden">
      {/* Background Glow */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute inset-0 bg-accent-cyan/10 blur-[100px] rounded-full"
      />

      <div className="w-full flex justify-between items-center z-10">
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className="p-3 rounded-2xl glass border-white/10"
        >
          <ArrowLeft size={20} />
        </motion.button>
        <div className="flex items-center gap-2 px-4 py-2 glass rounded-full border-accent-cyan/20">
          <Globe size={14} className="text-accent-cyan" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-accent-cyan">Vosk Offline STT</span>
        </div>
        <div className="w-10" />
      </div>

      {/* Main Waveform Animation */}
      <div className="relative flex flex-col items-center gap-12 z-10">
         <div className="flex items-end gap-1.5 h-32">
            {Array.from({ length: 24 }).map((_, i) => (
               <motion.div
                 key={i}
                 animate={{ 
                   height: isListening ? [20, Math.random() * 80 + 20, 20] : 10,
                   opacity: isListening ? 1 : 0.2
                 }}
                 transition={{ 
                   duration: 0.5, 
                   repeat: isListening ? Infinity : 0,
                   delay: i * 0.05
                 }}
                 className="w-1.5 bg-accent-cyan rounded-full"
               />
            ))}
         </div>

         <div className="text-center space-y-4">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="px-6 py-4 glass border-white/10 rounded-3xl max-w-[300px]"
            >
               <p className="text-lg font-medium leading-tight">
                 {transcript || "Listening..."}
               </p>
            </motion.div>
            <p className="text-xs text-text-secondary/60 font-medium">
              {isListening ? "Say something..." : "Processing locally..."}
            </p>
         </div>
      </div>

      {/* Mic Button & Voice Feedback */}
      <div className="relative z-10">
         <motion.div
           animate={{ scale: isListening ? [1, 1.5, 1] : 1, opacity: isListening ? [0.5, 0] : 0 }}
           transition={{ duration: 1.5, repeat: Infinity }}
           className="absolute inset-0 bg-accent-cyan rounded-full"
         />
         <motion.button
           whileTap={{ scale: 0.9 }}
           onClick={() => setIsListening(!isListening)}
           className={`w-20 h-20 rounded-full flex items-center justify-center relative z-20 transition-all duration-500 ${isListening ? 'bg-accent-cyan text-black shadow-2xl shadow-accent-cyan/50' : 'bg-white/10 text-white'}`}
         >
           {isListening ? <X size={32} /> : <Mic size={32} />}
         </motion.button>
      </div>

      <div className="flex gap-8 z-10">
         <div className="flex flex-col items-center gap-2">
            <Volume2 size={20} className="text-text-secondary" />
            <span className="text-[8px] font-bold uppercase tracking-widest text-text-secondary">Coqui TTS</span>
         </div>
         <div className="flex flex-col items-center gap-2">
            <Sparkles size={20} className="text-accent-purple" />
            <span className="text-[8px] font-bold uppercase tracking-widest text-accent-purple">NPU Render</span>
         </div>
      </div>
    </div>
  );
};

export default VoiceScreen;
