"use client";

/* eslint-disable @next/next/no-img-element -- photo comes from the admin-managed Mentors list */
import { useEffect, useState } from "react";
import { UserCircle } from "lucide-react";

/**
 * Shows the photo of a leader from the admin "Mentors" list, matched by title/label
 * (e.g. "principal"). Falls back to an icon until a photo is set in the admin panel.
 */
export default function LeaderPhoto({ match, alt }: { match: string; alt: string }) {
  const [src, setSrc] = useState<string | null | undefined>(undefined); // undefined = loading

  useEffect(() => {
    fetch("/api/mentors", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { mentors: [] }))
      .then((d: { mentors?: { title?: string; role?: string; image?: string | null }[] }) => {
        const re = new RegExp(match, "i");
        const m = (d.mentors ?? []).find((x) => re.test(x.title ?? "") || re.test(x.role ?? ""));
        setSrc(m?.image ?? null);
      })
      .catch(() => setSrc(null));
  }, [match]);

  return (
    <div
      className="w-full rounded-xl overflow-hidden flex items-center justify-center"
      style={{ aspectRatio: "4 / 4.4", background: "linear-gradient(135deg, #E99A35 0%, #c47d1c 100%)" }}
    >
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" style={{ objectPosition: "center 20%" }} />
      ) : src === null ? (
        <UserCircle aria-hidden="true" className="w-20 h-20 text-white/70" />
      ) : (
        <div className="shimmer-load w-full h-full" />
      )}
    </div>
  );
}
