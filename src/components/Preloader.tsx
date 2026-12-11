import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { AliceLogo } from './AliceLogo';
import { ScrollTrigger } from '../lib/gsapSetup';

type Phase = 'drawing' | 'opening' | 'done';

export const Preloader: React.FC = () => {
  const [phase, setPhase] = useState<Phase>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'drawing';
  });

  useEffect(() => {
    if (phase === 'done') {
      document.body.style.overflow = '';
      window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
      return;
    }

    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  if (phase === 'done') {
    return null;
  }

  const isOpening = phase === 'opening';

  return (
    <div
      role="status"
      aria-label="Carregando site Dra. Alice de Andrade"
      className={`fixed inset-0 z-[100] flex flex-col overflow-hidden select-none ${
        isOpening ? 'pointer-events-none' : 'pointer-events-auto'
      }`}
    >
      {/* Top Curtain */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isOpening ? '-100%' : '0%' }}
        transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
        className="relative flex h-1/2 w-full flex-col items-center justify-end bg-[#180509] pb-7 sm:pb-9"
      >
        {/* Subtle ambient wine glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 opacity-40"
          style={{
            background:
              'radial-gradient(ellipse 60% 90% at 50% 100%, rgba(144,27,45,0.48), transparent 75%)',
          }}
        />

        {/* Brand emblem & name gently revealed above the line */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? -6 : 0 }}
          transition={{ duration: isOpening ? 0.3 : 0.55, delay: isOpening ? 0 : 0.12 }}
          className="relative z-10 flex flex-col items-center gap-3 px-4 text-center"
        >
          <AliceLogo variant="emblem" className="h-11 sm:h-13 w-auto" />
          <p className="font-serif-editorial text-lg sm:text-xl font-semibold tracking-[0.22em] text-[#FAF6F0] uppercase">
            Alice de Andrade
          </p>
        </motion.div>

        {/* Upper split half of the golden line */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-[#B37E08] via-[#FCC221] to-[#FFE07A] shadow-[0_0_16px_rgba(252,194,33,0.55)] transition-opacity duration-150 ${
            isOpening ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </motion.div>

      {/* Bottom Curtain */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isOpening ? '100%' : '0%' }}
        transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
        onAnimationComplete={() => {
          if (isOpening) {
            setPhase('done');
          }
        }}
        className="relative flex h-1/2 w-full flex-col items-center justify-start bg-[#180509] pt-6 sm:pt-7"
      >
        {/* Lower split half of the golden line */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-[#B37E08] via-[#FCC221] to-[#FFE07A] shadow-[0_0_16px_rgba(252,194,33,0.55)] transition-opacity duration-150 ${
            isOpening ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <motion.p
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: isOpening ? 0 : 0.72, y: isOpening ? 6 : 0 }}
          transition={{ duration: isOpening ? 0.3 : 0.55, delay: isOpening ? 0 : 0.2 }}
          className="text-[10px] sm:text-xs font-medium tracking-[0.32em] text-[#FCC221] uppercase"
        >
          Advocacia & Consultoria Jurídica
        </motion.p>
      </motion.div>

      {/* Center Horizontal Line Drawing Left -> Right */}
      {!isOpening && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-20 -translate-y-1/2 h-[2px]"
        >
          {/* Subtle architectural base guide */}
          <div className="absolute inset-0 bg-[#FCC221]/10" />

          {/* Sweeping gold line from left edge to right edge */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={() => {
              window.setTimeout(() => setPhase('opening'), 140);
            }}
            className="h-full w-full origin-left bg-gradient-to-r from-[#B37E08] via-[#FCC221] to-[#FFE07A] shadow-[0_0_20px_rgba(252,194,33,0.75)]"
          />

          {/* Leading light spark traveling left to right */}
          <motion.div
            initial={{ left: '0%', opacity: 1 }}
            animate={{ left: '100%', opacity: [0.4, 1, 0.9, 0] }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-1/2 h-2.5 w-16 -translate-x-full -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-[#FFE07A] to-white blur-[3px]"
          />
        </div>
      )}
    </div>
  );
};
