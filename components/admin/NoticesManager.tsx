"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, Pin, AlertCircle, CheckCircle, Loader2, Pencil, X } from "lucide-react";
import { NOTICE_CATEGORIES } from "@/lib/data";
import type { PublicNotice as Notice } from "@/lib/useNotices";

const CATEGORIES = NOTICE_CATEGORIES.filter((c) => c.value !== "all");
const today = () => new Date().toISOString().slice(0, 10);
const blank = (): Notice => ({
  id: `n${Date.now().toString(36)}`,
  title: "",
  category: "academic",
  date: today(),
  description: "",
  pinned: false,
  attachmentUrl: null,
});

export default function NoticesManager({ token }: { token: string }) {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState<Notice | null>(null);
  const [message, setMessage] = useState<{ type: "ok" | "error"; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/notices", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { notices: [] }))
      .then((d) => setNotices(d.notices ?? []))
      .finally(() => setLoading(false));
  }, []);

  /** Save the whole list to the server. */
  const persist = async (list: Notice[], okText: string) => {
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch("/api/notices", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "x-admin-token": token },
        body: JSON.stringify({ notices: list }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || `Save failed (${res.status}).`);
      setNotices(body.notices);
      setMessage({ type: "ok", text: okText });
      return true;
    } catch (e) {
      setMessage({ type: "error", text: e instanceof Error ? e.message : String(e) });
      return false;
    } finally {
      setSaving(false);
    }
  };

  const saveEditing = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title.trim()) return;
    const exists = notices.some((n) => n.id === editing.id);
    const list = exists ? notices.map((n) => (n.id === editing.id ? editing : n)) : [editing, ...notices];
    if (await persist(list, exists ? "Notice updated." : "Notice published.")) setEditing(null);
  };

  const remove = (n: Notice) => {
    if (!confirm(`Delete the notice "${n.title}"?`)) return;
    persist(notices.filter((x) => x.id !== n.id), "Notice deleted.");
  };

  const togglePin = (n: Notice) =>
    persist(
      notices.map((x) => (x.id === n.id ? { ...x, pinned: !x.pinned } : x)),
      n.pinned ? "Notice unpinned." : "Notice pinned to the top."
    );

  const field = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#E99A35]";

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
        <div>
          <h1 className="text-[#142B4A] font-bold text-2xl">Notices</h1>
          <p className="text-gray-500 text-sm mt-1">
            Shown in &quot;Announcements &amp; Updates&quot; on the homepage (latest 5) and on the
            Notice Board page. Pinned notices always appear first.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setEditing(blank())}
          disabled={saving}
          className="flex items-center gap-1.5 bg-[#E99A35] text-white font-semibold text-sm rounded-lg px-4 py-2.5 disabled:opacity-50"
        >
          <Plus className="w-4 h-4" /> New notice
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

      {/* Editor */}
      {editing && (
        <form onSubmit={saveEditing} className="bg-white rounded-xl border-2 border-[#E99A35]/40 p-5 mb-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-[#142B4A]">
              {notices.some((n) => n.id === editing.id) ? "Edit notice" : "New notice"}
            </h2>
            <button type="button" onClick={() => setEditing(null)} aria-label="Close" className="text-gray-400 hover:text-gray-600">
              <X className="w-5 h-5" />
            </button>
          </div>

          <label className="block">
            <span className="block text-xs font-semibold text-gray-500 mb-1">Title *</span>
            <input required maxLength={150} value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              placeholder="e.g. School closed on 15 August" className={field} />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-xs font-semibold text-gray-500 mb-1">Category</span>
              <select value={editing.category} onChange={(e) => setEditing({ ...editing, category: e.target.value })} className={field}>
                {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="block text-xs font-semibold text-gray-500 mb-1">Date</span>
              <input type="date" required value={editing.date}
                onChange={(e) => setEditing({ ...editing, date: e.target.value })} className={field} />
            </label>
          </div>

          <label className="block">
            <span className="block text-xs font-semibold text-gray-500 mb-1">Details</span>
            <textarea rows={4} maxLength={1000} value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              placeholder="Full notice text" className={`${field} resize-y`} />
          </label>

          <label className="block">
            <span className="block text-xs font-semibold text-gray-500 mb-1">Attachment link (optional)</span>
            <input type="url" value={editing.attachmentUrl ?? ""}
              onChange={(e) => setEditing({ ...editing, attachmentUrl: e.target.value || null })}
              placeholder="https://drive.google.com/… (PDF or document link)" className={field} />
          </label>

          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input type="checkbox" checked={editing.pinned}
              onChange={(e) => setEditing({ ...editing, pinned: e.target.checked })}
              className="w-4 h-4 accent-[#E99A35]" />
            Pin to the top (important notice)
          </label>

          <div className="flex gap-3 justify-end">
            <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 text-sm font-semibold text-gray-600">Cancel</button>
            <button type="submit" disabled={saving || !editing.title.trim()}
              className="flex items-center gap-2 bg-[#142B4A] text-white font-semibold text-sm rounded-lg px-5 py-2 disabled:opacity-50">
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              {saving ? "Saving…" : "Save notice"}
            </button>
          </div>
        </form>
      )}

      {/* List */}
      {loading ? (
        <p className="text-gray-400 text-sm">Loading…</p>
      ) : notices.length === 0 ? (
        <div className="bg-white rounded-xl p-6 sm:p-10 text-center border border-gray-100 text-gray-400 text-sm">
          No notices. The homepage section is hidden until you add one.
        </div>
      ) : (
        <div className="space-y-2">
          {notices.map((n) => (
            <div key={n.id} className="bg-white rounded-xl border border-gray-100 p-4 flex flex-wrap sm:flex-nowrap items-start gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  {n.pinned && <span className="notice-pinned">Pinned</span>}
                  <span className="text-xs text-gray-500 capitalize">{n.category}</span>
                  <span className="text-xs text-gray-400">· {new Date(n.date + "T00:00:00").toLocaleDateString("en-IN")}</span>
                  {n.attachmentUrl && <span className="text-xs text-[#E99A35]">· attachment</span>}
                </div>
                <div className="font-semibold text-[#142B4A] text-sm">{n.title}</div>
                {n.description && <p className="text-gray-500 text-xs mt-1 line-clamp-2">{n.description}</p>}
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button type="button" onClick={() => togglePin(n)} disabled={saving}
                  aria-label={n.pinned ? "Unpin" : "Pin"} title={n.pinned ? "Unpin" : "Pin to top"}
                  className={`p-2 rounded-lg hover:bg-gray-100 ${n.pinned ? "text-[#E99A35]" : "text-gray-400"}`}>
                  <Pin className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => setEditing({ ...n })} disabled={saving}
                  aria-label="Edit" title="Edit" className="p-2 rounded-lg hover:bg-gray-100 text-[#142B4A]">
                  <Pencil className="w-4 h-4" />
                </button>
                <button type="button" onClick={() => remove(n)} disabled={saving}
                  aria-label="Delete" title="Delete" className="p-2 rounded-lg hover:bg-red-50 text-red-500">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
