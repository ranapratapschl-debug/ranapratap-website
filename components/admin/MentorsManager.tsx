"use client";

/* eslint-disable @next/next/no-img-element -- admin previews of pasted links */
import { useEffect, useState } from "react";
import { Plus, Trash2, ArrowUp, ArrowDown, AlertCircle, CheckCircle, Loader2, ImageOff } from "lucide-react";

interface Mentor {
  id: string;
  role: string;
  name: string;
  title: string;
  quote: string;
  image: string | null;
}

const MAX = 12;
const blank = (): Mentor => ({
  id: `m${Date.now().toString(36)}`,
  role: "",
  name: "",
  title: "",
  quote: "",
  image: null,
});

export default function MentorsManager({ token }: { token: string }) {
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "error"; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/mentors", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { mentors: [] }))
      .then((d) => setMentors(d.mentors ?? []))
      .finally(() => setLoading(false));
  }, []);

  const change = (list: Mentor[]) => {
    setMentors(list);
    setDirty(true);
    setMessage(null);
  };
  const update = (i: number, patch: Partial<Mentor>) =>
    change(mentors.map((m, j) => (j === i ? { ...m, ...patch } : m)));
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= mentors.length) return;
    const copy = [...mentors];
    [copy[i], copy[j]] = [copy[j], copy[i]];
    change(copy);
  };
  const remove = (i: number) => {
    if (!confirm(`Remove ${mentors[i].name || "this mentor"}?`)) return;
    change(mentors.filter((_, j) => j !== i));
  };

  const save = async () => {
    const missing = mentors.findIndex((m) => !m.name.trim());
    if (missing >= 0) {
      setMessage({ type: "error", text: `Mentor ${missing + 1} needs a name.` });
      return;
    }
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/mentors", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "x-admin-token": token },
        body: JSON.stringify({ mentors }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || `Save failed (${res.status}).`);
      setMentors(body.mentors);
      setDirty(false);
      setMessage({ type: "ok", text: "Mentors saved. Refresh the homepage to see the changes." });
    } catch (e) {
      setMessage({ type: "error", text: e instanceof Error ? e.message : String(e) });
    } finally {
      setSaving(false);
    }
  };

  const field = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#E99A35]";

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
        <div>
          <h1 className="text-[#142B4A] font-bold text-2xl">From Mentor Desk</h1>
          <p className="text-gray-500 text-sm mt-1 max-w-2xl">
            Edit the leadership cards on the homepage. For a photo, paste a direct image link
            (right-click the photo and choose &quot;Copy image address&quot;). It is downloaded and
            stored when you save, so it keeps working even if the original is removed.
          </p>
        </div>
        <button
          type="button"
          onClick={save}
          disabled={saving || !dirty}
          className="flex items-center gap-2 bg-[#E99A35] text-white font-semibold text-sm rounded-lg px-5 py-2.5 disabled:opacity-50"
        >
          {saving && <Loader2 className="w-4 h-4 animate-spin" />}
          {saving ? "Saving…" : dirty ? "Save changes" : "Saved"}
        </button>
      </div>

      {message && (
        <div
          className={`flex items-start gap-2 rounded-lg p-3 mb-5 text-sm ${
            message.type === "error"
              ? "bg-red-50 border border-red-200 text-red-700"
              : "bg-green-50 border border-green-200 text-green-700"
          }`}
        >
          {message.type === "error" ? <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" /> : <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" />}
          {message.text}
        </div>
      )}

      {loading ? (
        <p className="text-gray-400 text-sm">Loading…</p>
      ) : (
        <div className="space-y-4">
          {mentors.map((m, i) => (
            <div key={m.id} className="bg-white rounded-xl border border-gray-100 p-4 sm:p-5 flex flex-col sm:flex-row gap-5">
              {/* Photo preview */}
              <div className="shrink-0 w-full sm:w-36">
                <div className="w-full sm:w-36 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center" style={{ aspectRatio: "4 / 3.4" }}>
                  {m.image ? (
                    <img src={m.image} alt={m.name} className="w-full h-full object-cover" style={{ objectPosition: "center 20%" }} />
                  ) : (
                    <ImageOff className="w-8 h-8 text-gray-300" />
                  )}
                </div>
              </div>

              {/* Fields */}
              <div className="flex-1 min-w-0 space-y-3">
                <div className="grid sm:grid-cols-3 gap-3">
                  <label className="block sm:col-span-1">
                    <span className="block text-xs font-semibold text-gray-500 mb-1">Name *</span>
                    <input value={m.name} maxLength={100} onChange={(e) => update(i, { name: e.target.value })}
                      placeholder="Mr. Bhanu Pratap Singh" className={field} />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-semibold text-gray-500 mb-1">Title (under name)</span>
                    <input value={m.title} maxLength={80} onChange={(e) => update(i, { title: e.target.value })}
                      placeholder="Chairman" className={field} />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-semibold text-gray-500 mb-1">Label (on photo)</span>
                    <input value={m.role} maxLength={40} onChange={(e) => update(i, { role: e.target.value })}
                      placeholder="Chairman" className={field} />
                  </label>
                </div>
                <label className="block">
                  <span className="block text-xs font-semibold text-gray-500 mb-1">Message / quote</span>
                  <textarea rows={2} maxLength={600} value={m.quote} onChange={(e) => update(i, { quote: e.target.value })}
                    placeholder="Education is the most powerful weapon…" className={`${field} resize-y`} />
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <label className="block flex-1">
                    <span className="block text-xs font-semibold text-gray-500 mb-1">Photo link</span>
                    <input type="url" value={m.image ?? ""} onChange={(e) => update(i, { image: e.target.value.trim() || null })}
                      placeholder="https://example.com/photo.jpg" className={field} />
                  </label>
                  {m.image && (
                    <button type="button" onClick={() => update(i, { image: null })}
                      className="sm:self-end text-xs font-semibold text-red-500 px-3 py-2">
                      Remove photo
                    </button>
                  )}
                </div>
              </div>

              {/* Order + delete */}
              <div className="flex sm:flex-col gap-1 shrink-0 justify-end">
                <button type="button" onClick={() => move(i, -1)} disabled={i === 0}
                  aria-label="Move up" className="p-2 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-[#142B4A] disabled:opacity-30">
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => move(i, 1)} disabled={i === mentors.length - 1}
                  aria-label="Move down" className="p-2 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-[#142B4A] disabled:opacity-30">
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => remove(i)}
                  aria-label="Remove mentor" className="p-2 rounded-lg text-red-500 hover:bg-red-50">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={() => change([...mentors, blank()])}
            disabled={mentors.length >= MAX}
            className="flex items-center gap-1.5 text-[#142B4A] text-sm font-semibold disabled:opacity-40"
          >
            <Plus className="w-4 h-4" /> Add mentor
            <span className="text-gray-400 font-normal text-xs">({mentors.length}/{MAX})</span>
          </button>
        </div>
      )}
    </div>
  );
}
