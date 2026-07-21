import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import SolutionsView from './components/SolutionsView';
import LocationsView from './components/LocationsView';
import AboutUsView from './components/AboutUsView';
import BrandsView from './components/BrandsView';
import BookTourView from './components/BookTourView';
import FloatingConcierge from './components/FloatingConcierge';
import UXImprovementsPanel from './components/UXImprovementsPanel';
import { TourBooking } from './types';
import { DiscussionEmbed } from 'disqus-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('solutions');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Shared scheduler pre-fills
  const [selectedWorkspaceType, setSelectedWorkspaceType] = useState<string>('Coworking');
  const [selectedLocationId, setSelectedLocationId] = useState<string>('');
  const [selectedCountry, setSelectedCountry] = useState<string>('Singapore');

  // Bookings list stored in LocalStorage for persistence
  const [bookings, setBookings] = useState<TourBooking[]>([]);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get('tab');
      if (tabParam) {
        setActiveTab(tabParam);
      } else if (params.get('solution')) {
        setActiveTab('solutions');
      }
    } catch (e) {
      console.error('Failed to parse URL query params on mount:', e);
    }
  }, []);

  const handleSetActiveTab = (tab: string) => {
    setActiveTab(tab);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', tab);
      if (tab !== 'solutions') {
        url.searchParams.delete('solution');
      }
      window.history.pushState({}, '', url.pathname + url.search);
    } catch (e) {
      console.error('Failed to update URL search params:', e);
    }
  };

  useEffect(() => {
    try {
      const stored = localStorage.getItem('justco_bookings');
      if (stored) {
        setBookings(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load bookings from localStorage:', e);
    }
  }, []);

  const handleAddBooking = (newBooking: TourBooking) => {
    const updated = [newBooking, ...bookings];
    setBookings(updated);
    try {
      localStorage.setItem('justco_bookings', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save bookings to localStorage:', e);
    }
  };

  const handleCancelBooking = (id: string) => {
    const updated = bookings.filter((b) => b.id !== id);
    setBookings(updated);
    try {
      localStorage.setItem('justco_bookings', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save bookings to localStorage:', e);
    }
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'solutions':
        return (
          <SolutionsView
            setActiveTab={handleSetActiveTab}
            setSelectedWorkspaceType={setSelectedWorkspaceType}
          />
        );
      case 'locations':
        return (
          <LocationsView
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            setActiveTab={handleSetActiveTab}
            setSelectedLocationId={setSelectedLocationId}
            setSelectedCountry={setSelectedCountry}
          />
        );
      case 'about':
        return <AboutUsView />;
      case 'brands':
        return <BrandsView setActiveTab={handleSetActiveTab} />;
      case 'book-tour':
        return (
          <BookTourView
            bookings={bookings}
            onAddBooking={handleAddBooking}
            onCancelBooking={handleCancelBooking}
            selectedWorkspaceType={selectedWorkspaceType}
            setSelectedWorkspaceType={setSelectedWorkspaceType}
            selectedLocationId={selectedLocationId}
            setSelectedLocationId={setSelectedLocationId}
            selectedCountry={selectedCountry}
            setSelectedCountry={setSelectedCountry}
          />
        );
      default:
        return (
          <SolutionsView
            setActiveTab={handleSetActiveTab}
            setSelectedWorkspaceType={setSelectedWorkspaceType}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans antialiased selection:bg-justco-blue/20 selection:text-justco-dark">
      {/* Top sticky navigation bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleSetActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main active view content wrapper */}
      <main className="flex-grow">
        {renderActiveView()}
      </main>

      {/* Disqus Forum Integration */}
      <section id="disqus-forum" className="bg-gray-50 border-t border-gray-150 py-12">
        <div className="max-w-4xl mx-auto px-4 md:px-6">
          <div className="mb-6 text-center">
            <h2 className="text-xl font-bold text-justco-dark mb-1.5 tracking-tight">Community Discussion</h2>
            <p className="text-gray-500 text-xs leading-relaxed max-w-md mx-auto">
              Have questions or feedback? Leave a comment below or join our vibrant community discussion.
            </p>
          </div>
          <div className="bg-white p-5 md:p-8 rounded-custom border border-gray-150/60 shadow-sm">
            <DiscussionEmbed
              shortname="uiux-replica"
              config={{
                url: typeof window !== 'undefined' ? window.location.href : 'https://just-co-replica.vercel.app/',
                identifier: `justco-replica-${activeTab}`,
                title: `JustCo Replica - ${activeTab.toUpperCase()}`,
                language: 'en_US'
              }}
            />
          </div>
        </div>
      </section>

      {/* Main Footer layout */}
      <Footer setActiveTab={handleSetActiveTab} />

      {/* Interactive Floating widgets for quick assistance */}
      <FloatingConcierge activeTab={activeTab} setActiveTab={handleSetActiveTab} />

      {/* Floating UX Design Insights Side Panel */}
      <UXImprovementsPanel />
    </div>
  );
}
