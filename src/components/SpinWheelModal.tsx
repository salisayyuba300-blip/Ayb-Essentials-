import React, { useState, useRef, useEffect } from 'react';
import { X, Sparkles, Gift, Copy, CheckCircle2, RotateCw } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SpinWheelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyPromoCode?: (code: string) => void;
}

const SEGMENTS = [
  { label: 'WELCOME10', color: '#0a1226', text: '#ffffff', value: 'WELCOME10', desc: '10% Off Sitewide' },
  { label: 'AYB15', color: '#d4af37', text: '#0a1226', value: 'AYB15', desc: '15% Off Premium Selection' },
  { label: 'FREE SHIPPING', color: '#050b18', text: '#d4af37', value: 'AYB15', desc: 'Free Delivery Active' },
  { label: 'SUPERDEAL20', color: '#10b981', text: '#ffffff', value: 'SUPERDEAL20', desc: '20% Off Mega Deal' },
  { label: 'WELCOME10', color: '#0a1226', text: '#ffffff', value: 'WELCOME10', desc: '10% Off Sitewide' },
  { label: 'AYB15', color: '#d4af37', text: '#0a1226', value: 'AYB15', desc: '15% Off Premium Selection' },
];

export default function SpinWheelModal({ isOpen, onClose, onApplyPromoCode }: SpinWheelModalProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [prizeIndex, setPrizeIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [hasSpun, setHasSpun] = useState(() => {
    return localStorage.getItem('ayb_has_spun_today') === 'true';
  });

  const audioCtxRef = useRef<AudioContext | null>(null);

  // Play mechanical ticking sound using Web Audio API
  const playClickSound = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.05);

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch {
      // Audio fallback in case of strict browser blocks
    }
  };

  const handleSpin = () => {
    if (isSpinning || hasSpun) return;

    setIsSpinning(true);
    setPrizeIndex(null);
    setCopied(false);

    // Pick a random landing segment (we ensure they win a premium coupon!)
    const randomIndex = Math.floor(Math.random() * SEGMENTS.length);
    const segmentDegree = 360 / SEGMENTS.length;
    
    // Calculate final rotation to align the pointer (top 0 degrees) with the segment
    // Segment 0 center is at: 90 - (segmentDegree/2) -> to make pointing at 0 / Top perfect
    const pointerOffset = 270; 
    const targetSegmentCenter = randomIndex * segmentDegree + (segmentDegree / 2);
    const targetRotation = 360 * 5 + (pointerOffset - targetSegmentCenter); // 5 full spins + alignment

    setRotation(targetRotation);

    // Tick sound effect interval simulation
    let currentRotation = 0;
    const tickInterval = setInterval(() => {
      currentRotation += (targetRotation / 50);
      if (currentRotation >= targetRotation) {
        clearInterval(tickInterval);
      } else {
        playClickSound();
      }
    }, 70);

    setTimeout(() => {
      clearInterval(tickInterval);
      setIsSpinning(false);
      setPrizeIndex(randomIndex);
      setHasSpun(true);
      localStorage.setItem('ayb_has_spun_today', 'true');
    }, 4000);
  };

  const handleCopy = () => {
    if (prizeIndex === null) return;
    const code = SEGMENTS[prizeIndex].value;
    navigator.clipboard.writeText(code);
    setCopied(true);
    if (onApplyPromoCode) {
      onApplyPromoCode(code);
    }
    setTimeout(() => setCopied(false), 2500);
  };

  const handleResetSpin = () => {
    // Hidden debug reset for ease of testing
    localStorage.removeItem('ayb_has_spun_today');
    setHasSpun(false);
    setPrizeIndex(null);
    setRotation(0);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          {/* Backdrop Overlay */}
          <motion.div
            id="spin-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            id="spin-modal-card"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 280 }}
            className="bg-[#0a1226] border border-white/10 w-full max-w-md shadow-2xl relative p-6 sm:p-8 z-10 text-center overflow-hidden"
          >
            {/* Close */}
            <button
              id="close-spin-modal"
              onClick={onClose}
              className="absolute top-4 right-4 text-white/40 hover:text-brand-gold p-2 hover:bg-white/5 rounded-sm cursor-pointer transition-all border border-white/5"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="space-y-1.5 mb-6 flex flex-col items-center">
              <div className="bg-brand-gold/10 text-brand-gold p-2 border border-brand-gold/20 rounded-full mb-2">
                <Gift className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-serif italic text-white font-normal leading-tight">
                Daily Lucky Coupon Wheel
              </h3>
              <p className="text-xs text-white/50 max-w-xs font-light">
                Spin once a day to unlock guaranteed discount codes for your luxury cart items!
              </p>
            </div>

            {/* The Visual SVG Wheel */}
            <div className="relative w-64 h-64 mx-auto mb-8 flex items-center justify-center">
              {/* Outer Golden Border & Shadow Ring */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-gold to-yellow-500 rounded-full border-4 border-[#0a1226] shadow-xl z-0" />
              
              {/* Ticking physical dial indicator (pointer) at the very top */}
              <div className="absolute top-[-8px] left-1/2 -translate-x-1/2 w-6 h-6 z-20 flex flex-col items-center">
                <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[12px] border-t-amber-400 drop-shadow-md" />
              </div>

              {/* Rotating inner canvas */}
              <div
                id="spinning-canvas"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: isSpinning ? 'transform 4000ms cubic-bezier(0.1, 0.8, 0.1, 1)' : 'none'
                }}
                className="w-[244px] h-[244px] rounded-full overflow-hidden relative z-10"
              >
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  {SEGMENTS.map((seg, i) => {
                    const angle = 360 / SEGMENTS.length;
                    const rotate = i * angle;
                    // Create path for slice
                    const r = 50;
                    const rad1 = (rotate - 90) * Math.PI / 180;
                    const rad2 = (rotate + angle - 90) * Math.PI / 180;
                    const x1 = 50 + r * Math.cos(rad1);
                    const y1 = 50 + r * Math.sin(rad1);
                    const x2 = 50 + r * Math.cos(rad2);
                    const y2 = 50 + r * Math.sin(rad2);

                    const pathData = `M 50 50 L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`;

                    return (
                      <g key={i}>
                        <path d={pathData} fill={seg.color} />
                        {/* Segment text labels */}
                        <text
                          x="50"
                          y="20"
                          transform={`rotate(${rotate + angle / 2} 50 50)`}
                          fill={seg.text}
                          fontSize="5.5"
                          fontFamily="monospace"
                          fontWeight="bold"
                          textAnchor="middle"
                        >
                          {seg.label}
                        </text>
                      </g>
                    );
                  })}
                  
                  {/* Small inner center gold cap */}
                  <circle cx="50" cy="50" r="10" fill="#d4af37" stroke="#0a1226" strokeWidth="2" />
                </svg>
              </div>
            </div>

            {/* Actions & Prize Display */}
            <div className="space-y-4">
              <AnimatePresence mode="wait">
                {prizeIndex !== null ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="bg-[#050b18] border border-emerald-500/20 p-4 rounded-none space-y-3"
                  >
                    <div className="flex items-center justify-center space-x-1.5 text-emerald-400 text-xs font-bold">
                      <Sparkles className="w-4 h-4 text-brand-gold" />
                      <span>CONGRATULATIONS! YOU WON</span>
                    </div>
                    
                    <div className="space-y-1">
                      <p className="text-xl font-mono text-white font-black tracking-widest uppercase">
                        {SEGMENTS[prizeIndex].value}
                      </p>
                      <p className="text-[10px] text-white/50 uppercase tracking-wider">
                        {SEGMENTS[prizeIndex].desc}
                      </p>
                    </div>

                    <button
                      id="copy-prize-code-btn"
                      onClick={handleCopy}
                      className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold py-3 px-5 text-xs uppercase tracking-widest rounded-sm cursor-pointer transition-colors flex items-center justify-center space-x-2"
                    >
                      {copied ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Copied & Applied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy Discount Code</span>
                        </>
                      )}
                    </button>
                  </motion.div>
                ) : (
                  <div>
                    {hasSpun ? (
                      <div className="space-y-3">
                        <p className="text-xs text-white/40 italic">
                          You have used your free lucky spin for today. Come back tomorrow!
                        </p>
                        {/* Hidden Reset Trigger for seamless testing review */}
                        <button
                          onClick={handleResetSpin}
                          className="text-[9px] text-brand-gold/40 hover:text-brand-gold uppercase tracking-wider cursor-pointer font-serif italic"
                        >
                          (Developer Override: Reset Spin State)
                        </button>
                      </div>
                    ) : (
                      <button
                        id="spin-wheel-trigger-btn"
                        onClick={handleSpin}
                        disabled={isSpinning}
                        className={`w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold py-4 px-6 text-xs uppercase tracking-widest rounded-sm cursor-pointer transition-all flex items-center justify-center space-x-2 ${
                          isSpinning ? 'opacity-50 cursor-not-allowed animate-pulse' : ''
                        }`}
                      >
                        <RotateCw className={`w-4 h-4 ${isSpinning ? 'animate-spin' : ''}`} />
                        <span>{isSpinning ? 'SPINNING WHEEL...' : 'SPIN THE WHEEL NOW'}</span>
                      </button>
                    )}
                  </div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
