"use client";

import { motion } from "framer-motion";
import { MessageCircle, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { SITE, whatsappLink } from "@/lib/constants";
import { SectionHeading } from "./Services";

const CONTACT_CARDS = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: SITE.phone,
    href: whatsappLink(),
    color: "#D4AF37",
  },
  {
    icon: Mail,
    label: "Email",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    color: "#E8C96A",
  },
  {
    icon: Phone,
    label: "Phone",
    value: SITE.phone,
    href: `tel:${SITE.phone.replace(/\s/g, "")}`,
    color: "#D4AF37",
  },
  {
    icon: MapPin,
    label: "Location",
    value: SITE.location,
    href: undefined,
    color: "#C9A84C",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-28 md:py-36"
      style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(212,175,55,0.05) 0%, transparent 65%), linear-gradient(180deg, #141210 0%, #111111 100%)' }}
    >
      <div className="container-px mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[2.5rem] hairline bg-white/[0.02] p-10 md:p-16">
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-spectrum-radial opacity-10 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />

          <div className="relative grid lg:grid-cols-[1fr_1fr] gap-14 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="eyebrow inline-flex items-center gap-2">
                <span className="h-px w-6 bg-spectrum-gradient" />
                Get In Touch
              </span>
              <h2 className="section-title mt-4">
                Ready To Split Your Growth Into Every Channel?
              </h2>
              <p className="mt-5 text-white/50 text-lg leading-relaxed font-light max-w-md">
                Tell us about your business on WhatsApp and we&apos;ll reply
                within a few hours with a plan built for you.
              </p>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-8 group"
              >
                Chat On WhatsApp
                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-4">
              {CONTACT_CARDS.map((card, i) => {
                const Icon = card.icon;
                const content = (
                  <>
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{
                        background: `${card.color}1A`,
                        border: `1px solid ${card.color}40`,
                      }}
                    >
                      <Icon size={18} style={{ color: card.color }} />
                    </div>
                    <p className="mt-4 text-xs uppercase tracking-wider text-white/40">
                      {card.label}
                    </p>
                    <p className="mt-1 text-sm font-medium text-white break-words">
                      {card.value}
                    </p>
                  </>
                );

                return (
                  <motion.div
                    key={card.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                  >
                    {card.href ? (
                      <a
                        href={card.href}
                        target={card.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="block panel-hover p-6 h-full"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="panel p-6 h-full">{content}</div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
