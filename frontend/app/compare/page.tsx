"use client";

import { useEffect, useState } from "react";
import { getColleges, type College } from "@/lib/api";
import CompareChart from "@/components/CompareChart";
import Link from "next/link";

export default function ComparePage() {
  const [all, setAll] = useState<College[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getColleges().then(setAll).finally(() => setLoading(false));
  }, []);

  const toggle = (id: number) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const compared = all.filter((c) => selected.includes(c.id));

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="mx-auto max-w-5xl flex items-center gap-3">
          <Link href="/" className="text-sm text-blue-600 hover:underline">← Back</Link>
          <span className="text-gray-300">/</span>
          <h1 className="text-lg font-semibold text-gray-900">Compare Colleges</h1>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-8 space-y-8">
        {/* Selector */}
        <section>
          <p className="mb-3 text-sm text-gray-500">Select 2 or more colleges to compare.</p>
          {loading ? (
            <p className="text-sm text-gray-400">Loading…</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {all.map((c) => (
                <button
                  key={c.id}
                  onClick={() => toggle(c.id)}
                  className={`rounded-full px-3 py-1 text-xs font-medium border transition ${
                    selected.includes(c.id)
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white text-gray-700 border-gray-200 hover:border-blue-300"
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Stats table */}
        {compared.length >= 2 && (
          <section className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-2 pr-4 text-left text-xs font-semibold text-gray-500">Metric</th>
                  {compared.map((c) => (
                    <th key={c.id} className="py-2 px-2 text-left text-xs font-semibold text-gray-800 max-w-[140px] truncate">
                      {c.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[
                  { label: "Location", key: "location" as keyof College },
                  { label: "Type", key: "type" as keyof College },
                  { label: "Acceptance Rate", key: "acceptance_rate" as keyof College },
                  { label: "Enrollment", key: "enrollment" as keyof College },
                  { label: "Avg Cost", key: "avg_cost" as keyof College },
                ].map(({ label, key }) => (
                  <tr key={key}>
                    <td className="py-2 pr-4 text-xs text-gray-500 font-medium">{label}</td>
                    {compared.map((c) => {
                      const val = c[key];
                      let display = "N/A";
                      if (val !== null && val !== undefined) {
                        if (key === "acceptance_rate") display = `${(Number(val) * 100).toFixed(1)}%`;
                        else if (key === "avg_cost") display = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(Number(val));
                        else if (key === "enrollment") display = new Intl.NumberFormat("en-US").format(Number(val));
                        else display = String(val);
                      }
                      return <td key={c.id} className="py-2 px-2 text-xs text-gray-800">{display}</td>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {/* Charts */}
        {compared.length >= 2 && (
          <section className="rounded-2xl border border-gray-200 bg-white p-6">
            <CompareChart colleges={compared} />
          </section>
        )}
      </div>
    </main>
  );
}
