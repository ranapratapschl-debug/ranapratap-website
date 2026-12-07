"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";

/* ── Brand colours ── */
const NAVY    = "#142B4A";
const GOLD    = "#E99A35";

const NAV = [
  { label: "Home",         href: "/" },
  { label: "About Us",     href: "/about" },
  {
    label: "Academics",
    href: "#",
    children: [
      { label: "Facilities",          href: "/facilities" },
      { label: "Fee Structure",       href: "/fee-structure" },
      { label: "Meditation Centre",   href: "/meditation" },
      { label: "Ramayana & Heritage", href: "/ramayana" },
    ],
  },
  {
    label: "Messages",
    href: "#",
    children: [
      { label: "Founder's Message",   href: "/founder-message" },
      { label: "Principal's Message", href: "/principal-message" },
    ],
  },
  { label: "Notice Board", href: "/notice-board" },
  { label: "Gallery",      href: "/gallery" },
  { label: "Admissions",   href: "/admission" },
  { label: "Contact",      href: "/contact" },
];

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDrop,   setOpenDrop]   = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const openMenu  = (l: string) => { if (closeTimer.current) clearTimeout(closeTimer.current); setOpenDrop(l); };
  const closeMenu = ()           => { closeTimer.current = setTimeout(() => setOpenDrop(null), 180); };

  return (
    <>
      {/* ════════════════════════════════════
          TOP UTILITY BAR  (like DLF's green bar)
      ════════════════════════════════════ */}
      <div style={{ background: NAVY, color: "rgba(255,255,255,0.80)", fontSize: "12px", fontFamily: "Inter,system-ui,sans-serif" }}>
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 16px", height: "36px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
          {/* Left */}
          <div style={{ display: "flex", gap: "20px", alignItems: "center", whiteSpace: "nowrap", minWidth: 0 }}>
            <span className="topbar-hide-xs">📍 Lohia Nagar, Ghaziabad</span>
            <span className="topbar-hide-sm" style={{ opacity: 0.3 }}>|</span>
            <span className="topbar-hide-sm">🕐 Mon–Sat: 8:00 AM – 2:30 PM</span>
          </div>
          {/* Right */}
          <div style={{ display: "flex", gap: "16px", alignItems: "center", whiteSpace: "nowrap", marginLeft: "auto" }}>
            <a href="/contact" className="topbar-hide-sm" style={{ color: "rgba(255,255,255,0.75)", textDecoration: "none" }}>📞 Contact</a>
            <span className="topbar-hide-sm" style={{ opacity: 0.3 }}>|</span>
            <span
              style={{
                background: GOLD, color: "#fff",
                padding: "3px 12px", borderRadius: "4px",
                fontWeight: 600, fontSize: "11px", letterSpacing: "0.03em",
              }}
            >
              Admissions Open 2026–27
            </span>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════
          MAIN WHITE NAVBAR
      ════════════════════════════════════ */}
      <nav
        style={{
          position: "sticky", top: 0, zIndex: 100,
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #e5e7eb",
          boxShadow: scrolled ? "0 2px 16px rgba(0,0,0,0.08)" : "0 1px 4px rgba(0,0,0,0.04)",
          transition: "box-shadow 0.25s ease",
          fontFamily: "Inter,system-ui,sans-serif",
        }}
      >
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 clamp(12px, 3vw, 24px)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "68px", gap: "8px" }}>

            {/* ── LOGO ── */}
            <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none", flexShrink: 0 }}>
              <div style={{ position: "relative", width: "clamp(42px, 11vw, 52px)", height: "clamp(42px, 11vw, 52px)", borderRadius: "50%", overflow: "hidden", flexShrink: 0, border: `2px solid ${GOLD}`, boxShadow: "0 2px 10px rgba(233,154,53,0.25)" }}>
                <Image src="/logo-emblem.png" alt="School emblem" fill sizes="52px" style={{ objectFit: "cover" }} priority />
              </div>
              <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.25 }}>
                <span style={{ fontWeight: 700, fontSize: "clamp(13px, 3.8vw, 15px)", color: NAVY, letterSpacing: "-0.01em", whiteSpace: "nowrap" }}>
                  Rana Pratap Hr Sec School
                </span>
                <span style={{ fontWeight: 500, fontSize: "clamp(8.5px, 2.5vw, 10px)", color: GOLD, textTransform: "uppercase", letterSpacing: "0.1em", marginTop: "2px", whiteSpace: "nowrap" }}>
                  English Medium · Ghaziabad
                </span>
              </div>
            </Link>

            {/* ── DESKTOP NAV LINKS ── */}
            <div className="nav-desktop" style={{ alignItems: "center", gap: "6px" }}>
              {NAV.map((link) => {
                const isActive = pathname === link.href || (link.children?.some(c => c.href === pathname));
                const isAdmissions = link.label === "Admissions";

                return link.children ? (
                  <div
                    key={link.label}
                    style={{ position: "relative" }}
                    onMouseEnter={() => openMenu(link.label)}
                    onMouseLeave={closeMenu}
                  >
                    {/* Parent button */}
                    <button
                      style={{
                        display: "flex", alignItems: "center", gap: "4px",
                        padding: "9px 16px", borderRadius: "8px",
                        background: isActive ? `${NAVY}10` : "transparent",
                        border: "none", cursor: "pointer",
                        fontSize: "13.5px", fontWeight: isActive ? 600 : 500,
                        color: isActive ? NAVY : "#374151",
                        fontFamily: "Inter,system-ui,sans-serif",
                        transition: "all 0.15s",
                        whiteSpace: "nowrap",
                      }}
                      onMouseEnter={e => { (e.currentTarget).style.background = "#f3f4f6"; }}
                      onMouseLeave={e => { (e.currentTarget).style.background = isActive ? `${NAVY}10` : "transparent"; }}
                    >
                      {link.label}
                      <ChevronDown
                        style={{
                          width: 13, height: 13, opacity: 0.5,
                          transform: openDrop === link.label ? "rotate(180deg)" : "rotate(0)",
                          transition: "transform 0.2s",
                        }}
                      />
                    </button>

                    {/* Dropdown — DLF style: white bg, left border accent */}
                    {openDrop === link.label && (
                      <div
                        style={{
                          position: "absolute", top: "calc(100% + 4px)", left: 0,
                          minWidth: "210px", background: "#fff",
                          border: "1px solid #e5e7eb",
                          borderTop: `3px solid ${GOLD}`,
                          borderRadius: "0 0 8px 8px",
                          boxShadow: "0 8px 24px rgba(0,0,0,0.10)",
                          zIndex: 200,
                          animation: "ddIn 0.16s ease both",
                          overflow: "hidden",
                        }}
                        onMouseEnter={() => openMenu(link.label)}
                        onMouseLeave={closeMenu}
                      >
                        {link.children.map((c, i) => (
                          <Link
                            key={c.href}
                            href={c.href}
                            style={{
                              display: "block",
                              padding: "11px 18px",
                              fontSize: "13px", fontWeight: 500,
                              color: pathname === c.href ? GOLD : "#374151",
                              background: pathname === c.href ? "#fef9f0" : "transparent",
                              textDecoration: "none",
                              borderBottom: i < link.children!.length - 1 ? "1px solid #f3f4f6" : "none",
                              transition: "all 0.15s",
                              fontFamily: "Inter,system-ui,sans-serif",
                            }}
                            onMouseEnter={e => { const el = e.currentTarget; el.style.background = "#fef9f0"; el.style.color = GOLD; el.style.paddingLeft = "22px"; }}
                            onMouseLeave={e => { const el = e.currentTarget; el.style.background = pathname === c.href ? "#fef9f0" : "transparent"; el.style.color = pathname === c.href ? GOLD : "#374151"; el.style.paddingLeft = "18px"; }}
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  /* Regular link — Admissions gets filled pill like DLF */
                  <Link
                    key={link.href}
                    href={link.href}
                    style={{
                      display: "inline-block",
                      padding: isAdmissions ? "10px 20px" : "9px 16px",
                      borderRadius: isAdmissions ? "6px" : "6px",
                      fontSize: "13.5px",
                      fontWeight: isActive || isAdmissions ? 600 : 500,
                      color: isAdmissions ? "#fff" : isActive ? NAVY : "#374151",
                      background: isAdmissions ? GOLD : isActive ? `${NAVY}10` : "transparent",
                      textDecoration: "none",
                      transition: "all 0.18s",
                      whiteSpace: "nowrap",
                      boxShadow: isAdmissions ? "0 2px 8px rgba(233,154,53,0.30)" : "none",
                      fontFamily: "Inter,system-ui,sans-serif",
                    }}
                    onMouseEnter={e => {
                      const el = e.currentTarget;
                      if (isAdmissions) { el.style.background = "#c47d1c"; el.style.boxShadow = "0 4px 12px rgba(233,154,53,0.4)"; }
                      else { el.style.background = "#f3f4f6"; el.style.color = NAVY; }
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget;
                      if (isAdmissions) { el.style.background = GOLD; el.style.boxShadow = "0 2px 8px rgba(233,154,53,0.30)"; }
                      else { el.style.background = isActive ? `${NAVY}10` : "transparent"; el.style.color = isActive ? NAVY : "#374151"; }
                    }}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>

            {/* ── MOBILE HAMBURGER ── */}
            <button
              className="mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
              style={{ background: "none", border: "none", cursor: "pointer", padding: "8px", color: NAVY }}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* ── MOBILE OVERLAY ── */}
      {mobileOpen && (
        <div
          style={{ position: "fixed", inset: 0, zIndex: 90, background: "rgba(0,0,0,0.45)", backdropFilter: "blur(3px)" }}
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ── MOBILE DRAWER ── */}
      <div
        style={{
          position: "fixed", top: 0, right: 0, height: "100%", zIndex: 110,
          width: "min(300px, 86vw)", background: "#fff",
          boxShadow: "-4px 0 28px rgba(0,0,0,0.14)",
          transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
          visibility: mobileOpen ? "visible" : "hidden",
          transition: mobileOpen
            ? "transform 0.3s cubic-bezier(0.4,0,0.2,1)"
            : "transform 0.3s cubic-bezier(0.4,0,0.2,1), visibility 0s linear 0.3s",
          overflowY: "auto", fontFamily: "Inter,system-ui,sans-serif",
        }}
      >
        {/* Drawer top */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 18px", borderBottom: "1px solid #f3f4f6", background: NAVY }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "50%", overflow: "hidden", position: "relative", flexShrink: 0, border: `2px solid ${GOLD}` }}>
              <Image src="/logo-emblem.png" alt="Emblem" fill sizes="36px" style={{ objectFit: "cover" }} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "12.5px", color: "#fff" }}>Rana Pratap Hr Sec School</div>
              <div style={{ fontSize: "9px", fontWeight: 600, color: GOLD, textTransform: "uppercase", letterSpacing: "0.1em" }}>English Medium</div>
            </div>
          </div>
          <button onClick={() => setMobileOpen(false)} style={{ background: "none", border: "none", cursor: "pointer" }}>
            <X size={20} color="rgba(255,255,255,0.7)" />
          </button>
        </div>

        {/* Drawer links */}
        <div style={{ padding: "10px 10px 24px" }}>
          {NAV.map((link) =>
            link.children ? (
              <div key={link.label}>
                <div style={{ fontSize: "10px", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.1em", padding: "14px 10px 5px" }}>
                  {link.label}
                </div>
                {link.children.map((c) => (
                  <Link key={c.href} href={c.href}
                    style={{ display: "block", padding: "10px 14px", borderRadius: "6px", fontSize: "13.5px", fontWeight: 500, color: pathname === c.href ? GOLD : "#374151", background: pathname === c.href ? "#fef9f0" : "transparent", textDecoration: "none", marginBottom: "1px" }}
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link key={link.href} href={link.href}
                style={{ display: "block", padding: "11px 14px", borderRadius: "6px", fontSize: "13.5px", fontWeight: pathname === link.href ? 600 : 500, color: pathname === link.href ? GOLD : "#374151", background: pathname === link.href ? "#fef9f0" : "transparent", textDecoration: "none", marginBottom: "1px" }}
              >
                {link.label}
              </Link>
            )
          )}

          {/* CTA */}
          <div style={{ padding: "12px 4px 0", marginTop: "8px", borderTop: "1px solid #f3f4f6" }}>
            <Link href="/admission"
              style={{ display: "block", textAlign: "center", background: GOLD, color: "#fff", padding: "12px", borderRadius: "8px", fontWeight: 700, fontSize: "14px", textDecoration: "none", boxShadow: "0 2px 10px rgba(233,154,53,0.3)" }}
            >
              Apply for Admission
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes ddIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .nav-desktop { display: none; }
        .mobile-toggle { display: flex; }
        @media (min-width: 1200px) {
          .nav-desktop   { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
    </>
  );
}
