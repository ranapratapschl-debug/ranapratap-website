"use client";

/* eslint-disable @next/next/no-img-element -- admin thumbnails of uploaded blobs */

import { useCallback, useEffect, useRef, useState } from "react";
import { ImagePlus, Trash2, Loader2, AlertCircle, CheckCircle, Link2, Timer } from "lucide-react";

interface Highlight {
  id: string;
  url: string;
  uploadedAt: string;
}

const MAX_WIDTH = 2400; // shrink big phone photos before upload

/** Load a file into an <img>, reject portrait/square, and re-encode as a smaller JPEG. */
function prepareImage(file: File): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const src = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(src);
      if (img.naturalWidth <= img.naturalHeight) {
        reject(new Error(`"${file.name}" is not landscape. Please use a wide image.`));
        return;
      }
      const scale = Math.min(1, MAX_WIDTH / img.naturalWidth);
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.naturalWidth * scale);
      canvas.height = Math.round(img.naturalHeight * scale);
      canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error(`Could not process "${file.name}".`))),
        "image/jpeg",
        0.88
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(src);
      reject(new Error(`"${file.name}" is not a readable image.`));
    };
    img.src = src;
  });
}

export default function HighlightsManager({ token }: { token: string }) {
  const [items, setItems] = useState<Highlight[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ type: "error" | "ok"; text: string } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/highlights", { cache: "no-store" });
      setItems(res.ok ? await res.json() : []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  /* ── Auto change settings ── */
  const [autoplay, setAutoplay] = useState(true);
  const [intervalSeconds, setIntervalSeconds] = useState(5);
  const [savingSettings, setSavingSettings] = useState(false);

  useEffect(() => {
    fetch("/api/highlights/settings", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((s) => {
        if (!s) return;
        setAutoplay(Boolean(s.autoplay));
        setIntervalSeconds(Number(s.intervalSeconds) || 5);
      })
      .catch(() => {});
  }, []);

  const saveSettings = async () => {
    setSavingSettings(true);
    setMessage(null);
    try {
      const res = await fetch("/api/highlights/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "x-admin-token": token },
        body: JSON.stringify({ autoplay, intervalSeconds }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || `Save failed (${res.status}).`);
      setAutoplay(body.autoplay);
      setIntervalSeconds(body.intervalSeconds);
      setMessage({ type: "ok", text: "Slider settings saved." });
    } catch (e) {
      setMessage({ type: "error", text: e instanceof Error ? e.message : String(e) });
    } finally {
      setSavingSettings(false);
    }
  };

  /* ── Add from link ── */
  const [link, setLink] = useState("");

  const addFromLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!link.trim()) return;
    setBusy(true);
    setMessage(null);
    try {
      const res = await fetch("/api/highlights", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-admin-token": token },
        body: JSON.stringify({ url: link.trim() }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error || `Adding the link failed (${res.status}).`);
      setLink("");
      setMessage({ type: "ok", text: "Image added to the homepage from the link." });
      await load();
    } catch (e) {
      setMessage({ type: "error", text: e instanceof Error ? e.message : String(e) });
    } finally {
      setBusy(false);
    }
  };

  const upload = async (files: FileList | null) => {
    if (!files?.length) return;
    setBusy(true);
    setMessage(null);
    const errors: string[] = [];
    let added = 0;

    for (const file of Array.from(files)) {
      try {
        const blob = await prepareImage(file);
        const form = new FormData();
        form.append("file", blob, file.name.replace(/\.\w+$/, "") + ".jpg");
        const res = await fetch("/api/highlights", {
          method: "POST",
          headers: { "x-admin-token": token },
          body: form,
        });
        if (!res.ok) {
          const body = await res.json().catch(() => ({}));
          throw new Error(body.error || `Upload failed (${res.status}).`);
        }
        added++;
      } catch (e) {
        errors.push(e instanceof Error ? e.message : String(e));
      }
    }

    if (inputRef.current) inputRef.current.value = "";
    await load();
    setBusy(false);
    setMessage(
      errors.length
        ? { type: "error", text: (added ? `${added} uploaded. ` : "") + errors.join(" ") }
        : { type: "ok", text: `${added} image${added === 1 ? "" : "s"} added to the homepage.` }
    );
  };

  const remove = async (id: string) => {
    if (!confirm("Remove this image from the homepage?")) return;
    setBusy(true);
    setMessage(null);
    const res = await fetch(`/api/highlights?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { "x-admin-token": token },
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setMessage({ type: "error", text: body.error || "Delete failed." });
    }
    await load();
    setBusy(false);
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-[#142B4A] font-bold text-2xl">Homepage Highlights</h1>
        <p className="text-gray-500 text-sm mt-1">
          These images rotate in the slider at the top of the homepage. Use landscape
          (wide) photos. Up to 12 images; the newest is shown first.
        </p>
      </div>

      {/* Upload box */}
      <label
        className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-[#142B4A]/20 rounded-xl bg-white p-8 mb-6 cursor-pointer hover:border-[#E99A35] transition-colors"
        style={{ opacity: busy ? 0.6 : 1, pointerEvents: busy ? "none" : "auto" }}
      >
        {busy ? (
          <Loader2 className="w-8 h-8 text-[#E99A35] animate-spin" />
        ) : (
          <ImagePlus className="w-8 h-8 text-[#E99A35]" />
        )}
        <span className="font-semibold text-[#142B4A] text-sm">
          {busy ? "Working…" : "Click to upload highlight images"}
        </span>
        <span className="text-gray-400 text-xs">JPG, PNG or WebP · landscape only</span>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          hidden
          onChange={(e) => upload(e.target.files)}
        />
      </label>

      {/* Add from link */}
      <form
        onSubmit={addFromLink}
        className="bg-white rounded-xl border border-gray-100 p-5 mb-6"
      >
        <label htmlFor="highlight-link" className="flex items-center gap-2 font-semibold text-[#142B4A] text-sm mb-1">
          <Link2 className="w-4 h-4 text-[#E99A35]" /> Add image from a link
        </label>
        <p className="text-gray-400 text-xs mb-3">
          Paste a direct image link (right-click an image and choose &quot;Copy image address&quot;).
          The image is downloaded and saved, so it keeps working even if the original is removed.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            id="highlight-link"
            type="url"
            inputMode="url"
            placeholder="https://example.com/photo.jpg"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            disabled={busy}
            className="flex-1 border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#E99A35]"
          />
          <button
            type="submit"
            disabled={busy || !link.trim()}
            className="bg-[#142B4A] text-white font-semibold text-sm rounded-lg px-5 py-2.5 disabled:opacity-50"
          >
            {busy ? "Adding…" : "Add image"}
          </button>
        </div>
      </form>

      {/* Auto change settings */}
      <div className="bg-white rounded-xl border border-gray-100 p-5 mb-6">
        <div className="flex items-center gap-2 font-semibold text-[#142B4A] text-sm mb-3">
          <Timer className="w-4 h-4 text-[#E99A35]" /> Auto change images
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
            <input
              type="checkbox"
              checked={autoplay}
              onChange={(e) => setAutoplay(e.target.checked)}
              className="w-4 h-4 accent-[#E99A35]"
            />
            Change images automatically
          </label>
          <label className="flex items-center gap-2 text-sm text-gray-700">
            Every
            <select
              value={intervalSeconds}
              onChange={(e) => setIntervalSeconds(Number(e.target.value))}
              disabled={!autoplay}
              className="border border-gray-200 rounded-lg px-2 py-1.5 text-sm disabled:opacity-50"
            >
              {[2, 3, 4, 5, 6, 8, 10, 15, 20, 30].map((s) => (
                <option key={s} value={s}>{s} seconds</option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={saveSettings}
            disabled={savingSettings}
            className="sm:ml-auto bg-[#E99A35] text-white font-semibold text-sm rounded-lg px-5 py-2 disabled:opacity-50"
          >
            {savingSettings ? "Saving…" : "Save settings"}
          </button>
        </div>
      </div>

      {message && (
        <div
          className={`flex items-start gap-2 rounded-lg p-3 mb-6 text-sm ${
            message.type === "error"
              ? "bg-red-50 border border-red-200 text-red-700"
              : "bg-green-50 border border-green-200 text-green-700"
          }`}
        >
          {message.type === "error" ? (
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          ) : (
            <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" />
          )}
          {message.text}
        </div>
      )}

      {/* Current images */}
      {loading ? (
        <p className="text-gray-400 text-sm">Loading…</p>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-xl p-10 text-center border border-gray-100 text-gray-400 text-sm">
          No highlight images yet. The homepage shows a plain banner until you upload some.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item, i) => (
            <div key={item.id} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
              <div style={{ aspectRatio: "16 / 7", background: "#e5e7eb" }}>
                <img src={item.url} alt={`Highlight ${i + 1}`} className="w-full h-full object-cover" />
              </div>
              <div className="flex items-center justify-between px-3 py-2">
                <span className="text-xs text-gray-500">
                  #{i + 1} · {new Date(item.uploadedAt).toLocaleDateString("en-IN")}
                </span>
                <button
                  onClick={() => remove(item.id)}
                  disabled={busy}
                  className="flex items-center gap-1 text-red-600 hover:text-red-700 text-xs font-medium"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
