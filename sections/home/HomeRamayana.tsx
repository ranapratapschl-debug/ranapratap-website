import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const VALUES = [
  { title: "Truth & Honesty", icon: "🌸" },
  { title: "Respect for Elders", icon: "🙏" },
  { title: "Courage & Determination", icon: "⚔️" },
  { title: "Duty & Responsibility", icon: "🌿" },
  { title: "Compassion", icon: "💛" },
  { title: "Leadership", icon: "👑" },
  { title: "Friendship & Loyalty", icon: "🤝" },
  { title: "Self-discipline", icon: "🧘" },
];

export default function HomeRamayana() {
  return (
    <section className="section-padding bg-[#142B4A]">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Values */}
          <div>
            <SectionHeading
              eyebrow="Indian Heritage"
              title="Learning Life's Greatest Values Through the Ramayana"
              align="left"
              light
            />
            <p className="text-white/65 text-base leading-relaxed mb-8">
              Our Ramayana Cultural Learning Initiative weaves timeless Indian wisdom into the
              everyday school experience. Through storytelling, performances and guided discussions,
              students discover values that no textbook can teach.
            </p>
            <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-3 mb-8">
              {VALUES.map((v) => (
                <div
                  key={v.title}
                  className="flex items-center gap-3 bg-white/8 border border-white/10 rounded-lg px-4 py-3"
                >
                  <span className="text-lg">{v.icon}</span>
                  <span className="text-white/80 text-sm font-medium">{v.title}</span>
                </div>
              ))}
            </div>
            <Link href="/ramayana" className="btn-primary">
              Explore Our Heritage Programme <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Visual panel */}
          <div className="relative">
            <div
              className="rounded-2xl overflow-hidden h-72 sm:h-96 relative"
              style={{
                background: "linear-gradient(135deg, #E99A35 0%, #c47d1c 50%, #142B4A 100%)",
              }}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
                <div className="text-5xl sm:text-6xl mb-4 sm:mb-6">🏹</div>
                <h3 className="text-white font-serif text-2xl font-bold mb-4">
                  Ramayana Cultural Programme
                </h3>
                <p className="text-white/80 text-sm leading-relaxed max-w-sm">
                  Annual storytelling events, dramatic performances, and classroom activities
                  bring the Ramayana to life for every student.
                </p>
              </div>
              {/* Decorative circles */}
              <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full border-2 border-white/10" />
              <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full border-2 border-white/10" />
            </div>

            {/* Floating stats */}
            <div className="absolute -bottom-5 left-6 bg-white rounded-xl shadow-lg p-4">
              <div className="text-[#142B4A] font-bold text-lg font-serif">Annual Event</div>
              <div className="text-[#252B32]/60 text-xs mt-0.5">Cultural celebration</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
