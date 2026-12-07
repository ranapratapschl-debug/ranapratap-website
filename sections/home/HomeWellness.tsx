import Link from "next/link";
import { ArrowRight, Brain, Heart, Sun, Shield } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const FEATURES = [
  {
    Icon: Brain,
    title: "Concentration & Focus",
    desc: "Daily mindfulness practices sharpen attention and improve academic performance.",
  },
  {
    Icon: Heart,
    title: "Emotional Resilience",
    desc: "Students learn to manage stress, setbacks and emotions with maturity and grace.",
  },
  {
    Icon: Sun,
    title: "Positive Thinking",
    desc: "Guided meditation builds a growth mindset and fosters optimism and self-belief.",
  },
  {
    Icon: Shield,
    title: "Inner Strength",
    desc: "Breathing and relaxation techniques build patience, discipline and inner stability.",
  },
];

export default function HomeWellness() {
  return (
    <section className="section-padding bg-[#FAF7F0]">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual panel */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-[#315C46] to-[#142B4A] h-80 md:h-[460px] flex items-center justify-center">
              <div className="text-center px-8">
                <div className="w-20 h-20 rounded-full bg-white/15 flex items-center justify-center mx-auto mb-6">
                  <Sun className="w-10 h-10 text-[#E99A35]" />
                </div>
                <h3 className="text-white font-serif text-2xl font-bold mb-3">
                  "Beyond Academics"
                </h3>
                <p className="text-white/65 text-sm leading-relaxed max-w-xs mx-auto">
                  Nurturing peaceful minds and stronger individuals for a balanced, meaningful life.
                </p>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-5 bg-[#E99A35] text-white px-5 py-3 rounded-xl shadow-lg">
              <div className="text-sm font-bold">Daily Meditation</div>
              <div className="text-xs opacity-80">Every morning</div>
            </div>
          </div>

          {/* Text */}
          <div>
            <SectionHeading
              eyebrow="Student Wellness"
              title="Mental Health is as Important as Academic Success"
              align="left"
            />
            <p className="text-[#252B32]/70 text-base leading-relaxed mb-8">
              We are one of the few schools in the region to treat student mental wellness as a core
              educational responsibility. Our structured wellness programme includes daily meditation,
              guided breathing, yoga sessions and regular emotional well-being check-ins.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
              {FEATURES.map(({ Icon, title, desc }) => (
                <div key={title} className="flex gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#315C46]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-[#315C46]" />
                  </div>
                  <div>
                    <div className="font-semibold text-[#142B4A] text-sm">{title}</div>
                    <div className="text-[#252B32]/60 text-xs mt-1 leading-relaxed">{desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/meditation" className="btn-outline">
              Our Wellness Programme <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
