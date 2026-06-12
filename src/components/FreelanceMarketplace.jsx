import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, Star, Clock, CheckCircle2, User, Sparkles, DollarSign, X } from 'lucide-react';

export const FreelanceMarketplace = ({ gigs, onOrderSuccess, onCreateGigClick }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCheckoutGig, setActiveCheckoutGig] = useState(null);
  const [isOrderPlacing, setIsOrderPlacing] = useState(false);
  const [orderCompleted, setOrderCompleted] = useState(false);

  const categories = ['All', 'Web Development', 'Design', 'AI & Data', 'Marketing', 'Mobile', 'Writing'];

  const filteredGigs = useMemo(() => {
    return gigs.filter(gig => {
      const matchesCategory = selectedCategory === 'All' || gig.category === selectedCategory;
      const matchesSearch = gig.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            gig.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            gig.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [gigs, selectedCategory, searchQuery]);

  const handleOrderPlace = (e) => {
    e.preventDefault();
    setIsOrderPlacing(true);
    setTimeout(() => {
      setIsOrderPlacing(false);
      setOrderCompleted(true);
      setTimeout(() => {
        onOrderSuccess({
          id: `order-${Date.now()}`,
          gigId: activeCheckoutGig.id,
          title: activeCheckoutGig.title,
          category: activeCheckoutGig.category,
          price: activeCheckoutGig.price,
          daysLeft: parseInt(activeCheckoutGig.deliveryInDays) || 10,
          status: 'In Progress',
          client: 'Acme Corp',
          clientAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
          progress: 10,
          history: [
            { time: 'Just now', action: 'Order placed securely and funds held in escrow.' }
          ]
        });
        setActiveCheckoutGig(null);
        setOrderCompleted(false);
      }, 1500);
    }, 1800);
  };

  return (
    <div className="space-y-10">
      {/* Header and Callouts */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pointer-events-auto">
        <div>
          <h1 id="freelance-marketplace-title" className="text-4xl font-sans font-extrabold text-indigo-950 tracking-tight">
            Freelance Marketplace
          </h1>
          <p className="text-slate-500 font-light mt-1">
            Browse premium microservices or offer your own digital skills to the pool.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9ca3af]" />
            <input
              type="text"
              id="marketplace-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services, skills..."
              className="pl-11 pr-5 py-3 bg-white text-indigo-950 border border-indigo-100 rounded-2xl focus:ring-2 focus:ring-indigo-500/20 focus:outline-none transition-all w-64 text-sm font-medium"
            />
          </div>

          <button 
            id="register-service-btn"
            onClick={onCreateGigClick}
            className="px-5 py-3 bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs rounded-xl shadow shadow-violet-500/10 transition-all hover:-translate-y-0.5 uppercase tracking-wider flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Offer Your Service
          </button>
        </div>
      </div>

      {/* Categories Filter pills */}
      <div className="flex gap-2 pb-2 overflow-x-auto no-scrollbar pt-2 border-b border-indigo-50" id="marketplace-category-filter">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              selectedCategory === category
                ? 'bg-[#0d9488] text-white shadow-sm'
                : 'bg-white border border-indigo-50 text-slate-600 hover:text-indigo-950 hover:bg-indigo-50/20'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Gigs List Grid */}
      {filteredGigs.length === 0 ? (
        <div className="bg-white border border-indigo-50 rounded-2xl p-16 text-center space-y-4 max-w-lg mx-auto">
          <ShoppingBag className="w-12 h-12 text-indigo-200 mx-auto" />
          <h3 className="text-lg font-bold text-indigo-950">No services found</h3>
          <p className="text-sm text-slate-400 font-light">
            We couldn't find any listings matching {searchQuery ? `"${searchQuery}"` : selectedCategory}. Try clearing your filters or create the first offering!
          </p>
          <button 
            onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
            className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 font-bold text-xs rounded-lg uppercase tracking-wider transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGigs.map(gig => (
            <motion.div
              key={gig.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5, borderColor: '#4f46e5' }}
              className="bg-white border border-indigo-50 hover:border-indigo-100 rounded-[24px] p-6 shadow-sm hover:shadow-md flex flex-col justify-between transition-all group"
            >
              <div>
                {/* Standard shopping item container */}
                <div className="w-full aspect-square md:aspect-[1.5/1] rounded-[18px] bg-slate-50 border border-slate-100 p-6 flex items-center justify-center mb-5 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#f5f3ff_1px,transparent_1px),linear-gradient(to_bottom,#f5f3ff_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-70"></div>
                  <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center shadow-md shadow-indigo-100 relative z-10 text-indigo-500">
                    <ShoppingBag className="w-7 h-7" />
                  </div>
                </div>

                {/* Info */}
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-[#0d9488]">
                  {gig.category}
                </span>
                
                <h3 className="text-lg font-extrabold text-indigo-950 font-sans mt-1 group-hover:text-indigo-600 transition-colors line-clamp-1">
                  {gig.title}
                </h3>
                
                <div className="text-xs text-slate-500 flex items-center gap-1.5 mt-1.5">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span>by <span className="font-semibold text-slate-700">{gig.author}</span></span>
                </div>

                <p className="text-slate-500 text-xs mt-3 line-clamp-2 leading-relaxed font-light min-h-[36px]">
                  {gig.description}
                </p>
              </div>

              {/* Footer */}
              <div className="mt-6 pt-5 border-t border-indigo-50/60 flex items-center justify-between">
                <div className="space-y-1">
                  {/* Price */}
                  <div className="text-xl font-extrabold text-indigo-950 leading-none">
                    ${parseFloat(gig.price).toLocaleString()}
                  </div>
                  {/* Delivery Info */}
                  <div className="text-[10px] flex items-center gap-1 text-slate-400 font-medium">
                    <Clock className="w-3" />
                    <span>{gig.deliveryInDays} days delivery</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1 text-xs font-bold text-slate-600 bg-slate-50 border border-slate-100 rounded-full px-2.5 py-1">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                    <span>{gig.rating}</span>
                  </div>

                  <button
                    onClick={() => setActiveCheckoutGig(gig)}
                    className="px-4.5 py-2 bg-[#0d9488] hover:bg-[#0f766e] text-white text-xs font-extrabold rounded-lg shadow-sm shadow-emerald-100 transition-colors"
                  >
                    Order
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Checkout Dialog Modal */}
      <AnimatePresence>
        {activeCheckoutGig && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { if(!isOrderPlacing && !orderCompleted) setActiveCheckoutGig(null); }}
              className="absolute inset-0 bg-indigo-950/40 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="relative w-full max-w-lg bg-white rounded-3xl p-8 border border-indigo-50 shadow-2xl z-10 space-y-6 overflow-hidden max-h-[90vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex justify-between items-start pb-4 border-b border-indigo-50">
                <div>
                  <h3 className="text-xl font-extrabold text-indigo-950 font-sans">
                    Complete Your Order
                  </h3>
                  <p className="text-xs text-slate-400 font-light mt-0.5">
                    Safe payment processed securely via AutoHire Escrow.
                  </p>
                </div>
                <button
                  disabled={isOrderPlacing || orderCompleted}
                  onClick={() => setActiveCheckoutGig(null)}
                  className="p-1.5 hover:bg-slate-100 rounded-xl text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {orderCompleted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto shadow-inner animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">Order successfully funded!</h4>
                    <p className="text-sm text-slate-400 font-light mt-1">
                      Escrow is active and Jordan/Lisa has been notified to begin development.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleOrderPlace} className="space-y-6">
                  {/* Gig Summary */}
                  <div className="bg-[#faf9ff] border border-indigo-100/60 p-5 rounded-2xl flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0 border border-indigo-100 text-indigo-600">
                      <ShoppingBag className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-extrabold text-[#0d9488]">
                        {activeCheckoutGig.category}
                      </span>
                      <h4 className="text-sm font-bold text-indigo-950 font-sans">
                        {activeCheckoutGig.title}
                      </h4>
                      <p className="text-xs text-slate-500 font-light leading-relaxed mt-1">
                        Turnaround Delivery: {activeCheckoutGig.deliveryInDays} days • Escrow protected
                      </p>
                    </div>
                  </div>

                  {/* Pricing Breakdown */}
                  <div className="space-y-2.5 text-sm pt-2">
                    <div className="flex justify-between text-slate-600">
                      <span>Service Tier Rate</span>
                      <span className="font-semibold text-slate-800">${parseFloat(activeCheckoutGig.price).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Interactive AI Matching Fee</span>
                      <span className="font-mono text-xs text-emerald-600 uppercase font-bold bg-emerald-50 px-2 py-0.5 rounded">FREE</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>AutoHire Escrow Fee (2%)</span>
                      <span className="font-semibold text-slate-850">${(activeCheckoutGig.price * 0.02).toFixed(2)}</span>
                    </div>
                    <div className="pt-4 border-t border-indigo-50 flex justify-between text-base font-extrabold text-indigo-950 font-sans">
                      <span>Total Invoice</span>
                      <span>${(activeCheckoutGig.price * 1.02).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                    </div>
                  </div>

                  {/* ESCROW WARNING */}
                  <div className="p-4 bg-amber-50/60 border border-amber-100 rounded-xl text-amber-800 text-xs leading-relaxed font-light">
                    🔒 <strong>Funds held in Escrow:</strong> Your money is held in a secure vault. Freelancer only gets paid once you review and accept their finalized deliverables.
                  </div>

                  {/* Payment Form Input Fields */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Escrow Payment Source</label>
                      <select required className="w-full bg-slate-50 border border-indigo-50 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500">
                        <option value="wallet">AutoHire Enterprise Accrual Account ($58,240)</option>
                        <option value="card">Business CC (Ending in •••• 9840)</option>
                        <option value="bank">Capital One Checking (•••• 5022)</option>
                      </select>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4 pt-4 border-t border-indigo-50">
                    <button
                      type="button"
                      disabled={isOrderPlacing}
                      onClick={() => setActiveCheckoutGig(null)}
                      className="flex-1 py-3 border border-indigo-100 text-slate-600 hover:bg-slate-50 transition-colors rounded-xl text-sm font-bold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isOrderPlacing}
                      className="flex-1 py-3 bg-[#0d9488] hover:bg-[#0f766e] text-white transition-colors rounded-xl text-sm font-bold flex items-center justify-center gap-2 shadow"
                    >
                      {isOrderPlacing ? (
                        <>
                          <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>Funding Escrow...</span>
                        </>
                      ) : (
                        <span>Pay & Escrow</span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
