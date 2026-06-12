import React from 'react';
import { motion } from 'motion/react';
import { MapPin, DollarSign, Clock, ArrowRight } from 'lucide-react';

export const JobCard = ({ job, onApply }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, borderColor: '#4f46e5' }}
      className="bg-white border border-indigo-50 p-8 rounded-2xl group transition-all shadow-sm hover:shadow-md"
    >
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-sm font-semibold text-indigo-600 mb-1">
            {job.company}
          </h3>
          <h2 className="text-xl font-bold text-indigo-950 transition-colors group-hover:text-indigo-600">{job.title}</h2>
        </div>
        <div className="px-3 py-1 bg-indigo-50 text-indigo-600 border border-indigo-100/60 text-xs font-bold rounded-full uppercase tracking-wider">
          {job.type}
        </div>
      </div>

      <p className="text-[#4b5563] leading-relaxed line-clamp-2 mb-8 text-sm">
        {job.description}
      </p>

      <div className="grid grid-cols-3 gap-2 text-[10px] uppercase tracking-wider font-bold text-[#6b7280] mb-8 pt-4 border-t border-indigo-50">
        <div className="flex items-center gap-1.5 justify-start">
          <MapPin className="w-3.5 h-3.5 text-[#9ca3af]" />
          <span className="truncate">{job.location}</span>
        </div>
        <div className="flex items-center gap-1.5 justify-center">
          <DollarSign className="w-3.5 h-3.5 text-indigo-600" />
          <span className="truncate">{job.salary}</span>
        </div>
        <div className="flex items-center gap-1.5 justify-end">
          <Clock className="w-3.5 h-3.5 text-[#9ca3af]" />
          <span className="truncate">{job.postedAt}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-6 border-t border-indigo-50">
        <div className="flex gap-1.5 flex-wrap">
          {job.tags.slice(0, 2).map(tag => (
            <span key={tag} className="text-[9px] bg-[#faf5ff] px-2.5 py-1 rounded-md text-violet-700 border border-violet-100 uppercase tracking-widest font-semibold">
              {tag}
            </span>
          ))}
        </div>
        <button 
          onClick={() => onApply && onApply(job)}
          className="font-bold text-xs uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all text-indigo-600 hover:text-indigo-500"
        >
          Apply Now
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
};

