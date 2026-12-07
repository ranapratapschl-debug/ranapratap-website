"use client";

import { useEffect, useState } from "react";

export interface PublicNotice {
  id: string;
  title: string;
  category: string;
  date: string;
  description: string;
  pinned: boolean;
  attachmentUrl: string | null;
}

/** Loads notices from /api/notices. `null` while loading. */
export function useNotices(): PublicNotice[] | null {
  const [notices, setNotices] = useState<PublicNotice[] | null>(null);
  useEffect(() => {
    fetch("/api/notices", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { notices: [] }))
      .then((d) => setNotices(Array.isArray(d.notices) ? d.notices : []))
      .catch(() => setNotices([]));
  }, []);
  return notices;
}

export function formatNoticeDate(dateStr: string, month: "short" | "long" = "short") {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-IN", {
    day: "numeric",
    month,
    year: "numeric",
  });
}
