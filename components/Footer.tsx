// components/Footer.tsx
"use client";

import React, { useState } from "react";
import { Send, Check } from "lucide-react";
import { SITE_IMAGES, SOCIAL_LINKS } from "@/data/talhaData";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer
      id="footer"
      className="relative w-full bg-[#090909] pt-36 sm:pt-44 md:pt-32 pb-6 overflow-hidden -mt-1"
    >
      {/* Desktop Footer Background Image */}
      <div
        className="hidden md:block absolute inset-0 bg-cover bg-top bg-no-repeat opacity-65 saturate-[0.65] brightness-[0.58] pointer-events-none"
        style={{ backgroundImage: `url('${SITE_IMAGES.footerDesktop}')` }}
      />

      {/* Mobile Footer Background Image */}
      <div
        className="block md:hidden absolute inset-0 bg-cover bg-top bg-no-repeat opacity-65 saturate-[0.65] brightness-[0.58] pointer-events-none"
        style={{ backgroundImage: `url('${SITE_IMAGES.footerMobile}')` }}
      />

      {/* Top Seamless Merge Gradient (Matches DramasSection bottom #090909) */}
      <div className="absolute top-0 inset-x-0 h-36 bg-gradient-to-b from-[#090909] via-[#090909]/85 to-transparent pointer-events-none" />

      {/* Bottom & Side Vignettes */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/40 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#090909]/70 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12">
        <div className="flex flex-col-reverse md:flex-row md:items-end justify-between gap-4 md:gap-8 pb-6 border-b border-white/10">
          <div className="max-w-lg w-full">
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
              Stay <span className="text-[#E11D2B]">Connected</span>
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-zinc-200 drop-shadow">
              Get the latest updates on upcoming serials, theatre, and exclusive releases.
            </p>

            <form
              onSubmit={handleSubscribe}
              className="mt-3.5 relative flex items-center max-w-md bg-zinc-950/85 backdrop-blur-md border border-zinc-700/80 focus-within:border-[#E11D2B] rounded-full p-1 pl-4 shadow-xl transition-colors"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email..."
                className="w-full bg-transparent text-xs sm:text-sm text-white placeholder:text-zinc-400 focus:outline-none pr-2"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="shrink-0 w-9 h-9 rounded-full bg-[#E11D2B] hover:bg-[#c81623] flex items-center justify-center text-white shadow-[0_0_20px_rgba(225,29,43,0.5)] transition-all"
              >
                {subscribed ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Send className="w-3.5 h-3.5 -ml-0.5" />
                )}
              </button>
            </form>
            {subscribed && (
              <p className="mt-1.5 text-xs text-emerald-400">
                Thank you! You are now subscribed for latest updates.
              </p>
            )}
          </div>

          <div className="self-end md:self-end select-none pr-1 md:pr-6">
            <p className="font-script text-3xl sm:text-5xl text-white/95 -rotate-12 leading-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
              Always
              <br />
              <span className="pl-3">with you ♡</span>
            </p>
          </div>
        </div>

        <div className="pt-4 flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <a href="#home" className="font-serif font-extrabold text-xl sm:text-2xl tracking-tighter">
              <span className="text-[#E11D2B]">T</span>
              <span className="text-white">C</span>
            </a>

            <nav className="flex flex-wrap items-center gap-5 sm:gap-9 text-xs sm:text-sm text-zinc-300">
              <a href="#home" className="hover:text-white transition-colors">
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
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 pt-1">
            <div className="flex items-center gap-4">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-[#E11D2B] hover:scale-110 transition-transform"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-zinc-200 hover:text-[#E11D2B] hover:scale-110 transition-all"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>

              <a
                href={SOCIAL_LINKS.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="text-zinc-200 hover:text-white hover:scale-110 transition-all"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="text-[#E11D2B] hover:scale-110 transition-transform"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3z" />
                </svg>
              </a>
            </div>

            <p className="text-[11px] sm:text-xs text-zinc-400">
              © 2026 Talha Chahour. All rights reserved. Developed by{" "}
              <a
                href={SOCIAL_LINKS.developer}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E11D2B] font-semibold hover:underline"
              >
                Shigrie
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}