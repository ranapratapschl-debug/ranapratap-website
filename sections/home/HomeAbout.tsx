import Link from "next/link";
import { CircleCheck } from "lucide-react";

const REASONS = [
  {
    title: "Holistic Development",
    desc: "We nurture the mind, character and spirit together, so every child grows in confidence and values.",
  },
  {
    title: "Daily Meditation",
    desc: "Structured mindfulness sessions help students build focus, discipline and inner calm.",
  },
  {
    title: "Indian Heritage & Values",
    desc: "Ramayana-based character education is part of everyday school life.",
  },
  {
    title: "Student Wellness",
    desc: "Emotional and mental well-being is treated as a core part of education.",
  },
];

export default function HomeAbout() {
  return (
    <section className="bg-white section-pad">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: about text */}
          <div>
            <span className="eyebrow">About Us</span>
            <h2 className="section-title mb-6 uppercase" style={{ fontSize: "clamp(26px, 3.4vw, 38px)" }}>
              Rana Pratap Hr Sec School
            </h2>
            <p className="text-gray-700 leading-loose mb-5" style={{ fontSize: "15px", textAlign: "justify" }}>
              Rana Pratap Hr Sec School is an English Medium school in Ghaziabad, affiliated
              with the UP Board and teaching Classes 1 to 12. We believe education should
              shape the whole person: the mind, the character and the spirit.
            </p>
            <p className="text-gray-700 leading-loose mb-8" style={{ fontSize: "15px", textAlign: "justify" }}>
              Our teachers combine strong academics with meditation, Indian cultural
              heritage and care for every student&apos;s well-being, so that children grow
              into confident, compassionate and capable individuals.
            </p>
            <Link href="/about" className="btn-gold" style={{ borderRadius: "6px", padding: "14px 34px" }}>
              Read More
            </Link>
          </div>

          {/* Right: why choose us */}
          <div
            className="bg-white"
            style={{
              padding: "40px 44px",
              borderRadius: "8px",
              boxShadow: "0 10px 50px rgba(20,43,74,0.10)",
            }}
          >
            <h3 className="font-bold text-[#142B4A] mb-8" style={{ fontSize: "clamp(26px, 3vw, 34px)" }}>
              Why Choose Us?
            </h3>
            <div>
              {REASONS.map((r, i) => (
                <div
                  key={r.title}
                  style={{
                    padding: "18px 0",
                    borderBottom: i < REASONS.length - 1 ? "1px solid #e5e7eb" : "none",
                  }}
                >
                  <h4 className="font-bold text-[#142B4A] mb-2" style={{ fontSize: "20px" }}>
                    {r.title}
                  </h4>
                  <p className="flex items-start gap-2 text-gray-700" style={{ fontSize: "14px", lineHeight: 1.6 }}>
                    <CircleCheck
                      aria-hidden="true"
                      style={{ width: "15px", height: "15px", color: "#E99A35", flexShrink: 0, marginTop: "4px" }}
                    />
                    <span>{r.desc}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
