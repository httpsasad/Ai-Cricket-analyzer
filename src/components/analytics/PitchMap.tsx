"use client";

import React from "react";
import { PitchBallSpot } from "@/lib/types/cricket";
import { Target, Activity } from "lucide-react";

interface PitchMapProps {
  pitchSpots: PitchBallSpot[];
  bowlerName: string;
}

export const PitchMap: React.FC<PitchMapProps> = ({ pitchSpots, bowlerName }) => {
  return (
    <div className="bg-card p-6 rounded-2xl border border-card-border shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-card-border pb-4">
        <div>
          <h3 className="text-base font-extrabold text-slate-100 flex items-center gap-2">
            <Target className="w-5 h-5 text-cricket-cyan" /> Bowling Pitch Length & Line Heatmap
          </h3>
          <p className="text-xs text-slate-400">Delivery impact distribution for {bowlerName}</p>
        </div>
        <div className="text-xs font-mono font-bold text-cricket-gold">22 Yards Analysis</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* SVG Pitch Canvas */}
        <div className="md:col-span-6 flex justify-center">
          <div className="relative w-48 h-80 bg-gradient-to-b from-[#78350F] via-[#92400E] to-[#78350F] rounded-xl border-2 border-amber-600/80 p-2 shadow-2xl overflow-hidden">
            {/* Length Zones Overlay Lines */}
            <div className="absolute inset-x-0 top-[15%] border-b border-dashed border-white/40 text-[9px] text-amber-200 pl-1 font-mono">Bouncer</div>
            <div className="absolute inset-x-0 top-[35%] border-b border-dashed border-white/40 text-[9px] text-amber-200 pl-1 font-mono">Short</div>
            <div className="absolute inset-x-0 top-[60%] border-b border-dashed border-white/60 text-[9px] text-pitch font-bold pl-1 font-mono">Good Length</div>
            <div className="absolute inset-x-0 top-[80%] border-b border-dashed border-white/40 text-[9px] text-amber-200 pl-1 font-mono">Full</div>
            <div className="absolute inset-x-0 top-[92%] border-b border-solid border-white text-[9px] text-cricket-gold font-bold pl-1 font-mono">Yorker</div>

            {/* Stumps at Batsman End (Bottom) */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1">
              <div className="w-1 h-5 bg-amber-100 rounded-t" />
              <div className="w-1 h-5 bg-amber-100 rounded-t" />
              <div className="w-1 h-5 bg-amber-100 rounded-t" />
            </div>

            {/* Ball Spots */}
            {pitchSpots.map((spot) => (
              <div
                key={spot.id}
                style={{
                  left: `${spot.xPercentage}%`,
                  top: `${spot.yPercentage}%`,
                }}
                className={`absolute w-5 h-5 -ml-2.5 -mt-2.5 rounded-full flex items-center justify-center text-[10px] font-black font-mono shadow-lg transition-transform hover:scale-150 cursor-pointer ${
                  spot.isWicket
                    ? "bg-cricket-red text-white ring-4 ring-cricket-red/40 animate-bounce"
                    : spot.runs >= 4
                    ? "bg-cricket-gold text-slate-950"
                    : "bg-pitch text-slate-950"
                }`}
                title={`${spot.lengthZone} (${spot.lineZone}) - ${spot.runs} runs`}
              >
                {spot.isWicket ? "W" : spot.runs}
              </div>
            ))}
          </div>
        </div>

        {/* Breakdown Statistics Column */}
        <div className="md:col-span-6 space-y-3 font-mono text-xs">
          <div className="text-xs font-bold text-slate-300 font-sans uppercase tracking-wider mb-2">
            Zone Pitch Breakdown
          </div>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
            <span className="text-slate-400">Yorker Length:</span>
            <span className="font-bold text-cricket-gold">16.6% (1 Wicket)</span>
          </div>

          <div className="p-3 rounded-xl bg-pitch/10 border border-pitch/30 flex items-center justify-between">
            <span className="text-slate-300 font-bold">Good Length Zone:</span>
            <span className="font-bold text-pitch">48.2% (Target Zone)</span>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
            <span className="text-slate-400">Short / Bouncer:</span>
            <span className="font-bold text-cricket-cyan">35.2%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
