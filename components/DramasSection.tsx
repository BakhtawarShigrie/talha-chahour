// components/DramasSection.tsx
"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Play, Radio, ArrowRight } from "lucide-react";
import { DRAMAS_LIST, SITE_IMAGES } from "@/data/talhaData";

export default function DramasSection() {
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const scrollSlider = (direction: "left" | "right") => {
    if (!sliderRef.current) return;
    const amount = direction === "left" ? -340 : 340;
    sliderRef.current.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section
      id="dramas"
      className="relative w-full pt-24 pb-28 md:pt-28 md:pb-32 bg-[#090909] overflow-hidden -mt-1"
    >
      {/* Desktop Background Image */}
      <div
        className="hidden md:block absolute inset-0 bg-cover bg-center bg-no-repeat opacity-45 saturate-[0.75] brightness-90 pointer-events-none"
        style={{ backgroundImage: `url('${SITE_IMAGES.dramasDesktop}')` }}
      />

      {/* Mobile Background Image */}
      <div
        className="block md:hidden absolute inset-0 bg-cover bg-center bg-no-repeat opacity-45 saturate-[0.75] brightness-90 pointer-events-none"
        style={{ backgroundImage: `url('${SITE_IMAGES.dramasMobile}')` }}
      />

      {/* Top Seamless Merge Gradient (Blends smoothly with About bottom) */}
      <div className="absolute top-0 inset-x-0 h-36 bg-gradient-to-b from-[#090909] via-[#090909]/85 to-transparent pointer-events-none z-[5]" />

      {/* Center Ambient Overlay */}
      <div className="absolute inset-0 bg-[#090909]/35 pointer-events-none" />

      {/* Bottom Seamless Merge Gradient (Blends smoothly into Footer top) */}
      <div className="absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-[#090909] via-[#090909]/85 to-transparent pointer-events-none z-[5]" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
              His <span className="text-[#E11D2B]">Dramas</span>
            </h2>
            <div className="mt-2.5 flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-zinc-200">
              <span className="drop-shadow">A journey through unforgettable characters...</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#E11D2B]/45 text-[#ff4d5a] font-medium">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                Click any drama to watch full episodes live here
              </span>
            </div>
          </div>

          <Link
            href={`/dramas/${DRAMAS_LIST[0].slug}`}
            className="self-start sm:self-auto group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-zinc-700 bg-zinc-950/85 backdrop-blur-md hover:border-[#E11D2B] text-xs sm:text-sm font-medium text-white transition-all"
          >
            <span>Watch All Dramas</span>
            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
          </Link>
        </div>

        <div className="relative">
          <button
            onClick={() => scrollSlider("left")}
            aria-label="Scroll Left"
            className="hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-zinc-950/90 border border-zinc-800 hover:border-[#E11D2B] hover:bg-[#E11D2B] text-white shadow-xl absolute -left-5 top-1/2 -translate-y-1/2 z-20 transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            ref={sliderRef}
            className="flex gap-5 overflow-x-auto drama-scrollbar scroll-smooth pb-5"
          >
            {DRAMAS_LIST.map((drama) => (
              <Link
                key={drama.slug}
                href={`/dramas/${drama.slug}`}
                className="group relative flex-none w-[215px] sm:w-[240px] h-[330px] sm:h-[360px] rounded-2xl overflow-hidden border border-zinc-800/90 hover:border-[#E11D2B] bg-zinc-900 transition-all duration-500 hover:-translate-y-1.5 shadow-2xl"
              >
                <img
                  src={drama.poster}
                  alt={drama.title}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/10 text-[10px] font-semibold text-zinc-200">
                    {drama.network}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-[#E11D2B] text-[10px] font-bold text-white shadow">
                    WATCH
                  </span>
                </div>

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 rounded-full bg-[#E11D2B]/95 flex items-center justify-center shadow-[0_0_25px_rgba(225,29,43,0.85)] scale-90 group-hover:scale-100 transition-transform">
                    <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                  </div>
                </div>

                <div className="absolute bottom-0 inset-x-0 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-lg font-bold text-white truncate">
                      {drama.title}
                    </h3>
                    <span className="text-xs font-semibold text-[#ff4d5a] shrink-0">
                      {drama.year}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-300 mt-0.5 truncate">
                    as {drama.role}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <button
            onClick={() => scrollSlider("right")}
            aria-label="Scroll Right"
            className="hidden md:flex items-center justify-center w-11 h-11 rounded-full bg-zinc-950/90 border border-zinc-800 hover:border-[#E11D2B] hover:bg-[#E11D2B] text-white shadow-xl absolute -right-5 top-1/2 -translate-y-1/2 z-20 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}