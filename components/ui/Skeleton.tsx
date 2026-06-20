'use client';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
}

export default function Skeleton({ className = '', variant = 'text', width, height }: SkeletonProps) {
  const baseClasses = 'skeleton-shimmer rounded-lg';
  const variantClasses = {
    text: 'h-4 w-full',
    circular: 'rounded-full',
    rectangular: '',
  };

  const style: React.CSSProperties = {};
  if (width) style.width = typeof width === 'number' ? `${width}px` : width;
  if (height) style.height = typeof height === 'number' ? `${height}px` : height;

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      style={style}
    />
  );
}

export function CardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
      <div className="flex justify-between">
        <Skeleton className="w-1/3 h-5" />
        <Skeleton className="w-16 h-6" />
      </div>
      <Skeleton className="w-2/3 h-4" />
      <div className="flex gap-4 mt-2">
        <Skeleton className="w-20 h-3" />
        <Skeleton className="w-24 h-3" />
      </div>
    </div>
  );
}

export function SearchResultSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-center">
            <Skeleton className="w-16 h-3 mb-1" />
            <Skeleton className="w-24 h-5" />
          </div>
          <Skeleton className="w-8 h-5" />
          <div className="text-center">
            <Skeleton className="w-16 h-3 mb-1" />
            <Skeleton className="w-24 h-5" />
          </div>
        </div>
        <div className="text-right">
          <Skeleton className="w-20 h-7 mb-1" />
          <Skeleton className="w-12 h-3" />
        </div>
      </div>
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-8 md:p-12 lg:p-16">
      <div className="max-w-2xl mx-auto text-center space-y-4">
        <Skeleton className="w-48 h-8 mx-auto bg-white/10" />
        <Skeleton className="w-full h-12 mx-auto bg-white/10" />
        <Skeleton className="w-3/4 h-4 mx-auto bg-white/10" />
      </div>
    </div>
  );
}
