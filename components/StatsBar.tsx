"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";
import { STATS } from "@/lib/constants";

export default function StatsBar() {
  return (
    <section
      className="relative border-y border-hairline"
      style={{ background: 'linear-gradient(180deg, #131110 0%, #111111 100%)' }}
    >
      <div className="container-px mx-auto max-w-7xl py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="text-center md:text-left"
          >
            <StatCounter {...stat} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function StatCounter({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <div>
      <p
        ref={ref}
        className="font-display text-3xl md:text-4xl font-extrabold spectrum-text inline-block"
      >
        {display}
        {suffix}
      </p>
      <p className="mt-1.5 text-xs md:text-sm text-white/45 uppercase tracking-wider">
        {label}
      </p>
    </div>
  );
}
