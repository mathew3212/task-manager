import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";

import DashboardStats from "./components/DashboardStats";
import TaskInputControls from "./components/TaskInputControls";
import TaskCard from "./components/TaskCard";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("futuristic-tasks");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });
  
  const [searchQuery, setSearchQuery] = useState("");
  const [filterPriority, setFilterPriority] = useState("All");

  useEffect(() => {
    localStorage.setItem("futuristic-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (newTaskData) => {
    const newTask = {
      ...newTaskData,
      id: crypto.randomUUID(),
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks([newTask, ...tasks]);
  };

  const handleToggleTask = (id) => {
    setTasks(tasks.map(t => 
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const filteredTasks = tasks.filter(t => {
    const matchesSearch = t.text.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPriority = filterPriority === "All" || t.priority === filterPriority;
    return matchesSearch && matchesPriority;
  });

  return (
    <div className="relative min-h-screen bg-[#050505] text-white overflow-x-hidden selection:bg-cyan-500/30 font-sans pb-20">
      {/* Background glow effects */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-cyan-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 py-12">
        <header className="mb-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-black mb-4 tracking-tight"
          >
            COMMAND<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 drop-shadow-[0_0_15px_rgba(6,182,212,0.4)]">CENTER</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 text-lg uppercase tracking-widest font-semibold"
          >
            Tactical Operations Dashboard
          </motion.p>
        </header>

        <DashboardStats tasks={tasks} />

        <TaskInputControls onAdd={handleAddTask} />

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-cyan-400 transition-colors" size={18} />
            <input 
              type="text"
              placeholder="Search sequences by keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-sm focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all placeholder-gray-500 shadow-inner"
            />
          </div>
          
          <div className="flex-shrink-0 bg-white/5 border border-white/10 rounded-2xl p-1.5 flex items-center overflow-x-auto scrollbar-hide">
            {['All', 'Critical', 'High', 'Medium', 'Low'].map(p => (
              <button
                key={p}
                onClick={() => setFilterPriority(p)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap ${
                  filterPriority === p 
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-[0_0_15px_rgba(6,182,212,0.4)]' 
                    : 'text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Task List */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredTasks.length === 0 ? (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center py-16 bg-white/5 rounded-3xl border border-white/10"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-black/40 border border-white/5 mb-5 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
                  <Search className="text-gray-500" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-200 mb-2">No sequences found</h3>
                <p className="text-gray-500">Initiate a new sequence or adjust your filters.</p>
              </motion.div>
            ) : (
              filteredTasks.map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onToggle={handleToggleTask}
                  onDelete={handleDeleteTask}
                />
              ))
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}





