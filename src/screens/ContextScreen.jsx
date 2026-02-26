import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, FileText, Search, Database, ChevronRight, Zap } from 'lucide-react';

const ContextScreen = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('notes');
  const [searching, setSearching] = useState(false);

  return (
    <div className="h-full w-full bg-black overflow-y-auto">
      {/* Header */}
      <div className="pt-10 pb-6 px-8 sticky top-0 bg-black/80 backdrop-blur-md z-20">
        <div className="flex items-center justify-between mb-6">
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="p-3 rounded-2xl glass border-white/10"
          >
            <ArrowLeft size={20} />
          </motion.button>
          <h1 className="text-xl font-bold tracking-tight">On-Device Context</h1>
          <div className="w-10" />
        </div>

        {/* Tab Switcher */}
        <div className="flex p-1 bg-white/5 rounded-2xl border border-white/10">
          <TabButton 
            active={activeTab === 'notes'} 
            onClick={() => setActiveTab('notes')} 
            icon={<FileText size={16} />} 
            label="Notes" 
          />
          <TabButton 
            active={activeTab === 'calendar'} 
            onClick={() => setActiveTab('calendar')} 
            icon={<Calendar size={16} />} 
            label="Calendar" 
          />
        </div>
      </div>

      <div className="px-8 mt-4 space-y-8">
        {/* Search Bar Simulation */}
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Search your local context..." 
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium focus:border-accent-cyan/30 focus:outline-none"
            onChange={() => {
              setSearching(true);
              setTimeout(() => setSearching(false), 1500);
            }}
          />
          {searching && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-1">
               <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity }} className="w-1 h-1 bg-accent-cyan rounded-full" />
               <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, delay: 0.2 }} className="w-1 h-1 bg-accent-cyan rounded-full" />
            </div>
          )}
        </div>

        {/* Vector Visualization */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-text-secondary">Knowledge Graph</h2>
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-accent-purple/10 text-accent-purple text-[9px] font-bold">
              <Database size={10} /> FAISS-L6-v2
            </div>
          </div>
          
          <div className="neo-blur border border-white/5 rounded-3xl p-6 h-[200px] relative overflow-hidden flex items-center justify-center">
            {/* Simulation of a vector field */}
            <div className="absolute inset-0 opacity-20">
               <div className="absolute w-[200%] h-[200%] -top-1/2 -left-1/2 bg-[radial-gradient(circle,rgba(0,245,255,0.15)_1px,transparent_1px)] bg-[length:20px_20px]" />
            </div>
            
            <div className="relative w-full h-full">
              {[0, 1, 2, 3, 4].map(idx => (
                <VectorPoint key={idx} delay={idx * 0.5} active={searching} />
              ))}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-accent-cyan/10 rounded-full flex items-center justify-center">
                <Database size={24} className="text-accent-cyan" />
              </div>
            </div>
          </div>
        </section>

        {/* Content List */}
        <section className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-widest text-text-secondary">Recent Embeddings</h2>
          {activeTab === 'notes' ? (
            <div className="space-y-3">
              <ContextItem 
                title="Hackathon Presentation Notes" 
                desc="Key points: 100% offline, privacy first, NPU acceleration..." 
                date="Today, 10:15 AM"
                similarity="98%"
              />
              <ContextItem 
                title="Project Architecture" 
                desc="Structure: React Native + FastAPI + Llama3-Q4..." 
                date="Yesterday"
                similarity="92%"
              />
              <ContextItem 
                title="Personal Thoughts" 
                desc="Encrypted at rest with AES-256..." 
                date="Feb 24"
                similarity="84%"
              />
            </div>
          ) : (
            <div className="space-y-3">
              <ContextItem 
                title="Tech-Ideathon 2026 Finals" 
                desc="Main event at VIT Mauritius, 2:00 PM..." 
                date="Tomorrow"
                similarity="96%"
              />
              <ContextItem 
                title="Mavericks Team Meeting" 
                desc="Final review of PocketBrain features..." 
                date="Friday"
                similarity="89%"
              />
            </div>
          )}
        </section>
      </div>

      <div className="p-8">
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="w-full py-4 rounded-2xl bg-accent-cyan/10 border border-accent-cyan/30 text-accent-cyan font-bold flex items-center justify-center gap-2"
        >
          <Zap size={18} />
          <span>Re-index Local Storage</span>
        </motion.button>
      </div>
    </div>
  );
};

const TabButton = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl transition-all ${active ? 'bg-secondary text-white shadow-xl' : 'text-text-secondary hover:text-white'}`}
  >
    {icon}
    <span className="text-xs font-bold">{label}</span>
  </button>
);

const ContextItem = ({ title, desc, date, similarity }) => (
  <div className="glass border-white/5 p-4 rounded-2xl flex items-center justify-between group cursor-pointer hover:border-accent-cyan/20 transition-all">
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-1">
        <h4 className="text-sm font-bold truncate max-w-[150px]">{title}</h4>
        <span className="text-[10px] bg-accent-cyan/10 text-accent-cyan px-1.5 rounded-sm font-mono">{similarity}</span>
      </div>
      <p className="text-[10px] text-text-secondary truncate max-w-[200px] mb-1">{desc}</p>
      <p className="text-[9px] text-text-secondary/40 font-medium">{date}</p>
    </div>
    <ChevronRight size={16} className="text-text-secondary/40 group-hover:text-accent-cyan" />
  </div>
);

const VectorPoint = ({ delay, active }) => {
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ 
        scale: active ? [1, 1.5, 1] : 1,
        x: [x, x + 10, x],
        y: [y, y - 10, y],
        opacity: [0.3, 0.7, 0.3]
      }}
      transition={{ duration: 4, repeat: Infinity, delay }}
      className="absolute w-2 h-2 rounded-full bg-accent-purple/40"
      style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)` }}
    />
  );
};

export default ContextScreen;
