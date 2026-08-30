"use client";

import React, { useState } from "react";
import { MatchDetails } from "@/lib/types/cricket";
import { FileText, Shield } from "lucide-react";

interface ScorecardViewProps {
  match: MatchDetails;
  onSelectPlayer?: (playerId: string) => void;
}

export const ScorecardView: React.FC<ScorecardViewProps> = ({ match, onSelectPlayer }) => {
  const [activeInningsTab, setActiveInningsTab] = useState<1 | 2>(2);
  const scorecard = match.scorecard;

  const isTab2 = activeInningsTab === 2;
  const battingData = isTab2 ? scorecard.team2Batting : scorecard.team1Batting;
  const bowlingData = isTab2 ? scorecard.team2Bowling : scorecard.team1Bowling;
  const extras = isTab2 ? scorecard.extrasTeam2 : scorecard.extrasTeam1;
  const fallOfWickets = isTab2 ? scorecard.fallOfWicketsTeam2 : scorecard.fallOfWicketsTeam1;
  const activeTeamName = isTab2 ? match.team2.name : match.team1.name;

  return (
    <div className="bg-card rounded-2xl border border-card-border p-6 shadow-xl space-y-6">
      {/* Header & Innings Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-card-border pb-4">
        <div>
          <h3 className="text-lg font-extrabold text-slate-100 flex items-center gap-2">
            <FileText className="w-5 h-5 text-pitch" /> Official Match Scorecard
          </h3>
          <p className="text-xs text-slate-400">Detailed breakdown of batting, bowling, and extras</p>
        </div>

        {/* Innings Tabs */}
        <div className="flex items-center gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setActiveInningsTab(1)}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
              activeInningsTab === 1
                ? "bg-pitch text-slate-950 shadow"
                : "text-slate-400 hover:text-slate-100"
            }`}
          >
            {match.team1.shortName} Innings ({match.team1Innings.runs}/{match.team1Innings.wickets})
          </button>
          <button
            onClick={() => setActiveInningsTab(2)}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${
              activeInningsTab === 2
                ? "bg-pitch text-slate-950 shadow"
                : "text-slate-400 hover:text-slate-100"
            }`}
          >
            {match.team2.shortName} Innings ({match.team2Innings?.runs || 0}/{match.team2Innings?.wickets || 0})
          </button>
        </div>
      </div>

      {/* Batting Scorecard Table */}
      <div>
        <h4 className="text-xs font-extrabold uppercase tracking-wider text-pitch mb-3 flex items-center gap-2">
          <span>🏏</span> {activeTeamName} Batting
        </h4>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase font-mono text-[10px]">
                <th className="py-2.5 px-3">Batter</th>
                <th className="py-2.5 px-3">Dismissal</th>
                <th className="py-2.5 px-3 text-right">R</th>
                <th className="py-2.5 px-3 text-right">B</th>
                <th className="py-2.5 px-3 text-right">4s</th>
                <th className="py-2.5 px-3 text-right">6s</th>
                <th className="py-2.5 px-3 text-right">SR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {battingData.map((row) => (
                <tr
                  key={row.playerId}
                  onClick={() => onSelectPlayer && onSelectPlayer(row.playerId)}
                  className="hover:bg-slate-800/40 transition cursor-pointer"
                >
                  <td className="py-3 px-3 font-sans font-bold text-slate-100">{row.playerName}</td>
                  <td className="py-3 px-3 font-sans text-slate-400 text-[11px]">{row.dismissalInfo}</td>
                  <td className="py-3 px-3 text-right font-black text-slate-100 text-sm">{row.runs}</td>
                  <td className="py-3 px-3 text-right text-slate-300">{row.balls}</td>
                  <td className="py-3 px-3 text-right text-slate-400">{row.fours}</td>
                  <td className="py-3 px-3 text-right text-slate-400">{row.sixes}</td>
                  <td className="py-3 px-3 text-right text-pitch font-bold">{row.strikeRate.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs font-mono text-slate-300">
          <span>Extras: <strong className="text-slate-100">{extras || "None"}</strong></span>
        </div>
      </div>

      {/* Bowling Table */}
      <div>
        <h4 className="text-xs font-extrabold uppercase tracking-wider text-cricket-blue mb-3 flex items-center gap-2">
          <span>🎯</span> Bowling Analysis
        </h4>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase font-mono text-[10px]">
                <th className="py-2.5 px-3">Bowler</th>
                <th className="py-2.5 px-3 text-right">O</th>
                <th className="py-2.5 px-3 text-right">M</th>
                <th className="py-2.5 px-3 text-right">R</th>
                <th className="py-2.5 px-3 text-right">W</th>
                <th className="py-2.5 px-3 text-right">ECON</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {bowlingData.map((row) => (
                <tr key={row.playerId} className="hover:bg-slate-800/40 transition">
                  <td className="py-3 px-3 font-sans font-bold text-slate-100">{row.playerName}</td>
                  <td className="py-3 px-3 text-right text-slate-200">{row.overs}</td>
                  <td className="py-3 px-3 text-right text-slate-400">{row.maidens}</td>
                  <td className="py-3 px-3 text-right text-slate-300">{row.runs}</td>
                  <td className="py-3 px-3 text-right font-extrabold text-cricket-red text-sm">{row.wickets}</td>
                  <td className="py-3 px-3 text-right text-cricket-cyan font-bold">{row.economy.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Fall of Wickets */}
      {fallOfWickets.length > 0 && (
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Fall of Wickets</h4>
          <div className="flex flex-wrap items-center gap-2">
            {fallOfWickets.map((fow, idx) => (
              <span key={idx} className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono text-slate-300">
                {fow}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
