"use client";

import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS, SPECTRUM_HEX } from "@/lib/constants";
import { SectionHeading } from "./Services";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = useCallback(() => {
    setDirection(1);
    setIndex((i) => (i + 1) % TESTIMONIALS.length);
  }, []);

  const prev = () => {
    setDirection(-1);
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next]);

  const current = TESTIMONIALS[index];
  const hex = SPECTRUM_HEX[current.color];

  return (
    <section
      className="relative py-28 md:py-36 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #141110 0%, #161310 100%)' }}
    >
      <div className="container-px mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Client Voices"
          title="Don't Just Take Our Word For It"
        />

        <div className="mt-16 relative">
          <div className="panel p-10 md:p-14 min-h-[280px] flex flex-col justify-center relative overflow-hidden">
            <div
              className="absolute -top-10 -left-10 h-40 w-40 rounded-full opacity-15 blur-3xl transition-colors duration-700"
              style={{ background: hex }}
            />
            <Quote size={40} className="mb-4 opacity-25" style={{ color: hex }} />
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={index}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <p className="font-display text-xl md:text-2xl font-medium text-white leading-snug">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-full font-display font-bold text-black"
                    style={{ background: hex }}
                  >
                    {current.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{current.name}</p>
                    <p className="text-sm text-white/45">{current.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-6">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full hairline hover:border-white/30"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.name}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => {
                    setDirection(i > index ? 1 : -1);
                    setIndex(i);
                  }}
                  className="h-1.5 rounded-full transition-all duration-300"
                  style={{
                    width: i === index ? 24 : 8,
                    background: i === index ? hex : "rgba(255,255,255,0.2)",
                  }}
                />
              ))}
            </div>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full hairline hover:border-white/30"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
