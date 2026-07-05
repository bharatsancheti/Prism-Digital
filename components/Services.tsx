"use client";

import { motion } from "framer-motion";
import {
  Gem,
  MonitorSmartphone,
  Layout,
  Share2,
  PenTool,
  Clapperboard,
  TrendingUp,
  Rocket,
  Search,
  AtSign,
  Users,
  type LucideIcon,
} from "lucide-react";
import { SERVICES, SPECTRUM_HEX } from "@/lib/constants";

const ICONS: Record<string, LucideIcon> = {
  Gem,
  MonitorSmartphone,
  Layout,
  Share2,
  PenTool,
  Clapperboard,
  TrendingUp,
  Rocket,
  Search,
  AtSign,
  Users,
};

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-28 md:py-36"
      style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.045) 0%, transparent 55%), linear-gradient(180deg, #1C1916 0%, #181512 100%)' }}
    >
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="What We Do"
          title="One Business. Every Growth Channel."
          description="Like light through a prism, we split your brand into every channel it needs to grow, each one engineered by a specialist."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon];
            const hex = SPECTRUM_HEX[service.color];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
                className="spectrum-border group relative panel p-7 overflow-hidden hover:-translate-y-1.5"
              >
                <div
                  className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-0 group-hover:opacity-20 blur-3xl transition-opacity duration-500"
                  style={{ background: hex }}
                />
                <div className="mb-6 flex items-center justify-between">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
                    style={{
                      background: `${hex}1A`,
                      border: `1px solid ${hex}40`,
                    }}
                  >
                    <Icon size={22} style={{ color: hex }} />
                  </div>
                  <span className="num-badge">0{i + 1}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm text-white/50 leading-relaxed font-light">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  center?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={center ? "max-w-2xl mx-auto text-center" : "max-w-2xl"}
    >
      <span className="eyebrow inline-flex items-center gap-2">
        <span className="h-px w-6 bg-spectrum-gradient" />
        {eyebrow}
      </span>
      <h2 className="section-title mt-4">{title}</h2>
      {description && (
        <p className="mt-5 text-white/50 text-lg leading-relaxed font-light">
          {description}
        </p>
      )}
    </motion.div>
  );
}
