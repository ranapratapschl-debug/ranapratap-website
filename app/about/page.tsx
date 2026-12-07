import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { SCHOOL_TIMELINE } from "@/lib/data";

export const metadata: Metadata = {
  title: "About the School",
  description:
    "Learn about Rana Pratap Higher Secondary School — our history, vision, mission and educational philosophy.",
};

const VALUES = [
  { title: "Truth", desc: "Honesty and integrity in all actions, big and small." },
  { title: "Discipline", desc: "Respect for order, time and commitment to goals." },
  { title: "Compassion", desc: "Empathy for others, generosity of spirit." },
  { title: "Excellence", desc: "Striving for the highest in academics and character." },
  { title: "Heritage", desc: "Pride in Indian culture and its timeless wisdom." },
  { title: "Wellness", desc: "Care for one's body, mind and inner peace." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A School Built on Values, Excellence & Heritage"
        subtitle="Our journey, vision and the philosophy that drives everything we do."
        crumbs={[{ label: "About the School" }]}
      />

      {/* Introduction */}
      <section className="section-padding bg-[#FAF7F0]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-[#E99A35] font-semibold text-sm uppercase tracking-widest">
                Our School
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#142B4A] mt-3 mb-5">
                Introduction & History
              </h2>
              <div className="section-divider mb-6" />
              <p className="text-[#252B32]/70 leading-relaxed mb-4">
                Rana Pratap Higher Secondary School was founded in 1982 by Late Thakur Vikram
                Singh with a singular vision: to create an educational institution that combines
                academic rigour with Indian cultural values, student wellness and character
                development.
              </p>
              <p className="text-[#252B32]/70 leading-relaxed mb-4">
                Named after the legendary Maharana Pratap — a symbol of courage, determination
                and unyielding integrity — our school aspires to embody those very qualities in
                every student who passes through its doors.
              </p>
              <p className="text-[#252B32]/70 leading-relaxed">
                A co-educational, English-medium private day school following the U.P. State
                Board, we offer classes from Nursery to Class 10 in Block D, Sector 8, Lohia
                Nagar, Ghaziabad. Our academic session runs from April to March.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-[#142B4A] to-[#315C46] h-80 flex items-center justify-center relative">
              {/* Real school emblem */}
              <div className="relative w-52 h-52">
                <Image
                  src="/logo-emblem.png"
                  alt="Rana Pratap Hr Sec School emblem"
                  fill
                  className="object-contain drop-shadow-2xl"
                />
              </div>
              {/* Subtle ring decoration */}
              <div className="absolute inset-0 rounded-2xl border-2 border-white/10" />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-[#142B4A]">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white/8 border border-white/12 rounded-2xl p-6 sm:p-10">
              <div className="w-12 h-12 rounded-full bg-[#E99A35]/20 flex items-center justify-center mb-6">
                <span className="text-2xl">🎯</span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-white mb-4">Our Vision</h2>
              <p className="text-white/70 leading-relaxed">
                To be the leading school in the region for holistic, values-based education — where
                every student graduates as a confident, compassionate and capable individual, deeply
                rooted in Indian heritage and prepared for the demands of modern life.
              </p>
            </div>
            <div className="bg-white/8 border border-white/12 rounded-2xl p-6 sm:p-10">
              <div className="w-12 h-12 rounded-full bg-[#E99A35]/20 flex items-center justify-center mb-6">
                <span className="text-2xl">🌱</span>
              </div>
              <h2 className="font-serif text-2xl font-bold text-white mb-4">Our Mission</h2>
              <p className="text-white/70 leading-relaxed">
                To provide a nurturing, disciplined and inspiring learning environment where
                academic excellence is pursued alongside emotional wellness, cultural awareness and
                spiritual development — preparing students not just for examinations but for life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Educational Philosophy */}
      <section className="section-padding bg-[#FAF7F0]">
        <div className="container-custom max-w-3xl mx-auto text-center">
          <span className="text-[#E99A35] font-semibold text-sm uppercase tracking-widest">
            Philosophy
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#142B4A] mt-3 mb-5">
            Our Educational Philosophy
          </h2>
          <div className="section-divider mx-auto mb-8" />
          <p className="text-[#252B32]/70 text-lg leading-relaxed mb-6">
            We believe every child arrives with unique gifts, and our role is to discover and
            develop those gifts. Education, in our view, is a sacred responsibility — not merely
            instruction, but the kindling of curiosity, the building of character and the
            awakening of inner potential.
          </p>
          <p className="text-[#252B32]/70 leading-relaxed">
            Drawing from the best of modern pedagogy and timeless Indian wisdom, we have created a
            learning environment where rigour and compassion coexist, where discipline and joy are
            not opposites, and where every student feels seen, valued and supported.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding" style={{ background: "#F0EAD8" }}>
        <div className="container-custom">
          <SectionHeading
            eyebrow="School Values"
            title="The Values We Stand For"
            subtitle="Six core values guide every decision, every interaction and every programme at our school."
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-xl p-6 border border-[#142B4A]/8 card-hover text-center"
              >
                <h3 className="font-serif text-lg font-bold text-[#142B4A] mb-3">{v.title}</h3>
                <p className="text-[#252B32]/65 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-[#FAF7F0]">
        <div className="container-custom max-w-3xl mx-auto">
          <SectionHeading
            eyebrow="Our Journey"
            title="School Timeline"
            subtitle="Milestones that have shaped who we are today."
          />
          <div className="space-y-8">
            {SCHOOL_TIMELINE.map((item, i) => (
              <div key={item.year} className="flex gap-6 relative timeline-item pl-6 border-l-2 border-[#E99A35]/30">
                <div className="absolute -left-3 top-4 w-5 h-5 rounded-full bg-[#E99A35] border-2 border-white shadow" />
                <div className="pt-2">
                  <span className="text-[#E99A35] font-bold text-sm">{item.year}</span>
                  <h3 className="font-semibold text-[#142B4A] mt-1">{item.title}</h3>
                  <p className="text-[#252B32]/65 text-sm mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mental Health commitment */}
      <section className="section-padding bg-[#315C46]">
        <div className="container-custom max-w-2xl mx-auto text-center">
          <span className="text-[#E99A35] font-semibold text-sm uppercase tracking-widest">
            Our Commitment
          </span>
          <h2 className="font-serif text-3xl font-bold text-white mt-3 mb-5">
            Mental Health & Emotional Well-being
          </h2>
          <div className="section-divider mx-auto mb-6" />
          <p className="text-white/75 leading-relaxed mb-4">
            We firmly believe that academic success built on a foundation of anxiety and stress is
            not true success. That is why student mental well-being is not an afterthought — it is
            a core pillar of our educational model.
          </p>
          <p className="text-white/75 leading-relaxed">
            From daily meditation to teacher training in emotional awareness, we have built a school
            culture where it is safe to feel, to ask for help and to grow at one's own pace.
          </p>
          <p className="text-white/40 text-xs mt-6">
            Note: Our wellness programme is a supportive educational initiative and does not replace
            professional mental health care.
          </p>
        </div>
      </section>
    </>
  );
}
