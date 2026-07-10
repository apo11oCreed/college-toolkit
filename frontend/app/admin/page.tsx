"use client";

import { useEffect, useState } from "react";
import {
  getColleges, createCollege, updateCollege, deleteCollege,
  type College, type CollegeCreate,
} from "@/lib/api";
import Link from "next/link";

const PASSPHRASE = process.env.NEXT_PUBLIC_ADMIN_PASSPHRASE ?? "admin";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-gray-600">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}

const inputCls = "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100";

const EMPTY: CollegeCreate = {
  name: "", location: "", type: "public",
  enrollment: null, acceptance_rate: null, avg_cost: null, scorecard_id: null,
};

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [phrase, setPhrase] = useState("");
  const [authError, setAuthError] = useState(false);

  const [colleges, setColleges] = useState<College[]>([]);
  const [form, setForm] = useState<CollegeCreate>(EMPTY);
  const [editing, setEditing] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const load = () => getColleges().then(setColleges);

  useEffect(() => { if (authed) load(); }, [authed]);

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (phrase === PASSPHRASE) { setAuthed(true); setAuthError(false); }
    else setAuthError(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing !== null) {
        await updateCollege(editing, form);
        setMsg("College updated.");
      } else {
        await createCollege(form);
        setMsg("College created.");
      }
      setForm(EMPTY);
      setEditing(null);
      await load();
    } catch {
      setMsg("Save failed — check the backend.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (c: College) => {
    setEditing(c.id);
    setForm({ name: c.name, location: c.location ?? "", type: c.type ?? "public",
      enrollment: c.enrollment, acceptance_rate: c.acceptance_rate, avg_cost: c.avg_cost,
      scorecard_id: c.scorecard_id });
    setMsg(null);
  };

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`Delete "${name}"? This cannot be undone.`)) return;
    await deleteCollege(id);
    await load();
    setMsg(`Deleted "${name}".`);
  };

  if (!authed) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50">
        <form onSubmit={handleAuth} className="w-full max-w-xs space-y-4 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <h1 className="text-lg font-bold text-gray-900">Admin Access</h1>
          <Field label="Passphrase">
            <input type="password" value={phrase} onChange={(e) => setPhrase(e.target.value)}
              className={inputCls} autoFocus />
          </Field>
          {authError && <p className="text-xs text-red-600">Incorrect passphrase.</p>}
          <button type="submit" className="w-full rounded-lg bg-blue-600 py-2 text-sm font-medium text-white hover:bg-blue-700">
            Enter
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="mx-auto max-w-5xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-sm text-blue-600 hover:underline">← Back</Link>
            <span className="text-gray-300">/</span>
            <h1 className="text-lg font-semibold text-gray-900">Admin Panel</h1>
          </div>
          <button onClick={() => setAuthed(false)} className="text-xs text-gray-400 hover:text-gray-600">Sign out</button>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-8 space-y-10">
        {msg && (
          <p className="rounded-lg bg-blue-50 px-4 py-2 text-sm text-blue-700">{msg}</p>
        )}

        {/* College form */}
        <section>
          <h2 className="mb-4 text-base font-semibold text-gray-900">
            {editing !== null ? "Edit College" : "Add College"}
          </h2>
          <form onSubmit={handleSubmit} className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-6 sm:grid-cols-2">
            <Field label="Name *">
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} />
            </Field>
            <Field label="Location">
              <input value={form.location ?? ""} onChange={(e) => setForm({ ...form, location: e.target.value })} className={inputCls} placeholder="City, State" />
            </Field>
            <Field label="Type">
              <select value={form.type ?? "public"} onChange={(e) => setForm({ ...form, type: e.target.value })} className={inputCls}>
                <option value="public">Public</option>
                <option value="private nonprofit">Private nonprofit</option>
                <option value="private for-profit">Private for-profit</option>
              </select>
            </Field>
            <Field label="Enrollment">
              <input type="number" value={form.enrollment ?? ""} onChange={(e) => setForm({ ...form, enrollment: e.target.value ? Number(e.target.value) : null })} className={inputCls} />
            </Field>
            <Field label="Acceptance Rate (0–1)">
              <input type="number" step="0.001" min="0" max="1" value={form.acceptance_rate ?? ""} onChange={(e) => setForm({ ...form, acceptance_rate: e.target.value ? Number(e.target.value) : null })} className={inputCls} />
            </Field>
            <Field label="Avg Annual Cost (USD)">
              <input type="number" value={form.avg_cost ?? ""} onChange={(e) => setForm({ ...form, avg_cost: e.target.value ? Number(e.target.value) : null })} className={inputCls} />
            </Field>
            <div className="sm:col-span-2 flex gap-3">
              <button type="submit" disabled={saving}
                className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
                {saving ? "Saving…" : editing !== null ? "Update" : "Create"}
              </button>
              {editing !== null && (
                <button type="button" onClick={() => { setEditing(null); setForm(EMPTY); setMsg(null); }}
                  className="rounded-lg border border-gray-200 px-5 py-2 text-sm text-gray-600 hover:bg-gray-50">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        {/* College list */}
        <section>
          <h2 className="mb-4 text-base font-semibold text-gray-900">Colleges ({colleges.length})</h2>
          <div className="space-y-2">
            {colleges.map((c) => (
              <div key={c.id} className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3">
                <div>
                  <p className="text-sm font-medium text-gray-900">{c.name}</p>
                  <p className="text-xs text-gray-400">{c.location} · {c.type}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEdit(c)}
                    className="rounded-lg border border-gray-200 px-3 py-1 text-xs text-gray-600 hover:border-blue-300">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(c.id, c.name)}
                    className="rounded-lg border border-red-200 px-3 py-1 text-xs text-red-600 hover:bg-red-50">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
