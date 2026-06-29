import React from 'react';
import { X, Heart, Trash2, ShoppingCart, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';
import { formatPrice } from './Products';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistItems: Product[];
  onRemoveFromWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
}

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlistItems,
  onRemoveFromWishlist,
  onAddToCart
}: WishlistDrawerProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            id="wishlist-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 cursor-pointer"
          />

          {/* Sliding Panel */}
          <motion.div
            id="wishlist-drawer-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#0a1226] shadow-2xl z-50 flex flex-col justify-between border-l border-white/10"
          >
            {/* Header */}
            <div className="bg-[#050b18] text-white p-6 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center space-x-3">
                <div className="bg-[#0a1226] border border-white/5 p-2 rounded-sm text-brand-gold">
                  <Heart className="w-5 h-5 fill-brand-gold text-brand-gold" />
                </div>
                <div>
                  <h3 className="text-base font-serif italic text-white">Your Saved Favorites</h3>
                  <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest font-serif">
                    {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved
                  </p>
                </div>
              </div>
              <button
                id="close-wishlist-btn"
                onClick={onClose}
                className="text-white/60 hover:text-brand-gold p-2 hover:bg-white/5 rounded-sm transition-all cursor-pointer"
                aria-label="Close Wishlist"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-none">
              <AnimatePresence mode="popLayout">
                {wishlistItems.length > 0 ? (
                  wishlistItems.map((product) => (
                    <motion.div
                      key={product.id}
                      id={`wishlist-item-${product.id}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 50 }}
                      className="flex items-center space-x-4 bg-[#050b18] border border-white/5 p-4 rounded-none relative group"
                    >
                      {/* Image */}
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-16 h-16 rounded-sm object-cover border border-white/10"
                        referrerPolicy="no-referrer"
                      />

                      {/* Details */}
                      <div className="flex-1 min-w-0 space-y-1">
                        <h4 className="text-sm font-serif italic text-white truncate">
                          {product.name}
                        </h4>
                        <p className="text-[10px] text-white/40 uppercase font-serif tracking-wider font-semibold">
                          {product.category}
                        </p>
                        <p className="text-sm font-bold text-brand-gold">
                          {formatPrice(product.price)}
                        </p>
                      </div>

                      {/* Action buttons */}
                      <div className="flex flex-col items-end space-y-3">
                        <button
                          id={`remove-wishlist-item-${product.id}`}
                          onClick={() => onRemoveFromWishlist(product.id)}
                          className="text-white/40 hover:text-rose-400 p-1 rounded-sm transition-colors cursor-pointer"
                          title="Remove from favorites"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>

                        <button
                          id={`add-to-cart-from-wishlist-${product.id}`}
                          onClick={() => {
                            onAddToCart(product);
                            onRemoveFromWishlist(product.id);
                          }}
                          className="bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold p-1.5 rounded-sm transition-all cursor-pointer flex items-center justify-center"
                          title="Move to Cart"
                        >
                          <ShoppingCart className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center py-20 space-y-4">
                    <div className="bg-[#050b18] border border-white/5 p-6 rounded-sm text-brand-gold/60">
                      <Heart className="w-12 h-12" />
                    </div>
                    <h4 className="text-lg font-serif italic text-white">Your Wishlist is Empty</h4>
                    <p className="text-xs text-white/40 max-w-xs font-light">
                      Save items you love to keep track of them and move them to cart later!
                    </p>
                    <button
                      onClick={onClose}
                      className="bg-[#050b18] border border-white/10 hover:border-brand-gold hover:text-brand-blue-dark text-white font-bold py-2.5 px-6 rounded-sm text-xs transition-colors cursor-pointer uppercase tracking-widest font-serif"
                    >
                      Browse Products
                    </button>
                  </div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer Summary & Cart Transfer */}
            {wishlistItems.length > 0 && (
              <div className="border-t border-white/10 p-6 bg-[#050b18] space-y-3">
                <button
                  id="add-all-wishlist-to-cart-btn"
                  onClick={() => {
                    wishlistItems.forEach(item => onAddToCart(item));
                    wishlistItems.forEach(item => onRemoveFromWishlist(item.id));
                    onClose();
                  }}
                  className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold py-3.5 px-6 rounded-sm text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center space-x-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Move All To Cart</span>
                </button>
                <p className="text-[10px] text-center text-white/40 font-light">
                  Transfer items to your shopping cart to complete your orders.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
