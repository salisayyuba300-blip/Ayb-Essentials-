import React, { useState, useEffect } from 'react';
import { X, Search, MapPin, Truck, ShieldCheck, ClipboardCheck, Play, Navigation, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Order } from '../types';
import { formatPrice } from './Products';

interface OrderTrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function OrderTrackerModal({ isOpen, onClose }: OrderTrackerModalProps) {
  const [orderIdInput, setOrderIdInput] = useState('');
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [searchedOrder, setSearchedOrder] = useState<Order | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  // Fetch recent orders from localStorage
  useEffect(() => {
    if (isOpen) {
      try {
        const saved = localStorage.getItem('ayb_orders');
        if (saved) {
          const parsed = JSON.parse(saved) as Order[];
          setRecentOrders(parsed);
          // Auto-select the latest order if available
          if (parsed.length > 0) {
            setSearchedOrder(parsed[0]);
            setOrderIdInput(parsed[0].id);
          }
        } else {
          // If no orders exist yet, initialize a mock default order so user can immediately test the tracker
          const sampleOrder: Order = {
            id: 'AYB-4819',
            customerName: 'Chinedu Okafor',
            shippingAddress: 'Plot 15, Admiralty Way, Lekki Phase 1, Lagos',
            items: [
              { productName: 'HP EliteBook 840 G8', quantity: 1, price: 345000 },
              { productName: 'Wireless Ergonomic Mouse', quantity: 1, price: 15500 }
            ],
            subtotal: 360500,
            discount: 36050, // WELCOME10 coupon
            shippingFee: 0, // Free delivery
            grandTotal: 324450,
            status: 'processing',
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            estimatedDelivery: 'Next business day'
          };
          setRecentOrders([sampleOrder]);
          setSearchedOrder(sampleOrder);
          setOrderIdInput(sampleOrder.id);
        }
      } catch (err) {
        console.error('Error fetching orders:', err);
      }
    }
  }, [isOpen]);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMsg('');

    const query = orderIdInput.trim().toUpperCase();
    if (!query) return;

