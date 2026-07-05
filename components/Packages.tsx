"use client";

import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { PACKAGES, whatsappLink } from "@/lib/constants";
import { SectionHeading } from "./Services";

export default function Packages() {
  return (
    <section
      id="packages"
      className="relative py-28 md:py-36"
      style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(212,175,55,0.04) 0%, transparent 60%), linear-gradient(180deg, #1C1916 0%, #181512 100%)' }}
    >
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Investment"
          title="Packages Built To Scale With You"
          description="Transparent pricing with no hidden fees. Start where you are, upgrade whenever you're ready to grow further."
        />

        <div className="mt-16 grid md:grid-cols-3 gap-6 items-start">
          {PACKAGES.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className={`relative rounded-3xl p-8 flex flex-col ${
                pkg.recommended
                  ? "bg-white/[0.04] border border-[rgba(212,175,55,0.35)] lg:scale-105 shadow-[0_0_70px_-18px_rgba(212,175,55,0.45)]"
                  : "panel"
              }`}
            >
              {pkg.recommended && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full bg-spectrum-gradient px-4 py-1.5 text-xs font-bold text-black">
                  <Star size={12} fill="black" />
                  Recommended
                </span>
              )}

              <h3 className="font-display text-2xl font-bold text-white">
                {pkg.name}
              </h3>
              <p className="mt-4 font-display text-4xl font-extrabold spectrum-text">
                {pkg.price}
              </p>

              <ul className="mt-8 space-y-3.5 flex-1">
                {pkg.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-3 text-sm text-white/65 font-light"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/10">
                      <Check size={12} className="text-spectrum-teal" />
                    </span>
                    {feat}
                  </li>
                ))}
              </ul>

              <a
                href={whatsappLink(
                  `Hi Prism Digital, I'm interested in the ${pkg.name} package.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 w-full ${
                  pkg.recommended ? "btn-primary" : "btn-secondary"
                }`}
              >
                Book Free Call
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
