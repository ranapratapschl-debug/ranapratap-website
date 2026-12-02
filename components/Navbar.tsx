"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";

const NAV = [
  { label: "Home",         href: "/" },
  { label: "About",        href: "/about" },
  { label: "Academics",    href: "#", children: [
    { label: "Facilities",          href: "/facilities" },
    { label: "Fee Structure",       href: "/fee-structure" },
    { label: "Meditation Centre",   href: "/meditation" },
    { label: "Ramayana & Heritage", href: "/ramayana" },
  ]},
  { label: "Messages",     href: "#", children: [
    { label: "Founder's Message",   href: "/founder-message" },
    { label: "Principal's Message", href: "/principal-message" },
  ]},
  { label: "Notice Board", href: "/notice-board" },
  { label: "Gallery",      href: "/gallery" },
  { label: "Contact",      href: "/contact" },
];

export default function Navbar() {
  const [scrolled,     setScrolled]     = useState(false);
  const [mobileOpen,   setMobileOpen]   = useState(false);
  const [openDrop,     setOpenDrop]     = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const open  = (l: string) => { if (closeTimer.current) clearTimeout(closeTimer.current); setOpenDrop(l); };
  const close = ()          => { closeTimer.current = setTimeout(() => setOpenDrop(null), 150); };

  return (
    <>
      {/* ── Navbar ── */}
      <nav
        style={{
          position: "sticky", top: 0, zIndex: 100,
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #e5e7eb",
          boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,0.08)" : "none",
          transition: "box-shadow 0.3s ease",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <div style={{ maxWidth: "1240px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "72px" }}>

            {/* Logo */}
            <Link href="/" style={{ display: "flex", alignItems: "center", gap: "12px", textDecoration: "none" }}>
              <div style={{ position: "relative", width: "48px", height: "48px", borderRadius: "50%", overflow: "hidden", flexShrink: 0, boxShadow: "0 2px 10px rgba(20,43,74,0.18)" }}>
                <Image src="/logo-emblem.png" alt="Emblem" fill sizes="48px" style={{ objectFit: "cover" }} priority />
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "14.5px", color: "#142B4A", lineHeight: 1.2, letterSpacing: "-0.01em" }}>
                  Rana Pratap Hr Sec School
                </span>
                <span style={{ fontSize: "10px", fontWeight: 600, color: "#E99A35", textTransform: "uppercase", letterSpacing: "0.1em", marginTop: "2px" }}>
                  English Medium · Ghaziabad
                </span>
              </div>
            </Link>

            {/* Desktop nav */}
            <div style={{ display: "flex", alignItems: "center", gap: "2px" }} className="nav-desktop">
              {NAV.map((link) =>
                link.children ? (
                  <div key={link.label} style={{ position: "relative" }}
                    onMouseEnter={() => open(link.label)}
                    onMouseLeave={close}
                  >
                    <button
                      style={{
                        display: "flex", alignItems: "center", gap: "5px",
                        padding: "8px 14px", borderRadius: "8px",
                        background: "none", border: "none", cursor: "pointer",
                        fontSize: "13.5px", fontWeight: 500,
                        color: openDrop === link.label ? "#E99A35" : "#374151",
                        fontFamily: "Inter, sans-serif",
                        transition: "color 0.2s, background 0.2s",
                      }}
                      onMouseEnter={(e) => { if (openDrop !== link.label) (e.currentTarget as HTMLButtonElement).style.background = "#f9fafb"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "none"; }}
                    >
                      {link.label}
                      <ChevronDown style={{ width: 13, height: 13, opacity: 0.5, transition: "transform 0.2s", transform: openDrop === link.label ? "rotate(180deg)" : "rotate(0)" }} />
                    </button>

                    {openDrop === link.label && (
                      <div
                        style={{
                          position: "absolute", top: "calc(100% + 6px)", left: 0,
                          minWidth: "200px", background: "#fff",
                          borderRadius: "12px", padding: "6px",
                          boxShadow: "0 8px 30px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.06)",
                          border: "1px solid #f3f4f6",
                          zIndex: 200,
                          animation: "dropIn 0.18s ease both",
                        }}
                        onMouseEnter={() => open(link.label)}
                        onMouseLeave={close}
                      >
                        {link.children.map((c) => (
                          <Link key={c.href} href={c.href}
                            style={{
                              display: "block", padding: "9px 14px",
                              fontSize: "13px", fontWeight: 500,
                              color: "#374151", textDecoration: "none",
                              borderRadius: "8px", transition: "all 0.15s",
                              fontFamily: "Inter, sans-serif",
                            }}
                            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#f9fafb"; (e.currentTarget as HTMLAnchorElement).style.color = "#E99A35"; }}
                            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "none"; (e.currentTarget as HTMLAnchorElement).style.color = "#374151"; }}
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link key={link.href} href={link.href}
                    style={{
                      padding: "8px 14px", borderRadius: "8px",
                      fontSize: "13.5px", fontWeight: 500,
                      color: pathname === link.href ? "#E99A35" : "#374151",
                      textDecoration: "none",
                      fontFamily: "Inter, sans-serif",
                      borderBottom: pathname === link.href ? "2px solid #E99A35" : "2px solid transparent",
                      transition: "color 0.2s, border-color 0.2s",
                    }}
                    onMouseEnter={(e) => { if (pathname !== link.href) { (e.currentTarget as HTMLAnchorElement).style.color = "#E99A35"; (e.currentTarget as HTMLAnchorElement).style.background = "#f9fafb"; } }}
                    onMouseLeave={(e) => { if (pathname !== link.href) { (e.currentTarget as HTMLAnchorElement).style.color = "#374151"; (e.currentTarget as HTMLAnchorElement).style.background = "none"; } }}
                  >
                    {link.label}
                  </Link>
                )
              )}

              {/* CTA */}
              <Link href="/admission"
                style={{
                  marginLeft: "12px", padding: "10px 22px",
                  background: "#E99A35", color: "#fff",
                  borderRadius: "8px", fontWeight: 600,
                  fontSize: "13.5px", textDecoration: "none",
                  fontFamily: "Inter, sans-serif",
                  boxShadow: "0 2px 10px rgba(233,154,53,0.35)",
                  transition: "all 0.2s ease",
                  display: "inline-block",
                }}
                onMouseEnter={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = "#c47d1c"; el.style.transform = "translateY(-1px)"; el.style.boxShadow = "0 4px 16px rgba(233,154,53,0.45)"; }}
                onMouseLeave={(e) => { const el = e.currentTarget as HTMLAnchorElement; el.style.background = "#E99A35"; el.style.transform = "translateY(0)"; el.style.boxShadow = "0 2px 10px rgba(233,154,53,0.35)"; }}
              >
                Apply Now
              </Link>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
              className="mobile-toggle"
              style={{ padding: "8px", borderRadius: "8px", background: "none", border: "none", cursor: "pointer", color: "#142B4A" }}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* ── Mobile overlay ── */}
      {mobileOpen && (
        <div
          style={{ position: "fixed", inset: 0, zIndex: 90, background: "rgba(0,0,0,0.4)", backdropFilter: "blur(3px)" }}
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* ── Mobile drawer ── */}
      <div
        style={{
          position: "fixed", top: 0, right: 0, height: "100%", zIndex: 110,
          width: "min(320px, 88vw)", background: "#fff",
          boxShadow: "-4px 0 32px rgba(0,0,0,0.15)",
          transform: mobileOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.32s cubic-bezier(0.4,0,0.2,1)",
          overflowY: "auto",
          fontFamily: "Inter, sans-serif",
        }}
      >
        {/* Drawer header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: "1px solid #f3f4f6" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "38px", height: "38px", borderRadius: "50%", overflow: "hidden", position: "relative", flexShrink: 0 }}>
              <Image src="/logo-emblem.png" alt="Emblem" fill sizes="38px" style={{ objectFit: "cover" }} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "13px", color: "#142B4A" }}>Rana Pratap Hr Sec School</div>
              <div style={{ fontSize: "9px", fontWeight: 600, color: "#E99A35", textTransform: "uppercase", letterSpacing: "0.08em" }}>English Medium · Ghaziabad</div>
            </div>
          </div>
          <button onClick={() => setMobileOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", padding: "6px" }}>
            <X size={20} color="#374151" />
          </button>
        </div>

        {/* Drawer links */}
        <div style={{ padding: "12px 12px" }}>
          {NAV.map((link) =>
            link.children ? (
              <div key={link.label}>
                <div style={{ fontSize: "10px", fontWeight: 700, color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.1em", padding: "12px 10px 6px" }}>{link.label}</div>
                {link.children.map((c) => (
                  <Link key={c.href} href={c.href}
                    style={{ display: "block", padding: "10px 14px", borderRadius: "8px", fontSize: "14px", fontWeight: 500, color: "#374151", textDecoration: "none" }}
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link key={link.href} href={link.href}
                style={{ display: "block", padding: "11px 14px", borderRadius: "8px", fontSize: "14px", fontWeight: pathname === link.href ? 600 : 500, color: pathname === link.href ? "#E99A35" : "#374151", textDecoration: "none", background: pathname === link.href ? "#fef9f0" : "none" }}
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        <div style={{ padding: "12px 20px 24px", borderTop: "1px solid #f3f4f6", marginTop: "8px" }}>
          <Link href="/admission"
            style={{ display: "block", textAlign: "center", background: "#E99A35", color: "#fff", padding: "12px", borderRadius: "10px", fontWeight: 600, fontSize: "14px", textDecoration: "none" }}
          >
            Apply for Admission
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes dropIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  );
}
