// components/DramaMobilePlayer.tsx
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Play, Plus, Check, ThumbsUp, Share2, X } from "lucide-react";
import { Drama, DRAMAS_LIST } from "@/data/talhaData";

interface DramaMobilePlayerProps {
  drama: Drama;
  selectedEpIndex: number;
  embedUrl: string;
  onPlayEpisode: (index: number) => void;
  onSetPlaying: (val: boolean) => void;
}

export default function DramaMobilePlayer({
  drama,
  selectedEpIndex,
  embedUrl,
  onPlayEpisode,
  onSetPlaying,
}: DramaMobilePlayerProps) {
  const [activeTab, setActiveTab] = useState<"episodes" | "more">("episodes");
  const [inMyList, setInMyList] = useState(false);
  const [liked, setLiked] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="block lg:hidden pb-16">
      <div className="relative pt-4 pb-6 px-4 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center blur-2xl opacity-35 scale-110"
          style={{ backgroundImage: `url('${drama.poster}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-[#090909]/85 to-[#090909]" />

        <div className="relative z-10 flex justify-end mb-2">
          <Link
            href="/#dramas"
            className="w-8 h-8 rounded-full bg-zinc-800/90 flex items-center justify-center text-white"
          >
            <X className="w-4 h-4" />
          </Link>
        </div>

        <div className="relative z-10 w-full aspect-video rounded-xl overflow-hidden border border-zinc-800 bg-black shadow-2xl">
          <iframe
            key={`mobile-${drama.playlistId}-${selectedEpIndex}`}
            className="w-full h-full"
            src={embedUrl}
            title={`${drama.title} Mobile Player`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            allowFullScreen
          />
        </div>

        <div className="relative z-10 mt-5 text-center">
          <h1 className="font-serif text-2xl font-extrabold text-white">
            {drama.title}
          </h1>
          <div className="mt-2 inline-flex items-center gap-2 text-xs font-bold text-zinc-200">
            <span className="px-1.5 py-0.5 border border-white/60 rounded text-[10px] leading-none">
              TOP
              <br />
              10
            </span>
            <span>
              #{DRAMAS_LIST.findIndex((d) => d.slug === drama.slug) + 1} in Talha&apos;s Dramas ({drama.year})
            </span>
          </div>
        </div>

        <div className="relative z-10 mt-4">
          <button
            onClick={() => onSetPlaying(true)}
            className="w-full py-3 rounded-md bg-[#E11D2B] hover:bg-[#c81623] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Play Episode {selectedEpIndex + 1}</span>
          </button>
        </div>

        <p className="relative z-10 mt-4 text-xs text-zinc-300 leading-relaxed">
          {drama.synopsis}
        </p>

        <div className="relative z-10 mt-5 flex items-center justify-around border-b border-zinc-800 pb-4">
          <button
            onClick={() => setInMyList(!inMyList)}
            className="flex flex-col items-center gap-1 text-xs text-zinc-300"
          >
            {inMyList ? (
              <Check className="w-5 h-5 text-[#E11D2B]" />
            ) : (
              <Plus className="w-5 h-5" />
            )}
            <span>My List</span>
          </button>

          <button
            onClick={() => setLiked(!liked)}
            className="flex flex-col items-center gap-1 text-xs text-zinc-300"
          >
            <ThumbsUp
              className={`w-5 h-5 ${liked ? "text-[#E11D2B] fill-[#E11D2B]" : ""}`}
            />
            <span>{liked ? "Rated" : "Rate"}</span>
          </button>

          <button
            onClick={handleShare}
            className="flex flex-col items-center gap-1 text-xs text-zinc-300"
          >
            <Share2 className="w-5 h-5" />
            <span>{copied ? "Copied!" : "Share"}</span>
          </button>
        </div>

        <div className="relative z-10 flex items-center gap-6 pt-3">
          <button
            onClick={() => setActiveTab("episodes")}
            className={`text-xs font-bold uppercase tracking-wider pb-2 ${
              activeTab === "episodes"
                ? "text-white border-t-2 border-[#E11D2B] pt-2"
                : "text-zinc-500 pt-2"
            }`}
          >
            Episodes
          </button>
          <button
            onClick={() => setActiveTab("more")}
            className={`text-xs font-bold uppercase tracking-wider pb-2 ${
              activeTab === "more"
                ? "text-white border-t-2 border-[#E11D2B] pt-2"
                : "text-zinc-500 pt-2"
            }`}
          >
            More Dramas
          </button>
        </div>

        {activeTab === "episodes" ? (
          <div className="relative z-10 mt-4 space-y-4">
            <p className="text-xs font-semibold text-zinc-400">
              {drama.network} • Full Playlist
            </p>

            {drama.sampleEpisodes.map((ep) => {
              const isSelected = ep.index === selectedEpIndex;
              return (
                <div
                  key={ep.number}
                  onClick={() => onPlayEpisode(ep.index)}
                  className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#E11D2B]/15 border-[#E11D2B]"
                      : "bg-zinc-900/50 border-zinc-800/80"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="relative w-32 h-20 rounded-lg overflow-hidden shrink-0 bg-zinc-800">
                      <img
                        src={drama.poster}
                        alt={ep.title}
                        className="w-full h-full object-cover opacity-75"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <div className="w-8 h-8 rounded-full border border-white flex items-center justify-center bg-black/50">
                          <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-white truncate">
                        {ep.index + 1}. Episode {ep.number}
                      </p>
                      <p className="text-[11px] text-zinc-400 mt-0.5">
                        {ep.duration} • {drama.network}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="relative z-10 mt-4 grid grid-cols-2 gap-3">
            {DRAMAS_LIST.map((other) => (
              <Link
                key={other.slug}
                href={`/dramas/${other.slug}`}
                className="rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900 p-2"
              >
                <img
                  src={other.poster}
                  alt={other.title}
                  className="w-full h-36 object-cover rounded-lg"
                />
                <p className="mt-2 text-xs font-bold text-white truncate">
                  {other.title}
                </p>
                <p className="text-[10px] text-zinc-400">{other.year}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}