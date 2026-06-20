'use client';

import { Users, Clock, Route, ArrowRight } from 'lucide-react';
import type { SearchResult } from '@/types';
import Button from '@/components/ui/Button';

interface ResultCardProps {
  result: SearchResult;
  onBook: (result: SearchResult) => void;
}

export default function ResultCard({ result, onBook }: ResultCardProps) {
  return (
    <div className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg hover:border-slate-300 transition-all duration-300 p-5 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            {result.title && (
              <span className="text-xs font-semibold text-primary bg-primary/5 px-2.5 py-1 rounded-lg uppercase tracking-wider">
                {result.title}
              </span>
            )}
            {result.moduleName && (
              <span className="text-xs text-slate-400 bg-slate-100 px-2 py-1 rounded-lg">
                {result.moduleName}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <div className="text-center">
              <div className="text-xs text-slate-500 mb-0.5">From</div>
              <div className="font-semibold text-slate-900 text-sm">{result.from}</div>
            </div>
            <ArrowRight size={16} className="text-slate-300 shrink-0" />
            <div className="text-center">
              <div className="text-xs text-slate-500 mb-0.5">To</div>
              <div className="font-semibold text-slate-900 text-sm">{result.to}</div>
            </div>
          </div>

          <div className="flex items-center gap-4 mt-3 text-xs text-slate-500">
            {result.capacity && (
              <span className="flex items-center gap-1">
                <Users size={13} />
                Up to {result.capacity} passengers
              </span>
            )}
            {result.estimatedDuration && (
              <span className="flex items-center gap-1">
                <Clock size={13} />
                {result.estimatedDuration}
              </span>
            )}
            {result.estimatedDistance && (
              <span className="flex items-center gap-1">
                <Route size={13} />
                {result.estimatedDistance}
              </span>
            )}
          </div>
        </div>

        <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-2 shrink-0">
          <div className="text-right">
            <div className="text-2xl font-bold text-slate-900">
              ${result.price}
            </div>
            <div className="text-xs text-slate-400">{result.currency}</div>
          </div>
          <Button
            size="sm"
            onClick={() => onBook(result)}
            className="whitespace-nowrap"
          >
            Book Now
          </Button>
        </div>
      </div>
    </div>
  );
}
