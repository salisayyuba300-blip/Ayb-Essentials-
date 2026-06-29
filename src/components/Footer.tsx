import React from 'react';
import { Facebook, Instagram, Twitter, PhoneCall, MessageCircle, Heart, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import { PHONE_DISPLAY, BUSINESS_NAME, WHATSAPP_NUMBER } from '../data';

interface FooterProps {
  onScrollTo: (id: string) => void;
  onOpenAdmin: () => void;
}

export default function Footer({ onScrollTo, onOpenAdmin }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleSocialClick = (platform: string) => {
    let url = '#';
    if (platform === 'whatsapp') {
      url = `https://wa.me/${WHATSAPP_NUMBER}`;
    } else if (platform === 'facebook') {
      url = 'https://facebook.com';
    } else if (platform === 'instagram') {
      url = 'https://instagram.com';
    } else if (platform === 'twitter') {
      url = 'https://twitter.com';
    }
    window.open(url, '_blank');
  };

  return (
    <footer id="footer-section" className="bg-[#040912] text-slate-300 pt-20 pb-10 border-t border-brand-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/5">
          
          {/* Brand Col */}
          <div className="space-y-6">
            <span className="text-xl font-serif italic tracking-tight text-white block">
              AYB <span className="text-brand-gold not-italic font-bold font-sans text-xs uppercase tracking-widest ml-1">Essentials</span>
            </span>
            <p className="text-xs text-white/50 font-light font-sans leading-relaxed">
              Premium retailer of high-performance laptops, professional computer accessories, and luxurious, durable housewares curated for modern comfort.
            </p>
            <div className="space-y-2">
              <a
                id="footer-phone-cta"
                href={`tel:${PHONE_DISPLAY}`}
                className="flex items-center space-x-2.5 text-xs text-white/50 hover:text-brand-gold transition-colors cursor-pointer"
              >
                <PhoneCall className="w-4 h-4 text-brand-gold" />
                <span>Call Us: {PHONE_DISPLAY}</span>
              </a>
              <button
                id="footer-whatsapp-cta"
                onClick={() => handleSocialClick('whatsapp')}
                className="flex items-center space-x-2.5 text-xs text-white/50 hover:text-emerald-400 transition-colors cursor-pointer text-left"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400 fill-emerald-400/10" />
                <span>Order via WhatsApp</span>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-[10px] font-bold font-serif text-white uppercase tracking-widest border-l border-brand-gold pl-3">
              Quick Links
            </h4>
            <ul className="space-y-3 text-[10px] tracking-widest uppercase font-serif">
              {['home', 'shop', 'about', 'contact'].map((link) => (
                <li key={link}>
                  <button
                    id={`footer-nav-${link}`}
                    onClick={() => onScrollTo(link)}
                    className="hover:text-brand-gold cursor-pointer transition-colors capitalize font-medium flex items-center group text-white/60"
                  >
                    <span className="h-[1px] w-0 group-hover:w-2 bg-brand-gold mr-0 group-hover:mr-2 transition-all" />
                    <span className="capitalize">{link}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories links */}
          <div className="space-y-6">
            <h4 className="text-[10px] font-bold font-serif text-white uppercase tracking-widest border-l border-brand-gold pl-3">
              Store Collections
            </h4>
            <ul className="space-y-3 text-[10px] tracking-widest uppercase font-serif">
              {[
                { label: 'Elite Laptops', id: 'laptops' },
                { label: 'Keyboards & Mice', id: 'accessories' },
                { label: 'Modern Housewares', id: 'housewares' }
              ].map((item) => (
                <li key={item.id}>
                  <button
                    id={`footer-cat-${item.id}`}
                    onClick={() => onScrollTo('shop')}
                    className="hover:text-brand-gold cursor-pointer transition-colors font-medium flex items-center group text-white/60"
                  >
                    <span className="h-[1px] w-0 group-hover:w-2 bg-brand-gold mr-0 group-hover:mr-2 transition-all" />
                    <span>{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Social */}
          <div className="space-y-6">
            <h4 className="text-[10px] font-bold font-serif text-white uppercase tracking-widest border-l border-brand-gold pl-3">
              Connect With Us
            </h4>
            <p className="text-xs text-white/50 font-light font-sans">
              Follow our social channels to get instant notifications about fresh arrivals and promotional discounts.
            </p>
            
            {/* Social Grid */}
            <div className="flex items-center space-x-3 pt-2">
              {[
                { icon: <Facebook className="w-4 h-4" />, name: 'facebook' },
                { icon: <Instagram className="w-4 h-4" />, name: 'instagram' },
                { icon: <Twitter className="w-4 h-4" />, name: 'twitter' },
                { icon: <MessageCircle className="w-4 h-4 fill-white/10" />, name: 'whatsapp' }
              ].map((soc) => (
                <button
                  key={soc.name}
                  id={`footer-social-${soc.name}`}
                  onClick={() => handleSocialClick(soc.name)}
                  className="bg-[#050b18] hover:bg-brand-gold hover:text-brand-blue-dark text-slate-300 p-2.5 rounded-none border border-white/5 shadow-md transition-all cursor-pointer"
                  aria-label={`Follow us on ${soc.name}`}
                >
                  {soc.icon}
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Lower Credits Column */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-light">
          <div>
            <p>&copy; {currentYear} {BUSINESS_NAME}. All Rights Reserved.</p>
          </div>
          
          {/* Quick Legal Links */}
          <div className="flex items-center space-x-6">
            <button id="privacy-policy-btn" className="hover:text-brand-gold cursor-pointer transition-colors">Privacy Policy</button>
            <button id="terms-of-service-btn" className="hover:text-brand-gold cursor-pointer transition-colors">Terms of Service</button>
            <button
              id="admin-portal-footer-btn"
              onClick={onOpenAdmin}
              className="hover:text-brand-gold cursor-pointer transition-colors flex items-center space-x-1 font-semibold text-white/50 hover:text-white"
              title="Secure Admin Portal"
            >
              <Shield className="w-3.5 h-3.5 text-brand-gold" />
              <span>Admin Console</span>
            </button>
          </div>

          <div className="flex items-center">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-brand-gold fill-brand-gold mx-1 animate-pulse" />
            <span>for AYB Essentials</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
