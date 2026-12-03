"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2, ArrowUp, ArrowDown, AlertCircle, CheckCircle, Loader2 } from "lucide-react";

const MAX_MESSAGES = 10;
const MAX_LENGTH = 200;

export default function BulletinManager({ token }: { token: string }) {
  const [messages, setMessages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: "ok" | "error"; text: string } | null>(null);

  useEffect(() => {
    fetch("/api/bulletin", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { messages: [] }))
      .then((d) => setMessages(d.messages?.length ? d.messages : [""]))
      .catch(() => setMessages([""]))
      .finally(() => setLoading(false));
  }, []);

  const update = (i: number, value: string) =>
    setMessages((list) => list.map((m, j) => (j === i ? value : m)));
  const remove = (i: number) => setMessages((list) => list.filter((_, j) => j !== i));
  const add = () => setMessages((list) => (list.length < MAX_MESSAGES ? [...list, ""] : list));
  const move = (i: number, dir: -1 | 1) =>
    setMessages((list) => {
      const j = i + dir;
      if (j < 0 || j >= list.length) return list;
      const copy = [...list];
      [copy[i], copy[j]] = [copy[j], copy[i]];
      return copy;
    });

  const save = async () => {
    setSaving(true);
    setNotice(null);
    try {
      const res = await fetch("/api/bulletin", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "x-admin-token": token },
        body: JSON.stringify({ messages }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || `Save failed (${res.status}).`);
      setMessages(body.messages.length ? body.messages : [""]);
      setNotice({
        type: "ok",
        text: body.messages.length
          ? `Saved ${body.messages.length} message${body.messages.length === 1 ? "" : "s"}. Refresh the website to see them.`
          : "Saved. The bulletin bar is now hidden because there are no messages.",
      });
    } catch (e) {
      setNotice({ type: "error", text: e instanceof Error ? e.message : String(e) });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-[#142B4A] font-bold text-2xl">Bulletin</h1>
        <p className="text-gray-500 text-sm mt-1">
          These messages scroll in one line under the menu on every page. Leave all boxes empty
          and save to hide the bar.
        </p>
      </div>

      {loading ? (
        <p className="text-gray-400 text-sm">Loading…</p>
      ) : (
        <div className="bg-white rounded-xl border border-gray-100 p-5 mb-6 space-y-3">
          {messages.map((m, i) => (
            <div key={i} className="flex flex-wrap sm:flex-nowrap items-center gap-2">
              <span className="text-xs font-semibold text-gray-400 w-full sm:w-20 shrink-0">Message {i + 1}</span>
              <input
                type="text"
                value={m}
                maxLength={MAX_LENGTH}
                onChange={(e) => update(i, e.target.value)}
                placeholder="e.g. School will remain closed on 15 August"
                aria-label={`Message ${i + 1}`}
                className="flex-1 min-w-0 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#E99A35]"
              />
              <button type="button" onClick={() => move(i, -1)} disabled={i === 0}
                aria-label="Move up" className="p-1.5 text-gray-400 hover:text-[#142B4A] disabled:opacity-30">
                <ArrowUp className="w-4 h-4" />
              </button>
              <button type="button" onClick={() => move(i, 1)} disabled={i === messages.length - 1}
                aria-label="Move down" className="p-1.5 text-gray-400 hover:text-[#142B4A] disabled:opacity-30">
                <ArrowDown className="w-4 h-4" />
              </button>
              <button type="button" onClick={() => remove(i)}
                aria-label="Remove message" className="p-1.5 text-red-500 hover:text-red-700">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={add}
              disabled={messages.length >= MAX_MESSAGES}
              className="flex items-center gap-1.5 text-[#142B4A] text-sm font-semibold disabled:opacity-40"
            >
              <Plus className="w-4 h-4" /> Add message
              <span className="text-gray-400 font-normal text-xs">({messages.length}/{MAX_MESSAGES})</span>
            </button>
            <button
              type="button"
              onClick={save}
              disabled={saving}
              className="flex items-center gap-2 bg-[#E99A35] text-white font-semibold text-sm rounded-lg px-5 py-2 disabled:opacity-50"
            >
              {saving && <Loader2 className="w-4 h-4 animate-spin" />}
              {saving ? "Saving…" : "Save bulletin"}
            </button>
          </div>
        </div>
      )}

      {notice && (
        <div
          className={`flex items-start gap-2 rounded-lg p-3 text-sm ${
            notice.type === "error"
              ? "bg-red-50 border border-red-200 text-red-700"
              : "bg-green-50 border border-green-200 text-green-700"
          }`}
        >
          {notice.type === "error" ? (
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          ) : (
            <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" />
          )}
          {notice.text}
        </div>
      )}
    </div>
  );
}
