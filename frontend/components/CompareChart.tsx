"use client";

import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  BarChart, Bar, XAxis, YAxis, Tooltip, Legend,
  ResponsiveContainer,
} from "recharts";
import type { College } from "@/lib/api";

interface Props {
  colleges: College[];
}

const COLORS = ["#3b82f6", "#f59e0b", "#10b981", "#ef4444", "#8b5cf6"];

export default function CompareChart({ colleges }: Props) {
  if (colleges.length < 2) return null;

  // --- Radar data (normalised 0–100) ---
  const maxAcceptance = Math.max(...colleges.map((c) => c.acceptance_rate ?? 0));
  const maxEnrollment = Math.max(...colleges.map((c) => c.enrollment ?? 0));
  const maxCost = Math.max(...colleges.map((c) => c.avg_cost ?? 0));

  const radarData = [
    { axis: "Acceptance" },
    { axis: "Enrollment" },
    { axis: "Avg Cost" },
  ].map((row, i) => {
    const entry: Record<string, string | number> = { axis: row.axis };
    colleges.forEach((c) => {
      if (i === 0) entry[c.name] = maxAcceptance ? ((c.acceptance_rate ?? 0) / maxAcceptance) * 100 : 0;
      if (i === 1) entry[c.name] = maxEnrollment ? ((c.enrollment ?? 0) / maxEnrollment) * 100 : 0;
      if (i === 2) entry[c.name] = maxCost ? ((c.avg_cost ?? 0) / maxCost) * 100 : 0;
    });
    return entry;
  });

  // --- Bar data (raw tuition) ---
  const barData = colleges.map((c) => ({
    name: c.name.length > 20 ? c.name.slice(0, 18) + "…" : c.name,
    "Avg Cost": c.avg_cost ?? 0,
  }));

  return (
    <div className="space-y-10">
      {/* Radar */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-gray-700">Profile Comparison (normalised)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart data={radarData}>
            <PolarGrid />
            <PolarAngleAxis dataKey="axis" tick={{ fontSize: 12 }} />
            {colleges.map((c, i) => (
              <Radar
                key={c.id}
                name={c.name}
                dataKey={c.name}
                stroke={COLORS[i % COLORS.length]}
                fill={COLORS[i % COLORS.length]}
                fillOpacity={0.15}
              />
            ))}
            <Legend wrapperStyle={{ fontSize: 12 }} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {/* Bar */}
      <div>
        <h3 className="mb-3 text-sm font-semibold text-gray-700">Average Annual Cost (USD)</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={barData} margin={{ left: 16 }}>
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis
              tickFormatter={(v) =>
                new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 0 }).format(v)
              }
              tick={{ fontSize: 11 }}
            />
            <Tooltip
              formatter={(v) =>
                typeof v === "number"
                  ? new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(v)
                  : String(v)
              }
            />
            <Bar dataKey="Avg Cost" fill={COLORS[0]} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
