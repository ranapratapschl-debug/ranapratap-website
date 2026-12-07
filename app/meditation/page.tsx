import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { Sun, Brain, Heart, Shield, Star, Wind, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Meditation Centre & Student Wellness",
  description:
    "Our dedicated meditation centre and student wellness programme at Rana Pratap Hr Sec School. Beyond academics — nurturing peaceful minds.",
};

const PHILOSOPHY_POINTS = [
  "Teaching students mindfulness and self-awareness",
  "Developing concentration and mental focus",
  "Encouraging emotional balance and stability",
  "Helping students manage academic stress positively",
  "Building patience, discipline and inner positivity",
  "Creating a peaceful, supportive learning environment",
];

const PROGRAMMES = [
  {
    Icon: Sun,
    title: "Morning Meditation",
    desc: "Every school day begins with a 15-minute guided meditation session, setting a calm and focused tone for the day.",
    time: "Daily · 8:00 AM",
  },
  {
    Icon: Wind,
    title: "Pranayama",
    desc: "Structured breathing exercises teach students to regulate emotions and improve concentration.",
    time: "3× Weekly",
  },
  {
    Icon: Brain,
    title: "Mindfulness Activities",
    desc: "Age-appropriate mindfulness exercises integrated into classroom sessions and free periods.",
    time: "Weekly",
  },
  {
    Icon: Heart,
    title: "Yoga & Relaxation",
    desc: "Physical yoga sessions combining movement, breathing and stillness for body-mind integration.",
    time: "2× Weekly",
  },
  {
    Icon: Star,
    title: "Student Wellness Circles",
    desc: "Small-group check-ins where students can share, reflect and receive peer and teacher support.",
    time: "Monthly",
  },
  {
    Icon: Shield,
    title: "Concentration Training",
    desc: "Special exercises to extend attention spans, improve study habits and reduce exam anxiety.",
    time: "Weekly",
  },
];

const BENEFITS = [
  { title: "Better Concentration", value: "Improved focus and academic performance" },
  { title: "Emotional Resilience", value: "Ability to handle challenges calmly" },
  { title: "Stress Management", value: "Healthier response to academic pressure" },
  { title: "Self-Awareness", value: "Understanding one's own emotions and reactions" },
  { title: "Positive Thinking", value: "Optimism and growth mindset" },
  { title: "Classroom Engagement", value: "More present, participative students" },
];

const YOGA_PHOTOS = [
  "/photos/meditation/international-yoga-day-photo-whatsapp-image-2025-06-21-at-10-47-26-am-1.jpeg",
  "/photos/meditation/international-yoga-day-photo-whatsapp-image-2025-06-21-at-10-47-26-am.jpeg",
  "/photos/meditation/international-yoga-day-photo-whatsapp-image-2025-06-21-at-10-47-27-am-1.jpeg",
  "/photos/meditation/international-yoga-day-photo-whatsapp-image-2025-06-21-at-10-47-27-am.jpeg",
  "/photos/meditation/international-yoga-day-photo-whatsapp-image-2025-06-21-at-10-47-28-am-1.jpeg",
  "/photos/meditation/international-yoga-day-photo-whatsapp-image-2025-06-21-at-10-47-28-am.jpeg",
];

// CSS gradient fallback bg on every image container — no JS onError needed
const PHOTO_FALLBACK = "linear-gradient(135deg, #315C46 0%, #142B4A 100%)";

