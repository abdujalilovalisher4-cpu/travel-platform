'use client';

import { useState } from 'react';
import { HeroSection, FeaturesSection, DestinationsSection, CTASection } from '@/components/home';
import { SearchForm, SearchResults } from '@/components/search';
import { BookingModal } from '@/components/booking';
import type { SearchResult } from '@/types';

export default function Home() {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [selectedTransfer, setSelectedTransfer] = useState<SearchResult | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleResults = (data: SearchResult[]) => {
    setResults(data);
    setHasSearched(true);
  };

  const handleBook = (result: SearchResult) => {
    setSelectedTransfer(result);
    setIsBookingOpen(true);
  };

  return (
    <>
      <HeroSection />

      <section id="search-section" className="relative z-10 -mt-8 pb-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SearchForm
            onResults={handleResults}
            onLoading={setLoading}
            onError={setError}
          />
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {(hasSearched || loading || error) && (
            <SearchResults
              results={results}
              loading={loading}
              error={error}
              hasSearched={hasSearched}
              onBook={handleBook}
            />
          )}
          {!hasSearched && !loading && (
            <div className="text-center py-12">
              <p className="text-slate-600 text-lg">
                Search for airport transfers above
              </p>
              <p className="text-slate-500 text-sm mt-1">
                Enter your route or just click Search to see all available options
              </p>
            </div>
          )}
        </div>
      </section>

      <FeaturesSection />
      <DestinationsSection />
      <CTASection />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => {
          setIsBookingOpen(false);
          setSelectedTransfer(null);
        }}
        transfer={selectedTransfer}
      />
    </>
  );
}
