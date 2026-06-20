'use client';

import { MapPin, Star } from 'lucide-react';
import type { PopularDestination } from '@/types';

const destinations: PopularDestination[] = [
  {
    city: 'Dubai',
    country: 'United Arab Emirates',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80',
    price: 45,
    slug: 'dubai',
  },
  {
    city: 'London',
    country: 'United Kingdom',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&q=80',
    price: 55,
    slug: 'london',
  },
  {
    city: 'Singapore',
    country: 'Singapore',
    image: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&q=80',
    price: 35,
    slug: 'singapore',
  },
  {
    city: 'New York',
    country: 'United States',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&q=80',
    price: 65,
    slug: 'new-york',
  },
  {
    city: 'Tokyo',
    country: 'Japan',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80',
    price: 50,
    slug: 'tokyo',
  },
  {
    city: 'Paris',
    country: 'France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80',
    price: 40,
    slug: 'paris',
  },
];

export default function DestinationsSection() {
  return (
    <section className="py-16 md:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
              Popular Destinations
            </h2>
            <p className="text-lg text-slate-600">
              Most booked airport transfers this month
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-1 text-sm text-slate-400">
            <MapPin size={14} />
            <span>Worldwide</span>
          </div>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((dest) => (
            <div
              key={dest.slug}
              className="group relative rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center group-hover:scale-110 transition-transform duration-500"
                  style={{ backgroundImage: `url(${dest.image})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <h3 className="text-lg font-bold">{dest.city}</h3>
                <p className="text-sm text-white/80">{dest.country}</p>
              </div>
              <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5 text-sm font-bold text-slate-900 shadow-sm">
                From ${dest.price}
              </div>
              <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-sm rounded-lg px-2 py-1 text-xs font-medium text-white flex items-center gap-1">
                <Star size={10} className="text-accent" />
                4.8
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
