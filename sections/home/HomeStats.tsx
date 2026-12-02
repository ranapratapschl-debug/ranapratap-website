const STATS = [
  { value: "2000+",       label: "Students Enrolled",   icon: "🎓" },
  { value: "80+",         label: "Qualified Teachers",   icon: "👩‍🏫" },
  { value: "Classes 1–12", label: "Full School",         icon: "📚" },
  { value: "Since 2005",  label: "Years of Excellence",  icon: "🏆" },
];

export default function HomeStats() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #142B4A 0%, #1e3a5f 50%, #315C46 100%)", padding: "56px 0" }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(233,154,53,0.08) 0%, transparent 70%)",
        }}
      />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`text-center px-6 py-4 ${i < 3 ? "md:border-r md:border-white/10" : ""}`}
              style={{ animation: `fadeUp 0.5s ease ${i * 0.1}s both` }}
            >
              <div className="text-2xl mb-2">{s.icon}</div>
              <div
                className="font-serif font-bold text-[#E99A35] mb-1"
                style={{ fontSize: "clamp(20px, 2.5vw, 28px)" }}
              >
                {s.value}
              </div>
              <div className="text-white/55 font-medium" style={{ fontSize: "12px" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
