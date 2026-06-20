'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, ArrowRight, Loader2 } from 'lucide-react';
import { api } from '@/lib/api';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import EmptyState from '@/components/ui/EmptyState';
import Spinner from '@/components/ui/Spinner';
import type { Trip } from '@/types';

function BookingContent() {
  const searchParams = useSearchParams();
  const tripId = searchParams.get('tripId');
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!tripId) return;

    let cancelled = false;

    api.getTrip(tripId)
      .then((res) => {
        if (!cancelled) {
          setTrip(res.data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load booking');
          setLoading(false);
        }
      });

    return () => { cancelled = true; };
  }, [tripId]);

  if (!tripId) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <EmptyState
          type="error"
          title="No booking ID"
          message="No booking ID was provided. Please check your booking link."
          actionLabel="Go to My Trips"
          onAction={() => window.location.href = '/my-trips'}
        />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 size={40} className="animate-spin-custom text-primary mx-auto" />
          <p className="text-slate-600">Loading booking details...</p>
        </div>
      </div>
    );
  }

  if (error || !trip) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <EmptyState
          type="error"
          title="Booking not found"
          message={error || 'Could not load your booking details.'}
          actionLabel="Go to My Trips"
          onAction={() => window.location.href = '/my-trips'}
        />
      </div>
    );
  }

  const statusVariant = trip.status === 'confirmed' ? 'success' : trip.status === 'cancelled' ? 'danger' : 'info';

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg">
        <Card padding="lg" className="text-center">
          <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-emerald-500" />
          </div>

          <h1 className="text-2xl font-bold text-slate-900 mb-2">Booking Confirmed!</h1>
          <p className="text-slate-600 mb-8">
            Your airport transfer has been booked successfully.
          </p>

          <div className="bg-slate-50 rounded-xl p-5 space-y-3 text-left mb-8">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Booking ID</span>
              <span className="text-sm font-mono font-semibold text-slate-900">{trip.id}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Status</span>
              <Badge variant={statusVariant}>{trip.status}</Badge>
            </div>
            {trip.items[0] && (
              <>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Route</span>
                  <span className="text-sm font-medium text-slate-900">
                    {String(trip.items[0].details?.from || '')} → {String(trip.items[0].details?.to || '')}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">Passengers</span>
                  <span className="text-sm font-medium text-slate-900">
                    {String(trip.items[0].details?.passengers || '1')}
                  </span>
                </div>
              </>
            )}
            <div className="border-t border-slate-200 pt-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-700">Total Amount</span>
                <span className="text-xl font-bold text-primary">
                  ${trip.total} <span className="text-sm font-normal text-slate-400">{trip.currency}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link href="/my-trips" className="flex-1">
              <Button variant="primary" fullWidth>
                View My Trips
                <ArrowRight size={18} />
              </Button>
            </Link>
            <Link href="/" className="flex-1">
              <Button variant="outline" fullWidth>
                Book Another
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}

export default function BookingSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-4">
          <Spinner size="lg" />
          <p className="text-slate-600 text-sm">Loading...</p>
        </div>
      </div>
    }>
      <BookingContent />
    </Suspense>
  );
}
