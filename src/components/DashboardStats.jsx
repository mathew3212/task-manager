import { motion } from "framer-motion";
import { Activity, CheckCircle, Clock } from "lucide-react";

export default function DashboardStats({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const critical = tasks.filter(t => !t.completed && t.priority === 'Critical').length;
  
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="grid grid-cols-3 gap-4 mb-8">
      {/* Progress Circle */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="col-span-3 md:col-span-1 bg-white/5 p-6 rounded-3xl border border-white/10 flex flex-col items-center justify-center relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity blur-2xl"></div>
        <div className="relative w-24 h-24 mb-3">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
            <motion.circle 
              cx="50" cy="50" r="45" fill="none" 
              stroke="url(#cyan-gradient)" strokeWidth="8" 
              strokeDasharray="283" 
              strokeDashoffset={283 - (283 * progress) / 100}
              strokeLinecap="round"
              initial={{ strokeDashoffset: 283 }}
              animate={{ strokeDashoffset: 283 - (283 * progress) / 100 }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
            <defs>
              <linearGradient id="cyan-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl font-bold font-mono text-cyan-400">{progress}%</span>
          </div>
        </div>
        <span className="text-gray-400 text-sm font-medium tracking-wide uppercase">System Load</span>
      </motion.div>

      {/* Stats Cards */}
      <div className="col-span-3 md:col-span-2 grid grid-cols-2 gap-4">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-green-500/10 to-emerald-500/5 border border-green-500/20 p-5 rounded-3xl flex flex-col justify-center"
        >
          <div className="flex items-center gap-3 mb-2 text-green-400">
            <CheckCircle size={20} />
            <h3 className="font-semibold text-sm uppercase tracking-wider">Completed</h3>
          </div>
          <span className="text-4xl font-black text-white">{completed}</span>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-purple-500/10 to-pink-500/5 border border-purple-500/20 p-5 rounded-3xl flex flex-col justify-center relative overflow-hidden"
        >
          {critical > 0 && (
            <div className="absolute top-0 right-0 w-16 h-16 bg-red-500/20 blur-xl animate-pulse"></div>
          )}
          <div className="flex items-center gap-3 mb-2 text-purple-400">
            <Activity size={20} />
            <h3 className="font-semibold text-sm uppercase tracking-wider">Active Tasks</h3>
          </div>
          <div className="flex items-end gap-2">
            <span className="text-4xl font-black text-white">{pending}</span>
            {critical > 0 && <span className="text-xs text-red-400 mb-1 font-bold">({critical} CRITICAL)</span>}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
