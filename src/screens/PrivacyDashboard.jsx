import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Shield, Lock, Database, Trash2, Download, Zap, Fingerprint, Eye, EyeOff } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Model Files', value: 4200, color: '#00F5FF' },
  { name: 'Vector DB', value: 128, color: '#BB86FC' },
  { name: 'SQLite', value: 245, color: '#00FF88' },
  { name: 'Free', value: 8500, color: '#1A1A1A' }
];

const PrivacyDashboard = ({ onBack, onNavigate }) => {
  const [showKey, setShowKey] = useState(false);
  const [biometrics, setBiometrics] = useState(true);

  return (
    <div className="h-full w-full bg-black overflow-y-auto pb-10">
      {/* Header */}
      <div className="pt-10 pb-6 px-8 sticky top-0 bg-black/80 backdrop-blur-md z-20 flex items-center justify-between">
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={onBack}
          className="p-3 rounded-2xl glass border-white/10"
        >
          <ArrowLeft size={20} />
        </motion.button>
        <h1 className="text-xl font-bold tracking-tight">Privacy Center</h1>
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => onNavigate('comparison')}
          className="p-3 rounded-2xl bg-accent-purple/10 border border-accent-purple/20 text-accent-purple"
        >
          <Shield size={20} />
        </motion.button>
      </div>

      <div className="px-8 space-y-8 mt-4">
        {/* Storage Visualization */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-sm font-bold uppercase tracking-widest text-text-secondary">Local Storage</h2>
            <p className="text-xs font-mono text-accent-cyan">13.2 GB Used</p>
          </div>
          <div className="neo-blur border border-white/5 rounded-[32px] p-6 h-[220px] relative flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#000', border: 'none', borderRadius: '12px', fontSize: '10px' }}
                  itemStyle={{ color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
              <span className="text-2xl font-bold">38%</span>
              <p className="text-[8px] uppercase tracking-tighter text-text-secondary">Capacity</p>
            </div>
          </div>
        </section>

        {/* Security Summary Cards */}
        <div className="grid grid-cols-2 gap-4">
          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('security')}
            className="text-left"
          >
            <SecurityCard 
               icon={<Lock size={20} className="text-success-green" />} 
               label="AES-256-GCM" 
               sub="Military Encryption" 
            />
          </motion.button>
          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('security')}
            className="text-left"
          >
            <SecurityCard 
               icon={<Fingerprint size={20} className="text-accent-purple" />} 
               label="Secure Enclave" 
               sub="Biometric Active" 
            />
          </motion.button>
        </div>

        {/* Encryption Verification Animation */}
        <section className="neo-blur border border-white/10 rounded-3xl p-6 relative overflow-hidden">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="font-bold text-lg mb-1">Zero-Trust Flow</h3>
              <p className="text-xs text-text-secondary">Continuous hardware verification</p>
            </div>
            <div className="px-2 py-1 rounded bg-success-green/10 text-success-green text-[9px] font-bold">VERIFIED</div>
          </div>

          <div className="flex flex-col gap-4">
            <FlowStep label="Data Source" value="local-sqlite" status="encrypted" />
            <div className="h-4 w-px bg-white/10 ml-4 relative">
              <motion.div 
                animate={{ top: ['0%', '100%'] }} 
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute w-1 h-1 bg-accent-cyan rounded-full -left-[1.5px]" 
              />
            </div>
            <FlowStep label="Kernel Layer" value="npu-accelerator" status="isolated" />
            <div className="h-4 w-px bg-white/10 ml-4 relative">
               <motion.div 
                animate={{ top: ['0%', '100%'] }} 
                transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                className="absolute w-1 h-1 bg-accent-purple rounded-full -left-[1.5px]" 
              />
            </div>
            <FlowStep label="Inference" value="llama-3-q4" status="active" />
          </div>
        </section>

        {/* Persistence & Control */}
        <section className="space-y-4">
          <div className="flex items-center justify-between p-5 glass rounded-3xl border-white/5">
            <div className="flex gap-4 items-center">
              <div className="w-10 h-10 rounded-xl bg-accent-purple/10 flex items-center justify-center">
                <Fingerprint size={20} className="text-accent-purple" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Biometric Lock</h4>
                <p className="text-[10px] text-text-secondary">Require FaceID to unlock</p>
              </div>
            </div>
            <button onClick={() => setBiometrics(!biometrics)} className={`w-12 h-6 rounded-full relative transition-colors ${biometrics ? 'bg-accent-purple' : 'bg-white/10'}`}>
              <motion.div 
                animate={{ x: biometrics ? 24 : 4 }} 
                className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-lg" 
              />
            </button>
          </div>

          <div className="flex items-center justify-between p-5 glass rounded-3xl border-white/5">
            <div className="flex gap-4 items-center">
              <div className="w-10 h-10 rounded-xl bg-warning-orange/10 flex items-center justify-center">
                <Trash2 size={20} className="text-warning-orange" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-warning-orange">Wipe All Data</h4>
                <p className="text-[10px] text-text-secondary">Irreversible local purge</p>
              </div>
            </div>
            <ArrowLeft className="rotate-180 text-text-secondary" size={16} />
          </div>
        </section>

        <div className="text-center py-6">
          <p className="text-[9px] text-text-secondary/40 uppercase tracking-widest font-bold">100% Privacy Compliance Built-in</p>
          <div className="flex justify-center gap-4 mt-2 opacity-30 grayscale">
            <span className="text-[8px] border border-white/20 px-1 rounded">GDPR</span>
            <span className="text-[8px] border border-white/20 px-1 rounded">HIPAA</span>
            <span className="text-[8px] border border-white/20 px-1 rounded">SOC 2</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const SecurityCard = ({ icon, label, sub }) => (
  <div className="glass border-white/5 rounded-3xl p-5 space-y-3">
    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
      {icon}
    </div>
    <div>
      <h4 className="text-xs font-bold leading-none mb-1">{label}</h4>
      <p className="text-[9px] text-text-secondary">{sub}</p>
    </div>
  </div>
);

const FlowStep = ({ label, value, status }) => (
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
       <div className="w-1.5 h-1.5 rounded-full bg-accent-cyan" />
       <div>
         <p className="text-[8px] uppercase tracking-widest text-text-secondary">{label}</p>
         <p className="text-[10px] font-mono font-bold">{value}</p>
       </div>
    </div>
    <span className="text-[9px] font-bold text-success-green">{status}</span>
  </div>
);

export default PrivacyDashboard;
