import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { AliceLogo } from './AliceLogo';
import { ScrollTrigger } from '../lib/gsapSetup';

type Phase = 'drawing' | 'opening' | 'done';

const EASE_IN_OUT: [number, number, number, number] = [0.77, 0, 0.175, 1];
const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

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
        transition={{ duration: 0.62, ease: EASE_IN_OUT }}
        className="relative flex h-1/2 w-full flex-col items-center justify-end bg-[#140407] pb-7 sm:pb-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: isOpening ? 0 : 1, y: isOpening ? -4 : 0 }}
          transition={{ duration: isOpening ? 0.2 : 0.35, ease: EASE_OUT }}
          className="relative z-10 flex flex-col items-center gap-3 px-4 text-center"
        >
          <AliceLogo variant="emblem" className="h-10 sm:h-11 w-auto" />
          <p className="text-xs sm:text-sm font-medium tracking-[0.28em] text-[#F7F2EA]/90 uppercase">
            Alice de Andrade
          </p>
        </motion.div>

        {/* Upper split edge of the line */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-[#A57206]/70 via-[#FCC221] to-[#FFE07A]/80 transition-opacity duration-100 ${
            isOpening ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </motion.div>

      {/* Bottom Curtain */}
      <motion.div
        initial={{ y: '0%' }}
        animate={{ y: isOpening ? '100%' : '0%' }}
        transition={{ duration: 0.62, ease: EASE_IN_OUT }}
        onAnimationComplete={() => {
          if (isOpening) {
            setPhase('done');
          }
        }}
        className="relative flex h-1/2 w-full flex-col items-center justify-start bg-[#140407] pt-5 sm:pt-6"
      >
        {/* Lower split edge of the line */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r from-[#A57206]/70 via-[#FCC221] to-[#FFE07A]/80 transition-opacity duration-100 ${
            isOpening ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: isOpening ? 0 : 0.65 }}
          transition={{ duration: isOpening ? 0.18 : 0.35, ease: EASE_OUT }}
          className="text-[10px] sm:text-[11px] font-medium tracking-[0.3em] text-[#FCC221] uppercase"
        >
          Advocacia · Ilhéus — BA
        </motion.p>
      </motion.div>

      {/* Center Horizontal Line Drawing Left -> Right */}
      {!isOpening && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-20 -translate-y-1/2 h-[1.5px]"
        >
          <div className="absolute inset-0 bg-[#FCC221]/12" />

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.68, ease: EASE_OUT }}
            onAnimationComplete={() => {
              window.setTimeout(() => setPhase('opening'), 90);
            }}
            className="h-full w-full origin-left bg-gradient-to-r from-[#A57206] via-[#FCC221] to-[#FFE07A]"
          />
        </div>
      )}
    </div>
  );
};
