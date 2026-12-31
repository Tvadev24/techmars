"use client";

import { AnimatePresence, motion } from "motion/react";
import { EASE } from "@/app/core/motion/tokens";
import type { HeroSlide } from "@/app/core/data/home";

interface HeroVisualProps {
  slides: HeroSlide[];
  currentIndex: number;
  onSelect: (index: number) => void;
}

export function HeroVisual({ slides, currentIndex, onSelect }: HeroVisualProps) {
  const activeSlide = slides[currentIndex] ?? slides[0];

  return (
    <div className="relative mx-auto flex w-full max-w-[300px] items-center justify-center p-4 sm:max-w-[412px] lg:max-w-[552px]">
      {/* ── Background Curved Wave Shape ── */}
      <div 
        aria-hidden
        className="pointer-events-none absolute -right-[8%] top-0 lg:-top-[14%] -z-10 aspect-square w-[105%] rounded-full bg-brand-500 opacity-95 shadow-2xl transition-all duration-700" 
        style={{ borderRadius: "40% 60% 30% 70% / 60% 40% 60% 40%" }}
      />
      <div 
        aria-hidden
        className="pointer-events-none absolute -right-[5%] top-0 lg:-top-[10%] -z-10 aspect-square w-[95%] rounded-full bg-brand-400/20 blur-2xl" 
      />

      {/* ── Main Hero Image with Curved Shield Mask & White Border (Larger & Shifted Upwards) ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.85, ease: EASE.outExpo }}
        className="relative z-10 overflow-hidden rounded-tl-3xl rounded-br-3xl rounded-tr-xl rounded-bl-xl sm:rounded-tl-[2.5rem] sm:rounded-br-[2.5rem] sm:rounded-tr-2xl sm:rounded-bl-2xl border-[6px] sm:border-[12px] border-white bg-slate-100 shadow-[0_25px_60px_rgba(0,0,0,0.18)] w-full aspect-[4/3] lg:-translate-y-8 lg:-mt-4"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activeSlide.id}
            src={activeSlide.image}
            alt={activeSlide.alt}
            initial={{ opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.55, ease: EASE.outExpo }}
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* Soft lighting overlay */}
        <div className="absolute inset-0 bg-linear-to-tr from-brand-900/10 via-transparent to-white/10 pointer-events-none z-10" />

        {/* Dot navigation indicators */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-20 bg-slate-950/45 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => onSelect(idx)}
              className={`size-2 rounded-full transition-all duration-300 cursor-pointer ${
                idx === currentIndex ? "bg-[#eb5b28] w-4.5" : "bg-white/60 hover:bg-white"
              }`}
              aria-label={`Go to slide ${idx + 1}: ${slide.alt}`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
