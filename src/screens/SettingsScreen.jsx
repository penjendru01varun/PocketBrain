import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, User, Shield, Lock, Bell, Moon, Sun, Monitor, Cpu, Zap, Thermometer, Maximize, Trash2, Key, Info } from 'lucide-react';

const SettingsScreen = ({ onBack }) => {
  const [temp, setTemp] = useState(0.7);
  const [context, setContext] = useState(4096);
  const [accent, setAccent] = useState('cyan');
  const [theme, setTheme] = useState('dark');

  return (
    <div className="h-full w-full bg-black overflow-y-auto pb-20">
      {/* Header */}
      <div className="pt-10 pb-6 px-8 sticky top-0 bg-black/80 backdrop-blur-md z-20 flex items-center justify-between">
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className="p-3 rounded-2xl glass border-white/10"
        >
          <ArrowLeft size={20} />
        </motion.button>
        <h1 className="text-xl font-bold tracking-tight">Settings</h1>
        <div className="w-10" />
      </div>

      <div className="px-8 mt-4 space-y-8">
        {/* Model Settings */}
        <section>
          <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary mb-4 flex items-center gap-2">
            <Cpu size={12} className="text-accent-cyan" /> Model Configuration
          </h2>
          <div className="space-y-4">
            <div className="glass border-white/5 p-5 rounded-3xl">
              <div className="flex justify-between items-center mb-4">
                 <div className="flex items-center gap-3">
                   <Thermometer size={18} className="text-warning-orange" />
                   <span className="text-sm font-bold">Inference Temp</span>
                 </div>
                 <span className="text-xs font-mono text-accent-cyan">{temp}</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="1.5" 
                step="0.1" 
                value={temp} 
                onChange={(e) => setTemp(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-white/10 rounded-full appearance-none accent-accent-cyan cursor-pointer"
              />
              <div className="flex justify-between mt-2 text-[10px] text-text-secondary font-medium">
                <span>Deterministic</span>
                <span>Creative</span>
              </div>
            </div>

            <div className="glass border-white/5 p-5 rounded-3xl">
              <div className="flex justify-between items-center mb-4">
                 <div className="flex items-center gap-3">
                   <Maximize size={18} className="text-accent-purple" />
                   <span className="text-sm font-bold">Context Length</span>
                 </div>
                 <span className="text-xs font-mono text-accent-purple">{context} tokens</span>
              </div>
              <div className="flex gap-2">
                {[2048, 4096, 8192].map(val => (
                  <button 
                    key={val}
                    onClick={() => setContext(val)}
                    className={`flex-1 py-2 rounded-xl text-[10px] font-bold border transition-all ${context === val ? 'bg-accent-purple/20 border-accent-purple/50 text-accent-purple' : 'bg-white/5 border-white/10 text-text-secondary'}`}
                  >
                    {val/1024}K
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Privacy & Security */}
        <section>
          <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary mb-4 flex items-center gap-2">
            <Shield size={12} className="text-success-green" /> Security Controls
          </h2>
          <div className="space-y-3">
            <SettingsItem icon={<Lock size={18} />} label="Granular Permissions" sub="Per-data type access" />
            <SettingsItem icon={<Key size={18} />} label="Encryption Keys" sub="Manage local root keys" />
            <SettingsItem icon={<Zap size={18} />} label="Offline Sync" sub="Local network backup" />
          </div>
        </section>

        {/* Appearance */}
        <section>
          <h2 className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-secondary mb-4 flex items-center gap-2">
            <Monitor size={12} className="text-accent-cyan" /> Appearance
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-5 glass rounded-3xl border-white/5">
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 flex items-center justify-center">
                  {theme === 'dark' ? <Moon size={20} className="text-accent-cyan" /> : <Sun size={20} className="text-accent-cyan" />}
                </div>
                <div>
                  <h4 className="font-bold text-sm">Theme Mode</h4>
                  <p className="text-[10px] text-text-secondary uppercase tracking-tighter">{theme} Mode Active</p>
                </div>
              </div>
              <button 
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="w-12 h-6 rounded-full bg-white/10 relative"
              >
                <motion.div 
                  animate={{ x: theme === 'dark' ? 24 : 4 }}
                  className="absolute top-1 w-4 h-4 bg-white rounded-full"
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-5 glass rounded-3xl border-white/5">
               <div className="flex gap-4 items-center">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">Accent Color</h4>
                    <p className="text-[10px] text-text-secondary">UI highlights</p>
                  </div>
               </div>
               <div className="flex gap-2">
                  <ColorDot color="#00F5FF" active={accent === 'cyan'} onClick={() => setAccent('cyan')} />
                  <ColorDot color="#BB86FC" active={accent === 'purple'} onClick={() => setAccent('purple')} />
                  <ColorDot color="#00FF88" active={accent === 'green'} onClick={() => setAccent('green')} />
               </div>
            </div>
          </div>
        </section>

        {/* System */}
        <section className="pt-4">
           <button className="w-full p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 font-bold flex items-center justify-center gap-2 mb-4">
              <Trash2 size={18} />
              <span>Reset to Defaults</span>
           </button>
           <div className="flex items-center justify-center gap-2 text-text-secondary/30">
              <Info size={12} />
              <span className="text-[8px] font-bold uppercase tracking-widest">Version 1.0.0-beta.offline</span>
           </div>
        </section>
      </div>
    </div>
  );
};

const SettingsItem = ({ icon, label, sub }) => (
  <div className="flex items-center justify-between p-5 glass rounded-3xl border-white/5 hover:border-white/10 transition-all cursor-pointer">
    <div className="flex gap-4 items-center">
      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-text-secondary">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-sm">{label}</h4>
        <p className="text-[10px] text-text-secondary">{sub}</p>
      </div>
    </div>
    <ChevronRight size={16} className="text-text-secondary/40" />
  </div>
);

const ColorDot = ({ color, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-6 h-6 rounded-full border-2 transition-all ${active ? 'border-white' : 'border-transparent'}`}
    style={{ backgroundColor: color }}
  />
);

export default SettingsScreen;
