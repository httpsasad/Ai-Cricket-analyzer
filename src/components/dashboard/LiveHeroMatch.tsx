"use client";

import React, { useState } from "react";
import { MatchDetails } from "@/lib/types/cricket";
import { Flame, ShieldAlert, Target, TrendingUp, CircleDot, Volume2, VolumeX, Sparkles, Activity } from "lucide-react";
import { soundFx } from "@/lib/audio/soundEffects";

interface LiveHeroMatchProps {
  match: MatchDetails;
  onSelectPlayer?: (playerId: string) => void;
}

export const LiveHeroMatch: React.FC<LiveHeroMatchProps> = ({ match, onSelectPlayer }) => {
  const [audioEnabled, setAudioEnabled] = useState(soundFx.enabled);
  const team1 = match.team1;
  const team2 = match.team2;
  const t1Innings = match.team1Innings;
  const t2Innings = match.team2Innings;

  const toggleAudio = () => {
    soundFx.enabled = !audioEnabled;
    setAudioEnabled(!audioEnabled);
  };

  // Dynamic Win Probability Calculation
  const calculateWinProb = () => {
    if (!match.target || !t2Innings) return { t1Prob: 50, t2Prob: 50 };
    const runsNeeded = match.target - t2Innings.runs;
    const ballsRemaining = Math.max(1, Math.round((20 - t2Innings.overs) * 6));
    const reqRR = (runsNeeded / ballsRemaining) * 6;
    const wicketsLeft = 10 - t2Innings.wickets;

    // Simple heuristic algorithm for T20 chase
    let t2Win = 50 + (wicketsLeft - 5) * 4 - (reqRR - 8.5) * 5;
    t2Win = Math.min(96, Math.max(4, Math.round(t2Win)));
    return { t1Prob: 100 - t2Win, t2Prob: t2Win };
  };

  const { t1Prob, t2Prob } = calculateWinProb();

  return (
    <div className="relative rounded-2xl bg-gradient-to-b from-card via-[#0F172A] to-card border border-card-border p-6 overflow-hidden shadow-2xl">
      {/* Background Subtle Stadium Glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-pitch/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-cricket-blue/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Info Banner */}
      <div className="flex items-center justify-between gap-4 pb-4 border-b border-card-border/60">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-full bg-cricket-red/20 text-cricket-red border border-cricket-red/30 text-xs font-extrabold flex items-center gap-1.5 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-cricket-red" />
            {match.status}
          </span>
          <span className="px-2.5 py-0.5 rounded-lg bg-pitch/20 text-pitch border border-pitch/40 text-[11px] font-bold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-pitch animate-ping" />
            <span>📡 CricAPI Live Feed</span>
          </span>
          <span className="text-xs font-semibold text-slate-300">{match.tournament}</span>
          <span className="text-xs text-slate-500">•</span>
          <span className="text-xs text-slate-400 font-mono">{match.venue}</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={toggleAudio}
            className={`px-3 py-1 rounded-xl text-xs font-bold border flex items-center gap-1.5 transition ${
              audioEnabled
                ? "bg-pitch/20 border-pitch/40 text-pitch"
                : "bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300"
            }`}
            title="Toggle Live Match Sound Effects (Web Audio Synth)"
          >
            {audioEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            <span>{audioEnabled ? "Sound On" : "Muted"}</span>
          </button>
          <div className="text-xs font-bold text-cricket-gold flex items-center gap-1">
            <Flame className="w-4 h-4 fill-cricket-gold" /> {match.format} MATCH
          </div>
        </div>
      </div>

      {/* Teams & Main Score Display */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center my-6">
        {/* Team 1 (Batting Innings 1) */}
        <div className="md:col-span-5 flex items-center justify-between bg-slate-900/60 p-4 rounded-xl border border-slate-800/80">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{team1.logo}</span>
            <div>
              <h3 className="font-extrabold text-slate-100 text-lg">{team1.name}</h3>
              <p className="text-xs text-slate-400 font-medium">{t1Innings.overs} overs (Innings 1)</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-slate-100 tracking-tight">
              {t1Innings.runs}<span className="text-slate-400 text-lg">/{t1Innings.wickets}</span>
            </div>
            <div className="text-[11px] font-mono text-slate-400">RR: {(t1Innings.runs / (t1Innings.overs || 1)).toFixed(2)}</div>
          </div>
        </div>

        {/* VS / Target Center Info */}
        <div className="md:col-span-2 text-center flex flex-col items-center justify-center">
          <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-black text-slate-400 mb-1">
            VS
          </div>
          {match.target && (
            <div className="text-center">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Target</span>
              <div className="text-xs font-black text-cricket-gold font-mono">{match.target} Runs</div>
            </div>
          )}
        </div>

        {/* Team 2 (Chasing Innings 2) */}
        <div className="md:col-span-5 flex items-center justify-between bg-pitch/10 p-4 rounded-xl border border-pitch/30">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{team2.logo}</span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-slate-100 text-lg">{team2.name}</h3>
                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-pitch text-slate-950 uppercase">Batting</span>
              </div>
              <p className="text-xs text-slate-300 font-medium">{t2Innings?.overs || 0} / 20 overs</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-pitch tracking-tight">
              {t2Innings?.runs || 0}<span className="text-emerald-300 text-lg">/{t2Innings?.wickets || 0}</span>
            </div>
            <div className="text-[11px] font-mono text-emerald-400">CRR: {match.currentRunRate}</div>
          </div>
        </div>
      </div>

      {/* Live Equation Bar */}
      {match.target && t2Innings && (
        <div className="space-y-3 mb-6">
          <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <Target className="w-4 h-4 text-cricket-gold" />
              <span className="text-slate-300">
                Need <strong className="text-cricket-gold font-bold">{match.target - t2Innings.runs} runs</strong> in{" "}
                <strong className="text-slate-100 font-bold">{Math.round((20 - t2Innings.overs) * 6)} balls</strong>
              </span>
            </div>
            <div className="flex items-center gap-4 text-slate-400 font-mono">
              <span>Req. RR: <strong className="text-cricket-red font-bold">{match.requiredRunRate}</strong></span>
              <span>Curr. RR: <strong className="text-pitch font-bold">{match.currentRunRate}</strong></span>
            </div>
          </div>

          {/* Dynamic AI Win Probability Bar */}
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono font-extrabold">
              <span className="flex items-center gap-1.5 text-slate-200">
                <span>{team1.logo}</span> {team1.name} Win: <strong className="text-cricket-blue">{t1Prob}%</strong>
              </span>
              <span className="text-[10px] text-cricket-gold font-sans font-bold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 animate-spin" /> Live AI Probability Engine
              </span>
              <span className="flex items-center gap-1.5 text-pitch">
                <strong className="text-pitch">{t2Prob}%</strong> {team2.name} <span>{team2.logo}</span>
              </span>
            </div>

            {/* Split Progress Bar */}
            <div className="w-full h-2.5 rounded-full bg-slate-900 overflow-hidden flex border border-slate-800">
              <div
                style={{ width: `${t1Prob}%` }}
                className="h-full bg-gradient-to-r from-blue-600 to-blue-400 transition-all duration-500"
              />
              <div
                style={{ width: `${t2Prob}%` }}
                className="h-full bg-gradient-to-r from-emerald-400 to-pitch transition-all duration-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* Active Batsmen & Bowler Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-4 border-t border-card-border/60">
        {/* Batsmen Table */}
        <div className="lg:col-span-7 bg-card p-4 rounded-xl border border-card-border">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center justify-between">
            <span>Current Batsmen</span>
            <span className="text-[10px] text-slate-500 font-mono">SR = Strike Rate</span>
          </div>
          <div className="space-y-2">
            {match.batsmen.map((bat) => (
              <div
                key={bat.id}
                onClick={() => onSelectPlayer && onSelectPlayer(bat.id)}
                className={`flex items-center justify-between p-2.5 rounded-lg border transition cursor-pointer ${
                  bat.isOnStrike
                    ? "bg-pitch/10 border-pitch/40 text-slate-100"
                    : "bg-slate-900/40 border-slate-800 text-slate-300 hover:bg-slate-800/60"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${bat.isOnStrike ? "bg-pitch animate-pulse" : "bg-transparent"}`} />
                  <span className="font-bold text-sm">
                    {bat.name} {bat.isOnStrike && <span className="text-pitch text-xs">*</span>}
                  </span>
                </div>
                <div className="flex items-center gap-4 font-mono text-xs">
                  <span><strong className="text-slate-100 text-sm">{bat.runs}</strong> ({bat.balls})</span>
                  <span className="text-slate-400">4s: {bat.fours}</span>
                  <span className="text-slate-400">6s: {bat.sixes}</span>
                  <span className="text-pitch font-bold">{bat.strikeRate.toFixed(1)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bowler Card & Recent Ball Trail */}
        <div className="lg:col-span-5 bg-card p-4 rounded-xl border border-card-border flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center justify-between">
              <span>Current Bowler</span>
              <span className="text-[10px] text-slate-500 font-mono">O - M - R - W</span>
            </div>
            <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/40 border border-slate-800">
              <span className="font-bold text-sm text-slate-100">{match.bowler.name}</span>
              <div className="font-mono text-xs text-slate-300">
                <span className="text-slate-100 font-bold">{match.bowler.overs}</span> - {match.bowler.maidens} - {match.bowler.runs} -{" "}
                <strong className="text-cricket-red">{match.bowler.wickets}</strong>
                <span className="ml-2 text-slate-400">Eco: {match.bowler.economy}</span>
              </div>
            </div>
          </div>

          {/* Recent Balls */}
          <div className="mt-4 pt-3 border-t border-slate-800">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">
              Recent Over Trail
            </div>
            <div className="flex items-center gap-2">
              {match.recentBalls.map((ball, idx) => (
                <div
                  key={idx}
                  className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black font-mono shadow ${
                    ball === "W"
                      ? "bg-cricket-red text-white shadow-cricket-red/30 animate-bounce"
                      : ball === "6"
                      ? "bg-cricket-gold text-slate-950 shadow-cricket-gold/30"
                      : ball === "4"
                      ? "bg-pitch text-slate-950 shadow-pitch/30"
                      : "bg-slate-800 text-slate-200 border border-slate-700"
                  }`}
                >
                  {ball}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
