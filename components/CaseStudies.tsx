"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CASE_STUDIES, SPECTRUM_HEX } from "@/lib/constants";
import { SectionHeading } from "./Services";

export default function CaseStudies() {
  return (
    <section
      className="relative py-28 md:py-36"
      style={{ background: 'linear-gradient(180deg, #141210 0%, #161310 100%)' }}
    >
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Real Results"
          title="Client Success Stories That Speak For Themselves"
          description="Real businesses, real campaigns, real growth. Here's a look at what we've delivered."
        />

        <div className="mt-16 grid lg:grid-cols-3 gap-6">
          {CASE_STUDIES.map((cs, i) => {
            const hex = SPECTRUM_HEX[cs.color];
            return (
              <motion.div
                key={cs.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.1 }}
                className="spectrum-border group panel p-8 flex flex-col"
              >
                <span
                  className="inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-medium"
                  style={{
                    background: `${hex}1A`,
                    color: hex,
                    border: `1px solid ${hex}40`,
                  }}
                >
                  {cs.industry}
                </span>

                <h3 className="mt-5 font-display text-xl font-bold text-white leading-snug">
                  {cs.title}
                </h3>
                <p className="mt-3 text-sm text-white/50 leading-relaxed font-light">
                  {cs.summary}
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  {cs.metrics.map((m) => (
                    <div key={m.label}>
                      <p
                        className="font-display text-lg font-extrabold"
                        style={{ color: hex }}
                      >
                        {m.value}
                      </p>
                      <p className="mt-0.5 text-[11px] text-white/40 uppercase tracking-wide leading-tight">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-2 pt-6 border-t border-hairline">
                  {cs.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/5 px-3 py-1 text-[11px] text-white/55"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-white/40 group-hover:text-white transition-colors">
                  Full story
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
