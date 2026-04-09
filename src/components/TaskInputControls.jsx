import { useState } from "react";
import { Plus, Tag, Flag, Calendar } from "lucide-react";

export default function TaskInputControls({ onAdd }) {
  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("Work");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    
    onAdd({
      text: text.trim(),
      priority,
      category,
      dueDate
    });
    
    setText("");
    // keep category/priority sticky or reset, decided to keep them sticky for batch entry
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md mb-8">
      <div className="flex gap-3 mb-4">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Initiate new sequence..."
          className="flex-1 bg-black/40 text-white placeholder-gray-500 px-4 py-3 rounded-xl border border-white/10 focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all text-lg"
        />
        <button
          type="submit"
          className="group relative flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-white px-6 py-3 rounded-xl font-bold transition-all overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
          <span className="relative z-10 flex items-center gap-2">
            <Plus size={20} /> Add
          </span>
        </button>
      </div>

      <div className="flex flex-wrap gap-4">
        <div className="flex items-center gap-2 bg-black/30 px-3 py-2 rounded-lg border border-white/5">
          <Flag size={16} className="text-gray-400" />
          <select 
            value={priority} 
            onChange={(e) => setPriority(e.target.value)}
            className="bg-transparent text-sm text-gray-200 outline-none cursor-pointer [&>option]:bg-gray-800"
          >
            <option value="Low">Low Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="High">High Priority</option>
            <option value="Critical">Critical</option>
          </select>
        </div>

        <div className="flex items-center gap-2 bg-black/30 px-3 py-2 rounded-lg border border-white/5">
          <Tag size={16} className="text-gray-400" />
          <select 
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            className="bg-transparent text-sm text-gray-200 outline-none cursor-pointer [&>option]:bg-gray-800"
          >
            <option value="Work">💼 Work</option>
            <option value="Personal">🏠 Personal</option>
            <option value="Study">📚 Study</option>
            <option value="Fitness">🏋️ Fitness</option>
          </select>
        </div>

        <div className="flex items-center gap-2 bg-black/30 px-3 py-2 rounded-lg border border-white/5">
          <Calendar size={16} className="text-gray-400" />
          <input 
            type="date" 
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="bg-transparent text-sm text-gray-200 outline-none cursor-pointer [color-scheme:dark]"
          />
        </div>
      </div>
    </form>
  );
}
