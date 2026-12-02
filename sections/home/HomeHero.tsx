"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

const SLIDES = [
  {
    src: "/photos/independence-day/15a-2026-whatsapp-image-2026-08-15-at-10-23-50-am.jpeg",
    label: "Independence Day 2026",
  },
  {
    src: "/photos/annual-functions/annual-function-2022-064a0282.JPG",
    label: "Annual Function",
  },
  {
    src: "/photos/cultural-events/geen-day-2023-whatsapp-image-2023-08-05-at-1-54-00-pm.jpeg",
    label: "Cultural Programme",
  },
];

export default function HomeHero() {
  const [current, setCurrent] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const t = setInterval(() => setCurrent((c) => (c + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      className="relative flex items-center overflow-hidden"
      style={{ minHeight: "calc(100vh - 116px)" }}
    >
      {/* ── Background gradient (always visible) ── */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(135deg, #0d1e35 0%, #142B4A 45%, #1a3850 70%, #315C46 100%)",
        }}
      />

      {/* ── Photo slideshow ── */}
      {SLIDES.map((slide, i) => (
        <div
          key={slide.src}
          className="absolute inset-0"
          style={{
            opacity: i === current ? 0.35 : 0,
            transition: "opacity 1.6s ease",
          }}
        >
          <Image
            src={slide.src}
            alt={slide.label}
            fill
            sizes="100vw"
            className="object-cover"
            priority={i === 0}
          />
        </div>
      ))}

      {/* ── Gradient overlay ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(13,30,53,0.92) 0%, rgba(20,43,74,0.78) 50%, rgba(49,92,70,0.60) 100%)",
        }}
      />

      {/* ── Decorative elements ── */}
      <div
        className="absolute top-20 right-20 rounded-full opacity-10 pointer-events-none"
        style={{
          width: "480px", height: "480px",
          background: "radial-gradient(circle, #E99A35 0%, transparent 70%)",
          animation: "float 6s ease-in-out infinite",
        }}
      />
      <div
        className="absolute -bottom-20 -left-20 rounded-full opacity-5 pointer-events-none"
        style={{
          width: "360px", height: "360px",
          background: "radial-gradient(circle, #ffffff 0%, transparent 70%)",
        }}
      />

      {/* ── CONTENT ── */}
      <div className="relative z-10 container-custom py-20">
        <div className="max-w-3xl">

          {/* Eyebrow */}
          <div
            className="flex items-center gap-3 mb-6"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.6s ease 0.1s, transform 0.6s ease 0.1s",
            }}
          >
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5">
              <span
                className="rounded-full bg-[#E99A35]"
                style={{
                  width: "7px", height: "7px",
                  animation: "pulse-ring 2s ease-in-out infinite",
                }}
              />
              <span className="text-[#E99A35] font-semibold uppercase tracking-wider" style={{ fontSize: "11px" }}>
                Admissions Open · 2026–27
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-2 bg-white/8 border border-white/15 rounded-full px-4 py-1.5">
              <span className="text-white/70 font-medium" style={{ fontSize: "11px" }}>English Medium · Ghaziabad · UP Board</span>
            </div>
          </div>

          {/* School name banner */}
          <div
            className="mb-5"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.65s ease 0.2s, transform 0.65s ease 0.2s",
            }}
          >
            <Image
              src="/logo-banner.png"
              alt="Rana Pratap Hr Sec School"
              width={440}
              height={147}
              className="object-contain"
              style={{
                height: "clamp(50px, 7vw, 72px)",
                width: "auto",
                filter: "brightness(0) invert(1)",
                opacity: 0.92,
              }}
              priority
            />
          </div>

          {/* Headline */}
          <h1
            className="font-serif text-white mb-5 leading-tight"
            style={{
              fontSize: "clamp(32px, 5.5vw, 60px)",
              fontWeight: 700,
              letterSpacing: "-0.025em",
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(24px)",
              transition: "opacity 0.7s ease 0.3s, transform 0.7s ease 0.3s",
            }}
          >
            Building Bright Minds,{" "}
            <span className="text-gradient-gold">Strong Values</span>{" "}
            &amp; Better Futures.
          </h1>

          {/* Subtext */}
          <p
            className="text-white/72 mb-10 leading-relaxed"
            style={{
              fontSize: "clamp(15px, 1.8vw, 18px)",
              maxWidth: "560px",
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(20px)",
              transition: "opacity 0.7s ease 0.4s, transform 0.7s ease 0.4s",
            }}
          >
            Where academic excellence meets Indian cultural heritage, daily
            meditation and holistic character development — shaping confident,
            compassionate individuals.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap gap-4"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0)" : "translateY(16px)",
              transition: "opacity 0.7s ease 0.5s, transform 0.7s ease 0.5s",
            }}
          >
            <Link href="/about" className="btn-gold" style={{ fontSize: "14px", padding: "14px 32px" }}>
              Explore Our School
              <ArrowRight style={{ width: "16px", height: "16px" }} />
            </Link>
            <Link href="/admission" className="btn-outline-white" style={{ fontSize: "14px", padding: "14px 32px" }}>
              Online Admission Enquiry
            </Link>
          </div>

          {/* Stat chips */}
          <div
            className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-3"
            style={{
              opacity: mounted ? 1 : 0,
              transition: "opacity 0.8s ease 0.65s",
            }}
          >
            {[
              { value: "Classes 1–12", label: "Full School" },
              { value: "English",      label: "Medium" },
              { value: "Daily",        label: "Meditation" },
              { value: "Ghaziabad",    label: "Location" },
            ].map((s, i) => (
              <div
                key={s.label}
                className="rounded-2xl border border-white/15 text-center"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  backdropFilter: "blur(12px)",
                  padding: "14px 10px",
                  animation: mounted ? `fadeUp 0.5s ease ${0.7 + i * 0.08}s both` : "none",
                }}
              >
                <div className="font-serif font-bold text-[#E99A35]" style={{ fontSize: "18px" }}>{s.value}</div>
                <div className="text-white/55 mt-0.5" style={{ fontSize: "11px" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Slide dots ── */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
            style={{
              height: "6px",
              borderRadius: "3px",
              border: "none",
              cursor: "pointer",
              transition: "all 0.4s ease",
              background: i === current ? "#E99A35" : "rgba(255,255,255,0.35)",
              width: i === current ? "28px" : "6px",
            }}
          />
        ))}
      </div>

      {/* ── Scroll cue ── */}
      <div
        className="absolute bottom-6 right-8 hidden md:flex flex-col items-center gap-1 text-white/35"
        style={{ fontSize: "9px", letterSpacing: "0.15em", textTransform: "uppercase" }}
      >
        <span>Scroll</span>
        <ChevronDown style={{ width: "14px", height: "14px", animation: "fadeUp 1s ease 1.2s both" }} />
      </div>
    </section>
  );
}
