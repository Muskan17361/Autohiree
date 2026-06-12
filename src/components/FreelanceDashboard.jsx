import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, Briefcase, ShoppingBag, Users, MessageSquare, Bell, Building2, Rocket, BarChart2, User,
  DollarSign, TrendingUp, CheckCircle2, Clock, Plus, ToggleLeft, ToggleRight,
  FileText, Send, UploadCloud, ChevronRight, Award, Trash, Shield, BadgeCheck, ExternalLink,
  Search, Heart, Filter, Check, Star, Settings, MessageCircle, HelpCircle
} from 'lucide-react';

export const FreelanceDashboard = ({ 
  gigs, 
  onToggleGigStatus, 
  onDeleteGig,
  onCreateGigClick,
  orders, 
  onDeliverOrder,
  proposals,
  onWithdrawProposal,
  clientChildren 
}) => {
  // Navigation Options from Screenshot
  const [activeTab, setActiveTab] = useState('freelance'); // Defaults to 'Freelance' highlighted option exactly as in the photo!
  const [dashboardRole, setDashboardRole] = useState('freelancer'); // 'freelancer' or 'client' inside construction
  
  // Tab-specific interactive states
  
  // 1. FEED STATE
  const [feedPosts, setFeedPosts] = useState([
    {
      id: 'post-1',
      author: 'Jordan M.',
      role: 'Full Stack Engineer',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
      time: '2 hours ago',
      content: 'Just deployed a high-scale neural embedding vector pipeline with real-time GPU acceleration for ScaleUp Inc. The AutoHire Escrow transaction went through seamlessly! 🎉🔥',
      likes: 24,
      liked: false,
      replies: [
        { author: 'Lisa K.', text: 'Amazing achievement! What database are you running for the vector index?' },
        { author: 'Arjun S.', text: 'Congrats Jordan, love seeing the platform protect technical milestone completions.' }
      ]
    },
    {
      id: 'post-2',
      author: 'Acme Corp Systems',
      role: 'Enterprise Client',
      avatar: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop',
      time: '5 hours ago',
      content: 'We are expanding our product suite and seeking an expert vector UI artist for our layout redesign. Full escrow pre-funded. Apply via Find Work section!',
      likes: 12,
      liked: false,
      replies: []
    }
  ]);
  const [newPostText, setNewPostText] = useState('');
  const [postReplyIndex, setPostReplyIndex] = useState(null);
  const [replyText, setReplyText] = useState('');

  // 2. JOBS STATE
  const [jobSearch, setJobSearch] = useState('');
  const [jobFilter, setJobFilter] = useState('All');
  const [localSuccessMessage, setLocalSuccessMessage] = useState('');
  const [localApplyJob, setLocalApplyJob] = useState(null);
  const [localApplyBid, setLocalApplyBid] = useState('');
  const [localApplyPitch, setLocalApplyPitch] = useState('');
  
  // Reference MOCK JOBS within the view beautifully
  const dashboardJobs = [
    {
      id: 'job-1',
      title: 'Senior Frontend Engineer (React)',
      company: 'TechFlow',
      location: 'Remote',
      salary: '$120k - $160k',
      type: 'Full-time',
      description: 'We are looking for a React expert to lead our component library initiative. Highly styled, responsive visual dashboards.',
      tags: ['React', 'TypeScript', 'Tailwind']
    },
    {
      id: 'job-2',
      title: 'Product Designer (Figma)',
      company: 'CreativeCo',
      location: 'New York, NY',
      salary: '$90k - $130k',
      type: 'Contract',
      description: 'Join our design team to craft beautiful user experiences, token guidelines, and typography kits for digital startups.',
      tags: ['Figma', 'UI/UX', 'Prototyping']
    },
    {
      id: 'job-3',
      title: 'Backend Developer (Node.js)',
      company: 'DataScale',
      location: 'Remote',
      salary: '$100k - $150k',
      type: 'Full-time',
      description: 'Help us scale our real-time data processing backend using Node.js and Redis. High availability databases.',
      tags: ['Node.js', 'PostgreSQL', 'Redis']
    },
    {
      id: "job-4",
      title: "Solidity Smart Contract Expert",
      company: "DeFi Labs",
      location: "Remote",
      salary: "$150k - $180k",
      type: "Contract",
      description: "Perform comprehensive security audit and optimize multi-layer gas fees for our upcoming yield integration vaults.",
      tags: ["Solidity", "Ethereum", "Audit"]
    }
  ];

  // 3. FREELANCE TAB ACTIONS
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [workspaceComment, setWorkspaceComment] = useState('');
  const [attachedFile, setAttachedFile] = useState('');
  const [earnings, setEarnings] = useState(3840);
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  const [withdrawalSuccess, setWithdrawalSuccess] = useState(false);
  const [freelanceMode, setFreelanceMode] = useState('operations'); // 'operations' or 'market'

  // 4. NETWORK STATE
  const [networkSearch, setNetworkSearch] = useState('');
  const [connections, setConnections] = useState([
    { id: 't-1', name: 'Sarah Chen', role: 'Full Stack Developer', rate: '$85/hr', score: 4.9, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', status: 'Online', connected: true },
    { id: 't-2', name: 'Marcus Thorne', role: 'UI Designer', rate: '$70/hr', score: 4.8, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop', status: 'In a Meeting', connected: true },
    { id: 't-3', name: 'David Kim', role: 'AI Practitioner', rate: '$150/hr', score: 5.0, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', status: 'Offline', connected: false },
    { id: 't-4', name: 'Sophia Martinez', role: 'Technical Program Manager', rate: '$95/hr', score: 4.7, avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', status: 'Online', connected: false }
  ]);

  // 5. MESSAGES STATE
  const [selectedChat, setSelectedChat] = useState('scaleup'); // 'scaleup', 'acme', 'sarah'
  const [chats, setChats] = useState({
    scaleup: {
      name: 'ScaleUp Inc',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
      role: 'Client (Brand Identity Contract)',
      messages: [
        { sender: 'client', text: 'Hi Jordan, we really appreciated the initial vector options you shared.', time: 'Yesterday' },
        { sender: 'user', text: 'Thank you! I am current polishing the secondary layout typography rules.', time: 'Yesterday' },
        { sender: 'client', text: 'Perfect. Let us know when the next milestone bundle is logged in the workspace.', time: '10:14 AM' }
      ]
    },
    acme: {
      name: 'Acme Corp Systems',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop',
      role: 'Client (Full Stack Project)',
      messages: [
        { sender: 'client', text: 'Excellent progress on the API endpoint configuration.', time: '2 days ago' },
        { sender: 'client', text: 'Would you be available for a review checkpoint call on Monday?', time: '2 days ago' },
        { sender: 'user', text: 'Absolutely! I will attach the production build beforehand.', time: '1 day ago' }
      ]
    },
    sarah: {
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      role: 'Talent Network / Colleague',
      messages: [
        { sender: 'client', text: 'Hey Jordan, do you have bandwidth for a contract referral next week?', time: '3 days ago' },
        { sender: 'user', text: 'Hey Sarah! I have a spot opening up soon. Tell me more about the technical stack!', time: '3 days ago' },
        { sender: 'client', text: 'Its React and high-volume PostgreSQL optimization. Simple and well-budgeted.', time: '2 days ago' }
      ]
    }
  });
  const [chatInput, setChatInput] = useState('');

  // 6. NOTIFICATIONS STATE
  const [notifications, setNotifications] = useState([
    { id: 'notif-1', text: '💳 Acme Corp pre-funded $2,500 escrow for "Full Stack Production Build"', time: '30 mins ago', type: 'payment', unread: true },
    { id: 'notif-2', text: '📩 scaleUp Inc viewed your contract proposal for "Design Lead"', time: '2 hours ago', type: 'proposal', unread: true },
    { id: 'notif-3', text: '⭐️ Lisa K. left you a 5.0 Star Feedback review on the vector digital brand kit', time: 'Yesterday', type: 'system', unread: false },
    { id: 'notif-4', text: '🚀 DeFi Labs published a new $180k/yr Smart Contract developer contract', time: '1 day ago', type: 'job', unread: false }
  ]);

  // 7. COMPANIES LIST
  const topCompanies = [
    { name: 'Stripe Co', size: 'Over 5k', verified: true, activeJobs: 3, budget: 'High Flat Fee', logo: '💳', field: 'Fintech Payments' },
    { name: 'Google Workspace Tech', size: '20k+', verified: true, activeJobs: 8, budget: 'Premium Hourly', logo: '🌀', field: 'Search & Productivity' },
    { name: 'Vercel Systems', size: '500+', verified: true, activeJobs: 2, budget: 'Varies', logo: '▲', field: 'Cloud Development' },
    { name: 'Linear App', size: '100+', verified: true, activeJobs: 1, budget: '$150/hr Scale', logo: '⊞', field: 'Project Productivity' }
  ];

  // 8. STARTUPS LIST
  const seedStartups = [
    { name: 'Axiom Intelligence', funding: '$4.2M Seed', tech: 'PyTorch, NextJS', team: 'Ex-OpenAI leaders', stack: 'AI Agents', logo: '🤖' },
    { name: 'Resend Email', funding: '$3M Seed', tech: 'React, Node, Postgres', team: 'YCombinator W23', stack: 'Developer Infrastructure', logo: '✉️' },
    { name: 'MagicUI Systems', funding: '$1.8M Pre-Seed', tech: 'Tailwind, Framer', team: 'Design Pioneers', stack: 'Frontend Components', logo: '✨' },
    { name: 'Supabase Labs', funding: '$80M Series B', tech: 'PostgreSQL, Elixir', team: 'Open Source', stack: 'Backend-as-a-Service', logo: '⚡️' }
  ];

  // 9. ANALYTICS METRICS CONTROLLER
  const [incomeYear, setIncomeYear] = useState('2026');
  const [weeklyTarget, setWeeklyTarget] = useState(80);

  // 10. PROFILE EDIT STATE
  const [profileName, setProfileName] = useState('Jordan M.');
  const [profileTitle, setProfileTitle] = useState('Full Stack / AI Solutions Architect');
  const [profileRate, setProfileRate] = useState('175');
  const [profileBio, setProfileBio] = useState('Senior digital architect building modern premium React applications backed by high-availability Node.js APIs, vector datasets, and beautifully engineered database schemas. Vetted expert with verified reputation scores.');
  const [profileSkills, setProfileSkills] = useState(['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Vector Embedding', 'LLMs', 'Figma']);
  const [newSkillText, setNewSkillText] = useState('');
  
  // Resume upload state
  const [resumeFile, setResumeFile] = useState('');
  const [uploadPercent, setUploadPercent] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  // General sidebar items (from screenshot)
  const menuItems = [
    { id: 'feed', label: 'Feed', icon: Home },
    { id: 'jobs', label: 'Jobs', icon: Briefcase },
    { id: 'freelance', label: 'Freelance', icon: ShoppingBag, hasCustomStyle: true }, // Highlighted as in your photo
    { id: 'network', label: 'Network', icon: Users },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: Object.keys(chats).length },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: notifications.filter(n => n.unread).length },
    { id: 'companies', label: 'Companies', icon: Building2 },
    { id: 'startups', label: 'Startups', icon: Rocket },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  // Subhandlers
  const handleWithdrawFunds = () => {
    if (earnings <= 0) return;
    setIsWithdrawing(true);
    setTimeout(() => {
      setIsWithdrawing(false);
      setWithdrawalSuccess(true);
      setEarnings(0);
      setTimeout(() => {
        setWithdrawalSuccess(false);
      }, 3000);
    }, 1800);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!workspaceComment) return;
    const updateOrder = {
      ...selectedOrder,
      history: [
        ...selectedOrder.history,
        { time: 'Just now', action: `Freelancer message: "${workspaceComment}"` }
      ]
    };
    setSelectedOrder(updateOrder);
    setWorkspaceComment('');
  };

  const handleMockDeliver = () => {
    onDeliverOrder(selectedOrder.id);
    const updated = {
      ...selectedOrder,
      status: 'Completed',
      progress: 100,
      history: [
        ...selectedOrder.history,
        { time: 'Just now', action: `Uploaded work file: ${attachedFile || 'production_build_final.zip'} to client. Escrow funds transferred.` }
      ]
    };
    setSelectedOrder(updated);
    setEarnings(prev => prev + parseInt(selectedOrder.price || 500));
    setAttachedFile('');
  };

  // Chat message sending
  const handleSendChatMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setChats(prev => {
      const activeChat = prev[selectedChat];
      return {
        ...prev,
        [selectedChat]: {
          ...activeChat,
          messages: [
            ...activeChat.messages,
            { sender: 'user', text: chatInput, time: 'Just now' }
          ]
        }
      };
    });
    setChatInput('');
  };

  // Apply to Job internally
  const handleLocalApplySubmit = (e) => {
    e.preventDefault();
    if (!localApplyBid || !localApplyPitch) return;
    
    // Simulate callback by building proposal
    const mockedProp = {
      id: `prop-${Date.now()}`,
      title: localApplyJob.title,
      company: localApplyJob.company,
      type: localApplyJob.type,
      bidRate: localApplyBid,
      pitch: localApplyPitch,
      status: 'Reviewing'
    };
    
    // Simply push locally or simulate success
    proposals.unshift(mockedProp);
    setLocalSuccessMessage(`Application sent to ${localApplyJob.company} for "${localApplyJob.title}"! Checked in Proposals.`);
    setLocalApplyJob(null);
    setLocalApplyBid('');
    setLocalApplyPitch('');
    setTimeout(() => setLocalSuccessMessage(''), 4500);
  };

  // Add skill chip
  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkillText.trim()) return;
    if (!profileSkills.includes(newSkillText.trim())) {
      setProfileSkills(prev => [...prev, newSkillText.trim()]);
    }
    setNewSkillText('');
  };

  const handleRemoveSkill = (skillToDelete) => {
    setProfileSkills(prev => prev.filter(s => s !== skillToDelete));
  };

  // Feed post posting
  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newPostText.trim()) return;
    const newPost = {
      id: `post-${Date.now()}`,
      author: profileName,
      role: profileTitle,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
      time: 'Just now',
      content: newPostText,
      likes: 0,
      liked: false,
      replies: []
    };
    setFeedPosts(prev => [newPost, ...prev]);
    setNewPostText('');
  };

  const handleLikePost = (postId) => {
    setFeedPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          liked: !p.liked,
          likes: p.liked ? p.likes - 1 : p.likes + 1
        };
      }
      return p;
    }));
  };

  const handleSendPostReply = (postId) => {
    if (!replyText.trim()) return;
    setFeedPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          replies: [...p.replies, { author: profileName, text: replyText }]
        };
      }
      return p;
    }));
    setReplyText('');
    setPostReplyIndex(null);
  };

  const simulateResumeUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setResumeFile(file.name);
    setIsUploading(true);
    setUploadPercent(10);
    const interval = setInterval(() => {
      setUploadPercent(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + 30;
      });
    }, 400);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-12 gap-8 items-start bg-[#fbfbfe]">
      {/* 
        PRECISE HIGH-FIDELITY SIDEBAR INSPIRED BY YOUR SCREENSHOT
        Dark Cadet slate-950 themed sidebar on left spanning desktop grids.
      */}
      <div className="lg:col-span-3 bg-[#0d1525] text-slate-100 rounded-3xl p-6 shadow-xl space-y-8 sticky top-28 border border-indigo-900/40">
        
        {/* Brand Header */}
        <div className="flex items-center gap-3 pb-6 border-b border-indigo-950/70">
          <div className="w-10 h-10 rounded-xl bg-orange-600 flex items-center justify-center shadow-lg shadow-orange-500/20 glow">
            {/* The stylish red/orange abstract brand logo */}
            <svg className="w-6 h-6 text-white transform rotate-[-25deg]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 22h20L12 2zm0 4.5L18.5 19h-13L12 6.5z" />
            </svg>
          </div>
          <div>
            <span className="font-serif font-extrabold text-lg tracking-tight text-white block">
              Autohiree
            </span>
            <span className="text-[9px] uppercase tracking-widest text-slate-400 font-bold font-mono">
              Expert Hub
            </span>
          </div>
        </div>

        {/* Sidebar Nav Selection */}
        <div className="space-y-1">
          <div className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest pl-2.5 mb-2">
            Main Operations
          </div>
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isSelected = activeTab === item.id;
            
            // Highlight styling specifically for "Freelance" and active tabs
            let buttonClasses = "w-full text-left px-4 py-3 rounded-2xl text-xs font-bold flex items-center justify-between transition-all duration-200 ";
            let iconClasses = "w-4.5 h-4.5 transition-colors ";
            
            if (isSelected) {
              if (item.id === 'freelance') {
                buttonClasses += "bg-[#162235] text-[#14b8a6] border border-[#14b8a6]/10 shadow-sm ";
                iconClasses += "text-[#14b8a6] ";
              } else {
                buttonClasses += "bg-indigo-950/60 text-indigo-400 border border-indigo-900/30 ";
                iconClasses += "text-indigo-400 ";
              }
            } else {
              buttonClasses += "text-slate-400 hover:bg-[#121c30] hover:text-[#f8fafc] ";
              iconClasses += "text-slate-500 group-hover:text-[#f8fafc] ";
            }

            return (
              <button 
                key={item.id} 
                onClick={() => {
                  setActiveTab(item.id);
                  if (item.id === 'freelance') {
                    setFreelanceMode('operations');
                  }
                }}
                className={`${buttonClasses} group`}
              >
                <div className="flex items-center gap-3">
                  <IconComponent className={iconClasses} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="text-[9px] font-extrabold bg-[#14b8a6] text-[#0d1525] px-1.5 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
                {isSelected && item.id !== 'freelance' && (
                  <span className="w-1 h-3 rounded-full bg-[#14b8a6]"></span>
                )}
              </button>
            );
          })}
        </div>
        
        {/* Secondary controls inside bottom sidebar info */}
        <div className="pt-6 border-t border-indigo-950/50 space-y-3.5">
          <div className="p-4 bg-gradient-to-r from-teal-950/20 to-indigo-950/30 border border-teal-500/10 rounded-2xl">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] font-bold text-teal-400 uppercase tracking-wider">Secure Escrow Safe</span>
              <Shield className="w-3.5 h-3.5 text-teal-400" />
            </div>
            <p className="text-[9px] text-slate-400 leading-relaxed font-light">
              All transactions are cryptographically pre-vetted and held in locked smart safes.
            </p>
          </div>
          <div className="text-[9.5px] text-slate-500 text-center block font-mono">
            Vetted Active Sandbox
          </div>
        </div>
      </div>

      {/* Main Content Pane (Right Side on Desktop) */}
      <div className="lg:col-span-9 bg-white border border-indigo-50/70 p-6 md:p-8 rounded-3xl shadow-sm min-h-[85vh] space-y-6">
        
        {/* Dynamic Workspace Alerts */}
        {localSuccessMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0 }}
            className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl flex items-center gap-3 text-xs font-semibold shadow-sm"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
            <span>{localSuccessMessage}</span>
          </motion.div>
        )}

        <AnimatePresence mode="wait">
          
          {/* ==================== 1. FEED VIEW ==================== */}
          {activeTab === 'feed' && (
            <motion.div
              key="feed"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="space-y-1 pb-4 border-b border-indigo-50">
                <h2 className="text-2xl font-serif font-extrabold text-indigo-950">Artisan Activity Feed</h2>
                <p className="text-xs text-slate-400 font-light">Share insights, celebrate pre-funded contracts, and review peer operations.</p>
              </div>

              {/* Share micro-post */}
              <form onSubmit={handleCreatePost} className="bg-[#faf9ff] border border-indigo-100/50 p-5 rounded-2xl space-y-4">
                <div className="flex gap-3">
                  <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Felix" className="w-10 h-10 rounded-full border border-indigo-100" />
                  <textarea
                    rows="2"
                    value={newPostText}
                    onChange={(e) => setNewPostText(e.target.value)}
                    placeholder="Highlight your latest escrow victory, or request technical peer assistance..."
                    className="flex-1 bg-white border border-indigo-150 rounded-xl p-3.5 text-xs text-indigo-950 focus:outline-none focus:ring-1 focus:ring-[#14b8a6]"
                  />
                </div>
                <div className="flex justify-between items-center pt-2">
                  <span className="text-[10px] text-slate-400 font-light">Posts will list instantly.</span>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#0d1525] text-white hover:bg-indigo-950 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors shadow"
                  >
                    <Send className="w-3 h-3" /> Share Update
                  </button>
                </div>
              </form>

              {/* Feed Lists */}
              <div className="space-y-5">
                {feedPosts.map((post) => (
                  <div key={post.id} className="border border-indigo-50/70 p-6 rounded-2xl space-y-4 hover:shadow-sm transition-all bg-white">
                    <div className="flex items-center gap-3 justify-between">
                      <div className="flex items-center gap-3">
                        <img src={post.avatar} alt={post.author} className="w-10 h-10 rounded-full border border-indigo-55 object-cover" />
                        <div>
                          <h4 className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                            {post.author} 
                            <span className="text-[10px] font-normal bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded">
                              {post.role}
                            </span>
                          </h4>
                          <span className="text-[10px] text-slate-400 font-light">{post.time}</span>
                        </div>
                      </div>
                      <span className="text-[9px] bg-slate-100 text-slate-500 font-bold px-2.5 py-1 rounded">Community Post</span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">
                      {post.content}
                    </p>

                    <div className="flex items-center gap-6 pt-2 border-t border-indigo-50/40 text-[11px] font-bold text-slate-500">
                      <button 
                        onClick={() => handleLikePost(post.id)}
                        className={`flex items-center gap-1.5 hover:text-[#14b8a6] transition-colors ${post.liked ? 'text-[#14b8a6]' : ''}`}
                      >
                        <Heart className={`w-4 h-4 ${post.liked ? 'fill-current' : ''}`} />
                        <span>{post.likes} Likes</span>
                      </button>
                      <button 
                        onClick={() => setPostReplyIndex(postReplyIndex === post.id ? null : post.id)}
                        className="flex items-center gap-1.5 hover:text-[#0ea5e9] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{post.replies.length} Comments</span>
                      </button>
                    </div>

                    {/* Replies Container */}
                    {post.replies.length > 0 && (
                      <div className="bg-[#faf9ff] p-4 rounded-xl space-y-3.5 border border-indigo-50/30">
                        {post.replies.map((rep, rIdx) => (
                          <div key={rIdx} className="text-xs">
                            <span className="font-bold text-indigo-900 block pb-0.5">{rep.author}</span>
                            <span className="text-slate-600 font-light leading-snug">{rep.text}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Inline active comment box */}
                    {postReplyIndex === post.id && (
                      <div className="flex gap-2 pt-2">
                        <input
                          type="text"
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder="Write a supportive reply..."
                          className="flex-1 bg-slate-50 border border-indigo-100/60 rounded-xl px-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-[#14b8a6]"
                        />
                        <button
                          onClick={() => handleSendPostReply(post.id)}
                          className="px-3 bg-[#0d1525] hover:bg-indigo-950 text-white text-xs font-bold rounded-xl transition-colors"
                        >
                          Reply
                        </button>
                      </div>
                    )}

                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ==================== 2. JOBS VIEW ==================== */}
          {activeTab === 'jobs' && (
            <motion.div
              key="jobs"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between pb-4 border-b border-indigo-50 gap-4">
                <div className="space-y-1">
                  <h2 className="text-2xl font-serif font-extrabold text-indigo-950">Apply for Open Gigs</h2>
                  <p className="text-xs text-slate-400 font-light">Pre-funded corporate contracts ready for immediate deployment.</p>
                </div>
                
                {/* Search / Filters block */}
                <div className="flex gap-3 shrink-0">
                  <div className="relative">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      value={jobSearch}
                      onChange={(e) => setJobSearch(e.target.value)}
                      placeholder="Search roles or skills..."
                      className="pl-9 pr-4 py-2 border border-indigo-100 rounded-xl text-xs font-medium focus:outline-none w-52 placeholder:opacity-60"
                    />
                  </div>
                  <select
                    value={jobFilter}
                    onChange={(e) => setJobFilter(e.target.value)}
                    className="bg-white border border-indigo-100 rounded-xl px-2.5 text-xs font-semibold text-slate-600 focus:outline-none"
                  >
                    <option value="All">All Jobs</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>
              </div>

              {/* Jobs Board grid */}
              <div className="grid md:grid-cols-2 gap-5">
                {dashboardJobs
                  .filter(job => {
                    const matchesSearch = job.title.toLowerCase().includes(jobSearch.toLowerCase()) || 
                                          job.company.toLowerCase().includes(jobSearch.toLowerCase()) ||
                                          job.tags.some(t => t.toLowerCase().includes(jobSearch.toLowerCase()));
                    const matchesFilter = jobFilter === 'All' || job.type === jobFilter;
                    return matchesSearch && matchesFilter;
                  })
                  .map((job) => (
                    <div key={job.id} className="border border-indigo-50 p-5 rounded-2xl space-y-4 hover:shadow-sm transition-all flex flex-col justify-between bg-white">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start gap-2">
                          <div>
                            <span className="text-[10px] font-extrabold uppercase bg-indigo-50 text-indigo-600 px-2.5 py-0.5 rounded-md">
                              {job.company}
                            </span>
                            <h3 className="text-sm font-bold text-indigo-950 mt-1.5">{job.title}</h3>
                          </div>
                          <span className="text-xs font-extrabold text-emerald-600 font-mono whitespace-nowrap bg-emerald-50 px-2 py-0.5 rounded">
                            {job.salary}
                          </span>
                        </div>

                        <p className="text-xs text-slate-500 font-light leading-relaxed">
                          {job.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {job.tags.map((tag, tIdx) => (
                            <span key={tIdx} className="text-[9px] bg-slate-50 text-slate-500 font-semibold px-2 py-0.5 rounded border border-slate-100">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-indigo-50/40 mt-3">
                        <span className="text-[10px] text-slate-400 font-light">Format: <strong>{job.type}</strong> • Verified</span>
                        <button
                          onClick={() => setLocalApplyJob(job)}
                          className="px-4 py-2 bg-[#0d1525] text-white hover:bg-[#14b8a6] hover:text-[#0d1525] transition-all text-[11px] font-bold rounded-xl shadow-md cursor-pointer"
                        >
                          Submit Pitch
                        </button>
                      </div>
                    </div>
                  ))
                }
              </div>

              {/* Job application form Modal */}
              <AnimatePresence>
                {localApplyJob && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setLocalApplyJob(null)}
                      className="absolute inset-0 bg-indigo-950/45 backdrop-blur-sm shadow-xl"
                    />
                    <motion.div
                      initial={{ scale: 0.95, y: 15 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0.95, y: 15 }}
                      className="relative w-full max-w-lg bg-white rounded-3xl p-8 border border-indigo-50 shadow-2xl z-55 pointer-events-auto space-y-5"
                    >
                      <div className="flex justify-between items-center pb-3 border-b border-indigo-50">
                        <div>
                          <h4 className="text-lg font-serif font-bold text-indigo-950">Pitch on open role</h4>
                          <p className="text-xs text-slate-400 mt-0.5 font-light">Submit cover response to {localApplyJob.company}.</p>
                        </div>
                        <button 
                          onClick={() => setLocalApplyJob(null)}
                          className="px-2.5 py-1 text-xs border border-indigo-100 rounded-lg hover:bg-slate-50 text-slate-400"
                        >
                          Close
                        </button>
                      </div>

                      <form onSubmit={handleLocalApplySubmit} className="space-y-4">
                        <div className="bg-[#faf9ff] border border-indigo-50 p-4 rounded-xl">
                          <span className="text-[9px] uppercase font-bold text-indigo-600 block">Target Role</span>
                          <span className="text-sm font-bold text-indigo-950 block">{localApplyJob.title}</span>
                          <span className="text-[10px] text-slate-400 block mt-0.5 font-mono">Proposed budget reference: {localApplyJob.salary}</span>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Your Proposed Rate / Flat Fee</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. $110/hr or $22k flat"
                            value={localApplyBid}
                            onChange={(e) => setLocalApplyBid(e.target.value)}
                            className="w-full bg-slate-50 border border-indigo-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#14b8a6] font-semibold"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Cover Letter & Bluprint Pitch</label>
                          <textarea
                            rows="4"
                            required
                            placeholder="Briefly state your technical competence, similar successful architectures, and delivery timelines..."
                            value={localApplyPitch}
                            onChange={(e) => setLocalApplyPitch(e.target.value)}
                            className="w-full bg-slate-50 border border-indigo-100 rounded-xl p-4 text-xs font-light focus:outline-none focus:ring-1 focus:ring-[#14b8a6]"
                          />
                        </div>

                        <div className="flex gap-4 pt-4 border-t border-indigo-50">
                          <button
                            type="button"
                            onClick={() => setLocalApplyJob(null)}
                            className="flex-1 py-3 border border-indigo-100 text-slate-500 text-xs uppercase font-bold rounded-xl hover:bg-slate-50 transition"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="flex-1 py-3 bg-[#0d1525] text-white hover:bg-indigo-950 text-xs uppercase tracking-wider font-bold rounded-xl transition shadow"
                          >
                            Submit Application
                          </button>
                        </div>
                      </form>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>

            </motion.div>
          )}

          {/* ==================== 3. FREELANCE OPERATIONS VIEW ==================== */}
          {activeTab === 'freelance' && (
            <motion.div
              key="freelance"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-indigo-50 gap-4">
                <div className="space-y-1">
                  <h2 className="text-2xl font-serif font-extrabold text-indigo-950">Freelancer Workspace</h2>
                  <p className="text-xs text-slate-400 font-light">Monitor active milestones, clear funds, manage listed service gigs, or buy resources.</p>
                </div>
                
                {/* Secondary Toggler */}
                <div className="flex items-center bg-slate-50 border border-indigo-100 rounded-xl p-1 shrink-0">
                  <button
                    onClick={() => setFreelanceMode('operations')}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                      freelanceMode === 'operations' ? 'bg-[#0d1525] text-white shadow-sm' : 'text-slate-500'
                    }`}
                  >
                    Operations Desk
                  </button>
                  <button
                    onClick={() => setFreelanceMode('market')}
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                      freelanceMode === 'market' ? 'bg-[#0d1525] text-white shadow-sm' : 'text-slate-500'
                    }`}
                  >
                    Gigs Center
                  </button>
                </div>
              </div>

              {/* Operations Workspace Container */}
              {freelanceMode === 'operations' ? (
                <div className="space-y-8 animate-fadeIn">
                  
                  {/* Switch Role Mode Header inside the Desk */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 bg-[#faf9ff] border border-indigo-100/60 p-6 rounded-3xl shadow-sm">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase tracking-widest bg-indigo-100 text-indigo-800 font-extrabold px-2.5 py-1 rounded">
                          Control Center
                        </span>
                        <span className="text-xs text-slate-400">• Vetted artisan suite</span>
                      </div>
                      <h3 className="text-lg font-bold text-indigo-950">
                        {dashboardRole === 'freelancer' ? "Artisan Payout Hub" : "Venture Enterprise Suite"}
                      </h3>
                      <p className="text-xs text-slate-500 font-light">
                        {dashboardRole === 'freelancer' 
                          ? "Review pending assignments, draw cleared escrow, and regulate listed gigs." 
                          : "Audit client-side activity, manage incoming proposals, and register new jobs."
                        }
                      </p>
                    </div>

                    <div className="flex items-center bg-white border border-indigo-100 rounded-xl p-0.5 shrink-0 shadow-sm">
                      <button
                        onClick={() => setDashboardRole('freelancer')}
                        className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all ${
                          dashboardRole === 'freelancer' ? 'bg-[#0d1525] text-white' : 'text-slate-500'
                        }`}
                      >
                        Freelancer
                      </button>
                      <button
                        onClick={() => setDashboardRole('client')}
                        className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all ${
                          dashboardRole === 'client' ? 'bg-[#0d1525] text-white' : 'text-slate-500'
                        }`}
                      >
                        Client
                      </button>
                    </div>
                  </div>

                  {dashboardRole === 'freelancer' ? (
                    <div className="space-y-8">
                      {/* Grid cards */}
                      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="bg-white border border-indigo-50 p-5 rounded-2xl relative overflow-hidden group shadow-sm">
                          <span className="text-[10px] uppercase text-slate-400 font-extrabold block">Cleared Bank Funds</span>
                          <span className="text-2xl font-extrabold text-[#111827] block mt-1">${earnings.toLocaleString()}</span>
                          <div className="mt-3">
                            {earnings > 0 ? (
                              <button
                                onClick={handleWithdrawFunds}
                                disabled={isWithdrawing}
                                className="text-[10px] py-1 text-center bg-[#0d1525] hover:bg-indigo-950 text-slate-100 font-bold block w-full rounded-md"
                              >
                                {isWithdrawing ? 'Withdrawing...' : 'Withdraw Money'}
                              </button>
                            ) : (
                              <span className="text-[9px] text-slate-400 italic">No balance inside vault</span>
                            )}
                          </div>
                          {withdrawalSuccess && (
                            <div className="absolute inset-0 bg-white/95 flex flex-col justify-center items-center text-center p-2">
                              <CheckCircle2 className="w-6 h-6 text-emerald-500 mb-0.5" />
                              <span className="text-[10px] font-bold text-slate-900">Transfer Initiated</span>
                              <span className="text-[8px] text-slate-450">Completes in ~1 hour</span>
                            </div>
                          )}
                        </div>

                        <div className="bg-white border border-indigo-50 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
                          <div>
                            <span className="text-[10px] uppercase text-slate-400 font-extrabold block">Active Orders</span>
                            <span className="text-2xl font-extrabold text-[#111827] block mt-1">{orders.filter(o => o.status === 'In Progress').length}</span>
                          </div>
                          <span className="text-[9px] text-slate-450 block pt-1 border-t border-indigo-50/40">Escrow fully validated</span>
                        </div>

                        <div className="bg-white border border-indigo-50 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
                          <div>
                            <span className="text-[10px] uppercase text-slate-400 font-extrabold block">Your Catalog Gigs</span>
                            <span className="text-2xl font-extrabold text-[#111827] block mt-1">{gigs.filter(g => g.isActive).length}</span>
                          </div>
                          <button onClick={onCreateGigClick} className="text-[9px] text-[#14b8a6] hover:underline font-bold text-left block">
                            + Add New Gig
                          </button>
                        </div>

                        <div className="bg-white border border-indigo-50 p-5 rounded-2xl shadow-sm flex flex-col justify-between">
                          <div>
                            <span className="text-[10px] uppercase text-slate-400 font-extrabold block">Artisan Score</span>
                            <span className="text-2xl font-extrabold text-indigo-950 block mt-1 flex items-center gap-1">
                              4.97 <Star className="w-4 h-4 text-amber-500 fill-current" />
                            </span>
                          </div>
                          <span className="text-[9px] text-emerald-600 font-mono block">100% Milestone Completion</span>
                        </div>
                      </div>

                      {/* Escrow and Proposals Layout */}
                      <div className="grid lg:grid-cols-12 gap-6">
                        {/* Escrows */}
                        <div className="lg:col-span-8 bg-white border border-indigo-50 rounded-2xl p-6 shadow-sm space-y-4">
                          <h3 className="text-md font-bold text-indigo-950">Active Escrow Work Orders</h3>
                          
                          {orders.length === 0 ? (
                            <div className="py-8 text-center bg-slate-50 border border-dashed border-indigo-100 rounded-xl text-slate-400 text-xs">
                              No active client orders purchased yet.
                            </div>
                          ) : (
                            <div className="space-y-3">
                              {orders.map(order => (
                                <div key={order.id} className="border border-indigo-50/60 p-4 rounded-xl flex items-center justify-between gap-4">
                                  <div className="flex items-center gap-3">
                                    <img src={order.clientAvatar} alt={order.client} className="w-9 h-9 rounded-full object-cover border border-slate-150" />
                                    <div>
                                      <span className="text-[8px] font-bold tracking-widest uppercase bg-teal-50 text-teal-700 border border-teal-100 px-1.5 rounded">
                                        {order.category}
                                      </span>
                                      <h4 className="text-xs font-bold text-indigo-950 mt-1">{order.title}</h4>
                                      <p className="text-[10px] text-slate-400">Buyer: <strong>{order.client}</strong> • Value: <strong>${order.price}</strong></p>
                                    </div>
                                  </div>

                                  <div className="flex items-center gap-2">
                                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${order.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                                      {order.status}
                                    </span>
                                    <button 
                                      onClick={() => setSelectedOrder(order)}
                                      className="px-2.5 py-1 text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded flex items-center gap-1"
                                    >
                                      Chat Workspace <ChevronRight className="w-3" />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Listed Services Toggle List */}
                        <div className="lg:col-span-4 bg-white border border-indigo-50 rounded-2xl p-6 shadow-sm space-y-4">
                          <h3 className="text-md font-bold text-indigo-950">My Offered Gigs</h3>
                          <div className="space-y-2.5">
                            {gigs.map(gig => (
                              <div key={gig.id} className="p-3 bg-slate-50 border border-indigo-50 rounded-xl flex items-center justify-between gap-2 text-xs">
                                <div className="truncate">
                                  <h4 className="font-bold text-indigo-950 truncate">{gig.title}</h4>
                                  <span className="text-[9px] text-[#9ca3af] block">${gig.price} • {gig.deliveryInDays}d Delivery</span>
                                </div>

                                <button 
                                  onClick={() => onToggleGigStatus(gig.id)}
                                  className="text-slate-400 hover:text-indigo-600 transition"
                                >
                                  {gig.isActive ? (
                                    <ToggleRight className="w-7 h-7 text-emerald-500 cursor-pointer" />
                                  ) : (
                                    <ToggleLeft className="w-7 h-7 text-slate-300 cursor-pointer" />
                                  )}
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Proposals queue listed below */}
                      <div className="bg-white border border-indigo-50 rounded-2xl p-6 shadow-sm space-y-4">
                        <h3 className="text-sm font-bold text-indigo-950">Submitted Cover Pitches & Bid Tracker</h3>
                        
                        {proposals.length === 0 ? (
                          <div className="py-6 text-center text-slate-400 text-xs italic">
                            No proposals. Browse the Jobs tab to apply instantly.
                          </div>
                        ) : (
                          <div className="grid md:grid-cols-2 gap-4">
                            {proposals.map(prop => (
                              <div key={prop.id} className="border border-indigo-50 p-4 rounded-xl flex items-start justify-between gap-4">
                                <div className="space-y-1">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-[8px] uppercase bg-indigo-55 text-indigo-700 font-extrabold px-1.5 py-0.5 rounded">
                                      {prop.type}
                                    </span>
                                    <span className="text-[11px] font-bold text-indigo-950">{prop.company}</span>
                                  </div>
                                  <h4 className="text-xs font-bold text-slate-800">{prop.title}</h4>
                                  <p className="text-[10px] text-slate-450 italic font-light">"Rate: {prop.bidRate} • {prop.pitch}"</p>
                                </div>

                                <div className="flex flex-col items-end gap-1 shrink-0">
                                  <span className="text-[9px] font-bold text-[#14b8a6] bg-teal-50 px-2 py-0.5 rounded">
                                    {prop.status}
                                  </span>
                                  <button onClick={() => onWithdrawProposal(prop.id)} className="text-[9px] text-rose-500 hover:underline">
                                    Withdraw
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                    </div>
                  ) : (
                    // Client children inside construction
                    <div className="animate-fadeIn">
                      {clientChildren}
                    </div>
                  )}

                </div>
              ) : (
                
                // Gigs Center Marketplace view
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 animate-fadeIn">
                  {gigs.map(gig => (
                    <div key={gig.id} className="border border-indigo-50 p-5 rounded-2xl flex flex-col justify-between bg-white relative overflow-hidden shadow-sm hover:shadow-md transition-all">
                      <div className="space-y-2">
                        <div className="flex justify-between items-start gap-1">
                          <span className="text-[9px] font-bold text-[#14b8a6] uppercase tracking-wider bg-teal-50 px-2 py-0.5 rounded">
                            {gig.category}
                          </span>
                          <span className="text-xs font-bold text-indigo-950 font-mono">${gig.price}</span>
                        </div>
                        <h4 className="text-xs font-bold text-indigo-950">{gig.title}</h4>
                        <p className="text-[11px] text-slate-500 font-light leading-snug">{gig.description}</p>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-indigo-50/40 mt-3 text-[10px]">
                        <span className="text-slate-400">Arrives in {gig.deliveryInDays} days</span>
                        <button 
                          onClick={() => {
                            // Booking/ordering a service gig triggers state addition!
                            const newOrder = {
                              id: `order-${Date.now()}`,
                              gigId: gig.id,
                              title: gig.title,
                              category: gig.category,
                              price: gig.price,
                              daysLeft: gig.deliveryInDays,
                              status: 'In Progress',
                              client: 'Self-Funded Escrow',
                              clientAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2??w=100&h=100&fit=crop',
                              progress: 10,
                              history: [{ time: 'Just now', action: 'Escrow funded. Workspace chat open!' }]
                            };
                            orders.unshift(newOrder);
                            setLocalSuccessMessage(`Success! Purchased service "${gig.title}". View under Escrow Desk.`);
                            setFreelanceMode('operations');
                            setTimeout(() => setLocalSuccessMessage(''), 5000);
                          }}
                          className="px-3 py-1.5 bg-[#0d1525] text-slate-100 hover:bg-[#14b8a6] hover:text-[#0d1525] transition font-bold rounded-lg cursor-pointer"
                        >
                          Order Service
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

              )}

              {/* Secure escrows chatting box overlay workspace modals */}
              <AnimatePresence>
                {selectedOrder && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setSelectedOrder(null)}
                      className="absolute inset-0 bg-indigo-950/45 backdrop-blur-sm shadow-xl"
                    />

                    <motion.div
                      initial={{ scale: 0.95, y: 15 }}
                      animate={{ scale: 1, y: 0 }}
                      exit={{ scale: 0.95, y: 15 }}
                      className="relative w-full max-w-2xl bg-white rounded-3xl p-8 border border-indigo-50 shadow-2xl z-55 pointer-events-auto flex flex-col max-h-[90vh] overflow-hidden space-y-5"
                    >
                      <div className="flex justify-between items-start pb-3 border-b border-indigo-50 shrink-0">
                        <div>
                          <span className="text-[10px] uppercase font-bold text-teal-600 bg-teal-50 px-2.5 py-0.5 rounded">Escrow Workspace</span>
                          <h4 className="text-md font-bold text-indigo-950 mt-2">{selectedOrder.title}</h4>
                          <span className="text-[10px] text-slate-400 font-light block">Client: {selectedOrder.client} • Pre-allocated escrow safe deposit: <strong>${selectedOrder.price}</strong></span>
                        </div>
                        <button 
                          onClick={() => setSelectedOrder(null)}
                          className="px-3 py-1.5 text-xs border border-indigo-100 rounded-lg hover:bg-slate-50 text-slate-400 cursor-pointer"
                        >
                          Back
                        </button>
                      </div>

                      {/* Timeline workspace grid */}
                      <div className="flex-1 overflow-y-auto space-y-6 pr-1 my-2">
                        <div className="grid md:grid-cols-2 gap-5">
                          
                          {/* Left Panel logs */}
                          <div className="space-y-3">
                            <span className="text-[10px] uppercase text-slate-400 font-extrabold block">Safe Transactions</span>
                            <div className="bg-[#faf9ff] border border-indigo-100 p-4 rounded-xl text-[10px] leading-relaxed space-y-3 font-mono">
                              {selectedOrder.history.map((h, hIdx) => (
                                <div key={hIdx} className="border-b border-indigo-50 pb-1.5 last:border-0 last:pb-0">
                                  <span className="text-[#14b8a6] font-bold block pb-0.5">{h.time}</span>
                                  <span className="text-slate-600 block">{h.action}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Right Panel deliverables */}
                          <div className="space-y-3">
                            <span className="text-[10px] uppercase text-slate-400 font-extrabold block">Milestone Delivery Form</span>
                            {selectedOrder.status === 'Completed' ? (
                              <div className="bg-emerald-50/70 border border-emerald-150 p-6 rounded-xl text-center space-y-2">
                                <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                                <h4 className="text-xs font-bold text-slate-800">Review Completed</h4>
                                <p className="text-[10px] text-slate-400 font-light leading-relaxed">Funds are fully verified, released, and routed to your cleared funds drawer.</p>
                              </div>
                            ) : (
                              <div className="bg-white border border-indigo-100 p-4 rounded-xl space-y-3">
                                <label className="block text-[10px] font-bold text-indigo-950">Mock Zip Attachment Name</label>
                                <div className="border border-dashed border-indigo-150 rounded-lg p-3 text-center cursor-pointer hover:border-[#14b8a6] transition">
                                  <UploadCloud className="w-5 h-5 text-teal-500 mx-auto mb-1" />
                                  <span className="text-[10px] font-bold block">Production Bundle</span>
                                  <input 
                                    type="text"
                                    placeholder="filename_v1.zip..."
                                    value={attachedFile}
                                    onChange={(e) => setAttachedFile(e.target.value)}
                                    className="w-full mt-2 p-1.5 bg-slate-50 border border-indigo-50 text-[10px] rounded focus:outline-none"
                                  />
                                </div>
                                <button
                                  onClick={handleMockDeliver}
                                  className="w-full py-2 bg-indigo-600 hover:bg-[#14b8a6] hover:text-[#0d1525] text-white text-xs font-bold rounded-lg transition"
                                >
                                  Submit & Dispatch Funds
                                </button>
                              </div>
                            )}
                          </div>

                        </div>

                        {/* Direct Messenger inside Workspace modal */}
                        <div className="border-t border-indigo-50 pt-4 space-y-3">
                          <span className="text-[10px] uppercase text-slate-400 font-extrabold block">Secure Direct Messenger Room</span>
                          <div className="bg-slate-50 border border-indigo-100 p-3 rounded-xl h-24 overflow-y-auto space-y-2">
                            <p className="text-[11px] leading-relaxed bg-white p-2 rounded-lg border border-slate-100">
                              <span className="font-bold text-indigo-900 block pb-0.5">ScaleUp Core</span>
                              Our dev engineers are online and ready to review technical integration logs. Send zip files.
                            </p>
                            {selectedOrder.history.filter(log => log.action.startsWith('Freelancer message:')).map((msg, mIdx) => (
                              <p key={mIdx} className="text-[11px] leading-relaxed bg-teal-50/60 p-2 rounded-lg border border-teal-100 text-right ml-auto max-w-[85%]">
                                <span className="font-bold text-teal-800 block pb-0.5">You (Freelancer)</span>
                                {msg.action.replace('Freelancer message: "', '').replace('"', '')}
                              </p>
                            ))}
                          </div>
                          {selectedOrder.status !== 'Completed' && (
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={workspaceComment}
                                onChange={(e) => setWorkspaceComment(e.target.value)}
                                placeholder="Message client directly regarding this milestone..."
                                className="flex-1 bg-slate-50 border border-indigo-50 rounded-xl px-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500"
                              />
                              <button 
                                onClick={handleSendMessage}
                                className="p-2 bg-[#0d1525] text-white rounded-xl hover:bg-indigo-950 transition"
                              >
                                <Send className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>

                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>

            </motion.div>
          )}

          {/* ==================== 4. NETWORK VIEW ==================== */}
          {activeTab === 'network' && (
            <motion.div
              key="network"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 border-b border-indigo-50 gap-4">
                <div className="space-y-1">
                  <h2 className="text-2xl font-serif font-extrabold text-indigo-950">Specialist Talent Network</h2>
                  <p className="text-xs text-slate-400 font-light">Collaborate, refer high-volume contracts, or construct multi-disciplinary guilds.</p>
                </div>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={networkSearch}
                    onChange={(e) => setNetworkSearch(e.target.value)}
                    placeholder="Search specialists..."
                    className="pl-9 pr-4 py-2 border border-indigo-100 rounded-xl text-xs font-medium focus:outline-none w-52 placeholder:opacity-60"
                  />
                </div>
              </div>

              {/* Connections directory list */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {connections
                  .filter(c => c.name.toLowerCase().includes(networkSearch.toLowerCase()) || c.role.toLowerCase().includes(networkSearch.toLowerCase()))
                  .map((person) => (
                    <div key={person.id} className="border border-indigo-50 p-5 rounded-2xl text-center bg-white hover:shadow-sm transition-all space-y-4 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="relative w-16 h-16 mx-auto">
                          <img src={person.avatar} alt={person.name} className="w-16 h-16 rounded-full mx-auto object-cover border border-slate-150" />
                          <span className={`absolute bottom-0 right-1 w-3.5 h-3.5 rounded-full border-2 border-white ${person.status === 'Online' ? 'bg-emerald-500' : 'bg-slate-405 bg-slate-450'}`} title={person.status}></span>
                        </div>

                        <div>
                          <h4 className="text-sm font-bold text-indigo-950 leading-tight">{person.name}</h4>
                          <span className="text-[10px] text-slate-400 font-medium block">{person.role}</span>
                        </div>

                        <div className="flex justify-center items-center gap-2 text-[10px] text-slate-500">
                          <span>{person.rate}</span>
                          <span>•</span>
                          <span className="flex items-center gap-0.5">{person.score} <Star className="w-3 h-3 text-amber-500 fill-current" /></span>
                        </div>
                      </div>

                      <div className="flex gap-2 pt-2 border-t border-indigo-50/40">
                        <button
                          onClick={() => {
                            if (person.id === 't-1' || person.id === 't-2') {
                              setSelectedChat(person.id === 't-1' ? 'sarah' : 'sarah'); // route dynamically
                            } else {
                              setSelectedChat('sarah');
                            }
                            setActiveTab('messages');
                          }}
                          className="flex-1 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-[10px] rounded"
                        >
                          Message
                        </button>
                        <button
                          onClick={() => {
                            setConnections(prev => prev.map(p => p.id === person.id ? { ...p, connected: !p.connected } : p));
                            setLocalSuccessMessage(person.connected ? `Removed association with ${person.name}` : `Connection invite requested for ${person.name}!`);
                            setTimeout(() => setLocalSuccessMessage(''), 3000);
                          }}
                          className={`flex-1 py-1.5 font-extrabold text-[10px] rounded ${person.connected ? 'bg-teal-50 text-[#14b8a6]' : 'bg-[#0d1525] text-white hover:bg-indigo-950'}`}
                        >
                          {person.connected ? 'Connected' : 'Connect'}
                        </button>
                      </div>
                    </div>
                  ))
                }
              </div>
            </motion.div>
          )}

          {/* ==================== 5. MESSAGES VIEW ==================== */}
          {activeTab === 'messages' && (
            <motion.div
              key="messages"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="grid lg:grid-cols-12 gap-6 min-h-[60vh]"
            >
              {/* Left Inbox List */}
              <div className="lg:col-span-4 border-r border-indigo-50/85 pr-4 space-y-4">
                <span className="text-[10px] uppercase text-slate-400 font-extrabold block">Secure Direct Inbox</span>
                <div className="space-y-2">
                  {Object.entries(chats).map(([key, chat]) => {
                    const isSelected = selectedChat === key;
                    const lastMsg = chat.messages[chat.messages.length - 1];
                    return (
                      <button
                        key={key}
                        onClick={() => setSelectedChat(key)}
                        className={`w-full text-left p-3.5 rounded-xl flex items-center gap-3 transition-colors ${isSelected ? 'bg-indigo-50 border border-indigo-100/40 text-indigo-950' : 'hover:bg-slate-50 text-slate-600'}`}
                      >
                        <img src={chat.avatar} alt={chat.name} className="w-9 h-9 rounded-full object-cover shrink-0" />
                        <div className="overflow-hidden w-full">
                          <h4 className="text-xs font-bold truncate leading-tight">{chat.name}</h4>
                          <p className="text-[10px] text-slate-400 truncate mt-0.5">{chat.role}</p>
                          <p className="text-[10px] text-slate-450 italic truncate mt-1">"{lastMsg?.text}"</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right Chat Panel */}
              <div className="lg:col-span-8 flex flex-col justify-between h-[60vh] max-h-[65vh] bg-[#fbfbfe]/30 rounded-2xl p-4 border border-indigo-50/50">
                <div className="flex items-center gap-3 pb-3 border-b border-indigo-50 mb-3 shrink-0">
                  <img src={chats[selectedChat].avatar} alt={chats[selectedChat].name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <h4 className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                      {chats[selectedChat].name}
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block"></span>
                    </h4>
                    <span className="text-[10px] text-slate-400 font-light">{chats[selectedChat].role}</span>
                  </div>
                </div>

                {/* Messages stream */}
                <div className="flex-1 overflow-y-auto space-y-3 px-2">
                  {chats[selectedChat].messages.map((msg, idx) => {
                    const isUser = msg.sender === 'user';
                    return (
                      <div key={idx} className={`max-w-[80%] text-xs leading-relaxed p-3 rounded-2xl shadow-sm border ${isUser ? 'bg-[#0d1525] text-slate-100 border-indigo-950 ml-auto text-right' : 'bg-white text-slate-700 border-indigo-50'}`}>
                        <span className="text-[8px] font-bold text-slate-400 block mb-0.5 font-mono">{isUser ? 'You' : chats[selectedChat].name} • {msg.time}</span>
                        <p>{msg.text}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Input chat sending area */}
                <form onSubmit={handleSendChatMessage} className="flex gap-2 pt-3 border-t border-indigo-50 mb-1 mt-4 shrink-0">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder={`Type message to ${chats[selectedChat].name}...`}
                    className="flex-1 bg-white border border-indigo-100 px-4 py-2.5 rounded-xl text-xs font-medium focus:outline-none focus:ring-1 focus:ring-[#14b8a6]"
                  />
                  <button
                    type="submit"
                    className="p-2.5 bg-[#0d1525] text-white hover:bg-[#14b8a6] hover:text-[#0d1525] rounded-xl transition"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {/* ==================== 6. NOTIFICATIONS VIEW ==================== */}
          {activeTab === 'notifications' && (
            <motion.div
              key="notifications"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex justify-between items-center pb-4 border-b border-indigo-50">
                <div className="space-y-1">
                  <h2 className="text-2xl font-serif font-extrabold text-indigo-950">Push Alerts Log</h2>
                  <p className="text-xs text-slate-400 font-light">Real-time smart contract activities, pre-vetting achievements, and proposal updates.</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
                      setLocalSuccessMessage("All alerts set to read.");
                      setTimeout(() => setLocalSuccessMessage(''), 2500);
                    }}
                    className="text-xs text-indigo-600 hover:text-indigo-805 hover:underline"
                  >
                    Mark all read
                  </button>
                  <span className="text-slate-200">|</span>
                  <button
                    onClick={() => {
                      setNotifications([]);
                      setLocalSuccessMessage("Cleared notifications queue.");
                      setTimeout(() => setLocalSuccessMessage(''), 2500);
                    }}
                    className="text-xs text-rose-500 hover:text-rose-700 hover:underline"
                  >
                    Clear All
                  </button>
                </div>
              </div>

              {notifications.length === 0 ? (
                <div className="py-12 text-center bg-slate-50 border border-dashed border-indigo-100 rounded-2xl text-slate-400 text-xs">
                  No active notifications available inside Sandbox.
                </div>
              ) : (
                <div className="space-y-3">
                  {notifications.map((notif) => (
                    <div 
                      key={notif.id} 
                      className={`p-4 border border-indigo-50/60 rounded-xl flex items-center justify-between gap-4 transition-all ${notif.unread ? 'bg-indigo-50/40 border-l-4 border-l-[#14b8a6]' : 'bg-white'}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></div>
                        <span className="text-xs text-slate-700 font-medium">{notif.text}</span>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-[10px] text-slate-400">{notif.time}</span>
                        <button
                          onClick={() => {
                            setNotifications(prev => prev.filter(n => n.id !== notif.id));
                          }}
                          className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-rose-500"
                        >
                          <Trash className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* ==================== 7. COMPANIES VIEW ==================== */}
          {activeTab === 'companies' && (
            <motion.div
              key="companies"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="space-y-1 pb-4 border-b border-indigo-50">
                <h2 className="text-2xl font-serif font-extrabold text-indigo-950">Enterprise Clients</h2>
                <p className="text-xs text-slate-400 font-light">Explore elite companies with active verified hire allocations.</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                {topCompanies.map((comp, idx) => (
                  <div key={idx} className="border border-indigo-50 p-6 rounded-2xl bg-white space-y-4 hover:shadow-sm transition-all flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-50 text-xl border border-indigo-100 flex items-center justify-center">
                          {comp.logo}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-indigo-950 flex items-center gap-1.5">
                            {comp.name}
                            {comp.verified && <span className="text-[9px] font-mono uppercase bg-emerald-50 text-emerald-800 border border-emerald-100 px-1.5 rounded">Vetted</span>}
                          </h4>
                          <span className="text-[10px] text-slate-400 font-medium block">{comp.field} • Employee size: {comp.size}</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-505 text-slate-500 font-light leading-relaxed">
                        Top corporate client holding secure escrow bonds and pre-vetted contracts. Offers custom team multipliers and tech bonus awards.
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-indigo-50/40 text-[10.5px]">
                      <span className="text-slate-400">Budget standard: <strong>{comp.budget}</strong></span>
                      <button 
                        onClick={() => {
                          setJobFilter('All');
                          setJobSearch(comp.name);
                          setActiveTab('jobs');
                        }}
                        className="text-xs text-indigo-600 hover:text-indigo-800 hover:underline font-bold flex items-center gap-1"
                      >
                        {comp.activeJobs} Open Jobs <ChevronRight className="w-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ==================== 8. STARTUPS VIEW ==================== */}
          {activeTab === 'startups' && (
            <motion.div
              key="startups"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="space-y-1 pb-4 border-b border-indigo-50">
                <h2 className="text-2xl font-serif font-extrabold text-indigo-950">Venture Capital Startups</h2>
                <p className="text-xs text-slate-400 font-light">Connect with seed-funded teams seeking lightning-fast engineering contributions.</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                {seedStartups.map((start, idx) => (
                  <div key={idx} className="border border-indigo-50 p-6 rounded-2xl bg-[#faf9ff]/50 space-y-4 hover:shadow-sm transition-all flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{start.logo}</span>
                          <div>
                            <h4 className="text-sm font-extrabold text-indigo-950">{start.name}</h4>
                            <span className="text-[10px] text-[#14b8a6] font-extrabold block">{start.funding}</span>
                          </div>
                        </div>
                        <span className="text-[9px] bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded border border-indigo-100">Hot Venture</span>
                      </div>

                      <div className="text-xs text-slate-500 font-light space-y-1 leading-relaxed">
                        <p>Stack: <code className="bg-slate-100 text-[10.5px] font-mono px-1 py-0.5 rounded text-indigo-700">{start.tech}</code></p>
                        <p>Domain focus: <strong>{start.stack}</strong> • Founding Team: {start.team}</p>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-3 border-t border-indigo-50/40">
                      <span className="text-[10px] text-slate-400 font-light">Rapid equity + Cash packages</span>
                      <button 
                        onClick={() => {
                          setLocalSuccessMessage(`Venture pitch document submitted to ${start.name}! Vetting under review.`);
                          setTimeout(() => setLocalSuccessMessage(''), 3000);
                        }}
                        className="px-3.5 py-1.5 bg-[#0d1525] hover:bg-[#14b8a6] hover:text-[#0d1525] text-white transition text-[10px] font-bold rounded-lg cursor-pointer"
                      >
                        Pitch Solution
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* ==================== 9. ANALYTICS VIEW ==================== */}
          {activeTab === 'analytics' && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-4 border-b border-indigo-50 gap-4">
                <div className="space-y-1">
                  <h2 className="text-2xl font-serif font-extrabold text-indigo-950">Artisan Metrics Dashboard</h2>
                  <p className="text-xs text-slate-400 font-light">Real charts showing task completed averages, weekly hours logged, and cash inflows.</p>
                </div>
                <select
                  value={incomeYear}
                  onChange={(e) => setIncomeYear(e.target.value)}
                  className="bg-white border border-indigo-100 rounded-xl px-2.5 py-1.5 text-xs font-semibold focus:outline-none text-slate-600 shadow-sm"
                >
                  <option value="2026">Fiscal Year 2026</option>
                  <option value="2025">Fiscal Year 2025</option>
                </select>
              </div>

              {/* Dynamic responsive graphics */}
              <div className="grid md:grid-cols-2 gap-6">
                
                {/* Visual Bar Chart */}
                <div className="bg-[#faf9ff] border border-indigo-150 p-6 rounded-2xl">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-4">Milestone Task Delivery Index</span>
                  <div className="flex h-32 items-end justify-between px-2 pt-2">
                    {[38, 55, 45, 90, 60, 80, 70].map((val, idx) => {
                      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
                      return (
                        <div key={idx} className="flex flex-col items-center flex-1">
                          <div className="w-5 bg-indigo-500/10 rounded-t-sm h-28 flex items-end justify-center relative group cursor-pointer">
                            <div className="w-full bg-[#0d1525] hover:bg-[#14b8a6] rounded-t-sm transition-all duration-300" style={{ height: `${val}%` }}></div>
                            <div className="absolute -top-6 bg-slate-900 text-white text-[9px] font-semibold py-0.5 px-1.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                              {val}%
                            </div>
                          </div>
                          <span className="text-[9px] font-bold text-slate-400 mt-2 block">{days[idx]}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Earnings Line Curve Spark mockup */}
                <div className="bg-white border border-indigo-50 p-6 rounded-2xl flex flex-col justify-between shadow-sm">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Monthly Projected Royalty Cashflow</span>
                    <div className="text-3xl font-extrabold text-[#111827] leading-none mt-2">
                      ${(earnings + 18450).toLocaleString()}
                    </div>
                    <span className="text-[9px] text-[#9ca3af] block mt-0.5">Average yield: $6,450/month</span>
                  </div>

                  {/* Spark line Curve shape path */}
                  <svg className="w-full h-16 text-[#14b8a6] mt-4" viewBox="0 0 100 30" preserveAspectRatio="none">
                    <path d="M0,28 C15,18 30,29 45,12 C60,4 75,22 100,5 L100,30 L0,30 Z" fill="rgba(20, 184, 166, 0.08)"></path>
                    <path d="M0,28 C15,18 30,29 45,12 C60,4 75,22 100,5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"></path>
                  </svg>
                </div>
              </div>

              {/* Progress metrics sliders */}
              <div className="bg-[#faf9ff]/40 border border-indigo-100/60 p-5 rounded-2xl space-y-4">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-[10px] uppercase text-indigo-700 font-extrabold block">Capacity Meter</span>
                    <span className="text-xs text-slate-500">Regulate preferred weekly hours logged. Current: <strong>{weeklyTarget} hrs</strong></span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={weeklyTarget}
                    onChange={(e) => setWeeklyTarget(parseInt(e.target.value))}
                    className="w-40 border-indigo-50 cursor-pointer accent-[#14b8a6]"
                  />
                </div>
                <div className="flex gap-4">
                  <div className="flex-1 bg-white border border-indigo-50 p-4 rounded-xl text-center">
                    <span className="text-[9px] text-slate-450 uppercase block">Active bandwidth allocation</span>
                    <span className="text-sm font-bold text-indigo-950 font-mono mt-0.5">{weeklyTarget}% Limit Set</span>
                  </div>
                  <div className="flex-1 bg-white border border-indigo-50 p-4 rounded-xl text-center">
                    <span className="text-[9px] text-slate-450 uppercase block">Vetted Availability index</span>
                    <span className="text-sm font-bold text-emerald-600 tracking-wide mt-0.5">HIGHLY MATCHABLE</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* ==================== 10. PROFILE VIEW ==================== */}
          {activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="space-y-1 pb-4 border-b border-indigo-50">
                <h2 className="text-2xl font-serif font-extrabold text-indigo-950">Artisan Studio Profile Settings</h2>
                <p className="text-xs text-slate-400 font-light">Fine-tune your public credentials and upload current CV files directly to the platform.</p>
              </div>

              {/* Split Form */}
              <div className="grid lg:grid-cols-12 gap-8">
                
                {/* Editing values, fields */}
                <div className="lg:col-span-8 space-y-6">
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Display Name</label>
                      <input
                        type="text"
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="w-full bg-slate-50 border border-indigo-100 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#14b8a6]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Hourly Design Fee ($ USD)</label>
                      <input
                        type="number"
                        min="10"
                        max="500"
                        value={profileRate}
                        onChange={(e) => setProfileRate(e.target.value)}
                        className="w-full bg-slate-50 border border-indigo-100 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#14b8a6]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Core Professional Title</label>
                    <input
                      type="text"
                      value={profileTitle}
                      onChange={(e) => setProfileTitle(e.target.value)}
                      className="w-full bg-slate-50 border border-indigo-100 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#14b8a6]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Vetted Portfolio Bio Summary</label>
                    <textarea
                      rows="3"
                      value={profileBio}
                      onChange={(e) => setProfileBio(e.target.value)}
                      className="w-full bg-slate-50 border border-indigo-100 rounded-xl p-4 text-xs font-light focus:outline-none focus:ring-1 focus:ring-[#14b8a6] leading-relaxed"
                    />
                  </div>

                  {/* Skills tags add option */}
                  <div className="space-y-3">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Configure Skill Chips</label>
                    <div className="flex flex-wrap gap-2">
                      {profileSkills.map((sk) => (
                        <span key={sk} className="text-xs bg-indigo-50 text-indigo-805 text-indigo-800 border border-indigo-100 px-3 py-1 rounded-full flex items-center gap-1.5 font-semibold">
                          {sk}
                          <button onClick={() => handleRemoveSkill(sk)} className="text-indigo-400 hover:text-indigo-700 text-xs font-bold cursor-pointer">×</button>
                        </span>
                      ))}
                    </div>
                    <form onSubmit={handleAddSkill} className="flex gap-2.5">
                      <input
                        type="text"
                        placeholder="e.g. Docker, Rust, Solidity..."
                        value={newSkillText}
                        onChange={(e) => setNewSkillText(e.target.value)}
                        className="flex-1 bg-slate-50 border border-indigo-100 rounded-xl px-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-[#14b8a6]"
                      />
                      <button type="submit" className="px-4 py-2 bg-[#0d1525] text-white text-xs font-bold rounded-xl hover:bg-indigo-950 transition">
                        Add skill
                      </button>
                    </form>
                  </div>
                </div>

                {/* Resume/Visual Assets panel */}
                <div className="lg:col-span-4 space-y-6">
                  
                  <div className="bg-slate-50 border border-indigo-100 p-6 rounded-2xl text-center space-y-4">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Felix" className="w-20 h-20 rounded-full mx-auto border-2 border-[#14b8a6] object-cover bg-white" />
                    <div>
                      <h4 className="text-sm font-extrabold text-indigo-950 leading-tight">{profileName}</h4>
                      <p className="text-[11px] text-slate-400 mt-1">{profileTitle}</p>
                    </div>
                    <span className="inline-block text-[10px] bg-emerald-50 text-emerald-800 border border-emerald-100 px-3 py-1 rounded-full font-bold">
                      ${profileRate}/hr Flat Rate
                    </span>
                  </div>

                  {/* Drag and Drop Resume Uploader */}
                  <div className="bg-white border border-indigo-50 p-5 rounded-2xl space-y-3.5 shadow-sm">
                    <span className="text-[10px] uppercase text-slate-400 font-extrabold block">Curriculum Vitae Upload</span>
                    <div className="border border-dashed border-indigo-150 hover:border-[#14b8a6] rounded-xl p-4 text-center cursor-pointer transition relative">
                      <input 
                        type="file" 
                        accept=".pdf,.doc,.docx,.txt"
                        onChange={simulateResumeUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <UploadCloud className="w-6 h-6 text-[#14b8a6] mx-auto mb-1.5" />
                      <span className="text-[11px] font-bold text-indigo-950 block">Upload Resume PDF</span>
                      <span className="text-[9px] text-[#9ca3af] block mt-0.5">Drag-and-drop or select file (Max 15MB)</span>
                    </div>

                    {/* Progress representation */}
                    {resumeFile && (
                      <div className="bg-slate-50 p-3 rounded-lg text-xs space-y-1 border border-indigo-50 font-mono">
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="truncate max-w-[70%] font-bold text-slate-600">{resumeFile}</span>
                          <span className="text-[#14b8a6] font-bold">{uploadPercent}%</span>
                        </div>
                        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-[#14b8a6] h-full transition-all duration-300" style={{ width: `${uploadPercent}%` }}></div>
                        </div>
                        {uploadPercent === 100 && (
                          <span className="text-[9px] text-emerald-600 font-sans font-bold flex items-center gap-1 mt-1 justify-center">
                            <Check className="w-3" /> Resume pre-vetted successfully!
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                </div>

              </div>

              {/* Core save callback triggers */}
              <div className="pt-4 border-t border-indigo-50 flex justify-end">
                <button
                  onClick={() => {
                    setLocalSuccessMessage("Public profile credentials saved successfully in sandbox!");
                    setTimeout(() => setLocalSuccessMessage(''), 3000);
                  }}
                  className="px-6 py-3 bg-[#0d1525] hover:bg-[#14b8a6] hover:text-[#0d1525] text-white text-xs font-bold uppercase tracking-wider rounded-xl transition shadow"
                >
                  Save Profile Settings
                </button>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
};
