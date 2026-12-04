const STATS = [
  { value: "2000+",        label: "Students Enrolled",   icon: "🎓" },
  { value: "80+",          label: "Qualified Teachers",  icon: "👩‍🏫" },
  { value: "Nursery – 10", label: "Classes Offered",     icon: "📚" },
  { value: "Since 1982",   label: "Years of Excellence", icon: "🏆" },
];

export default function HomeStats() {
  return (
    <section style={{ background: "linear-gradient(90deg, #E99A35 0%, #d9862a 100%)", padding: "14px 0" }}>
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`flex items-center justify-center gap-2.5 px-3 ${i < 3 ? "md:border-r md:border-white/25" : ""}`}
            >
              <span aria-hidden="true" style={{ fontSize: "18px", lineHeight: 1 }}>{s.icon}</span>
              <div className="leading-tight">
                <div className="font-bold text-white" style={{ fontSize: "clamp(15px, 1.8vw, 19px)" }}>{s.value}</div>
                <div className="text-white/85 font-medium" style={{ fontSize: "11.5px" }}>{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
