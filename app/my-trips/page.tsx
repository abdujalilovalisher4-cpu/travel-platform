'use client';

import { useState, useEffect } from 'react';
import { Calendar, DollarSign, MapPin, Eye, XCircle } from 'lucide-react';
import { api } from '@/lib/api';
import { useToast } from '@/hooks/useToast';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import EmptyState from '@/components/ui/EmptyState';
import { PageLoader } from '@/components/ui/Spinner';
import type { Trip } from '@/types';

const statusVariant: Record<string, 'success' | 'warning' | 'danger' | 'info' | 'default'> = {
  draft: 'default',
  confirmed: 'success',
  confirming: 'info',
  failed: 'danger',
  cancelled: 'danger',
};

function TripsContent() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [cancelling, setCancelling] = useState<string | null>(null);
  const { addToast } = useToast();

  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    Promise.resolve().then(() => {
      if (!cancelled) setLoading(true);
    });

    api.getTrips({ limit: 50 })
      .then((res) => {
        if (!cancelled) {
          setTrips(res.data);
          setError('');
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load trips');
          setLoading(false);
        }
      });

    return () => { cancelled = true; };
  }, [refreshKey]);

  const handleViewDetails = (trip: Trip) => {
    setSelectedTrip(trip);
    setIsDetailOpen(true);
  };

  const handleCancel = async (tripId: string) => {
    if (!confirm('Are you sure you want to cancel this booking?')) return;

    setCancelling(tripId);
    try {
      await api.cancelTrip(tripId);
      addToast({ type: 'success', message: 'Trip cancelled successfully' });
      setRefreshKey((k) => k + 1);
      if (selectedTrip?.id === tripId) {
        setSelectedTrip(null);
        setIsDetailOpen(false);
      }
    } catch (err) {
      addToast({
        type: 'error',
        message: err instanceof Error ? err.message : 'Failed to cancel trip',
      });
    } finally {
      setCancelling(null);
    }
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  if (loading) return <PageLoader />;

  if (error) {
    return (
      <EmptyState
        type="error"
        title="Failed to load trips"
        message={error}
        actionLabel="Retry"
        onAction={() => setRefreshKey((k) => k + 1)}
      />
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900">My Trips</h1>
          <p className="text-slate-500 mt-1">Manage your bookings and reservations</p>
        </div>
        <Badge variant="info">{trips.length} trip{trips.length !== 1 ? 's' : ''}</Badge>
      </div>

      {trips.length === 0 ? (
        <EmptyState
          type="trips"
          actionLabel="Book a Transfer"
          onAction={() => window.location.href = '/'}
        />
      ) : (
        <div className="space-y-4">
          {trips.map((trip) => (
            <Card key={trip.id} className="hover:shadow-md transition-shadow">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <Badge variant={statusVariant[trip.status] || 'default'}>
                      {trip.status}
                    </Badge>
                    <span className="text-xs font-mono text-slate-500">{trip.id}</span>
                  </div>

                  {trip.items[0] && (
                    <div className="flex items-center gap-2 text-sm text-slate-700 mb-1">
                      <MapPin size={14} className="text-slate-400 shrink-0" />
                      <span>
                        {String(trip.items[0].details?.from || 'N/A')} → {String(trip.items[0].details?.to || 'N/A')}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {formatDate(trip.createdAt)}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign size={12} />
                      ${trip.total} {trip.currency}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleViewDetails(trip)}
                  >
                    <Eye size={16} />
                    <span className="hidden sm:inline">View</span>
                  </Button>
                  {trip.status === 'confirmed' && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCancel(trip.id)}
                      isLoading={cancelling === trip.id}
                      className="text-red-500 hover:text-red-600 hover:bg-red-50"
                    >
                      <XCircle size={16} />
                      <span className="hidden sm:inline">Cancel</span>
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Trip Detail Modal */}
      <Modal
        isOpen={isDetailOpen}
        onClose={() => { setIsDetailOpen(false); setSelectedTrip(null); }}
        title="Trip Details"
        size="lg"
      >
        {selectedTrip && (
          <div className="space-y-5">
            <div className="bg-slate-50 rounded-xl p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Booking ID</span>
                <span className="text-sm font-mono font-semibold">{selectedTrip.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Status</span>
                <Badge variant={statusVariant[selectedTrip.status] || 'default'}>
                  {selectedTrip.status}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Created</span>
                <span className="text-sm font-medium">{formatDate(selectedTrip.createdAt)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-600">Total</span>
                <span className="text-lg font-bold text-primary">
                  ${selectedTrip.total} {selectedTrip.currency}
                </span>
              </div>
            </div>

            {selectedTrip.items.length > 0 && (
              <div>
                <h3 className="font-semibold text-slate-900 mb-3">Items</h3>
                <div className="space-y-3">
                  {selectedTrip.items.map((item) => (
                    <div key={item.tripItemId} className="bg-white border border-slate-200 rounded-xl p-4">
                      <div className="flex justify-between mb-2">
                        <span className="font-medium text-slate-900">{item.moduleName}</span>
                        <Badge variant={statusVariant[item.status] || 'default'}>
                          {item.status}
                        </Badge>
                      </div>
                      <div className="text-sm text-slate-600 space-y-1">
                        {item.details && typeof item.details === 'object' && Object.entries(item.details)
                          .filter(([k]) => !['from', 'to', 'price', 'currency'].includes(k))
                          .slice(0, 4)
                          .map(([key, val]) => (
                            <div key={key} className="flex justify-between">
                              <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                              <span className="font-medium text-slate-700">{String(val)}</span>
                            </div>
                          ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedTrip.status === 'confirmed' && (
              <div className="flex justify-end pt-2">
                <Button
                  variant="danger"
                  onClick={() => handleCancel(selectedTrip.id)}
                  isLoading={cancelling === selectedTrip.id}
                >
                  Cancel Booking
                </Button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

export default function MyTripsPage() {
  return (
    <ProtectedRoute>
      <TripsContent />
    </ProtectedRoute>
  );
}
