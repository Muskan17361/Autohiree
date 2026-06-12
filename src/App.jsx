import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { JobCard } from './components/JobCard';
import { TalentCard } from './components/TalentCard';
import { PostJob } from './components/PostJob';
import { MOCK_JOBS, MOCK_TALENT } from './constants';
import { FreelanceMarketplace } from './components/FreelanceMarketplace';
import { FreelanceDashboard } from './components/FreelanceDashboard';
import { 
  Search, Brain, ShieldCheck, Contact2, Lock, 
  Linkedin, Twitter, Facebook, Instagram, Bell, 
  CheckCircle2, Flame, ArrowUpRight, Award, Plus, Code
} from 'lucide-react';

export default function App() {
  const [view, setView] = useState('landing');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Interactive state for landing page testimonial carousel index
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Interactive mockup dashboard state
  const [mockSelectedTab, setMockSelectedTab] = useState('dashboard');
  const [mockRevenue, setMockRevenue] = useState(24800);
  const [mockCompletedPct, setMockCompletedPct] = useState(75);
  const [hoveredBar, setHoveredBar] = useState(null);

  // Gigs (services) Listings state (replicated from the screenshot exactly!)
  const [gigs, setGigs] = useState([
    {
      id: 'gig-1',
      category: 'Web Development',
      title: 'Full Stack Web App Development',
      author: 'Jordan M.',
      description: 'Building modern responsive React applications backed by high-availability Node.js APIs and beautiful schema design.',
      price: 2500,
      deliveryInDays: 14,
      rating: 4.9,
      isActive: true
    },
    {
      id: 'gig-2',
      category: 'Design',
      title: 'Brand Identity & Logo Design',
      author: 'Lisa K.',
      description: 'Premium visual brand design including vector logo toolkits, styling guidelines, and typography kits for digital startups.',
      price: 800,
      deliveryInDays: 7,
      rating: 5.0,
      isActive: true
    },
    {
      id: 'gig-3',
      category: 'AI & Data',
      title: 'AI/ML Model Training & Deployment',
      author: 'Arjun S.',
      description: 'Interactive neural net training, optimization, vector database embedding pipelines, and server-side deployment with GPU acceleration.',
      price: 5000,
      deliveryInDays: 21,
      rating: 4.8,
      isActive: true
    },
    {
      id: 'gig-4',
      category: 'Mobile',
      title: 'Responsive iOS/Android Swift App',
      author: 'Taylor R.',
      description: 'Native Swift/Kotlin platform implementation, clean MVVM components, local database Sync, and responsive animations.',
      price: 3200,
      deliveryInDays: 18,
      rating: 4.9,
      isActive: true
    },
    {
      id: 'gig-5',
      category: 'Writing',
      title: 'Advanced Technical Documentation & Guides',
      author: 'Chris B.',
      description: 'Stellar, professional-grade technical manuals, API references, and architecture guidebooks styled with Markdown.',
      price: 600,
      deliveryInDays: 5,
      rating: 4.7,
      isActive: true
    }
  ]);

  // Orders Track state representing client purchases
  const [orders, setOrders] = useState([
    {
      id: 'order-1',
      gigId: 'gig-2',
      title: 'Brand Identity & Logo Design',
      category: 'Design',
      price: 800,
      daysLeft: 4,
      status: 'In Progress',
      client: 'ScaleUp Inc',
      clientAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
      progress: 40,
      history: [
        { time: '2 days ago', action: 'Escrow payment finalized and contract registered.' },
        { time: '1 day ago', action: 'Initial wireframes shared with buyer.' }
      ]
    }
  ]);

  // Proposals submitted to jobs
  const [proposals, setProposals] = useState([
    {
      id: 'prop-1',
      title: 'Senior Frontend Engineer (React)',
      company: 'TechFlow',
      type: 'Full-time',
      bidRate: '$140k/yr',
      pitch: 'I have leading experience deploying React component systems and led styling integration initiatives in Vite and Webpack. Excited to help!',
      status: 'Reviewing'
    }
  ]);

  // Modal control states
  const [isCreateGigOpen, setIsCreateGigOpen] = useState(false);
  const [activeApplyingJob, setActiveApplyingJob] = useState(null);

  // Form input states for creating a service offering
  const [newGigCategory, setNewGigCategory] = useState('Web Development');
  const [newGigTitle, setNewGigTitle] = useState('');
  const [newGigPrice, setNewGigPrice] = useState('');
  const [newGigDelivery, setNewGigDelivery] = useState('7');
  const [newGigDesc, setNewGigDesc] = useState('');

  // Form input states for applying to jobs
  const [applyPitch, setApplyPitch] = useState('');
  const [applyBidRate, setApplyBidRate] = useState('');

  const handleToggleGigStatus = (gigId) => {
    setGigs(prev => prev.map(g => g.id === gigId ? { ...g, isActive: !g.isActive } : g));
  };

  const handleDeleteGig = (gigId) => {
    setGigs(prev => prev.filter(g => g.id !== gigId));
  };

  const handleCreateGigSubmit = (e) => {
    e.preventDefault();
    if (!newGigTitle || !newGigPrice) return;
    const added = {
      id: `gig-${Date.now()}`,
      category: newGigCategory,
      title: newGigTitle,
      author: 'You (Freelancer)',
      description: newGigDesc || 'Individually vetted custom digital offerings backed by premium guarantees.',
      price: parseFloat(newGigPrice) || 500,
      deliveryInDays: parseInt(newGigDelivery) || 7,
      rating: 5.0,
      isActive: true
    };
    setGigs(prev => [added, ...prev]);
    setIsCreateGigOpen(false);
    
    // Clear form
    setNewGigTitle('');
    setNewGigPrice('');
    setNewGigDelivery('7');
    setNewGigDesc('');
  };

  const handleOrderSuccess = (newOrder) => {
    setOrders(prev => [newOrder, ...prev]);
  };

  const handleDeliverOrder = (orderId) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'Completed', progress: 100 } : o));
  };

  const handleWithdrawProposal = (propId) => {
    setProposals(prev => prev.filter(p => p.id !== propId));
  };

  const handleJobApplySubmit = (e) => {
    e.preventDefault();
    if (!applyPitch || !applyBidRate) return;
    const newProposal = {
      id: `prop-${Date.now()}`,
      title: activeApplyingJob.title,
      company: activeApplyingJob.company,
      type: activeApplyingJob.type,
      bidRate: applyBidRate,
      pitch: applyPitch,
      status: 'Reviewing'
    };
    setProposals(prev => [newProposal, ...prev]);
    setActiveApplyingJob(null);
    setApplyPitch('');
    setApplyBidRate('');
    setView('dashboard'); // take them straight to dashboard where they can see their proposal under pending bids!
  };

  const filteredJobs = useMemo(() => {
    if (!searchQuery) return MOCK_JOBS;
    return MOCK_JOBS.filter(job => 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [searchQuery]);

  const testimonials = [
    {
      id: 0,
      quote: "AutoHire AI helped us find the perfect developer for our project in less than 24 hours. The quality of talent is unmatched.",
      author: "Sarah Johnson",
      role: "CTO, TechNova",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
    },
    {
      id: 1,
      quote: "As a freelancer, AutoHire AI has helped me connect with amazing clients and grow my business consistently.",
      author: "Michael Chen",
      role: "Full Stack Developer",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
    },
    {
      id: 2,
      quote: "The verification process gives us confidence, and the payments are always secure and on time.",
      author: "Emily Rodriguez",
      role: "Marketing Director",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop"
    }
  ];

  const features = [
    {
      id: 'feature-matching',
      icon: <Brain className="w-6 h-6 text-indigo-600" />,
      title: "AI Matching",
      description: "Our intelligent algorithm connects you with the perfect match for your project in minutes."
    },
    {
      id: 'feature-vetting',
      icon: <ShieldCheck className="w-6 h-6 text-violet-600" />,
      title: "Smart Vetting",
      description: "We use AI to verify skills and experience, ensuring you only work with the best."
    },
    {
      id: 'feature-portfolio',
      icon: <Contact2 className="w-6 h-6 text-[#d946ef]" />,
      title: "Portfolio Verification",
      description: "Our system automatically validates freelancer portfolios for guaranteed quality and authenticity."
    },
    {
      id: 'feature-payments',
      icon: <Lock className="w-6 h-6 text-indigo-500" />,
      title: "Secure Payments",
      description: "Enjoy peace of mind with our secure, streamlined payment system for every project."
    }
  ];

  return (
    <div className="min-h-screen bg-[#faf9ff] text-slate-800 selection:bg-indigo-500/15 selection:text-indigo-950 flex flex-col">
      <Navigation view={view} setView={setView} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {view === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-32"
            >
              {/* Hero Section */}
              <Hero onSearch={setSearchQuery} setView={setView} />

              {/* Why AutoHire AI? Section */}
              <section id="why-autohire" className="scroll-mt-24 max-w-7xl mx-auto px-6">
                <div className="text-center space-y-4 max-w-3xl mx-auto mb-16">
                  <div className="text-xs uppercase tracking-[0.25em] font-bold text-violet-6500 text-violet-600">
                    The Future of Freelancing
                  </div>
                  <h2 className="text-4xl md:text-5xl font-sans font-extrabold text-indigo-950">
                    Why AutoHire AI?
                  </h2>
                  <p className="text-slate-650 font-light text-slate-600 text-base md:text-lg leading-relaxed">
                    Discover the key advantages of using our intelligent platform to connect with top-tier talent or find your next project.
                  </p>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {features.map((feat) => (
                    <motion.div
                      key={feat.id}
                      whileHover={{ y: -6, borderColor: '#7c3aed' }}
                      className="bg-white border border-indigo-50 p-8 rounded-2xl space-y-5 transition-all outline-none shadow-sm hover:shadow"
                    >
                      <div className="w-12 h-12 rounded-xl bg-violet-50/50 border border-violet-100 flex items-center justify-center shadow-inner">
                        {feat.icon}
                      </div>
                      <h3 className="text-lg font-bold text-indigo-950 font-sans">{feat.title}</h3>
                      <p className="text-slate-500 text-sm leading-relaxed font-light">{feat.description}</p>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* Manage Projects Intelligently (Product Showcase) */}
              <section className="bg-indigo-50/30 border-y border-indigo-100 py-32 px-6">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-4 space-y-6">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-indigo-950 leading-tight">
                      Manage Projects Intelligently
                    </h2>
                    <p className="text-slate-605 font-light text-slate-600 text-base md:text-lg leading-relaxed">
                      Our dashboard provides AI-driven insights, tracks progress, and simplifies communication, all in one place.
                    </p>
                    <div className="space-y-3 pt-4">
                      <div className="flex items-center gap-3 text-sm text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse"></span>
                        Real-time match rate metrics
                      </div>
                      <div className="flex items-center gap-3 text-sm text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
                        Automated smart workspace
                      </div>
                    </div>
                  </div>

                  {/* Dashboard Preview Module */}
                  <div className="lg:col-span-8 relative">
                    <div className="bg-white text-slate-900 border border-indigo-100 shadow-2xl rounded-3xl overflow-hidden p-6 md:p-8 relative selection:bg-indigo-100 selection:text-indigo-900">
                      {/* Top Bar inside mockup */}
                      <div className="flex justify-between items-center pb-6 border-b border-indigo-50/60 mb-6 flex-wrap gap-4">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded bg-indigo-600 flex items-center justify-center">
                            <span className="text-[10px] text-white font-bold">&#10022;</span>
                          </div>
                          <span className="font-bold text-sm text-indigo-950 font-sans tracking-tight">AutoHire AI</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="relative text-xs w-48 md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                            <input 
                              type="text" 
                              placeholder="Search projects, freelancers..." 
                              readOnly
                              className="w-full pl-9 pr-4 py-2 bg-[#faf9ff] border border-indigo-100 rounded-lg text-xs font-medium focus:outline-none focus:ring-1 focus:ring-indigo-500" 
                            />
                          </div>
                          <div className="relative">
                            <Bell className="w-4 h-4 text-slate-500 cursor-pointer hover:text-indigo-600 transition-colors" />
                            <span className="absolute -top-1.5 -right-1.5 w-2 h-2 bg-rose-500 rounded-full"></span>
                          </div>
                          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Felix" className="w-7 h-7 rounded-full border border-indigo-50" />
                        </div>
                      </div>

                      {/* Dashboard structure */}
                      <div className="grid md:grid-cols-4 gap-6">
                        {/* Mockup Sidebar */}
                        <div className="space-y-1.5 border-r border-[#f3e8ff] pr-4 hidden md:block">
                          <div className="text-[10px] font-bold text-indigo-900/40 uppercase tracking-widest pl-2 mb-3">Menu</div>
                          {[
                            { id: 'dashboard', label: 'Dashboard' },
                            { id: 'projects', label: 'Projects' },
                            { id: 'messages', label: 'Messages' },
                            { id: 'freelancers', label: 'Freelancers' },
                            { id: 'payments', label: 'Payments' },
                            { id: 'reports', label: 'Reports' },
                            { id: 'settings', label: 'Settings' }
                          ].map((tab) => (
                            <button
                              key={tab.id}
                              onClick={() => setMockSelectedTab(tab.id)}
                              className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition-colors ${
                                mockSelectedTab === tab.id 
                                  ? 'bg-indigo-50 text-indigo-700' 
                                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                              }`}
                            >
                              <span>{tab.label}</span>
                              {mockSelectedTab === tab.id && <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span>}
                            </button>
                          ))}
                        </div>

                        {/* Sandbox Core values */}
                        <div className="md:col-span-3 space-y-6">
                          {/* Top Metric Cards */}
                          <div className="grid sm:grid-cols-3 gap-4">
                            {/* Project overview circular ring visual */}
                            <div className="bg-[#faf9ff] p-4 rounded-xl border border-indigo-100/40 flex flex-col justify-between">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">Project Overview</span>
                              <div className="flex items-center gap-3">
                                <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
                                  {/* Beautiful dynamic circle */}
                                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                                    <path className="text-slate-200" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                    <path className="text-violet-500" strokeWidth="3" strokeDasharray="45, 100" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                    <path className="text-indigo-500" strokeWidth="3" strokeDasharray="35, 100" strokeDashoffset="-45" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                  </svg>
                                  <div className="absolute text-[10px] font-bold text-indigo-950 leading-none">120</div>
                                </div>
                                <div className="text-[10px] space-y-0.5 font-medium text-slate-500">
                                  <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span> In Progress (40)</div>
                                  <div className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-violet-500"></span> Completed (45)</div>
                                </div>
                              </div>
                            </div>

                            {/* Percentage Complete controller */}
                            <div 
                              className="bg-[#faf9ff] p-4 rounded-xl border border-indigo-100/40 flex flex-col justify-between cursor-pointer hover:bg-indigo-50/50 transition-colors"
                              onClick={() => setMockCompletedPct(prev => prev >= 95 ? 60 : prev + 5)}
                            >
                              <div className="flex justify-between items-start">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Tasks Completed</span>
                                <span className="text-[9px] bg-violet-100 text-violet-800 font-bold px-1 rounded">+12%</span>
                              </div>
                              <div className="mt-2">
                                <span className="text-2xl font-extrabold text-[#111827] leading-none">{mockCompletedPct}%</span>
                                <span className="text-[9px] text-[#9ca3af] block">This Week</span>
                              </div>
                              <div className="w-full bg-[#e0e7ff] h-1.5 rounded-full mt-3 overflow-hidden">
                                <div className="bg-violet-500 h-full transition-all duration-300" style={{ width: `${mockCompletedPct}%` }}></div>
                              </div>
                            </div>

                            {/* Earnings Sparkline controller */}
                            <div 
                              className="bg-[#faf9ff] p-4 rounded-xl border border-indigo-100/40 flex flex-col justify-between cursor-pointer hover:bg-indigo-50/50 transition-colors"
                              onClick={() => setMockRevenue(prev => prev + 1200)}
                            >
                              <div className="flex justify-between items-start">
                                <span className="text-[10px] font-bold uppercase tracking-wider text-[#9ca3af]">Earnings</span>
                                <span className="text-[9px] bg-indigo-100 text-indigo-800 font-bold px-1 rounded">+18.6%</span>
                              </div>
                              <div className="mt-2">
                                <span className="text-2xl font-extrabold text-[#111827] leading-none">${mockRevenue.toLocaleString()}</span>
                                <span className="text-[9px] text-[#9ca3af] block">This Month</span>
                              </div>
                              {/* Sparkline curve */}
                              <svg className="w-full h-8 text-violet-500 mt-2" viewBox="0 0 100 30" preserveAspectRatio="none">
                                <path d="M0,25 C15,18 30,28 45,15 C60,5 75,20 100,8 L100,30 L0,30 Z" fill="rgba(139, 92, 246, 0.1)"></path>
                                <path d="M0,25 C15,18 30,28 45,15 C60,5 75,20 100,8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></path>
                              </svg>
                            </div>
                          </div>

                          {/* Interactive Bar Chart column / row grid */}
                          <div className="grid sm:grid-cols-2 gap-4">
                            <div className="bg-[#faf9ff] p-5 rounded-xl border border-indigo-100/40">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-4">Project Activity</span>
                              <div className="flex h-28 items-end justify-between px-2 pt-2 relative">
                                {[35, 60, 48, 85, 55, 75, 90].map((val, idx) => {
                                  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
                                  return (
                                    <div 
                                      key={idx} 
                                      className="flex flex-col items-center flex-1 group"
                                      onMouseEnter={() => setHoveredBar(idx)}
                                      onMouseLeave={() => setHoveredBar(null)}
                                    >
                                      <div className="w-4 bg-indigo-500/10 rounded-t-sm h-24 flex items-end justify-center relative cursor-pointer">
                                        <div 
                                          className="w-full bg-indigo-600 rounded-t-sm transition-all duration-300 group-hover:bg-indigo-400"
                                          style={{ height: `${val}%` }}
                                        ></div>
                                        {hoveredBar === idx && (
                                          <div className="absolute -top-6 bg-slate-900 text-white text-[9px] font-semibold py-0.5 px-1.5 rounded shadow">
                                            {val}%
                                          </div>
                                        )}
                                      </div>
                                      <span className="text-[8px] font-bold text-slate-400 mt-2 block">{days[idx]}</span>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Project row cards list */}
                            <div className="bg-[#faf9ff] p-5 rounded-xl border border-indigo-100/40 flex flex-col justify-between">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-900/40 block mb-3">Recent Projects</span>
                              <div className="space-y-2.5">
                                {[
                                  { name: 'Website Redesign', status: 'In Progress', color: 'bg-indigo-500' },
                                  { name: 'Mobile App Development', status: 'In Progress', color: 'bg-indigo-500' },
                                  { name: 'Brand Identity Design', status: 'Completed', color: 'bg-violet-500' },
                                  { name: 'Content Writing', status: 'Open', color: 'bg-amber-500' }
                                ].map((proj, i) => (
                                  <div key={i} className="flex justify-between items-center text-xs pb-2 border-b border-indigo-100/30 last:border-0 last:pb-0">
                                    <span className="font-bold text-[#1f2937]">{proj.name}</span>
                                    <span className="text-[10px] flex items-center gap-1 font-medium text-slate-500">
                                      <span className={`w-1.5 h-1.5 rounded-full ${proj.color}`}></span>
                                      {proj.status}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>

                        </div>
                      </div>

                      {/* Moving indicator pointer representing pointing hand - styled exactly as vector pointing cursor! */}
                      <div className="absolute bottom-12 right-12 pointer-events-none animate-bounce flex items-center gap-1.5 bg-indigo-950 text-white text-[10px] font-bold px-3 py-2 rounded-full shadow-lg border border-indigo-800 backdrop-blur-sm">
                        <svg className="w-4 h-4 text-violet-400" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M21.5 10.5c-.83 0-1.5-.67-1.5-1.5v-1c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v1c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v2.53l-.9-.9c-.58-.58-1.52-.58-2.1 0l-.7.71 4.5 4.5c.38.38.59.88.59 1.41V21h8v-5.5a1.5 1.5 0 0 1 1.5-1.5h1c.83 0 1.5-.67 1.5-1.5v-2c0-.83-.67-1.5-1.5-1.5zM4 14.5c0-1.38 1.12-2.5 2.5-2.5h2v1H6.5c-.83 0-1.5.67-1.5 1.5S5.67 16 6.5 16h2v1h-2c-1.38 0-2.5-1.12-2.5-2.5z" />
                        </svg>
                        <span>Interactive Demo</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Trusted by Leading Innovators Section (Testimonials slider) */}
              <section className="max-w-7xl mx-auto px-6 pb-24 space-y-16">
                <div className="text-center space-y-4 max-w-2xl mx-auto">
                  <h2 className="text-4xl font-sans font-bold text-indigo-950">
                    Trusted by Leading Innovators
                  </h2>
                  <p className="text-slate-500 font-light text-base">
                    See what businesses and freelancers have to say about AutoHire AI.
                  </p>
                </div>

                {/* Testimonial slider dynamic render */}
                <div className="relative">
                  <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((test, index) => (
                      <motion.div
                        key={test.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`bg-white rounded-2xl border p-8 space-y-6 transition-all duration-300 cursor-pointer ${
                          activeTestimonial === index 
                            ? 'border-violet-500/40 shadow-md shadow-violet-500/5 bg-white' 
                            : 'border-indigo-50 hover:border-indigo-500/30'
                        }`}
                        onClick={() => setActiveTestimonial(index)}
                      >
                        <span className="text-4xl text-violet-600/30 font-serif leading-none block">“</span>
                        <p className="text-[#4b5563] text-sm leading-relaxed font-light italic">
                          {test.quote}
                        </p>
                        <div className="flex items-center gap-3 pt-4 border-t border-indigo-50">
                          <img 
                            src={test.avatar} 
                            alt={test.author} 
                            className="w-10 h-10 rounded-full border border-indigo-100 object-cover" 
                          />
                          <div>
                            <div className="text-sm font-bold text-indigo-950">{test.author}</div>
                            <div className="text-[10px] uppercase font-semibold text-slate-500">{test.role}</div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Testimonial dot controllers */}
                  <div className="flex justify-center items-center gap-3 pt-12">
                    {testimonials.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveTestimonial(i)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          activeTestimonial === i 
                            ? 'bg-violet-500 w-6' 
                            : 'bg-indigo-200 hover:bg-indigo-300'
                        }`}
                        title={`Slide ${i + 1}`}
                      ></button>
                    ))}
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {view === 'jobs' && (
            <motion.div
              key="jobs"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="pt-40 pb-20 px-6 max-w-7xl mx-auto space-y-12"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                  <h1 className="text-5xl font-sans font-extrabold text-indigo-950 mb-2">Active Marketplace</h1>
                  <p className="text-slate-500 max-w-md font-light">Browse through precision-curated roles from hand-picked institutions.</p>
                </div>
                <div className="flex gap-4">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9ca3af]" />
                    <input 
                      type="text" 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search jobs..."
                      className="pl-12 pr-6 py-4 bg-white text-indigo-950 border border-indigo-100 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all w-80 font-medium placeholder:opacity-50"
                    />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredJobs.map(job => (
                  <JobCard key={job.id} job={job} onApply={(j) => setActiveApplyingJob(j)} />
                ))}
              </div>
            </motion.div>
          )}

          {view === 'talent' && (
            <motion.div
              key="talent"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="pt-40 pb-20 px-6 max-w-7xl mx-auto"
            >
              <div className="mb-16 text-center max-w-2xl mx-auto space-y-4">
                <h1 className="text-5xl font-sans font-extrabold text-indigo-950 italic">The Artisan Pool</h1>
                <p className="text-slate-500 font-light leading-relaxed">Individually vetted experts with 98%+ match rates and verified digital skills.</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {MOCK_TALENT.map(talent => (
                  <TalentCard key={talent.id} talent={talent} />
                ))}
              </div>
            </motion.div>
          )}

          {view === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-40 pb-20 px-6 max-w-7xl mx-auto"
            >
              <FreelanceDashboard
                gigs={gigs}
                onToggleGigStatus={handleToggleGigStatus}
                onDeleteGig={handleDeleteGig}
                onCreateGigClick={() => setIsCreateGigOpen(true)}
                orders={orders}
                onDeliverOrder={handleDeliverOrder}
                proposals={proposals}
                onWithdrawProposal={handleWithdrawProposal}
                clientChildren={
                  <div className="grid lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-8 space-y-10">
                      <div className="bg-white border border-indigo-150 border-indigo-100 rounded-3xl p-12 shadow-sm">
                        <h2 className="text-3xl font-sans font-extrabold mb-10 text-indigo-950">Candidate Activity</h2>
                        <div className="space-y-8">
                           {[1, 2].map(i => (
                             <div key={i} className="flex items-start gap-6 pb-8 border-b border-indigo-50 last:border-0 last:pb-0">
                                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center shrink-0">
                                  <CheckCircle2 className="w-6 h-6" />
                                </div>
                                <div className="space-y-2">
                                  <div className="text-lg font-bold text-indigo-950 mb-1">Application Received</div>
                                  <div className="text-slate-500 leading-relaxed text-sm mb-3">A specialized designer has applied for your "Senior UI Strategist" role.</div>
                                  <span className="inline-block text-[10px] bg-violet-50 text-violet-700 border border-violet-100 font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                    RECENTLY
                                  </span>
                                </div>
                             </div>
                           ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="lg:col-span-4 space-y-10">
                       <div className="bg-gradient-to-b from-indigo-50 to-white p-10 border border-indigo-100 rounded-3xl text-slate-950 shadow-sm">
                          <h3 className="text-2xl font-sans font-extrabold mb-3 italic text-indigo-950">Enterprise Suite</h3>
                          <p className="text-[#4b5563] text-sm mb-8 leading-relaxed font-light">Access full automation, priority vetting, and advanced analytics for large-scale digital builds.</p>
                          <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold uppercase tracking-widest text-xs rounded-full transition-colors font-sans shadow shadow-indigo-500/10">
                            Join Enterprise
                          </button>
                       </div>
                    </div>
                  </div>
                }
              />
            </motion.div>
          )}

          {view === 'freelance-market' && (
            <motion.div
              key="freelance-market"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pt-40 pb-20 px-6 max-w-7xl mx-auto"
            >
              <FreelanceMarketplace
                gigs={gigs}
                onOrderSuccess={handleOrderSuccess}
                onCreateGigClick={() => setIsCreateGigOpen(true)}
              />
            </motion.div>
          )}

          {view === 'post-job' && (
            <PostJob key="post-job" onBack={() => setView('landing')} />
          )}
        </AnimatePresence>

        {/* Global Modal Overlay: Create Service offering */}
        <AnimatePresence>
          {isCreateGigOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsCreateGigOpen(false)}
                className="absolute inset-0 bg-indigo-950/45 backdrop-blur-sm"
              />
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="relative w-full max-w-xl bg-white rounded-3xl p-8 border border-indigo-50 shadow-2xl z-55 space-y-6 pointer-events-auto"
              >
                <div className="flex justify-between items-center pb-4 border-b border-indigo-50">
                  <div>
                    <h3 className="text-xl font-extrabold text-indigo-950 font-sans">
                      Offer Your Digital Service
                    </h3>
                    <p className="text-xs text-slate-450 mt-0.5 font-light">
                      Register a new service gig listed instantly inside the Freelance Marketplace.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsCreateGigOpen(false)}
                    className="px-3 py-1.5 hover:bg-slate-100 rounded-xl text-slate-400 hover:text-slate-600 transition-colors text-xs font-bold font-sans"
                  >
                    Close
                  </button>
                </div>

                <form onSubmit={handleCreateGigSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Category</label>
                      <select
                        value={newGigCategory}
                        onChange={(e) => setNewGigCategory(e.target.value)}
                        className="w-full bg-[#faf9ff] border border-indigo-150 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      >
                        <option value="Web Development">Web Development</option>
                        <option value="Design">Design</option>
                        <option value="AI & Data">AI & Data</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Mobile">Mobile</option>
                        <option value="Writing">Writing</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Turnaround Time (Days)</label>
                      <input
                        type="number"
                        required
                        min="1"
                        max="60"
                        value={newGigDelivery}
                        onChange={(e) => setNewGigDelivery(e.target.value)}
                        placeholder="e.g. 7"
                        className="w-full bg-[#faf9ff] border border-indigo-150 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Service Offering Title</label>
                    <input
                      type="text"
                      required
                      maxLength="60"
                      placeholder="e.g. Full Stack Web App Development with Next.js"
                      value={newGigTitle}
                      onChange={(e) => setNewGigTitle(e.target.value)}
                      className="w-full bg-[#faf9ff] border border-indigo-150 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Pricing flat fee (USD $)</label>
                    <input
                      type="number"
                      required
                      min="5"
                      max="50000"
                      placeholder="e.g. 1500"
                      value={newGigPrice}
                      onChange={(e) => setNewGigPrice(e.target.value)}
                      className="w-full bg-[#faf9ff] border border-indigo-150 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-550 uppercase tracking-wider mb-1.5">Proposal Pitch (Description)</label>
                    <textarea
                      rows="3"
                      required
                      placeholder="Briefly summarize what deliverables matching this fee are supplied, e.g. React design system coding, API swagger testing setup, custom logo vector SVG kit..."
                      value={newGigDesc}
                      onChange={(e) => setNewGigDesc(e.target.value)}
                      className="w-full bg-[#faf9ff] border border-indigo-150 rounded-xl p-4 text-xs font-light focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="flex gap-4 pt-4 border-t border-indigo-50">
                    <button
                      type="button"
                      onClick={() => setIsCreateGigOpen(false)}
                      className="flex-1 py-3 border border-indigo-150 text-slate-600 rounded-xl text-xs uppercase tracking-wider font-bold hover:bg-slate-100 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-[#4f46e5] hover:bg-indigo-500 text-white rounded-xl text-xs uppercase tracking-widest font-bold transition-all shadow-md shadow-indigo-100"
                    >
                      Publish to Marketplace
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Global Modal Overlay: Apply to Job (Send Proposal) */}
        <AnimatePresence>
          {activeApplyingJob && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveApplyingJob(null)}
                className="absolute inset-0 bg-indigo-950/45 backdrop-blur-sm"
              />
              <motion.div
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                className="relative w-full max-w-lg bg-white rounded-3xl p-8 border border-indigo-50 shadow-2xl z-55 space-y-6 pointer-events-auto"
              >
                <div className="flex justify-between items-center pb-4 border-b border-indigo-50">
                  <div>
                    <h3 className="text-xl font-extrabold text-indigo-950 font-sans">
                      Submit Project Pitch
                    </h3>
                    <p className="text-xs text-slate-400 font-light mt-0.5">
                      Bid on <strong>{activeApplyingJob.company}</strong>'s open contract.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveApplyingJob(null)}
                    className="px-3 py-1.5 hover:bg-slate-100 rounded-xl text-slate-400 hover:text-slate-600 transition-colors text-xs font-bold font-sans"
                  >
                    Close
                  </button>
                </div>

                <form onSubmit={handleJobApplySubmit} className="space-y-4">
                  <div className="bg-[#faf9ff] border border-indigo-100/60 p-4 rounded-xl space-y-1">
                    <div className="text-[10px] text-indigo-600 font-extrabold uppercase">{activeApplyingJob.company} Role</div>
                    <h4 className="text-sm font-bold text-indigo-950">{activeApplyingJob.title}</h4>
                    <div className="text-xs text-slate-400">Budget reference: {activeApplyingJob.salary}</div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Your Proposed Rate / Flat Bid</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. $95/hr or $15k flat"
                      value={applyBidRate}
                      onChange={(e) => setApplyBidRate(e.target.value)}
                      className="w-full bg-[#faf9ff] border border-indigo-150 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Cover Letter & Technical Pitch</label>
                    <textarea
                      rows="4"
                      required
                      placeholder="Summarize your relevant skills, previous verified projects, and implementation blueprints..."
                      value={applyPitch}
                      onChange={(e) => setApplyPitch(e.target.value)}
                      className="w-full bg-[#faf9ff] border border-indigo-150 rounded-xl p-4 text-xs font-light focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  <div className="flex gap-4 pt-4 border-t border-indigo-50">
                    <button
                      type="button"
                      onClick={() => setActiveApplyingJob(null)}
                      className="flex-1 py-3 border border-indigo-150 text-slate-600 rounded-xl text-xs uppercase tracking-wider font-bold hover:bg-slate-100 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-[#4f46e5] hover:bg-indigo-500 text-white rounded-xl text-xs uppercase tracking-widest font-bold transition-all shadow"
                    >
                      Submit Bid Proposal
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </main>

      <footer className="bg-white pt-24 pb-12 px-6 border-t border-indigo-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12 pb-16 mb-12 border-b border-indigo-50">
            <div className="space-y-3">
              <div className="text-2xl font-serif font-bold text-indigo-950 flex items-center gap-1">
                AutoHire<span className="text-indigo-600 font-sans text-lg font-extrabold">AI</span>
              </div>
              <p className="text-[#4b5563] text-sm italic font-light max-w-sm">
                The intelligent marketplace connecting businesses with verified freelancers.
              </p>
              <div className="flex gap-4 pt-2">
                <a href="#" className="p-2 bg-slate-50 rounded-full text-slate-500 hover:text-violet-600 hover:bg-violet-100 transition-colors border border-indigo-100">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 bg-slate-50 rounded-full text-slate-500 hover:text-violet-600 hover:bg-violet-100 transition-colors border border-indigo-100">
                  <Twitter className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 bg-slate-50 rounded-full text-slate-500 hover:text-violet-600 hover:bg-violet-100 transition-colors border border-indigo-100">
                  <Facebook className="w-4 h-4" />
                </a>
                <a href="#" className="p-2 bg-slate-50 rounded-full text-slate-500 hover:text-violet-600 hover:bg-violet-100 transition-colors border border-indigo-100">
                  <Instagram className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-12 text-sm">
              <div className="space-y-4">
                <div className="font-bold uppercase tracking-wider text-xs text-slate-800">Company</div>
                <div className="flex flex-col gap-2.5 text-slate-500 text-xs">
                  <a href="#" className="hover:text-indigo-600 transition-colors">About Us</a>
                  <a href="#" className="hover:text-indigo-600 transition-colors">Careers</a>
                  <a href="#" className="hover:text-indigo-600 transition-colors">Blog</a>
                  <a href="#" className="hover:text-indigo-600 transition-colors">Contact</a>
                </div>
              </div>
              <div className="space-y-4">
                <div className="font-bold uppercase tracking-wider text-xs text-slate-800">Resources</div>
                <div className="flex flex-col gap-2.5 text-slate-500 text-xs">
                  <a href="#" className="hover:text-indigo-600 transition-colors">Help Center</a>
                  <a href="#" className="hover:text-indigo-600 transition-colors">Guides</a>
                  <a href="#" className="hover:text-indigo-600 transition-colors">Community</a>
                  <a href="#" className="hover:text-indigo-600 transition-colors">API</a>
                </div>
              </div>
              <div className="space-y-4">
                <div className="font-bold uppercase tracking-wider text-xs text-slate-800">Legal</div>
                <div className="flex flex-col gap-2.5 text-slate-500 text-xs">
                  <a href="#" className="hover:text-indigo-600 transition-colors">Terms of Service</a>
                  <a href="#" className="hover:text-indigo-600 transition-colors">Privacy Policy</a>
                  <a href="#" className="hover:text-indigo-600 transition-colors">Cookie Policy</a>
                  <a href="#" className="hover:text-indigo-600 transition-colors">Refund Policy</a>
                </div>
              </div>
            </div>
          </div>
          <div className="text-[10px] text-slate-400 uppercase tracking-[0.25em] font-bold text-center">
            © 2024 AutoHire AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
