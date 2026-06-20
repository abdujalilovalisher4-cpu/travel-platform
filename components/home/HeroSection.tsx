'use client';

import { Shield, Clock, Star } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/10 text-white/90 text-sm font-medium mb-6 backdrop-blur-sm">
            <Shield size={14} className="text-accent" />
            Trusted by 10,000+ travelers worldwide
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
            Your Journey
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-accent">
              Starts Here
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            Book reliable airport transfers and travel services with ease.
            Fast, comfortable, and affordable transportation wherever you go.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-slate-400">
            <div className="flex items-center gap-2">
              <Clock size={16} className="text-accent" />
              <span>24/7 Support</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield size={16} className="text-accent" />
              <span>Secure Booking</span>
            </div>
            <div className="flex items-center gap-2">
              <Star size={16} className="text-accent" />
              <span>4.8/5 Rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
