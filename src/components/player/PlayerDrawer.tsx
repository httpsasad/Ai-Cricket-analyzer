"use client";

import React from "react";
import { X, Award, Flame, Target, Activity } from "lucide-react";

interface PlayerDrawerProps {
  playerId: string | null;
  onClose: () => void;
}

export const PlayerDrawer: React.FC<PlayerDrawerProps> = ({ playerId, onClose }) => {
  if (!playerId) return null;

  // Comprehensive Player Database Lookup
  const PLAYERS_MAP: Record<string, {
    name: string;
    country: string;
    role: string;
    battingStyle: string;
    bowlingStyle: string;
    matches: number;
    runs: number;
    highestScore: string;
    average: number;
    strikeRate: number;
    fifties: number;
    hundreds: number;
    wickets: number;
  }> = {
    babar: {
      name: "Babar Azam",
      country: "Pakistan 🇵🇰",
      role: "Top-Order Batsman (Captain)",
      battingStyle: "Right-Handed Bat",
      bowlingStyle: "Right-Arm Offbreak",
      matches: 122,
      runs: 4110,
      highestScore: "122 (59)",
      average: 41.10,
      strikeRate: 129.50,
      fifties: 36,
      hundreds: 3,
      wickets: 0,
    },
    kohli: {
      name: "Virat Kohli",
      country: "India 🇮🇳",
      role: "Top-Order Batsman",
      battingStyle: "Right-Handed Bat",
      bowlingStyle: "Right-Arm Medium",
      matches: 125,
      runs: 4188,
      highestScore: "122* (61)",
      average: 48.69,
      strikeRate: 137.04,
      fifties: 38,
      hundreds: 1,
      wickets: 4,
    },
    shaheen: {
      name: "Shaheen Afridi",
      country: "Pakistan 🇵🇰",
      role: "Fast Bowler",
      battingStyle: "Left-Handed Bat",
      bowlingStyle: "Left-Arm Fast-Medium",
      matches: 70,
      runs: 350,
      highestScore: "33*",
      average: 14.20,
      strikeRate: 145.00,
      fifties: 0,
      hundreds: 0,
      wickets: 96,
    },
    bumrah: {
      name: "Jasprit Bumrah",
      country: "India 🇮🇳",
      role: "Fast Bowler",
      battingStyle: "Right-Handed Bat",
      bowlingStyle: "Right-Arm Fast",
      matches: 70,
      runs: 85,
      highestScore: "14*",
      average: 8.50,
      strikeRate: 110.00,
      fifties: 0,
      hundreds: 0,
      wickets: 89,
    },
    "p-pooran": {
      name: "Nicholas Pooran",
      country: "West Indies 🌴",
      role: "Wicketkeeper Batsman",
      battingStyle: "Left-Handed Bat",
      bowlingStyle: "Right-Arm Offbreak",
      matches: 95,
      runs: 2250,
      highestScore: "98 (45)",
      average: 29.80,
      strikeRate: 144.20,
      fifties: 15,
      hundreds: 1,
      wickets: 0,
    },
    "p-pollard": {
      name: "Kieron Pollard",
      country: "West Indies 🌴",
      role: "All-Rounder",
      battingStyle: "Right-Handed Bat",
      bowlingStyle: "Right-Arm Medium",
      matches: 101,
      runs: 1569,
      highestScore: "75* (39)",
      average: 25.30,
      strikeRate: 135.14,
      fifties: 6,
      hundreds: 0,
      wickets: 42,
    },
    p1: {
      name: "Suryakumar Yadav",
      country: "India 🇮🇳",
      role: "Batsman (360° Specialist)",
      battingStyle: "Right-Handed Bat",
      bowlingStyle: "Right-Arm Offbreak",
      matches: 78,
      runs: 2480,
      highestScore: "117 (55)",
      average: 45.92,
      strikeRate: 172.54,
      fifties: 21,
      hundreds: 4,
      wickets: 0,
    },
  };

  const player = PLAYERS_MAP[playerId || ""] || {
    name: "Hardik Pandya",
    country: "India 🇮🇳",
    role: "All-Rounder",
    battingStyle: "Right-Handed Bat",
    bowlingStyle: "Right-Arm Fast-Medium",
    matches: 102,
    runs: 1640,
    highestScore: "71* (30)",
    average: 26.45,
    strikeRate: 139.80,
    fifties: 5,
    hundreds: 0,
    wickets: 84,
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-card border border-card-border rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        {/* Header Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 border-b border-card-border relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-pitch to-cricket-blue flex items-center justify-center font-black text-2xl text-white shadow-lg">
              {player.name[0]}
            </div>
            <div>
              <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold bg-pitch text-slate-950 uppercase">
                {player.role}
              </span>
              <h3 className="text-xl font-black text-slate-100 mt-1">{player.name}</h3>
              <p className="text-xs text-slate-400 font-semibold">{player.country} • {player.battingStyle}</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
            <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-sans uppercase">Matches</span>
              <div className="text-lg font-black text-slate-100">{player.matches}</div>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-sans uppercase">Runs</span>
              <div className="text-lg font-black text-pitch">{player.runs}</div>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-sans uppercase">Strike Rate</span>
              <div className="text-lg font-black text-cricket-gold">{player.strikeRate}</div>
            </div>
            <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 font-sans uppercase">Average</span>
              <div className="text-lg font-black text-cricket-cyan">{player.average}</div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/40 border border-slate-800 space-y-2 text-xs font-mono">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Highest Score:</span>
              <span className="font-bold text-slate-100">{player.highestScore}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">50s / 100s:</span>
              <span className="font-bold text-slate-100">{player.fifties} / {player.hundreds}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Bowling Wickets:</span>
              <span className="font-bold text-cricket-red">{player.wickets}</span>
            </div>
          </div>

          {/* 360 Degree Skill Radar Spectrum */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs font-extrabold text-slate-300">
              <span className="flex items-center gap-1.5 text-pitch">
                <Target className="w-3.5 h-3.5" /> 360° Player Rating Spectrum
              </span>
              <span className="text-[10px] text-cricket-gold font-mono">POWER INDEX: 94/100</span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
              <div className="p-2 rounded bg-slate-900 border border-slate-800 flex justify-between">
                <span className="text-slate-400">Power Hitting:</span>
                <span className="font-bold text-pitch">96/100</span>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800 flex justify-between">
                <span className="text-slate-400">Boundary %:</span>
                <span className="font-bold text-cricket-gold">91/100</span>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800 flex justify-between">
                <span className="text-slate-400">Consistency:</span>
                <span className="font-bold text-cricket-cyan">88/100</span>
              </div>
              <div className="p-2 rounded bg-slate-900 border border-slate-800 flex justify-between">
                <span className="text-slate-400">Death Clutch:</span>
                <span className="font-bold text-cricket-purple">95/100</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
