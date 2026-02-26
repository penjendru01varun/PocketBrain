import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, X, Shield, Cloud, Smartphone, Lock, WifiOff, Fingerprint, Eye, Database } from 'lucide-react';

const ComparisonScreen = ({ onBack }) => {
  return (
    <div className="h-full w-full bg-black overflow-y-auto pb-10">
      {/* Header */}
      <div className="pt-10 pb-6 px-8 sticky top-0 bg-black/80 backdrop-blur-md z-20">
        <div className="flex items-center justify-between">
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="p-3 rounded-2xl glass border-white/10"
          >
            <ArrowLeft size={20} />
          </motion.button>
          <h1 className="text-xl font-bold tracking-tight">Privacy Comparison</h1>
          <div className="w-10" />
        </div>
      </div>

      <div className="px-8 mt-6 space-y-12">
        {/* Visual Comparison */}
        <div className="grid grid-cols-2 gap-8 relative h-40">
           <div className="flex flex-col items-center gap-4">
             <div className="w-20 h-20 rounded-2xl bg-success-green/10 flex items-center justify-center border border-success-green/20 relative">
                <Smartphone size={32} className="text-success-green" />
                <div className="absolute -top-2 -right-2 p-1 bg-success-green rounded-full">
                  <Shield size={10} className="text-black" />
                </div>
             </div>
             <p className="text-xs font-bold uppercase tracking-widest text-success-green">PocketBrain</p>
           </div>

           <div className="flex flex-col items-center gap-4">
             <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 relative">
                <Cloud size={32} className="text-text-secondary" />
                <motion.div 
                  animate={{ y: [-10, -50], opacity: [0, 0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute"
                >
                  <Database size={12} />
                </motion.div>
             </div>
             <p className="text-xs font-bold uppercase tracking-widest text-text-secondary">Big Tech AI</p>
           </div>
           
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold text-white/20">VS</div>
        </div>

        {/* Feature List */}
        <section className="space-y-4">
           <ComparisonRow label="Data to Cloud" us={false} them={true} />
           <ComparisonRow label="Internet Required" us={false} them={true} />
           <ComparisonRow label="Account Needed" us={false} them={true} />
           <ComparisonRow label="AES-256 Local Only" us={true} them={false} />
           <ComparisonRow label="GDPR Compliant" us={true} them={false} />
           <ComparisonRow label="Open Source" us={true} them={false} />
           <ComparisonRow label="No Telemetry" us={true} them={false} />
        </section>

        {/* Badges Section */}
        <section className="p-6 neo-blur border border-white/5 rounded-3xl text-center space-y-6">
           <h3 className="text-sm font-bold uppercase tracking-widest">Compliance Standards</h3>
           <div className="grid grid-cols-3 gap-4">
              <ComplianceItem label="GDPR" desc="Privacy by Design" />
              <ComplianceItem label="HIPAA" desc="Medical Grade" />
              <ComplianceItem label="SOC 2" desc="Secure Pipeline" />
           </div>
        </section>
      </div>
    </div>
  );
};

const ComparisonRow = ({ label, us, them }) => (
  <div className="flex items-center justify-between py-4 border-b border-white/5 group">
    <div className="w-[45%] text-center">
      {us ? (
        <div className="flex justify-center text-success-green"><Check size={20} /></div>
      ) : (
        <div className="flex justify-center text-red-500"><X size={20} /></div>
      )}
    </div>
    <div className="w-full text-center text-[10px] font-bold uppercase tracking-tighter text-text-secondary group-hover:text-white transition-colors">{label}</div>
    <div className="w-[45%] text-center">
      {them ? (
        <div className="flex justify-center text-red-500"><Check size={20} /></div>
      ) : (
        <div className="flex justify-center text-text-secondary/20"><X size={20} /></div>
      )}
    </div>
  </div>
);

const ComplianceItem = ({ label, desc }) => (
  <div className="flex flex-col items-center gap-1">
    <div className="w-12 h-12 rounded-xl bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center text-accent-cyan font-bold text-xs">{label}</div>
    <p className="text-[8px] text-text-secondary/60 leading-tight uppercase font-bold tracking-tighter mt-1">{desc}</p>
  </div>
);

export default ComparisonScreen;
