// components/Navbar.tsx
"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Search, X, Play, Sparkles, ArrowUpRight } from "lucide-react";
import { DRAMAS_LIST, SOCIAL_LINKS } from "@/data/talhaData";

export default function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const searchContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredDramas = query.trim()
    ? DRAMAS_LIST.filter((drama) => {
        const q = query.toLowerCase().trim();
        return (
          drama.title.toLowerCase().includes(q) ||
          drama.role.toLowerCase().includes(q) ||
          drama.network.toLowerCase().includes(q) ||
          drama.year.includes(q)
        );
      })
    : DRAMAS_LIST;

  return (
    <>
      {/* Full-Screen Backdrop Blur Overlay when Search Bar is Open */}
      {searchOpen && (
        <div
          onClick={() => setSearchOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md transition-opacity duration-300"
        />
      )}

      {/* Sticky Top Navbar across all sections */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#090909]/85 backdrop-blur-xl border-b border-zinc-900/90 py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.75)]"
            : "bg-gradient-to-b from-black/75 to-transparent py-5"
        }`}
      >
        <div className="w-full max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 flex items-center justify-between">
          {/* Brand Logo TC */}
          <Link
            href="/#home"
            className="flex items-center font-serif font-extrabold text-2xl sm:text-3xl tracking-tighter shrink-0"
          >
            <span className="text-[#E11D2B]">T</span>
            <span className="text-white">C</span>
          </Link>

          {/* Desktop Nav Links */}
          <nav
            className={`hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-zinc-300 transition-all duration-500 ${
              searchOpen
                ? "opacity-0 pointer-events-none -translate-x-4"
                : "opacity-100 translate-x-0"
            }`}
          >
            <a href="#home" className="text-white hover:text-[#E11D2B] transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#dramas" className="hover:text-white transition-colors">
              Dramas
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              Gallery
            </a>
            <a
              href={SOCIAL_LINKS.contact}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Right Actions: Search + Mobile Menu Button */}
          <div
            ref={searchContainerRef}
            className="relative flex items-center justify-end gap-3"
          >
            {/* Expanding Leftward Search Capsule */}
            <div
              className={`flex items-center bg-zinc-950/95 backdrop-blur-xl border transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-full overflow-hidden ${
                searchOpen
                  ? "w-[235px] sm:w-[320px] md:w-[360px] border-[#E11D2B] px-3.5 py-1.5 shadow-[0_0_25px_rgba(225,29,43,0.35)]"
                  : "w-10 h-10 border-zinc-800/80 hover:border-[#E11D2B]/70 justify-center"
              }`}
            >
              <button
                type="button"
                onClick={() => setSearchOpen((prev) => !prev)}
                aria-label="Search his drama"
                className="text-zinc-200 hover:text-[#E11D2B] transition-colors shrink-0 flex items-center justify-center"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="search his drama"
                className={`bg-transparent text-xs sm:text-sm text-white placeholder:text-zinc-400 focus:outline-none transition-all duration-500 ${
                  searchOpen ? "w-full opacity-100 ml-2.5" : "w-0 opacity-0 ml-0"
                }`}
              />

              {searchOpen && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSearchOpen(false);
                  }}
                  aria-label="Close Search"
                  className="text-zinc-400 hover:text-white ml-1 shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Live Search Dropdown */}
            {searchOpen && (
              <div
                data-search-dropdown="true"
                onWheel={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
                onTouchMove={(e) => e.stopPropagation()}
                className="absolute right-0 top-13 w-[290px] sm:w-[360px] bg-zinc-950/95 backdrop-blur-2xl border border-zinc-800/90 rounded-2xl shadow-[0_25px_70px_rgba(0,0,0,0.95)] p-3 z-50 animate-blur-reveal"
              >
                <div className="flex items-center justify-between px-2 pb-2 mb-2 border-b border-zinc-800/80">
                  <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">
                    {query.trim() ? "Matching Dramas" : "All Dramas"}
                  </span>
                  <span className="text-[11px] text-[#E11D2B] font-medium">
                    {filteredDramas.length} found
                  </span>
                </div>

                {filteredDramas.length > 0 ? (
                  <div
                    onWheel={(e) => e.stopPropagation()}
                    onTouchMove={(e) => e.stopPropagation()}
                    className="space-y-2 max-h-64 overflow-y-auto overscroll-contain pr-1"
                  >
                    {filteredDramas.map((drama) => (
                      <Link
                        key={drama.slug}
                        href={`/dramas/${drama.slug}`}
                        onClick={() => {
                          setSearchOpen(false);
                          setQuery("");
                        }}
                        className="group flex items-center gap-3 p-2 rounded-xl bg-zinc-900/60 hover:bg-[#E11D2B]/15 border border-transparent hover:border-[#E11D2B]/50 transition-all"
                      >
                        <img
                          src={drama.poster}
                          alt={drama.title}
                          className="w-12 h-16 rounded-lg object-cover shrink-0 border border-zinc-800"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-serif text-sm font-bold text-white group-hover:text-[#ff4d5a] truncate transition-colors">
                            {drama.title}
                          </p>
                          <p className="text-[11px] text-zinc-400 truncate">
                            as {drama.role}
                          </p>
                          <div className="mt-1 flex items-center gap-2 text-[10px] text-zinc-500">
                            <span>{drama.year}</span>
                            <span>•</span>
                            <span>{drama.network}</span>
                          </div>
                        </div>
                        <span className="w-8 h-8 rounded-full bg-zinc-800 group-hover:bg-[#E11D2B] flex items-center justify-center text-white shrink-0 transition-colors">
                          <Play className="w-3.5 h-3.5 fill-white ml-0.5" />
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="py-6 text-center text-xs text-zinc-400">
                    No drama matched &ldquo;<span className="text-white">{query}</span>&rdquo;. Try{" "}
                    <span className="text-[#E11D2B]">Rutba</span>,{" "}
                    <span className="text-[#E11D2B]">Mannat Murad</span>, or{" "}
                    <span className="text-[#E11D2B]">Jo Bichar Gaye</span>.
                  </div>
                )}
              </div>
            )}

            {/* Theme-Styled Mobile Menu Button (Exact Symmetric Cross ×) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Mobile Navigation"
              className="md:hidden relative w-10 h-10 rounded-full bg-zinc-950/90 border border-[#E11D2B]/50 hover:border-[#E11D2B] flex items-center justify-center shadow-[0_0_20px_rgba(225,29,43,0.25)] transition-all"
            >
              <div className="relative w-5 h-4 flex items-center justify-center">
                {/* Top Line -> Top-Left to Bottom-Right of Cross */}
                <span
                  className={`absolute h-[2px] w-5 rounded-full transition-all duration-300 ease-out ${
                    mobileMenuOpen
                      ? "translate-y-0 rotate-45 bg-[#E11D2B]"
                      : "-translate-y-[6px] rotate-0 bg-white"
                  }`}
                />
                {/* Middle Accent Line -> Fades & Shrinks */}
                <span
                  className={`absolute right-0 h-[2px] bg-[#E11D2B] rounded-full transition-all duration-200 ease-out ${
                    mobileMenuOpen ? "w-0 opacity-0" : "w-3.5 opacity-100"
                  }`}
                />
                {/* Bottom Line -> Bottom-Left to Top-Right of Cross */}
                <span
                  className={`absolute h-[2px] w-5 rounded-full transition-all duration-300 ease-out ${
                    mobileMenuOpen
                      ? "translate-y-0 -rotate-45 bg-[#E11D2B]"
                      : "translate-y-[6px] rotate-0 bg-white"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Theme-Styled Mobile Dropdown Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-4 top-20 z-50 rounded-3xl bg-gradient-to-b from-zinc-950/95 via-[#120709]/95 to-zinc-950/95 backdrop-blur-2xl border border-[#E11D2B]/35 p-6 shadow-[0_25px_70px_rgba(0,0,0,0.95)] animate-blur-reveal">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-800/80">
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#E11D2B] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Navigation
            </span>
            <span className="text-[11px] text-zinc-500">Official Portfolio</span>
          </div>

          <nav className="flex flex-col gap-2">
            {[
              { label: "Home", href: "#home", sub: "Hero Showcase" },
              { label: "About", href: "#about", sub: "Biography & Journey" },
              { label: "Dramas", href: "#dramas", sub: "Watch Full Playlists" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="group flex items-center justify-between px-4 py-3 rounded-2xl bg-zinc-900/50 hover:bg-[#E11D2B]/15 border border-zinc-800/60 hover:border-[#E11D2B]/50 transition-all"
              >
                <div>
                  <span className="font-sans text-base font-semibold text-white group-hover:text-[#ff4d5a] block leading-tight">
                    {item.label}
                  </span>
                  <span className="text-[11px] text-zinc-400">{item.sub}</span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#E11D2B] transition-colors" />
              </a>
            ))}

            <a
              href={SOCIAL_LINKS.contact}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 py-3 rounded-2xl bg-[#E11D2B] hover:bg-[#c81623] text-white font-semibold text-sm shadow-[0_0_25px_rgba(225,29,43,0.45)] transition-all"
            >
              <span>Contact Management</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </nav>
        </div>
      )}
    </>
  );
}