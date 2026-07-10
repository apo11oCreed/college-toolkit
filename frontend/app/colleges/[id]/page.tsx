"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  getCollege, getEvents, getFaculty, getSocials,
  type College, type Event, type Faculty, type Social,
} from "@/lib/api";

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-gray-50 px-4 py-3">
      <dt className="text-xs text-gray-500">{label}</dt>
      <dd className="mt-0.5 text-sm font-semibold text-gray-900">{value}</dd>
    </div>
  );
}

export default function CollegeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const collegeId = Number(id);

  const [college, setCollege] = useState<College | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [socials, setSocials] = useState<Social[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      getCollege(collegeId),
      getEvents(collegeId),
      getFaculty(collegeId),
      getSocials(collegeId),
    ])
      .then(([c, ev, fac, soc]) => {
        setCollege(c);
        setEvents(ev);
        setFaculty(fac);
        setSocials(soc);
      })
      .catch(() => setError("Could not load college details."))
      .finally(() => setLoading(false));
  }, [collegeId]);

  if (loading) return <p className="p-8 text-sm text-gray-500">Loading…</p>;
  if (error || !college) return <p className="p-8 text-sm text-red-600">{error ?? "Not found."}</p>;

  const acceptance = college.acceptance_rate !== null
    ? `${(college.acceptance_rate * 100).toFixed(1)}%`
    : "N/A";
  const cost = college.avg_cost !== null
    ? new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(college.avg_cost)
    : "N/A";
  const enrollment = college.enrollment !== null
    ? new Intl.NumberFormat("en-US").format(college.enrollment)
    : "N/A";

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="mx-auto max-w-4xl flex items-center gap-3">
          <Link href="/" className="text-sm text-blue-600 hover:underline">← Back</Link>
          <span className="text-gray-300">/</span>
          <h1 className="text-lg font-semibold text-gray-900 truncate">{college.name}</h1>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-6 py-8 space-y-8">
        {/* Overview */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-xl font-bold text-gray-900">{college.name}</h2>
            {college.type && (
              <span className="rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700">
                {college.type}
              </span>
            )}
          </div>
          {college.location && <p className="text-sm text-gray-500 mb-4">{college.location}</p>}
          <dl className="grid grid-cols-3 gap-3">
            <Stat label="Acceptance Rate" value={acceptance} />
            <Stat label="Enrollment" value={enrollment} />
            <Stat label="Avg Annual Cost" value={cost} />
          </dl>
        </section>

        {/* Events */}
        <section>
          <h3 className="text-base font-semibold text-gray-900 mb-3">Events</h3>
          {events.length === 0 ? (
            <p className="text-sm text-gray-400">No events listed.</p>
          ) : (
            <ul className="space-y-2">
              {events.map((e) => (
                <li key={e.id} className="rounded-lg border border-gray-200 bg-white px-4 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-gray-900">{e.title}</span>
                    {e.date && <span className="text-xs text-gray-400">{e.date}</span>}
                  </div>
                  {e.type && <span className="text-xs text-gray-400">{e.type}</span>}
                  {e.url && (
                    <a href={e.url} target="_blank" rel="noopener noreferrer"
                      className="mt-1 block text-xs text-blue-600 hover:underline truncate">
                      {e.url}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Faculty */}
        <section>
          <h3 className="text-base font-semibold text-gray-900 mb-3">Faculty</h3>
          {faculty.length === 0 ? (
            <p className="text-sm text-gray-400">No faculty listed.</p>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {faculty.map((f) => (
                <li key={f.id} className="rounded-lg border border-gray-200 bg-white px-4 py-3">
                  <p className="text-sm font-medium text-gray-900">{f.name}</p>
                  {f.title && <p className="text-xs text-gray-500">{f.title}</p>}
                  {f.dept && <p className="text-xs text-gray-400">{f.dept}</p>}
                  {f.email && <p className="text-xs text-blue-600">{f.email}</p>}
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Socials */}
        {socials.length > 0 && (
          <section>
            <h3 className="text-base font-semibold text-gray-900 mb-3">Social Links</h3>
            <div className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer"
                  className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-700 hover:border-blue-300 hover:text-blue-600">
                  {s.platform}
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
