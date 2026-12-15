// components/AboutWikiModal.tsx
"use client";

import React from "react";
import { BookOpen, X } from "lucide-react";
import { ACTOR_PROFILE } from "@/data/talhaData";

interface AboutWikiModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AboutWikiModal({ open, onClose }: AboutWikiModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6">
      <div className="relative w-full max-w-4xl max-h-[88vh] bg-[#0e0e10] border border-zinc-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-blur-reveal">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-950">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-[#E11D2B]" />
            <h3 className="font-serif text-lg sm:text-xl font-bold text-white">
              Complete Biography &amp; Filmography
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-zinc-800 hover:bg-[#E11D2B] text-white transition-colors"
            aria-label="Close Biography Modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Wikipedia Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-sm text-zinc-300 leading-relaxed">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-zinc-900/70 border border-zinc-800 rounded-xl p-4 text-xs">
            <div>
              <span className="text-zinc-500 block">Born</span>
              <span className="text-white font-medium">{ACTOR_PROFILE.born}</span>
            </div>
            <div>
              <span className="text-zinc-500 block">Birthplace</span>
              <span className="text-white font-medium">{ACTOR_PROFILE.birthPlace}</span>
            </div>
            <div>
              <span className="text-zinc-500 block">Education</span>
              <span className="text-white font-medium">GCU Lahore (2018)</span>
            </div>
            <div>
              <span className="text-zinc-500 block">Years Active</span>
              <span className="text-white font-medium">{ACTOR_PROFILE.yearsActive}</span>
            </div>
          </div>

          <p>{ACTOR_PROFILE.fullWikipedia.lead[0]}</p>

          <div>
            <h4 className="font-serif text-lg font-bold text-white border-b border-zinc-800 pb-1.5 mb-2">
              Early Life and Education
            </h4>
            <p>{ACTOR_PROFILE.fullWikipedia.earlyLife[0]}</p>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold text-white border-b border-zinc-800 pb-1.5 mb-2">
              Career — Theatre
            </h4>
            <div className="space-y-3">
              {ACTOR_PROFILE.fullWikipedia.theatre.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold text-white border-b border-zinc-800 pb-1.5 mb-2">
              Career — Television
            </h4>
            <div className="space-y-3">
              {ACTOR_PROFILE.fullWikipedia.television.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-bold text-white border-b border-zinc-800 pb-1.5 mb-2">
              Personal Life
            </h4>
            <p>{ACTOR_PROFILE.fullWikipedia.personalLife[0]}</p>
          </div>

          {/* Television Dramas Table */}
          <div>
            <h4 className="font-serif text-lg font-bold text-white border-b border-zinc-800 pb-1.5 mb-3">
              Filmography — Television Dramas
            </h4>
            <div className="overflow-x-auto rounded-xl border border-zinc-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-900 text-zinc-300 uppercase">
                  <tr>
                    <th className="px-4 py-2.5">Year</th>
                    <th className="px-4 py-2.5">Title</th>
                    <th className="px-4 py-2.5">Role</th>
                    <th className="px-4 py-2.5">Network</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800">
                  {ACTOR_PROFILE.fullWikipedia.tvDramas.map((row, idx) => (
                    <tr key={idx} className="hover:bg-zinc-900/50">
                      <td className="px-4 py-2.5 text-zinc-400">{row.year}</td>
                      <td className="px-4 py-2.5 font-semibold text-white">{row.title}</td>
                      <td className="px-4 py-2.5 text-zinc-300">{row.role}</td>
                      <td className="px-4 py-2.5 text-zinc-400">{row.network}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Telefilms & Others */}
          <div>
            <h4 className="font-serif text-lg font-bold text-white border-b border-zinc-800 pb-1.5 mb-3">
              Telefilms, Short Films &amp; Music Videos
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ACTOR_PROFILE.fullWikipedia.telefilmsAndOthers.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-zinc-900/60 border border-zinc-800 rounded-xl p-3.5 text-xs"
                >
                  <span className="text-[#E11D2B] font-semibold">
                    {item.year} • {item.type}
                  </span>
                  <p className="text-white font-bold mt-1">{item.title}</p>
                  <p className="text-zinc-400 mt-0.5">{item.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Awards Table */}
          <div>
            <h4 className="font-serif text-lg font-bold text-white border-b border-zinc-800 pb-1.5 mb-3">
              Awards and Nominations
            </h4>
            <div className="overflow-x-auto rounded-xl border border-zinc-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-900 text-zinc-300 uppercase">
                  <tr>
                    <th className="px-4 py-2.5">Year</th>
                    <th className="px-4 py-2.5">Award</th>
                    <th className="px-4 py-2.5">Category</th>
                    <th className="px-4 py-2.5">Work</th>
                    <th className="px-4 py-2.5">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {ACTOR_PROFILE.fullWikipedia.awardsTable.map((row, idx) => (
                    <tr key={idx}>
                      <td className="px-4 py-2.5">{row.year}</td>
                      <td className="px-4 py-2.5 font-semibold text-white">{row.award}</td>
                      <td className="px-4 py-2.5">{row.category}</td>
                      <td className="px-4 py-2.5">{row.work}</td>
                      <td className="px-4 py-2.5 text-amber-400 font-medium">{row.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}