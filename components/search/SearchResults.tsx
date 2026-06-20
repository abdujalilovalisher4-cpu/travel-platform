'use client';

import type { SearchResult } from '@/types';
import ResultCard from './ResultCard';
import { SearchResultSkeleton } from '@/components/ui/Skeleton';
import EmptyState from '@/components/ui/EmptyState';

interface SearchResultsProps {
  results: SearchResult[];
  loading: boolean;
  error: string;
  hasSearched: boolean;
  onBook: (result: SearchResult) => void;
}

export default function SearchResults({
  results,
  loading,
  error,
  hasSearched,
  onBook,
}: SearchResultsProps) {
  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <SearchResultSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-2xl p-5 text-center">
        <p className="text-red-700 text-sm font-medium">{error}</p>
      </div>
    );
  }

  if (!hasSearched) {
    return null;
  }

  if (results.length === 0) {
    return (
      <EmptyState
        type="search"
        title="No transfers found"
        message="Try a different route or check the spelling of your locations."
      />
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm text-slate-500">
          {results.length} transfer{results.length !== 1 ? 's' : ''} found
        </p>
      </div>
      {results.map((result) => (
        <ResultCard key={result.id} result={result} onBook={onBook} />
      ))}
    </div>
  );
}
