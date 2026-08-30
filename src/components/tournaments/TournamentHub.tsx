"use client";

import React, { useState } from "react";
import { Tournament } from "@/lib/types/cricket";
import { Trophy, Calendar, Users, Flame, ShieldAlert, Award, DollarSign, History, Flag } from "lucide-react";

interface TournamentHubProps {
  tournaments: Tournament[];
  onSelectMatch?: (matchId: string) => void;
}

export const TournamentHub: React.FC<TournamentHubProps> = ({ tournaments, onSelectMatch }) => {
  const [selectedLeagueId, setSelectedLeagueId] = useState<string>(tournaments[0]?.id || "psl-2026");

  const activeLeague = tournaments.find((t) => t.id === selectedLeagueId) || tournaments[0];

  return (
    <div className="space-y-6">
      {/* Header Title */}
      <div className="bg-card p-6 rounded-2xl border border-card-border shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-black text-slate-100 flex items-center gap-2 mb-1">
            <Trophy className="w-6 h-6 text-cricket-gold" /> Global Leagues & Tournament Intelligence
          </h3>
          <p className="text-xs text-slate-400">
            Real-time fixtures, defending champions, historical winners, start dates, and franchise details.
          </p>
        </div>

        {/* Quick League Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {tournaments.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelectedLeagueId(t.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 whitespace-nowrap ${
                selectedLeagueId === t.id
                  ? "bg-pitch text-slate-950 shadow-lg shadow-pitch/20"
                  : "bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800"
              }`}
            >
              <span className="text-base">{t.logo}</span>
              <span>{t.shortCode}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Selected League Showcase Banner */}
      {activeLeague && (
        <div className="relative rounded-2xl bg-gradient-to-br from-card via-[#0F172A] to-card border border-card-border p-6 shadow-2xl space-y-6 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-pitch/10 rounded-full blur-3xl pointer-events-none" />

          {/* League Hero Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-800 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center text-4xl shadow-xl">
                {activeLeague.logo}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold bg-pitch text-slate-950 uppercase">
                    {activeLeague.country}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-400">{activeLeague.season}</span>
                </div>
                <h2 className="text-2xl font-black text-slate-100 mt-1">{activeLeague.name}</h2>
                <p className="text-xs text-slate-400 font-mono">Founded in {activeLeague.foundedYear} • {activeLeague.totalSeasons} Total Seasons Played</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="px-4 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-right">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Tournament Dates</span>
                <span className="text-xs font-bold text-pitch">{activeLeague.startDate} – {activeLeague.endDate}</span>
              </div>
              <div className="px-4 py-2 rounded-xl bg-slate-900/80 border border-slate-800 text-right">
                <span className="text-[10px] text-slate-400 font-mono block uppercase">Prize Purse</span>
                <span className="text-xs font-bold text-cricket-gold">{activeLeague.prizeMoney}</span>
              </div>
            </div>
          </div>

          {/* Key Historical Statistics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Defending Champion */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Trophy className="w-3.5 h-3.5 text-cricket-gold" /> Defending Champion
              </span>
              <div className="text-sm font-black text-slate-100 flex items-center gap-2">
                <span className="text-lg">{activeLeague.defendingChampionLogo}</span>
                <span>{activeLeague.defendingChampion}</span>
              </div>
            </div>

            {/* Runner-Up */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-cricket-cyan" /> Last Runner-Up
              </span>
              <div className="text-sm font-black text-slate-200">
                {activeLeague.runnerUp}
              </div>
            </div>

            {/* Most Successful Team */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-cricket-red" /> Most Titles Record
              </span>
              <div className="text-xs font-bold text-slate-100">
                {activeLeague.mostTitlesTeam}
              </div>
            </div>

            {/* Total Fixtures */}
            <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-pitch" /> Format & Scale
              </span>
              <div className="text-xs font-bold text-slate-100">
                {activeLeague.totalMatches} Matches • {activeLeague.teamsCount} Franchises ({activeLeague.format})
              </div>
            </div>
          </div>

          {/* Matches & Fixtures in this League right now */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-pitch flex items-center justify-between">
              <span>🔴 Live & Upcoming Matches in {activeLeague.shortCode}</span>
              <span className="text-[10px] text-slate-500 font-mono">{activeLeague.currentMatches.length} Matches Found</span>
            </h4>

            {activeLeague.currentMatches.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeLeague.currentMatches.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => onSelectMatch && onSelectMatch(m.id)}
                    className="p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-pitch/50 transition cursor-pointer flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between gap-3 mb-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-extrabold ${
                        m.status === "LIVE" ? "bg-cricket-red text-white animate-pulse" : "bg-slate-800 text-slate-300"
                      }`}>
                        {m.status}
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono">{m.venue}</span>
                    </div>

                    <div className="flex items-center justify-between my-2 font-mono">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{m.team1Logo}</span>
                        <span className="font-extrabold text-sm text-slate-100">{m.team1Short}</span>
                        <span className="text-xs text-pitch font-bold">{m.score1}</span>
                      </div>
                      <span className="text-slate-500 text-xs font-bold">vs</span>
                      <div className="flex items-center gap-2 text-right">
                        <span className="text-xs text-cricket-gold font-bold">{m.score2}</span>
                        <span className="font-extrabold text-sm text-slate-100">{m.team2Short}</span>
                        <span className="text-2xl">{m.team2Logo}</span>
                      </div>
                    </div>

                    <div className="text-xs font-bold text-cricket-gold pt-2 border-t border-slate-800/80">
                      {m.timeOrResult}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 rounded-xl bg-slate-900/40 text-center text-xs text-slate-400 font-mono">
                No active match playing right now for {activeLeague.name}. All scheduled matches will appear here.
              </div>
            )}
          </div>

          {/* Franchise / Squad List */}
          {activeLeague.allTeams && activeLeague.allTeams.length > 0 && (
            <div className="pt-4 border-t border-slate-800 space-y-3">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-cricket-cyan">
                🏆 Participating Franchises / Teams
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {activeLeague.allTeams.map((t) => (
                  <div key={t.id} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-center space-y-1">
                    <span className="text-2xl">{t.logo}</span>
                    <div className="text-xs font-extrabold text-slate-100">{t.shortName}</div>
                    <div className="text-[10px] text-pitch font-mono">{t.titles} Title(s)</div>
                    <div className="text-[9px] text-slate-400 font-mono">Capt: {t.captain}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
