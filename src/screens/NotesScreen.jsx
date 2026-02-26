import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Search, FileText, Plus, Hash, Clock, Shield, Trash2, Edit3, Lock, Share2 } from 'lucide-react';

const NotesScreen = ({ onBack }) => {
  const [activeNote, setActiveNote] = useState(null);
  const [search, setSearch] = useState('');
  
  const notesData = [
    { id: 1, title: 'Mavericks Team Meeting', content: 'PocketBrain feature set: offline STT, LLM inference on NPU, and AES-256 storage. Goal for Tech-Ideathon 2026 is 100% privacy-first design.', date: 'Today, 10:15 AM', tags: ['work', 'mavericks'], encrypted: true },
    { id: 2, title: 'Personal Thoughts', content: 'The gap in AI market is on-device processing. Users want Siri intelligence with Signal privacy. Focus on local vector DB.', date: 'Yesterday', tags: ['strategy', 'personal'], encrypted: true },
    { id: 3, title: 'Quantization Specs', content: 'Llama 3 8B Q4 bits per weight: 4.5. Total VRAM needed: ~5GB. Performance on NPU is 35 tokens/sec.', date: 'Feb 24', tags: ['tech', 'llm'], encrypted: true }
  ];

  const filteredNotes = notesData.filter(n => 
    n.title.toLowerCase().includes(search.toLowerCase()) || 
    n.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  );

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
        <h1 className="text-xl font-bold tracking-tight">Vault Notes</h1>
        <div className="w-10" />
      </div>

      <div className="px-8 mt-4 space-y-6">
        {/* Search Bar */}
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input 
            type="text" 
            placeholder="Securely search your notes..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm font-medium focus:border-accent-cyan/30 focus:outline-none placeholder:text-text-secondary/30"
          />
        </div>

        {/* Note Grid */}
        <div className="grid grid-cols-1 gap-4">
          <AnimatePresence>
            {filteredNotes.map((note) => (
              <motion.div
                key={note.id}
                layoutId={`note-${note.id}`}
                onClick={() => setActiveNote(note)}
                whileTap={{ scale: 0.98 }}
                className="glass border-white/5 p-5 rounded-[32px] cursor-pointer hover:border-accent-cyan/20 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                   <Lock size={14} className="text-accent-cyan" />
                </div>
                
                <h3 className="text-lg font-bold mb-2 group-hover:text-accent-cyan transition-colors">{note.title}</h3>
                <p className="text-xs text-text-secondary line-clamp-2 leading-relaxed mb-4">{note.content}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    {note.tags.map(tag => (
                      <span key={tag} className="text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded bg-white/5 text-text-secondary border border-white/5">
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <span className="text-[9px] font-medium text-text-secondary/40 uppercase tracking-widest">{note.date}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-10 right-10 z-30">
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="w-16 h-16 rounded-full bg-accent-purple text-black shadow-2xl shadow-accent-purple/40 flex items-center justify-center"
        >
          <Plus size={32} strokeWidth={2.5} />
        </motion.button>
      </div>

      {/* Note Detail View */}
      <AnimatePresence>
        {activeNote && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-50 flex flex-col"
          >
            <div className="pt-10 pb-6 px-8 flex items-center justify-between border-b border-white/5">
              <button 
                onClick={() => setActiveNote(null)}
                className="p-3 rounded-2xl glass border-white/10"
              >
                <ArrowLeft size={20} />
              </button>
              <div className="flex gap-2">
                 <button className="p-3 rounded-2xl glass border-white/10"><Edit3 size={18} /></button>
                 <button className="p-3 rounded-2xl glass border-white/10 text-red-500"><Trash2 size={18} /></button>
              </div>
            </div>
            
            <div className="flex-1 p-8 space-y-6 overflow-y-auto">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 w-fit">
                 <Shield size={12} className="text-accent-cyan" />
                 <span className="text-[10px] font-bold uppercase tracking-widest text-accent-cyan">AES-256 Decrypted</span>
              </div>
              
              <h2 className="text-3xl font-bold tracking-tight">{activeNote.title}</h2>
              <p className="text-lg text-text-secondary leading-relaxed font-medium">
                {activeNote.content}
              </p>
              
              <div className="pt-8 border-t border-white/5 flex flex-wrap gap-2">
                 {activeNote.tags.map(tag => (
                   <span key={tag} className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-xs font-bold">#{tag}</span>
                 ))}
              </div>
            </div>

            <div className="p-8 border-t border-white/5 flex gap-4 bg-secondary">
               <button className="flex-1 py-4 rounded-2xl bg-white/5 border border-white/10 font-bold flex items-center justify-center gap-2">
                  <Share2 size={18} />
                  <span>Secure Share</span>
               </button>
               <button className="flex-1 py-4 rounded-2xl bg-accent-cyan text-black font-bold flex items-center justify-center gap-2">
                  <Shield size={18} />
                  <span>Lock Note</span>
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotesScreen;
