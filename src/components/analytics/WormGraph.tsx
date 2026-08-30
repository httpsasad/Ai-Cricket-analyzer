"use client";

import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";
import { OverChartPoint } from "@/lib/types/cricket";
import { TrendingUp } from "lucide-react";

interface WormGraphProps {
  data: OverChartPoint[];
  team1Name: string;
  team2Name: string;
}

export const WormGraph: React.FC<WormGraphProps> = ({ data, team1Name, team2Name }) => {
  return (
    <div className="bg-card p-5 rounded-2xl border border-card-border shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-extrabold text-slate-100 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-pitch" /> Match Momentum Worm Graph
          </h3>
          <p className="text-xs text-slate-400">Comparing run rate trajectory over by over</p>
        </div>
        <div className="flex items-center gap-4 text-xs font-bold">
          <span className="flex items-center gap-1.5 text-cricket-gold">
            <span className="w-3 h-0.5 bg-cricket-gold rounded" /> {team1Name} (1st Inn)
          </span>
          <span className="flex items-center gap-1.5 text-pitch">
            <span className="w-3 h-0.5 bg-pitch rounded" /> {team2Name} (Chasing)
          </span>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
            <XAxis dataKey="over" stroke="#64748B" fontSize={11} tickLine={false} />
            <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-2xl text-xs font-mono">
                      <p className="font-bold text-slate-200 mb-1">Over {label}</p>
                      {payload.map((entry, idx) => (
                        <p key={idx} style={{ color: entry.color }} className="font-bold">
                          {entry.name}: {entry.value} runs
                        </p>
                      ))}
                    </div>
                  );
                }
                return null;
              }}
            />
            <Line
              type="monotone"
              dataKey="innings1Runs"
              name={team1Name}
              stroke="#F59E0B"
              strokeWidth={3}
              dot={{ r: 3, fill: "#F59E0B" }}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="innings2Runs"
              name={team2Name}
              stroke="#10B981"
              strokeWidth={3}
              dot={{ r: 3, fill: "#10B981" }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