    const found = recentOrders.find(o => o.id.toUpperCase() === query);
    if (found) {
      setSearchedOrder(found);
    } else {
      setErrorMsg(`Order with ID "${query}" not found. Try one of your recent orders.`);
      setSearchedOrder(null);
    }
  };

  const handleSelectRecent = (order: Order) => {
    setSearchedOrder(order);
    setOrderIdInput(order.id);
    setErrorMsg('');
  };

  const simulateProgress = () => {
    if (!searchedOrder) return;

    const statusFlow: Order['status'][] = ['placed', 'processing', 'dispatched', 'delivered'];
    const currentIndex = statusFlow.indexOf(searchedOrder.status);
    const nextIndex = (currentIndex + 1) % statusFlow.length;
    const nextStatus = statusFlow[nextIndex];

    const updatedOrder: Order = {
      ...searchedOrder,
      status: nextStatus
    };

    // Update state & save to local list
    setSearchedOrder(updatedOrder);
    
    const updatedList = recentOrders.map(o => o.id === searchedOrder.id ? updatedOrder : o);
    setRecentOrders(updatedList);
    localStorage.setItem('ayb_orders', JSON.stringify(updatedList));
  };

  const getStatusStepClass = (stepStatus: Order['status'], currentStatus: Order['status']) => {
    const statusFlow: Order['status'][] = ['placed', 'processing', 'dispatched', 'delivered'];
    const stepIdx = statusFlow.indexOf(stepStatus);
    const currentIdx = statusFlow.indexOf(currentStatus);

    if (stepIdx < currentIdx) {
      return 'bg-emerald-500 text-brand-blue-dark border-emerald-500'; // Done
    } else if (stepIdx === currentIdx) {
      return 'bg-brand-gold text-brand-blue-dark border-brand-gold ring-4 ring-brand-gold/25 animate-pulse'; // Current
    } else {
      return 'bg-[#0a1226] text-white/40 border-white/10'; // Pending
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          {/* Backdrop Overlay */}
          <motion.div
            id="tracker-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            id="tracker-modal-card"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 280 }}
            className="bg-[#0a1226] border border-white/10 w-full max-w-2xl shadow-2xl relative p-6 sm:p-8 z-10 overflow-hidden"
          >
            {/* Close button */}
            <button
              id="close-tracker-modal"
              onClick={onClose}
              className="absolute top-4 right-4 text-white/40 hover:text-brand-gold p-2 hover:bg-white/5 rounded-sm cursor-pointer transition-all border border-white/5"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="space-y-2 mb-6">
              <span className="text-[10px] font-bold text-brand-gold uppercase tracking-widest font-serif">
                Dispatch & Delivery
              </span>
              <h3 className="text-xl sm:text-2xl font-serif italic text-white leading-tight font-normal">
                Live Shipment Tracker
              </h3>
              <p className="text-xs text-white/50 font-light">
                Track your active orders dispatched from AYB Essentials warehouse instantly.
              </p>
            </div>

            {/* Search and Recent List Layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {/* Left Search input */}
              <div className="md:col-span-2 space-y-3">
                <form onSubmit={handleSearch} className="flex space-x-2">
                  <div className="relative flex-1">
                    <input
                      id="tracker-id-input"
                      type="text"
                      placeholder="e.g. AYB-4819"
                      value={orderIdInput}
                      onChange={(e) => setOrderIdInput(e.target.value)}
                      className="w-full bg-[#050b18] border border-white/10 focus:border-brand-gold rounded-sm py-2.5 pl-10 pr-4 text-xs text-white placeholder-white/25 outline-none transition-all uppercase"
                    />
                    <Search className="absolute left-3.5 top-3 w-4 h-4 text-white/30" />
                  </div>
                  <button
                    type="submit"
                    className="bg-[#050b18] hover:bg-white/5 border border-white/10 hover:border-brand-gold text-white hover:text-brand-gold font-bold text-[10px] px-5 rounded-sm uppercase tracking-widest cursor-pointer transition-colors"
                  >
                    Track
                  </button>
                </form>

                {errorMsg && (
                  <p className="text-[10px] text-rose-400 flex items-center">
                    <AlertCircle className="w-3.5 h-3.5 mr-1" /> {errorMsg}
                  </p>
                )}
              </div>

              {/* Right Recent orders lookup list */}
              <div className="bg-[#050b18] border border-white/5 p-3 rounded-none flex flex-col justify-center">
                <p className="text-[9px] text-white/40 font-bold uppercase tracking-wider mb-2">
                  Recent Orders
                </p>
                {recentOrders.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5 max-h-16 overflow-y-auto">
                    {recentOrders.map(o => (
                      <button
                        key={o.id}
                        type="button"
                        onClick={() => handleSelectRecent(o)}
                        className={`text-[9px] font-mono px-2 py-1 rounded-sm border cursor-pointer transition-all uppercase ${
                          searchedOrder?.id === o.id
                            ? 'bg-brand-gold/15 text-brand-gold border-brand-gold/30'
                            : 'bg-[#0a1226] text-white/60 border-white/5 hover:border-white/20'
                        }`}
                      >
                        {o.id}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-[9px] text-white/30 italic">No checkout history yet.</p>
                )}
              </div>
            </div>

            {/* Active Tracked Order Panel */}
            <AnimatePresence mode="wait">
              {searchedOrder ? (
                <motion.div
                  key={searchedOrder.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  {/* Status Steps Visualization */}
                  <div className="bg-[#050b18] border border-white/5 p-6 rounded-none relative">
                    <div className="absolute top-1/2 left-8 right-8 h-0.5 bg-white/5 -translate-y-4 hidden sm:block z-0" />
                    
                    {/* Status tracker steps */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 relative z-10">
                      {/* Step 1: Placed */}
                      <div className="flex flex-col items-center text-center space-y-2">
                        <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-xs transition-all ${getStatusStepClass('placed', searchedOrder.status)}`}>
                          <ClipboardCheck className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-serif italic text-white">1. Synced</span>
                        <span className="text-[8px] text-white/40 uppercase font-semibold">Order Placed</span>
                      </div>

                      {/* Step 2: Hub Checked */}
                      <div className="flex flex-col items-center text-center space-y-2">
                        <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-xs transition-all ${getStatusStepClass('processing', searchedOrder.status)}`}>
                          <ShieldCheck className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-serif italic text-white">2. Inspected</span>
                        <span className="text-[8px] text-white/40 uppercase font-semibold">Quality OK</span>
                      </div>

                      {/* Step 3: Dispatched */}
                      <div className="flex flex-col items-center text-center space-y-2">
                        <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-xs transition-all ${getStatusStepClass('dispatched', searchedOrder.status)}`}>
                          <Truck className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-serif italic text-white">3. Dispatched</span>
                        <span className="text-[8px] text-white/40 uppercase font-semibold">In Transit</span>
                      </div>

                      {/* Step 4: Delivered */}
                      <div className="flex flex-col items-center text-center space-y-2">
                        <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-xs transition-all ${getStatusStepClass('delivered', searchedOrder.status)}`}>
                          <Navigation className="w-4 h-4" />
                        </div>
                        <span className="text-[10px] font-serif italic text-white">4. Arrived</span>
                        <span className="text-[8px] text-white/40 uppercase font-semibold">Delivered</span>
                      </div>
                    </div>
                  </div>

                  {/* Shipment Details list */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans">
                    {/* Items & Shipping address */}
                    <div className="bg-[#050b18] border border-white/5 p-4 rounded-none space-y-3">
                      <div className="flex items-start space-x-2">
                        <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                        <div className="space-y-0.5">
                          <p className="text-[9px] text-white/40 uppercase tracking-wider font-bold">Delivery Location</p>
                          <p className="text-white/80 font-light leading-relaxed">{searchedOrder.shippingAddress}</p>
                        </div>
                      </div>

                      <div className="border-t border-white/5 pt-3">
                        <p className="text-[9px] text-white/40 uppercase tracking-wider font-bold mb-1.5">Package Details</p>
                        <ul className="space-y-1 text-[11px] text-white/70">
                          {searchedOrder.items.map((it, idx) => (
                            <li key={idx} className="flex justify-between font-light">
                              <span className="truncate max-w-[180px]">{it.productName}</span>
                              <span className="font-mono text-white/50">x{it.quantity}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Costing Summary & Simulation */}
                    <div className="bg-[#050b18] border border-white/5 p-4 rounded-none flex flex-col justify-between">
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[11px] text-white/60">
                          <span>Order Date:</span>
                          <span className="text-white font-mono font-bold">{searchedOrder.date}</span>
                        </div>
                        <div className="flex justify-between text-[11px] text-white/60">
                          <span>Estimated Arrival:</span>
                          <span className="text-brand-gold font-bold">{searchedOrder.estimatedDelivery}</span>
                        </div>
                        <div className="flex justify-between text-[11px] text-white/60">
                          <span>Grand Total Paid:</span>
                          <span className="text-white font-bold">{formatPrice(searchedOrder.grandTotal)}</span>
                        </div>
                      </div>

                      {/* Interactive Live Simulation Trigger */}
                      <div className="border-t border-white/5 pt-3 mt-3 flex items-center justify-between">
                        <div className="space-y-0.5">
                          <p className="text-[8px] text-emerald-400 font-bold uppercase tracking-wider flex items-center">
                            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-1 animate-ping"></span>
                            Live Simulator
                          </p>
                          <p className="text-[9px] text-white/30 italic">Test transit updates!</p>
                        </div>
                        <button
                          type="button"
                          onClick={simulateProgress}
                          className="bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold text-[9px] py-1.5 px-3.5 rounded-sm uppercase tracking-widest cursor-pointer transition-all flex items-center space-x-1"
                        >
                          <Play className="w-3 h-3 fill-brand-blue-dark" />
                          <span>Advance Step</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="text-center py-10 text-white/40">
                  <Truck className="w-10 h-10 mx-auto opacity-25 mb-2" />
                  <p className="text-xs">Select or search an Order ID above to see live updates.</p>
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
