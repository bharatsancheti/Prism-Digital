"use client";

import { PLATFORMS } from "@/lib/constants";

export default function Platforms() {
  const loop = [...PLATFORMS, ...PLATFORMS];

  return (
    <section
      className="relative py-16 border-y border-hairline overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #111111 0%, #131210 100%)' }}
    >
      <p className="text-center eyebrow mb-8">Powered By Industry-Leading Tools</p>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#111111] to-transparent z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#131210] to-transparent z-10" />
        <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-4">
          {loop.map((p, i) => (
            <span
              key={`${p}-${i}`}
              className="whitespace-nowrap rounded-full hairline bg-white/[0.02] px-6 py-2.5 text-sm text-white/50 font-medium"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
