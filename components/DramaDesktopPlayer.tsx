// components/DramaDesktopPlayer.tsx
"use client";

import React, { useState } from "react";
import { Play, Info, Maximize2 } from "lucide-react";
import { Drama, DRAMAS_LIST } from "@/data/talhaData";

interface DramaDesktopPlayerProps {
  drama: Drama;
  selectedEpIndex: number;
  isPlaying: boolean;
  embedUrl: string;
  onPlayEpisode: (index: number) => void;
  onSetPlaying: (val: boolean) => void;
  onSwitchDrama: (slug: string) => void;
}

export default function DramaDesktopPlayer({
  drama,
  selectedEpIndex,
  embedUrl,
  onPlayEpisode,
  onSetPlaying,
  onSwitchDrama,
}: DramaDesktopPlayerProps) {
  const [activeTab, setActiveTab] = useState<
    "overview" | "episodes" | "details"
  >("episodes");

  return (
    <div className="hidden lg:block relative w-full min-h-[calc(100vh-57px)] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-35 scale-105 blur-[2px]"
        style={{ backgroundImage: `url('${drama.poster}')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/90" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-10 py-8 grid grid-cols-12 gap-8 items-start">
        {/* LEFT PANEL */}
        <div className="col-span-4 flex flex-col justify-between min-h-[540px]">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold tracking-[0.22em] uppercase text-zinc-300">
              <span className="text-[#E11D2B] font-black text-base">TC</span>
              <span>SERIES • {drama.network}</span>
            </div>

            <h1 className="mt-2 font-serif text-5xl font-extrabold uppercase tracking-tight text-white leading-none">
              {drama.title}
            </h1>

            <div className="mt-4 flex items-center gap-3 text-xs font-semibold text-zinc-300">
              <span>{drama.year}</span>
              <span className="px-2 py-0.5 rounded bg-[#E11D2B] text-white">
                {drama.rating}
              </span>
              <span>{drama.episodesCount}</span>
            </div>

            <p className="mt-3 text-xs font-semibold text-amber-300">
              Starring Talha Chahour as {drama.role}
            </p>
            <p className="mt-3 text-sm text-zinc-300/90 leading-relaxed">
              {drama.synopsis}
            </p>

            <div className="mt-7 flex items-center gap-4">
              <button
                onClick={() => onSetPlaying(true)}
                className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#E11D2B] hover:bg-[#c81623] text-white font-semibold text-sm shadow-[0_0_25px_rgba(225,29,43,0.6)] transition-all"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Play Ep {selectedEpIndex + 1}</span>
              </button>

              <button
                onClick={() => setActiveTab("details")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-zinc-200 text-black font-semibold text-sm transition-all"
              >
                <Info className="w-4 h-4" />
                <span>More information</span>
              </button>
            </div>
          </div>

          <div className="mt-12 pt-4 border-t border-zinc-800/80 flex items-center gap-8 text-sm font-medium">
            {(["overview", "episodes", "details"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`capitalize pb-2 transition-colors relative ${
                  activeTab === tab
                    ? "text-white font-semibold after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[2px] after:bg-[#E11D2B]"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* CENTER PANEL: Embedded Live Player */}
        <div className="col-span-5 flex flex-col justify-center">
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-zinc-700/80 bg-black shadow-[0_25px_70px_rgba(0,0,0,0.95)]">
            <iframe
              key={`${drama.playlistId}-${selectedEpIndex}`}
              className="w-full h-full"
              src={embedUrl}
              title={`${drama.title} - Episode ${selectedEpIndex + 1}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
              allowFullScreen
            />
          </div>

          <div className="mt-3 flex items-center justify-between px-2 text-xs text-zinc-400">
            <span>
              Now Playing:{" "}
              <strong className="text-white">
                {drama.title} — Episode {selectedEpIndex + 1}
              </strong>
            </span>
            <span className="inline-flex items-center gap-1 text-zinc-400">
              <Maximize2 className="w-3.5 h-3.5 text-[#E11D2B]" />
              Use player icon for Full Screen
            </span>
          </div>

          <div className="mt-6">
            <p className="text-[11px] uppercase tracking-wider text-zinc-500 mb-2.5">
              Switch Drama Playlist
            </p>
            <div className="flex flex-wrap gap-2">
              {DRAMAS_LIST.map((d) => (
                <button
                  key={d.slug}
                  onClick={() => onSwitchDrama(d.slug)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                    d.slug === drama.slug
                      ? "bg-[#E11D2B] border-[#E11D2B] text-white"
                      : "bg-zinc-900/80 border-zinc-800 text-zinc-300 hover:border-zinc-600"
                  }`}
                >
                  {d.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Episode List */}
        <div className="col-span-3 bg-zinc-950/75 backdrop-blur-xl border border-zinc-800/80 rounded-2xl p-4 max-h-[560px] flex flex-col">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800">
            <span className="text-xs font-bold uppercase tracking-wider text-white">
              All Episodes ({drama.sampleEpisodes.length})
            </span>
            <span className="text-[11px] text-[#E11D2B] font-semibold">
              {drama.year}
            </span>
          </div>

          <div className="space-y-3 overflow-y-auto pr-1">
            {drama.sampleEpisodes.map((ep) => {
              const active = ep.index === selectedEpIndex;
              return (
                <button
                  key={ep.number}
                  onClick={() => onPlayEpisode(ep.index)}
                  className={`w-full group relative rounded-xl overflow-hidden border text-left transition-all ${
                    active
                      ? "border-[#E11D2B] bg-[#E11D2B]/15"
                      : "border-zinc-800/80 bg-zinc-900/60 hover:border-zinc-600"
                  }`}
                >
                  <div className="relative h-24 w-full overflow-hidden">
                    <img
                      src={drama.poster}
                      alt={ep.title}
                      className="w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all ${
                          active
                            ? "bg-[#E11D2B] border-white text-white"
                            : "bg-black/60 border-white/60 text-white group-hover:bg-[#E11D2B]"
                        }`}
                      >
                        <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 inset-x-3 flex items-end justify-between">
                      <div>
                        <span className="block text-[10px] font-bold text-zinc-400">
                          {ep.number}
                        </span>
                        <span className="text-xs font-semibold text-white line-clamp-1">
                          Episode {ep.number}
                        </span>
                      </div>
                      <span className="text-[10px] text-zinc-300">
                        {ep.duration}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}