export default function MeditationPage() {
  return (
    <>
      <PageHero
        eyebrow="Meditation Centre & Student Wellness"
        title="Beyond Academics: Nurturing Peaceful Minds and Stronger Individuals."
        subtitle="Our school is committed to student mental wellness as a core educational responsibility."
        crumbs={[{ label: "Meditation Centre" }]}
      />

      {/* Intro */}
      <section className="section-padding bg-[#FAF7F0]">
        <div className="container-custom max-w-3xl mx-auto text-center">
          <span className="text-[#E99A35] font-semibold text-sm uppercase tracking-widest">
            Our Approach
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#142B4A] mt-3 mb-5 leading-tight">
            A School That Teaches You How to Be Still
          </h2>
          <div className="section-divider mx-auto mb-6" />
          <p className="text-[#252B32]/70 leading-relaxed mb-5">
            At Rana Pratap Hr Sec School, we believe the most important skill a student can develop
            is the ability to manage their own mind. Academic knowledge without inner stability is
            like a building without foundations.
          </p>
          <p className="text-[#252B32]/70 leading-relaxed mb-5">
            Our Meditation Centre and Student Wellness Programme is woven into the daily rhythm
            of school life, available to every student from Nursery to Class 10.
          </p>
          <div className="bg-[#E99A35]/10 border border-[#E99A35]/30 rounded-xl p-5 text-sm text-[#252B32]/65 text-left">
            <strong className="text-[#252B32]/80">Important note:</strong> Our wellness programme
            is an educational and preventative initiative. It does not replace professional mental
            health care.
          </div>
        </div>
      </section>

      {/* Philosophy + photos */}
      <section className="section-padding bg-[#315C46]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-[#E99A35] font-semibold text-sm uppercase tracking-widest">
                Philosophy
              </span>
              <h2 className="font-serif text-3xl font-bold text-white mt-3 mb-5">
                Our Meditation Philosophy
              </h2>
              <div className="h-0.5 w-16 rounded bg-[#E99A35] mb-6" />
              <ul className="space-y-3">
                {PHILOSOPHY_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#E99A35]/30 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#E99A35]" />
                    </div>
                    <span className="text-white/80 text-sm leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {YOGA_PHOTOS.slice(0, 4).map((src, i) => (
                <div
                  key={i}
                  className="rounded-xl overflow-hidden"
                  style={{
                    height: i < 2 ? "180px" : "140px",
                    background: PHOTO_FALLBACK,
                  }}
                >
                  <Image
                    src={src}
                    alt="Yoga and meditation at school"
                    width={300}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programmes */}
      <section className="section-padding bg-[#FAF7F0]">
        <div className="container-custom">
          <SectionHeading
            eyebrow="What We Offer"
            title="Meditation & Wellness Programmes"
            subtitle="Structured, age-appropriate programmes that run throughout the school calendar."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROGRAMMES.map(({ Icon, title, desc, time }) => (
              <div key={title} className="bg-white rounded-2xl p-7 border border-[#142B4A]/8 card-hover group">
                <div className="flex items-start justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#315C46]/12 flex items-center justify-center group-hover:bg-[#315C46] transition-colors">
                    <Icon className="w-6 h-6 text-[#315C46] group-hover:text-white transition-colors" />
                  </div>
                  <span className="text-[#E99A35] font-semibold text-xs bg-[#E99A35]/10 px-3 py-1 rounded-full">
                    {time}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#142B4A] mb-3">{title}</h3>
                <p className="text-[#252B32]/65 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding" style={{ background: "#F0EAD8" }}>
        <div className="container-custom">
          <SectionHeading eyebrow="Student Benefits" title="What Students Experience" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {BENEFITS.map(({ title, value }) => (
              <div key={title} className="bg-white rounded-xl p-6 border border-[#142B4A]/8 text-center card-hover">
                <div className="text-3xl mb-3">🌱</div>
                <h3 className="font-semibold text-[#142B4A] text-sm mb-2">{title}</h3>
                <p className="text-[#252B32]/60 text-xs leading-relaxed">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo gallery */}
      <section className="section-padding bg-[#FAF7F0]">
        <div className="container-custom">
          <SectionHeading eyebrow="Gallery" title="Meditation & Yoga in Action" />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {YOGA_PHOTOS.map((src, i) => (
              <div
                key={i}
                className="rounded-xl overflow-hidden relative h-48"
                style={{ background: PHOTO_FALLBACK }}
              >
                <Image
                  src={src}
                  alt="Meditation and yoga session"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-r from-[#315C46] to-[#142B4A]">
        <div className="container-custom text-center">
          <h2 className="font-serif text-3xl font-bold text-white mb-4">
            Give Your Child the Gift of Inner Peace
          </h2>
          <p className="text-white/70 mb-8 max-w-lg mx-auto text-base">
            Our wellness programme is a unique educational offering. Visit the school or submit an enquiry.
          </p>
          <Link href="/admission" className="btn-primary">
            Apply for Admission <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
