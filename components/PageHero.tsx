import Image from "next/image";
import Breadcrumb from "./Breadcrumb";

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
}

export default function PageHero({ eyebrow, title, subtitle, crumbs }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container-custom">

        {/* Top row: breadcrumb + mini emblem */}
        {crumbs && (
          <div className="flex items-center justify-between mb-6">
            <Breadcrumb crumbs={crumbs} />
            <div className="relative w-10 h-10 opacity-30 shrink-0 hidden sm:block">
              <Image
                src="/logo-emblem.png"
                alt="School emblem"
                fill
                className="object-contain brightness-0 invert"
              />
            </div>
          </div>
        )}

        {eyebrow && (
          <span className="inline-block text-[#E99A35] text-sm font-semibold uppercase tracking-widest mb-4">
            {eyebrow}
          </span>
        )}

        <h1 className="text-white font-serif text-[28px] sm:text-3xl md:text-4xl lg:text-5xl font-bold max-w-3xl leading-tight">
          {title}
        </h1>

        {subtitle && (
          <p className="text-white/68 text-base md:text-lg mt-4 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>

      {/* Decorative bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0,40 C360,10 1080,10 1440,40 L1440,40 L0,40 Z" fill="#FAF7F0" />
        </svg>
      </div>
    </section>
  );
}
