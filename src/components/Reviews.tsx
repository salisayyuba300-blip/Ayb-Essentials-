import React, { useState, useEffect } from 'react';
import { Star, Quote, ShieldCheck, PenTool, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { reviews } from '../data';
import { Review } from '../types';

export default function Reviews() {
  const [localReviews, setLocalReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem('ayb_reviews');
      return saved ? JSON.parse(saved) : reviews;
    } catch {
      return reviews;
    }
  });

  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    localStorage.setItem('ayb_reviews', JSON.stringify(localReviews));
  }, [localReviews]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !role.trim() || !comment.trim()) return;

    // Pre-populate with beautiful diverse stock photos
    const faces = [
      'photo-1534528741775-53994a69daeb',
      'photo-1507003211169-0a1dd7228f2d',
      'photo-1500648767791-00dcc994a43e',
      'photo-1544005313-94ddf0286df2',
      'photo-1522075469751-3a6694fb2f61'
    ];
    const randomFace = faces[Math.floor(Math.random() * faces.length)];
    const avatarUrl = `https://images.unsplash.com/${randomFace}?auto=format&fit=crop&q=80&w=150`;

    const newReview: Review = {
      id: `custom-rev-${Date.now()}`,
      name,
      role,
      rating,
      comment,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      avatar: avatarUrl
    };

    setLocalReviews([newReview, ...localReviews]);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsOpen(false);
      setName('');
      setRole('');
      setComment('');
      setRating(5);
    }, 2200);
  };

  return (
    <section id="about" className="py-24 bg-brand-blue relative border-b border-white/5">
      {/* Background Radial Spotlights */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] font-bold text-brand-gold uppercase tracking-widest font-serif"
          >
            Client Testimonials
          </motion.div>
          <motion.h2
            id="reviews-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-serif italic text-white tracking-tight"
          >
            Loved By Over 500+ Customers
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 font-light text-base max-w-xl mx-auto"
          >
            Don't just take our word for it. Read verified feedback from our community members about their experience with AYB Essentials.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="pt-4"
          >
            <button
              id="write-review-toggle-btn"
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center space-x-2 bg-[#050b18] hover:bg-brand-gold border border-white/10 hover:border-brand-gold text-white hover:text-brand-blue-dark text-[10px] uppercase tracking-widest font-bold py-3 px-6 rounded-sm cursor-pointer transition-all"
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>{isOpen ? 'Close Review Form' : 'Share Your Experience'}</span>
            </button>
          </motion.div>
        </div>

        {/* Toggleable Review Form */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: 'auto', marginBottom: 48 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              className="overflow-hidden max-w-2xl mx-auto"
            >
              {submitted ? (
                <div className="bg-[#050b18] border border-emerald-500/20 p-8 text-center space-y-3">
                  <div className="bg-emerald-500/10 w-12 h-12 rounded-full flex items-center justify-center text-emerald-400 mx-auto">
                    <CheckCircle2 className="w-6 h-6 animate-bounce" />
                  </div>
                  <h3 className="text-lg font-serif italic text-white">Review Submitted!</h3>
                  <p className="text-white/60 text-xs font-light max-w-sm mx-auto">
                    Thank you for sharing your experience. Your verified review has been successfully added to our community dashboard.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-[#050b18] border border-white/5 p-8 space-y-5 text-left">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-serif italic text-white">Share Your Feedback</h3>
                    <p className="text-[10px] text-brand-gold uppercase tracking-widest font-serif font-bold">Verified Purchase</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Your Full Name</label>
                      <input
                        id="review-name-input"
                        type="text"
                        required
                        placeholder="e.g. Chinedu Okafor"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#0a1226] border border-white/10 focus:border-brand-gold rounded-sm px-3.5 py-2.5 text-xs text-white placeholder-white/25 outline-none transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Your Profession / Role</label>
                      <input
                        id="review-role-input"
                        type="text"
                        required
                        placeholder="e.g. Software Engineer, Homeowner"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full bg-[#0a1226] border border-white/10 focus:border-brand-gold rounded-sm px-3.5 py-2.5 text-xs text-white placeholder-white/25 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Rating selection */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-white/40 uppercase tracking-widest font-bold block">Overall Rating</label>
                    <div className="flex items-center space-x-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          id={`star-select-${star}`}
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(null)}
                          className="text-brand-gold focus:outline-none transition-transform hover:scale-110 cursor-pointer"
                        >
                          <Star
                            className={`w-6 h-6 ${
                              star <= (hoverRating ?? rating)
                                ? 'fill-brand-gold text-brand-gold'
                                : 'text-white/10'
                            }`}
                          />
                        </button>
                      ))}
                      <span className="text-xs text-white/40 font-medium pl-2">
                        {(hoverRating ?? rating)} out of 5 Stars
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Your Review Comment</label>
                    <textarea
                      id="review-comment-input"
                      required
                      placeholder="Write your experience in detail. What did you love about the product?"
                      rows={3}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="w-full bg-[#0a1226] border border-white/10 focus:border-brand-gold rounded-sm px-3.5 py-2.5 text-xs text-white placeholder-white/25 outline-none transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    id="submit-review-btn"
                    className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold py-3.5 text-xs uppercase tracking-widest cursor-pointer transition-all"
                  >
                    Submit Verified Review
                  </button>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {localReviews.map((review, index) => (
            <motion.div
              key={review.id}
              id={`review-card-${review.id}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-[#050b18] border border-white/5 rounded-none p-8 shadow-sm flex flex-col justify-between relative group hover:bg-[#0a1226] hover:border-[#d4af37]/30 transition-all duration-300"
            >
              {/* Quotation Icon overlay */}
              <Quote className="absolute top-6 right-6 w-8 h-8 text-brand-gold/5 group-hover:text-brand-gold/15 transition-colors pointer-events-none" />

              <div className="space-y-4">
                {/* Rating */}
                <div className="flex text-brand-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < review.rating
                          ? 'fill-brand-gold text-brand-gold'
                          : 'text-white/10'
                      }`}
                    />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-white/60 font-sans font-light text-sm leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              {/* Customer info */}
              <div className="flex items-center space-x-4 pt-6 mt-6 border-t border-white/5">
                <div className="relative">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-brand-gold"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-emerald-500 text-white rounded-full p-0.5 shadow-md">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-serif italic text-white flex items-center">
                    {review.name}
                  </h4>
                  <p className="text-xs text-white/40 font-medium">{review.role}</p>
                  <p className="text-[10px] text-white/30 font-light mt-0.5">{review.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
