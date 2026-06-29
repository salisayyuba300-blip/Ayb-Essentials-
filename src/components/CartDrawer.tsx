import React, { useState, useEffect } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, MessageSquare, Tag, CheckCircle2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';
import { formatPrice } from './Products';
import { WHATSAPP_NUMBER, BUSINESS_NAME } from '../data';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, action: 'add' | 'subtract') => void;
  onRemoveItem: (productId: string) => void;
}

const VALID_PROMOS: Record<string, number> = {
  'WELCOME10': 10,
  'AYB15': 15,
  'SUPERDEAL20': 20
};

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem
}: CartDrawerProps) {
  const [shippingAddress, setShippingAddress] = useState(() => {
    return localStorage.getItem('ayb_shipping_address') || '';
  });
  const [customerName, setCustomerName] = useState(() => {
    return localStorage.getItem('ayb_customer_name') || '';
  });

  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; discountPercent: number } | null>(() => {
    try {
      const saved = localStorage.getItem('ayb_applied_promo');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  // Persist delivery details & promo
  useEffect(() => {
    localStorage.setItem('ayb_shipping_address', shippingAddress);
  }, [shippingAddress]);

  useEffect(() => {
    localStorage.setItem('ayb_customer_name', customerName);
  }, [customerName]);

  useEffect(() => {
    if (appliedPromo) {
      localStorage.setItem('ayb_applied_promo', JSON.stringify(appliedPromo));
    } else {
      localStorage.removeItem('ayb_applied_promo');
    }
  }, [appliedPromo]);

  // Calculate prices
  const subtotal = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const isFreeShipping = subtotal > 150000;
  const shippingFee = subtotal === 0 ? 0 : (isFreeShipping ? 0 : 3500); // ₦3,500 shipping or FREE over ₦150,000
  
  const discountAmount = appliedPromo ? Math.round((subtotal * appliedPromo.discountPercent) / 100) : 0;
  const grandTotal = Math.max(0, subtotal - discountAmount + shippingFee);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');

    const cleanCode = promoInput.trim().toUpperCase();
    if (!cleanCode) return;

    if (VALID_PROMOS[cleanCode]) {
      const discount = VALID_PROMOS[cleanCode];
      setAppliedPromo({ code: cleanCode, discountPercent: discount });
      setPromoSuccess(`Promo code "${cleanCode}" applied successfully! You got ${discount}% off.`);
      setPromoInput('');
    } else {
      setPromoError('Invalid coupon code. Try WELCOME10 or AYB15.');
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoSuccess('');
    setPromoError('');
  };

  const handleCheckoutWhatsApp = () => {
    if (cartItems.length === 0) return;

    // Generate and save a real local tracking order
    const orderId = `AYB-${Math.floor(1000 + Math.random() * 9000)}`;
    try {
      const newOrder = {
        id: orderId,
        customerName: customerName || 'Guest Customer',
        shippingAddress: shippingAddress || 'To be shared in chat',
        items: cartItems.map(item => ({
          productName: item.product.name,
          quantity: item.quantity,
          price: item.product.price
        })),
        subtotal,
        discount: discountAmount,
        shippingFee,
        grandTotal,
        status: 'placed' as const,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        estimatedDelivery: shippingFee === 0 ? '2-3 Business Days' : 'Next Business Day'
      };

      const existingRaw = localStorage.getItem('ayb_orders');
      const existing = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem('ayb_orders', JSON.stringify([newOrder, ...existing]));
    } catch (err) {
      console.error('Error saving order history:', err);
    }

    let itemsText = '';
    cartItems.forEach((item, index) => {
      itemsText += `${index + 1}. *${item.product.name}* (Qty: ${item.quantity}) - ${formatPrice(item.product.price * item.quantity)}\n`;
    });

    const formattedInvoice = 
      `*🛒 NEW ORDER #${orderId} - ${BUSINESS_NAME}*\n` +
      `----------------------------------------\n` +
      `*Customer Name:* ${customerName || 'Guest Customer'}\n` +
      `*Delivery Address:* ${shippingAddress || 'To be shared in chat'}\n\n` +
      `*Items Ordered:*\n${itemsText}\n` +
      `*Subtotal:* ${formatPrice(subtotal)}\n` +
      (appliedPromo ? `*Discount (${appliedPromo.discountPercent}%):* -${formatPrice(discountAmount)} (Code: ${appliedPromo.code})\n` : '') +
      `*Shipping Fee:* ${shippingFee === 0 ? 'FREE Delivery' : formatPrice(shippingFee)}\n` +
      `*GRAND TOTAL:* ${formatPrice(grandTotal)}\n` +
      `----------------------------------------\n` +
      `Please track order "${orderId}" using our Live Tracker. Thank you!`;

    const encodedInvoice = encodeURIComponent(formattedInvoice);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedInvoice}`, '_blank');
  };


  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur */}
          <motion.div
            id="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-blue-dark/80 z-50 backdrop-blur-xs cursor-pointer"
          />

          {/* Sliding Panel */}
          <motion.div
            id="cart-drawer-panel"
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
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-serif italic text-white">Your Shopping Cart</h3>
                  <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest font-serif">
                    {cartItems.length} unique {cartItems.length === 1 ? 'item' : 'items'}
                  </p>
                </div>
              </div>
              
              <button
                id="close-cart-btn"
                onClick={onClose}
                className="text-white/60 hover:text-brand-gold p-2 hover:bg-white/5 rounded-sm transition-all cursor-pointer"
                aria-label="Close Cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content (Scrollable List) */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.length > 0 ? (
                <>
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <motion.div
                        key={item.product.id}
                        id={`cart-item-${item.product.id}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        className="flex items-center space-x-4 bg-[#050b18] border border-white/5 p-4 rounded-none relative group"
                      >
                        {/* Image */}
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-16 h-16 rounded-sm object-cover border border-white/10"
                          referrerPolicy="no-referrer"
                        />

                        {/* Middle details */}
                        <div className="flex-1 min-w-0 space-y-1">
                          <h4 className="text-sm font-serif italic text-white truncate">
                            {item.product.name}
                          </h4>
                          <p className="text-[10px] text-white/40 uppercase font-serif tracking-wider font-semibold">
                            {item.product.category}
                          </p>
                          <p className="text-sm font-bold text-brand-gold">
                            {formatPrice(item.product.price * item.quantity)}
                          </p>
                        </div>

                        {/* Controls Column */}
                        <div className="flex flex-col items-center justify-between h-full space-y-3">
                          {/* Trash button */}
                          <button
                            id={`remove-cart-item-${item.product.id}`}
                            onClick={() => onRemoveItem(item.product.id)}
                            className="text-white/40 hover:text-rose-400 p-1 rounded-sm transition-colors cursor-pointer"
                            title="Remove"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>

                          {/* Plus / Minus selector */}
                          <div className="flex items-center space-x-2 bg-[#0a1226] border border-white/10 rounded-sm p-1 shadow-sm">
                            <button
                              id={`sub-qty-${item.product.id}`}
                              onClick={() => onUpdateQuantity(item.product.id, 'subtract')}
                              className="text-white hover:text-brand-gold p-0.5 hover:bg-white/5 rounded-sm cursor-pointer transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-bold text-white w-5 text-center">
                              {item.quantity}
                            </span>
                            <button
                              id={`add-qty-${item.product.id}`}
                              onClick={() => onUpdateQuantity(item.product.id, 'add')}
                              className="text-white hover:text-brand-gold p-0.5 hover:bg-white/5 rounded-sm cursor-pointer transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Delivery details form within cart to ensure smooth seamless checkout */}
                  <div className="bg-[#050b18] border border-white/5 p-4 rounded-none space-y-4">
                    <h4 className="text-[10px] font-bold font-serif text-white/40 uppercase tracking-widest">
                      Delivery Details
                    </h4>
                    
                    <div className="space-y-3">
                      <div>
                        <input
                          id="cart-customer-name"
                          type="text"
                          placeholder="Your Full Name"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          className="w-full bg-[#0a1226] border border-white/10 focus:border-brand-gold rounded-sm px-3.5 py-2 text-xs text-white placeholder-white/25 outline-none transition-all"
                        />
                      </div>
                      <div>
                        <textarea
                          id="cart-delivery-address"
                          placeholder="Delivery Address (City, State)"
                          rows={2}
                          value={shippingAddress}
                          onChange={(e) => setShippingAddress(e.target.value)}
                          className="w-full bg-[#0a1226] border border-white/10 focus:border-brand-gold rounded-sm px-3.5 py-2 text-xs text-white placeholder-white/25 outline-none transition-all resize-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Promo Coupon Card */}
                  <div className="bg-[#050b18] border border-white/5 p-4 rounded-none space-y-3">
                    <h4 className="text-[10px] font-bold font-serif text-white/40 uppercase tracking-widest flex items-center">
                      <Tag className="w-3.5 h-3.5 text-brand-gold mr-1.5" />
                      Have a Promo Code?
                    </h4>

                    {!appliedPromo ? (
                      <form onSubmit={handleApplyPromo} className="flex space-x-2">
                        <input
                          id="cart-promo-input"
                          type="text"
                          placeholder="e.g. WELCOME10"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          className="flex-1 bg-[#0a1226] border border-white/10 focus:border-brand-gold rounded-sm px-3 py-2 text-xs text-white placeholder-white/25 outline-none transition-all uppercase"
                        />
                        <button
                          type="submit"
                          className="bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold text-[10px] px-4 rounded-sm uppercase tracking-widest cursor-pointer transition-colors"
                        >
                          Apply
                        </button>
                      </form>
                    ) : (
                      <div className="flex items-center justify-between bg-[#0a1226] border border-emerald-500/15 p-2.5 rounded-sm">
                        <div className="flex items-center space-x-2 text-xs text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span className="font-bold">{appliedPromo.code} Applied</span>
                          <span className="text-[10px] text-white/50">({appliedPromo.discountPercent}% Off)</span>
                        </div>
                        <button
                          type="button"
                          onClick={handleRemovePromo}
                          className="text-white/40 hover:text-rose-400 text-[10px] font-bold uppercase tracking-wider cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    )}

                    {promoError && (
                      <p className="text-[10px] text-rose-400 flex items-center mt-1">
                        <AlertCircle className="w-3 h-3 mr-1" /> {promoError}
                      </p>
                    )}

                    {promoSuccess && !appliedPromo && (
                      <p className="text-[10px] text-emerald-400 flex items-center mt-1">
                        <CheckCircle2 className="w-3 h-3 mr-1" /> {promoSuccess}
                      </p>
                    )}

                    <p className="text-[9px] text-white/30 font-light italic">
                      Tip: Enter <span className="text-brand-gold font-semibold">WELCOME10</span> (10% off) or <span className="text-brand-gold font-semibold">AYB15</span> (15% off).
                    </p>
                  </div>
                </>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center py-20 space-y-4">
                  <div className="bg-[#050b18] border border-white/5 p-6 rounded-sm text-brand-gold">
                    <ShoppingBag className="w-12 h-12 animate-pulse" />
                  </div>
                  <h4 className="text-lg font-serif italic text-white">Your Cart is Empty</h4>
                  <p className="text-xs text-white/40 max-w-xs font-light">
                    Add laptops, smart accessories, or elegant housewares to get started on your order checklist.
                  </p>
                  <button
                    onClick={onClose}
                    className="bg-[#050b18] border border-white/10 hover:border-brand-gold hover:text-brand-blue-dark text-white font-bold py-2.5 px-6 rounded-sm text-xs transition-colors cursor-pointer uppercase tracking-widest font-serif"
                  >
                    Start Shopping
                  </button>
                </div>
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {cartItems.length > 0 && (
              <div className="border-t border-white/10 p-6 bg-[#050b18] space-y-4">
                {/* Cost summary list */}
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between text-white/60">
                    <span>Subtotal</span>
                    <span className="font-bold text-white">{formatPrice(subtotal)}</span>
                  </div>

                  {appliedPromo && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Discount ({appliedPromo.discountPercent}%)</span>
                      <span className="font-bold">-{formatPrice(discountAmount)}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between text-white/60 items-center">
                    <span className="flex items-center">
                      Shipping Fee
                      {subtotal > 150000 && (
                        <span className="ml-2 text-[8px] font-bold text-emerald-400 bg-emerald-500/5 px-1.5 py-0.5 rounded-sm border border-emerald-500/20 uppercase tracking-wider">
                          FREE SHIPPING
                        </span>
                      )}
                    </span>
                    <span className="font-bold text-white">
                      {shippingFee === 0 ? 'FREE' : formatPrice(shippingFee)}
                    </span>
                  </div>
                  
                  <div className="pt-3 border-t border-white/5 flex justify-between text-base font-extrabold text-white">
                    <span className="font-serif italic font-normal">Grand Total</span>
                    <span className="text-lg font-serif text-brand-gold font-bold">{formatPrice(grandTotal)}</span>
                  </div>
                </div>

                {/* Instant Order Trigger Button */}
                <button
                  id="checkout-whatsapp-drawer-btn"
                  onClick={handleCheckoutWhatsApp}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-sm text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center space-x-2.5"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Checkout via WhatsApp</span>
                </button>

                <p className="text-[10px] text-center text-white/40 font-light">
                  Orders are safely matched and dispatched. Payment will be confirmed via chat.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
