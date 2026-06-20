'use client';

import { Car, Clock, CreditCard, HeadphonesIcon, MapPin, Shield } from 'lucide-react';

const features = [
  {
    icon: Car,
    title: 'Wide Vehicle Selection',
    description: 'Choose from sedans, SUVs, vans, and luxury vehicles for any group size.',
  },
  {
    icon: Clock,
    title: 'Real-Time Tracking',
    description: 'Track your driver in real-time and get accurate ETAs for peace of mind.',
  },
  {
    icon: CreditCard,
    title: 'Best Price Guarantee',
    description: 'Competitive pricing with no hidden fees. We match any legitimate offer.',
  },
  {
    icon: Shield,
    title: 'Safe & Insured',
    description: 'All rides are fully insured and drivers are background-checked.',
  },
  {
    icon: HeadphonesIcon,
    title: '24/7 Customer Support',
    description: 'Our support team is available around the clock to help with any issues.',
  },
  {
    icon: MapPin,
    title: 'Global Coverage',
    description: 'Services available at major airports and cities worldwide.',
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Why Choose TravelBee?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            We make airport transfers seamless and stress-free with top-notch service
            and competitive prices.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl border border-slate-200 bg-white hover:shadow-lg hover:border-slate-300 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <feature.icon size={22} className="text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
