import Link from "next/link";
import { ArrowRight, Monitor, BookOpen, Laptop, Trophy, Bus, Droplets, Shield, Sparkles, Music } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Monitor,
  BookOpen,
  Laptop,
  Trophy,
  Bus,
  Droplets,
  Shield,
  Sparkles,
  Music,
};

const FACILITIES = [
  { icon: "Monitor", label: "Smart Classrooms", color: "#142B4A" },
  { icon: "BookOpen", label: "Library", color: "#315C46" },
  { icon: "Laptop", label: "Computer Lab", color: "#142B4A" },
  { icon: "Trophy", label: "Sports Facilities", color: "#315C46" },
  { icon: "Bus", label: "Transportation", color: "#142B4A" },
  { icon: "Droplets", label: "Drinking Water", color: "#315C46" },
  { icon: "Sparkles", label: "Meditation Centre", color: "#142B4A" },
  { icon: "Music", label: "Cultural Hall", color: "#315C46" },
  { icon: "Shield", label: "Safe Campus", color: "#142B4A" },
];

export default function HomeFacilities() {
  return (
    <section className="section-padding bg-[#FAF7F0]">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Our Campus"
          title="Everything Your Child Needs to Learn and Grow"
          subtitle="Our school campus is designed to support every dimension of student growth — academic, physical, creative and spiritual."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-5">
          {FACILITIES.map(({ icon, label, color }) => {
            const Icon = ICON_MAP[icon] || Monitor;
            return (
              <div
                key={label}
                className="bg-white rounded-xl p-6 border border-[#142B4A]/8 card-hover text-center"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: `${color}15` }}
                >
                  <Icon
                    className="w-6 h-6"
                    style={{ color }}
                  />
                </div>
                <h3 className="font-semibold text-[#142B4A] text-sm">{label}</h3>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link href="/facilities" className="btn-outline">
            View All Facilities <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
