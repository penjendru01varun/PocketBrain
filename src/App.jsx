import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SplashScreen from './screens/SplashScreen';
import Onboarding from './screens/Onboarding';
import ChatScreen from './screens/ChatScreen';
import PrivacyDashboard from './screens/PrivacyDashboard';
import ContextScreen from './screens/ContextScreen';
import ComparisonScreen from './screens/ComparisonScreen';
import SecurityViz from './screens/SecurityViz';
import VoiceScreen from './screens/VoiceScreen';
import SettingsScreen from './screens/SettingsScreen';
import TasksScreen from './screens/TasksScreen';
import NotesScreen from './screens/NotesScreen';
import Badges from './components/Badges';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [isSecure, setIsSecure] = useState(true);
  const [voiceInput, setVoiceInput] = useState('');
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }).toLowerCase();
  };

  useEffect(() => {
    if (currentScreen === 'splash') {
      const timer = setTimeout(() => setCurrentScreen('onboarding'), 3500);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  const screens = {
    splash: <SplashScreen />,
    onboarding: <Onboarding onComplete={() => setCurrentScreen('chat')} />,
    chat: <ChatScreen onNavigate={setCurrentScreen} voiceInput={voiceInput} onClearVoiceInput={() => setVoiceInput('')} />,
    privacy: <PrivacyDashboard onBack={() => setCurrentScreen('chat')} onNavigate={setCurrentScreen} />,
    context: <ContextScreen onBack={() => setCurrentScreen('chat')} />,
    comparison: <ComparisonScreen onBack={() => setCurrentScreen('chat')} />,
    security: <SecurityViz onBack={() => setCurrentScreen('chat')} />,
    voice: <VoiceScreen onBack={(text) => {
      if (text) setVoiceInput(text);
      setCurrentScreen('chat');
    }} />,
    settings: <SettingsScreen onBack={() => setCurrentScreen('chat')} />,
    tasks: <TasksScreen onBack={() => setCurrentScreen('chat')} />,
    notes: <NotesScreen onBack={() => setCurrentScreen('chat')} />
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-black overflow-hidden relative">
      {/* Background Animated Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-accent-cyan/10 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent-purple/10 blur-[120px] rounded-full animate-pulse delay-700"></div>

      {/* Main iPhone Shell */}
      <div className="relative w-[390px] h-[844px] bg-[#000000] rounded-[60px] iphone-border overflow-hidden flex flex-col scale-[0.95] md:scale-100 transition-all duration-500 hover:shadow-[0_0_80px_rgba(255,255,255,0.15)]">

        {/* White Animated Shimmer Effect (Over Shining) */}
        <div className="shimmer-layer"></div>

        {/* Dynamic Island (iPhone Notch) */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[120px] h-[35px] bg-[#1A1A1A] rounded-[20px] z-50 flex items-center justify-around px-4 border border-white/5 shadow-lg">
          <div className="w-2.5 h-2.5 rounded-full bg-[#1A1A1A] border-2 border-white/10"></div>
          <div className="w-10 h-1.5 rounded-full bg-white/5"></div>
        </div>

        {/* Battery/Clock Statbar Simulation */}
        <div className="flex justify-between px-10 pt-6 pb-2 text-[11px] text-white/70 font-semibold z-40">
          <div className="flex gap-1.5 items-center">
            <span>{formatTime(time)}</span>
          </div>
          <div className="flex gap-2 items-center">
            {/* Jio & Signal Feature */}
            <div className="flex items-center gap-1">
              <span className="text-[8px] font-bold tracking-tighter text-white/40">Jio</span>
              <div className="flex items-end gap-[1px] h-2 mb-[1px]">
                <div className="w-[1.5px] h-1 bg-white/60 rounded-[0.5px]"></div>
                <div className="w-[1.5px] h-1.5 bg-white/60 rounded-[0.5px]"></div>
                <div className="w-[1.5px] h-2 bg-white/60 rounded-[0.5px]"></div>
                <div className="w-[1.5px] h-2.5 bg-white/20 rounded-[0.5px]"></div>
              </div>
            </div>
            <Badges small />
            <div className="w-5 h-2.5 border border-white/30 rounded-sm relative">
              <div className="absolute top-0.5 left-0.5 bottom-0.5 right-1 bg-white/80 rounded-[1px]"></div>
            </div>
          </div>
        </div>

        {/* Dynamic Screen Content */}
        <div className="flex-1 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="h-full w-full"
            >
              {screens[currentScreen]}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* Team Info for Presentation Background */}
      <div className="absolute bottom-8 right-8 text-right hidden xl:block">
        <h2 className="text-accent-cyan font-bold text-xl uppercase tracking-tighter">The Mavericks</h2>
        <p className="text-text-secondary text-sm">Team ID: THI26_180</p>
        <p className="text-text-secondary/50 text-xs">Tech-Ideathon 2026</p>
      </div>
    </div>
  );
};

export default App;
