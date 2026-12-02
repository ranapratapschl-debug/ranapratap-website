import { TESTIMONIALS } from "@/lib/data";
import SectionHeading from "@/components/SectionHeading";
import { Quote } from "lucide-react";

export default function HomeTestimonials() {
  return (
    <section className="section-padding bg-[#142B4A]">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Parents Say"
          subtitle="Families trust us with their most precious responsibility — here is what they experience."
          light
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white/8 border border-white/12 rounded-2xl p-7 relative"
            >
              <Quote className="w-8 h-8 text-[#E99A35]/30 mb-4" />
              <p className="text-white/75 text-sm leading-relaxed mb-6 italic">{t.text}</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E99A35] to-[#c47d1c] flex items-center justify-center text-white font-bold text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-white font-semibold text-sm">{t.name}</div>
                  <div className="text-white/50 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-white/30 text-xs mt-8">
          * Testimonials are placeholder content. Replace with genuine parent feedback.
        </p>
      </div>
    </section>
  );
}
