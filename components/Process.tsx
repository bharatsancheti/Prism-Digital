"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS, SPECTRUM_COLORS, SPECTRUM_HEX } from "@/lib/constants";
import { SectionHeading } from "./Services";

export default function Process() {
  return (
    <section
      id="process"
      className="relative py-28 md:py-36"
      style={{ background: 'linear-gradient(180deg, #1B1714 0%, #171310 100%)' }}
    >
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How We Work"
          title="A Clear Path From Idea To Growth"
          description="Four disciplined stages keep every project on strategy, on time and measured against real results."
        />

        <div className="relative mt-20">
          <div className="hidden lg:block absolute top-6 left-0 right-0 h-px">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              style={{ transformOrigin: "left" }}
              className="h-full w-full bg-spectrum-gradient opacity-40"
            />
          </div>

          <div className="grid lg:grid-cols-4 gap-10 lg:gap-6">
            {PROCESS_STEPS.map((step, i) => {
              const color = SPECTRUM_HEX[SPECTRUM_COLORS[i * 2]];
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="relative"
                >
                  <div className="flex lg:flex-col items-center lg:items-start gap-4">
                    <div
                      className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink"
                      style={{
                        boxShadow: `0 0 0 1px ${color}55, 0 0 24px -4px ${color}`,
                      }}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ background: color }}
                      />
                    </div>
                    <span
                      className="font-mono text-sm tracking-widest"
                      style={{ color }}
                    >
                      {step.step}
                    </span>
                  </div>

                  <div className="mt-4 lg:pl-0 pl-16">
                    <h3 className="font-display text-xl font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm text-white/50 leading-relaxed font-light max-w-xs">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
