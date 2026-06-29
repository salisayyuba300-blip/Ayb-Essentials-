import React from 'react';
import { ArrowRight, Sparkles, ShoppingBag, PhoneCall } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onScrollTo: (id: string) => void;
}

export default function Hero({ onScrollTo }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-brand-blue-dark pt-24 pb-16 flex items-center overflow-hidden"
    >
      {/* Decorative Gold Radial Glows */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-brand-gold/15 rounded-full blur-3xl pointer-events-none" />
      
      {/* Subtle Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(212,175,55,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.015)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
            {/* Tagline */}
            <motion.div
              id="hero-tagline"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block px-3 py-1 border border-brand-gold/30 text-brand-gold text-[10px] uppercase tracking-widest rounded-sm"
            >
              Premium Home & Tech
            </motion.div>

            {/* Headline */}
            <div className="space-y-4">
              <motion.h1
                id="hero-headline"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-serif leading-[1.1] text-white italic font-normal"
              >
                Upgrade Your <br />
                <span className="text-brand-gold not-italic font-bold">Lifestyle & Space</span> <br />
                with Quality.
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                id="hero-subheadline"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-white/60 text-base sm:text-lg max-w-md mx-auto lg:mx-0 leading-relaxed font-light"
              >
                Reliable laptops, premium accessories, and designer housewares curated for the modern professional.
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div
              id="hero-cta-group"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                id="hero-shop-btn"
                onClick={() => onScrollTo('shop')}
                className="w-full sm:w-auto px-10 py-4 bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold uppercase text-xs tracking-widest rounded-sm transition-colors cursor-pointer flex items-center justify-center space-x-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Shop Now</span>
              </button>

              <button
                id="hero-contact-btn"
                onClick={() => onScrollTo('contact')}
                className="w-full sm:w-auto px-10 py-4 border border-white/20 hover:border-white hover:bg-white/5 text-white font-bold uppercase text-xs tracking-widest rounded-sm transition-all cursor-pointer flex items-center justify-center space-x-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Contact Us</span>
              </button>
            </motion.div>

            {/* Quick Stats Banner */}
            <motion.div
              id="hero-quick-stats"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 text-center lg:text-left"
            >
              <div>
                <p className="text-2xl font-bold font-display text-white">100%</p>
                <p className="text-xs text-slate-400 font-sans">Genuine Brand</p>
              </div>
              <div className="border-x border-white/10 px-4">
                <p className="text-2xl font-bold font-display text-white">24h</p>
                <p className="text-xs text-slate-400 font-sans">Fast Delivery</p>
              </div>
              <div>
                <p className="text-2xl font-bold font-display text-white">48h</p>
                <p className="text-xs text-slate-400 font-sans">Return Guarantee</p>
              </div>
            </motion.div>
          </div>

          {/* Hero Right Composition */}
          <div className="lg:col-span-6 relative mt-10 lg:mt-0 flex justify-center items-center">
            <motion.div
              id="hero-composition-wrapper"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-[480px] h-[480px]"
            >
              {/* Central Glowing Shield */}
              <div className="absolute inset-12 bg-gradient-to-tr from-brand-gold/10 to-brand-blue-light rounded-full blur-2xl animate-pulse" />

              {/* Main Laptop Image Card */}
              <motion.div
                id="hero-img-card-laptops"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="absolute top-0 right-4 w-64 h-48 bg-brand-blue rounded-2xl p-2 shadow-2xl border border-white/10 overflow-hidden group cursor-pointer"
                onClick={() => onScrollTo('laptops')}
              >
                <div className="relative w-full h-full rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1496181130207-d33279644ba4?auto=format&fit=crop&q=80&w=600"
                    alt="Premium Laptop Setup"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-dark/90 via-transparent to-transparent flex items-end p-3">
                    <span className="text-xs font-semibold text-brand-gold font-display bg-brand-blue-dark/80 px-2 py-1 rounded-md border border-brand-gold/20">
                      Elite Laptops
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Accessories Card */}
              <motion.div
                id="hero-img-card-accessories"
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-10 left-0 w-56 h-40 bg-brand-blue rounded-2xl p-2 shadow-2xl border border-white/10 overflow-hidden group cursor-pointer"
                onClick={() => onScrollTo('accessories')}
              >
                <div className="relative w-full h-full rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&q=80&w=600"
                    alt="Premium Mechanical Keyboard"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-dark/90 via-transparent to-transparent flex items-end p-3">
                    <span className="text-xs font-semibold text-brand-gold font-display bg-brand-blue-dark/80 px-2 py-1 rounded-md border border-brand-gold/20">
                      Smart Accessories
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Housewares Card */}
              <motion.div
                id="hero-img-card-housewares"
                animate={{ x: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 0.2 }}
                className="absolute bottom-24 right-0 w-48 h-44 bg-brand-blue rounded-2xl p-2 shadow-2xl border border-white/10 overflow-hidden group cursor-pointer"
                onClick={() => onScrollTo('housewares')}
              >
                <div className="relative w-full h-full rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&q=80&w=600"
                    alt="Premium Housewares"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-blue-dark/90 via-transparent to-transparent flex items-end p-3">
                    <span className="text-xs font-semibold text-brand-gold font-display bg-brand-blue-dark/80 px-2 py-1 rounded-md border border-brand-gold/20">
                      Modern Home
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Float badge */}
              <motion.div
                id="hero-floating-badge"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/3 -translate-y-1/2 bg-gradient-to-r from-brand-gold to-brand-gold-dark text-brand-blue-dark text-xs font-bold px-4 py-2.5 rounded-full shadow-xl flex items-center space-x-1 border border-white/20"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue-dark opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-blue-dark"></span>
                </span>
                <span>Special Offers Active</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
