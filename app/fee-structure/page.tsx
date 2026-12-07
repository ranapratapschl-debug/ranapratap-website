import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { FEE_STRUCTURE } from "@/lib/data";
import { Info, CreditCard, Calendar, ArrowRight, MessageCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Fee Structure",
  description:
    "Class-wise fee structure and payment details for Rana Pratap Higher Secondary School.",
};

const PAYMENT_METHODS = [
  "Cash at the school office",
  "NEFT / RTGS Bank Transfer",
  "UPI Payment",
  "Cheque / Demand Draft",
];

const INSTRUCTIONS = [
  "Admission fee is a one-time, non-refundable payment at the time of enrolment.",
  "Tuition fee is payable on a [monthly/quarterly/annual] basis as notified.",
  "Late payment will attract additional charges as per school policy.",
  "Fee receipts must be collected and preserved for all payments made.",
  "Fee concessions, if any, are granted as per school policy and subject to availability.",
  "All fee-related queries should be directed to the school accounts office.",
  "Fees are subject to revision at the discretion of the school management.",
  "No refund of tuition fee will be made once the academic session begins.",
];

export default function FeeStructurePage() {
  return (
    <>
      <PageHero
        eyebrow="Fee Structure"
        title="Transparent Fee Information"
        subtitle="A clear overview of all fees applicable for the current academic session."
        crumbs={[{ label: "Fee Structure" }]}
      />

      <section className="section-padding bg-[#FAF7F0]">
        <div className="container-custom">
          {/* Disclaimer */}
          <div className="bg-[#E99A35]/10 border border-[#E99A35]/30 rounded-xl p-5 mb-10 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#E99A35] shrink-0 mt-0.5" />
            <p className="text-[#252B32]/70 text-sm leading-relaxed">
              The fee amounts shown below are <strong>placeholder values</strong> pending official
              confirmation from the school administration. Please contact the school office for
              confirmed and up-to-date fee details.
            </p>
          </div>

          {/* Fee table */}
          <SectionHeading
            eyebrow="Academic Year 2026–27"
            title="Class-wise Fee Structure"
            align="left"
          />

          <div className="overflow-x-auto rounded-xl border border-[#142B4A]/12 shadow-sm mb-12">
            <table className="fee-table">
              <thead>
                <tr>
                  <th>Class</th>
                  <th>Admission Fee</th>
                  <th>Tuition Fee</th>
                  <th>Annual Charges</th>
                  <th>Exam Fee</th>
                  <th>Total (Annual)</th>
                </tr>
              </thead>
              <tbody>
                {FEE_STRUCTURE.map((row) => (
                  <tr key={row.class}>
                    <td className="font-medium text-[#142B4A]">{row.class}</td>
                    <td>{row.admissionFee}</td>
                    <td>{row.tuitionFee}</td>
                    <td>{row.annualCharges}</td>
                    <td>{row.examFee}</td>
                    <td className="font-semibold text-[#142B4A]">{row.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Payment methods */}
            <div className="bg-white rounded-2xl p-8 border border-[#142B4A]/8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-[#142B4A]/8 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-[#142B4A]" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#142B4A]">Payment Methods</h3>
              </div>
              <ul className="space-y-3">
                {PAYMENT_METHODS.map((m) => (
                  <li key={m} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-[#E99A35]" />
                    <span className="text-[#252B32]/70 text-sm">{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Payment schedule */}
            <div className="bg-white rounded-2xl p-8 border border-[#142B4A]/8">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-[#142B4A]/8 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-[#142B4A]" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#142B4A]">
                  Payment Schedule
                </h3>
              </div>
              <div className="space-y-4">
                {[
                  { term: "First Term", months: "[Month] to [Month]", due: "[Date]" },
                  { term: "Second Term", months: "[Month] to [Month]", due: "[Date]" },
                  { term: "Third Term", months: "[Month] to [Month]", due: "[Date]" },
                ].map((term) => (
                  <div
                    key={term.term}
                    className="flex items-center justify-between py-3 border-b border-[#142B4A]/6 last:border-0"
                  >
                    <div>
                      <div className="text-[#142B4A] font-medium text-sm">{term.term}</div>
                      <div className="text-[#252B32]/50 text-xs">{term.months}</div>
                    </div>
                    <div className="text-[#E99A35] font-semibold text-sm">Due: {term.due}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-white rounded-2xl p-8 border border-[#142B4A]/8 mb-10">
            <h3 className="font-serif text-lg font-bold text-[#142B4A] mb-5">
              Fee-Related Instructions
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {INSTRUCTIONS.map((inst, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#142B4A] text-white text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    {i + 1}
                  </div>
                  <p className="text-[#252B32]/65 text-sm leading-relaxed">{inst}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-r from-[#142B4A] to-[#315C46] rounded-2xl p-8 text-center">
            <MessageCircle className="w-10 h-10 text-[#E99A35] mx-auto mb-4" />
            <h3 className="text-white font-serif text-xl font-bold mb-3">
              Have Questions About Fees?
            </h3>
            <p className="text-white/70 text-sm mb-6">
              Contact our accounts office or submit an enquiry and we will get back to you promptly.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="btn-primary"
              >
                Contact Us <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/admission"
                className="btn-secondary"
              >
                Apply for Admission
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
