import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X } from 'lucide-react';

export const PostJob = ({ onBack }) => {
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState(['React', 'Design System']);

  const addTag = () => {
    const trimmed = tagInput.trim();
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed]);
      setTagInput('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag();
    }
  };

  const removeTag = (tagToRemove) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto pt-40 pb-20 px-6"
    >
      <div className="card p-10 md:p-16 shadow-2xl">
        <h2 className="text-4xl font-serif font-bold mb-3">Create a Job Posting</h2>
        <p className="text-slate-500 mb-10 leading-relaxed max-w-lg">Our AI will help you find the perfect match in minutes. Fill in the details to get started.</p>

         <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
          <div className="grid md:grid-cols-2 gap-8">
             <div className="space-y-3">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] block">Job Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. Senior Product Manager"
                  className="w-full px-6 py-4 bg-brand-cream border border-brand-sand rounded-2xl text-slate-800 focus:ring-2 focus:ring-brand-olive/20 focus:outline-none transition-all placeholder:opacity-50"
                />
             </div>
             <div className="space-y-3">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] block">Company Name</label>
                <input 
                  type="text" 
                  placeholder="e.g. Acme Corp"
                  className="w-full px-6 py-4 bg-brand-cream border border-brand-sand rounded-2xl text-slate-800 focus:ring-2 focus:ring-brand-olive/20 focus:outline-none transition-all placeholder:opacity-50"
                />
             </div>
          </div>

          <div className="space-y-3">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] block">Job Description</label>
            <textarea 
              rows={6}
              placeholder="Describe the role, responsibilities, and key requirements..."
              className="w-full px-6 py-4 bg-brand-cream border border-brand-sand rounded-2xl text-slate-800 focus:ring-2 focus:ring-brand-olive/20 focus:outline-none transition-all resize-none placeholder:opacity-50"
            />
          </div>

          <div className="space-y-4">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] block">Required Skill Tags</label>
            <div className="flex flex-wrap gap-2 mb-3 min-h-[40px] p-2 rounded-2xl border border-dashed border-brand-sand">
              <AnimatePresence>
                {tags.map((tag) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-brand-sand/30 border border-brand-sand rounded-full text-xs font-bold text-brand-ink"
                  >
                    {tag}
                    <button 
                      type="button"
                      onClick={() => removeTag(tag)}
                      className="hover:text-brand-olive transition-colors text-slate-500"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </motion.span>
                ))}
              </AnimatePresence>
              {tags.length === 0 && (
                <span className="text-xs text-slate-400 py-1.5 px-2">No skills added yet</span>
              )}
            </div>
            
            <div className="flex gap-3">
              <input 
                type="text" 
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a skill (e.g. TypeScript, UI Design)"
                className="flex-1 px-6 py-4 bg-brand-cream border border-brand-sand rounded-2xl text-slate-800 focus:ring-2 focus:ring-brand-olive/20 focus:outline-none transition-all placeholder:opacity-50"
              />
              <button 
                type="button"
                onClick={addTag}
                className="px-6 bg-brand-olive text-white rounded-2xl hover:opacity-90 transition-all flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Add
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
             <div className="space-y-3">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] block">Budget Range</label>
                <input 
                  type="text" 
                  placeholder="e.g. $80k - $120k"
                  className="w-full px-6 py-4 bg-brand-cream border border-brand-sand rounded-2xl text-slate-800 focus:ring-2 focus:ring-brand-olive/20 focus:outline-none transition-all placeholder:opacity-50"
                />
             </div>
             
             <div className="space-y-4">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] block">Employment Type</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {['Full-time', 'Part-time', 'Contract', 'Freelance'].map((type) => (
                    <label key={type} className="relative group cursor-pointer">
                      <input 
                        type="radio" 
                        name="employmentType" 
                        value={type}
                        defaultChecked={type === 'Full-time'}
                        className="peer sr-only"
                      />
                      <div className="w-full py-4 text-center border border-brand-sand rounded-2xl bg-brand-cream/30 peer-checked:bg-brand-olive peer-checked:text-brand-paper peer-checked:border-brand-olive transition-all font-medium text-xs text-slate-700 peer-checked:text-white">
                        {type}
                      </div>
                    </label>
                  ))}
                </div>
             </div>
          </div>

          <div className="pt-10 flex gap-4">
            <button 
              type="button" 
              onClick={onBack}
              className="button-secondary flex-1 justify-center py-5"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="button-primary flex-1 justify-center py-5 shadow-xl shadow-brand-olive/10"
            >
              Publish Job
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
};
