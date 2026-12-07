/* eslint-disable @next/next/no-img-element -- single static portrait */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { Quote } from "lucide-react";
import { FOUNDER_MESSAGE } from "@/lib/data";

export const metadata: Metadata = {
  title: "Founder's Message",
  description:
    "Rana Pratap Higher Secondary School was founded by Late Thakur Vikram Singh in 1982 in Lohia Nagar, Ghaziabad.",
};

export default function FounderMessagePage() {
  return (
    <>
      <PageHero
        eyebrow="Founder's Message"
        title="A Legacy of Dedication Since 1982"
        crumbs={[{ label: "Founder's Message" }]}
      />

      <section className="section-padding bg-[#FAF7F0]">
        <div className="container-custom max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            {/* Profile */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-6 border border-[#142B4A]/8 text-center lg:sticky lg:top-24">
                <img
                  src={FOUNDER_MESSAGE.image}
                  alt={`${FOUNDER_MESSAGE.founder}, founder of Rana Pratap Higher Secondary School`}
                  width={448}
                  height={384}
                  className="w-full h-auto rounded-xl mb-5"
                />
                <h2 className="text-xl font-bold text-[#142B4A]">{FOUNDER_MESSAGE.founder}</h2>
                <p className="text-[#E99A35] text-sm font-medium mt-1">Founder · Est. 1982</p>
                <p className="text-[#252B32]/60 text-sm mt-1">Rana Pratap Higher Secondary School</p>
              </div>
            </div>

            {/* Message */}
            <div className="lg:col-span-2">
              <Quote aria-hidden="true" className="w-10 h-10 text-[#E99A35]/30 mb-4" />
              <div className="space-y-5 text-[#252B32]/75 leading-relaxed" style={{ textAlign: "justify" }}>
                {FOUNDER_MESSAGE.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-[#142B4A]/8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { name: FOUNDER_MESSAGE.founder, role: "Founder (1982)" },
                  { name: FOUNDER_MESSAGE.chairman, role: "Chairman" },
                  { name: FOUNDER_MESSAGE.principal, role: "Principal" },
                ].map((p) => (
                  <div key={p.role}>
                    <div className="text-base font-bold text-[#142B4A]">{p.name}</div>
                    <div className="text-[#E99A35] text-sm font-medium mt-0.5">{p.role}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
