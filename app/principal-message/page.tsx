import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import LeaderPhoto from "@/components/LeaderPhoto";
import { SCHOOL_INFO } from "@/lib/data";
import { Quote, BookOpen, Heart, Users, Star, Phone, Mail, Clock, MapPin, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Principal's Message",
  description:
    "A message from Mrs. Poonam Sishodia, Principal of Rana Pratap Higher Secondary School, Lohia Nagar, Ghaziabad.",
};

const PRINCIPAL = {
  name: "Mrs. Poonam Sishodia",
  title: "Principal",
  quote: "Education is one thing no one can take away from you.",
};

const DETAILS = [
  { label: "Designation", value: "Principal" },
  { label: "School", value: "Rana Pratap Higher Secondary School" },
  { label: "Established", value: SCHOOL_INFO.established },
  { label: "Classes", value: SCHOOL_INFO.classes },
  { label: "Curriculum", value: SCHOOL_INFO.affiliation },
  { label: "Session", value: SCHOOL_INFO.academicSession },
];

const MESSAGE = [
  "Dear Parents, Students and Well-Wishers,",
  "It is with great pride and joy that I welcome you to Rana Pratap Higher Secondary School. Since 1982, our school has stood for quality education, strong values and genuine care for every child who walks through our gates.",
  "We believe that every child is unique and has the potential to shine. Our aim is to provide an environment where students learn with curiosity, think independently, and grow into confident, responsible and compassionate individuals. Alongside a strong CBSE-pattern curriculum, we place equal emphasis on discipline, good manners, sports, cultural activities and the timeless values of our Indian heritage.",
  "Our dedicated teachers work tirelessly to make learning meaningful and joyful. They know each student personally, encourage them through challenges and celebrate every achievement, big or small. From our youngest learners in Nursery to our students preparing for their Class 10 board examinations, each child receives the attention and guidance they deserve.",
  "Education is a partnership. A child flourishes when the school and the family walk together. I warmly invite parents to stay involved, share their thoughts with us and support their children's learning at home.",
  "To my dear students: work hard, stay honest, respect your elders and never stop asking questions. Remember that true success lies not only in marks but in becoming a good human being.",
  "I thank our Chairman, Mr. Bhanu Pratap Singh, our management and our entire school family for their constant support and vision. Together, let us continue the legacy of our founder, Late Shri Thakur Vikram Singh, and build a brighter future for our children.",
  "With best wishes and blessings,",
];

const HIGHLIGHTS = [
  { Icon: BookOpen, title: "Academic Vision", desc: "Strong fundamentals and joyful learning that build lasting knowledge." },
  { Icon: Heart, title: "Student Well-being", desc: "Every child's happiness and emotional health is a priority." },
  { Icon: Users, title: "Partnership", desc: "Parents, teachers and students as one united community." },
  { Icon: Star, title: "Values & Discipline", desc: "Character, good manners and respect alongside academics." },
];

export default function PrincipalMessagePage() {
  return (
    <>
      <PageHero
        eyebrow="Principal's Message"
        title="Nurturing Every Child With Care and Values"
        crumbs={[{ label: "Principal's Message" }]}
      />

      <section className="section-padding bg-[#FAF7F0]">
        <div className="container-custom max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 items-start">
            {/* Profile card */}
            <div className="lg:col-span-1 min-w-0">
              <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#142B4A]/8 text-center lg:sticky lg:top-24 max-w-sm mx-auto w-full">
                <LeaderPhoto match="principal" alt={`${PRINCIPAL.name}, Principal`} />
                <h2 className="text-xl font-bold text-[#142B4A] mt-5">{PRINCIPAL.name}</h2>
                <p className="text-[#E99A35] text-sm font-semibold mt-1">{PRINCIPAL.title}</p>

                <dl className="mt-5 pt-4 border-t border-[#142B4A]/8 space-y-2 text-left">
                  {DETAILS.map((d) => (
                    <div key={d.label} className="flex justify-between gap-3 text-xs">
                      <dt className="font-semibold text-[#142B4A]/70 shrink-0">{d.label}</dt>
                      <dd className="text-[#252B32]/65 text-right">{d.value}</dd>
                    </div>
                  ))}
                </dl>

                <blockquote className="mt-5 rounded-xl bg-[#E99A35]/10 border border-[#E99A35]/25 p-4 text-sm italic text-[#142B4A]">
                  &ldquo;{PRINCIPAL.quote}&rdquo;
                </blockquote>
              </div>
            </div>

            {/* Message */}
            <div className="lg:col-span-2 min-w-0">
              <Quote aria-hidden="true" className="w-10 h-10 text-[#E99A35]/30 mb-4" />
              <h2 className="section-title mb-6" style={{ fontSize: "clamp(24px, 3vw, 32px)" }}>
                From the Principal&apos;s Desk
              </h2>

              <div className="space-y-5 text-[#252B32]/75 leading-relaxed" style={{ textAlign: "justify" }}>
                {MESSAGE.map((p, i) => (
                  <p key={i} className={i === 0 || i === MESSAGE.length - 1 ? "font-medium text-[#142B4A]" : ""}>
                    {p}
                  </p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-[#142B4A]/8">
                <div className="text-lg font-bold text-[#142B4A]">{PRINCIPAL.name}</div>
                <div className="text-[#E99A35] text-sm font-medium mt-1">
                  Principal, Rana Pratap Higher Secondary School
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="section-padding bg-[#142B4A]">
        <div className="container-custom">
          <div className="text-center mb-10">
            <span className="eyebrow">Our Focus</span>
            <h2 className="section-title light">What We Stand For</h2>
            <span className="heading-line center" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HIGHLIGHTS.map(({ Icon, title, desc }) => (
              <div key={title} className="bg-white/8 border border-white/12 rounded-xl p-6 sm:p-7 text-center">
                <div className="w-11 h-11 rounded-full bg-[#E99A35]/20 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-5 h-5 text-[#E99A35]" />
                </div>
                <h3 className="text-white font-semibold text-sm mb-2">{title}</h3>
                <p className="text-white/60 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact the Principal's office */}
      <section className="section-padding bg-[#FAF7F0]">
        <div className="container-custom max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl border border-[#142B4A]/8 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#142B4A] mb-5">Meet the Principal</h2>
            <p className="text-[#252B32]/70 text-sm leading-relaxed mb-6">
              Parents are welcome to meet the Principal on working days during office hours. Please
              contact the school office in advance to fix an appointment.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm mb-6">
              <li className="flex gap-3"><MapPin className="w-4 h-4 text-[#E99A35] shrink-0 mt-0.5" /><span className="text-[#252B32]/70">{SCHOOL_INFO.address}</span></li>
              <li className="flex gap-3"><Clock className="w-4 h-4 text-[#E99A35] shrink-0 mt-0.5" /><span className="text-[#252B32]/70">{SCHOOL_INFO.timings}</span></li>
              <li className="flex gap-3"><Phone className="w-4 h-4 text-[#E99A35] shrink-0 mt-0.5" /><a href={`tel:${SCHOOL_INFO.phone}`} className="text-[#252B32]/70 hover:text-[#E99A35]">{SCHOOL_INFO.phone}</a></li>
              <li className="flex gap-3"><Mail className="w-4 h-4 text-[#E99A35] shrink-0 mt-0.5" /><a href={`mailto:${SCHOOL_INFO.email}`} className="text-[#252B32]/70 hover:text-[#E99A35] break-all">{SCHOOL_INFO.email}</a></li>
            </ul>
            <Link href="/contact" className="btn-navy">
              Contact the School Office <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
