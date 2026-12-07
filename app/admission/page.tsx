import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import AdmissionForm from "./AdmissionForm";
import { CheckCircle, Users, BookOpen, Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Online Admission Enquiry",
  description:
    "Submit your child's admission enquiry for Rana Pratap Higher Secondary School. Apply for Nursery to Class 10.",
};

const WHY_CHOOSE = [
  {
    Icon: BookOpen,
    title: "U.P. State Board",
    desc: "English-medium education from Nursery to Class 10, session April to March.",
  },
  {
    Icon: Heart,
    title: "Student Wellness",
    desc: "Daily meditation, mindfulness and a school culture of emotional well-being.",
  },
  {
    Icon: Users,
    title: "Experienced Faculty",
    desc: "Qualified, dedicated teachers who know and care for every student.",
  },
  {
    Icon: CheckCircle,
    title: "Holistic Education",
    desc: "Indian heritage, sports, cultural activities and character development.",
  },
];

export default function AdmissionPage() {
  return (
    <>
      <PageHero
        eyebrow="Admissions 2026–27"
        title="Begin Your Child's Journey With Us"
        subtitle="Fill in the enquiry form below and our admissions team will contact you within one working day."
        crumbs={[{ label: "Online Admission Enquiry" }]}
      />

      <section className="section-padding bg-[#FAF7F0]">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
            {/* Why choose us */}
            <div className="lg:col-span-1 space-y-6 min-w-0">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[#142B4A] mb-3">
                  Why Choose Our School?
                </h2>
                <div className="section-divider mb-5" />
              </div>
              {WHY_CHOOSE.map(({ Icon, title, desc }) => (
                <div key={title} className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#E99A35]/15 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#E99A35]" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#142B4A] text-sm">{title}</h3>
                    <p className="text-[#252B32]/65 text-xs mt-1 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}

              <div className="bg-[#142B4A] rounded-xl p-6 mt-4">
                <h3 className="text-white font-semibold mb-3 text-sm">Admission Process</h3>
                <ol className="space-y-2.5">
                  {[
                    "Submit online enquiry",
                    "School contacts you",
                    "Visit school & meet team",
                    "Submit documents",
                    "Confirm admission",
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-[#E99A35] text-white text-xs flex items-center justify-center shrink-0 font-bold">
                        {i + 1}
                      </span>
                      <span className="text-white/70 text-xs">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2 min-w-0">
              <AdmissionForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
