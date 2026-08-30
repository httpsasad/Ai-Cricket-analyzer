"use client";

import React, { useState } from "react";
import { Compass, Users, Eye, Shield, Target, Info, Sparkles } from "lucide-react";

export interface FielderPosition {
  id: string;
  name: string;
  role: string;
  xPercent: number; // 0 (left boundary) to 100 (right boundary)
  yPercent: number; // 0 (top/deep fine leg) to 100 (bottom/deep long-off)
  zone: "Inner Circle" | "Outfield" | "Close Catching";
  distanceMeters: number;
}

export type FieldPreset = "POWERPLAY_BALANCED" | "ATTACKING_SLIPS" | "DEATH_OVERS_PROTECTION" | "SPIN_TRAP";

const FIELD_PRESETS_DATA: Record<FieldPreset, { title: string; description: string; fielders: FielderPosition[] }> = {
  POWERPLAY_BALANCED: {
    title: "⚖️ Standard Powerplay (2 Outfielders)",
    description: "Standard T20/ODI powerplay layout with 2 mandatory boundary fielders and 9 inside the 30-yard ring.",
    fielders: [
      { id: "f1", name: "Mohammad Rizwan", role: "Wicket Keeper", xPercent: 50, yPercent: 78, zone: "Close Catching", distanceMeters: 3 },
      { id: "f2", name: "Shaheen Afridi", role: "Bowler", xPercent: 50, yPercent: 32, zone: "Inner Circle", distanceMeters: 10 },
      { id: "f3", name: "Babar Azam", role: "First Slip", xPercent: 54, yPercent: 76, zone: "Close Catching", distanceMeters: 5 },
      { id: "f4", name: "Shadab Khan", role: "Point", xPercent: 30, yPercent: 55, zone: "Inner Circle", distanceMeters: 22 },
      { id: "f5", name: "Fakhar Zaman", role: "Cover", xPercent: 32, yPercent: 42, zone: "Inner Circle", distanceMeters: 26 },
      { id: "f6", name: "Salman Ali Agha", role: "Mid-Off", xPercent: 42, yPercent: 34, zone: "Inner Circle", distanceMeters: 24 },
      { id: "f7", name: "Iftikhar Ahmed", role: "Mid-On", xPercent: 58, yPercent: 34, zone: "Inner Circle", distanceMeters: 24 },
      { id: "f8", name: "Haris Rauf", role: "Midwicket", xPercent: 68, yPercent: 45, zone: "Inner Circle", distanceMeters: 25 },
      { id: "f9", name: "Naseem Shah", role: "Square Leg", xPercent: 70, yPercent: 58, zone: "Inner Circle", distanceMeters: 24 },
      { id: "f10", name: "Saim Ayub", role: "Deep Third Man", xPercent: 18, yPercent: 82, zone: "Outfield", distanceMeters: 62 },
      { id: "f11", name: "Mohammad Nawaz", role: "Deep Fine Leg", xPercent: 82, yPercent: 82, zone: "Outfield", distanceMeters: 64 },
    ],
  },
  ATTACKING_SLIPS: {
    title: "⚔️ Attacking Test / Early Wickets (3 Slips + Gully)",
    description: "Aggressive close-in catching field designed to force edges from new batsmen.",
    fielders: [
      { id: "f1", name: "Mohammad Rizwan", role: "Wicket Keeper", xPercent: 50, yPercent: 78, zone: "Close Catching", distanceMeters: 3 },
      { id: "f2", name: "Shaheen Afridi", role: "Bowler", xPercent: 50, yPercent: 32, zone: "Inner Circle", distanceMeters: 10 },
      { id: "f3", name: "Babar Azam", role: "First Slip", xPercent: 53, yPercent: 76, zone: "Close Catching", distanceMeters: 4 },
      { id: "f4", name: "Shan Masood", role: "Second Slip", xPercent: 56, yPercent: 74, zone: "Close Catching", distanceMeters: 5 },
      { id: "f5", name: "Saud Shakeel", role: "Third Slip", xPercent: 59, yPercent: 72, zone: "Close Catching", distanceMeters: 6 },
      { id: "f6", name: "Shadab Khan", role: "Gully", xPercent: 63, yPercent: 68, zone: "Close Catching", distanceMeters: 9 },
      { id: "f7", name: "Fakhar Zaman", role: "Cover Point", xPercent: 30, yPercent: 50, zone: "Inner Circle", distanceMeters: 24 },
      { id: "f8", name: "Salman Ali Agha", role: "Mid-Off", xPercent: 42, yPercent: 34, zone: "Inner Circle", distanceMeters: 24 },
      { id: "f9", name: "Iftikhar Ahmed", role: "Mid-On", xPercent: 58, yPercent: 34, zone: "Inner Circle", distanceMeters: 24 },
      { id: "f10", name: "Haris Rauf", role: "Short Leg", xPercent: 56, yPercent: 52, zone: "Close Catching", distanceMeters: 4 },
      { id: "f11", name: "Naseem Shah", role: "Fine Leg", xPercent: 75, yPercent: 75, zone: "Inner Circle", distanceMeters: 35 },
    ],
  },
  DEATH_OVERS_PROTECTION: {
    title: "🛡️ T20 Death Overs (5 Boundary Protectors)",
    description: "Defensive field with 5 fielders guarding boundaries to prevent 4s and 6s in overs 16-20.",
    fielders: [
      { id: "f1", name: "Mohammad Rizwan", role: "Wicket Keeper", xPercent: 50, yPercent: 78, zone: "Close Catching", distanceMeters: 3 },
      { id: "f2", name: "Haris Rauf", role: "Bowler", xPercent: 50, yPercent: 32, zone: "Inner Circle", distanceMeters: 10 },
      { id: "f3", name: "Babar Azam", role: "Deep Cover", xPercent: 12, yPercent: 35, zone: "Outfield", distanceMeters: 68 },
      { id: "f4", name: "Saim Ayub", role: "Long-Off", xPercent: 30, yPercent: 12, zone: "Outfield", distanceMeters: 72 },
      { id: "f5", name: "Fakhar Zaman", role: "Long-On", xPercent: 70, yPercent: 12, zone: "Outfield", distanceMeters: 72 },
      { id: "f6", name: "Shadab Khan", role: "Deep Midwicket", xPercent: 88, yPercent: 38, zone: "Outfield", distanceMeters: 70 },
      { id: "f7", name: "Shaheen Afridi", role: "Deep Square Leg", xPercent: 86, yPercent: 68, zone: "Outfield", distanceMeters: 66 },
      { id: "f8", name: "Salman Ali Agha", role: "Point", xPercent: 32, yPercent: 55, zone: "Inner Circle", distanceMeters: 22 },
      { id: "f9", name: "Iftikhar Ahmed", role: "Cover", xPercent: 36, yPercent: 44, zone: "Inner Circle", distanceMeters: 24 },
      { id: "f10", name: "Naseem Shah", role: "Midwicket", xPercent: 64, yPercent: 44, zone: "Inner Circle", distanceMeters: 24 },
      { id: "f11", name: "Mohammad Nawaz", role: "Short Fine Leg", xPercent: 65, yPercent: 70, zone: "Inner Circle", distanceMeters: 18 },
    ],
  },
  SPIN_TRAP: {
    title: "🌀 Spin Trap Layout (Close Catchers + Deep Outlets)",
    description: "Tailored for slow spinners with Silly Mid-Off, Short Leg, and Deep Boundary Catchers.",
    fielders: [
      { id: "f1", name: "Mohammad Rizwan", role: "Wicket Keeper", xPercent: 50, yPercent: 78, zone: "Close Catching", distanceMeters: 3 },
      { id: "f2", name: "Abrar Ahmed", role: "Spinner Bowler", xPercent: 50, yPercent: 32, zone: "Inner Circle", distanceMeters: 10 },
      { id: "f3", name: "Babar Azam", role: "First Slip", xPercent: 54, yPercent: 76, zone: "Close Catching", distanceMeters: 4 },
      { id: "f4", name: "Shan Masood", role: "Silly Mid-Off", xPercent: 44, yPercent: 48, zone: "Close Catching", distanceMeters: 4 },
      { id: "f5", name: "Saud Shakeel", role: "Short Leg", xPercent: 56, yPercent: 52, zone: "Close Catching", distanceMeters: 4 },
      { id: "f6", name: "Shadab Khan", role: "Backward Point", xPercent: 28, yPercent: 62, zone: "Inner Circle", distanceMeters: 22 },
      { id: "f7", name: "Fakhar Zaman", role: "Cover", xPercent: 30, yPercent: 42, zone: "Inner Circle", distanceMeters: 26 },
      { id: "f8", name: "Saim Ayub", role: "Deep Midwicket", xPercent: 88, yPercent: 35, zone: "Outfield", distanceMeters: 68 },
      { id: "f9", name: "Haris Rauf", role: "Long-On", xPercent: 68, yPercent: 12, zone: "Outfield", distanceMeters: 74 },
      { id: "f10", name: "Naseem Shah", role: "Deep Cover", xPercent: 14, yPercent: 32, zone: "Outfield", distanceMeters: 70 },
      { id: "f11", name: "Shaheen Afridi", role: "Deep Square Leg", xPercent: 85, yPercent: 66, zone: "Outfield", distanceMeters: 65 },
    ],
  },
};

