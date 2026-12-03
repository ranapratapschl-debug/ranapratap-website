import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { GraduationCap, Quote } from "lucide-react";

export const metadata: Metadata = {
  title: "Founder's Message",
  description: "A personal message from the Founder of Rana Pratap Higher Secondary School.",
};

export default function FounderMessagePage() {
  return (
    <>
      <PageHero
        eyebrow="Founder's Message"
        title="A Vision Born From Purpose"
        crumbs={[{ label: "Founder's Message" }]}
      />

      <section className="section-padding bg-[#FAF7F0]">
        <div className="container-custom max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-12 items-start">
            {/* Profile */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-8 border border-[#142B4A]/8 text-center sticky top-24">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#142B4A] to-[#315C46] mx-auto mb-5 flex items-center justify-center">
                  <GraduationCap className="w-14 h-14 text-white/60" />
                </div>
                <h2 className="font-serif text-xl font-bold text-[#142B4A]">
                  Late Thakur Vikram Singh
                </h2>
                <p className="text-[#E99A35] text-sm font-medium mt-1">Founder · Est. 1982</p>
                <p className="text-[#252B32]/60 text-sm mt-1">
                  Rana Pratap Higher Secondary School
                </p>
                <div className="mt-4 pt-4 border-t border-[#142B4A]/8">
                  <p className="text-[#252B32]/50 text-xs leading-relaxed">
                    [Brief educational qualifications and background — to be updated]
                  </p>
                </div>
              </div>
              <p className="text-[#252B32]/30 text-xs text-center mt-3">
                * Replace with founder's actual photograph and details.
              </p>
            </div>

            {/* Message */}
            <div className="lg:col-span-2">
              <div className="mb-8">
                <Quote className="w-10 h-10 text-[#E99A35]/30 mb-4" />
                <h2 className="font-serif text-2xl md:text-3xl font-bold text-[#142B4A] leading-tight">
                  "Education is not the filling of a pail, but the lighting of a fire."
                </h2>
              </div>

              <div className="space-y-5 text-[#252B32]/70 leading-relaxed">
                <p>
                  Dear Parents, Students, and Well-Wishers,
                </p>
                <p>
                  [This is a placeholder for the Founder's personal welcome message. Please
                  replace this with the genuine message from the school's founder.]
                </p>
                <p>
                  When I founded Rana Pratap Higher Secondary School, I carried with me a dream
                  — a dream of an institution that would refuse to see education as a transaction,
                  as a means to merely pass examinations or secure employment. I dreamed of a
                  school that would treat every child as a unique, precious individual with
                  limitless potential.
                </p>
                <p>
                  The name of our school is not coincidental. Maharana Pratap was a man who
                  refused to compromise his values, even under immense pressure. That spirit — of
                  integrity, of courage, of standing firm in one's beliefs — is what we wish to
                  nurture in every student.
                </p>
                <p>
                  [Founder's thoughts on the importance of Indian cultural values, discipline
                  and character building — to be completed with actual founder's words.]
                </p>
                <p>
                  [Founder's vision for the future of education and the role of this school in
                  the community — to be completed with actual founder's words.]
                </p>
                <p>
                  [Founder's closing thoughts and invitation to join the school's mission — to
                  be completed with actual founder's words.]
                </p>
                <p>
                  I invite you to walk this path with us. Together, we will shape not just
                  scholars but human beings of exceptional character.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#142B4A]/8">
                <div className="font-serif text-lg font-bold text-[#142B4A]">
                  Late Thakur Vikram Singh
                </div>
                <div className="text-[#E99A35] text-sm font-medium mt-1">
                  Founder (1982), Rana Pratap Higher Secondary School
                </div>
              </div>

              <div className="mt-6 p-4 bg-[#E99A35]/10 rounded-lg border border-[#E99A35]/20">
                <p className="text-[#252B32]/60 text-xs">
                  <strong>Note for school administration:</strong> This page contains placeholder
                  content. Please provide the founder's actual name, photograph, qualifications
                  and personal message to complete this section.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
