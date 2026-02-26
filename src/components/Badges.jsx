import React from 'react';
import { Lock, WifiOff, ShieldCheck, Zap } from 'lucide-react';

const Badges = ({ small = false }) => {
  if (small) {
    return (
      <div className="flex gap-1 items-center">
        <Lock size={10} className="text-success-green" />
        <WifiOff size={10} className="text-white/60" />
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2 justify-center py-2 px-4">
      <Badge icon={<Lock size={12} />} label="AES-256" color="text-success-green" />
      <Badge icon={<WifiOff size={12} />} label="OFFLINE" color="text-white/60" />
      <Badge icon={<ShieldCheck size={12} />} label="ZERO DATA" color="text-accent-purple" />
      <Badge icon={<Zap size={12} />} label="NPU ACTIVE" color="text-accent-cyan" />
    </div>
  );
};

const Badge = ({ icon, label, color }) => (
  <div className={`flex items-center gap-1.5 px-2 py-1 rounded-md glass text-[10px] font-bold ${color}`}>
    {icon}
    <span>{label}</span>
  </div>
);

export default Badges;
