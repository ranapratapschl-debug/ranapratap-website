import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Ramayana & Indian Cultural Heritage",
  description:
    "Discover how Rana Pratap Higher Secondary School uses the Ramayana to teach timeless values and Indian cultural heritage.",
};

const LIFE_LESSONS = [
  {
    emoji: "🌸",
    value: "Truth & Honesty",
    lesson:
      "Lord Rama's unwavering commitment to truth — even when it meant great personal sacrifice — teaches students that integrity is the foundation of a worthwhile life.",
  },
  {
    emoji: "🙏",
    value: "Respect for Parents & Teachers",
    lesson:
      "Rama's obedience to his father Dasharatha and his devotion to his guru demonstrate the importance of honouring and learning from elders.",
  },
  {
    emoji: "⚔️",
    value: "Courage & Determination",
    lesson:
      "Facing enormous challenges with calmness and resolve — the Ramayana shows students that true courage is not the absence of fear but the decision to act rightly despite it.",
  },
  {
    emoji: "🌿",
    value: "Duty & Responsibility",
    lesson:
      "The concept of Dharma — doing one's duty faithfully — is central to the Ramayana and central to our character education programme.",
  },
  {
    emoji: "👑",
    value: "Leadership",
    lesson:
      "Rama's leadership style — serving others, consulting advisors, treating every individual with dignity — offers a timeless model for student leaders.",
  },
  {
    emoji: "💛",
    value: "Compassion",
    lesson:
      "From caring for the vanaras to treating even adversaries with fairness, compassion is woven into every chapter of the Ramayana.",
  },
  {
    emoji: "🤝",
    value: "Friendship & Loyalty",
    lesson:
      "The friendship of Rama and Hanuman, and the loyalty of Lakshmana, teach students that deep, selfless relationships are life's greatest treasure.",
  },
  {
    emoji: "🧘",
    value: "Self-Discipline",
    lesson:
      "Years in the forest, countless trials — the Ramayana demonstrates that self-discipline and patience are the keys to achieving any great purpose.",
  },
  {
    emoji: "🕊️",
    value: "Respect for Nature",
    lesson:
      "Rama's deep connection to the natural world reminds students of their responsibility towards the environment and all living creatures.",
  },
];

const PROGRAMME_ACTIVITIES = [
  "Ramayana storytelling sessions (weekly)",
  "Dramatic re-enactments of key stories",
  "Classroom discussions on values and their relevance today",
  "Annual Ramayana cultural programme",
  "Art and craft inspired by Ramayana themes",
  "Student essay and poetry competitions",
  "Guest sessions with cultural scholars",
  "Ramayana and moral values in morning assembly",
];

const RAMAYANA_PHOTOS = [
  "/photos/festivals/24-03-2023-navratri-dsc-1081.JPG",
  "/photos/festivals/24-03-2023-navratri-dsc-1082.JPG",
  "/photos/festivals/24-03-2023-navratri-dsc-1084.JPG",
  "/photos/festivals/24-03-2023-navratri-dsc-1085.JPG",
];

