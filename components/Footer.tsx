import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SCHOOL_INFO } from "@/lib/data";

// Social brand icons as inline SVGs
function IconFacebook({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}
function IconInstagram({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}
function IconYoutube({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}
function IconTwitterX({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-[#0d1f36] text-white">

      {/* ── Admission CTA bar ── */}
      <div className="bg-gradient-to-r from-[#E99A35] to-[#c47d1c]">
        <div className="container-custom py-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div
              style={{ position: "relative", width: "60px", height: "60px", flexShrink: 0, borderRadius: "50%", overflow: "hidden", background: "#fff", border: "2px solid rgba(255,255,255,0.9)", boxShadow: "0 4px 14px rgba(0,0,0,0.18)" }}
              className="hidden sm:block"
            >
              <Image src="/logo-emblem.png" alt="School emblem" fill sizes="60px" style={{ objectFit: "cover" }} />
            </div>
            <div>
              <h3 className="text-white text-lg font-bold font-serif leading-tight">
                Begin Your Child's Journey With Us
              </h3>
              <p className="text-white/80 text-sm mt-0.5">
                Admissions open for the 2026–27 academic session · Ghaziabad
              </p>
            </div>
          </div>
          <Link
            href="/admission"
            className="shrink-0 bg-white text-[#E99A35] px-7 py-3 rounded-lg font-bold text-sm hover:bg-[#FAF7F0] transition-colors shadow-md"
          >
            Apply for Admission
          </Link>
        </div>
      </div>

      {/* ── Main footer body ── */}
      <div className="container-custom py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Brand column with real banner logo */}
        <div>
          <Link href="/" className="inline-flex items-center gap-3 mb-5 group">
            <div
              style={{ position: "relative", width: "68px", height: "68px", flexShrink: 0, borderRadius: "50%", overflow: "hidden", background: "#fff", border: "2px solid #E99A35", boxShadow: "0 4px 16px rgba(233,154,53,0.3)" }}
            >
              <Image src="/logo-emblem.png" alt="Rana Pratap Hr Sec School emblem" fill sizes="68px" style={{ objectFit: "cover" }} />
            </div>
            <div className="leading-tight">
              <div className="text-white font-bold uppercase" style={{ fontSize: "15px", letterSpacing: "0.02em" }}>
                Rana Pratap Hr Sec School
              </div>
              <div className="text-[#E99A35] font-medium uppercase mt-1" style={{ fontSize: "10.5px", letterSpacing: "0.12em" }}>
                English Medium · Ghaziabad
              </div>
            </div>
          </Link>
          <p className="text-white/55 text-sm leading-relaxed mb-5">
            Nurturing confident minds, strong character and meaningful futures
            through academic excellence, Indian cultural values and holistic
            education in Ghaziabad.
          </p>
          {/* Social icons */}
          <div className="flex gap-2.5">
            {[
              { Icon: IconFacebook, href: SCHOOL_INFO.socialMedia.facebook, label: "Facebook" },
              { Icon: IconInstagram, href: SCHOOL_INFO.socialMedia.instagram, label: "Instagram" },
              { Icon: IconYoutube, href: SCHOOL_INFO.socialMedia.youtube, label: "YouTube" },
              { Icon: IconTwitterX, href: SCHOOL_INFO.socialMedia.twitter, label: "Twitter / X" },
            ]
              .filter(({ href }) => href && href !== "#") // only show accounts that have a real link
              .map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#E99A35] flex items-center justify-center transition-all hover:scale-110"
              >
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold text-xs uppercase tracking-widest mb-5 pb-2 border-b border-white/10">
            Quick Links
          </h4>
          <ul className="space-y-2.5">
            {[
              { label: "Home", href: "/" },
              { label: "About the School", href: "/about" },
              { label: "Founder's Message", href: "/founder-message" },
              { label: "Principal's Message", href: "/principal-message" },
              { label: "Notice Board", href: "/notice-board" },
              { label: "Photo Gallery", href: "/gallery" },
              { label: "Online Admission", href: "/admission" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-white/55 hover:text-[#E99A35] text-sm transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 rounded-full bg-[#E99A35]/40 group-hover:bg-[#E99A35] transition-colors" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Programmes */}
        <div>
          <h4 className="text-white font-semibold text-xs uppercase tracking-widest mb-5 pb-2 border-b border-white/10">
            Our Programmes
          </h4>
          <ul className="space-y-2.5">
            {[
              { label: "School Facilities", href: "/facilities" },
              { label: "Fee Structure",     href: "/fee-structure" },
              { label: "Meditation Centre", href: "/meditation" },
              { label: "Ramayana & Heritage", href: "/ramayana" },
              { label: "Student Wellness",  href: "/meditation#wellness" },
              { label: "Contact Us",        href: "/contact" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-white/55 hover:text-[#E99A35] text-sm transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 rounded-full bg-[#E99A35]/40 group-hover:bg-[#E99A35] transition-colors" />
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold text-xs uppercase tracking-widest mb-5 pb-2 border-b border-white/10">
            Contact Us
          </h4>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <MapPin className="w-4 h-4 text-[#E99A35] shrink-0 mt-0.5" />
              <span className="text-white/55 text-sm leading-relaxed">
                {SCHOOL_INFO.address}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone className="w-4 h-4 text-[#E99A35] shrink-0 mt-0.5" />
              <a
                href={`tel:${SCHOOL_INFO.phone}`}
                className="text-white/55 hover:text-[#E99A35] text-sm transition-colors"
              >
                {SCHOOL_INFO.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="w-4 h-4 text-[#E99A35] shrink-0 mt-0.5" />
              <a
                href={`mailto:${SCHOOL_INFO.email}`}
                className="text-white/55 hover:text-[#E99A35] text-sm transition-colors break-all"
              >
                {SCHOOL_INFO.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="w-4 h-4 text-[#E99A35] shrink-0 mt-0.5" />
              <span className="text-white/55 text-sm">{SCHOOL_INFO.timings}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/8">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div style={{ position: "relative", width: "28px", height: "28px", flexShrink: 0, borderRadius: "50%", overflow: "hidden", background: "#fff" }}>
              <Image src="/logo-emblem.png" alt="" fill sizes="28px" style={{ objectFit: "cover" }} />
            </div>
            <p className="text-white/35 text-xs">
              © {new Date().getFullYear()} Rana Pratap Hr Sec School, Ghaziabad. All rights reserved.
            </p>
          </div>
          <p className="text-white/25 text-xs">
            Curriculum: {SCHOOL_INFO.affiliation}
          </p>
        </div>
      </div>

    </footer>
  );
}
