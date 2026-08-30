"use client";

import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";
import { ManhattanPoint } from "@/lib/types/cricket";
import { BarChart2 } from "lucide-react";

interface ManhattanChartProps {
  data: ManhattanPoint[];
}

export const ManhattanChart: React.FC<ManhattanChartProps> = ({ data }) => {
  return (
    <div className="bg-card p-5 rounded-2xl border border-card-border shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-extrabold text-slate-100 flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-cricket-cyan" /> Manhattan Over Analysis
          </h3>
          <p className="text-xs text-slate-400">Runs scored per individual over in current innings</p>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
            <XAxis dataKey="over" stroke="#64748B" fontSize={11} tickLine={false} />
            <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  const item = payload[0].payload as ManhattanPoint;
                  return (
                    <div className="bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-2xl text-xs font-mono">
                      <p className="font-bold text-slate-200">Over {label}</p>
                      <p className="text-pitch font-bold">{item.runs} Runs Scored</p>
                      {item.wickets > 0 && (
                        <p className="text-cricket-red font-bold">⚠️ {item.wickets} Wicket(s) Fell</p>
                      )}
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="runs" radius={[4, 4, 0, 0]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.wickets > 0 ? "#EF4444" : entry.runs >= 12 ? "#F59E0B" : "#10B981"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
