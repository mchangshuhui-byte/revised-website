import React, { useState, useEffect } from 'react';
import { WorkspaceLocation } from '../types';
import { WORKSPACES } from '../data';
import { MapPin, Search, Train, Users, Coffee, Calendar, ShieldCheck, Zap, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LocationsViewProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  setActiveTab: (tab: string) => void;
  setSelectedLocationId?: (id: string) => void;
  setSelectedCountry?: (country: string) => void;
}

export default function LocationsView({
  searchQuery,
  setSearchQuery,
  setActiveTab,
  setSelectedLocationId,
  setSelectedCountry,
}: LocationsViewProps) {
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [activeWorkspaceId, setActiveWorkspaceId] = useState<string>('');

  const regions = ['All', 'Singapore', 'Australia', 'Japan', 'Korea', 'India', 'Malaysia'];

  const filteredWorkspaces = WORKSPACES.filter((ws) => {
    const matchesRegion = selectedRegion === 'All' || ws.country.toLowerCase() === selectedRegion.toLowerCase();
    const matchesSearch =
      ws.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ws.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ws.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ws.metroAccess.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  // Keep active workspace synchronized with filters
  useEffect(() => {
    if (filteredWorkspaces.length > 0) {
      // If current active is not in filtered list, set to the first one
      const exists = filteredWorkspaces.some(ws => ws.id === activeWorkspaceId);
      if (!exists) {
        setActiveWorkspaceId(filteredWorkspaces[0].id);
      }
    } else {
      setActiveWorkspaceId('');
    }
  }, [selectedRegion, searchQuery, filteredWorkspaces, activeWorkspaceId]);

  const activeWorkspace = WORKSPACES.find(w => w.id === activeWorkspaceId) || filteredWorkspaces[0];

  const handleBookVisit = (ws: WorkspaceLocation) => {
    if (setSelectedLocationId && setSelectedCountry) {
      setSelectedLocationId(ws.id);
      setSelectedCountry(ws.country);
    }
    setActiveTab('book-tour');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Helper to generate characteristics metrics dynamically based on center properties
  const getCenterMetrics = (ws: WorkspaceLocation) => {
    const isMarinaOrPremium = ws.name.includes('Marina') || ws.name.includes('AXA') || ws.name.includes('Tower');
    return [
      {
        label: 'Transit Convenience',
        value: ws.metroAccess.toLowerCase().includes('2 min') ? 98 : ws.metroAccess.toLowerCase().includes('5 min') ? 90 : 85,
        icon: <Train className="w-3.5 h-3.5 text-justco-blue" />
      },
      {
        label: 'Corporate Prestige',
        value: isMarinaOrPremium ? 96 : 88,
        icon: <ShieldCheck className="w-3.5 h-3.5 text-justco-blue" />
      },
      {
        label: 'Community Buzz',
        value: ws.capacity.includes('500') ? 95 : 85,
        icon: <Users className="w-3.5 h-3.5 text-justco-blue" />
      },
      {
        label: 'Amenity Richness',
        value: ws.amenities.length >= 5 ? 95 : 85,
        icon: <Coffee className="w-3.5 h-3.5 text-justco-blue" />
      }
    ];
  };

  // Deterministic helper to generate realistic workspace availability metrics per center
  const getLocationAvailability = (wsId: string) => {
    const sum = wsId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const isLimited = sum % 2 === 0;
    const privateCount = (sum % 5) + 1;
    const deskCount = (sum % 9) + 2;

    return {
      badgeText: isLimited ? 'Limited Suites' : 'High Availability',
      badgeClass: isLimited ? 'bg-amber-500/90 text-white' : 'bg-emerald-500/90 text-white',
      badgeBgLight: isLimited ? 'bg-amber-50 text-amber-700 border-amber-100' : 'bg-emerald-50 text-emerald-700 border-emerald-100',
      privateSuite: isLimited ? `${privateCount} Left` : 'Available',
      privateClass: isLimited ? 'bg-amber-50 text-amber-700 border border-amber-100' : 'bg-emerald-50 text-emerald-700 border border-emerald-100',
      hotDesk: 'Open Access',
      hotDeskClass: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
      dedicatedDesk: `${deskCount} Left`,
      dedicatedClass: 'bg-amber-50 text-amber-700 border border-amber-100',
      meetingRoom: 'Bookable',
      meetingClass: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
      virtualOffice: 'Instant Setup',
      virtualClass: 'bg-sky-50 text-sky-700 border border-sky-100'
    };
  };

  return (
    <div id="locations-view" className="bg-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Header Block - Aligned with BrandsView */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-justco-blue mb-2">GLOBAL NETWORK</p>
          <h2 className="text-2xl md:text-3xl font-bold text-justco-dark mb-3 tracking-tight">
            Premium Workspaces in Prime Asia-Pacific Districts
          </h2>
          <p className="text-gray-500 text-xs md:text-sm leading-relaxed">
            Grade-A corporate towers engineered for high-performance teams, strategic operations, and effortless transit.
          </p>
        </div>

        {/* Filter Controls - Aligned in look-and-feel with BrandsView */}
        <div className="bg-gray-50/50 rounded-custom border border-gray-150 p-5 mb-10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            {/* Regional Filter Buttons */}
            <div className="flex flex-wrap gap-1.5 items-center">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mr-2">Regions:</span>
              {regions.map((region) => {
                const isActive = selectedRegion === region;
                return (
                  <button
                    id={`region-btn-${region}`}
                    key={region}
                    onClick={() => setSelectedRegion(region)}
                    className={`px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-full transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-justco-blue text-white shadow-xs'
                        : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100 hover:text-justco-dark'
                    }`}
                  >
                    {region}
                  </button>
                );
              })}
            </div>

            {/* Quick Search Input */}
            <div className="relative w-full lg:w-72">
              <input
                id="workspace-search-inline"
                type="text"
                placeholder="Search station or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-custom text-xs focus:outline-none focus:ring-1 focus:ring-justco-blue focus:border-justco-blue placeholder-gray-400"
              />
              <Search className="absolute left-3 top-2.5 w-3.5 h-3.5 text-gray-400" />
            </div>
          </div>
        </div>

        {/* Dynamic Results Status Banner */}
        <div className="flex items-center justify-between mb-5 text-[11px] text-gray-400 px-1 uppercase tracking-wider font-bold">
          <p>
            {filteredWorkspaces.length} Center{filteredWorkspaces.length === 1 ? '' : 's'}{' '}
            {selectedRegion !== 'All' ? `in ${selectedRegion}` : 'Found'}
          </p>
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="text-justco-blue hover:underline cursor-pointer"
            >
              Clear Search
            </button>
          )}
        </div>

        {/* Grid of Workspaces with active states and selector cards look & feel */}
        {filteredWorkspaces.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {filteredWorkspaces.map((ws) => {
              const isActive = activeWorkspaceId === ws.id;
              return (
                <button
                  key={ws.id}
                  onClick={() => setActiveWorkspaceId(ws.id)}
                  className={`text-left p-5 rounded-custom border transition-all duration-300 flex flex-col justify-between relative cursor-pointer group bg-white ${
                    isActive
                      ? 'ring-2 ring-justco-blue/20 shadow-md scale-[1.01]'
                      : 'border-gray-100 opacity-95 hover:opacity-100 hover:shadow-xs'
                  }`}
                  style={{
                    borderColor: isActive ? '#005fa9' : undefined,
                  }}
                >
                  {/* Active Indicator Top Line */}
                  {isActive && (
                    <div className="absolute top-0 left-0 right-0 h-1 rounded-t-custom bg-justco-blue" />
                  )}

                  <div className="w-full">
                    {/* Compact Image box */}
                    <div className="relative h-32 w-full rounded-md overflow-hidden mb-4 bg-gray-150">
                      <img
                        src={ws.image}
                        alt={ws.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-2 right-2 flex flex-col items-end gap-1">
                        <span className="text-[8px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider bg-black/60 backdrop-blur-md border border-white/20 text-white">
                          {ws.country}
                        </span>
                      </div>
                      
                      {/* Real-time availability badge */}
                      <div className="absolute bottom-2 left-2">
                        <span className={`text-[8px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider shadow-sm backdrop-blur-md ${getLocationAvailability(ws.id).badgeClass}`}>
                          {getLocationAvailability(ws.id).badgeText}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1.5 mb-1">
                      <MapPin className="w-3.5 h-3.5 text-justco-blue flex-shrink-0" />
                      <h3 className="text-sm font-bold text-justco-dark tracking-tight line-clamp-1">
                        {ws.name}
                      </h3>
                    </div>

                    <p className="text-[10px] text-gray-400 line-clamp-1 mb-3">
                      {ws.address}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-gray-100 flex items-center justify-between w-full text-[9px] font-bold uppercase tracking-wider">
                    <span className="text-gray-400">
                      Explore Center
                    </span>
                    <div className="flex items-center gap-1 text-justco-blue transition-transform duration-300 group-hover:translate-x-0.5">
                      <span>Details</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-custom border border-gray-200">
            <MapPin className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <h3 className="text-sm font-bold text-justco-dark mb-1">No matching centers</h3>
            <p className="text-gray-400 text-xs max-w-xs mx-auto mb-4">
              Try adjusting your region or modifying your query.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedRegion('All');
              }}
              className="px-4 py-2 bg-justco-blue hover:bg-justco-blue/90 text-white text-[10px] font-bold uppercase tracking-wider rounded-custom transition cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Dynamic Concept Showcase Panel for Selected Center - Matches BrandsView style */}
        {activeWorkspace && (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeWorkspace.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="bg-gray-50/70 rounded-custom border border-gray-150 p-6 md:p-8 mb-12"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left Column: Center DNA & Spec Slider */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="p-1.5 bg-white rounded-lg shadow-2xs border border-gray-100">
                        <MapPin className="w-5 h-5 text-justco-blue" />
                      </div>
                      <div>
                        <span className="text-[9px] font-bold tracking-widest text-justco-blue uppercase">
                          CENTER DNA
                        </span>
                        <h4 className="text-lg font-bold text-justco-dark tracking-tight">
                          {activeWorkspace.name}
                        </h4>
                      </div>
                    </div>

                    <p className="text-gray-600 text-xs leading-relaxed mb-4">
                      Premium Grade-A commercial workspace tower strategically nestled in the heart of {activeWorkspace.city}. Perfectly located for seamless client access, dining hubs, and networking.
                    </p>

                    <div className="p-3 bg-white/80 border border-gray-100 rounded-lg mb-4">
                      <p className="text-[8px] font-bold text-gray-400 tracking-wider uppercase mb-1">Transit Connectivity</p>
                      <div className="flex items-start gap-1.5 text-xs text-gray-700 font-medium">
                        <Train className="w-4 h-4 text-justco-blue flex-shrink-0 mt-0.5" />
                        <span className="leading-normal">{activeWorkspace.metroAccess}</span>
                      </div>
                    </div>

                    {/* Centre DNA Available Workspace Options */}
                    <div className="p-3.5 bg-white border border-gray-100 rounded-lg mb-6 shadow-2xs">
                      <div className="flex items-center justify-between pb-2 border-b border-gray-50 mb-2">
                        <p className="text-[8px] font-bold text-gray-400 tracking-wider uppercase">Available Workspace Options</p>
                        <span className="text-[7px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-100 uppercase tracking-widest">
                          Live Status
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-gray-600 font-medium">Private Suites</span>
                          <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${getLocationAvailability(activeWorkspace.id).privateClass}`}>
                            {getLocationAvailability(activeWorkspace.id).privateSuite}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-gray-600 font-medium">Hot Desking</span>
                          <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${getLocationAvailability(activeWorkspace.id).hotDeskClass}`}>
                            {getLocationAvailability(activeWorkspace.id).hotDesk}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-gray-600 font-medium">Dedicated Desks</span>
                          <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${getLocationAvailability(activeWorkspace.id).dedicatedClass}`}>
                            {getLocationAvailability(activeWorkspace.id).dedicatedDesk}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-gray-600 font-medium">Meeting Rooms</span>
                          <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${getLocationAvailability(activeWorkspace.id).meetingClass}`}>
                            {getLocationAvailability(activeWorkspace.id).meetingRoom}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] pt-1.5 border-t border-gray-50">
                          <span className="text-gray-600 font-medium">Virtual Office</span>
                          <span className={`text-[9px] font-bold px-1.5 py-0.2 rounded ${getLocationAvailability(activeWorkspace.id).virtualClass}`}>
                            {getLocationAvailability(activeWorkspace.id).virtualOffice}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Character metrics matching Brand style */}
                  <div className="space-y-3 pt-4 border-t border-gray-150">
                    {getCenterMetrics(activeWorkspace).map((metric, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex items-center justify-between text-[10px] font-bold text-gray-600 uppercase">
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
                            className="h-full bg-justco-blue rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column: Key Details & Booking Actions */}
                <div className="lg:col-span-7 space-y-6 lg:border-l lg:border-gray-150 lg:pl-8 flex flex-col justify-between">
                  {/* Space capacity & specs */}
                  <div className="space-y-3">
                    <h5 className="text-[9px] font-bold text-justco-dark tracking-widest uppercase flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-justco-blue" />
                      <span>Capacity & Layout Config</span>
                    </h5>
                    <div className="bg-white p-4 rounded-lg border border-gray-100 flex items-center gap-4 shadow-2xs">
                      <Users className="w-8 h-8 text-justco-blue/80 flex-shrink-0" />
                      <div>
                        <h6 className="text-xs font-bold text-justco-dark">Flexible Workspace Solutions</h6>
                        <p className="text-[11px] text-gray-500 leading-normal mt-0.5">
                          {activeWorkspace.capacity}. Available as turn-key private suites, custom enterprise headquarters, or flexible hot-desking configurations.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Included Premium Amenities */}
                  <div className="space-y-3">
                    <h5 className="text-[9px] font-bold text-justco-dark tracking-widest uppercase flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Premium Center Amenities</span>
                    </h5>
                    <div className="flex flex-wrap gap-x-5 gap-y-2.5">
                      {activeWorkspace.amenities.map((amenity, aIdx) => (
                        <div key={aIdx} className="flex items-center space-x-1.5 text-xs text-gray-600 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                          <span>{amenity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Booking row */}
                  <div className="pt-4 border-t border-gray-150 flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
                    <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                      Location: {activeWorkspace.address}
                    </span>
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <button
                        onClick={() => handleBookVisit(activeWorkspace)}
                        className="flex-1 sm:flex-none bg-justco-blue hover:bg-justco-blue/90 text-white font-bold py-2.5 px-6 rounded-custom uppercase text-[10px] tracking-wider transition text-center cursor-pointer shadow-xs"
                      >
                        Book Tour at {activeWorkspace.name}
                      </button>
                      <button
                        onClick={() => handleBookVisit(activeWorkspace)}
                        className="flex-1 sm:flex-none border border-gray-200 hover:bg-gray-100 text-gray-600 font-bold py-2.5 px-4 rounded-custom uppercase text-[10px] tracking-wider transition text-center cursor-pointer bg-white"
                      >
                        Inquire Desk Pricing
                      </button>
                    </div>
                  </div>

                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        )}

        {/* Global Network Callout */}
        <div className="bg-gray-50 border border-gray-100 p-6 rounded-custom flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start space-x-4">
            <div className="p-2 bg-[#e0f6ff] text-justco-blue rounded-full flex-shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-justco-dark">Corporate Mobility Pass</h4>
              <p className="text-xs text-gray-500 max-w-xl mt-1 leading-relaxed">
                Empower your regional workforce with hot-desking access across all JustCo centers throughout Singapore, Australia, Japan, Korea, Taiwan, and Thailand.
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('solutions')}
            className="w-full md:w-auto bg-justco-dark hover:bg-justco-dark/95 text-white font-bold py-2.5 px-6 rounded-custom text-center uppercase text-[10px] tracking-wider transition cursor-pointer"
          >
            Explore Access Passes
          </button>
        </div>

      </div>
    </div>
  );
}
