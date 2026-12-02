import SectionHeading from "@/components/SectionHeading";

const PILLARS = [
  {
    num: "01",
    title: "Intellectual Growth",
    desc: "Encouraging curiosity, critical thinking and a lifelong love of learning through a comprehensive, stimulating curriculum.",
  },
  {
    num: "02",
    title: "Emotional Intelligence",
    desc: "Teaching students to understand, manage and express emotions — foundational skills for success in life beyond school.",
  },
  {
    num: "03",
    title: "Cultural Roots",
    desc: "Grounding students in Indian heritage, classical values and the timeless wisdom of texts like the Ramayana.",
  },
  {
    num: "04",
    title: "Physical Vitality",
    desc: "Sports, yoga and regular physical activity to build health, teamwork, discipline and resilience.",
  },
  {
    num: "05",
    title: "Spiritual Awareness",
    desc: "Meditation and mindfulness to develop inner peace, self-awareness and a sense of purpose.",
  },
  {
    num: "06",
    title: "Social Responsibility",
    desc: "Community service, environmental awareness and civic values that build responsible, compassionate citizens.",
  },
];

export default function HomePhilosophy() {
  return (
    <section className="section-padding bg-[#142B4A]">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Our Philosophy"
          title="Education That Nurtures the Whole Child"
          subtitle="We go beyond textbooks. Our six-pillar educational philosophy ensures every student develops as a complete, confident and compassionate individual."
          light
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PILLARS.map((p) => (
            <div
              key={p.num}
              className="group border border-white/10 rounded-xl p-7 hover:border-[#E99A35]/50 hover:bg-white/5 transition-all"
            >
              <div className="text-[#E99A35]/30 font-bold text-4xl font-serif mb-4 group-hover:text-[#E99A35]/60 transition-colors">
                {p.num}
              </div>
              <h3 className="text-white font-semibold text-base mb-3">{p.title}</h3>
              <p className="text-white/55 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
