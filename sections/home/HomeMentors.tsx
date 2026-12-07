"use client";

/* eslint-disable @next/next/no-img-element -- portraits come from admin-managed links */
import { useEffect, useState } from "react";
import { Quote } from "lucide-react";

interface Mentor {
  id: string;
  role: string;
  name: string;
  title: string;
  quote: string;
  image: string | null;
}

/** Initials from a name, skipping honorifics like "Late", "Shri", "Dr.", "Mr.", "Mrs." */
function initials(name: string) {
  const skip = /^(late|shri|smt\.?|dr\.?|mr\.?|mrs\.?|ms\.?|thakur)$/i;
  const words = name.split(/\s+/).filter((w) => !skip.test(w));
  return (words[0]?.[0] ?? "") + (words.length > 1 ? words[words.length - 1][0] : "");
}

export default function HomeMentors() {
  const [mentors, setMentors] = useState<Mentor[] | null>(null);

  useEffect(() => {
    fetch("/api/mentors", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { mentors: [] }))
      .then((d) => setMentors(Array.isArray(d.mentors) ? d.mentors : []))
      .catch(() => setMentors([]));
  }, []);

  if (mentors !== null && mentors.length === 0) return null;

  return (
    <section className="section-pad" style={{ background: "#FAFAF8" }}>
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="eyebrow">Our Leadership</span>
          <h2 className="section-title">From Mentor Desk</h2>
          <span className="heading-line center" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {mentors === null &&
            [0, 1, 2].map((i) => <div key={i} className="shimmer-load rounded-2xl" style={{ height: "420px" }} />)}
          {(mentors ?? []).map((m) => (
            <figure
              key={m.id}
              className="card-hover relative bg-white rounded-2xl overflow-hidden flex flex-col"
              style={{ border: "1px solid rgba(20,43,74,0.08)", boxShadow: "0 4px 20px rgba(20,43,74,0.06)" }}
            >
              {/* Large portrait */}
              <div
                className="relative w-full"
                style={{ aspectRatio: "4 / 3.4", background: "linear-gradient(135deg, #142B4A 0%, #1e3a5f 55%, #315C46 100%)" }}
              >
                {m.image ? (
                  <img
                    src={m.image}
                    alt={m.name}
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ objectPosition: "center 20%" }}
                    loading="lazy"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center text-white/90 font-bold"
                    style={{ fontSize: "clamp(56px, 9vw, 84px)", letterSpacing: "0.04em" }}
                  >
                    {initials(m.name)}
                  </div>
                )}
                {/* Fade so the role label stays readable on photos */}
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent pointer-events-none" />
                {m.role && <span
                  className="absolute left-4 bottom-4 text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white"
                  style={{ background: "#E99A35", boxShadow: "0 4px 12px rgba(0,0,0,0.2)" }}
                >
                  {m.role}
                </span>}
              </div>

              {/* Name + quote */}
              <div className="p-6 flex flex-col flex-1">
                <figcaption className="mb-3">
                  <div className="font-bold text-[#142B4A]" style={{ fontSize: "17px" }}>{m.name}</div>
                  <div className="text-[#E99A35] font-medium" style={{ fontSize: "13px" }}>{m.title}</div>
                </figcaption>
                {m.quote && (
                  <>
                    <Quote aria-hidden="true" className="w-6 h-6 text-[#E99A35]/35 mb-1" />
                    <blockquote className="text-[#252B32]/80 leading-relaxed" style={{ fontSize: "15px", fontStyle: "italic" }}>
                      &ldquo;{m.quote}&rdquo;
                    </blockquote>
                  </>
                )}
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
