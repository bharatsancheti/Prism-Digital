"use client";

import { motion } from "framer-motion";
import {
  Lightbulb,
  Zap,
  Sparkles,
  LineChart,
  Wallet,
  Headset,
  Target,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { WHY_FEATURES, SPECTRUM_COLORS, SPECTRUM_HEX } from "@/lib/constants";
import { SectionHeading } from "./Services";

const ICONS: Record<string, LucideIcon> = {
  Lightbulb,
  Zap,
  Sparkles,
  LineChart,
  Wallet,
  Headset,
  Target,
  ShieldCheck,
};

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="relative py-28 md:py-36"
      style={{ background: 'linear-gradient(180deg, #161310 0%, #191613 100%)' }}
    >
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why Prism Digital"
          title="Why Choose Prism Digital?"
          description="We combine creative craft with performance discipline, so your brand looks premium and performs like it too."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_FEATURES.map((f, i) => {
            const Icon = ICONS[f.icon];
            const color =
              SPECTRUM_HEX[SPECTRUM_COLORS[i % SPECTRUM_COLORS.length]];
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                className="panel-hover p-6"
              >
                <Icon size={20} style={{ color }} />
                <h3 className="mt-4 font-display text-base font-bold text-white">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-white/45 leading-relaxed font-light">
                  {f.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
