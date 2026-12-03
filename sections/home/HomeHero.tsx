"use client";

/* eslint-disable @next/next/no-img-element -- images come from Vercel Blob / uploads, already resized to WebP */

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Highlight {
  id: string;
  url: string;
}

interface SliderSettings {
  autoplay: boolean;
  intervalSeconds: number;
}

const DEFAULT_SETTINGS: SliderSettings = { autoplay: true, intervalSeconds: 5 };

export default function HomeHero() {
  const [slides, setSlides] = useState<Highlight[] | null>(null); // null = loading
  const [settings, setSettings] = useState<SliderSettings>(DEFAULT_SETTINGS);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    fetch("/api/highlights", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : []))
      .then((data: Highlight[]) => setSlides(Array.isArray(data) ? data : []))
      .catch(() => setSlides([]));
    fetch("/api/highlights/settings", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : DEFAULT_SETTINGS))
      .then((s: SliderSettings) => setSettings({ ...DEFAULT_SETTINGS, ...s }))
      .catch(() => {});
  }, []);

  const count = slides?.length ?? 0;
  const go = useCallback((i: number) => setCurrent(((i % count) + count) % count), [count]);
  const next = useCallback(() => go(current + 1), [go, current]);
  const prev = useCallback(() => go(current - 1), [go, current]);

  // Auto change (off in admin, paused on hover, single slide, or reduced motion)
  useEffect(() => {
    if (!settings.autoplay || count < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(next, settings.intervalSeconds * 1000);
    return () => clearTimeout(t);
  }, [settings, count, paused, next]);

  /* ── Loading ── */
  if (slides === null) {
    return <section className="hero-slider hero-slider--loading" aria-label="Highlights" />;
  }

  /* ── Empty: no highlights uploaded yet ── */
  if (count === 0) {
    return (
      <section className="hero-slider hero-slider--empty" aria-label="Highlights">
        <img src="/logo-emblem.png" alt="" style={{ width: 96, height: 96, borderRadius: "50%" }} />
        <p style={{ color: "#fff", fontWeight: 700, fontSize: 20, marginTop: 16 }}>
          Rana Pratap Hr Sec School
        </p>
        <p style={{ color: "#E99A35", fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase" }}>
          English Medium · Ghaziabad
        </p>
      </section>
    );
  }

  return (
    <section
      className="hero-slider"
      aria-roledescription="carousel"
      aria-label="School highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
        touchX.current = null;
      }}
    >
      {slides.map((s, i) => (
        <img
          key={s.id}
          src={s.url}
          alt={`School highlight ${i + 1} of ${count}`}
          className="hero-slide"
          style={{ opacity: i === current ? 1 : 0, zIndex: i === current ? 1 : 0 }}
          loading={i === 0 ? "eager" : "lazy"}
          fetchPriority={i === 0 ? "high" : "auto"}
          aria-hidden={i !== current}
        />
      ))}

      {count > 1 && (
        <>
          <button className="hero-arrow hero-arrow--left" onClick={prev} aria-label="Previous image">
            <ChevronLeft size={26} />
          </button>
          <button className="hero-arrow hero-arrow--right" onClick={next} aria-label="Next image">
            <ChevronRight size={26} />
          </button>

          <div className="hero-dots">
            {slides.map((s, i) => (
              <button
                key={s.id}
                onClick={() => go(i)}
                aria-label={`Show image ${i + 1}`}
                aria-current={i === current}
                className={i === current ? "hero-dot hero-dot--active" : "hero-dot"}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
