"use client";

import React, { useState } from "react";
import { BallCommentary } from "@/lib/types/cricket";
import { MessageSquare, Flame, ShieldAlert, Award } from "lucide-react";

interface BallByBallFeedProps {
  commentary: BallCommentary[];
}

export const BallByBallFeed: React.FC<BallByBallFeedProps> = ({ commentary }) => {
  const [filter, setFilter] = useState<"ALL" | "WICKETS" | "BOUNDARIES">("ALL");

  const filteredItems = commentary.filter((item) => {
    if (filter === "WICKETS") return item.isWicket;
    if (filter === "BOUNDARIES") return item.isBoundary;
    return true;
  });

  return (
    <div className="bg-card rounded-2xl border border-card-border p-6 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-card-border pb-4">
        <div>
          <h3 className="text-base font-extrabold text-slate-100 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-cricket-gold" /> Ball-by-Ball Live Stream
          </h3>
          <p className="text-xs text-slate-400">Real-time ball commentary & event logging</p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-bold">
          <button
            onClick={() => setFilter("ALL")}
            className={`px-3 py-1 rounded-lg transition ${
              filter === "ALL" ? "bg-slate-800 text-slate-100 shadow" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            All Balls
          </button>
          <button
            onClick={() => setFilter("WICKETS")}
            className={`px-3 py-1 rounded-lg transition flex items-center gap-1 ${
              filter === "WICKETS" ? "bg-cricket-red text-white shadow" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" /> Wickets
          </button>
          <button
            onClick={() => setFilter("BOUNDARIES")}
            className={`px-3 py-1 rounded-lg transition flex items-center gap-1 ${
              filter === "BOUNDARIES" ? "bg-pitch text-slate-950 shadow" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Flame className="w-3.5 h-3.5" /> Boundaries (4/6)
          </button>
        </div>
      </div>

      {/* Commentary Items List */}
      <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className={`p-3.5 rounded-xl border transition ${
              item.isWicket
                ? "bg-cricket-red/10 border-cricket-red/40"
                : item.isBoundary
                ? "bg-pitch/10 border-pitch/30"
                : "bg-slate-900/50 border-slate-800 hover:bg-slate-800/40"
            }`}
          >
            <div className="flex items-center justify-between gap-3 mb-1.5 font-mono text-xs">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-200 font-bold border border-slate-700">
                  {item.timestamp}
                </span>
                <span className="text-slate-300 font-sans font-bold">
                  {item.bowlerName} to {item.batsmanName}
                </span>
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full font-black text-xs ${
                  item.isWicket
                    ? "bg-cricket-red text-white"
                    : item.boundaryType === "6"
                    ? "bg-cricket-gold text-slate-950"
                    : item.boundaryType === "4"
                    ? "bg-pitch text-slate-950"
                    : "bg-slate-800 text-slate-300"
                }`}
              >
                {item.isWicket ? "W" : `${item.runs} RUN${item.runs !== 1 ? "S" : ""}`}
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">{item.commentary}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
