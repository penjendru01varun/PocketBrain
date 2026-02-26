import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Circle, Clock, Plus, Trash2, Calendar, Tag, AlertTriangle } from 'lucide-react';

const TasksScreen = ({ onBack }) => {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Submit Ideathon Report', date: 'Tomorrow, 5:00 PM', category: 'Work', completed: false, priority: 'High' },
    { id: 2, title: 'Rehearse Demo Pitch', date: 'Today, 8:00 PM', category: 'Mavericks', completed: true, priority: 'Medium' },
    { id: 3, title: 'Check NPU Quantization', date: 'Feb 27', category: 'Dev', completed: false, priority: 'Low' }
  ]);
  const [showAdd, setShowAdd] = useState(false);
  const [newTask, setNewTask] = useState('');

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([{
      id: Date.now(),
      title: newTask,
      date: 'Just now',
      category: 'Personal',
      completed: false,
      priority: 'Medium'
    }, ...tasks]);
    setNewTask('');
    setShowAdd(false);
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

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
        <h1 className="text-xl font-bold tracking-tight">Smart Tasks</h1>
        <div className="w-10" />
      </div>

      <div className="px-8 mt-4 space-y-6">
        {/* Stats Summary */}
        <div className="grid grid-cols-2 gap-4">
          <div className="glass border-white/5 p-4 rounded-3xl">
            <span className="text-[10px] text-text-secondary uppercase font-bold tracking-widest">Pending</span>
            <p className="text-2xl font-bold text-accent-cyan">{tasks.filter(t => !t.completed).length}</p>
          </div>
          <div className="glass border-white/5 p-4 rounded-3xl">
            <span className="text-[10px] text-text-secondary uppercase font-bold tracking-widest">Completed</span>
            <p className="text-2xl font-bold text-success-green">{tasks.filter(t => t.completed).length}</p>
          </div>
        </div>

        {/* Task List */}
        <div className="space-y-3">
          <AnimatePresence>
            {tasks.map((task) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className={`p-4 rounded-3xl border transition-all ${task.completed ? 'bg-white/[0.02] border-white/5 opacity-50' : 'glass border-white/10 shadow-lg'}`}
              >
                <div className="flex items-start gap-4">
                  <button onClick={() => toggleTask(task.id)} className="mt-1">
                    {task.completed ? <CheckCircle2 className="text-success-green" size={22} /> : <Circle className="text-white/20" size={22} />}
                  </button>
                  <div className="flex-1">
                    <h3 className={`text-sm font-bold mb-1 ${task.completed ? 'line-through text-text-secondary' : 'text-white'}`}>{task.title}</h3>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-[10px] text-text-secondary">
                        <Clock size={10} />
                        <span>{task.date}</span>
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-accent-purple font-bold">
                        <Tag size={10} />
                        <span>{task.category}</span>
                      </div>
                      {task.priority === 'High' && !task.completed && (
                        <div className="flex items-center gap-1 text-[10px] text-warning-orange font-bold">
                          <AlertTriangle size={10} />
                          <span>PRIORITY</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <button onClick={() => deleteTask(task.id)} className="p-2 text-white/10 hover:text-red-500 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Add Task Button */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-30">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowAdd(true)}
          className="w-16 h-16 rounded-full bg-accent-cyan text-black shadow-2xl shadow-accent-cyan/40 flex items-center justify-center"
        >
          <Plus size={32} strokeWidth={2.5} />
        </motion.button>
      </div>

      {/* Add Modal simulation */}
      <AnimatePresence>
        {showAdd && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end"
          >
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="w-full h-[60%] bg-secondary rounded-t-[40px] p-8 border-t border-white/10"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-bold">New Smart Task</h2>
                <button onClick={() => setShowAdd(false)} className="p-2 glass rounded-xl"><Trash2 size={20} /></button>
              </div>
              
              <div className="space-y-6">
                <input 
                  type="text" 
                  autoFocus
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder="What needs to be done?" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-lg font-medium focus:border-accent-cyan focus:outline-none"
                />
                
                <div className="flex gap-4">
                  <div className="flex-1 glass border-white/5 p-4 rounded-2xl flex items-center gap-3">
                    <Calendar size={18} className="text-accent-purple" />
                    <span className="text-xs font-bold">Tomorrow</span>
                  </div>
                  <div className="flex-1 glass border-white/5 p-4 rounded-2xl flex items-center gap-3">
                    <Tag size={18} className="text-warning-orange" />
                    <span className="text-xs font-bold">Work</span>
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={addTask}
                  className="w-full py-5 rounded-3xl bg-accent-cyan text-black font-bold text-lg shadow-xl shadow-accent-cyan/20"
                >
                  Encrypt & Save Task
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default TasksScreen;
