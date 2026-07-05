"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Globe, Play } from "lucide-react";
import { WEBSITE_PROJECTS, VIDEO_PROJECTS, SPECTRUM_HEX } from "@/lib/constants";
import { SectionHeading } from "./Services";

const TABS = ["Websites", "Video Editing"] as const;

export default function Portfolio() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Websites");

  return (
    <section
      id="portfolio"
      className="relative py-28 md:py-36"
      style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.035) 0%, transparent 50%), linear-gradient(180deg, #1A1714 0%, #171411 100%)' }}
    >
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Our Work"
          title="Real Projects, Real Clients"
          description="A look at the websites we've launched and the video content we've cut for real businesses."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${
                tab === t
                  ? "bg-spectrum-gradient text-black"
                  : "hairline bg-white/[0.02] text-white/55 hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {tab === "Websites" ? (
            <motion.div
              key="websites"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {WEBSITE_PROJECTS.map((site) => {
                const hex = SPECTRUM_HEX[site.color];
                return (
                  <a
                    key={site.name}
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group spectrum-border relative overflow-hidden rounded-2xl panel p-8 flex flex-col"
                  >
                    <div
                      className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-0 group-hover:opacity-20 blur-3xl transition-opacity duration-500"
                      style={{ background: hex }}
                    />
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl"
                      style={{
                        background: `${hex}1A`,
                        border: `1px solid ${hex}40`,
                      }}
                    >
                      <Globe size={20} style={{ color: hex }} />
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold text-white">
                      {site.name}
                    </h3>
                    <p className="mt-2.5 text-sm text-white/50 leading-relaxed font-light flex-1">
                      {site.description}
                    </p>
                    <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-white/50 group-hover:text-white transition-colors">
                      Visit live site
                      <ArrowUpRight
                        size={14}
                        className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </a>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="videos"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="mt-14 space-y-14"
            >
              {Array.from(new Set(VIDEO_PROJECTS.map((v) => v.category))).map(
                (category) => (
                  <div key={category}>
                    <h3 className="font-display text-lg font-bold text-white/80 mb-5">
                      {category}
                    </h3>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {VIDEO_PROJECTS.filter((v) => v.category === category).map(
                        (video) => (
                          <VideoCard key={video.driveId} video={video} />
                        )
                      )}
                    </div>
                  </div>
                )
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function VideoCard({
  video,
}: {
  video: { title: string; driveId: string; color: string };
}) {
  const [playing, setPlaying] = useState(false);
  const hex = SPECTRUM_HEX[video.color as keyof typeof SPECTRUM_HEX];

  return (
    <div className="group overflow-hidden rounded-2xl panel">
      <div className="relative aspect-video w-full overflow-hidden bg-panel-raised">
        {playing ? (
          <iframe
            src={`https://drive.google.com/file/d/${video.driveId}/preview`}
            className="absolute inset-0 h-full w-full"
            allow="autoplay; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            onClick={() => setPlaying(true)}
            className="absolute inset-0 flex items-center justify-center"
            aria-label={`Play ${video.title}`}
          >
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: `radial-gradient(circle at 30% 30%, ${hex}66, transparent 65%)`,
              }}
            />
            <span
              className="relative flex h-14 w-14 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110"
              style={{ background: hex }}
            >
              <Play size={22} className="text-black ml-1" fill="black" />
            </span>
          </button>
        )}
      </div>
      <div className="p-5">
        <h4 className="font-display text-sm font-semibold text-white">
          {video.title}
        </h4>
      </div>
    </div>
  );
}
