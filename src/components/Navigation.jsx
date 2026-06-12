import React from 'react';

export const Navigation = ({ view, setView }) => {
  const scrollToWhy = () => {
    setView('landing');
    setTimeout(() => {
      const el = document.getElementById('why-autohire');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-md border-b border-indigo-100/80 px-6 h-20 flex items-center justify-between">
      <div 
        className="flex items-center gap-2.5 cursor-pointer" 
        onClick={() => setView('landing')}
      >
        <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/10">
          <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span className="font-serif font-bold text-xl tracking-tight text-indigo-950 flex items-center">
          AutoHire<span className="text-indigo-600 font-sans text-xs ml-1 font-extrabold uppercase tracking-wide px-1.5 py-0.5 bg-indigo-500/10 rounded">AI</span>
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        <button
          onClick={() => setView('talent')}
          className={`text-sm font-medium transition-colors ${
            view === 'talent' ? 'text-indigo-600 font-bold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Find Talent
        </button>
        <button
          onClick={() => setView('jobs')}
          className={`text-sm font-medium transition-colors ${
            view === 'jobs' ? 'text-indigo-600 font-bold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Find Work
        </button>
        <button
          onClick={() => setView('freelance-market')}
          className={`text-sm font-medium transition-colors ${
            view === 'freelance-market' ? 'text-indigo-600 font-bold' : 'text-[#4b5563] hover:text-slate-900'
          }`}
        >
          Freelance Gigs
        </button>
        <button
          onClick={scrollToWhy}
          className="text-sm font-medium transition-colors text-slate-600 hover:text-slate-900"
        >
          Why AutoHire?
        </button>
        <button
          onClick={() => setView('dashboard')}
          className={`text-sm font-medium transition-colors ${
            view === 'dashboard' ? 'text-indigo-600 font-bold' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Dashboard
        </button>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => setView('post-job')}
          className="button-primary !py-2 !px-5 hidden sm:flex text-xs uppercase tracking-wider font-semibold"
        >
          Post a Job
        </button>
        <button className="px-5 py-2 bg-indigo-600 text-white font-semibold text-xs rounded-lg hover:bg-indigo-500 hover:shadow shadow-indigo-500/10 transition-colors hidden xs:block">
          Sign Up
        </button>
        <button className="px-4 py-2 border border-indigo-100 text-violet-700 bg-violet-50/60 font-semibold text-xs rounded-lg hover:bg-violet-100 hover:border-violet-300 transition-colors hidden sm:block">
          Log In
        </button>
      </div>
    </nav>
  );
};

