import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { SCHOOL_INFO } from "@/lib/data";

export default function HomeAdmissionCTA() {
  return (
    <section className="section-padding bg-gradient-to-br from-[#E99A35] to-[#c47d1c] relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/10" />
      <div className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full bg-white/10" />

      <div className="container-custom relative z-10 text-center">
        <span className="inline-block bg-white/20 text-white text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full mb-6 uppercase tracking-wider sm:tracking-widest">
          Admissions Open 2026–27
        </span>
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 max-w-3xl mx-auto leading-tight">
          Begin Your Child&apos;s Journey With Us.
        </h2>
        <p className="text-white/85 text-base sm:text-lg max-w-xl mx-auto mb-8 sm:mb-10">
          Seats are limited. Submit your enquiry today to secure your child&apos;s place in one of
          Ghaziabad&apos;s most values-focused schools, from Nursery to Class 10.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/admission"
            className="bg-white text-[#E99A35] hover:bg-[#FAF7F0] px-8 py-4 rounded font-bold text-sm transition-colors inline-flex items-center justify-center gap-2"
          >
            Apply for Admission <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={`tel:${SCHOOL_INFO.phone}`}
            className="bg-transparent border-2 border-white text-white hover:bg-white/15 px-8 py-4 rounded font-bold text-sm transition-colors inline-flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4" />
            Call Us Now
          </a>
        </div>
      </div>
    </section>
  );
}
