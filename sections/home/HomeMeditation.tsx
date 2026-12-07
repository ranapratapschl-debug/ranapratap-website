import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const PROGRAMMES = [
  "Guided morning meditation sessions",
  "Pranayama (breathing exercises)",
  "Mindfulness and concentration training",
  "Yoga and physical wellness",
  "Stress management workshops",
  "Emotional awareness activities",
];

const PHOTOS = [
  "/photos/meditation/international-yoga-day-photo-whatsapp-image-2025-06-21-at-10-47-26-am-1.jpeg",
  "/photos/meditation/international-yoga-day-photo-whatsapp-image-2025-06-21-at-10-47-27-am-1.jpeg",
  "/photos/meditation/international-yoga-day-photo-whatsapp-image-2025-06-21-at-10-47-28-am-1.jpeg",
  "/photos/meditation/international-yoga-day-photo-whatsapp-image-2025-06-21-at-10-47-28-am.jpeg",
];

export default function HomeMeditation() {
  return (
    <section className="section-padding" style={{ background: "#F0EAD8" }}>
      <div className="container-custom">
        <SectionHeading
          eyebrow="Meditation & Mindfulness"
          title="A School That Teaches Inner Peace"
          subtitle="Our dedicated Meditation Centre runs structured, age-appropriate programmes that help students develop focus, calm and self-awareness."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Programme list */}
          <div className="lg:col-span-1 bg-white rounded-2xl p-7 border border-[#142B4A]/8">
            <h3 className="font-serif text-lg font-bold text-[#142B4A] mb-5">Our Programmes</h3>
            <ul className="space-y-3">
              {PROGRAMMES.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#315C46]/15 flex items-center justify-center shrink-0 mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#315C46]" />
                  </div>
                  <span className="text-[#252B32]/70 text-sm">{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-6 border-t border-[#142B4A]/8">
              <Link href="/meditation" className="btn-outline w-full text-center justify-center">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Photos — container has fallback bg so missing images degrade gracefully */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {PHOTOS.map((src, i) => (
              <div
                key={i}
                className={`rounded-xl overflow-hidden ${i === 0 ? "row-span-2" : ""}`}
                style={{
                  height: i === 0 ? "320px" : "150px",
                  background: "linear-gradient(135deg, #315C46, #142B4A)",
                }}
              >
                <Image
                  src={src}
                  alt="Meditation and yoga at school"
                  width={400}
                  height={i === 0 ? 320 : 150}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
