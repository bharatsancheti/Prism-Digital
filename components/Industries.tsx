"use client";

import { motion } from "framer-motion";
import {
  Home,
  HeartPulse,
  Shirt,
  UtensilsCrossed,
  Dumbbell,
  GraduationCap,
  Cpu,
  Landmark,
  Sofa,
  Car,
  Sparkle,
  Briefcase,
  type LucideIcon,
} from "lucide-react";
import { INDUSTRIES, SPECTRUM_COLORS, SPECTRUM_HEX } from "@/lib/constants";
import { SectionHeading } from "./Services";

const ICONS: Record<string, LucideIcon> = {
  Home,
  HeartPulse,
  Shirt,
  UtensilsCrossed,
  Dumbbell,
  GraduationCap,
  Cpu,
  Landmark,
  Sofa,
  Car,
  Sparkle,
  Briefcase,
};

export default function Industries() {
  return (
    <section
      className="relative py-28 md:py-36"
      style={{ background: 'linear-gradient(180deg, #191613 0%, #1B1714 100%)' }}
    >
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Industries"
          title="We've Driven Growth Across Every Industry"
          description="From local shops to national brands, our playbook adapts to whatever business you're building."
        />

        <div className="mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {INDUSTRIES.map((ind, i) => {
            const Icon = ICONS[ind.icon];
            const color =
              SPECTRUM_HEX[SPECTRUM_COLORS[i % SPECTRUM_COLORS.length]];
            return (
              <motion.div
                key={ind.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: (i % 6) * 0.06 }}
                className="panel-hover flex flex-col items-center justify-center gap-3 p-6 text-center"
              >
                <Icon size={22} style={{ color }} />
                <span className="text-sm text-white/65 font-medium">
                  {ind.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
