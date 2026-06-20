'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle, ArrowRight, Loader2 } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/useToast';
import { api } from '@/lib/api';
import type { SearchResult } from '@/types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  transfer: SearchResult | null;
}

interface FormData {
  passengerName: string;
  phone: string;
  email: string;
  pickupDate: string;
  pickupTime: string;
  passengers: number;
  specialInstructions: string;
}

interface FormErrors {
  [key: string]: string;
}

const initialFormData: FormData = {
  passengerName: '',
  phone: '',
  email: '',
  pickupDate: '',
  pickupTime: '',
  passengers: 1,
  specialInstructions: '',
};

export default function BookingModal({ isOpen, onClose, transfer }: BookingModalProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: keyof FormData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validateStep1 = (): boolean => {
    const newErrors: FormErrors = {};
    if (!formData.passengerName.trim()) newErrors.passengerName = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
    else if (!/^[\d\s+\-()]{7,20}$/.test(formData.phone)) newErrors.phone = 'Invalid phone number';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.pickupDate) newErrors.pickupDate = 'Pickup date is required';
    if (!formData.pickupTime) newErrors.pickupTime = 'Pickup time is required';
    if (formData.passengers < 1) newErrors.passengers = 'At least 1 passenger';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handleConfirm = async () => {
    if (!transfer) return;

    if (!isAuthenticated) {
      addToast({ type: 'warning', message: 'Please login to complete your booking' });
      router.push('/login');
      return;
    }

    setIsSubmitting(true);
    try {
      // Step 1: Create trip
      const tripRes = await api.createTrip();
      const tripId = tripRes.data.id;

      // Step 2: Add trip item
      console.log('[Booking] full payload:', {
        vehicleType: transfer.type || 'sedan',
        from: transfer.from,
        to: transfer.to,
        price: transfer.price,
        currency: transfer.currency,
        title: transfer.title,
        passengerName: formData.passengerName,
        phone: formData.phone,
        email: formData.email,
        pickupDate: formData.pickupDate,
        pickupTime: formData.pickupTime,
        passengers: formData.passengers,
        specialInstructions: formData.specialInstructions,
      });
      await api.addTripItem(tripId, transfer.moduleId || 'airport-transfer', {
        vehicleType: transfer.type || 'sedan',
        from: transfer.from,
        to: transfer.to,
        price: transfer.price,
        currency: transfer.currency,
        title: transfer.title,
        passengerName: formData.passengerName,
        phone: formData.phone,
        email: formData.email,
        pickupDate: formData.pickupDate,
        pickupTime: formData.pickupTime,
        passengers: formData.passengers,
        specialInstructions: formData.specialInstructions,
      });

      // Step 3: Confirm trip
      const idempotencyKey = `book_${tripId}_${Date.now()}`;
      await api.confirmTrip(tripId, idempotencyKey);

      setStep(3);
      addToast({ type: 'success', message: 'Booking confirmed successfully!' });

      // Redirect to success page after brief delay
      setTimeout(() => {
        router.push(`/booking/success?tripId=${tripId}`);
        onClose();
      }, 1500);
    } catch (err) {
      addToast({
        type: 'error',
        message: err instanceof Error ? err.message : 'Booking failed',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setStep(1);
    setFormData(initialFormData);
    setErrors({});
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!transfer) return null;

  const totalSteps = 3;

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Book Your Transfer" size="lg">
      {/* Steps indicator */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div
              className={`
                w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold
                transition-all duration-300
                ${step > s ? 'bg-accent text-white' : ''}
                ${step === s ? 'bg-primary text-white ring-4 ring-primary/20' : ''}
                ${step < s ? 'bg-slate-100 text-slate-500' : ''}
              `}
            >
              {step > s ? <CheckCircle size={16} /> : s}
            </div>
            {s < totalSteps && (
              <div
                className={`flex-1 h-0.5 rounded transition-colors duration-300 ${
                  step > s ? 'bg-accent' : 'bg-slate-200'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Booking Form */}
      {step === 1 && (
        <div className="space-y-4">
          <div className="bg-slate-50 rounded-xl p-4 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-900">
                  {transfer.from} → {transfer.to}
                </p>
                {transfer.title && (
                  <p className="text-xs text-slate-600 mt-0.5">{transfer.title}</p>
                )}
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-slate-900">${transfer.price}</p>
                <p className="text-xs text-slate-400">{transfer.currency}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Passenger Name"
              placeholder="John Doe"
              value={formData.passengerName}
              onChange={(e) => handleChange('passengerName', e.target.value)}
              error={errors.passengerName}
            />
            <Input
              label="Phone"
              placeholder="+1 (555) 123-4567"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              error={errors.phone}
            />
            <Input
              label="Email"
              type="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              error={errors.email}
            />
            <Input
              label="Pickup Date"
              type="date"
              value={formData.pickupDate}
              onChange={(e) => handleChange('pickupDate', e.target.value)}
              error={errors.pickupDate}
            />
            <Input
              label="Pickup Time"
              type="time"
              value={formData.pickupTime}
              onChange={(e) => handleChange('pickupTime', e.target.value)}
              error={errors.pickupTime}
            />
            <Input
              label="Passengers"
              type="number"
              min={1}
              max={20}
              value={formData.passengers}
              onChange={(e) => handleChange('passengers', parseInt(e.target.value) || 1)}
              error={errors.passengers}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Special Instructions
            </label>
            <textarea
              placeholder="Luggage details, meeting point, etc."
              value={formData.specialInstructions}
              onChange={(e) => handleChange('specialInstructions', e.target.value)}
              rows={3}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none"
            />
          </div>

          <div className="flex justify-end pt-2">
            <Button onClick={handleNext} size="lg">
              Continue
              <ArrowRight size={18} />
            </Button>
          </div>
        </div>
      )}

      {/* Step 2: Summary & Confirm */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="bg-slate-50 rounded-xl p-5 space-y-3">
            <h3 className="font-semibold text-slate-900">Booking Summary</h3>
              <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Route</span>
                <span className="font-medium text-slate-900">
                  {transfer.from} → {transfer.to}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Vehicle</span>
                <span className="font-medium text-slate-900">{transfer.title || 'Standard'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Passenger</span>
                <span className="font-medium text-slate-900">{formData.passengerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Pickup</span>
                <span className="font-medium text-slate-900">
                  {formData.pickupDate} at {formData.pickupTime}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Passengers</span>
                <span className="font-medium text-slate-900">{formData.passengers}</span>
              </div>
              {formData.specialInstructions && (
                <div className="flex justify-between">
                  <span className="text-slate-600">Instructions</span>
                  <span className="font-medium text-slate-900 text-right max-w-[200px]">
                    {formData.specialInstructions}
                  </span>
                </div>
              )}
              <div className="border-t border-slate-200 pt-2 mt-2">
                <div className="flex justify-between">
                  <span className="text-slate-700 font-semibold">Total</span>
                  <span className="text-xl font-bold text-slate-900">
                    ${transfer.price} {transfer.currency}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <Button variant="ghost" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button onClick={handleConfirm} isLoading={isSubmitting} size="lg">
              {isSubmitting ? 'Confirming...' : 'Confirm Booking'}
            </Button>
          </div>
        </div>
      )}

      {/* Step 3: Success */}
      {step === 3 && (
        <div className="text-center py-8">
          <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-emerald-500" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 mb-2">Booking Confirmed!</h3>
          <p className="text-slate-600 mb-6">
            Your transfer has been booked successfully. Redirecting...
          </p>
          <div className="flex items-center justify-center gap-2">
            <Loader2 size={16} className="animate-spin-custom text-primary" />
            <span className="text-sm text-slate-400">Loading booking details</span>
          </div>
        </div>
      )}
    </Modal>
  );
}
