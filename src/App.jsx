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
    <div className="flex items-center justify-center min-h-screen bg-black">
      {/* Mobile Shell Container */}
      <div className="relative w-[390px] h-[844px] bg-black rounded-[50px] shadow-2xl border-[8px] border-[#1A1A1A] overflow-hidden flex flex-col">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-[#1A1A1A] rounded-b-2xl z-50"></div>

        {/* Battery/Clock Statbar Simulation */}
        <div className="flex justify-between px-8 pt-4 pb-2 text-[10px] text-white/60 font-medium z-40">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center">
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

        {/* Global Privacy Indicator (Persistent Footer or Floating) */}
        {currentScreen !== 'splash' && currentScreen !== 'onboarding' && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-4 py-1.5 glass rounded-full flex items-center gap-2 z-50 pointer-events-none">
            <div className={`w-2 h-2 rounded-full ${isSecure ? 'bg-success-green glow-green' : 'bg-warning-orange'}`}></div>
            <span className="text-[10px] uppercase tracking-widest font-bold">100% On-Device</span>
          </div>
        )}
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
