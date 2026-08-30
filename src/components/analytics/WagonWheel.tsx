"use client";

import React, { useState } from "react";
import { ShotVector } from "@/lib/types/cricket";
import { Compass, Eye, Filter, Flame } from "lucide-react";

interface WagonWheelProps {
  shots: ShotVector[];
  batsmanName: string;
}

export const WagonWheel: React.FC<WagonWheelProps> = ({ shots, batsmanName }) => {
  const [viewMode, setViewMode] = useState<"2D" | "3D">("2D");
  const [selectedRunFilter, setSelectedRunFilter] = useState<number | "ALL">("ALL");

  const filteredShots = shots.filter((shot) => {
    if (selectedRunFilter !== "ALL" && shot.runs !== selectedRunFilter) return false;
    return true;
  });

  const sectors = [
    "Fine Leg",
    "Square Leg",
    "Midwicket",
    "Long-on",
    "Long-off",
    "Cover",
    "Point",
    "Third Man",
  ];

  return (
    <div className="bg-card p-6 rounded-2xl border border-card-border shadow-xl space-y-4">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-card-border pb-4">
        <div>
          <h3 className="text-base font-extrabold text-slate-100 flex items-center gap-2">
            <Compass className="w-5 h-5 text-pitch" /> Wagon Wheel Shot Zone Visualizer
          </h3>
          <p className="text-xs text-slate-400">Directional shot placement for {batsmanName}</p>
        </div>

        <div className="flex items-center gap-2">
          {/* 2D / 3D Toggle */}
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-bold">
            <button
              onClick={() => setViewMode("2D")}
              className={`px-3 py-1 rounded-lg transition ${
                viewMode === "2D" ? "bg-pitch text-slate-950 shadow" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              2D Flat
            </button>
            <button
              onClick={() => setViewMode("3D")}
              className={`px-3 py-1 rounded-lg transition flex items-center gap-1 ${
                viewMode === "3D" ? "bg-pitch text-slate-950 shadow" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Eye className="w-3.5 h-3.5" /> 3D Isometric
            </button>
          </div>

          {/* Run Filter */}
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-bold">
            <button
              onClick={() => setSelectedRunFilter("ALL")}
              className={`px-2.5 py-1 rounded-lg transition ${
                selectedRunFilter === "ALL" ? "bg-slate-800 text-slate-100" : "text-slate-400"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setSelectedRunFilter(6)}
              className={`px-2.5 py-1 rounded-lg transition ${
                selectedRunFilter === 6 ? "bg-cricket-gold text-slate-950 font-black" : "text-slate-400"
              }`}
            >
              6s
            </button>
            <button
              onClick={() => setSelectedRunFilter(4)}
              className={`px-2.5 py-1 rounded-lg transition ${
                selectedRunFilter === 4 ? "bg-pitch text-slate-950 font-black" : "text-slate-400"
              }`}
            >
              4s
            </button>
          </div>
        </div>
      </div>

      {/* SVG Canvas Stadium Field */}
      <div className="relative w-full aspect-square max-w-md mx-auto flex items-center justify-center p-2">
        <div
          className={`w-full h-full transition-transform duration-500 ${
            viewMode === "3D" ? "perspective-1000 rotate-x-45 scale-95 shadow-2xl" : ""
          }`}
          style={{
            transform: viewMode === "3D" ? "rotateX(40deg) rotateZ(-10deg)" : "none",
          }}
        >
          <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl">
            {/* Outer Ground Boundary Ring */}
            <circle cx="200" cy="200" r="180" fill="#042F2E" stroke="#10B981" strokeWidth="3" opacity="0.9" />
            <circle cx="200" cy="200" r="176" fill="none" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.7" />

            {/* Inner 30-Yard Circle */}
            <circle cx="200" cy="200" r="95" fill="none" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6" />

            {/* Pitch Rectangle in Center */}
            <rect x="190" y="160" width="20" height="80" rx="3" fill="#D97706" opacity="0.9" />
            {/* Crease Lines */}
            <line x1="185" y1="172" x2="215" y2="172" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="185" y1="228" x2="215" y2="228" stroke="#FFFFFF" strokeWidth="2" />

            {/* Sector Radial Grid Lines (8 sectors) */}
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i * 45 * Math.PI) / 180;
              const x2 = 200 + 180 * Math.sin(angle);
              const y2 = 200 - 180 * Math.cos(angle);
              return (
                <line
                  key={i}
                  x1="200"
                  y1="200"
                  x2={x2}
                  y2={y2}
                  stroke="#1E293B"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
              );
            })}

            {/* Sector Labels around Oval */}
            {sectors.map((sec, idx) => {
              const angle = (idx * 45 + 22.5) * (Math.PI / 180);
              const lx = 200 + 155 * Math.sin(angle);
              const ly = 200 - 155 * Math.cos(angle);
              return (
                <text
                  key={sec}
                  x={lx}
                  y={ly}
                  fill="#94A3B8"
                  fontSize="9"
                  fontWeight="bold"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  className="font-sans select-none"
                >
                  {sec}
                </text>
              );
            })}

            {/* Shot Vectors (Rays from Pitch to Boundary) */}
            {filteredShots.map((shot) => {
              const rad = (shot.angleDegrees * Math.PI) / 180;
              const distRadius = (shot.distancePercentage / 100) * 175;
              const targetX = 200 + distRadius * Math.sin(rad);
              const targetY = 200 - distRadius * Math.cos(rad);

              const color =
                shot.runs === 6
                  ? "#F59E0B" // Gold
                  : shot.runs === 4
                  ? "#10B981" // Emerald
                  : "#06B6D4"; // Cyan

              return (
                <g key={shot.id} className="group cursor-pointer">
                  {/* Shot Line Vector */}
                  <line
                    x1="200"
                    y1="200"
                    x2={targetX}
                    y2={targetY}
                    stroke={color}
                    strokeWidth={shot.runs >= 4 ? "3" : "2"}
                    opacity="0.85"
                    strokeLinecap="round"
                  />
                  {/* End Target Dot */}
                  <circle
                    cx={targetX}
                    cy={targetY}
                    r={shot.runs === 6 ? 6 : 4}
                    fill={color}
                    stroke="#FFFFFF"
                    strokeWidth="1.5"
                    className="transition-transform group-hover:scale-150"
                  />
                  {/* Run Label at endpoint */}
                  <text
                    x={targetX}
                    y={targetY - 8}
                    fill={color}
                    fontSize="10"
                    fontWeight="900"
                    textAnchor="middle"
                  >
                    {shot.runs}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 text-xs font-mono pt-2 border-t border-slate-800">
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-cricket-gold" /> 6 Runs (Maximums)
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-pitch" /> 4 Runs (Boundaries)
        </span>
        <span className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-cricket-cyan" /> 1s & 2s (Singles)
        </span>
      </div>
    </div>
  );
};
