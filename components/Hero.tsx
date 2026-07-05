"use client";

import { motion, useAnimationFrame } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, Eye } from "lucide-react";
import { whatsappLink } from "@/lib/constants";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

// Gold-toned service orbit labels
const ORBIT_SERVICES = [
  { label: "Website Dev",      color: "#D4AF37" },
  { label: "SEO",              color: "#E8C96A" },
  { label: "Social Media",     color: "#C9A84C" },
  { label: "Video Editing",    color: "#D4AF37" },
  { label: "Graphic Design",   color: "#E8C96A" },
  { label: "Branding",         color: "#A8893C" },
  { label: "Creative Ideas",   color: "#D4AF37" },
  { label: "Perf. Marketing",  color: "#C9A84C" },
  { label: "Content Creation", color: "#E8C96A" },
];

// Smooth-scroll helper
function scrollToPortfolio(e: React.MouseEvent) {
  e.preventDefault();
  const el = document.querySelector("#portfolio");
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full overflow-hidden pt-32 pb-24 flex items-center"
      style={{ background: 'linear-gradient(160deg, #1E1A13 0%, #191510 60%, #141210 100%)' }}
    >
      {/* Ambient background — warm base + gold glows */}
      <div className="absolute inset-0 -z-10">
        {/* Warm dark base — not flat black */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg, #1E1A13 0%, #191510 60%, #141210 100%)' }} />
        {/* Subtle grid lines */}
        <div
          className="absolute inset-0 opacity-[0.028]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        {/* Left ambient gold glow */}
        <div className="absolute top-24 -left-40 h-96 w-96 rounded-full bg-spectrum-violet/20 blur-[120px] animate-float" />
        {/* Right ambient glow — bottom right */}
        <div className="absolute bottom-10 -right-32 h-[420px] w-[420px] rounded-full bg-spectrum-teal/15 blur-[130px] animate-float-delayed" />
        {/* Center soft warmth */}
        <div className="absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-spectrum-coral/10 blur-[110px] animate-pulse-soft" />
        {/* Gold light emanating from behind the prism — right side */}
        <div
          className="absolute right-0 top-0 h-full w-[55%] pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 75% 48%, rgba(212,175,55,0.10) 0%, rgba(212,175,55,0.04) 38%, transparent 65%)'
          }}
        />
        {/* Bottom section fade to next section color */}
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-[#141210] to-transparent" />
      </div>

      <div className="container-px mx-auto max-w-7xl w-full grid lg:grid-cols-[1.05fr_0.95fr] gap-16 items-center">
        {/* LEFT — content shifted toward center */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-2xl lg:pl-8 xl:pl-14"
        >
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 rounded-full hairline bg-white/[0.03] px-4 py-1.5 mb-8"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
            <span className="eyebrow !text-white/70">
              Digital Marketing Agency, India
            </span>
          </motion.div>

          {/* Heading — white with only "Digital Brand" in gold */}
          <motion.h1
            variants={item}
            className="font-display text-[2.5rem] leading-[1.08] sm:text-6xl lg:text-[4rem] tracking-tight text-white"
          >
            <span className="font-extrabold">Transform Your Business</span>
            <br />
            <span className="font-light text-white/60">Into A </span>
            <span className="font-extrabold">Powerful </span>
            <span className="font-extrabold" style={{ color: "#D4AF37" }}>
              Digital Brand.
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 text-lg text-white/55 leading-relaxed max-w-xl font-light"
          >
            We help businesses grow online through Branding, Website
            Development, Social Media Management, SEO, Content Creation and
            Performance Marketing.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary group"
            >
              Get Free Consultation
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>

            {/* ── View Our Work → smooth scroll to #portfolio ── */}
            <a
              href="#portfolio"
              onClick={scrollToPortfolio}
              className="btn-secondary group"
            >
              <Eye size={18} />
              View Our Work
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-4"
          >
            {[
              ["120+", "Projects"],
              ["60+", "Clients"],
              ["4x", "Avg. Growth"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-display text-2xl font-extrabold text-white">
                  {value}
                </p>
                <p className="text-xs text-white/40 uppercase tracking-wider mt-1">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT — Premium Gold Glass Prism */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
          className="relative hidden lg:block h-[560px]"
        >
          <GlassPrismOrbit />
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   Gold 3D Glass Prism with orbiting service labels
───────────────────────────────────────────── */
function GlassPrismOrbit() {
  const angleRef = useRef(0);
  const [angles, setAngles] = useState<number[]>(
    ORBIT_SERVICES.map((_, i) => (i / ORBIT_SERVICES.length) * 360)
  );

  useAnimationFrame((_, delta) => {
    angleRef.current += delta * 0.018;
    setAngles(
      ORBIT_SERVICES.map((_, i) => {
        const base = (i / ORBIT_SERVICES.length) * 360;
        return base + angleRef.current;
      })
    );
  });

  const cx = 260;
  const cy = 280;
  const orbitRx = 195;
  const orbitRy = 78;

  return (
    <div className="relative h-full w-full flex items-center justify-center">
      <svg
        viewBox="0 0 520 560"
        className="h-full w-full"
        aria-hidden="true"
        style={{ overflow: "visible" }}
      >
        <defs>
          {/* Gold glass prism faces */}
          <linearGradient id="prismFace1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%"   stopColor="#E8C96A" stopOpacity="0.28" />
            <stop offset="50%"  stopColor="#D4AF37" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#A8893C" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="prismFace2" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#ffffff" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.10" />
          </linearGradient>
          <linearGradient id="prismFace3" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%"   stopColor="#C9A84C" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="prismEdge" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#E8C96A" stopOpacity="0.9" />
            <stop offset="50%"  stopColor="#D4AF37" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#A8893C" stopOpacity="0.45" />
          </linearGradient>

          <filter id="prismGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="16" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="dotGlow" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="prismHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#D4AF37" stopOpacity="0.28" />
            <stop offset="45%"  stopColor="#A8893C" stopOpacity="0.10" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient gold halo */}
        <ellipse cx={cx} cy={cy} rx="130" ry="130" fill="url(#prismHalo)" />

        {/* 3-D Gold Glass Prism */}
        <g filter="url(#prismGlow)">
          <polygon
            points={`${cx - 68},${cy - 90} ${cx + 78},${cy} ${cx - 68},${cy + 90}`}
            fill="url(#prismFace1)"
            stroke="url(#prismEdge)"
            strokeWidth="1.2"
            style={{ filter: "drop-shadow(0 0 24px rgba(212,175,55,0.55))" }}
          />
          <polygon
            points={`${cx + 78},${cy} ${cx - 68},${cy + 90} ${cx - 40},${cy + 104}`}
            fill="url(#prismFace2)"
            stroke="rgba(212,175,55,0.10)"
            strokeWidth="0.8"
          />
          <polygon
            points={`${cx - 68},${cy - 90} ${cx + 78},${cy} ${cx - 40},${cy - 104}`}
            fill="url(#prismFace3)"
            stroke="rgba(212,175,55,0.10)"
            strokeWidth="0.8"
          />
          <line
            x1={cx - 68} y1={cy - 90}
            x2={cx + 78} y2={cy}
            stroke="url(#prismEdge)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <line
            x1={cx + 78} y1={cy}
            x2={cx - 68} y2={cy + 90}
            stroke="rgba(232,201,106,0.22)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </g>

        {/* "PRISM DIGITAL" text inside prism */}
        <text
          x={cx - 12} y={cy - 10}
          textAnchor="middle" fontSize="13" fontWeight="800"
          letterSpacing="3"
          fontFamily="var(--font-display), sans-serif"
          fill="rgba(255,255,255,0.92)"
          style={{ filter: "drop-shadow(0 0 7px rgba(212,175,55,0.8))" }}
        >
          PRISM
        </text>
        <text
          x={cx - 12} y={cy + 10}
          textAnchor="middle" fontSize="10.5" fontWeight="700"
          letterSpacing="4"
          fontFamily="var(--font-display), sans-serif"
          fill="rgba(212,175,55,0.85)"
          style={{ filter: "drop-shadow(0 0 5px rgba(212,175,55,0.6))" }}
        >
          DIGITAL
        </text>

        {/* Back-pass: labels behind the prism */}
        {ORBIT_SERVICES.map((svc, i) => {
          const rad = (angles[i] * Math.PI) / 180;
          const lx = cx + orbitRx * Math.cos(rad);
          const ly = cy + orbitRy * Math.sin(rad);
          const depth = Math.sin(rad);
          if (depth > 0) return null;
          const opacity = 0.25 + 0.28 * ((depth + 1) / 2);
          const sc = 0.60 + 0.18 * ((depth + 1) / 2);
          const isRight = Math.cos(rad) > 0;
          return (
            <g key={`back-${svc.label}`}>
              <line x1={cx + 78} y1={cy} x2={lx} y2={ly}
                stroke={svc.color} strokeWidth={sc}
                strokeOpacity={opacity * 0.35} strokeLinecap="round" />
              <circle cx={lx} cy={ly} r={2.6 * sc}
                fill={svc.color} fillOpacity={opacity * 0.65} filter="url(#dotGlow)" />
              <g transform={`translate(${lx}, ${ly}) scale(${sc})`}>
                <rect x={isRight ? 8 : -90} y="-12" width="82" height="22" rx="11"
                  fill="rgba(11,11,11,0.60)" stroke={svc.color}
                  strokeWidth="0.7" strokeOpacity={opacity * 0.5} />
                <text x={isRight ? 49 : -49} y="4.5" textAnchor="middle"
                  fontSize="9" fontWeight="600" letterSpacing="0.4"
                  fontFamily="var(--font-display), sans-serif"
                  fill={svc.color} fillOpacity={opacity * 0.8}>
                  {svc.label}
                </text>
              </g>
            </g>
          );
        })}

        {/* Front-pass: labels in front of prism */}
        {ORBIT_SERVICES.map((svc, i) => {
          const rad = (angles[i] * Math.PI) / 180;
          const lx = cx + orbitRx * Math.cos(rad);
          const ly = cy + orbitRy * Math.sin(rad);
          const depth = Math.sin(rad);
          if (depth <= 0) return null;
          const opacity = 0.65 + 0.35 * ((depth + 1) / 2);
          const sc = 0.78 + 0.22 * ((depth + 1) / 2);
          const isRight = Math.cos(rad) > 0;
          return (
            <g key={`front-${svc.label}`}>
              <line x1={cx + 78} y1={cy} x2={lx} y2={ly}
                stroke={svc.color} strokeWidth={sc * 1.4}
                strokeOpacity={opacity * 0.5} strokeLinecap="round" />
              <circle cx={lx} cy={ly} r={3.5 * sc}
                fill={svc.color} fillOpacity={opacity} filter="url(#dotGlow)" />
              <g transform={`translate(${lx}, ${ly}) scale(${sc})`}>
                <rect x={isRight ? 8 : -90} y="-13" width="82" height="24" rx="12"
                  fill="rgba(11,11,11,0.80)" stroke={svc.color}
                  strokeWidth="0.85" strokeOpacity={opacity * 0.75} />
                <text x={isRight ? 49 : -49} y="5" textAnchor="middle"
                  fontSize="9.5" fontWeight="600" letterSpacing="0.5"
                  fontFamily="var(--font-display), sans-serif"
                  fill={svc.color} fillOpacity={opacity}>
                  {svc.label}
                </text>
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
