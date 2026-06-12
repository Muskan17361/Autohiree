import React from 'react';
import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export const TalentCard = ({ talent }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, borderColor: '#7c3aed' }}
      className="bg-white border border-indigo-50 p-8 rounded-2xl group transition-all shadow-sm hover:shadow-md"
    >
      <div className="flex flex-col items-center text-center mb-6">
        <div className="w-20 h-20 rounded-full bg-slate-100 border-2 border-violet-500/30 shadow-sm overflow-hidden mb-4 p-0.5">
          <img src={talent.avatar} alt={talent.name} className="w-full h-full object-cover rounded-full" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-indigo-950">{talent.name}</h2>
          <div className="text-[10px] uppercase tracking-[0.15em] font-bold text-indigo-600 mt-1">{talent.role}</div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-6 pb-6 border-b border-[#f3e8ff]">
        <div className="flex items-center gap-1 text-xs font-bold text-[#4b5563]">
          <Star className="w-3.5 h-3.5 fill-violet-500 text-violet-500" />
          {talent.rating}
        </div>
        <div className="text-violet-600 font-bold text-sm tracking-tight">{talent.hourlyRate}</div>
      </div>

      <p className="text-[#4b5563] text-xs leading-relaxed line-clamp-3 mb-6 min-h-[54px]">
        {talent.bio}
      </p>

      <div className="flex flex-wrap justify-center gap-1.5 mb-6">
        {talent.skills.slice(0, 3).map(skill => (
          <span key={skill} className="text-[8px] bg-[#faf5ff] border border-violet-100 px-2 py-0.5 rounded text-indigo-600 uppercase tracking-widest font-bold">
            {skill}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2">
        <button className="px-3 py-2 bg-slate-50 border border-slate-200 text-slate-700 font-bold text-[10px] uppercase tracking-wider rounded-lg transition-colors hover:bg-slate-100">
          Message
        </button>
        <button className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[10px] uppercase tracking-wider rounded-lg transition-colors shadow">
          Hire
        </button>
      </div>
    </motion.div>
  );
};

