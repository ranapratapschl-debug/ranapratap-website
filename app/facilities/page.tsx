import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import {
  Monitor,
  BookOpen,
  Laptop,
  Trophy,
  Bus,
  Droplets,
  Sparkles,
  Music,
  Shield,
  FlaskConical,
  Trees,
} from "lucide-react";
import { FACILITIES } from "@/lib/data";

export const metadata: Metadata = {
  title: "School Facilities",
  description:
    "Facilities at Rana Pratap Higher Secondary School including smart classrooms, library, labs, sports, meditation centre and more.",
};

// Map icon string names to actual components
const ICON_COMPONENTS: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Monitor,
  BookOpen,
  Flask: FlaskConical,
  Laptop,
  Trophy,
  Trees: Trees,
  Bus,
  Droplets,
  Sparkles,
  Music,
  Shield,
};

const INFRA_PHOTOS = [
  "/photos/infrastructure/website-photo-whatsapp-image-2022-09-12-at-12-11-18-pm.jpeg",
  "/photos/infrastructure/website-photo-whatsapp-image-2022-09-12-at-12-11-41-pm.jpeg",
  "/photos/infrastructure/website-photo-whatsapp-image-2022-09-12-at-12-20-19-pm.jpeg",
  "/photos/infrastructure/website-photo-whatsapp-image-2022-09-12-at-12-20-55-pm.jpeg",
  "/photos/infrastructure/website-photo-whatsapp-image-2022-09-12-at-12-20-56-pm.jpeg",
  "/photos/infrastructure/website-photo-whatsapp-image-2022-09-12-at-12-12-19-pm.jpeg",
];

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Facilities"
        title="Every Resource, Every Student"
        subtitle="A campus designed to support academic achievement, physical wellness, creative expression and spiritual growth."
        crumbs={[{ label: "Facilities" }]}
      />

      {/* Facilities grid */}
      <section className="section-padding bg-[#FAF7F0]">
        <div className="container-custom">
          <SectionHeading
            eyebrow="Our Campus"
            title="Facilities That Support Every Child"
            subtitle="From smart classrooms to a dedicated meditation centre — every facility reflects our commitment to holistic education."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {FACILITIES.map((facility) => {
              const Icon = ICON_COMPONENTS[facility.icon] || Monitor;
              const bgColor = facility.color === "navy" ? "#142B4A" : "#315C46";
              return (
                <div
                  key={facility.id}
                  className="bg-white rounded-2xl p-7 border border-[#142B4A]/8 card-hover group"
                >
                  <div
                    className="w-13 h-13 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                    style={{
                      width: "52px",
                      height: "52px",
                      background: `${bgColor}15`,
                    }}
                  >
                    <Icon
                      className="w-6 h-6"
                      style={{ color: bgColor }}
                    />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#142B4A] mb-3">
                    {facility.title}
                  </h3>
                  <p className="text-[#252B32]/65 text-sm leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Photo showcase */}
      <section className="section-padding" style={{ background: "#F0EAD8" }}>
        <div className="container-custom">
          <SectionHeading
            eyebrow="Campus Gallery"
            title="A Glimpse of Our Campus"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {INFRA_PHOTOS.map((src, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden h-48 md:h-56 relative"
                style={{ background: "linear-gradient(135deg, #315C46, #142B4A)" }}
              >
                <Image
                  src={src}
                  alt="School campus"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-[#142B4A]">
        <div className="container-custom text-center">
          <h2 className="font-serif text-3xl font-bold text-white mb-4">
            See Our Campus in Person
          </h2>
          <p className="text-white/65 mb-8 max-w-lg mx-auto">
            We invite you to visit the school, meet our faculty and experience the campus for yourself.
          </p>
          <a href="/contact" className="btn-primary">
            Schedule a Visit
          </a>
        </div>
      </section>
    </>
  );
}
