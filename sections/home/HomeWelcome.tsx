import Link from "next/link";
import { ArrowRight } from "lucide-react";

const PILLARS = [
  { emoji: "📖", title: "Academic Excellence",     desc: "U.P. State Board curriculum with experienced, caring teachers." },
  { emoji: "🧘", title: "Daily Meditation",         desc: "Structured mindfulness sessions that build focus and inner calm." },
  { emoji: "🏹", title: "Indian Heritage",          desc: "Ramayana-based character education woven into daily school life." },
  { emoji: "💙", title: "Student Wellness",         desc: "Mental health treated as a core educational responsibility." },
];

export default function HomeWelcome() {
  return (
    <section className="bg-white section-pad">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — visual */}
          <div className="relative order-last lg:order-first">
            {/* Main card */}
            <div
              className="relative rounded-3xl overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #142B4A 0%, #1e3a5f 60%, #315C46 100%)",
                padding: "52px 44px",
                boxShadow: "0 32px 80px rgba(20,43,74,0.22)",
              }}
            >
              {/* Emblem */}
              <div
                className="relative mx-auto mb-6"
                style={{ width: "120px", height: "120px", animation: "float 5s ease-in-out infinite" }}
              >
                <img src="/logo-emblem.png" alt="School emblem" style={{ width: "100%", height: "100%", objectFit: "contain", filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.3))" }} />
              </div>
              <h3 className="font-serif text-white text-center font-bold mb-2" style={{ fontSize: "22px" }}>
                Rana Pratap Hr Sec School
              </h3>
              <p className="text-[#E99A35] text-center font-semibold uppercase tracking-widest mb-6" style={{ fontSize: "10px" }}>
                English Medium · Ghaziabad
              </p>

              {/* Mini stats */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { v: "1982", l: "Est." },
                  { v: "U.P. Board", l: "Affiliation" },
                  { v: "Nursery – 10", l: "Classes" },
                  { v: "Lohia Nagar", l: "Ghaziabad" },
                ].map((s) => (
                  <div
                    key={s.l}
                    className="rounded-2xl text-center p-3"
                    style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}
                  >
                    <div className="font-serif font-bold text-[#E99A35]" style={{ fontSize: "14px" }}>{s.v}</div>
                    <div className="text-white/50 mt-0.5" style={{ fontSize: "10px" }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badge */}
            <div
              className="absolute -bottom-5 -right-5 rounded-2xl px-5 py-3.5 shadow-xl"
              style={{ background: "#E99A35", animation: "float 4s ease-in-out 1s infinite" }}
            >
              <div className="font-bold text-white" style={{ fontSize: "15px" }}>Admissions Open</div>
              <div className="text-white/80" style={{ fontSize: "11px" }}>Session 2026–27</div>
            </div>
          </div>

          {/* Right — text */}
          <div>
            <span className="eyebrow">Welcome to Our School</span>
            <h2 className="section-title mb-5 leading-tight">
              A School That Sees the Whole Child
            </h2>
            <span className="heading-line mb-7" />
            <p className="text-gray-600 leading-relaxed mb-5" style={{ fontSize: "16px" }}>
              At Rana Pratap Hr Sec School, we believe true education shapes the whole
              person — the mind, the character and the spirit. We are more than a school;
              we are a community dedicated to nurturing confident, compassionate and
              capable individuals.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8" style={{ fontSize: "15px" }}>
              A co-educational, English-medium school in Lohia Nagar, Ghaziabad, following
              the U.P. State Board, we have been a trusted institution since 1982 for
              families seeking quality education deeply rooted in Indian values, from
              Nursery to Class 10.
            </p>

            {/* Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {PILLARS.map((p, i) => (
                <div
                  key={p.title}
                  className="flex items-start gap-3 p-4 rounded-2xl"
                  style={{
                    background: "#FAFAF8",
                    border: "1px solid rgba(20,43,74,0.07)",
                    animation: `fadeUp 0.5s ease ${i * 0.1}s both`,
                  }}
                >
                  <span style={{ fontSize: "22px", lineHeight: 1 }}>{p.emoji}</span>
                  <div>
                    <div className="font-semibold text-[#142B4A] mb-1" style={{ fontSize: "13px" }}>{p.title}</div>
                    <div className="text-gray-500 leading-relaxed" style={{ fontSize: "12px" }}>{p.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/about" className="btn-navy" style={{ fontSize: "14px", padding: "13px 28px" }}>
              Our Full Story <ArrowRight style={{ width: "15px", height: "15px" }} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
