// app/dramas/[slug]/watch/page.tsx
"use client";

import React, { useEffect, useRef, useState, useCallback, Suspense } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import {
  Play,
  ArrowLeft,
  Maximize,
  SkipForward,
  Radio,
  CheckCircle2,
} from "lucide-react";
import { DRAMAS_LIST } from "@/data/talhaData";

declare global {
  interface Window {
    YT: {
      Player: new (
        elementId: string | HTMLElement,
        options: {
          videoId?: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayer }) => void;
            onStateChange?: (event: { data: number; target: YTPlayer }) => void;
          };
        }
      ) => YTPlayer;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayer {
  destroy: () => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
}

function WatchPlayerContent() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();

  const slug =
    typeof params?.slug === "string" ? params.slug : DRAMAS_LIST[0].slug;
  const drama =
    DRAMAS_LIST.find((item) => item.slug === slug) || DRAMAS_LIST[0];

  const epParam = Number(searchParams.get("ep") || "1");
  const currentEpIndex = Math.min(
    Math.max(isNaN(epParam) ? 0 : epParam - 1, 0),
    drama.sampleEpisodes.length - 1
  );

  const currentEpisode = drama.sampleEpisodes[currentEpIndex];
  const directVideoId = currentEpisode?.videoId ?? "";
  const hasNextEp = currentEpIndex + 1 < drama.sampleEpisodes.length;
  const nextEpIndex = hasNextEp ? currentEpIndex + 1 : 0;

  const [showPreEndNextBtn, setShowPreEndNextBtn] = useState(false);
  const [countdownSeconds, setCountdownSeconds] = useState<number | null>(null);

  const playerWrapperRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayer | null>(null);
  const listContainerRef = useRef<HTMLDivElement | null>(null);
  const nextEpItemRef = useRef<HTMLButtonElement | null>(null);

  const switchEpisode = useCallback(
    (targetIdx: number) => {
      setCountdownSeconds(null);
      setShowPreEndNextBtn(false);
      router.replace(`/dramas/${drama.slug}/watch?ep=${targetIdx + 1}`);
    },
    [drama.slug, router]
  );

  // Auto-scroll Episode list so the episode RIGHT AFTER current episode sits at the TOP
  useEffect(() => {
    const timer = setTimeout(() => {
      const container = listContainerRef.current;
      const targetEl = nextEpItemRef.current;
      if (container && targetEl) {
        container.scrollTo({
          top: targetEl.offsetTop - container.offsetTop,
          behavior: "smooth",
        });
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [currentEpIndex, drama.slug]);

  // Initialize SINGLE YouTube IFrame API Player (Fixed 4-item dependency array)
  useEffect(() => {
    let timeInterval: ReturnType<typeof setInterval> | null = null;
    let isMounted = true;

    const createPlayer = () => {
      if (!isMounted || !document.getElementById("tc-yt-player")) return;

      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore
        }
        ytPlayerRef.current = null;
      }

      ytPlayerRef.current = new window.YT.Player("tc-yt-player", {
        ...(directVideoId
          ? {
              videoId: directVideoId,
              playerVars: {
                autoplay: 1,
                rel: 0,
                modestbranding: 1,
                playsinline: 1,
                fs: 1,
              },
            }
          : {
              playerVars: {
                listType: "playlist",
                list: drama.playlistId,
                index: currentEpIndex,
                autoplay: 1,
                rel: 0,
                modestbranding: 1,
                playsinline: 1,
                fs: 1,
              },
            }),
        events: {
          onReady: (event) => {
            timeInterval = setInterval(() => {
              try {
                const duration = event.target.getDuration();
                const current = event.target.getCurrentTime();
                const state = event.target.getPlayerState();
                if (
                  state === 1 &&
                  duration > 10 &&
                  duration - current <= 5 &&
                  duration - current > 0
                ) {
                  setShowPreEndNextBtn(true);
                } else {
                  setShowPreEndNextBtn(false);
                }
              } catch {
                // ignore
              }
            }, 500);
          },
          onStateChange: (event) => {
            if (event.data === 0 && hasNextEp) {
              setCountdownSeconds(3);
            }
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      createPlayer();
    } else {
      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      if (!existingScript) {
        const tag = document.createElement("script");
        tag.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(tag);
      }
      window.onYouTubeIframeAPIReady = () => {
        createPlayer();
      };
    }

    return () => {
      isMounted = false;
      if (timeInterval) clearInterval(timeInterval);
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore
        }
        ytPlayerRef.current = null;
      }
    };
  }, [drama.playlistId, currentEpIndex, directVideoId, hasNextEp]);

  // 3-Second Countdown Loader Timer at End of Episode
  useEffect(() => {
    if (countdownSeconds === null) return;

    if (countdownSeconds <= 0) {
      switchEpisode(nextEpIndex);
      return;
    }

    const timer = setTimeout(() => {
      setCountdownSeconds((prev) => (prev !== null ? prev - 1 : null));
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdownSeconds, nextEpIndex, switchEpisode]);

  const handleFullscreen = () => {
    const el = playerWrapperRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  const getEpisodeThumb = (videoId?: string) => {
    return videoId
      ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
      : drama.poster;
  };

  return (
    <div className="min-h-screen w-full bg-[#090909] text-white flex flex-col">
      {/* Top Player Navigation Bar */}
      <header className="sticky top-0 z-40 bg-black/90 backdrop-blur-xl border-b border-zinc-900 px-4 sm:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <Link
            href={`/dramas/${drama.slug}`}
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-zinc-300 hover:text-white shrink-0 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#E11D2B]" />
            <span>Back</span>
          </Link>
          <span className="text-zinc-700">|</span>
          <h1 className="font-serif text-sm sm:text-lg font-bold text-white truncate">
            {drama.title}{" "}
            <span className="text-[#E11D2B]">
              • Episode {currentEpIndex + 1}
            </span>
          </h1>
        </div>

        <button
          onClick={handleFullscreen}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-zinc-900 hover:bg-[#E11D2B] border border-zinc-700 hover:border-[#E11D2B] text-xs font-medium text-white transition-all shrink-0 cursor-pointer"
        >
          <Maximize className="w-3.5 h-3.5" />
          <span>Full Screen</span>
        </button>
      </header>

      {/* Main Responsive Layout */}
      <div className="flex-1 w-full max-w-[1500px] mx-auto lg:px-8 lg:py-6 grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-7 items-start">
        {/* SINGLE VIDEO PLAYER CONTAINER */}
        <div className="lg:col-span-8 w-full">
          <div
            ref={playerWrapperRef}
            className="relative w-full aspect-video bg-black lg:rounded-2xl overflow-hidden border-b lg:border border-zinc-800 shadow-[0_20px_60px_rgba(0,0,0,0.95)]"
          >
            <div id="tc-yt-player" className="w-full h-full" />

            {/* 5-Second Pre-End "Next Episode" Floating Button */}
            {showPreEndNextBtn && hasNextEp && countdownSeconds === null && (
              <button
                onClick={() => switchEpisode(nextEpIndex)}
                className="absolute bottom-14 right-4 z-30 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#E11D2B] hover:bg-[#c81623] text-white text-xs sm:text-sm font-bold shadow-[0_0_25px_rgba(225,29,43,0.85)] animate-bounce cursor-pointer"
              >
                <span>Next: Episode {nextEpIndex + 1}</span>
                <SkipForward className="w-4 h-4 fill-white" />
              </button>
            )}

            {/* 3-Second End-of-Episode Auto-Play Loader Overlay */}
            {countdownSeconds !== null && hasNextEp && (
              <div className="absolute inset-0 z-40 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-blur-reveal">
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <span className="absolute inset-0 rounded-full border-4 border-zinc-800" />
                  <span className="absolute inset-0 rounded-full border-4 border-t-[#E11D2B] animate-spin" />
                  <span className="font-serif text-xl font-extrabold text-white">
                    {countdownSeconds}
                  </span>
                </div>
                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-[#E11D2B] font-bold">
                  Up Next
                </p>
                <h3 className="mt-1 font-serif text-lg sm:text-2xl font-bold text-white">
                  {drama.title} — Episode {nextEpIndex + 1}
                </h3>
                <div className="mt-5 flex items-center gap-3">
                  <button
                    onClick={() => switchEpisode(nextEpIndex)}
                    className="px-5 py-2 rounded-full bg-[#E11D2B] text-white text-xs font-bold cursor-pointer"
                  >
                    Play Now
                  </button>
                  <button
                    onClick={() => setCountdownSeconds(null)}
                    className="px-4 py-2 rounded-full bg-zinc-800 text-zinc-300 text-xs font-medium cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Below Player Info Bar */}
          <div className="px-4 lg:px-1 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-zinc-900 lg:border-none">
            <div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#E11D2B]/20 border border-[#E11D2B]/40 text-[#ff4d5a] text-[11px] font-semibold">
                  <Radio className="w-3 h-3 animate-pulse" />
                  Now Playing
                </span>
                <span className="text-xs text-zinc-400">
                  {drama.network} • {drama.year}
                </span>
              </div>
              <h2 className="mt-1.5 font-serif text-xl sm:text-2xl font-bold text-white">
                {drama.title} — Episode {currentEpIndex + 1}
              </h2>
              <p className="text-xs text-zinc-400 mt-0.5">
                Starring Talha Chahour as {drama.role}
              </p>
            </div>

            {hasNextEp && (
              <button
                onClick={() => switchEpisode(nextEpIndex)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 hover:bg-[#E11D2B] border border-zinc-800 hover:border-[#E11D2B] text-xs font-semibold text-white transition-all cursor-pointer"
              >
                <span>Play Next (Ep {nextEpIndex + 1})</span>
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* EPISODES QUEUE */}
        <div className="lg:col-span-4 px-4 lg:px-0 py-4 lg:py-0">
          <div className="bg-zinc-950/90 border border-zinc-800/90 rounded-2xl p-4 flex flex-col">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800">
              <span className="text-xs font-bold uppercase tracking-wider text-white">
                Episodes Queue ({drama.sampleEpisodes.length})
              </span>
              <span className="text-[11px] text-zinc-400">
                Scroll up for previous
              </span>
            </div>

            <div
              ref={listContainerRef}
              className="relative space-y-2.5 max-h-[58vh] lg:max-h-[70vh] overflow-y-auto drama-scrollbar pr-1.5"
            >
              {drama.sampleEpisodes.map((ep, idx) => {
                const isCurrent = idx === currentEpIndex;
                const isNext = hasNextEp && idx === nextEpIndex;

                return (
                  <button
                    key={ep.number}
                    ref={isNext ? nextEpItemRef : null}
                    onClick={() => switchEpisode(idx)}
                    className={`w-full flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isCurrent
                        ? "bg-[#E11D2B] border-[#ff5a66] text-white shadow-[0_0_25px_rgba(225,29,43,0.45)]"
                        : isNext
                        ? "bg-zinc-900 border-[#E11D2B]/60 text-white"
                        : "bg-zinc-900/50 border-zinc-800/80 hover:border-zinc-600 text-zinc-200"
                    }`}
                  >
                    <div className="relative w-28 h-16 rounded-lg overflow-hidden shrink-0 bg-black">
                      <img
                        src={getEpisodeThumb(ep.videoId)}
                        alt={ep.title}
                        className="w-full h-full object-cover opacity-85"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center ${
                            isCurrent
                              ? "bg-white text-[#E11D2B]"
                              : "bg-black/70 border border-white/70 text-white"
                          }`}
                        >
                          <Play className="w-3 h-3 fill-current ml-0.5" />
                        </div>
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-extrabold uppercase tracking-wider ${
                            isCurrent ? "text-white" : "text-[#E11D2B]"
                          }`}
                        >
                          EP {ep.number}
                        </span>

                        {isCurrent && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/30 text-[9px] font-bold uppercase text-white">
                            <CheckCircle2 className="w-2.5 h-2.5" />
                            Playing
                          </span>
                        )}

                        {isNext && (
                          <span className="px-2 py-0.5 rounded bg-[#E11D2B] text-[9px] font-extrabold uppercase tracking-wider text-white">
                            Next
                          </span>
                        )}
                      </div>

                      <p className="font-serif text-sm font-bold truncate mt-0.5">
                        {ep.title}
                      </p>
                      <p
                        className={`text-[11px] mt-0.5 ${
                          isCurrent ? "text-white/85" : "text-zinc-400"
                        }`}
                      >
                        {ep.duration} • {drama.network}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DramaWatchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#090909] flex items-center justify-center text-sm text-zinc-400">
          Loading Player...
        </div>
      }
    >
      <WatchPlayerContent />
    </Suspense>
  );
}