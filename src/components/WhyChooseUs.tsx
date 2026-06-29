import React from 'react';
import { ShieldCheck, Truck, Headphones, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhyChooseUs() {
  const points = [
    {
      id: 'why-quality',
      icon: <ShieldCheck className="w-8 h-8 text-brand-gold" />,
      title: 'Quality Products',
      description: 'We source directly from leading global manufacturers to ensure 100% genuine laptops, accessories, and durable housewares.'
    },
    {
      id: 'why-delivery',
      icon: <Truck className="w-8 h-8 text-brand-gold" />,
      title: 'Fast Delivery',
      description: 'Swift and reliable nationwide delivery. Get your products safely shipped to your doorstep without delays.'
    },
    {
      id: 'why-support',
      icon: <Headphones className="w-8 h-8 text-brand-gold" />,
      title: 'Customer Support',
      description: 'Our customer success agents are available via Phone and WhatsApp to assist you with order placements and queries.'
    },
    {
      id: 'why-return',
      icon: <RotateCcw className="w-8 h-8 text-brand-gold" />,
      title: '48-Hour Return Policy',
      description: 'Not satisfied? Enjoy our hassle-free 48-hour return window for any eligible products in their original packaging.'
    }
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-brand-blue-dark relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 -left-40 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] font-bold text-brand-gold uppercase tracking-widest font-serif"
          >
            Our Commitment
          </motion.div>
          <motion.h2
            id="why-choose-us-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-serif italic text-white tracking-tight"
          >
            Why Choose AYB Essentials?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 font-light text-base"
          >
            We don't just sell items; we deliver a premium shopping guarantee with continuous support, verified source tags, and seamless secure dispatching.
          </motion.p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {points.map((point, index) => (
            <motion.div
              key={point.id}
              id={`why-card-${point.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -6, borderColor: 'rgba(212, 175, 55, 0.3)' }}
              className="bg-[#0a1226]/80 backdrop-blur-sm p-8 rounded-none border border-white/10 shadow-xl transition-all flex flex-col items-center text-center relative group"
            >
              {/* Gold Ring around Icon */}
              <div className="bg-[#050b18] border border-white/5 p-5 rounded-sm shadow-md mb-6 transform group-hover:scale-110 group-hover:border-brand-gold/30 transition-transform duration-300">
                {point.icon}
              </div>

              <h3 className="text-base font-serif italic text-white mb-3">
                {point.title}
              </h3>

              <p className="text-xs text-white/60 font-light font-sans leading-relaxed">
                {point.description}
              </p>

              {/* Bottom Subtle Bar */}
              <div className="absolute bottom-0 inset-x-8 h-[1px] bg-transparent group-hover:bg-brand-gold transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
