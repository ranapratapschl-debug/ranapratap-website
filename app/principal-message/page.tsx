import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { UserCircle, Quote, BookOpen, Heart, Users, Star } from "lucide-react";

export const metadata: Metadata = {
  title: "Principal's Message",
  description: "A personal message from the Principal of Rana Pratap Higher Secondary School.",
};

const HIGHLIGHTS = [
  {
    Icon: BookOpen,
    title: "Academic Vision",
    desc: "Rigorous, relevant and joyful learning that builds lasting knowledge.",
  },
  {
    Icon: Heart,
    title: "Student Well-being",
    desc: "Every student's emotional health is a school priority.",
  },
  {
    Icon: Users,
    title: "Partnership",
    desc: "Parents, teachers and students — a united community of learners.",
  },
  {
    Icon: Star,
    title: "Excellence",
    desc: "Setting high expectations while supporting every student's growth.",
  },
];

export default function PrincipalMessagePage() {
  return (
    <>
      <PageHero
        eyebrow="Principal's Message"
        title="Leading With Purpose & Compassion"
        crumbs={[{ label: "Principal's Message" }]}
      />

      <section className="section-padding bg-[#FAF7F0]">
        <div className="container-custom max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Profile card */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-8 border border-[#142B4A]/8 text-center sticky top-24">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#E99A35] to-[#c47d1c] mx-auto mb-5 flex items-center justify-center">
                  <UserCircle className="w-16 h-16 text-white/70" />
                </div>
                <h2 className="font-serif text-xl font-bold text-[#142B4A]">
                  [Principal's Name]
                </h2>
                <p className="text-[#E99A35] text-sm font-medium mt-1">Principal</p>
                <p className="text-[#252B32]/60 text-sm mt-1">
                  Rana Pratap Higher Secondary School
                </p>
                <div className="mt-4 pt-4 border-t border-[#142B4A]/8 space-y-1.5 text-left">
                  <div className="text-[#252B32]/50 text-xs">
                    <span className="font-medium text-[#252B32]/70">Qualification:</span>{" "}
                    [M.Ed / M.A. / B.Ed — to be updated]
                  </div>
                  <div className="text-[#252B32]/50 text-xs">
                    <span className="font-medium text-[#252B32]/70">Experience:</span>{" "}
                    [X years — to be updated]
                  </div>
                </div>
              </div>
              <p className="text-[#252B32]/30 text-xs text-center mt-3">
                * Replace with principal's actual photograph and details.
              </p>
            </div>

            {/* Message content */}
            <div className="lg:col-span-2">
              <Quote className="w-10 h-10 text-[#E99A35]/30 mb-4" />
              <h2 className="font-serif text-2xl font-bold text-[#142B4A] mb-6 leading-tight">
                A school is only as strong as its community.
              </h2>

              <div className="space-y-5 text-[#252B32]/70 leading-relaxed">
                <p>Dear Students, Parents, and Members of Our School Community,</p>
                <p>
                  [This is a placeholder for the Principal's personal welcome message. Please
                  replace this with the genuine message from the school's principal.]
                </p>
                <p>
                  It is my privilege and honour to serve as the Principal of Rana Pratap Higher
                  Secondary School — an institution built not just on academic ambition but on a
                  deep and abiding respect for children as whole human beings.
                </p>
                <p>
                  [Principal's thoughts on academic vision and student development philosophy — to
                  be completed with actual principal's words.]
                </p>
                <p>
                  [Principal's views on the teacher-parent partnership and how the school
                  community works together — to be completed.]
                </p>
                <p>
                  I believe deeply that discipline and mental health are not opposing forces. When
                  students feel respected, valued and emotionally safe, they naturally embrace
                  structure, responsibility and academic excellence. That is the culture we build
                  every day.
                </p>
                <p>
                  [Principal's views on holistic development and Indian heritage — to be
                  completed.]
                </p>
                <p>
                  To our students: You are more capable than you realise. Come to us with your
                  questions, your struggles and your dreams. We are here to walk beside you.
                </p>
                <p>
                  To our parents: Thank you for your trust. This school succeeds because of your
                  partnership. Let us continue to build, together, the future our children deserve.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#142B4A]/8">
                <div className="font-serif text-lg font-bold text-[#142B4A]">
                  [Principal's Name]
                </div>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HIGHLIGHTS.map(({ Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white/8 border border-white/12 rounded-xl p-7 text-center"
              >
                <div className="w-11 h-11 rounded-full bg-[#E99A35]/20 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-5 h-5 text-[#E99A35]" />
                </div>
                <h3 className="text-white font-semibold text-sm mb-2">{title}</h3>
                <p className="text-white/55 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
