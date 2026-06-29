import React from 'react';
import { X, Scale, Star, ShoppingCart, Trash2, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';
import { formatPrice } from './Products';

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  comparedProducts: Product[];
  onRemoveFromCompare: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export default function CompareModal({
  isOpen,
  onClose,
  comparedProducts,
  onRemoveFromCompare,
  onAddToCart
}: CompareModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          {/* Backdrop Overlay */}
          <motion.div
            id="compare-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            id="compare-modal-card"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 280 }}
            className="bg-[#0a1226] border border-white/10 w-full max-w-4xl shadow-2xl relative p-6 sm:p-8 z-10 overflow-hidden"
          >
            {/* Close button */}
            <button
              id="close-compare-modal"
              onClick={onClose}
              className="absolute top-4 right-4 text-white/40 hover:text-brand-gold p-2 hover:bg-white/5 rounded-sm cursor-pointer transition-all border border-white/5"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="space-y-1.5 mb-8">
              <span className="text-[10px] font-bold text-brand-gold uppercase tracking-widest font-serif flex items-center">
                <Scale className="w-3.5 h-3.5 mr-1.5" />
                Technical Side-by-Side
              </span>
              <h3 className="text-xl sm:text-2xl font-serif italic text-white font-normal leading-tight">
                Product Comparison Showdown
              </h3>
              <p className="text-xs text-white/50 font-light">
                Compare models, price metrics, core ratings, and technical specifications directly to find your perfect fit.
              </p>
            </div>

            {/* Compared Products Grid Table */}
            {comparedProducts.length > 0 ? (
              <div className="overflow-x-auto scrollbar-none border border-white/10 bg-[#050b18]">
                <table className="w-full text-left border-collapse table-fixed min-w-[600px]">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="w-1/4 p-4 text-[10px] uppercase tracking-wider font-bold text-white/40 font-serif">Spec Metrics</th>
                      {comparedProducts.map(p => (
                        <th key={p.id} className="p-4 relative">
                          <button
                            id={`remove-compare-${p.id}`}
                            onClick={() => onRemoveFromCompare(p.id)}
                            className="absolute top-2 right-2 text-white/40 hover:text-rose-400 p-1 rounded-sm cursor-pointer"
                            title="Remove from comparison"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                          
                          <div className="space-y-2 pt-2">
                            <img
                              src={p.image}
                              alt={p.name}
                              className="w-16 h-16 object-cover rounded-sm border border-white/10 mx-auto"
                              referrerPolicy="no-referrer"
                            />
                            <p className="text-xs font-serif italic text-white text-center line-clamp-2">{p.name}</p>
                          </div>
                        </th>
                      ))}
                      {/* Empty cells if fewer than 3 products compared */}
                      {comparedProducts.length < 3 && 
                        [...Array(3 - comparedProducts.length)].map((_, i) => (
                          <th key={i} className="p-4 text-center text-white/20 text-xs font-light">
                            Empty Slot
                          </th>
                        ))
                      }
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-xs text-white/80">
                    {/* Row 1: Price */}
                    <tr>
                      <td className="p-4 font-bold text-white/50 bg-[#0a1226]/50">Regular Price</td>
                      {comparedProducts.map(p => (
                        <td key={p.id} className="p-4 text-center">
                          <span className="text-brand-gold font-serif font-bold text-sm">
                            {formatPrice(p.price)}
                          </span>
                          {p.originalPrice && (
                            <span className="block text-[10px] text-white/35 line-through">
                              {formatPrice(p.originalPrice)}
                            </span>
                          )}
                        </td>
                      ))}
                      {comparedProducts.length < 3 && 
                        [...Array(3 - comparedProducts.length)].map((_, i) => (
                          <td key={i} className="p-4 text-center text-white/10">-</td>
                        ))
                      }
                    </tr>

                    {/* Row 2: Category */}
                    <tr>
                      <td className="p-4 font-bold text-white/50 bg-[#0a1226]/50">Category</td>
                      {comparedProducts.map(p => (
                        <td key={p.id} className="p-4 text-center uppercase tracking-wider text-[10px] font-semibold text-white/70">
                          {p.category}
                        </td>
                      ))}
                      {comparedProducts.length < 3 && 
                        [...Array(3 - comparedProducts.length)].map((_, i) => (
                          <td key={i} className="p-4 text-center text-white/10">-</td>
                        ))
                      }
                    </tr>

                    {/* Row 3: Rating */}
                    <tr>
                      <td className="p-4 font-bold text-white/50 bg-[#0a1226]/50">Reviews & Rating</td>
                      {comparedProducts.map(p => (
                        <td key={p.id} className="p-4 text-center">
                          <div className="flex items-center justify-center space-x-1 mb-1 text-brand-gold">
                            <Star className="w-3.5 h-3.5 fill-brand-gold" />
                            <span className="font-bold">{p.rating}</span>
                          </div>
                          <span className="text-[10px] text-white/40">({p.reviewsCount} Reviews)</span>
                        </td>
                      ))}
                      {comparedProducts.length < 3 && 
                        [...Array(3 - comparedProducts.length)].map((_, i) => (
                          <td key={i} className="p-4 text-center text-white/10">-</td>
                        ))
                      }
                    </tr>

                    {/* Row 4: Specs */}
                    <tr>
                      <td className="p-4 font-bold text-white/50 bg-[#0a1226]/50 valign-top">Core Specs</td>
                      {comparedProducts.map(p => (
                        <td key={p.id} className="p-4 text-left">
                          <ul className="space-y-1 text-[10px] text-white/60 font-light">
                            {p.specs.slice(0, 4).map((sp, idx) => (
                              <li key={idx} className="flex items-start">
                                <span className="text-brand-gold mr-1">•</span>
                                <span>{sp}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                      ))}
                      {comparedProducts.length < 3 && 
                        [...Array(3 - comparedProducts.length)].map((_, i) => (
                          <td key={i} className="p-4 text-center text-white/10">-</td>
                        ))
                      }
                    </tr>

                    {/* Row 5: Availability */}
                    <tr>
                      <td className="p-4 font-bold text-white/50 bg-[#0a1226]/50">Availability</td>
                      {comparedProducts.map(p => (
                        <td key={p.id} className="p-4 text-center">
                          <span className="inline-flex items-center text-[9px] font-bold text-emerald-400 bg-emerald-500/5 px-2 py-0.5 border border-emerald-500/15">
                            <CheckCircle2 className="w-3 h-3 mr-1" /> IN STOCK
                          </span>
                        </td>
                      ))}
                      {comparedProducts.length < 3 && 
                        [...Array(3 - comparedProducts.length)].map((_, i) => (
                          <td key={i} className="p-4 text-center text-white/10">-</td>
                        ))
                      }
                    </tr>

                    {/* Row 6: Buy Actions */}
                    <tr>
                      <td className="p-4 font-bold text-white/50 bg-[#0a1226]/50">Direct Purchase</td>
                      {comparedProducts.map(p => (
                        <td key={p.id} className="p-4 text-center">
                          <button
                            id={`add-cart-compare-${p.id}`}
                            onClick={() => {
                              onAddToCart(p);
                              onClose();
                            }}
                            className="bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold py-2 px-3.5 text-[10px] uppercase tracking-wider rounded-sm cursor-pointer transition-colors inline-flex items-center space-x-1"
                          >
                            <ShoppingCart className="w-3 h-3" />
                            <span>Add To Cart</span>
                          </button>
                        </td>
                      ))}
                      {comparedProducts.length < 3 && 
                        [...Array(3 - comparedProducts.length)].map((_, i) => (
                          <td key={i} className="p-4 text-center text-white/10">-</td>
                        ))
                      }
                    </tr>
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-10 text-white/40">
                <p className="text-xs">Select up to 3 products in the catalog to begin side-by-side spec comparison.</p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
