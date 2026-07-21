import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, CheckCircle2, ChevronRight, Info, ShieldCheck, Zap } from 'lucide-react';

export default function UXImprovementsPanel() {
  const [isOpen, setIsOpen] = useState(false);

  const improvements = [
    {
      title: 'Streamlined Key Metrics (KV)',
      desc: 'Removed unnecessary and cluttered key-value data layers to prevent excessive scrolling fatigue, allowing direct focus on prime content.',
      badge: 'Visual Cleanliness',
      color: 'sky'
    },
    {
      title: 'Interactive Side-by-Side Solution Matrix',
      desc: 'Replaced the selective parameter-based "Solution Finder" dropdown with a comprehensive side-by-side specs comparison. Users now recognize features instantly instead of recalling their exact workflow parameters.',
      badge: 'Recognition over Recall',
      color: 'emerald'
    },
    {
      title: 'Purged Redundant Copy',
      desc: 'Removed repeated generic marketing fluff and bloated text, resulting in highly readable, high-impact scannable copy.',
      badge: 'Cognitive Load Reduction',
      color: 'purple'
    },
    {
      title: 'Live Occupancy Indicators',
      desc: 'Included live occupancy and capacity indicators (utilizing red/green/amber micro-badges) to let corporate planners view center density on the fly.',
      badge: 'Real-time Transparency',
      color: 'amber'
    },
    {
      title: 'In-Context Detail Side Sheets',
      desc: 'Implemented integrated detailed specification panels/side sheets for plans and locations, entirely avoiding frustrating page-reload or browser back-button navigation loops.',
      badge: 'Seamless Navigation',
      color: 'rose'
    },
    {
      title: 'Targeted Product-Specific FAQ & Specs',
      desc: 'Transferred broad footer-level general FAQs into targeted, highly specific decision-making FAQs directly embedded inside each solution detail container.',
      badge: 'Context-Aware Help',
      color: 'indigo'
    }
  ];

  return (
    <>
      {/* Floating Toggler Badge on Left Side or Right Side */}
      {/* Positioned on left side to avoid overlapping the chat widget on the right */}
      <div className="fixed left-0 top-1/2 -translate-y-1/2 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-justco-dark to-gray-800 text-white pl-4 pr-3.5 py-3 rounded-r-2xl shadow-xl border-y border-r border-gray-700/50 hover:from-justco-blue hover:to-sky-600 transition-all duration-300 transform hover:translate-x-1 hover:scale-105 active:scale-95 cursor-pointer group"
          title="View UX Redesign Improvements"
        >
          <div className="relative">
            <Sparkles className="w-5 h-5 text-justco-blue group-hover:text-white animate-pulse" />
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>
          <span className="writing-vertical font-bold text-[10px] tracking-wider uppercase hidden md:inline-block">
            UX Redesign Insights
          </span>
          <span className="text-[11px] font-bold tracking-wider uppercase md:hidden">
            Insights
          </span>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-50 backdrop-blur-xs cursor-pointer"
            />

            {/* Sidebar Sheet */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed left-0 top-0 bottom-0 w-full sm:w-[460px] bg-white shadow-2xl z-50 border-r border-gray-150 flex flex-col h-full text-justco-dark"
            >
              {/* Header */}
              <div className="p-5 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="w-9 h-9 bg-justco-blue/10 text-justco-blue rounded-lg flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-justco-blue" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-justco-dark tracking-tight">Redesign & UX Insights</h3>
                    <p className="text-[10px] text-gray-500 font-medium">Core improvements made in this revised version</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 hover:bg-gray-100 rounded-full transition text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-grow overflow-y-auto p-5 space-y-5">
                {/* Intro summary */}
                <div className="bg-sky-50/50 rounded-custom p-4 border border-sky-100/60">
                  <div className="flex gap-2">
                    <Zap className="w-4 h-4 text-justco-blue flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-700 leading-relaxed font-medium">
                      This replica revised the experience to champion **usability over noise**, making it simpler for users to evaluate office spaces and schedule tours quickly.
                    </p>
                  </div>
                </div>

                <div className="space-y-4.5">
                  <h4 className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                    KEY ENHANCEMENTS IMPLEMENTED
                  </h4>

                  <div className="space-y-3.5">
                    {improvements.map((imp, idx) => {
                      // Get custom badge colors
                      let badgeBg = 'bg-blue-50 text-blue-700 border-blue-100';
                      if (imp.color === 'emerald') badgeBg = 'bg-emerald-50 text-emerald-700 border-emerald-100';
                      if (imp.color === 'purple') badgeBg = 'bg-purple-50 text-purple-700 border-purple-100';
                      if (imp.color === 'amber') badgeBg = 'bg-amber-50 text-amber-700 border-amber-100';
                      if (imp.color === 'rose') badgeBg = 'bg-rose-50 text-rose-700 border-rose-100';
                      if (imp.color === 'indigo') badgeBg = 'bg-indigo-50 text-indigo-700 border-indigo-100';

                      return (
                        <div
                          key={idx}
                          className="p-4 rounded-custom border border-gray-100 hover:border-gray-200 bg-white hover:bg-gray-50/25 transition shadow-2xs flex gap-3 group"
                        >
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-bold text-xs text-justco-dark group-hover:text-justco-blue transition">
                                {imp.title}
                              </span>
                              <span className={`text-[9px] font-bold uppercase tracking-wider py-0.5 px-2 rounded-full border ${badgeBg}`}>
                                {imp.badge}
                              </span>
                            </div>
                            <p className="text-gray-500 text-[11px] leading-relaxed">
                              {imp.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Footer CTA */}
              <div className="p-4 border-t border-gray-100 bg-gray-50/50 flex flex-col gap-2">
                <div className="flex items-start gap-2 text-[10px] text-gray-500 leading-relaxed">
                  <Info className="w-3.5 h-3.5 text-justco-blue flex-shrink-0 mt-0.5" />
                  <span>
                    Designed & built to elevate the online space-discovery journey for hybrid teams and enterprises.
                  </span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full mt-1.5 bg-justco-dark text-white hover:bg-justco-blue transition text-xs font-bold py-2.5 rounded-custom uppercase tracking-wider text-center cursor-pointer shadow-sm"
                >
                  Got it, close insights
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
