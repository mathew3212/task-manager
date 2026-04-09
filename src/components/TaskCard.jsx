import { motion } from "framer-motion";
import { CheckCircle2, Circle, Clock, Tag, X, Flame, AlertCircle } from "lucide-react";

const getPriorityColor = (priority) => {
  switch (priority) {
    case 'Critical': return 'text-red-500 bg-red-500/10 border-red-500/20';
    case 'High': return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
    case 'Medium': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
    default: return 'text-green-500 bg-green-500/10 border-green-500/20';
  }
};

const getCategoryBadge = (category) => {
  return (
    <span className="flex items-center gap-1 text-xs px-2 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300">
      <Tag size={12} /> {category}
    </span>
  );
};

export default function TaskCard({ task, onToggle, onDelete }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
      whileHover={{ scale: 1.02 }}
      className={`relative group overflow-hidden rounded-2xl p-4 transition-all duration-300 ${
        task.completed 
          ? 'bg-white/5 border border-white/5' 
          : 'bg-white/10 border border-white/20 hover:border-cyan-500/50 hover:bg-white/15'
      } shadow-[0_4px_20px_rgba(0,0,0,0.2)] hover:shadow-[0_4px_30px_rgba(6,182,212,0.2)]`}
    >
      <div className="flex gap-4 items-start relative z-10">
        <button 
          onClick={() => onToggle(task.id)}
          className="mt-1 flex-shrink-0 transition-transform active:scale-90 focus:outline-none"
        >
          {task.completed ? (
            <CheckCircle2 className="text-cyan-500 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]" size={24} />
          ) : (
            <Circle className="text-gray-400 hover:text-cyan-400 transition-colors" size={24} />
          )}
        </button>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className={`font-semibold text-lg truncate transition-all ${
              task.completed ? 'text-gray-500 line-through' : 'text-white'
            }`}>
              {task.text}
            </h3>
            <div className={`flex-shrink-0 text-xs px-2 py-1 rounded-full border flex items-center gap-1 ${getPriorityColor(task.priority)}`}>
              {task.priority === 'Critical' && <AlertCircle size={12} />}
              {task.priority === 'High' && <Flame size={12} />}
              {task.priority}
            </div>
          </div>
          
          <div className="flex flex-wrap items-center gap-3 mt-3">
            {getCategoryBadge(task.category)}
            
            {task.dueDate && (
              <span className={`flex items-center gap-1 text-xs ${task.completed ? 'text-gray-600' : 'text-cyan-400'}`}>
                <Clock size={12} /> {task.dueDate}
              </span>
            )}
          </div>
        </div>
        
        <button
          onClick={() => onDelete(task.id)}
          className="opacity-0 group-hover:opacity-100 p-2 -mr-2 -mt-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all focus:outline-none"
        >
          <X size={20} />
        </button>
      </div>

      {/* Glossy highlight effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500"></div>
    </motion.div>
  );
}
