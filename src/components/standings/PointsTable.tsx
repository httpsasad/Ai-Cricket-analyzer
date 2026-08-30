"use client";

import React from "react";
import { PointsTableRow } from "@/lib/types/cricket";
import { Table, Trophy, ShieldAlert, TrendingUp } from "lucide-react";

interface PointsTableProps {
  rows: PointsTableRow[];
}

export const PointsTable: React.FC<PointsTableProps> = ({ rows }) => {
  return (
    <div className="bg-card rounded-2xl border border-card-border p-6 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-card-border pb-4">
        <div>
          <h3 className="text-lg font-extrabold text-slate-100 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-cricket-gold" /> Official Tournament Standings & NRR
          </h3>
          <p className="text-xs text-slate-400">Net Run Rate (NRR) determines playoff qualification ranking</p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
          <span className="w-2.5 h-2.5 rounded-full bg-pitch" /> Qualified Top 4 Playoff Zone
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-800 text-slate-400 uppercase font-mono text-[10px]">
              <th className="py-3 px-4">Pos</th>
              <th className="py-3 px-4">Team</th>
              <th className="py-3 px-3 text-center">P</th>
              <th className="py-3 px-3 text-center">W</th>
              <th className="py-3 px-3 text-center">L</th>
              <th className="py-3 px-3 text-center">T</th>
              <th className="py-3 px-3 text-right">NRR</th>
              <th className="py-3 px-4 text-right">PTS</th>
              <th className="py-3 px-4 text-center">Form</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-mono">
            {rows.map((row) => {
              const isTop4 = row.position <= 4;
              return (
                <tr
                  key={row.team.id}
                  className={`hover:bg-slate-800/50 transition ${
                    isTop4 ? "bg-pitch/5" : ""
                  }`}
                >
                  <td className="py-3.5 px-4 font-bold text-slate-300">
                    <div className="flex items-center gap-2">
                      <span className={`w-1.5 h-6 rounded ${isTop4 ? "bg-pitch" : "bg-slate-700"}`} />
                      <span>#{row.position}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-sans font-extrabold text-slate-100 flex items-center gap-3">
                    <span className="text-2xl">{row.team.logo}</span>
                    <div>
                      <div className="text-sm">{row.team.name}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{row.team.shortName}</div>
                    </div>
                  </td>
                  <td className="py-3.5 px-3 text-center text-slate-300 font-bold">{row.played}</td>
                  <td className="py-3.5 px-3 text-center text-pitch font-extrabold">{row.won}</td>
                  <td className="py-3.5 px-3 text-center text-cricket-red font-bold">{row.lost}</td>
                  <td className="py-3.5 px-3 text-center text-slate-400">{row.tied}</td>
                  <td className="py-3.5 px-3 text-right font-bold text-cricket-cyan">
                    {row.netRunRate > 0 ? `+${row.netRunRate.toFixed(3)}` : row.netRunRate.toFixed(3)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-black text-slate-100 text-base">
                    {row.points}
                  </td>
                  <td className="py-3.5 px-4 text-center">
                    <div className="flex items-center justify-center gap-1">
                      {row.recentForm.map((f, i) => (
                        <span
                          key={i}
                          className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-black ${
                            f === "W"
                              ? "bg-pitch text-slate-950"
                              : "bg-cricket-red/20 text-cricket-red border border-cricket-red/40"
                          }`}
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
