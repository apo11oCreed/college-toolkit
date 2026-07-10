"use client";

import { useEffect, useMemo, useState } from "react";
import CollegeCard from "@/components/CollegeCard";
import { getColleges, type College } from "@/lib/api";

const TYPES = ["All", "public", "private nonprofit", "private for-profit"] as const;

export default function HomePage() {
  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("All");

  useEffect(() => {
    getColleges()
      .then(setColleges)
      .catch(() => setError("Could not load colleges. Is the backend running?"))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return colleges.filter((c) => {
      const matchesQuery = c.name.toLowerCase().includes(query.toLowerCase());
      const matchesType = typeFilter === "All" || c.type === typeFilter;
      return matchesQuery && matchesType;
    });
  }, [colleges, query, typeFilter]);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-5">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-2xl font-bold text-gray-900">College Toolkit</h1>
          <p className="mt-1 text-sm text-gray-500">Search and compare colleges</p>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-8">
        {/* Search */}
        <input
          type="search"
          placeholder="Filter by name…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm shadow-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
        />

        {/* Type filter */}
        <div className="mt-4 flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                typeFilter === t
                  ? "bg-blue-600 text-white"
                  : "bg-white border border-gray-200 text-gray-600 hover:border-blue-300"
              }`}
            >
              {t === "All" ? "All types" : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="mt-6">
          {loading && (
            <p className="text-sm text-gray-500">Loading colleges…</p>
          )}
          {error && (
            <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</p>
          )}
          {!loading && !error && filtered.length === 0 && (
            <p className="text-sm text-gray-500">No colleges match your filters.</p>
          )}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((college) => (
              <CollegeCard key={college.id} college={college} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