export const Field3DPitch: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<FieldPreset>("POWERPLAY_BALANCED");
  const [hoveredFielder, setHoveredFielder] = useState<FielderPosition | null>(null);
  const [selectedFielder, setSelectedFielder] = useState<FielderPosition | null>(null);
  const [showPitchGrid, setShowPitchGrid] = useState<boolean>(true);

  const activeLayout = FIELD_PRESETS_DATA[selectedPreset];

  return (
    <div className="bg-card p-6 rounded-2xl border border-card-border shadow-2xl space-y-6">
      {/* Header Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-card-border pb-4">
        <div>
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-pitch animate-pulse" />
            <h3 className="text-lg font-black text-slate-100 uppercase tracking-tight">
              3D Interactive Cricket Pitch & Field Placement Radar
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time 11-player tactical placement visualizer on a 3D-perspective cricket ground
          </p>
        </div>

        {/* Preset Selector Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto py-1 no-scrollbar">
          {(Object.keys(FIELD_PRESETS_DATA) as FieldPreset[]).map((key) => (
            <button
              key={key}
              onClick={() => {
                setSelectedPreset(key);
                setSelectedFielder(null);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all ${
                selectedPreset === key
                  ? "bg-pitch text-slate-950 shadow-lg shadow-pitch/20 scale-105"
                  : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100 hover:border-slate-700"
              }`}
            >
              {FIELD_PRESETS_DATA[key].title.split(" ")[0]} {key.split("_")[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Preset Banner Info */}
      <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono">
        <div>
          <span className="font-bold text-pitch">{activeLayout.title}</span>
          <p className="text-[11px] text-slate-400 font-sans mt-0.5">{activeLayout.description}</p>
        </div>
        <button
          onClick={() => setShowPitchGrid(!showPitchGrid)}
          className="px-3 py-1 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 font-bold hover:text-pitch transition self-start sm:self-auto text-[11px]"
        >
          {showPitchGrid ? "👁️ Hide 30y Circle" : "👁️ Show 30y Circle"}
        </button>
      </div>

      {/* 3D FIELD CANVAS CONTAINER */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[580px] bg-gradient-to-b from-slate-950 via-[#0A1610] to-[#040D08] rounded-2xl border border-slate-800 overflow-hidden flex items-center justify-center p-4 shadow-inner">
        {/* Stadium Boundary Rope Ellipse */}
        <div className="absolute inset-4 rounded-[50%] border-2 border-dashed border-emerald-500/40 shadow-[0_0_50px_rgba(16,185,129,0.1)] pointer-events-none" />

        {/* Outer Grass Ring Markings */}
        <div className="absolute inset-8 rounded-[50%] bg-gradient-to-b from-emerald-950/20 to-emerald-900/40 border border-emerald-600/20 pointer-events-none" />

        {/* 30-Yard Circle (Inner Ring) */}
        {showPitchGrid && (
          <div className="absolute w-[58%] h-[58%] rounded-[50%] border-2 border-emerald-400/50 bg-emerald-500/5 shadow-[0_0_20px_rgba(16,185,129,0.15)] pointer-events-none flex items-center justify-center">
            <span className="text-[10px] text-emerald-400/60 font-mono font-bold tracking-widest uppercase">
              30-Yard Circle
            </span>
          </div>
        )}

        {/* 22-Yard Rectangular Pitch Strip */}
        <div className="relative w-20 h-56 sm:w-24 sm:h-64 bg-amber-900/40 border-2 border-amber-600/60 rounded-md shadow-2xl flex flex-col justify-between p-2 pointer-events-none transform perspective-500">
          {/* Top Stumps / Striker Crease */}
          <div className="w-full flex flex-col items-center">
            <div className="w-full h-0.5 bg-amber-200/80 mb-1" />
            <div className="flex gap-1">
              <span className="w-1 h-3 bg-amber-300 rounded-xs" />
              <span className="w-1 h-3 bg-amber-300 rounded-xs" />
              <span className="w-1 h-3 bg-amber-300 rounded-xs" />
            </div>
            <span className="text-[9px] font-mono font-extrabold text-amber-300 mt-1 uppercase">BATSMAN</span>
          </div>

          {/* Center Pitch Grass Pattern */}
          <div className="text-[9px] font-mono text-amber-500/50 text-center uppercase tracking-widest font-black">
            22 YARDS
          </div>

          {/* Bottom Stumps / Non-Striker Crease */}
          <div className="w-full flex flex-col items-center">
            <span className="text-[9px] font-mono font-extrabold text-amber-300 mb-1 uppercase">BOWLER</span>
            <div className="flex gap-1">
              <span className="w-1 h-3 bg-amber-300 rounded-xs" />
              <span className="w-1 h-3 bg-amber-300 rounded-xs" />
              <span className="w-1 h-3 bg-amber-300 rounded-xs" />
            </div>
            <div className="w-full h-0.5 bg-amber-200/80 mt-1" />
          </div>
        </div>

        {/* DYNAMIC 11 FIELDING PLAYER NODES */}
        {activeLayout.fielders.map((fielder) => {
          const isSelected = selectedFielder?.id === fielder.id;
          const isHovered = hoveredFielder?.id === fielder.id;

          return (
            <div
              key={fielder.id}
              style={{
                left: `${fielder.xPercent}%`,
                top: `${fielder.yPercent}%`,
              }}
              onMouseEnter={() => setHoveredFielder(fielder)}
              onMouseLeave={() => setHoveredFielder(null)}
              onClick={() => setSelectedFielder(fielder)}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 group"
            >
              {/* Glowing Pulse Ring */}
              <div
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl ${
                  fielder.role.includes("Keeper")
                    ? "bg-gradient-to-tr from-yellow-500 to-amber-400 text-slate-950 shadow-yellow-500/50"
                    : fielder.role.includes("Bowler")
                    ? "bg-gradient-to-tr from-rose-500 to-red-400 text-white shadow-rose-500/50"
                    : fielder.zone === "Outfield"
                    ? "bg-gradient-to-tr from-cyan-500 to-blue-500 text-white shadow-cyan-500/50"
                    : "bg-gradient-to-tr from-emerald-500 to-pitch text-slate-950 shadow-emerald-500/50"
                } ${isSelected ? "ring-4 ring-white scale-125" : "hover:scale-110"}`}
              >
                <span className="text-[10px] font-black font-mono">
                  {fielder.role.includes("Keeper") ? "WK" : fielder.role.includes("Bowler") ? "BW" : "F"}
                </span>
              </div>

              {/* Fielder Label Tag */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 whitespace-nowrap px-2 py-0.5 rounded bg-slate-950/90 border border-slate-700 text-[10px] font-bold text-slate-100 opacity-90 group-hover:opacity-100 transition shadow-lg pointer-events-none">
                {fielder.role}
              </div>
            </div>
          );
        })}

        {/* HOVER / CLICK FLOATING DETAIL TOOLTIP */}
        {(hoveredFielder || selectedFielder) && (
          <div className="absolute bottom-4 left-4 z-20 bg-slate-900/95 border border-slate-700 p-3.5 rounded-xl shadow-2xl backdrop-blur-md max-w-xs space-y-1.5 animate-in fade-in zoom-in duration-150">
            <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-1">
              <span className="text-xs font-black text-slate-100">
                {(hoveredFielder || selectedFielder)?.name}
              </span>
              <span className="px-2 py-0.5 rounded text-[9px] font-extrabold bg-pitch text-slate-950 uppercase">
                {(hoveredFielder || selectedFielder)?.zone}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-300">
              <div>Position: <strong className="text-pitch">{(hoveredFielder || selectedFielder)?.role}</strong></div>
              <div>Distance: <strong className="text-cricket-gold">{(hoveredFielder || selectedFielder)?.distanceMeters}m</strong></div>
            </div>
          </div>
        )}
      </div>

      {/* FIELDING POSITION LIST MATRIX */}
      <div className="space-y-3">
        <h4 className="text-xs font-black text-slate-300 uppercase tracking-wider flex items-center gap-2">
          <Users className="w-4 h-4 text-cricket-gold" /> Active 11 Fielders Roster & Positions
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
          {activeLayout.fielders.map((f) => (
            <div
              key={f.id}
              onClick={() => setSelectedFielder(f)}
              className={`p-2.5 rounded-xl border text-xs font-mono transition cursor-pointer flex items-center justify-between ${
                selectedFielder?.id === f.id
                  ? "bg-pitch/20 border-pitch text-slate-100 shadow-md"
                  : "bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800/80"
              }`}
            >
              <div>
                <div className="font-bold text-slate-100 text-xs">{f.name}</div>
                <div className="text-[10px] text-pitch">{f.role}</div>
              </div>
              <span className="text-[10px] text-slate-500 font-sans">{f.distanceMeters}m</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
