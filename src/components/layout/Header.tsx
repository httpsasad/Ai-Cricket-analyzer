"use client";

import React, { useState } from "react";
import { Search, Bell, RefreshCw, Zap, Key, Palette, Radio } from "lucide-react";
import { MatchFormat } from "@/lib/types/cricket";
import { useTheme, ThemePreset } from "@/lib/theme/themeContext";

interface HeaderProps {
  selectedFormat: MatchFormat | "ALL";
  setSelectedFormat: (format: MatchFormat | "ALL") => void;
  onRefresh: () => void;
  onOpenApiModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  selectedFormat,
  setSelectedFormat,
  onRefresh,
  onOpenApiModal,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const { theme, setTheme } = useTheme();
  const formats: (MatchFormat | "ALL")[] = ["ALL", "T20", "ODI", "TEST"];

  const themeOptions: { id: ThemePreset; name: string }[] = [
    { id: "cyber-emerald", name: "🟢 Cyber Emerald" },
    { id: "psl-green", name: "🇵🇰 PSL Green" },
    { id: "ipl-gold", name: "🏆 IPL Royal Gold" },
    { id: "midnight-sapphire", name: "🔵 Midnight Blue" },
    { id: "crimson-red", name: "🔴 Crimson T20 Fire" },
  ];

  return (
    <header className="sticky top-0 z-20 bg-background/90 backdrop-blur-md border-b border-card-border px-6 py-3.5 flex items-center justify-between gap-4">
      {/* Ticker & Format Filter */}
      <div className="flex items-center gap-3 overflow-x-auto py-1 no-scrollbar">
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-card border border-card-border">
          <Zap className="w-4 h-4 text-cricket-gold animate-pulse" />
          <span className="text-xs font-bold text-slate-200 uppercase tracking-wider">Format:</span>
        </div>
        <div className="flex items-center gap-1 bg-card p-1 rounded-xl border border-card-border">
          {formats.map((fmt) => (
            <button
              key={fmt}
              onClick={() => setSelectedFormat(fmt)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                selectedFormat === fmt
                  ? "bg-pitch text-background shadow-md shadow-pitch/20"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/40"
              }`}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>

      {/* Right Tools, Theme & Live API Trigger */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden md:block w-48">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search teams..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 rounded-xl bg-card border border-card-border text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-pitch transition"
          />
        </div>

        {/* Unique Theme Selector */}
        <div className="flex items-center gap-1.5 bg-card px-2 py-1 rounded-xl border border-card-border text-xs font-bold">
          <Palette className="w-4 h-4 text-pitch" />
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as ThemePreset)}
            className="bg-transparent text-slate-200 font-bold focus:outline-none cursor-pointer text-xs"
          >
            {themeOptions.map((t) => (
              <option key={t.id} value={t.id} className="bg-slate-900 text-slate-100">
                {t.name}
              </option>
            ))}
          </select>
        </div>

        {/* Prominent Real CricAPI Key Button */}
        <button
          onClick={onOpenApiModal}
          className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-cricket-gold to-amber-600 text-slate-950 font-black text-xs shadow-lg flex items-center gap-1.5 hover:brightness-110 transition"
          title="Connect Live Real-time CricAPI Key"
        >
          <Radio className="w-3.5 h-3.5 animate-pulse" />
          <span>Connect Real API</span>
        </button>

        {/* Refresh */}
        <button
          onClick={onRefresh}
          className="p-2 rounded-xl bg-card border border-card-border text-slate-300 hover:text-pitch hover:bg-slate-800 transition"
          title="Refresh Live Data"
        >
          <RefreshCw className="w-4 h-4" />
        </button>

        {/* User Profile - MUHAMMAD ASAD AKRAM */}
        <div className="flex items-center gap-2.5 pl-3 border-l border-card-border">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pitch to-cricket-blue flex items-center justify-center font-black text-xs text-slate-950 shadow-md">
            MA
          </div>
          <div className="hidden lg:block text-left">
            <div className="text-xs font-extrabold text-slate-100 tracking-wide">MUHAMMAD ASAD AKRAM</div>
            <div className="text-[10px] text-pitch font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-pitch animate-ping inline-block" />
              <span>AI & Machine Learning Engineer • Available</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
