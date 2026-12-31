"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Calendar, Compass } from "lucide-react";
import { EASE } from "@/app/core/motion/tokens";
import { HERO, HERO_SLIDES } from "@/app/core/data/home";
import { Button } from "@/app/shared/ui/Button";
import { Container } from "@/app/shared/ui/Layout";
import { HeroVisual } from "./HeroVisual";

function SplitHeadline({ text, gradientFrom }: { text: string; gradientFrom: number }) {
  const words = text.split(" ");
  const lead = words.slice(0, gradientFrom).join(" ");
  const accent = words.slice(gradientFrom).join(" ");

  return (
    <h1 className="text-display-lg sm:text-display-xl text-slate-900 leading-[1.18] sm:leading-[1.12] pb-1 font-extrabold">
      <span>{lead}</span>{" "}
      {accent ? <span className="text-brand-500">{accent}</span> : null}
    </h1>
  );
}

/**
 * Homepage hero.
 *
 * Asymmetric two-column split — synchronized slide state drives both the
 * right-hand visual carousel and the left-hand copy with smooth transitions.
 */
export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, currentIndex]);

  const activeSlide = HERO_SLIDES[currentIndex] ?? HERO_SLIDES[0];

  return (
    <section
      className="relative isolate overflow-hidden bg-slate-50/40 pt-24 pb-12 lg:pt-28 lg:pb-12"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <Container>
        <div className="grid items-center gap-16 sm:gap-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-20">
          {/* ── Type column ── */}
          <div className="flex flex-col items-start gap-4 sm:gap-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: EASE.outExpo }}
                className="flex flex-col items-start gap-4 sm:gap-6"
              >
                <div className="flex flex-col gap-3 sm:gap-4">
                  <SplitHeadline
                    text={activeSlide.headline}
                    gradientFrom={activeSlide.gradientFrom}
                  />

                  <p className="max-w-md text-sm sm:text-base font-medium text-slate-600">
                    {activeSlide.kicker}
                  </p>
                </div>

                <p className="max-w-xl text-lead text-slate-600">
                  {activeSlide.lead}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-4">
              <Button
                href={HERO.primaryCta.href}
                size="lg"
                variant="primary"
                icon={<Calendar className="size-4 text-brand-300" />}
                magnetic
              >
                {HERO.primaryCta.label}
              </Button>
              <Button
                href={activeSlide.secondaryCta.href}
                size="lg"
                variant="accent"
                icon={<Compass className="size-4 text-white" />}
                magnetic
              >
                {activeSlide.secondaryCta.label}
              </Button>
            </div>
          </div>

          {/* ── Visual column ── */}
          <div className="relative lg:pl-4">
            <HeroVisual
              slides={HERO_SLIDES}
              currentIndex={currentIndex}
              onSelect={setCurrentIndex}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
