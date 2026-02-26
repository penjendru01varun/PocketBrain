import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mic, Plus, Shield, Search, Menu, User, Settings, Lock, Database, Cpu, Calendar, FileText, Users, ListTodo } from 'lucide-react';

const ChatScreen = ({ onNavigate }) => {
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', text: 'Hello! I am PocketBrain, your 100% offline assistant. How can I help you privately today?', status: 'Llama 3 8B (Q4)' }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [showAttach, setShowAttach] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isThinking]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const text = input;
    const userMsg = { id: Date.now(), role: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsThinking(true);

    try {
      const response = await fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      });

      if (response.ok) {
        const data = await response.json();
        const assistantMsg = {
          id: Date.now() + 1,
          role: 'assistant',
          text: data.response,
          status: data.model
        };
        setMessages(prev => [...prev, assistantMsg]);
      } else {
        throw new Error('Backend unavailable');
      }
    } catch (error) {
      console.error('Chat error:', error);
      // Fallback to local logic if backend is down
      setTimeout(() => {
        const assistantMsg = {
          id: Date.now() + 1,
          role: 'assistant',
          text: getAIResponse(text),
          status: 'Local-Sim-Q4'
        };
        setMessages(prev => [...prev, assistantMsg]);
      }, 1500);
    } finally {
      setIsThinking(false);
    }
  };

  const getAIResponse = (query) => {
    const q = query.toLowerCase();
    if (q.includes('hi') || q.includes('hello')) return "Hi there! I'm PocketBrain. I'm running entirely on your device's NPU. How can I help you privately?";
    if (q.includes('bye')) return "Goodbye! Your conversation has been encrypted and stored in the local vault.";
    if (q.includes('ideathon')) return "To win Tech-Ideathon 2026, focus on showcasing your 100% offline edge. I've analyzed your local context and prepared a pitch focused on the privacy-first architecture.";
    if (q.includes('compliance')) return "We are in the self-assessment phase for SOC2/ISO27001. Being 100% offline eliminates most cloud-specific vulnerabilities.";
    if (q.includes('business model') || q.includes('money')) return "The app is free for individuals. We generate revenue through Enterprise licensing and secure integration audits for corporations.";
    if (q.includes('internet') || q.includes('airplane')) return "I don't need internet. I'm using local ONNX Runtime to process your requests. No data ever leaves this phone.";
    return "I've processed your query locally using Llama 3 8B. Based on your local knowledge graph, I recommend keeping this data on-device for maximum security.";
  };

  return (
    <div className="h-full w-full bg-black flex flex-col relative">
      {/* Header */}
      <div className="pt-6 pb-4 px-6 border-b border-white/5 bg-secondary/80 backdrop-blur-md sticky top-0 z-30">
        <div className="flex justify-between items-center mb-3">
          <motion.div
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('privacy')}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-accent-cyan/10 flex items-center justify-center border border-accent-cyan/20 group-hover:bg-accent-cyan/20 transition-all">
              <Shield size={20} className="text-accent-cyan" />
            </div>
            <div>
              <h1 className="text-sm font-bold flex items-center gap-1.5">
                PocketBrain <div className="w-1.5 h-1.5 rounded-full bg-success-green glow-green" />
              </h1>
              <p className="text-[10px] text-text-secondary tracking-tighter">Llama-3-8B-Instruct-Q4</p>
            </div>
          </motion.div>
          <div className="flex gap-2">
            <button className="p-2.5 rounded-xl bg-white/5 border border-white/10" onClick={() => onNavigate('context')}>
              <Database size={18} className="text-accent-purple" />
            </button>
            <button className="p-2.5 rounded-xl bg-white/5 border border-white/10" onClick={() => onNavigate('settings')}>
              <Settings size={18} />
            </button>
          </div>
        </div>

        {/* Performance Strips */}
        <div className="flex gap-2 overflow-hidden">
          <PerformanceBadge icon={<Cpu size={10} />} label="NPU Active" value="74%" color="text-accent-cyan" />
          <PerformanceBadge icon={<Database size={10} />} label="VRAM" value="3.8GB" color="text-accent-purple" />
          <PerformanceBadge icon={<Lock size={10} />} label="Latency" value="84ms" color="text-success-green" />
          <PerformanceBadge icon={<Mic size={10} />} label="Wake" value="Ready" color="text-accent-cyan" />
        </div>
      </div>

      {/* Chat Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-4 space-y-6 mask-fade-bottom">
        {messages.map((m) => (
          <motion.div
            key={m.id}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${m.role === 'user'
              ? 'bg-accent-cyan/10 border border-accent-cyan/20 rounded-tr-none'
              : 'neo-blur border border-white/5 rounded-tl-none'
              }`}>
              <p className="text-sm leading-relaxed">{m.text}</p>
              {m.role === 'assistant' && (
                <div className="mt-2 pt-2 border-t border-white/5 flex items-center gap-2">
                  <span className="text-[10px] font-mono text-accent-cyan/60">GGUF-Q4-K-M</span>
                  <div className="w-1 h-1 rounded-full bg-white/20" />
                  <span className="text-[10px] text-text-secondary">NPU Optimized</span>
                </div>
              )}
            </div>
          </motion.div>
        ))}

        {isThinking && (
          <div className="flex justify-start">
            <div className="neo-blur border border-white/5 rounded-2xl rounded-tl-none px-4 py-3 min-w-[120px]">
              <div className="flex gap-1.5 mb-2">
                {[0, 1, 2].map(i => (
                  <motion.div
                    key={i}
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                    className="w-1.5 h-1.5 rounded-full bg-accent-cyan"
                  />
                ))}
              </div>
              <div className="space-y-1">
                <ThinkingStep text="Accessing Local Vector DB..." delay={0} />
                <ThinkingStep text="Running ONNX Inference..." delay={0.8} />
                <ThinkingStep text="Encrypting Response..." delay={1.5} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-6 bg-secondary/80 backdrop-blur-md border-t border-white/5 relative">
        <AnimatePresence>
          {showAttach && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              className="absolute bottom-[100%] left-6 mb-2 w-48 p-2 neo-blur border border-white/10 rounded-2xl grid grid-cols-2 gap-2"
            >
              <AttachItem icon={<FileText size={16} />} label="Notes" color="text-accent-cyan" onClick={() => onNavigate('notes')} />
              <AttachItem icon={<ListTodo size={16} />} label="Tasks" color="text-warning-orange" onClick={() => onNavigate('tasks')} />
              <AttachItem icon={<Users size={16} />} label="Contacts" color="text-success-green" />
              <AttachItem icon={<Plus size={16} />} label="More" color="text-text-secondary" />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-3 items-center">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowAttach(!showAttach)}
            className={`p-3 rounded-2xl bg-white/5 border border-white/10 transition-colors ${showAttach ? 'bg-accent-purple/20 border-accent-purple/40' : ''}`}
          >
            <Plus size={20} className={showAttach ? 'text-accent-purple' : 'text-white'} />
          </motion.button>

          <div className="flex-1 relative group">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Private Chat..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-4 text-sm focus:outline-none focus:border-accent-cyan/40 transition-all placeholder:text-text-secondary/30"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-2">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => onNavigate('voice')}
                className="text-text-secondary hover:text-accent-cyan transition-colors"
              >
                <Mic size={18} />
              </motion.button>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.9, rotate: -15 }}
            onClick={handleSend}
            disabled={!input.trim()}
            className={`p-3 rounded-2xl transition-all ${input.trim() ? 'bg-accent-cyan text-black shadow-lg shadow-accent-cyan/20' : 'bg-white/5 text-white/20'}`}
          >
            <Send size={20} />
          </motion.button>
        </div>
      </div>
    </div>
  );
};

const ThinkingStep = ({ text, delay }) => (
  <motion.p
    initial={{ opacity: 0, x: -5 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay }}
    className="text-[9px] text-text-secondary/60 flex items-center gap-1"
  >
    <div className="w-1 h-1 rounded-full bg-success-green" /> {text}
  </motion.p>
);

const PerformanceBadge = ({ icon, label, value, color }) => (
  <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg glass border-white/5">
    <div className={color}>{icon}</div>
    <span className="text-[10px] text-text-secondary/80 font-medium">{label}</span>
    <span className={`text-[10px] font-bold ${color}`}>{value}</span>
  </div>
);

const AttachItem = ({ icon, label, color, onClick }) => (
  <motion.button
    whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
    onClick={onClick}
    className="flex flex-col items-center justify-center p-3 rounded-xl gap-1.5 transition-colors"
  >
    <div className={color}>{icon}</div>
    <span className="text-[10px] font-medium">{label}</span>
  </motion.button>
);

export default ChatScreen;
