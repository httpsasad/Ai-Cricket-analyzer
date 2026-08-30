"use client";

import React from "react";
import { 
  Trophy, 
  Activity, 
  Table, 
  Users, 
  BarChart3, 
  Flame, 
  Compass,
  Swords,
  ChevronRight,
  Sparkles,
  CheckCircle2
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: "dashboard", label: "Live Dashboard", icon: Activity, badge: "LIVE" },
    { id: "field-3d", label: "3D Field & Pitch Radar", icon: Compass, badge: "NEW" },
    { id: "matches", label: "Match Center", icon: Flame },
    { id: "wagon-wheel", label: "2D/3D Wagon Wheel", icon: BarChart3 },
    { id: "comparison", label: "Player Comparison", icon: Swords },
    { id: "standings", label: "Points Table (NRR)", icon: Table },
    { id: "tournaments", label: "Tournaments Hub", icon: Trophy },
    { id: "players", label: "Player Profiles", icon: Users },
  ];

  return (
    <aside className="w-64 bg-card border-r border-card-border flex flex-col h-screen sticky top-0 z-30 shrink-0">
      {/* Brand Header */}
      <div className="p-5 border-b border-card-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pitch-dark via-pitch to-emerald-400 flex items-center justify-center shadow-lg shadow-pitch/20">
            <span className="text-xl">🏏</span>
          </div>
          <div>
            <h1 className="font-extrabold text-slate-100 tracking-tight text-lg flex items-center gap-1.5">
              CRIC<span className="text-pitch">PULSE</span>
            </h1>
            <p className="text-xs text-muted-foreground font-medium">Sports Intelligence v2.6</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 py-4 px-3 space-y-1.5 overflow-y-auto no-scrollbar">
        <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Main Navigation
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-pitch/15 text-pitch border border-pitch/30 shadow-md shadow-pitch/10"
                  : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 ${isActive ? "text-pitch" : "text-slate-400"}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-cricket-red text-white animate-pulse">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        <div className="pt-6 px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Featured Global Leagues
        </div>
        <div className="space-y-1">
          <button 
            onClick={() => setActiveTab("tournaments")} 
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs text-slate-300 hover:bg-slate-800/40 transition"
          >
            <span className="flex items-center gap-2">
              <span className="text-base">🇵🇰</span> HBL PSL 2026
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
          </button>
          <button 
            onClick={() => setActiveTab("tournaments")} 
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs text-slate-300 hover:bg-slate-800/40 transition"
          >
            <span className="flex items-center gap-2">
              <span className="text-base">🏆</span> Tata IPL 2026
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
          </button>
          <button 
            onClick={() => setActiveTab("tournaments")} 
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs text-slate-300 hover:bg-slate-800/40 transition"
          >
            <span className="flex items-center gap-2">
              <span className="text-base">🦘</span> KFC Big Bash (BBL)
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
          </button>
        </div>
      </div>

      {/* Developer Profile Badge at Sidebar Bottom */}
      <div className="p-4 border-t border-card-border bg-slate-900/50">
        <div className="p-3 rounded-xl bg-card border border-card-border space-y-1.5 shadow-md">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-pitch to-cricket-cyan flex items-center justify-center font-black text-[11px] text-slate-950">
              MA
            </div>
            <div>
              <div className="text-xs font-black text-slate-100 flex items-center gap-1">
                <span>MUHAMMAD ASAD AKRAM</span>
              </div>
              <div className="text-[10px] text-pitch font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-pitch shrink-0" />
                <span>AI & Machine Learning Engineer</span>
              </div>
            </div>
          </div>
          <div className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20 text-center">
            • Available for Hire
          </div>
        </div>
      </div>
    </aside>
  );
};
