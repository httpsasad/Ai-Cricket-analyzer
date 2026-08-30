"use client";

import React, { useState } from "react";
import { Users, Swords, Trophy, Flame, Award } from "lucide-react";

interface PlayerData {
  id: string;
  name: string;
  country: string;
  role: string;
  avatar: string;
  matches: number;
  runs: number;
  highestScore: string;
  average: number;
  strikeRate: number;
  fifties: number;
  hundreds: number;
  wickets: number;
  economy: number;
}

const PLAYERS_DATABASE: PlayerData[] = [
  {
    id: "babar",
    name: "Babar Azam",
    country: "Pakistan",
    role: "Top-Order Batsman",
    avatar: "🇵🇰",
    matches: 122,
    runs: 4110,
    highestScore: "122 (59)",
    average: 41.10,
    strikeRate: 129.50,
    fifties: 36,
    hundreds: 3,
    wickets: 0,
    economy: 0,
  },
  {
    id: "kohli",
    name: "Virat Kohli",
    country: "India",
    role: "Top-Order Batsman",
    avatar: "🇮🇳",
    matches: 125,
    runs: 4188,
    highestScore: "122* (61)",
    average: 48.69,
    strikeRate: 137.04,
    fifties: 38,
    hundreds: 1,
    wickets: 4,
    economy: 8.10,
  },
  {
    id: "shaheen",
    name: "Shaheen Afridi",
    country: "Pakistan",
    role: "Fast Bowler",
    avatar: "🇵🇰",
    matches: 70,
    runs: 350,
    highestScore: "33*",
    average: 14.20,
    strikeRate: 145.00,
    fifties: 0,
    hundreds: 0,
    wickets: 96,
    economy: 7.74,
  },
  {
    id: "bumrah",
    name: "Jasprit Bumrah",
    country: "India",
    role: "Fast Bowler",
    avatar: "🇮🇳",
    matches: 70,
    runs: 85,
    highestScore: "14*",
    average: 8.50,
    strikeRate: 110.00,
    fifties: 0,
    hundreds: 0,
    wickets: 89,
    economy: 6.27,
  },
];

export const PlayerComparison: React.FC = () => {
  const [player1Id, setPlayer1Id] = useState<string>("babar");
  const [player2Id, setPlayer2Id] = useState<string>("kohli");

  const p1 = PLAYERS_DATABASE.find((p) => p.id === player1Id) || PLAYERS_DATABASE[0];
  const p2 = PLAYERS_DATABASE.find((p) => p.id === player2Id) || PLAYERS_DATABASE[1];

  return (
    <div className="bg-card p-6 rounded-2xl border border-card-border shadow-xl space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-card-border pb-4">
        <div>
          <h3 className="text-lg font-extrabold text-slate-100 flex items-center gap-2">
            <Swords className="w-5 h-5 text-cricket-gold" /> Player Head-to-Head Comparison Hub
          </h3>
          <p className="text-xs text-slate-400">Compare career metrics, batting averages, and bowling economies side by side</p>
        </div>
      </div>

      {/* Player Selector Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Player 1 Selector */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Select Player 1</label>
          <select
            value={player1Id}
            onChange={(e) => setPlayer1Id(e.target.value)}
            className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-sm font-bold text-slate-100 focus:border-pitch focus:outline-none"
          >
            {PLAYERS_DATABASE.map((p) => (
              <option key={p.id} value={p.id}>
                {p.avatar} {p.name} ({p.country})
              </option>
            ))}
          </select>
        </div>

        {/* Player 2 Selector */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Select Player 2</label>
          <select
            value={player2Id}
            onChange={(e) => setPlayer2Id(e.target.value)}
            className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-sm font-bold text-slate-100 focus:border-pitch focus:outline-none"
          >
            {PLAYERS_DATABASE.map((p) => (
              <option key={p.id} value={p.id}>
                {p.avatar} {p.name} ({p.country})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Player 1 Card */}
        <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-slate-950 p-6 rounded-2xl border border-slate-800 text-center space-y-4">
          <span className="text-5xl">{p1.avatar}</span>
          <div>
            <h4 className="text-xl font-black text-slate-100">{p1.name}</h4>
            <p className="text-xs font-semibold text-pitch">{p1.role} • {p1.country}</p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-2 border-t border-slate-800">
            <div className="p-2 rounded bg-slate-900"><span className="text-slate-400 block text-[10px]">Runs</span><strong className="text-slate-100 text-base">{p1.runs}</strong></div>
            <div className="p-2 rounded bg-slate-900"><span className="text-slate-400 block text-[10px]">Average</span><strong className="text-pitch text-base">{p1.average}</strong></div>
            <div className="p-2 rounded bg-slate-900"><span className="text-slate-400 block text-[10px]">Strike Rate</span><strong className="text-cricket-gold text-base">{p1.strikeRate}</strong></div>
            <div className="p-2 rounded bg-slate-900"><span className="text-slate-400 block text-[10px]">Wickets</span><strong className="text-cricket-red text-base">{p1.wickets}</strong></div>
          </div>
        </div>

        {/* VS Badge */}
        <div className="lg:col-span-2 text-center flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-pitch via-cricket-gold to-cricket-red flex items-center justify-center text-sm font-black text-slate-950 shadow-xl animate-pulse">
            VS
          </div>
        </div>

        {/* Player 2 Card */}
        <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-slate-950 p-6 rounded-2xl border border-slate-800 text-center space-y-4">
          <span className="text-5xl">{p2.avatar}</span>
          <div>
            <h4 className="text-xl font-black text-slate-100">{p2.name}</h4>
            <p className="text-xs font-semibold text-cricket-cyan">{p2.role} • {p2.country}</p>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-2 border-t border-slate-800">
            <div className="p-2 rounded bg-slate-900"><span className="text-slate-400 block text-[10px]">Runs</span><strong className="text-slate-100 text-base">{p2.runs}</strong></div>
            <div className="p-2 rounded bg-slate-900"><span className="text-slate-400 block text-[10px]">Average</span><strong className="text-pitch text-base">{p2.average}</strong></div>
            <div className="p-2 rounded bg-slate-900"><span className="text-slate-400 block text-[10px]">Strike Rate</span><strong className="text-cricket-gold text-base">{p2.strikeRate}</strong></div>
            <div className="p-2 rounded bg-slate-900"><span className="text-slate-400 block text-[10px]">Wickets</span><strong className="text-cricket-red text-base">{p2.wickets}</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
};
