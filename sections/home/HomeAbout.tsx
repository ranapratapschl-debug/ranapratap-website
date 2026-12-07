import Link from "next/link";
import { CircleCheck } from "lucide-react";

const REASONS = [
  { title: "Holistic Development", desc: "Mind, character and spirit grow together." },
  { title: "Daily Meditation", desc: "Daily mindfulness for focus and inner calm." },
  { title: "Indian Heritage & Values", desc: "Ramayana-based character education every day." },
  { title: "Student Wellness", desc: "Emotional well-being is part of learning." },
];

export default function HomeAbout() {
  return (
    <section className="bg-white py-12 lg:py-16">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: about text */}
          <div>
            <span className="eyebrow">About Us</span>
            <h2 className="section-title mb-6 uppercase" style={{ fontSize: "clamp(26px, 3.4vw, 38px)" }}>
              Rana Pratap Hr Sec School
            </h2>
            <p className="text-gray-700 leading-loose mb-5" style={{ fontSize: "15px", textAlign: "justify" }}>
              Founded in 1982 by Late Thakur Vikram Singh, Rana Pratap Higher Secondary
              School is a co-educational, English-medium day school in Lohia Nagar,
              Ghaziabad. Following the U.P. State Board, we teach Nursery to Class 10, and
              we believe education should shape the mind, the character and the spirit.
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
              padding: "clamp(20px, 4vw, 26px) clamp(18px, 4vw, 32px)",
              borderRadius: "8px",
              boxShadow: "0 10px 50px rgba(20,43,74,0.10)",
            }}
          >
            <h3 className="font-bold text-[#142B4A] mb-2" style={{ fontSize: "24px" }}>
              Why Choose Us?
            </h3>
            <div>
              {REASONS.map((r, i) => (
                <div
                  key={r.title}
                  style={{
                    padding: "11px 0",
                    borderBottom: i < REASONS.length - 1 ? "1px solid #e5e7eb" : "none",
                  }}
                >
                  <h4 className="font-bold text-[#142B4A] mb-1" style={{ fontSize: "16px" }}>
                    {r.title}
                  </h4>
                  <p className="flex items-start gap-2 text-gray-600" style={{ fontSize: "13px", lineHeight: 1.5 }}>
                    <CircleCheck
                      aria-hidden="true"
                      style={{ width: "14px", height: "14px", color: "#E99A35", flexShrink: 0, marginTop: "2px" }}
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
