import React from 'react';
import { Laptop, Keyboard, Home, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { categories } from '../data';

interface CategoriesProps {
  onSelectCategory: (id: 'laptops' | 'accessories' | 'housewares') => void;
  onScrollTo: (id: string) => void;
}

export default function Categories({ onSelectCategory, onScrollTo }: CategoriesProps) {
  
  const getIcon = (id: string) => {
    switch (id) {
      case 'laptops':
        return <Laptop className="w-8 h-8 text-brand-gold" />;
      case 'accessories':
        return <Keyboard className="w-8 h-8 text-brand-gold" />;
      case 'housewares':
        return <Home className="w-8 h-8 text-brand-gold" />;
      default:
        return <Laptop className="w-8 h-8 text-brand-gold" />;
    }
  };

  const handleCategoryClick = (id: 'laptops' | 'accessories' | 'housewares') => {
    onSelectCategory(id);
    onScrollTo('shop');
  };

  return (
    <section id="categories-section" className="py-24 bg-brand-blue relative border-b border-white/5">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] font-bold text-brand-gold uppercase tracking-widest font-serif"
          >
            Curated Collections
          </motion.div>
          <motion.h2
            id="categories-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-serif italic text-white tracking-tight"
          >
            Shop By Featured Categories
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 font-light text-base"
          >
            Find exactly what you need from our pristine selection of laptops, smart computer accessories, and luxurious kitchen and home products.
          </motion.p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              id={`category-card-${category.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative h-96 rounded-none overflow-hidden shadow-xl border border-white/10 flex flex-col justify-end p-6 cursor-pointer bg-[#050b18]"
              onClick={() => handleCategoryClick(category.id)}
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050b18] via-[#050b18]/60 to-transparent opacity-95 transition-opacity group-hover:opacity-90" />
              </div>

              {/* Category Icon Badge */}
              <div className="absolute top-6 left-6 bg-brand-blue-dark/95 border border-white/10 p-4 rounded-sm shadow-lg z-10 transition-colors group-hover:border-brand-gold/50">
                {getIcon(category.id)}
              </div>

              {/* Content */}
              <div className="relative z-10 text-white space-y-3">
                <span className="text-[10px] font-bold text-brand-gold tracking-widest uppercase font-serif bg-[#d4af37]/5 border border-brand-gold/20 px-2.5 py-1 rounded-sm">
                  {category.itemCount} Items
                </span>
                <h3 className="text-xl font-serif italic text-white group-hover:text-brand-gold transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-white/60 font-light font-sans line-clamp-2">
                  {category.description}
                </p>
                <div className="pt-2 flex items-center text-brand-gold text-xs font-bold uppercase tracking-wider space-x-1 group-hover:translate-x-2 transition-transform duration-300">
                  <span>Explore Shop</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Border Glow Hover Effect */}
              <div className="absolute inset-0 rounded-none border border-transparent group-hover:border-brand-gold/30 transition-colors pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
