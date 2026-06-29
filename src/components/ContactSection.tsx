import React, { useState } from 'react';
import { Phone, MessageSquare, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { WHATSAPP_NUMBER, PHONE_DISPLAY, BUSINESS_NAME } from '../data';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
    
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
      setTimeout(() => setShowSuccess(false), 5000);
    }, 1200);
  };

  const handleSendWhatsApp = () => {
    if (!formData.name || !formData.message) {
      alert('Please fill in your Name and Message to send via WhatsApp.');
      return;
    }
    
    const formattedText = `*New Inquiry from ${BUSINESS_NAME} Homepage*\n\n` +
      `*Name:* ${formData.name}\n` +
      `*Email:* ${formData.email || 'Not provided'}\n` +
      `*Subject:* ${formData.subject}\n\n` +
      `*Message:*\n${formData.message}`;

    const textEncoded = encodeURIComponent(formattedText);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${textEncoded}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-brand-blue-dark relative border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] font-bold text-brand-gold uppercase tracking-widest font-serif bg-brand-gold/5 border border-brand-gold/20 px-3 py-1 rounded-sm">
            Get In Touch
          </span >
          <h2 id="contact-heading" className="text-3xl sm:text-4xl font-serif italic text-white tracking-tight">
            We'd Love To Hear From You
          </h2>
          <p className="text-white/60 font-light text-base">
            Have questions about a laptop configuration, accessories compatibility, or houseware stock? Send us a message or call directly.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Box */}
            <div className="bg-[#0a1226] text-white rounded-none p-8 border border-white/10 shadow-xl space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-full blur-2xl pointer-events-none" />
              
              <h3 className="text-lg font-serif italic text-white border-b border-white/5 pb-4">
                Contact Directory
              </h3>

              <div className="space-y-6">
                {/* Phone */}
                <a
                  id="contact-phone-link"
                  href={`tel:${PHONE_DISPLAY}`}
                  className="flex items-start space-x-4 group cursor-pointer"
                >
                  <div className="bg-[#050b18] border border-white/5 p-3 rounded-sm text-brand-gold group-hover:border-brand-gold/30 transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] text-white/40 font-bold uppercase tracking-widest font-serif">Direct Phone Line</h4>
                    <p className="text-lg font-bold text-white group-hover:text-brand-gold transition-colors">{PHONE_DISPLAY}</p>
                    <p className="text-xs text-white/40 font-light mt-0.5">Click to call immediately</p>
                  </div>
                </a>

                {/* WhatsApp */}
                <button
                  id="contact-whatsapp-btn"
                  onClick={handleSendWhatsApp}
                  className="w-full flex items-start text-left space-x-4 group cursor-pointer"
                >
                  <div className="bg-emerald-500/5 border border-emerald-500/20 p-3 rounded-sm text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] text-white/40 font-bold uppercase tracking-widest font-serif">WhatsApp Connect</h4>
                    <p className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">Send WhatsApp Text</p>
                    <p className="text-xs text-white/40 font-light mt-0.5">Instant online response</p>
                  </div>
                </button>

                {/* Email */}
                <a
                  id="contact-email-link"
                  href="mailto:info@aybessentials.com"
                  className="flex items-start space-x-4 group cursor-pointer"
                >
                  <div className="bg-[#050b18] border border-white/5 p-3 rounded-sm text-brand-gold group-hover:border-brand-gold/30 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[10px] text-white/40 font-bold uppercase tracking-widest font-serif">Email Support</h4>
                    <p className="text-lg font-bold text-white group-hover:text-brand-gold transition-colors">info@aybessentials.com</p>
                    <p className="text-xs text-white/40 font-light mt-0.5">Response within 12 hours</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Support Metrics Cards */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#0a1226] border border-white/10 rounded-none p-5 shadow-sm flex flex-col justify-between">
                <Clock className="w-5 h-5 text-brand-gold mb-3" />
                <div>
                  <h4 className="text-sm font-serif italic text-white">Business Hours</h4>
                  <p className="text-xs text-white/60 font-light mt-1">Mon - Sat: 8 AM - 6 PM</p>
                  <p className="text-xs text-white/60 font-light">Sunday: Closed</p>
                </div>
              </div>

              <div className="bg-[#0a1226] border border-white/10 rounded-none p-5 shadow-sm flex flex-col justify-between">
                <MapPin className="w-5 h-5 text-brand-gold mb-3" />
                <div>
                  <h4 className="text-sm font-serif italic text-white">Hub Center</h4>
                  <p className="text-xs text-white/60 font-light mt-1">Lagos, Nigeria</p>
                  <p className="text-xs text-white/60 font-light">Nationwide Delivery</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-[#0a1226] rounded-none p-8 border border-white/10 shadow-xl relative">
            <h3 id="form-heading" className="text-xl font-serif italic text-white mb-6">
              Send An Instant Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="text-xs font-semibold text-white/80 block">
                    Full Name <span className="text-brand-gold">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full bg-[#050b18] border border-white/10 focus:border-brand-gold focus:bg-[#050b18] rounded-sm px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-all"
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="text-xs font-semibold text-white/80 block">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full bg-[#050b18] border border-white/10 focus:border-brand-gold focus:bg-[#050b18] rounded-sm px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label htmlFor="contact-subject" className="text-xs font-semibold text-white/80 block">
                  Subject / Category
                </label>
                <select
                  id="contact-subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-[#050b18] border border-white/10 focus:border-brand-gold focus:bg-[#050b18] rounded-sm px-4 py-3 text-sm text-white outline-none transition-all cursor-pointer"
                >
                  <option value="General Inquiry" className="bg-[#050b18] text-white">General Product Inquiry</option>
                  <option value="Laptop Configuration" className="bg-[#050b18] text-white">Laptop Customization & Price</option>
                  <option value="Accessories Help" className="bg-[#050b18] text-white">Accessories Match Advice</option>
                  <option value="Housewares Bulk" className="bg-[#050b18] text-white">Housewares & Kitchen Bulk Orders</option>
                  <option value="Shipping Status" className="bg-[#050b18] text-white">Order Tracking & Shipping</option>
                </select>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="contact-message" className="text-xs font-semibold text-white/80 block">
                  Detailed Message <span className="text-brand-gold">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can we help you today? Please list any product specifications you are interested in..."
                  className="w-full bg-[#050b18] border border-white/10 focus:border-brand-gold focus:bg-[#050b18] rounded-sm px-4 py-3 text-sm text-white placeholder-white/30 outline-none transition-all resize-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                {/* Standard Submit */}
                <button
                  id="form-submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-[#050b18] hover:bg-white/5 border border-white/10 hover:border-brand-gold/30 hover:text-brand-gold disabled:bg-slate-800 text-white font-bold py-3.5 px-6 rounded-sm text-xs uppercase tracking-widest transition-all cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="border-2 border-white/30 border-t-white h-4 w-4 rounded-full animate-spin"></span>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Form</span>
                    </>
                  )}
                </button>

                {/* Direct WhatsApp Submit */}
                <button
                  id="whatsapp-form-btn"
                  type="button"
                  onClick={handleSendWhatsApp}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-sm text-xs uppercase tracking-widest transition-all cursor-pointer shadow-md shadow-emerald-600/10"
                >
                  <MessageSquare className="w-3.5 h-3.5 fill-white" />
                  <span>Submit via WhatsApp</span>
                </button>
              </div>
            </form>

            {/* Success Overlay */}
            <AnimatePresence>
              {showSuccess && (
                <motion.div
                  id="form-success-alert"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute inset-0 bg-[#0a1226]/95 backdrop-blur-sm rounded-none flex flex-col items-center justify-center p-8 text-center z-10 border border-white/10"
                >
                  <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4 animate-bounce" />
                  <h3 className="text-2xl font-serif italic text-white mb-2">Message Sent Successfully!</h3>
                  <p className="text-white/60 text-sm max-w-sm">
                    Thank you for reaching out to AYB Essentials. A representative will review your message and reach back shortly.
                  </p>
                  <button
                    onClick={() => setShowSuccess(false)}
                    className="mt-6 bg-[#050b18] border border-white/10 hover:border-brand-gold hover:text-brand-blue-dark text-white font-semibold py-2.5 px-6 rounded-sm text-xs transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