export default function RamayanPage() {
  return (
    <>
      <PageHero
        eyebrow="Ramayana & Indian Cultural Heritage"
        title="Learning Life's Greatest Values Through the Ramayana."
        subtitle="An educational and cultural programme that connects every student to India's most profound story."
        crumbs={[{ label: "Ramayana & Indian Heritage" }]}
      />

      {/* Introduction */}
      <section className="section-padding bg-[#FAF7F0]">
        <div className="container-custom max-w-3xl mx-auto text-center">
          <span className="text-[#E99A35] font-semibold text-sm uppercase tracking-widest">
            Introduction
          </span>
          <h2 className="font-serif text-3xl font-bold text-[#142B4A] mt-3 mb-5">
            What the Ramayana Means to Us
          </h2>
          <div className="section-divider mx-auto mb-6" />
          <p className="text-[#252B32]/70 leading-relaxed mb-5">
            The Ramayana is not simply an ancient Indian text. It is a living guide to human
            values — a story that has been treasured by countless generations precisely because it
            speaks to the deepest questions of how to live well, how to treat others and how to
            build a life of meaning.
          </p>
          <p className="text-[#252B32]/70 leading-relaxed">
            At Rana Pratap Higher Secondary School, we use the Ramayana as an educational
            framework to introduce students to values that no examination paper can test but that
            every successful life requires. This is education in its truest sense.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-[#142B4A]">
        <div className="container-custom">
          <SectionHeading
            eyebrow="Values & Life Lessons"
            title="Nine Values, One Epic Story"
            subtitle="Each story from the Ramayana becomes a window into a universal human value."
            light
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {LIFE_LESSONS.map(({ emoji, value, lesson }) => (
              <div
                key={value}
                className="bg-white/8 border border-white/12 rounded-2xl p-6 hover:border-[#E99A35]/40 transition-colors"
              >
                <div className="text-3xl mb-4">{emoji}</div>
                <h3 className="text-[#E99A35] font-bold text-base mb-3">{value}</h3>
                <p className="text-white/65 text-sm leading-relaxed">{lesson}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Programme */}
      <section className="section-padding bg-[#FAF7F0]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="text-[#E99A35] font-semibold text-sm uppercase tracking-widest">
                Our Initiative
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#142B4A] mt-3 mb-5 leading-tight">
                The Ramayana Cultural Learning Initiative
              </h2>
              <div className="section-divider mb-6" />
              <p className="text-[#252B32]/70 leading-relaxed mb-6">
                Our Ramayana Cultural Learning Initiative is woven into the school calendar. It
                is not an isolated event but an ongoing, evolving programme that grows with
                students as they mature and deepen their understanding.
              </p>
              <ul className="space-y-3">
                {PROGRAMME_ACTIVITIES.map((activity) => (
                  <li key={activity} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#E99A35]/20 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#E99A35]" />
                    </div>
                    <span className="text-[#252B32]/70 text-sm">{activity}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {RAMAYANA_PHOTOS.map((src, i) => (
                <div
                  key={i}
                  className="rounded-xl overflow-hidden"
                  style={{
                    height: i < 2 ? "190px" : "150px",
                    background: "linear-gradient(135deg, #E99A35 0%, #142B4A 100%)",
                  }}
                >
                  <Image
                    src={src}
                    alt="Ramayana cultural programme"
                    width={300}
                    height={200}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
              {/* Additional decorative cell */}
              <div
                className="rounded-xl bg-gradient-to-br from-[#E99A35] to-[#c47d1c] col-span-2 p-6 flex items-center gap-4"
              >
                <div className="text-4xl">🏹</div>
                <div>
                  <div className="text-white font-bold font-serif text-lg">Annual Cultural Programme</div>
                  <div className="text-white/70 text-sm mt-1">
                    Celebrated every year with drama, music and community participation
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cultural Celebrations */}
      <section className="section-padding" style={{ background: "#F0EAD8" }}>
        <div className="container-custom">
          <SectionHeading
            eyebrow="Celebrations"
            title="Festivals That Bring Heritage to Life"
            subtitle="Our school calendar includes rich celebrations of Indian festivals that allow students to experience, not just study, their heritage."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { name: "Diwali", desc: "Festival of light, knowledge and inner radiance" },
              { name: "Navratri", desc: "Nine nights honouring courage, creativity and devotion" },
              { name: "Hanuman Jayanti", desc: "Celebrating strength, service and devotion" },
              { name: "Janmashtami", desc: "The birth of Lord Krishna — joy, music and values" },
              { name: "Republic Day", desc: "National pride, discipline and civic values" },
              { name: "Independence Day", desc: "Gratitude for freedom and responsibility to nation" },
              { name: "Teachers Day", desc: "Reverence for the guru-shishya tradition" },
              { name: "Yoga Day", desc: "International Yoga Day with school-wide practices" },
            ].map((festival) => (
              <div
                key={festival.name}
                className="bg-white rounded-xl p-5 border border-[#E99A35]/20 card-hover text-center"
              >
                <h3 className="font-serif text-base font-bold text-[#142B4A] mb-2">
                  {festival.name}
                </h3>
                <p className="text-[#252B32]/60 text-xs leading-relaxed">{festival.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-[#E99A35] to-[#c47d1c]">
        <div className="container-custom text-center">
          <h2 className="font-serif text-3xl font-bold text-white mb-4">
            Raise a Child Who Knows Their Roots
          </h2>
          <p className="text-white/85 mb-8 max-w-lg mx-auto">
            Enrol your child in a school that values both academic achievement and cultural identity.
          </p>
          <Link
            href="/admission"
            className="bg-white text-[#E99A35] hover:bg-[#FAF7F0] px-8 py-4 rounded font-bold text-sm transition-colors inline-flex items-center gap-2"
          >
            Apply for Admission <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
