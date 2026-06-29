import React from 'react';
import { X, Star, ShoppingCart, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';
import { formatPrice } from './Products';

interface ProductQuickViewProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export default function ProductQuickView({
  product,
  onClose,
  onAddToCart,
  onBuyNow
}: ProductQuickViewProps) {
  return (
    <AnimatePresence>
      {product && (
        <>
          {/* Backdrop */}
          <motion.div
            id="quickview-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-blue-dark/80 z-50 backdrop-blur-xs cursor-pointer"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              id="quickview-modal-panel"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 280 }}
              className="bg-[#0a1226] rounded-none overflow-hidden w-full max-w-4xl shadow-2xl relative border border-white/10 flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button
                id="close-quickview-btn"
                onClick={onClose}
                className="absolute top-4 right-4 bg-[#050b18]/90 backdrop-blur-md hover:bg-brand-gold text-white hover:text-brand-blue-dark p-2.5 rounded-none shadow-lg z-10 transition-all cursor-pointer border border-white/10"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Column: Image with category tagline */}
              <div className="md:w-1/2 relative bg-[#050b18] min-h-[300px] md:min-h-[450px]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Category overlay Tag */}
                <div className="absolute bottom-6 left-6 bg-[#050b18]/95 border border-brand-gold/20 px-4 py-2 rounded-none text-[10px] font-bold text-brand-gold uppercase tracking-widest font-serif shadow-md">
                  {product.category} Collection
                </div>
              </div>

              {/* Right Column: Information & specs list */}
              <div className="md:w-1/2 p-8 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  
                  {/* Rating Stars */}
                  <div className="flex items-center space-x-1.5">
                    <div className="flex text-brand-gold">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            i < Math.floor(product.rating)
                              ? 'fill-brand-gold text-brand-gold'
                              : 'text-white/10'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-white/40 font-semibold pl-1">
                      {product.rating} ({product.reviewsCount} Reviews)
                    </span>
                  </div>

                  {/* Product Title */}
                  <h3 className="text-2xl sm:text-3xl font-serif italic text-white leading-snug font-normal">
                    {product.name}
                  </h3>

                  {/* Price display with discount details */}
                  <div className="flex items-baseline space-x-3">
                    <span className="text-2xl sm:text-3xl font-bold text-brand-gold font-serif">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-white/30 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                  </div>

                  <hr className="border-white/5" />

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-white/60 font-light font-sans leading-relaxed">
                    {product.description}
                  </p>

                  {/* Specifications checklist */}
                  <div className="space-y-2.5">
                    <h4 className="text-[10px] font-bold font-serif text-white/40 uppercase tracking-widest">
                      Product Specifications
                    </h4>
                    <ul className="grid grid-cols-1 gap-2">
                      {product.specs.map((spec, i) => (
                        <li key={i} className="flex items-start text-xs text-white/60 font-light font-sans">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-gold shrink-0 mr-2.5 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Footer and Cart Triggers */}
                <div className="pt-6 border-t border-white/5 space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-white/40 font-semibold flex items-center">
                      Availability:
                      <span className="ml-2 text-emerald-400 bg-emerald-500/5 px-2 py-0.5 rounded-none border border-emerald-500/20 font-bold flex items-center">
                        <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-1 animate-pulse"></span>
                        In Stock & Ready
                      </span>
                    </span>
                    <span className="text-white/40 font-semibold">
                      Model ID: <span className="text-brand-gold font-mono uppercase">{product.id}</span>
                    </span>
                  </div>

                  {/* Dynamic CTA Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      id="quickview-add-cart-btn"
                      onClick={() => {
                        onAddToCart(product);
                        onClose();
                      }}
                      className="w-full bg-[#050b18] hover:bg-white/5 text-white border border-white/10 hover:border-brand-gold/30 hover:text-brand-gold font-bold py-3.5 rounded-none text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center space-x-2"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Add To Cart</span>
                    </button>
                    <button
                      id="quickview-buy-now-btn"
                      onClick={() => {
                        onBuyNow(product);
                        onClose();
                      }}
                      className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold py-3.5 rounded-none text-xs uppercase tracking-widest transition-all cursor-pointer shadow-md shadow-brand-gold/15 flex items-center justify-center space-x-2"
                    >
                      <span>Buy Now</span>
                    </button>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
