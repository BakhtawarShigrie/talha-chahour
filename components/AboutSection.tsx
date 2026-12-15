// components/AboutSection.tsx
"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Calendar,
  MapPin,
  Briefcase,
  Clock,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import {
  ACTOR_PROFILE,
  BIOGRAPHY_POLAROIDS,
  SITE_IMAGES,
} from "@/data/talhaData";
import AboutWikiModal from "./AboutWikiModal";

type TabKey = "biography" | "career" | "awards" | "personalLife" | "trivia";

const TABS: { key: TabKey; label: string }[] = [
  { key: "biography", label: "Biography" },
  { key: "career", label: "Career" },
  { key: "awards", label: "Awards" },
  { key: "personalLife", label: "Personal Life" },
  { key: "trivia", label: "Trivia" },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState<TabKey>("biography");
  const [wikiModalOpen, setWikiModalOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const currentTab = ACTOR_PROFILE.tabs[activeTab];

  const renderTabsBar = () => (
    <div className="flex items-center justify-between sm:justify-center gap-3 sm:gap-7 bg-zinc-950/85 backdrop-blur-xl border border-zinc-800/90 rounded-2xl px-4 sm:px-8 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.85)] overflow-x-auto no-scrollbar">
      {TABS.map((tab) => {
        const isActive = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`relative whitespace-nowrap text-xs sm:text-sm font-medium pb-1.5 transition-colors duration-300 ${
              isActive ? "text-white" : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {tab.label}
            {isActive && (
              <span className="absolute left-0 right-0 bottom-0 h-[2.5px] bg-[#E11D2B] rounded-full shadow-[0_0_10px_#E11D2B]" />
            )}
          </button>
        );
      })}
    </div>
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full min-h-screen lg:h-screen flex flex-col justify-between bg-[#090909] overflow-hidden pt-24 pb-16 lg:py-10 -mt-1"
    >
      {/* Desktop Background Image */}
      <div
        className="hidden md:block absolute inset-0 bg-cover bg-center bg-no-repeat opacity-45 pointer-events-none"
        style={{ backgroundImage: `url('${SITE_IMAGES.aboutDesktop}')` }}
      />

      {/* Mobile Background Image */}
      <div
        className="block md:hidden absolute inset-0 bg-cover bg-center bg-no-repeat opacity-45 pointer-events-none"
        style={{ backgroundImage: `url('${SITE_IMAGES.aboutMobile}')` }}
      />

      {/* Top Seamless Merge Gradient (Blends smoothly with Hero bottom) */}
      <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#090909] via-[#090909]/80 to-transparent pointer-events-none z-[5]" />

      {/* Center Radial/Horizontal Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#090909]/95 via-[#090909]/70 to-[#090909]/85 pointer-events-none" />

      {/* Bottom Seamless Merge Gradient (Blends smoothly into Dramas top) */}
      <div className="absolute bottom-0 inset-x-0 h-36 bg-gradient-to-t from-[#090909] via-[#090909]/85 to-transparent pointer-events-none z-[5]" />

      {/* Main Content Container */}
      <div
        className={`relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 my-auto transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isVisible
            ? "opacity-100 translate-x-0"
            : "opacity-0 translate-x-24 md:translate-x-36"
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* LEFT COLUMN: Text-Only Blur Animation on Tab Switch */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            <div key={activeTab} className="animate-blur-reveal">
              <p className="text-[#E11D2B] text-xs md:text-sm font-semibold tracking-[0.18em] uppercase">
                {currentTab.eyebrow}
              </p>

              <h2 className="mt-2 font-serif text-3xl sm:text-4xl xl:text-5xl font-bold leading-[1.12] text-white">
                {currentTab.titleWhite}
                <br />
                <span className="text-[#E11D2B]">{currentTab.titleRed}</span>
              </h2>
            </div>

            {/* MOBILE ONLY: Tab Bar placed directly below Heading */}
            <div className="block lg:hidden mt-5 mb-2">
              {renderTabsBar()}
            </div>

            {/* Text-Only Animated Description & Highlights */}
            <div key={`body-${activeTab}`} className="animate-blur-reveal">
              <p className="mt-3 font-editorial text-base sm:text-lg text-zinc-200/95 leading-relaxed">
                {currentTab.description}
              </p>

              {activeTab !== "biography" && (
                <ul className="mt-3.5 space-y-1.5 bg-zinc-950/60 border border-zinc-800/80 rounded-xl p-3.5 backdrop-blur-md">
                  {currentTab.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-zinc-300"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#E11D2B] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-6">
              <button
                onClick={() => setWikiModalOpen(true)}
                className="group inline-flex items-center gap-3 px-6 py-2.5 rounded-full border border-zinc-700 bg-zinc-950/85 hover:border-[#E11D2B] hover:bg-[#E11D2B]/15 text-xs sm:text-sm font-medium text-white transition-all duration-300"
              >
                <span>View More</span>
                <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
              </button>
            </div>
          </div>

          {/* CENTER COLUMN: Static Polaroid Frames */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-2">
            <div className="relative w-full max-w-[420px] h-[340px] sm:h-[390px]">
              <div className="absolute top-0 left-2 sm:left-4 w-44 sm:w-52 bg-zinc-200 p-1.5 pb-4 shadow-[0_20px_50px_rgba(0,0,0,0.9)] -rotate-3 hover:rotate-0 hover:z-30 transition-all duration-500">
                <div className="w-full h-40 sm:h-44 overflow-hidden bg-zinc-900">
                  <img
                    src={BIOGRAPHY_POLAROIDS[0]}
                    alt="Actor Portrait 1"
                    className="w-full h-full object-cover grayscale contrast-125 brightness-95"
                  />
                </div>
              </div>

              <div className="absolute top-8 right-1 sm:right-2 w-44 sm:w-52 bg-zinc-200 p-1.5 pb-4 shadow-[0_20px_50px_rgba(0,0,0,0.9)] rotate-6 hover:rotate-0 hover:z-30 transition-all duration-500 z-10">
                <div className="w-full h-48 sm:h-56 overflow-hidden bg-zinc-900">
                  <img
                    src={BIOGRAPHY_POLAROIDS[1]}
                    alt="Actor Portrait 2"
                    className="w-full h-full object-cover grayscale contrast-125 brightness-95"
                  />
                </div>
              </div>

              <div className="absolute bottom-0 left-6 sm:left-10 w-44 sm:w-52 bg-zinc-200 p-1.5 pb-4 shadow-[0_25px_55px_rgba(0,0,0,0.95)] rotate-2 hover:rotate-0 hover:z-30 transition-all duration-500 z-20">
                <div className="w-full h-36 sm:h-40 overflow-hidden bg-zinc-900">
                  <img
                    src={BIOGRAPHY_POLAROIDS[2]}
                    alt="Actor Portrait 3"
                    className="w-full h-full object-cover grayscale contrast-125 brightness-95"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Bio Facts Card */}
          <div className="lg:col-span-3">
            <div className="bg-zinc-950/85 backdrop-blur-xl border border-zinc-800/90 rounded-2xl p-5 sm:p-6 shadow-2xl space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#E11D2B]/15 border border-[#E11D2B]/30 flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4 text-[#E11D2B]" />
                </div>
                <div>
                  <p className="text-[11px] text-zinc-400">Born</p>
                  <p className="font-serif text-sm font-semibold text-white">
                    10 December 1997
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#E11D2B]/15 border border-[#E11D2B]/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#E11D2B]" />
                </div>
                <div>
                  <p className="text-[11px] text-zinc-400">Hometown</p>
                  <p className="font-serif text-sm font-semibold text-white">
                    Rahim Yar Khan, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#E11D2B]/15 border border-[#E11D2B]/30 flex items-center justify-center shrink-0">
                  <Briefcase className="w-4 h-4 text-[#E11D2B]" />
                </div>
                <div>
                  <p className="text-[11px] text-zinc-400">Profession</p>
                  <p className="font-serif text-sm font-semibold text-white">
                    Actor (Theatre &amp; TV)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#E11D2B]/15 border border-[#E11D2B]/30 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-[#E11D2B]" />
                </div>
                <div>
                  <p className="text-[11px] text-zinc-400">Years Active</p>
                  <p className="font-serif text-sm font-semibold text-white">
                    2017 – Present
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* DESKTOP ONLY: Bottom Floating Tabs Dock */}
      <div className="hidden lg:block relative z-20 w-full max-w-2xl mx-auto px-4">
        {renderTabsBar()}
      </div>

      <AboutWikiModal
        open={wikiModalOpen}
        onClose={() => setWikiModalOpen(false)}
      />
    </section>
  );
}