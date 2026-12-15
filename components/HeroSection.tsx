// components/HeroSection.tsx
"use client";

import React, { useEffect, useRef } from "react";
import { Play, Award, Star, Clapperboard } from "lucide-react";
import { SITE_IMAGES } from "@/data/talhaData";

export default function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const isAutoScrolling = useRef(false);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return;

    let touchStartY = 0;

    const isInsideDropdown = (target: EventTarget | null) => {
      return (
        target instanceof HTMLElement &&
        Boolean(target.closest('[data-search-dropdown="true"]'))
      );
    };

    const scrollToAbout = () => {
      if (isAutoScrolling.current) return;
      const aboutEl = document.getElementById("about");
      if (!aboutEl) return;

      isAutoScrolling.current = true;
      aboutEl.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        isAutoScrolling.current = false;
      }, 950);
    };

    const handleWheel = (e: WheelEvent) => {
      if (isInsideDropdown(e.target)) return;
      if (window.scrollY < 40 && e.deltaY > 12) {
        e.preventDefault();
        scrollToAbout();
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (isInsideDropdown(e.target)) return;
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (isInsideDropdown(e.target)) return;
      const deltaY = touchStartY - e.touches[0].clientY;
      if (window.scrollY < 40 && deltaY > 25) {
        scrollToAbout();
      }
    };

    heroEl.addEventListener("wheel", handleWheel, { passive: false });
    heroEl.addEventListener("touchstart", handleTouchStart, { passive: true });
    heroEl.addEventListener("touchmove", handleTouchMove, { passive: true });

    return () => {
      heroEl.removeEventListener("wheel", handleWheel);
      heroEl.removeEventListener("touchstart", handleTouchStart);
      heroEl.removeEventListener("touchmove", handleTouchMove);
    };
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative w-full h-screen min-h-[640px] flex flex-col justify-end overflow-hidden bg-[#090909]"
    >
      {/* Desktop Background Image */}
      <div
        className="hidden md:block absolute inset-0 bg-cover bg-center bg-no-repeat scale-[1.01]"
        style={{ backgroundImage: `url('${SITE_IMAGES.heroDesktop}')` }}
      />

      {/* Mobile Background Image */}
      <div
        className="block md:hidden absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${SITE_IMAGES.heroMobile}')` }}
      />

      {/* Cinematic Vignette & Bottom Seamless Dissolve Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-black/30 to-black/55 pointer-events-none" />
      <div className="absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-[#090909] via-[#090909]/85 to-transparent pointer-events-none z-[5]" />

      {/* Bottom Area: Mobile Tagline + "Watch Dramas" directly above Stats Row */}
      <div className="relative z-20 w-full max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 pb-7 md:pb-10">
        <div className="max-w-lg mb-7 md:mb-8">
          {/* Visible on Mobile, Hidden on Desktop (md:hidden) */}
          <p className="md:hidden font-editorial italic text-2xl sm:text-3xl font-semibold text-white leading-snug drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] mb-4">
            A Journey of <span className="text-[#E11D2B]">Passion</span>,
            <br />A Story of Dedication.
          </p>

          <div>
            <a
              href="#dramas"
              className="group inline-flex items-center gap-3.5 focus:outline-none"
            >
              <span className="relative flex items-center justify-center w-12 h-12 rounded-full bg-[#E11D2B]/20 border border-[#E11D2B]/60 group-hover:scale-110 transition-transform duration-300">
                <span className="w-8 h-8 rounded-full bg-[#E11D2B] flex items-center justify-center shadow-[0_0_22px_rgba(225,29,43,0.8)]">
                  <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
                </span>
              </span>
              <span className="font-serif text-base md:text-lg font-semibold tracking-wide text-white group-hover:text-[#ff4d5a] transition-colors">
                Watch Dramas
              </span>
            </a>
          </div>
        </div>

        {/* Stats Row + Scroll Indicator */}
        <div className="flex items-end justify-between border-t border-white/10 pt-5">
          <div className="flex flex-wrap items-center gap-6 sm:gap-10 md:gap-12">
            <div className="flex items-start gap-2.5">
              <Clapperboard className="w-5 h-5 text-amber-400 mt-1 shrink-0" />
              <div>
                <p className="font-serif text-xl md:text-2xl font-bold text-white leading-none">
                  15+
                </p>
                <p className="text-[11px] md:text-xs text-zinc-400 mt-1 tracking-wide">
                  Dramas
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Star className="w-5 h-5 text-amber-300 mt-1 shrink-0" />
              <div>
                <p className="font-serif text-xl md:text-2xl font-bold text-white leading-none">
                  Millions+
                </p>
                <p className="text-[11px] md:text-xs text-zinc-400 mt-1 tracking-wide">
                  Fans
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Award className="w-5 h-5 text-amber-400 mt-1 shrink-0" />
              <div>
                <p className="font-serif text-xl md:text-2xl font-bold text-white leading-none">
                  4+
                </p>
                <p className="text-[11px] md:text-xs text-zinc-400 mt-1 tracking-wide">
                  Awards
                </p>
              </div>
            </div>
          </div>

          <a
            href="#about"
            aria-label="Scroll to About Section"
            className="hidden sm:flex flex-col items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
          >
            <span className="text-[10px] uppercase tracking-[0.22em]">Scroll</span>
            <div className="w-5 h-8 rounded-full border border-zinc-500 flex justify-center p-1">
              <span className="w-1 h-2 bg-[#E11D2B] rounded-full animate-bounce" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}