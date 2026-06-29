import React, { useState, useMemo } from 'react';
import { Search, Star, Eye, ShoppingCart, SlidersHorizontal, Heart, Scale, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';

interface ProductsProps {
  productsList: Product[];
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onQuickView: (product: Product) => void;
  selectedCategory: 'all' | 'laptops' | 'accessories' | 'housewares';
  setSelectedCategory: (category: 'all' | 'laptops' | 'accessories' | 'housewares') => void;
  wishlist: Product[];
  onToggleWishlist: (product: Product) => void;
  compareList: Product[];
  onToggleCompare: (product: Product) => void;
  onOpenCompare: () => void;
}

export const formatPrice = (price: number) => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0
  }).format(price);
};

export default function Products({
  productsList,
  onAddToCart,
  onBuyNow,
  onQuickView,
  selectedCategory,
  setSelectedCategory,
  wishlist,
  onToggleWishlist,
  compareList,
  onToggleCompare,
  onOpenCompare
}: ProductsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'priceLow' | 'priceHigh' | 'rating'>('featured');

  const categoriesList: { id: 'all' | 'laptops' | 'accessories' | 'housewares'; label: string }[] = [
    { id: 'all', label: 'All Products' },
    { id: 'laptops', label: 'Laptops' },
    { id: 'accessories', label: 'Accessories' },
    { id: 'housewares', label: 'Housewares' }
  ];

  // Filter & Search & Sort logic
  const filteredProducts = useMemo(() => {
    let result = [...productsList];

    // Filter by Category
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Filter by Search Query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query) ||
        p.specs.some(s => s.toLowerCase().includes(query))
      );
    }

    // Sort
    if (sortBy === 'priceLow') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'priceHigh') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      // featured - put isFeatured first, then tag-based, then default
      result.sort((a, b) => {
        if (a.isFeatured && !b.isFeatured) return -1;
        if (!a.isFeatured && b.isFeatured) return 1;
        return 0;
      });
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <section id="shop" className="py-24 bg-brand-blue-dark relative border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 space-y-4 md:space-y-0">
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <span className="text-[10px] font-bold text-brand-gold uppercase tracking-widest font-serif bg-brand-gold/5 border border-brand-gold/20 px-3 py-1 rounded-sm">
              Our Curated Showcase
            </span>
            <h2 id="shop-heading" className="text-3xl sm:text-4xl font-serif italic text-white tracking-tight">
              Featured Premium Products
            </h2>
            <p className="text-white/60 font-light text-sm">
              Discover reliable tech setups and elegant homewares with standard 48-Hour Return Guarantee and instant delivery.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <input
              id="product-search-input"
              type="text"
              placeholder="Search products, specifications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#0a1226] border border-white/10 focus:border-brand-gold rounded-sm py-3 pl-11 pr-4 text-sm text-white placeholder-white/40 outline-none transition-all shadow-sm focus:shadow-md"
            />
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-white/40" />
          </div>
        </div>

        {/* Filters and Sorters Panel */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-8 border-b border-white/10">
          {/* Category Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {categoriesList.map((cat) => (
              <button
                key={cat.id}
                id={`filter-tab-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-sm text-[11px] uppercase tracking-wider font-semibold whitespace-nowrap cursor-pointer transition-all duration-300 ${
                  selectedCategory === cat.id
                    ? 'bg-brand-gold text-brand-blue-dark border border-brand-gold'
                    : 'bg-[#0a1226] text-white/70 border border-white/5 hover:border-brand-gold/30 hover:text-brand-gold'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Sorting Dropdown */}
          <div className="flex items-center space-x-3 self-end lg:self-auto bg-[#0a1226] border border-white/10 rounded-sm px-4 py-2 shadow-sm">
            <SlidersHorizontal className="w-4 h-4 text-white/40" />
            <span className="text-xs text-white/40 font-medium whitespace-nowrap">Sort by:</span>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent border-none text-xs font-semibold text-white outline-none cursor-pointer focus:ring-0 pr-6"
            >
              <option value="featured" className="bg-[#0a1226] text-white">Featured / Best Matches</option>
              <option value="priceLow" className="bg-[#0a1226] text-white">Price: Low to High</option>
              <option value="priceHigh" className="bg-[#0a1226] text-white">Price: High to Low</option>
              <option value="rating" className="bg-[#0a1226] text-white">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <AnimatePresence mode="popLayout">
          {filteredProducts.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  id={`product-card-${product.id}`}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="group bg-[#0a1226] rounded-none overflow-hidden border border-white/5 hover:border-[#d4af37]/30 transition-all duration-300 flex flex-col relative"
                >
                  {/* Tag badge (New, Best Seller etc.) */}
                  {product.tag && (
                    <span id={`tag-badge-${product.id}`} className="absolute top-4 left-4 z-10 bg-brand-gold text-brand-blue-dark text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm shadow-md">
                      {product.tag}
                    </span>
                  )}

                  {/* Heart Saved Toggle (Wishlist) */}
                  <button
                    id={`wishlist-toggle-${product.id}`}
                    type="button"
                    onClick={() => onToggleWishlist(product)}
                    className="absolute top-4 right-4 z-10 bg-[#050b18]/80 hover:bg-[#050b18] border border-white/10 hover:border-brand-gold/30 p-2 text-white hover:text-rose-400 transition-all cursor-pointer rounded-full"
                    title={wishlist.some(w => w.id === product.id) ? "Remove from Saved" : "Save to Favorites"}
                  >
                    <Heart className={`w-3.5 h-3.5 ${wishlist.some(w => w.id === product.id) ? 'fill-rose-500 text-rose-500 border-none' : ''}`} />
                  </button>

                  {/* Product Image Container */}
                  <div className="relative h-64 bg-[#050b18] overflow-hidden border-b border-white/5">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Dark gradient shadow on hover overlay */}
                    <div className="absolute inset-0 bg-[#050b18]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                      <button
                        id={`quickview-btn-${product.id}`}
                        onClick={() => onQuickView(product)}
                        className="bg-white/10 hover:bg-brand-gold hover:text-brand-blue-dark text-white p-3 rounded-sm shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 cursor-pointer border border-white/10"
                        title="Quick View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        id={`add-to-cart-overlay-${product.id}`}
                        onClick={() => onAddToCart(product)}
                        className="bg-[#050b18] text-brand-gold hover:bg-brand-gold hover:text-brand-blue-dark p-3 rounded-sm shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75 cursor-pointer border border-brand-gold/20"
                        title="Add to Cart"
                      >
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      {/* Rating & reviews & Compare checklist */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-1">
                          <div className="flex text-brand-gold">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3 h-3 ${
                                  i < Math.floor(product.rating)
                                    ? 'fill-brand-gold text-brand-gold'
                                    : 'text-white/10'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="text-xs text-white/40 font-semibold pl-1">
                            {product.rating} ({product.reviewsCount})
                          </span>
                        </div>

                        {/* Side-by-Side compare checklist toggle button */}
                        <button
                          id={`compare-toggle-${product.id}`}
                          type="button"
                          onClick={() => onToggleCompare(product)}
                          className={`text-[9px] font-bold px-2 py-0.5 rounded-sm border transition-all flex items-center cursor-pointer ${
                            compareList.some(item => item.id === product.id)
                              ? 'bg-brand-gold/15 text-brand-gold border-brand-gold/30 animate-pulse'
                              : 'bg-[#050b18]/50 text-white/40 border-white/5 hover:border-white/20 hover:text-white'
                          }`}
                          title="Compare with other models"
                        >
                          <Scale className="w-3 h-3 mr-1" />
                          <span>{compareList.some(item => item.id === product.id) ? 'Comparing' : 'Compare'}</span>
                        </button>
                      </div>

                      {/* Name */}
                      <h3 className="text-base font-serif italic text-white line-clamp-1 group-hover:text-brand-gold transition-colors">
                        {product.name}
                      </h3>

                      {/* Description */}
                      <p className="text-xs text-white/60 font-sans font-light line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    {/* Bottom Pricing & Actions */}
                    <div className="pt-6 mt-4 border-t border-white/5">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex flex-col">
                          {product.originalPrice && (
                            <span className="text-xs text-white/40 line-through">
                              {formatPrice(product.originalPrice)}
                            </span>
                          )}
                          <span className="text-lg font-bold text-brand-gold font-serif">
                            {formatPrice(product.price)}
                          </span>
                        </div>
                        
                        <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/5 px-2 py-0.5 rounded-sm border border-emerald-500/10 flex items-center">
                          <span className="w-1 h-1 bg-emerald-400 rounded-full mr-1.5 animate-pulse"></span>
                          In Stock
                        </span>
                      </div>

                      {/* Buy Now & Add to Cart Grid */}
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          id={`addcart-card-btn-${product.id}`}
                          onClick={() => onAddToCart(product)}
                          className="w-full bg-[#050b18] hover:bg-white/5 border border-white/5 text-white/80 hover:text-brand-gold font-bold py-2.5 rounded-sm text-[10px] uppercase tracking-wider transition-all cursor-pointer text-center"
                        >
                          Add To Cart
                        </button>
                        <button
                          id={`buynow-card-btn-${product.id}`}
                          onClick={() => onBuyNow(product)}
                          className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold py-2.5 rounded-sm text-[10px] uppercase tracking-wider transition-colors cursor-pointer text-center"
                        >
                          Buy Now
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-[#0a1226] rounded-none p-12 text-center max-w-md mx-auto border border-white/5 shadow-sm"
            >
              <SlidersHorizontal className="w-12 h-12 text-brand-gold mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-bold font-serif italic text-white mb-2">No Products Found</h3>
              <p className="text-white/60 text-sm mb-4">
                We couldn't find any products matching "{searchQuery}". Try adjusting your filters or search keywords.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="bg-[#050b18] border border-white/10 text-white px-5 py-2.5 rounded-sm text-xs font-semibold hover:text-brand-gold transition-all cursor-pointer uppercase tracking-wider"
              >
                Reset All Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Compare Panel Action Bar */}
        <AnimatePresence>
          {compareList.length > 0 && (
            <motion.div
              id="compare-floating-bar"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 100 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-2xl bg-[#0a1226] border border-brand-gold/30 shadow-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4"
            >
              <div className="flex items-center space-x-4">
                <div className="bg-brand-gold/10 p-2 rounded-sm text-brand-gold">
                  <Scale className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-white uppercase tracking-wider">Comparison Board</p>
                  <p className="text-[10px] text-white/50">{compareList.length} of 3 models selected</p>
                </div>
                <div className="hidden sm:flex items-center space-x-2">
                  {compareList.map(p => (
                    <div key={p.id} className="relative group/thumb border border-white/10 rounded-sm overflow-hidden w-9 h-9">
                      <img src={p.image} alt="" className="w-full h-full object-cover" />
                      <button
                        onClick={() => onToggleCompare(p)}
                        className="absolute inset-0 bg-rose-500/80 text-white flex items-center justify-center opacity-0 group-hover/thumb:opacity-100 transition-opacity cursor-pointer text-[9px] font-bold"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center space-x-3 w-full sm:w-auto">
                <button
                  onClick={() => compareList.forEach(p => onToggleCompare(p))}
                  className="w-1/2 sm:w-auto text-[10px] text-white/40 hover:text-white uppercase tracking-wider font-semibold cursor-pointer py-2 px-3 transition-colors"
                >
                  Clear Board
                </button>
                <button
                  id="trigger-compare-showdown-btn"
                  onClick={onOpenCompare}
                  disabled={compareList.length < 2}
                  className={`w-1/2 sm:w-auto font-bold py-2.5 px-5 rounded-sm text-[10px] uppercase tracking-widest transition-all ${
                    compareList.length >= 2
                      ? 'bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark cursor-pointer'
                      : 'bg-white/5 text-white/30 border border-white/5 cursor-not-allowed'
                  }`}
                >
                  {compareList.length >= 2 ? 'Compare Now' : 'Compare models'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
