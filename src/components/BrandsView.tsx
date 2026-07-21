import React, { useState } from 'react';
import { Sparkles, Smile, Star, Building2, ArrowRight, ShieldCheck, Coffee, Users, CheckCircle2, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BrandsViewProps {
  setActiveTab: (tab: string) => void;
}

interface BrandConcept {
  id: string;
  name: string;
  tagline: string;
  shortDesc: string;
  longDesc: string;
  imageUrl: string;
  themeColor: string;
  badgeText: string;
  icon: React.ReactNode;
  bgStyle: string;
  textStyle: string;
  actionText: string;
  actionTab: string;
  metrics: {
    label: string;
    value: number;
    icon: React.ReactNode;
  }[];
  signatureProducts: {
    name: string;
    desc: string;
    specs: string;
  }[];
  amenities: string[];
  keyHighlight: string;
}

export default function BrandsView({ setActiveTab }: BrandsViewProps) {
  const [activeBrandId, setActiveBrandId] = useState<string>('justco');

  const brands: BrandConcept[] = [
    {
      id: 'collective',
      name: 'THE COLLECTIVE',
      tagline: 'ULTRA-LUXE PRIVATE SANCTUARY',
      shortDesc: 'Highly bespoke, luxury workspaces designed for executive leaders and top consultants.',
      longDesc: 'An exclusive haven where elite hospitality meets high discretion. Premium wood accents, acoustic glass, and concierge services deliver a private club atmosphere tailored for high-profile business.',
      imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      themeColor: '#f59e0b', // Amber
      badgeText: 'Ultra-Luxe Elite',
      icon: <Star className="w-5 h-5 text-amber-500" />,
      bgStyle: 'bg-[#171717] text-white border-neutral-800 hover:border-amber-500/30',
      textStyle: 'text-amber-500',
      actionText: 'Inquire For Access',
      actionTab: 'book-tour',
      metrics: [
        { label: 'Privacy & Discretion', value: 100, icon: <ShieldCheck className="w-3.5 h-3.5 text-amber-500" /> },
        { label: 'Bespoke Hospitality', value: 95, icon: <Coffee className="w-3.5 h-3.5 text-amber-500" /> },
        { label: 'Enterprise Infrastructure', value: 90, icon: <Zap className="w-3.5 h-3.5 text-amber-500" /> },
        { label: 'Collaboration', value: 45, icon: <Users className="w-3.5 h-3.5 text-amber-500" /> }
      ],
      signatureProducts: [
        {
          name: 'The Presidential Suite',
          desc: 'Individually soundproofed executive chambers with biometric scan entries and discrete guest lounges.',
          specs: 'Acoustic rating STC 45 • Private climate control'
        },
        {
          name: 'Aero-Acoustic Boardrooms',
          desc: 'High-security boardrooms equipped with high-definition cameras and professional sound dampening.',
          specs: 'Dual 85" 4K Smart Hubs • Professional soundproofing'
        }
      ],
      amenities: [
        'Whiskey cellar & lounge',
        '24/7 dedicated lifestyle concierge',
        'Direct boardroom fine-dining catering'
      ],
      keyHighlight: 'A quiet, deeply-focused elite sanctuary prioritizing ultimate client privacy and bespoke hospitality.'
    },
    {
      id: 'justco',
      name: 'JustCo',
      tagline: 'PREMIUM FLEXIBLE WORKSPACES',
      shortDesc: 'Flagship serviced coworking and private offices with active networks and biophilic designs.',
      longDesc: 'Our flagship experience. Fusing top-tier enterprise infrastructure with vibrant community vibes, biophilic greenery, and modern break areas. Optimized for growing tech teams and regional corporate branches.',
      imageUrl: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80',
      themeColor: '#005fa9', // JustCo Blue
      badgeText: 'Flagship serviced',
      icon: <Building2 className="w-5 h-5 text-justco-blue" />,
      bgStyle: 'bg-white text-justco-dark border-gray-100 hover:border-justco-blue/30',
      textStyle: 'text-justco-blue',
      actionText: 'Book A Free Day Pass',
      actionTab: 'book-tour',
      metrics: [
        { label: 'Privacy & Discretion', value: 80, icon: <ShieldCheck className="w-3.5 h-3.5 text-justco-blue" /> },
        { label: 'Bespoke Hospitality', value: 85, icon: <Coffee className="w-3.5 h-3.5 text-justco-blue" /> },
        { label: 'Enterprise Infrastructure', value: 95, icon: <Zap className="w-3.5 h-3.5 text-justco-blue" /> },
        { label: 'Collaboration', value: 85, icon: <Users className="w-3.5 h-3.5 text-justco-blue" /> }
      ],
      signatureProducts: [
        {
          name: 'Serviced Office Suites',
          desc: 'Turnkey private offices with fully frosted glass partitions and ergonomic Herman Miller seating.',
          specs: 'High-speed LAN ports • Customizable layouts'
        },
        {
          name: 'Dynamic Hot Desking Pass',
          desc: 'Instant, flexible hot-desking access across our vibrant open lobbies and library desking areas.',
          specs: 'Unlimited gourmet beverages • 40+ APAC locations'
        }
      ],
      amenities: [
        'Dedicated professional community hosts',
        'Wellness & mindfulness relaxation rooms',
        'Regular expert-led business panels'
      ],
      keyHighlight: 'A professional, high-vibrancy flagship environment optimized for active growth and networking.'
    },
    {
      id: 'boring-office',
      name: 'the boring office',
      tagline: 'CREATIVE PLAYGROUND FOR BUILDERS',
      shortDesc: 'Brutalist industrial workspaces with writable tables, coding caves, and maker labs.',
      longDesc: 'Built to break corporate boredom. A high-inspiration playground for developers, designers, and creators. Features writable tables, private coding capsules, and retro arcade zones.',
      imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
      themeColor: '#c2410c', // Orange-700
      badgeText: 'Creative & Brutalist',
      icon: <Smile className="w-5 h-5 text-orange-600" />,
      bgStyle: 'bg-[#faf6f0] text-neutral-800 border-orange-100 hover:border-orange-300',
      textStyle: 'text-orange-700',
      actionText: 'Join the Playground',
      actionTab: 'book-tour',
      metrics: [
        { label: 'Privacy & Discretion', value: 55, icon: <ShieldCheck className="w-3.5 h-3.5 text-orange-600" /> },
        { label: 'Bespoke Hospitality', value: 65, icon: <Coffee className="w-3.5 h-3.5 text-orange-600" /> },
        { label: 'Enterprise Infrastructure', value: 98, icon: <Zap className="w-3.5 h-3.5 text-orange-600" /> },
        { label: 'Collaboration', value: 100, icon: <Users className="w-3.5 h-3.5 text-orange-600" /> }
      ],
      signatureProducts: [
        {
          name: 'Brutalist Focus Capsules',
          desc: 'Enclosed, low-lit private workspaces designed for intense, distraction-free deep-work sessions.',
          specs: 'Dimmable ambient backlighting • Acoustic dampening'
        },
        {
          name: 'Maker Hub Desking',
          desc: 'Industrial-grade spacious desks equipped with multi-monitor docks and custom testing toolkits.',
          specs: 'Heavy-duty power strips • Multi-port USB-C docks'
        }
      ],
      amenities: [
        'Bottomless craft cold-brew & tea taps',
        'Soundproof video & podcast studios',
        'Makerspace with 3D printer tools'
      ],
      keyHighlight: 'A high-inspiration, creative brutalist hub loaded with makerspaces and interactive brainstorming tools.'
    }
  ];

  const activeBrand = brands.find(b => b.id === activeBrandId) || brands[1];

  return (
    <div id="brands-view" className="bg-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Brand Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-justco-blue mb-2">OUR BRAND PORTFOLIO</p>
          <h2 className="text-2xl md:text-3xl font-bold text-justco-dark mb-3 tracking-tight">
            Unique Workspace Concepts for Every Professional
          </h2>
          <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
            Choose a workspace concept tailored to your workflow, organizational style, and business stage.
          </p>
        </div>

        {/* Brand Selector Cards with visual preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {brands.map((brand) => {
            const isActive = brand.id === activeBrandId;
            return (
              <button
                key={brand.id}
                onClick={() => setActiveBrandId(brand.id)}
                className={`text-left p-5 rounded-custom border transition-all duration-300 flex flex-col justify-between relative cursor-pointer group ${brand.bgStyle} ${
                  isActive
                    ? 'ring-2 ring-offset-1 shadow-md scale-[1.01]'
                    : 'opacity-90 hover:opacity-100 hover:shadow-xs'
                }`}
                style={{
                  borderColor: isActive ? brand.themeColor : undefined,
                }}
              >
                {/* Active Indicator Top line */}
                {isActive && (
                  <div
                    className="absolute top-0 left-0 right-0 h-1 rounded-t-custom"
                    style={{ backgroundColor: brand.themeColor }}
                  />
                )}

                <div className="w-full">
                  {/* Small preview image */}
                  <div className="relative h-32 w-full rounded-md overflow-hidden mb-4 border border-gray-100/10 bg-gray-100">
                    <img
                      src={brand.imageUrl}
                      alt={brand.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-2 right-2">
                      <span
                        className="text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider backdrop-blur-md border text-white"
                        style={{
                          borderColor: 'rgba(255,255,255,0.2)',
                          backgroundColor: 'rgba(0,0,0,0.5)'
                        }}
                      >
                        {brand.badgeText}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 mb-2">
                    <div className="p-1 bg-gray-100/15 rounded">
                      {brand.icon}
                    </div>
                    <h3 className="text-md font-bold tracking-tight uppercase font-sans">
                      {brand.name}
                    </h3>
                  </div>
                  
                  <p className="text-xs font-bold tracking-wide opacity-80 uppercase mb-3" style={{ color: brand.themeColor }}>
                    {brand.tagline}
                  </p>
                  <p className="text-xs opacity-75 leading-relaxed mb-4 line-clamp-2">
                    {brand.shortDesc}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100/10 flex items-center justify-between w-full text-[10px] font-bold uppercase tracking-wider">
                  <span className="opacity-70">
                    View Concept
                  </span>
                  <div className="flex items-center gap-1 transition-transform duration-300 group-hover:translate-x-0.5">
                    <span style={{ color: isActive ? brand.themeColor : 'inherit' }}>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" style={{ color: isActive ? brand.themeColor : 'inherit' }} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Concept Showcase panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeBrand.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="bg-gray-50/70 rounded-custom border border-gray-100 p-6 md:p-8 mb-12 overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
              {/* Concept Info with elegant visual header */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-1.5 bg-white rounded-lg shadow-2xs border border-gray-100">
                      {activeBrand.icon}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold tracking-widest uppercase" style={{ color: activeBrand.themeColor }}>
                        CONCEPT DNA
                      </span>
                      <h4 className="text-xl font-bold text-justco-dark tracking-tight">{activeBrand.name}</h4>
                    </div>
                  </div>

                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed mb-4">
                    {activeBrand.longDesc}
                  </p>

                  <div className="p-3 bg-white/80 border border-gray-100 rounded-lg mb-6">
                    <p className="text-[9px] font-bold text-gray-400 tracking-wider uppercase mb-1">Signature Philosophy</p>
                    <p className="text-xs font-medium text-gray-700 leading-relaxed italic">
                      "{activeBrand.keyHighlight}"
                    </p>
                  </div>
                </div>

                {/* Characteristics Sliders */}
                <div className="space-y-3 pt-4 border-t border-gray-100">
                  {activeBrand.metrics.map((metric, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-bold text-gray-600">
                        <span className="flex items-center gap-1.5">
                          {metric.icon}
                          {metric.label}
                        </span>
                        <span>{metric.value}%</span>
                      </div>
                      <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${metric.value}%` }}
                          transition={{ duration: 0.5, delay: idx * 0.05 }}
                          className="h-full rounded-full"
                          style={{ backgroundColor: activeBrand.themeColor }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Specific Products List & Amenities Details */}
              <div className="lg:col-span-7 space-y-6 lg:border-l lg:border-gray-150 lg:pl-8 flex flex-col justify-between">
                {/* Products */}
                <div className="space-y-4">
                  <h5 className="text-[10px] font-bold text-justco-dark tracking-widest uppercase flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" style={{ color: activeBrand.themeColor }} />
                    <span>Signature Workspace Products</span>
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {activeBrand.signatureProducts.map((prod, pIdx) => (
                      <div
                        key={pIdx}
                        className="bg-white p-3.5 rounded-lg border border-gray-100 shadow-2xs hover:border-gray-200/80 transition flex flex-col justify-between"
                      >
                        <div className="space-y-1">
                          <h6 className="text-xs font-bold text-justco-dark flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activeBrand.themeColor }} />
                            {prod.name}
                          </h6>
                          <p className="text-[11px] text-gray-500 leading-normal">
                            {prod.desc}
                          </p>
                        </div>
                        <p className="text-[9px] font-medium text-gray-400 tracking-wide font-mono mt-2 pt-2 border-t border-gray-50">
                          {prod.specs}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Amenities */}
                <div className="space-y-3 pt-2">
                  <h5 className="text-[10px] font-bold text-justco-dark tracking-widest uppercase flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Included Premium Amenities</span>
                  </h5>
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {activeBrand.amenities.map((amenity, aIdx) => (
                      <div key={aIdx} className="flex items-center space-x-1.5 text-xs text-gray-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Row */}
                <div className="pt-4 border-t border-gray-150 flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
                  <span className="text-[11px] text-gray-500 font-bold italic">
                    Ready to scale with {activeBrand.name}?
                  </span>
                  <div className="flex items-center gap-3 w-full sm:w-auto">
                    <button
                      onClick={() => setActiveTab(activeBrand.actionTab)}
                      className="flex-1 sm:flex-none text-white font-bold py-2 px-5 rounded-custom uppercase text-[10px] tracking-wider transition text-center cursor-pointer shadow-xs"
                      style={{ backgroundColor: activeBrand.themeColor }}
                    >
                      {activeBrand.actionText}
                    </button>
                    {activeBrand.id === 'justco' && (
                      <button
                        onClick={() => setActiveTab('locations')}
                        className="flex-1 sm:flex-none border border-gray-200 hover:bg-gray-100 text-gray-600 font-bold py-2 px-4 rounded-custom uppercase text-[10px] tracking-wider transition text-center cursor-pointer bg-white"
                      >
                        Explore Locations
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dynamic Concept Highlight Footer */}
        <div className="bg-gray-50 border border-gray-100 p-6 rounded-custom flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start space-x-4">
            <div className="p-2 bg-[#e0f6ff] text-justco-blue rounded-full flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-md font-bold text-justco-dark">Need an enterprise bespoke workspace?</h4>
              <p className="text-xs text-gray-500 max-w-xl mt-1 leading-relaxed">
                Our custom design-and-build services allow companies to configure entire floors or buildings to match corporate guidelines and branding precisely.
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('book-tour')}
            className="w-full md:w-auto bg-justco-dark hover:bg-justco-dark/95 text-white font-bold py-2.5 px-6 rounded-custom text-center uppercase text-[10px] tracking-wider transition cursor-pointer"
          >
            Request Custom Build
          </button>
        </div>
      </div>
    </div>
  );
}
