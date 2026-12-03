/* eslint-disable @next/next/no-img-element -- small static portraits */
import { Quote } from "lucide-react";
import { MENTORS } from "@/lib/data";

/** Initials from a name, skipping honorifics like "Late", "Shri", "Dr.", "Mr.", "Mrs." */
function initials(name: string) {
  const skip = /^(late|shri|smt\.?|dr\.?|mr\.?|mrs\.?|ms\.?|thakur)$/i;
  const words = name.split(/\s+/).filter((w) => !skip.test(w));
  return (words[0]?.[0] ?? "") + (words.length > 1 ? words[words.length - 1][0] : "");
}

export default function HomeMentors() {
  return (
    <section className="section-pad" style={{ background: "#FAFAF8" }}>
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="eyebrow">Our Leadership</span>
          <h2 className="section-title">From Mentor Desk</h2>
          <span className="heading-line center" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MENTORS.map((m) => (
            <figure
              key={m.name}
              className="card-hover relative bg-white rounded-2xl p-7 flex flex-col"
              style={{ border: "1px solid rgba(20,43,74,0.08)", boxShadow: "0 4px 20px rgba(20,43,74,0.05)" }}
            >
              <span
                className="self-start text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-5"
                style={{ background: "rgba(233,154,53,0.12)", color: "#c47d1c" }}
              >
                {m.role}
              </span>

              <Quote aria-hidden="true" className="w-7 h-7 text-[#E99A35]/35 mb-2" />
              <blockquote className="flex-1 text-[#142B4A] leading-relaxed mb-6" style={{ fontSize: "16px", fontStyle: "italic" }}>
                &ldquo;{m.quote}&rdquo;
              </blockquote>

              <figcaption className="flex items-center gap-3 pt-5" style={{ borderTop: "1px solid #f0f0f0" }}>
                {m.image ? (
                  <img
                    src={m.image}
                    alt={m.name}
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-full object-cover shrink-0"
                    style={{ border: "2px solid #E99A35", objectPosition: "center top" }}
                    loading="lazy"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-12 h-12 rounded-full shrink-0 flex items-center justify-center text-white font-bold"
                    style={{ background: "linear-gradient(135deg, #142B4A 0%, #315C46 100%)", fontSize: "15px" }}
                  >
                    {initials(m.name)}
                  </div>
                )}
                <div>
                  <div className="font-bold text-[#142B4A]" style={{ fontSize: "14.5px" }}>{m.name}</div>
                  <div className="text-[#E99A35] font-medium" style={{ fontSize: "12.5px" }}>{m.title}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
