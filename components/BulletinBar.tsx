"use client";

import { Fragment, useEffect, useState } from "react";
import { Megaphone } from "lucide-react";

/**
 * One-line bulletin under the navbar. Text enters from the left and scrolls to the right.
 * Messages are managed in the admin panel (Bulletin tab) via /api/bulletin.
 */
export default function BulletinBar() {
  const [messages, setMessages] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/bulletin", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { messages: [] }))
      .then((d) => setMessages(Array.isArray(d.messages) ? d.messages : []))
      .catch(() => setMessages([]));
  }, []);

  if (messages.length === 0) return null;

  // Keep a steady reading speed: longer text takes proportionally longer to cross.
  const chars = messages.join("").length;
  const seconds = Math.max(18, Math.round(chars * 0.22));

  return (
    <div className="bulletin" role="region" aria-label="School announcements">
      <div className="bulletin__label">
        <Megaphone aria-hidden="true" style={{ width: 15, height: 15 }} />
        <span>Bulletin</span>
      </div>
      <div className="bulletin__viewport">
        <div className="bulletin__track" style={{ animationDuration: `${seconds}s` }}>
          {messages.map((m, i) => (
            <Fragment key={i}>
              {i > 0 && <span className="bulletin__sep" aria-hidden="true">✦</span>}
              <span>{m}</span>
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
