import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, PhoneCall, MessageCircle, Heart, Truck, Gift } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { WHATSAPP_NUMBER, BUSINESS_NAME } from '../data';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  activeSection: string;
  onScrollTo: (id: string) => void;
  wishlistCount: number;
  onOpenWishlist: () => void;
  onOpenTracker: () => void;
  onOpenSpin: () => void;
}

export default function Header({
  cartCount,
  onOpenCart,
  activeSection,
  onScrollTo,
  wishlistCount,
  onOpenWishlist,
  onOpenTracker,
  onOpenSpin
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Shop', id: 'shop' },
    { label: 'Laptops', id: 'laptops' },
    { label: 'Accessories', id: 'accessories' },
    { label: 'Housewares', id: 'housewares' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onScrollTo(id);
  };

  const handleWhatsAppGeneral = () => {
    const text = encodeURIComponent(`Hello ${BUSINESS_NAME}! I would like to make an inquiry about your products.`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank');
  };

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-brand-blue-dark/95 backdrop-blur-md shadow-lg border-b border-brand-gold/10 py-3'
            : 'bg-brand-blue-dark py-5 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button
              id="header-logo-btn"
              onClick={() => onScrollTo('home')}
              className="flex items-center space-x-3 text-left cursor-pointer group"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 bg-brand-gold flex items-center justify-center rounded-sm font-serif italic text-brand-blue-dark font-black text-lg transition-transform duration-300 group-hover:scale-105">
                A
              </div>
              <span className="text-sm sm:text-base font-serif font-bold tracking-widest uppercase text-white">
                AYB <span className="text-brand-gold italic font-semibold not-italic">Essentials</span>
              </span>
            </button>

            {/* Desktop Navigation */}
            <nav id="desktop-nav" className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-[11px] uppercase tracking-widest font-medium transition-all duration-200 hover:text-brand-gold cursor-pointer relative py-1 ${
                    activeSection === item.id
                      ? 'text-brand-gold font-bold'
                      : 'text-white/70'
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <motion.div
                      layoutId="activeNavLine"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center space-x-3 sm:space-x-4">
              {/* Spin & Win Promo Toggle */}
              <button
                id="spin-toggle-btn"
                onClick={onOpenSpin}
                className="p-2.5 text-white hover:text-brand-gold transition-colors focus:outline-none cursor-pointer rounded-full bg-brand-blue-light border border-white/5 hover:border-brand-gold/20"
                title="Daily Lucky Wheel"
                aria-label="Daily Lucky Wheel"
              >
                <Gift className="w-4.5 h-4.5 text-brand-gold animate-pulse" />
              </button>

              {/* Order Tracker Toggle */}
              <button
                id="tracker-toggle-btn"
                onClick={onOpenTracker}
                className="p-2.5 text-white hover:text-brand-gold transition-colors focus:outline-none cursor-pointer rounded-full bg-brand-blue-light border border-white/5 hover:border-brand-gold/20"
                title="Track Shipment"
                aria-label="Track Shipment"
              >
                <Truck className="w-4.5 h-4.5" />
              </button>

              {/* Wishlist Toggle */}
              <button
                id="wishlist-toggle-btn"
                onClick={onOpenWishlist}
                className="relative p-2.5 text-white hover:text-brand-gold transition-colors focus:outline-none cursor-pointer rounded-full bg-brand-blue-light border border-white/5 hover:border-brand-gold/20"
                title="Wishlist"
                aria-label="Wishlist"
              >
                <Heart className={`w-4.5 h-4.5 ${wishlistCount > 0 ? 'fill-brand-gold text-brand-gold' : ''}`} />
                <AnimatePresence>
                  {wishlistCount > 0 && (
                    <motion.span
                      id="wishlist-badge-count"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1.5 -right-1.5 bg-brand-gold text-brand-blue-dark text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-brand-blue-dark shadow-md"
                    >
                      {wishlistCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              {/* Cart Toggle */}
              <button
                id="cart-toggle-btn"
                onClick={onOpenCart}
                className="relative p-2.5 text-white hover:text-brand-gold transition-colors focus:outline-none cursor-pointer rounded-full bg-brand-blue-light border border-white/5 hover:border-brand-gold/20"
                aria-label="Shopping Cart"
              >
                <ShoppingCart className="w-4.5 h-4.5" />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      id="cart-badge-count"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1.5 -right-1.5 bg-brand-gold text-brand-blue-dark text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-brand-blue-dark shadow-md"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              {/* WhatsApp Button (Desktop) */}
              <button
                id="whatsapp-header-btn"
                onClick={handleWhatsAppGeneral}
                className="hidden xl:flex items-center space-x-2 bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-semibold px-4 py-2 rounded-full text-sm transition-all duration-300 transform hover:-translate-y-0.5 shadow-md shadow-brand-gold/10 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-brand-blue-dark" />
                <span>WhatsApp Order</span>
              </button>


              {/* Mobile Burger Menu Button */}
              <button
                id="mobile-menu-toggle"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 text-white hover:text-brand-gold transition-colors focus:outline-none cursor-pointer"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[65px] z-30 bg-brand-blue/98 backdrop-blur-lg border-b border-brand-gold/20 shadow-2xl lg:hidden max-h-[calc(100vh-65px)] overflow-y-auto"
          >
            <div className="px-4 py-6 space-y-3">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  id={`mobile-nav-${item.id}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left py-3 px-4 rounded-lg font-medium text-base transition-colors flex items-center justify-between cursor-pointer ${
                    activeSection === item.id
                      ? 'bg-brand-gold/10 text-brand-gold border-l-4 border-brand-gold pl-3'
                      : 'text-white hover:bg-white/5 hover:text-brand-gold'
                  }`}
                >
                  <span>{item.label}</span>
                </motion.button>
              ))}

              <div className="pt-4 border-t border-white/10 space-y-3">
                {/* Mobile Wishlist Link */}
                <button
                  id="mobile-wishlist-btn"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenWishlist();
                  }}
                  className="w-full flex items-center justify-center space-x-2 bg-[#050b18] hover:bg-white/5 border border-white/10 text-white font-bold py-3 rounded-lg transition-all cursor-pointer text-sm"
                >
                  <Heart className={`w-4 h-4 ${wishlistCount > 0 ? 'fill-brand-gold text-brand-gold' : ''}`} />
                  <span>Saved Favorites ({wishlistCount})</span>
                </button>

                {/* Mobile Tracker Link */}
                <button
                  id="mobile-tracker-btn"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenTracker();
                  }}
                  className="w-full flex items-center justify-center space-x-2 bg-[#050b18] hover:bg-white/5 border border-white/10 text-white font-bold py-3 rounded-lg transition-all cursor-pointer text-sm"
                >
                  <Truck className="w-4 h-4 text-brand-gold" />
                  <span>Live Shipment Tracker</span>
                </button>

                {/* Mobile Spin Wheel Link */}
                <button
                  id="mobile-spin-btn"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenSpin();
                  }}
                  className="w-full flex items-center justify-center space-x-2 bg-brand-gold/10 hover:bg-brand-gold/20 border border-brand-gold/20 text-brand-gold font-bold py-3 rounded-lg transition-all cursor-pointer text-sm"
                >
                  <Gift className="w-4 h-4 text-brand-gold animate-bounce" />
                  <span>Daily Spin Wheel (Free)</span>
                </button>

                <button
                  id="mobile-whatsapp-btn"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    handleWhatsAppGeneral();
                  }}
                  className="w-full flex items-center justify-center space-x-2 bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold py-3 rounded-xl transition-all cursor-pointer shadow-lg shadow-brand-gold/10"
                >
                  <MessageCircle className="w-5 h-5 fill-brand-blue-dark" />
                  <span>WhatsApp Order</span>
                </button>
                <div className="text-center text-xs text-white/50 pt-2 flex items-center justify-center space-x-2">
                  <PhoneCall className="w-3.5 h-3.5 text-brand-gold" />
                  <span>Support: 07088112308</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
