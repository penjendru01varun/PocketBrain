import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Mic, X, Volume2, Globe, Sparkles } from 'lucide-react';

const VoiceScreen = ({ onBack }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [lang, setLang] = useState('en-US');
  const recognitionRef = React.useRef(null);

  useEffect(() => {
    startListening();
    return () => {
      if (recognitionRef.current) recognitionRef.current.stop();
    };
  }, [lang]);

  const startListening = () => {
    if (recognitionRef.current) recognitionRef.current.stop();

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setTranscript("Speech recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = lang;
    recognition.interimResults = true;
    recognition.continuous = false;
    recognitionRef.current = recognition;

    recognition.onstart = () => {
      setIsListening(true);
      setTranscript('');
    };

    recognition.onresult = (event) => {
      const current = event.resultIndex;
      const transcriptText = event.results[current][0].transcript;
      setTranscript(transcriptText);

      if (event.results[current].isFinal) {
        setIsListening(false);
        setTimeout(() => {
          onBack(transcriptText);
        }, 1000);
      }
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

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
          onClick={() => onBack()}
          className="p-3 rounded-2xl glass border-white/10"
        >
          <ArrowLeft size={20} />
        </motion.button>
        <div
          onClick={() => setLang(lang === 'en-US' ? 'hi-IN' : 'en-US')}
          className="flex items-center gap-2 px-4 py-2 glass rounded-full border-accent-cyan/20 cursor-pointer hover:bg-white/5 transition-colors"
        >
          <Globe size={14} className="text-accent-cyan" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-accent-cyan">
            {lang === 'en-US' ? 'English' : 'Hindi'} (Vosk Lite)
          </span>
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
              {transcript || (isListening ? "Listening..." : "Tap mic to start")}
            </p>
          </motion.div>
          <p className="text-xs text-text-secondary/60 font-medium">
            {isListening ? (lang === 'en-US' ? "Say something..." : "कुछ बोलिये...") : "Ready for local processing"}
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
          onClick={isListening ? () => { } : startListening}
          className={`w-20 h-20 rounded-full flex items-center justify-center relative z-20 transition-all duration-500 ${isListening ? 'bg-accent-cyan text-black shadow-2xl shadow-accent-cyan/50' : 'bg-white/10 text-white'}`}
        >
          {isListening ? <div className="w-6 h-6 bg-black rounded-sm animate-pulse" /> : <Mic size={32} />}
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
