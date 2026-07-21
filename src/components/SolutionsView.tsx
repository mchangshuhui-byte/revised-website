import React, { useState, useEffect } from 'react';
import { Solution } from '../types';
import { SOLUTIONS } from '../data';
import { Check, ArrowRight, X, Info, Shield, HelpCircle, MapPin, Globe, ChevronDown, ExternalLink, Sparkles, Zap, CheckCircle2, Search, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SolutionsViewProps {
  setActiveTab: (tab: string) => void;
  setSelectedWorkspaceType?: (type: string) => void;
}

export default function SolutionsView({ setActiveTab, setSelectedWorkspaceType }: SolutionsViewProps) {
  const [selectedSolution, setSelectedSolution] = useState<Solution | null>(null);
  const [superPassModalOpen, setSuperPassModalOpen] = useState(false);
  const [expandedFaqs, setExpandedFaqs] = useState<Record<string, boolean>>({});
  const [searchQueryTable, setSearchQueryTable] = useState('');
  const [capacityFilter, setCapacityFilter] = useState<'All' | 'Solo' | 'Team' | 'Enterprise'>('All');
  const [termFilter, setTermFilter] = useState<'All' | 'Short' | 'Flexible' | 'Long'>('All');

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const solutionParam = params.get('solution');
      if (solutionParam) {
        const found = SOLUTIONS.find(s => s.id === solutionParam);
        if (found) {
          setSelectedSolution(found);
        }
      }
    } catch (e) {
      console.error('Failed to parse solution param on load:', e);
    }
  }, []);

  const handleSetSelectedSolution = (sol: Solution | null) => {
    setSelectedSolution(sol);
    try {
      const url = new URL(window.location.href);
      if (sol) {
        url.searchParams.set('solution', sol.id);
        url.searchParams.set('tab', 'solutions');
      } else {
        url.searchParams.delete('solution');
      }
      window.history.pushState({}, '', url.pathname + url.search);
    } catch (e) {
      console.error('Failed to update solution search param:', e);
    }
  };

  const toggleFaq = (solId: string, idx: number) => {
    const key = `${solId}-${idx}`;
    setExpandedFaqs(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleLearnMore = (sol: Solution) => {
    handleSetSelectedSolution(sol);
  };

  const handleBookRedirect = (workspaceType: string) => {
    if (setSelectedWorkspaceType) {
      setSelectedWorkspaceType(workspaceType);
    }
    setActiveTab('book-tour');
    handleSetSelectedSolution(null);
    setSuperPassModalOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="solutions-view" className="bg-white">
      
      {/* Header Block - Aligned with BrandsView & LocationsView */}
      <section id="solutions-hero" className="max-w-7xl mx-auto px-4 md:px-6 pt-12 pb-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-bold uppercase tracking-widest text-justco-blue mb-2">OUR SERVICE SUITE</p>
          <h2 className="text-2xl md:text-3xl font-bold text-justco-dark mb-3 tracking-tight">
            Flexible Workspace Solutions Built to Scale
          </h2>
          <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
            From enterprise-grade private office suites to agile hot desking, virtual addresses, and tech-equipped event rooms. Seamlessly transition your operations as business conditions evolve.
          </p>
        </div>
      </section>

      {/* Solutions Cards Grid - Compact, Less Wordy */}
      <section id="solutions-grid" className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SOLUTIONS.map((sol) => (
            <article
              id={`solution-card-${sol.id}`}
              key={sol.id}
              className="bg-white rounded-custom overflow-hidden flex flex-col border border-gray-150 transition hover:shadow-md"
            >
              <div className="h-48 overflow-hidden relative group bg-gray-100">
                <img
                  alt={sol.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  src={sol.image}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 right-3 bg-black/60 text-white font-bold text-[10px] py-1 px-2.5 rounded-full backdrop-blur-md border border-white/10 uppercase tracking-wider">
                  {sol.pricing}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-lg font-bold text-justco-dark mb-1.5 tracking-tight">{sol.title}</h3>
                  <p className="text-gray-500 leading-relaxed text-xs">
                    {sol.description}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                    Flexible Terms
                  </span>
                  <button
                    onClick={() => handleLearnMore(sol)}
                    className="inline-flex items-center space-x-1 text-justco-blue hover:text-justco-blue/80 font-bold text-xs uppercase tracking-wider cursor-pointer group"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* SuperPass Row - Compact Access Pass banner */}
        <div
          id="superpass-card"
          className="mt-8 bg-sky-50/50 rounded-custom overflow-hidden flex flex-col md:flex-row border border-sky-150"
        >
          <div className="md:w-2/5 relative min-h-[160px] md:min-h-auto">
            <img
              alt="SuperPass"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida/AP1WRLvlMYy1xMYnMNEnNv425CCBwSCUhVKOwmk9DbPzUSi2swjsSlm_M8x7trDLyHlJn53l90UhrC5KN6q2pAzpRevz6LyR8LcGmGI89eWqGTRG6EEXda3DEZ_WHsCa2jmMuTzSbIU4izesSExwUyaNnYPx_9DY0IabHWtW37gVn08Ur3HOnlQRm3m9diCEN0WkGwyTfLxszoNJLz2NFlci_uwIOIX3Yl6vnhn-cr9QcbtVta5HHN8XXojqfcE"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:w-3/5 p-6 md:p-8 flex flex-col justify-center">
            <span className="text-[8px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-sm uppercase tracking-wider w-max mb-1.5">
              MEMBERSHIP ADD-ON
            </span>
            <h3 className="text-xl font-bold text-justco-dark mb-1 tracking-tight">SuperPass</h3>
            <p className="text-gray-500 text-xs leading-relaxed max-w-xl mb-4">
              Unlock a versatile, credit-based desking pass designed for hybrid teams. Use credits to instantly book workspaces or boardrooms across our entire regional network.
            </p>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSuperPassModalOpen(true)}
                className="bg-justco-blue hover:bg-justco-blue/90 text-white font-bold py-2 px-4 rounded-custom uppercase text-[10px] tracking-wider transition cursor-pointer"
              >
                Inquire Pass
              </button>
              <button
                onClick={() => handleBookRedirect('SuperPass')}
                className="text-justco-dark font-bold text-[10px] tracking-wider uppercase hover:text-justco-blue flex items-center gap-1 cursor-pointer"
              >
                <span>Purchase Tokens</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Side-by-Side Interactive Solution Matrix */}
      <section id="solutions-comparison" className="py-12 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-[10px] font-bold uppercase tracking-widest text-justco-blue bg-sky-50 px-2 py-1 rounded-sm">
              COMPARISON MATRIX
            </span>
            <h3 className="text-xl font-bold text-justco-dark mt-2.5">Side-by-Side Solution Match</h3>
            <p className="text-gray-500 text-xs mt-1.5 leading-relaxed font-medium">
              Filter privacy configurations, seating capacities, and flexible commitment terms dynamically to align with your corporate space requirements.
            </p>
          </div>

          {/* Interactive Filters Panel */}
          <div className="bg-gray-50/50 rounded-custom border border-gray-150 p-5 mb-6 space-y-4 shadow-3xs">
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
              
              {/* Search Inside Table */}
              <div className="relative flex-grow max-w-md">
                <input
                  id="table-search"
                  type="text"
                  placeholder="Search specs, capacity, pricing, terms..."
                  value={searchQueryTable}
                  onChange={(e) => setSearchQueryTable(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-custom text-xs focus:outline-none focus:ring-1 focus:ring-justco-blue focus:border-justco-blue placeholder-gray-400"
                />
                <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-400" />
              </div>

              {/* Reset Filter Button */}
              {(searchQueryTable || capacityFilter !== 'All' || termFilter !== 'All') && (
                <button
                  onClick={() => {
                    setSearchQueryTable('');
                    setCapacityFilter('All');
                    setTermFilter('All');
                  }}
                  className="text-[10px] font-bold text-justco-blue hover:underline uppercase tracking-wider self-end lg:self-center cursor-pointer"
                >
                  Reset Matrix Filters
                </button>
              )}
            </div>

            <div className="flex flex-col md:flex-row gap-4 pt-3.5 border-t border-gray-150/60 text-xs">
              {/* Capacity Range Filter */}
              <div className="space-y-1.5 flex-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Capacity Range:</label>
                <div className="flex flex-wrap gap-1">
                  {(['All', 'Solo', 'Team', 'Enterprise'] as const).map((cap) => {
                    const isActive = capacityFilter === cap;
                    const labelMap = {
                      All: 'All Capacities',
                      Solo: 'Solo (1 Pax)',
                      Team: 'Team (2-15 Pax)',
                      Enterprise: 'Enterprise (15+)'
                    };
                    return (
                      <button
                        key={cap}
                        onClick={() => setCapacityFilter(cap)}
                        className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md transition cursor-pointer ${
                          isActive
                            ? 'bg-justco-blue text-white shadow-3xs'
                            : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100 hover:text-justco-dark'
                        }`}
                      >
                        {labelMap[cap]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Commitment Term Group Filter */}
              <div className="space-y-1.5 flex-1">
                <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Commitment Term:</label>
                <div className="flex flex-wrap gap-1">
                  {(['All', 'Short', 'Flexible', 'Long'] as const).map((t) => {
                    const isActive = termFilter === t;
                    return (
                      <button
                        key={t}
                        onClick={() => setTermFilter(t)}
                        className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md transition cursor-pointer ${
                          isActive
                            ? 'bg-justco-blue text-white shadow-3xs'
                            : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100 hover:text-justco-dark'
                        }`}
                      >
                        {t === 'All' ? 'All' : t === 'Short' ? 'Day/Hour' : t === 'Flexible' ? 'Monthly' : 'Annual+'}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-white rounded-custom border border-gray-150 overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-justco-dark text-white text-[10px] font-bold uppercase tracking-wider">
                    <th className="py-3 px-5">Workspace Solution</th>
                    <th className="py-3 px-5">Privacy Level</th>
                    <th className="py-3 px-5">Commitment Term</th>
                    <th className="py-3 px-5">Capacity Range</th>
                    <th className="py-3 px-5">Billing Setup</th>
                    <th className="py-3 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs">
                  {(() => {
                    const tableSolutions = [
                      {
                        id: 'private-offices',
                        name: 'Private Offices',
                        sub: 'Soundproof Glass Suites',
                        privacy: 'Maximum (Keycard lock)',
                        privacyGroup: 'High',
                        term: '1 month to multi-year',
                        termGroup: 'Flexible',
                        capacity: '1 to 500+ seats',
                        capacityGroups: ['Solo', 'Team', 'Enterprise'],
                        billing: 'Monthly invoice',
                        specsActionId: 'private-offices',
                        bookLabel: 'Private Offices',
                        privacyBadgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-100 border'
                      },
                      {
                        id: 'coworking',
                        name: 'Coworking & Desks',
                        sub: 'Hot Desk & Dedicated Pass',
                        privacy: 'Shared (Communal)',
                        privacyGroup: 'Shared',
                        term: 'Day-pass / month-to-month',
                        termGroup: 'Short', // also fits flexible
                        capacity: 'Individual or small teams',
                        capacityGroups: ['Solo', 'Team'],
                        billing: 'Auto-recurring / Prepaid',
                        specsActionId: 'coworking',
                        bookLabel: 'Coworking',
                        privacyBadgeClass: 'bg-amber-50 text-amber-700 border-amber-100 border'
                      },
                      {
                        id: 'meeting-rooms',
                        name: 'Meeting & Event Spaces',
                        sub: 'Collaborative boardrooms',
                        privacy: 'Medium Privacy',
                        privacyGroup: 'Medium',
                        term: 'By the hour / half-day',
                        termGroup: 'Short',
                        capacity: '4 to 120+ seats',
                        capacityGroups: ['Team', 'Enterprise'],
                        billing: 'Hourly charge rate',
                        specsActionId: 'meeting-rooms',
                        bookLabel: 'Meeting Rooms & Event Spaces',
                        privacyBadgeClass: 'bg-gray-100 text-gray-600 border-gray-200 border'
                      },
                      {
                        id: 'virtual-offices',
                        name: 'Virtual Offices',
                        sub: 'Business Address Only',
                        privacy: 'Remote Presence',
                        privacyGroup: 'Remote',
                        term: '12 to 24 Months',
                        termGroup: 'Long',
                        capacity: 'Unlimited team members',
                        capacityGroups: ['Solo', 'Team', 'Enterprise'],
                        billing: 'Annual recurring',
                        specsActionId: 'virtual-offices',
                        bookLabel: 'Virtual Offices',
                        privacyBadgeClass: 'bg-neutral-50 text-neutral-500 border-neutral-200 border'
                      }
                    ];

                    const filtered = tableSolutions.filter((sol) => {
                      const matchesSearch = 
                        sol.name.toLowerCase().includes(searchQueryTable.toLowerCase()) ||
                        sol.sub.toLowerCase().includes(searchQueryTable.toLowerCase()) ||
                        sol.capacity.toLowerCase().includes(searchQueryTable.toLowerCase()) ||
                        sol.privacy.toLowerCase().includes(searchQueryTable.toLowerCase()) ||
                        sol.term.toLowerCase().includes(searchQueryTable.toLowerCase());

                      const matchesCapacity = capacityFilter === 'All' || sol.capacityGroups.includes(capacityFilter);
                      
                      let matchesTerm = termFilter === 'All';
                      if (termFilter === 'Short') {
                        matchesTerm = sol.termGroup === 'Short';
                      } else if (termFilter === 'Flexible') {
                        matchesTerm = sol.termGroup === 'Flexible' || sol.id === 'coworking';
                      } else if (termFilter === 'Long') {
                        matchesTerm = sol.termGroup === 'Long' || sol.id === 'private-offices';
                      }

                      return matchesSearch && matchesCapacity && matchesTerm;
                    });

                    if (filtered.length > 0) {
                      return filtered.map((sol) => (
                        <tr key={sol.id} className="hover:bg-gray-50/50 transition">
                          <td className="py-4 px-5">
                            <div className="flex flex-col">
                              <span className="font-bold text-justco-dark">{sol.name}</span>
                              <span className="text-[9px] text-justco-blue font-bold uppercase tracking-wider">{sol.sub}</span>
                            </div>
                          </td>
                          <td className="py-4 px-5">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${sol.privacyBadgeClass}`}>
                              {sol.privacy}
                            </span>
                          </td>
                          <td className="py-4 px-5 text-gray-500 font-medium">{sol.term}</td>
                          <td className="py-4 px-5 text-gray-700 font-semibold">{sol.capacity}</td>
                          <td className="py-4 px-5 text-gray-500">{sol.billing}</td>
                          <td className="py-4 px-5 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => {
                                  const found = SOLUTIONS.find(s => s.id === sol.specsActionId);
                                  if (found) handleLearnMore(found);
                                }}
                                className="border border-gray-200 hover:bg-gray-50 text-gray-500 font-bold py-1 px-2.5 rounded-custom text-[10px] uppercase tracking-wider transition cursor-pointer bg-white"
                              >
                                Specs
                              </button>
                              <button
                                onClick={() => handleBookRedirect(sol.bookLabel)}
                                className="bg-justco-blue hover:bg-justco-blue/90 text-white font-bold py-1 px-3 rounded-custom text-[10px] uppercase tracking-wider transition cursor-pointer"
                              >
                                Book
                              </button>
                            </div>
                          </td>
                        </tr>
                      ));
                    } else {
                      return (
                        <tr>
                          <td colSpan={6} className="py-10 text-center text-gray-400">
                            <SlidersHorizontal className="w-6 h-6 text-gray-300 mx-auto mb-2" />
                            <p className="font-semibold text-xs text-justco-dark">No workspace options match your filter selections</p>
                            <p className="text-[11px] text-gray-400 mt-0.5">Try searching for something else or resetting filters.</p>
                          </td>
                        </tr>
                      );
                    }
                  })()}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Streamlined Bento-style "Why JustCo?" Value Pillars */}
      <section id="why-justco" className="py-12 bg-gray-50 border-t border-gray-150">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-xl font-bold text-justco-dark text-center mb-8 tracking-tight">The JustCo Advantage</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-5 rounded-custom border border-gray-150 shadow-2xs space-y-2">
              <div className="w-10 h-10 flex items-center justify-center bg-sky-50 rounded-full text-justco-blue">
                <Globe className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-justco-dark">Grade-A CBD Towers</h4>
              <p className="text-gray-400 text-[11px] leading-relaxed">
                Establish a premium address in landmark towers located across key business centers in APAC.
              </p>
            </div>

            <div className="bg-white p-5 rounded-custom border border-gray-150 shadow-2xs space-y-2">
              <div className="w-10 h-10 flex items-center justify-center bg-sky-50 rounded-full text-justco-blue">
                <Shield className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-justco-dark">Dynamic Scalability</h4>
              <p className="text-gray-400 text-[11px] leading-relaxed">
                Upsize or adjust your seating allocations effortlessly as your regional operations scale.
              </p>
            </div>

            <div className="bg-white p-5 rounded-custom border border-gray-150 shadow-2xs space-y-2">
              <div className="w-10 h-10 flex items-center justify-center bg-sky-50 rounded-full text-justco-blue">
                <Info className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-justco-dark">Turn-Key Readiness</h4>
              <p className="text-gray-400 text-[11px] leading-relaxed">
                Fully serviced offices equipped with enterprise security, on-site reception, and gourmet pantries.
              </p>
            </div>

            <div className="bg-white p-5 rounded-custom border border-gray-150 shadow-2xs space-y-2">
              <div className="w-10 h-10 flex items-center justify-center bg-sky-50 rounded-full text-justco-blue">
                <Check className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-justco-dark">Active Community</h4>
              <p className="text-gray-400 text-[11px] leading-relaxed">
                Benefit from professional networking events, business masterclasses, and corporate partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Details Side Drawer (Panel) - Remains rich but highly responsive */}
      <AnimatePresence>
        {selectedSolution && (
          <div
            id="solution-drawer-backdrop"
            className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs"
            onClick={() => handleSetSelectedSolution(null)}
          >
            <motion.div
              id="solution-drawer-container"
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white w-full max-w-md h-full overflow-y-auto flex flex-col shadow-2xl relative border-l border-gray-150"
            >
              {/* Sticky top actions bar */}
              <div className="sticky top-0 bg-white/95 backdrop-blur-md z-10 px-5 py-3 border-b border-gray-100 flex items-center justify-between">
                <button
                  onClick={() => handleSetSelectedSolution(null)}
                  className="inline-flex items-center gap-1 text-gray-400 hover:text-justco-blue font-bold text-[10px] uppercase tracking-wider transition cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Close Specifications</span>
                </button>

                <a
                  href={`?tab=solutions&solution=${selectedSolution.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-justco-blue hover:text-justco-blue/80 font-bold text-[10px] uppercase tracking-wider transition"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>Open Tab</span>
                </a>
              </div>

              {/* Cover Image */}
              <div className="relative h-44 w-full flex-shrink-0 bg-gray-100">
                <img
                  alt={selectedSolution.title}
                  className="w-full h-full object-cover"
                  src={selectedSolution.image}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-3 left-4 bg-justco-blue text-white text-[9px] font-bold px-2.5 py-1 rounded-sm uppercase tracking-wider">
                  {selectedSolution.pricing}
                </div>
              </div>

              {/* Main scrollable body */}
              <div className="p-6 flex-grow">
                <h3 className="text-lg font-bold text-justco-dark mb-0.5 tracking-tight">
                  {selectedSolution.title}
                </h3>
                <p className="text-justco-blue text-[10px] font-bold mb-4 uppercase tracking-wide">
                  {selectedSolution.tagline}
                </p>
                <p className="text-gray-500 text-xs leading-relaxed mb-6">
                  {selectedSolution.description}
                </p>

                <h4 className="text-[10px] font-bold text-justco-dark tracking-widest uppercase mb-3 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>What is included in this package:</span>
                </h4>
                <ul className="space-y-2 mb-6">
                  {selectedSolution.features.map((feat, index) => (
                    <li key={index} className="flex items-start space-x-2 text-xs text-gray-600">
                      <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* FAQ Accordion Section inside drawer */}
                {selectedSolution.faqs && selectedSolution.faqs.length > 0 && (
                  <div className="border-t border-gray-100 pt-5 mt-5 mb-6">
                    <h4 className="text-[10px] font-bold text-justco-dark tracking-widest uppercase mb-3 flex items-center gap-1.5">
                      <HelpCircle className="w-3.5 h-3.5 text-justco-blue" />
                      <span>Decision-Critical FAQs</span>
                    </h4>
                    <div className="space-y-2">
                      {selectedSolution.faqs.map((faq, fIdx) => {
                        const isOpen = !!expandedFaqs[`modal-${selectedSolution.id}-${fIdx}`];
                        return (
                          <div
                            key={fIdx}
                            className={`border rounded-lg overflow-hidden transition-all duration-200 ${
                              isOpen
                                ? 'bg-sky-50/20 border-justco-blue/30 shadow-2xs'
                                : 'bg-gray-50/60 hover:bg-gray-50 border-gray-100 hover:border-gray-200'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => toggleFaq(`modal-${selectedSolution.id}`, fIdx)}
                              className="w-full text-left p-2.5 flex items-center justify-between gap-2.5 text-xs font-bold text-justco-dark transition-colors cursor-pointer select-none"
                            >
                              <span className={isOpen ? 'text-justco-blue' : 'text-justco-dark'}>
                                {faq.question}
                              </span>
                              <ChevronDown
                                className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-200 ${
                                  isOpen ? 'rotate-180 text-justco-blue' : ''
                                }`}
                              />
                            </button>
                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.15, ease: 'easeInOut' }}
                                  className="overflow-hidden"
                                >
                                  <div className="px-2.5 pb-2.5 pt-0.5 text-xs text-gray-500 leading-relaxed border-t border-gray-50 bg-white/50">
                                    {faq.answer}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Footer Action items inside drawer */}
                <div className="flex items-center gap-3 pt-5 border-t border-gray-150">
                  <button
                    onClick={() => handleBookRedirect(selectedSolution.title)}
                    className="flex-1 bg-justco-blue hover:bg-justco-blue/95 text-white font-bold py-2.5 px-4 rounded-custom uppercase text-[10px] tracking-wider transition text-center cursor-pointer shadow-xs"
                  >
                    Book A Tour Now
                  </button>
                  <button
                    onClick={() => handleSetSelectedSolution(null)}
                    className="flex-1 border border-gray-200 hover:bg-gray-50 text-gray-500 font-bold py-2.5 px-4 rounded-custom uppercase text-[10px] tracking-wider transition text-center cursor-pointer bg-white"
                  >
                    Back to Grid
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SuperPass Add-On Modal */}
      <AnimatePresence>
        {superPassModalOpen && (
          <div
            id="superpass-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
            onClick={() => setSuperPassModalOpen(false)}
          >
            <motion.div
              id="superpass-modal-container"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-custom shadow-2xl max-w-md w-full overflow-hidden border border-gray-150"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-5 bg-gradient-to-br from-sky-50 to-sky-100 relative">
                <button
                  id="close-superpass-modal"
                  onClick={() => setSuperPassModalOpen(false)}
                  className="absolute top-3 right-3 p-1 bg-white/90 hover:bg-white text-gray-500 hover:text-justco-blue rounded-full shadow-2xs cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <span className="bg-[#00a651] text-white text-[8px] font-bold px-2 py-0.5 rounded-sm uppercase tracking-wider">
                  EXCLUSIVE PASS
                </span>
                <h3 className="text-xl font-bold text-justco-dark mt-2 mb-1">JustCo SuperPass</h3>
                <p className="text-gray-500 text-xs leading-relaxed">
                  A versatile corporate mobility setup allowing hybrid workforces to access desking and tech meetings on demand.
                </p>
              </div>

              <div className="p-5">
                <h4 className="text-[10px] font-bold text-justco-dark tracking-widest uppercase mb-3">
                  SuperPass Key Advantages:
                </h4>
                <ul className="space-y-3 mb-6">
                  <li className="flex items-start space-x-2 text-xs text-gray-500">
                    <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <div>
                      <strong className="text-justco-dark">Cross-Border Network:</strong> Use desking facilities seamlessly in Singapore, Japan, or Australia.
                    </div>
                  </li>
                  <li className="flex items-start space-x-2 text-xs text-gray-500">
                    <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <div>
                      <strong className="text-justco-dark">Shared Team Pool:</strong> Manage credits centrally and assign them dynamically to remote employees.
                    </div>
                  </li>
                  <li className="flex items-start space-x-2 text-xs text-gray-500">
                    <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <div>
                      <strong className="text-justco-dark">Flexible Roll-over:</strong> Any unused coworking tokens automatically roll over into the next cycle.
                    </div>
                  </li>
                </ul>

                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => handleBookRedirect('SuperPass')}
                    className="flex-1 bg-justco-blue hover:bg-justco-blue/95 text-white font-bold py-2 px-4 rounded-custom uppercase text-[10px] tracking-wider transition text-center cursor-pointer shadow-xs"
                  >
                    Order Pass
                  </button>
                  <button
                    onClick={() => setSuperPassModalOpen(false)}
                    className="flex-1 border border-gray-200 hover:bg-gray-50 text-gray-500 font-bold py-2 px-4 rounded-custom uppercase text-[10px] tracking-wider transition text-center cursor-pointer bg-white"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
