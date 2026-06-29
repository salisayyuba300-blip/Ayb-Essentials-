import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, Percent } from 'lucide-react';
import { motion } from 'motion/react';

interface SpecialOfferProps {
  onScrollTo: (id: string) => void;
}

export default function SpecialOffer({ onScrollTo }: SpecialOfferProps) {
  const [timeLeft, setTimeLeft] = useState({
    hours: 8,
    minutes: 42,
    seconds: 15
  });

  // Simple countdown ticking effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          // Reset to 12 hours for endless fun
          return { hours: 12, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <section id="special-offer" className="py-20 bg-brand-blue-dark relative overflow-hidden">
      {/* Visual Accents */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-blue-light/30 via-brand-blue-dark to-brand-blue-dark/90 opacity-90" />
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-[#0a1226]/80 backdrop-blur-md rounded-none p-8 sm:p-12 lg:p-16 border border-white/10 shadow-2xl relative">
          
          {/* Sparkle badge */}
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-gold text-brand-blue-dark text-[10px] font-bold px-4 py-1.5 rounded-sm shadow-lg flex items-center space-x-1.5 uppercase tracking-widest font-serif">
            <Percent className="w-3 h-3" />
            <span>Exclusive Promo</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Offer details */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <h2 id="special-offer-heading" className="text-3xl sm:text-4xl lg:text-5xl font-serif italic text-white leading-tight font-normal">
                Shop Now – <br />
                <span className="text-brand-gold not-italic font-bold">Limited Flash Deals</span> Is Live!
              </h2>
              <p className="text-white/60 font-light text-sm sm:text-base leading-relaxed">
                Unlock up to <span className="text-brand-gold font-bold">15% discount</span> on selected top-tier Laptops and modern Housewares. All promotional orders placed today receive priority standard shipping.
              </p>

              {/* Progress bar representing remaining stock */}
              <div className="space-y-2 max-w-sm mx-auto lg:mx-0">
                <div className="flex justify-between text-xs text-white/40 font-semibold">
                  <span>Deals Claimed: 84%</span>
                  <span>12 items remaining</span>
                </div>
                <div className="w-full bg-[#050b18] h-1.5 rounded-none overflow-hidden">
                  <div className="bg-brand-gold h-full w-[84%] rounded-none animate-pulse" />
                </div>
              </div>
            </div>

            {/* Countdown timer & action button */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center space-y-8 bg-[#050b18] border border-white/10 rounded-none p-6 sm:p-8">
              <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest font-serif">
                Offers Expire In:
              </span>

              {/* Countdown Numbers */}
              <div className="flex items-center space-x-3">
                {/* Hours */}
                <div className="flex flex-col items-center">
                  <div className="bg-[#0a1226] border border-white/10 rounded-sm px-4 py-3 min-w-[64px] text-center shadow-lg">
                    <span className="text-2xl sm:text-3xl font-bold font-serif text-brand-gold">
                      {formatNumber(timeLeft.hours)}
                    </span>
                  </div>
                  <span className="text-[9px] text-white/40 uppercase mt-1 font-bold">Hrs</span>
                </div>

                <span className="text-xl font-bold text-brand-gold font-serif animate-pulse">:</span>

                {/* Minutes */}
                <div className="flex flex-col items-center">
                  <div className="bg-[#0a1226] border border-white/10 rounded-sm px-4 py-3 min-w-[64px] text-center shadow-lg">
                    <span className="text-2xl sm:text-3xl font-bold font-serif text-brand-gold">
                      {formatNumber(timeLeft.minutes)}
                    </span>
                  </div>
                  <span className="text-[9px] text-white/40 uppercase mt-1 font-bold">Mins</span>
                </div>

                <span className="text-xl font-bold text-brand-gold font-serif animate-pulse">:</span>

                {/* Seconds */}
                <div className="flex flex-col items-center">
                  <div className="bg-[#0a1226] border border-white/10 rounded-sm px-4 py-3 min-w-[64px] text-center shadow-lg animate-pulse">
                    <span className="text-2xl sm:text-3xl font-bold font-serif text-brand-gold">
                      {formatNumber(timeLeft.seconds)}
                    </span>
                  </div>
                  <span className="text-[9px] text-white/40 uppercase mt-1 font-bold">Secs</span>
                </div>
              </div>

              {/* Instant Claim Button */}
              <button
                id="claim-offer-btn"
                onClick={() => onScrollTo('shop')}
                className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold uppercase tracking-widest py-3.5 px-6 rounded-sm text-xs transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>Claim Offer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
