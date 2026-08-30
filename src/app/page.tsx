"use client";

import React, { useState, useEffect } from "react";
import { ThemeProvider } from "@/lib/theme/themeContext";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { LiveHeroMatch } from "@/components/dashboard/LiveHeroMatch";
import { WormGraph } from "@/components/analytics/WormGraph";
import { ManhattanChart } from "@/components/analytics/ManhattanChart";
import { WagonWheel } from "@/components/analytics/WagonWheel";
import { PitchMap } from "@/components/analytics/PitchMap";
import { ScorecardView } from "@/components/dashboard/ScorecardView";
import { BallByBallFeed } from "@/components/dashboard/BallByBallFeed";
import { PointsTable } from "@/components/standings/PointsTable";
import { TournamentHub } from "@/components/tournaments/TournamentHub";
import { PlayerComparison } from "@/components/player/PlayerComparison";
import { PlayerDrawer } from "@/components/player/PlayerDrawer";
import { CricApiModal } from "@/components/settings/CricApiModal";
import { Field3DPitch } from "@/components/analytics/Field3DPitch";

import { MatchFormat, MatchDetails, PointsTableRow, Tournament } from "@/lib/types/cricket";
import { CricketService } from "@/lib/api/cricketService";
import { Activity, BarChart3, FileText, MessageSquare, Compass, Swords, Play, Pause, Trophy, Users } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [selectedFormat, setSelectedFormat] = useState<MatchFormat | "ALL">("ALL");
  const [selectedMatchTab, setSelectedMatchTab] = useState<"OVERVIEW" | "FIELD_3D" | "WAGON_WHEEL" | "PITCH_MAP" | "SCORECARD" | "COMMENTARY">("OVERVIEW");

  const [allMatches, setAllMatches] = useState<MatchDetails[]>([]);
  const [selectedMatchId, setSelectedMatchId] = useState<string>("");
  const [liveMatch, setLiveMatch] = useState<MatchDetails | null>(null);
  const [pointsTable, setPointsTable] = useState<PointsTableRow[]>([]);
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const [isApiModalOpen, setIsApiModalOpen] = useState<boolean>(false);

  // Initial Data Fetch
  useEffect(() => {
    async function loadData() {
      const matches = await CricketService.getLiveMatches();
      const standings = await CricketService.getPointsTable();
      const tourns = await CricketService.getTournaments();

      setAllMatches(matches);
      if (matches.length > 0) {
        setSelectedMatchId(matches[0].id);
        setLiveMatch(matches[0]);
      }
      setPointsTable(standings);
      setTournaments(tourns);
    }
    loadData();
  }, []);

  const handleSelectMatch = (matchId: string) => {
    setSelectedMatchId(matchId);
    const found = allMatches.find((m) => m.id === matchId);
    if (found) {
      setLiveMatch(found);
      setActiveTab("dashboard");
    }
  };

  // Ball-by-ball simulation ticker interval
  useEffect(() => {
    if (!isSimulating || !liveMatch || liveMatch.status !== "LIVE") return;

    const timer = setInterval(() => {
      setLiveMatch((prev) => (prev ? CricketService.simulateNextBall(prev) : null));
    }, 4500);

    return () => clearInterval(timer);
  }, [isSimulating, liveMatch]);

  const handleRefresh = async () => {
    const matches = await CricketService.getLiveMatches();
    setAllMatches(matches);
    if (matches.length > 0) {
      const found = matches.find((m) => m.id === selectedMatchId) || matches[0];
      setLiveMatch(found);
    }
  };

  if (!liveMatch) {
    return (
      <div className="h-screen bg-background flex items-center justify-center text-slate-400">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded-full border-2 border-pitch border-t-transparent animate-spin" />
          <span className="font-mono text-sm">Fetching Live Cricket Intelligence Center...</span>
        </div>
      </div>
    );
  }

  return (
    <ThemeProvider>
      <div className="flex min-h-screen bg-background text-slate-100 antialiased">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <Header
            selectedFormat={selectedFormat}
            setSelectedFormat={setSelectedFormat}
            onRefresh={handleRefresh}
            onOpenApiModal={() => setIsApiModalOpen(true)}
          />

          <main className="flex-1 p-6 max-w-7xl w-full mx-auto space-y-6">
            {/* Real Match Selector Bar */}
            <div className="p-4 rounded-2xl bg-card border border-card-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-cricket-gold" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-300">
                  Select Active Match:
                </span>
              </div>
              <select
                value={selectedMatchId}
                onChange={(e) => handleSelectMatch(e.target.value)}
                className="bg-slate-900 border border-slate-700 text-xs font-bold text-slate-100 p-2.5 rounded-xl focus:border-pitch focus:outline-none cursor-pointer"
              >
                {allMatches.map((m) => (
                  <option key={m.id} value={m.id} className="bg-slate-900 text-slate-100 font-sans">
                    {m.status === "LIVE" ? "🔴 [LIVE]" : "🏆 [MATCH]"} {m.title} ({m.team1.shortName} vs {m.team2.shortName})
                  </option>
                ))}
              </select>
            </div>

            {/* Main Dashboard & Match Center View */}
            {(activeTab === "dashboard" || activeTab === "matches") && (
              <>
                {/* Live Match Hero Banner */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-black text-slate-100 flex items-center gap-2 tracking-tight">
                      <Activity className="w-5 h-5 text-pitch animate-pulse" /> MATCH CENTER
                    </h2>
                    {liveMatch.status === "LIVE" && (
                      <button
                        onClick={() => setIsSimulating(!isSimulating)}
                        className="px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono font-bold text-slate-300 hover:text-pitch flex items-center gap-2 transition"
                      >
                        {isSimulating ? (
                          <>
                            <Pause className="w-3.5 h-3.5 text-cricket-red" /> Pause Live Sim
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 text-pitch" /> Resume Live Sim
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <LiveHeroMatch
                    match={liveMatch}
                    onSelectPlayer={(id) => setSelectedPlayerId(id)}
                  />
                </div>

                {/* Sub-Tabs Navigation */}
                <div className="flex items-center gap-2 border-b border-card-border pb-3 overflow-x-auto no-scrollbar">
                  <button
                    onClick={() => setSelectedMatchTab("OVERVIEW")}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition whitespace-nowrap ${
                      selectedMatchTab === "OVERVIEW"
                        ? "bg-pitch text-slate-950 shadow-md shadow-pitch/10"
                        : "bg-card border border-card-border text-slate-400 hover:text-slate-100"
                    }`}
                  >
                    <BarChart3 className="w-4 h-4" /> Momentum & Worm Graphs
                  </button>
                  <button
                    onClick={() => setSelectedMatchTab("FIELD_3D")}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition whitespace-nowrap ${
                      selectedMatchTab === "FIELD_3D"
                        ? "bg-pitch text-slate-950 shadow-md shadow-pitch/10"
                        : "bg-card border border-card-border text-slate-400 hover:text-slate-100"
                    }`}
                  >
                    <Compass className="w-4 h-4 text-cricket-gold" /> 3D Field Radar
                  </button>
                  <button
                    onClick={() => setSelectedMatchTab("WAGON_WHEEL")}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition whitespace-nowrap ${
                      selectedMatchTab === "WAGON_WHEEL"
                        ? "bg-pitch text-slate-950 shadow-md shadow-pitch/10"
                        : "bg-card border border-card-border text-slate-400 hover:text-slate-100"
                    }`}
                  >
                    <BarChart3 className="w-4 h-4 text-cricket-gold" /> 2D/3D Wagon Wheel
                  </button>
                  <button
                    onClick={() => setSelectedMatchTab("PITCH_MAP")}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition whitespace-nowrap ${
                      selectedMatchTab === "PITCH_MAP"
                        ? "bg-pitch text-slate-950 shadow-md shadow-pitch/10"
                        : "bg-card border border-card-border text-slate-400 hover:text-slate-100"
                    }`}
                  >
                    <Activity className="w-4 h-4 text-cricket-cyan" /> Pitch Length Map
                  </button>
                  <button
                    onClick={() => setSelectedMatchTab("SCORECARD")}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition whitespace-nowrap ${
                      selectedMatchTab === "SCORECARD"
                        ? "bg-pitch text-slate-950 shadow-md shadow-pitch/10"
                        : "bg-card border border-card-border text-slate-400 hover:text-slate-100"
                    }`}
                  >
                    <FileText className="w-4 h-4" /> Full Scorecard
                  </button>
                  <button
                    onClick={() => setSelectedMatchTab("COMMENTARY")}
                    className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-2 transition whitespace-nowrap ${
                      selectedMatchTab === "COMMENTARY"
                        ? "bg-pitch text-slate-950 shadow-md shadow-pitch/10"
                        : "bg-card border border-card-border text-slate-400 hover:text-slate-100"
                    }`}
                  >
                    <MessageSquare className="w-4 h-4" /> Ball-by-Ball Feed
                  </button>
                </div>

                {/* Sub-Tab View Content */}
                {selectedMatchTab === "OVERVIEW" && (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <WormGraph
                      data={liveMatch.wormData}
                      team1Name={liveMatch.team1.shortName}
                      team2Name={liveMatch.team2.shortName}
                    />
                    <ManhattanChart data={liveMatch.manhattanData} />
                  </div>
                )}

                {selectedMatchTab === "FIELD_3D" && <Field3DPitch />}

                {selectedMatchTab === "WAGON_WHEEL" && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-7">
                      <WagonWheel shots={liveMatch.shotsData} batsmanName={liveMatch.batsmen[0]?.name || "Babar Azam"} />
                    </div>
                    <div className="lg:col-span-5">
                      <PitchMap pitchSpots={liveMatch.pitchData} bowlerName={liveMatch.bowler.name} />
                    </div>
                  </div>
                )}

                {selectedMatchTab === "PITCH_MAP" && (
                  <PitchMap pitchSpots={liveMatch.pitchData} bowlerName={liveMatch.bowler.name} />
                )}

                {selectedMatchTab === "SCORECARD" && (
                  <ScorecardView
                    match={liveMatch}
                    onSelectPlayer={(id) => setSelectedPlayerId(id)}
                  />
                )}

                {selectedMatchTab === "COMMENTARY" && (
                  <BallByBallFeed commentary={liveMatch.commentary} />
                )}
              </>
            )}

            {/* Standalone 3D Field Placement Tab */}
            {activeTab === "field-3d" && <Field3DPitch />}

            {/* Wagon Wheel Tab */}
            {activeTab === "wagon-wheel" && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7">
                  <WagonWheel shots={liveMatch.shotsData} batsmanName={liveMatch.batsmen[0]?.name || "Babar Azam"} />
                </div>
                <div className="lg:col-span-5">
                  <PitchMap pitchSpots={liveMatch.pitchData} bowlerName={liveMatch.bowler.name} />
                </div>
              </div>
            )}

            {/* Comparison Tab */}
            {activeTab === "comparison" && <PlayerComparison />}

            {/* Standings View */}
            {activeTab === "standings" && <PointsTable rows={pointsTable} />}

            {/* Tournaments View */}
            {activeTab === "tournaments" && (
              <TournamentHub
                tournaments={tournaments}
                onSelectMatch={handleSelectMatch}
              />
            )}

            {/* Player Profiles Tab */}
            {activeTab === "players" && (
              <div className="bg-card p-6 rounded-2xl border border-card-border text-center py-12 space-y-4">
                <h3 className="text-lg font-black text-slate-100">Player Profiles & Career Stats Hub</h3>
                <p className="text-xs text-slate-400">Click on Babar Azam or Virat Kohli to view detailed career stats and 360 radar.</p>
                <div className="flex justify-center gap-3">
                  <button
                    onClick={() => setSelectedPlayerId("babar")}
                    className="px-4 py-2 rounded-xl bg-pitch text-slate-950 font-bold text-xs shadow-lg hover:brightness-110 transition"
                  >
                    View Babar Azam Profile
                  </button>
                  <button
                    onClick={() => setSelectedPlayerId("kohli")}
                    className="px-4 py-2 rounded-xl bg-cricket-gold text-slate-950 font-bold text-xs shadow-lg hover:brightness-110 transition"
                  >
                    View Virat Kohli Profile
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>

        {/* Player Stats Drawer */}
        <PlayerDrawer
          playerId={selectedPlayerId}
          onClose={() => setSelectedPlayerId(null)}
        />

        {/* CricAPI Key Modal */}
        <CricApiModal
          isOpen={isApiModalOpen}
          onClose={() => setIsApiModalOpen(false)}
        />
      </div>
    </ThemeProvider>
  );
}
