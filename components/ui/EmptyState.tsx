'use client';

import { SearchX, ClipboardList, AlertCircle } from 'lucide-react';
import Button from './Button';

interface EmptyStateProps {
  type?: 'search' | 'trips' | 'error' | 'generic';
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

const defaults = {
  search: {
    icon: SearchX,
    title: 'No results found',
    message: 'Try adjusting your search or filters to find what you\'re looking for.',
  },
  trips: {
    icon: ClipboardList,
    title: 'No trips yet',
    message: 'Book your first airport transfer to get started.',
  },
  error: {
    icon: AlertCircle,
    title: 'Something went wrong',
    message: 'An unexpected error occurred. Please try again.',
  },
  generic: {
    icon: ClipboardList,
    title: 'Nothing here yet',
    message: '',
  },
};

export default function EmptyState({
  type = 'generic',
  title,
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const config = defaults[type];
  const Icon = config.icon;
  const displayTitle = title || config.title;
  const displayMessage = message || config.message;

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
        <Icon size={32} className="text-slate-400" />
      </div>
      <h3 className="text-lg font-semibold text-slate-800 mb-1">{displayTitle}</h3>
      {displayMessage && (
        <p className="text-sm text-slate-500 max-w-sm mb-6">{displayMessage}</p>
      )}
      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
