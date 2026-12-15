// app/dramas/[slug]/page.tsx
"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Play,
  Info,
  Plus,
  Check,
  Heart,
  ArrowLeft,
  Star,
  Tv,
  Calendar,
  User,
  Film,
} from "lucide-react";
import { DRAMAS_LIST } from "@/data/talhaData";
import Footer from "@/components/Footer";

export default function DramaDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug =
    typeof params?.slug === "string" ? params.slug : DRAMAS_LIST[0].slug;

  const drama =
    DRAMAS_LIST.find((item) => item.slug === slug) || DRAMAS_LIST[0];

  const [activeTab, setActiveTab] = useState<
    "episodes" | "overview" | "details"
  >("episodes");
  const [highlightedBarEp, setHighlightedBarEp] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [inMyList, setInMyList] = useState(false);
  const [favorited, setFavorited] = useState(false);

  const desktopEpBarRef = useRef<HTMLDivElement | null>(null);

  const goToPlayer = (epNumber: number) => {
    router.push(`/dramas/${drama.slug}/watch?ep=${epNumber}`);
  };

  const handleBarScroll = () => {
    const el = desktopEpBarRef.current;
    if (!el) return;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setScrollProgress(0);
      return;
    }
    const ratio = el.scrollTop / maxScroll;
    setScrollProgress(ratio);
    const approxIndex = Math.round(
      ratio * Math.max(drama.sampleEpisodes.length - 1, 0)
    );
    setHighlightedBarEp(approxIndex);
  };

  const getEpisodeThumb = (videoId?: string) => {
    return videoId
      ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
      : drama.poster;
  };

  return (
    <div className="min-h-screen w-full bg-[#090909] text-white">
      {/* =================================================================== */}
      {/* DESKTOP DRAMA LANDING VIEW                                          */}
      {/* =================================================================== */}
      <div className="hidden lg:block">
        {/* 100vh Fullscreen Hero Section with Clear Desktop Background */}
        <section className="relative w-full h-screen min-h-[650px] flex flex-col justify-between overflow-hidden bg-[#090909]">
          {/* Clear Desktop Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-[1.01]"
            style={{ backgroundImage: `url('${drama.desktopBackdrop}')` }}
          />

          {/* Subtle Left & Top Vignette so Desktop Backdrop Stays Clearly Visible */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/30 to-black/45 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-transparent pointer-events-none" />

          {/* Bottom Seamless Merge into Black (#090909) */}
          <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#090909] via-[#090909]/85 to-transparent pointer-events-none z-10" />

          {/* Top Navigation Bar */}
          <div className="relative z-20 w-full max-w-[1400px] mx-auto px-12 pt-7 flex items-center justify-between">
            <Link
              href="/#dramas"
              className="inline-flex items-center gap-2 text-sm text-zinc-200 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#E11D2B]" />
              <span>Back to Dramas</span>
            </Link>

            <Link
              href="/#home"
              className="font-serif font-extrabold text-2xl tracking-tighter"
            >
              <span className="text-[#E11D2B]">T</span>
              <span className="text-white">C</span>
            </Link>
          </div>

          {/* Hero Content Grid (Center Circular Play Button Removed) */}
          <div className="relative z-20 w-full max-w-[1400px] mx-auto px-12 my-auto grid grid-cols-12 gap-8 items-center">
            {/* LEFT: TC DRAMAS + Title + 5 Stars + Synopsis + Buttons */}
            <div className="col-span-6">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] uppercase text-zinc-200">
                <span className="text-[#E11D2B] font-black text-base">TC</span>
                <span>DRAMAS • {drama.network}</span>
              </div>

              <h1 className="mt-2 font-serif text-6xl font-extrabold uppercase tracking-tight text-white leading-[1.02] drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]">
                {drama.title}
              </h1>

              <div className="mt-4 flex items-center gap-3 text-xs font-semibold text-zinc-200">
                <span>{drama.year}</span>
                <span className="px-2 py-0.5 rounded bg-[#E11D2B] text-white font-bold">
                  {drama.rating}
                </span>
                <span>{drama.sampleEpisodes.length} Episodes</span>
              </div>

              {/* 5-Star Rating */}
              <div className="mt-3 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="w-4 h-4 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>

              <p className="mt-4 text-sm text-zinc-200/95 leading-relaxed max-w-md drop-shadow">
                {drama.synopsis}
              </p>

              {/* Play & More Information Buttons */}
              <div className="mt-8 flex items-center gap-4">
                <button
                  onClick={() => goToPlayer(1)}
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#E11D2B] hover:bg-[#c81623] text-white font-semibold text-sm shadow-[0_0_30px_rgba(225,29,43,0.65)] transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Play</span>
                </button>

                <button
                  onClick={() => {
                    setActiveTab("details");
                    document
                      .getElementById("desktop-bottom-tabs")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-zinc-200 text-black font-semibold text-sm transition-all cursor-pointer"
                >
                  <Info className="w-4 h-4" />
                  <span>More information</span>
                </button>
              </div>
            </div>

            {/* SPACER: Keeps Center Background Portrait Completely Clear */}
            <div className="col-span-3" />

            {/* RIGHT: Scrollbar-Free Episode Selector with Red Progress Bar */}
            <div className="col-span-3 flex justify-end">
              <div className="relative flex items-center gap-4 bg-black/50 backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-4 shadow-2xl">
                <div
                  ref={desktopEpBarRef}
                  onScroll={handleBarScroll}
                  className="max-h-[250px] overflow-y-auto no-scrollbar pr-2 space-y-2.5 text-right"
                >
                  {drama.sampleEpisodes.map((ep, idx) => {
                    const isHighlighted = idx === highlightedBarEp;
                    return (
                      <button
                        key={ep.number}
                        onMouseEnter={() => {
                          setHighlightedBarEp(idx);
                          setScrollProgress(
                            idx / Math.max(drama.sampleEpisodes.length - 1, 1)
                          );
                        }}
                        onClick={() => goToPlayer(idx + 1)}
                        className={`block w-full text-right text-sm transition-all cursor-pointer ${
                          isHighlighted
                            ? "text-white font-bold scale-105"
                            : "text-zinc-400 hover:text-zinc-200 font-medium"
                        }`}
                      >
                        Episode {ep.number}
                      </button>
                    );
                  })}
                </div>

                {/* Clean Red Vertical Progress Indicator */}
                <div className="w-[3px] h-48 bg-zinc-800 rounded-full relative overflow-hidden shrink-0">
                  <div
                    className="w-full bg-[#E11D2B] rounded-full transition-all duration-200 shadow-[0_0_10px_#E11D2B]"
                    style={{
                      height: "28%",
                      transform: `translateY(${scrollProgress * 255}%)`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Tabs Bar inside 100vh Hero Bottom Edge */}
          <div className="relative z-20 w-full max-w-[1400px] mx-auto px-12 pb-5">
            <div className="flex items-center gap-10 border-b border-zinc-800/80 pb-3 text-sm font-semibold">
              {(["episodes", "overview", "details"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`capitalize pb-3 -mb-[13px] transition-colors relative cursor-pointer ${
                    activeTab === tab
                      ? "text-white border-b-2 border-[#E11D2B]"
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* BELOW HERO: Dark Theme + Subtle Red Ambient Design (No Background Image) */}
        <section
          id="desktop-bottom-tabs"
          className="relative w-full py-12 pb-24 bg-[#090909] overflow-hidden"
        >
          {/* Theme Dark & Subtle Red Radial Glows + Fine Architectural Grid Design */}
          <div className="absolute -top-24 left-1/4 w-[520px] h-[320px] bg-[#E11D2B]/10 rounded-full blur-[130px] pointer-events-none" />
          <div className="absolute bottom-10 right-10 w-[420px] h-[280px] bg-[#E11D2B]/8 rounded-full blur-[120px] pointer-events-none" />
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(#e11d2b 1px, transparent 1px), radial-gradient(#ffffff 1px, #090909 1px)",
              backgroundSize: "36px 36px",
              backgroundPosition: "0 0, 18px 18px",
            }}
          />

          <div className="relative z-10 max-w-[1400px] mx-auto px-12 animate-blur-reveal">
            {activeTab === "episodes" && (
              <div className="grid grid-cols-3 xl:grid-cols-4 gap-5">
                {drama.sampleEpisodes.map((ep, idx) => (
                  <button
                    key={ep.number}
                    onClick={() => goToPlayer(idx + 1)}
                    className="group text-left rounded-2xl overflow-hidden bg-zinc-950/90 border border-zinc-800/80 hover:border-[#E11D2B] transition-all duration-300 hover:-translate-y-1 shadow-xl cursor-pointer"
                  >
                    <div className="relative h-40 w-full overflow-hidden bg-zinc-900">
                      <img
                        src={getEpisodeThumb(ep.videoId)}
                        alt={ep.title}
                        className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-11 h-11 rounded-full bg-black/65 border border-white/60 group-hover:bg-[#E11D2B] group-hover:border-[#E11D2B] flex items-center justify-center transition-all">
                          <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                        </div>
                      </div>
                      <span className="absolute bottom-2.5 right-3 text-[11px] font-medium text-zinc-200 bg-black/75 px-2 py-0.5 rounded">
                        {ep.duration}
                      </span>
                    </div>

                    <div className="p-4">
                      <span className="text-[11px] font-bold text-[#E11D2B] uppercase tracking-wider">
                        Episode {ep.number}
                      </span>
                      <h3 className="font-serif text-base font-bold text-white mt-0.5 truncate">
                        {ep.title}
                      </h3>
                      <p className="text-xs text-zinc-400 mt-1 line-clamp-2">
                        Watch {drama.title} Episode {idx + 1} in HD featuring Talha Chahour as {drama.role}.
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {activeTab === "overview" && (
              <div className="max-w-3xl bg-zinc-950/85 border border-zinc-800/90 rounded-2xl p-7 space-y-3 backdrop-blur-md">
                <h3 className="font-serif text-2xl font-bold text-white">
                  Storyline — {drama.title}
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {drama.synopsis}
                </p>
              </div>
            )}

            {activeTab === "details" && (
              <div className="grid grid-cols-3 gap-5 max-w-4xl">
                <div className="bg-zinc-950/85 border border-zinc-800/90 rounded-2xl p-5 flex items-start gap-3">
                  <User className="w-5 h-5 text-[#E11D2B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-zinc-400">Lead Character</p>
                    <p className="font-serif text-base font-bold text-white mt-0.5">
                      Talha Chahour as {drama.role}
                    </p>
                  </div>
                </div>
                <div className="bg-zinc-950/85 border border-zinc-800/90 rounded-2xl p-5 flex items-start gap-3">
                  <Tv className="w-5 h-5 text-[#E11D2B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-zinc-400">Television Network</p>
                    <p className="font-serif text-base font-bold text-white mt-0.5">
                      {drama.network}
                    </p>
                  </div>
                </div>
                <div className="bg-zinc-950/85 border border-zinc-800/90 rounded-2xl p-5 flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-[#E11D2B] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-zinc-400">Release Year</p>
                    <p className="font-serif text-base font-bold text-white mt-0.5">
                      {drama.year} ({drama.sampleEpisodes.length} Episodes)
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* =================================================================== */}
      {/* MOBILE DRAMA LANDING VIEW                                           */}
      {/* =================================================================== */}
      <div className="block lg:hidden">
        {/* Top Atmospheric Backdrop Section */}
        <div className="relative h-[54vh] min-h-[380px] w-full flex flex-col justify-between overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-top bg-no-repeat"
            style={{ backgroundImage: `url('${drama.poster}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-[#090909]" />

          {/* Top Bar: Back Arrow | Heart */}
          <div className="relative z-20 px-4 pt-5 flex items-center justify-between">
            <Link
              href="/#dramas"
              className="w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/10 flex items-center justify-center text-white"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>

            <button
              onClick={() => setFavorited(!favorited)}
              aria-label="Favorite"
              className="w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/10 flex items-center justify-center text-white"
            >
              <Heart
                className={`w-5 h-5 ${
                  favorited ? "text-[#E11D2B] fill-[#E11D2B]" : "text-white"
                }`}
              />
            </button>
          </div>

          {/* Bottom Centered Title ("TC DRAMAS") */}
          <div className="relative z-20 px-5 pb-2 text-center">
            <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-zinc-300">
              <span className="text-[#E11D2B]">TC</span> DRAMAS
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold uppercase tracking-wide text-white mt-0.5 drop-shadow-lg">
              {drama.title}
            </h1>
          </div>
        </div>

        {/* Metadata, 5 Stars, My List | Big Red Play | Info */}
        <div className="px-5 pb-12">
          <div className="flex items-center justify-center gap-3 text-xs text-zinc-300 font-medium">
            <span>{drama.year}</span>
            <span className="text-zinc-600">|</span>
            <span className="px-1.5 py-0.5 border border-zinc-600 rounded text-[10px]">
              HD
            </span>
            <span className="text-zinc-600">|</span>
            <span>{drama.sampleEpisodes.length} Eps</span>
            <span className="text-zinc-600">|</span>
            <span>{drama.network}</span>
          </div>

          {/* 5-Star Rating on Every Drama */}
          <div className="mt-3 flex items-center justify-center gap-1.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                className="w-4 h-4 text-amber-400 fill-amber-400"
              />
            ))}
          </div>

          {/* My List | Centered Big Red Play Button | Info */}
          <div className="mt-6 flex items-center justify-around max-w-xs mx-auto">
            <button
              onClick={() => setInMyList(!inMyList)}
              className="flex flex-col items-center gap-1.5 text-xs text-zinc-300"
            >
              {inMyList ? (
                <Check className="w-5 h-5 text-[#E11D2B]" />
              ) : (
                <Plus className="w-5 h-5" />
              )}
              <span>My List</span>
            </button>

            <button
              onClick={() => goToPlayer(1)}
              aria-label="Play Episode 1"
              className="w-16 h-16 rounded-full bg-[#E11D2B] hover:bg-[#c81623] flex items-center justify-center shadow-[0_0_30px_rgba(225,29,43,0.75)] active:scale-95 transition-transform"
            >
              <Play className="w-7 h-7 text-white fill-white ml-1" />
            </button>

            <button
              onClick={() => {
                document
                  .getElementById("mobile-episodes-list")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex flex-col items-center gap-1.5 text-xs text-zinc-300"
            >
              <Info className="w-5 h-5" />
              <span>Info</span>
            </button>
          </div>

          {/* Synopsis */}
          <p className="mt-6 text-xs sm:text-sm text-zinc-300 leading-relaxed text-center">
            {drama.synopsis}
          </p>

          {/* Stylized & Attractive Mobile Episodes Header */}
          <div id="mobile-episodes-list" className="mt-9">
            <div className="flex items-center justify-between bg-zinc-950/90 border border-zinc-800/90 rounded-2xl px-4 py-3 mb-5 shadow-lg">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-xl bg-[#E11D2B]/15 border border-[#E11D2B]/35 flex items-center justify-center">
                  <Film className="w-4 h-4 text-[#E11D2B]" />
                </span>
                <div>
                  <h2 className="font-serif text-base font-bold text-white leading-none">
                    Episodes
                  </h2>
                  <p className="text-[11px] text-zinc-400 mt-1">
                    Tap any episode to stream in HD
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#E11D2B] text-[11px] font-bold text-white shadow">
                {drama.sampleEpisodes.length} Eps
              </span>
            </div>

            <div className="space-y-3.5">
              {drama.sampleEpisodes.map((ep, idx) => (
                <button
                  key={ep.number}
                  onClick={() => goToPlayer(idx + 1)}
                  className="w-full flex items-center gap-3.5 text-left group bg-zinc-950/80 border border-zinc-800/80 hover:border-[#E11D2B] rounded-2xl p-2.5 transition-all"
                >
                  <div className="relative w-32 h-20 rounded-xl overflow-hidden shrink-0 bg-zinc-900">
                    <img
                      src={getEpisodeThumb(ep.videoId)}
                      alt={ep.title}
                      className="w-full h-full object-cover opacity-85"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                      <div className="w-8 h-8 rounded-full bg-[#E11D2B] flex items-center justify-center shadow">
                        <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E11D2B]">
                      Episode {ep.number}
                    </span>
                    <p className="font-serif text-sm font-bold text-white truncate mt-0.5">
                      {ep.title}
                    </p>
                    <p className="text-[11px] text-zinc-400 line-clamp-1 mt-1">
                      {ep.duration} • {drama.network}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}