interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col ${alignClass} mb-12`}>
      {eyebrow && (
        <span className="text-[#E99A35] font-semibold text-sm uppercase tracking-widest mb-3">
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-serif text-3xl md:text-4xl font-bold leading-tight ${
          light ? "text-white" : "text-[#142B4A]"
        }`}
      >
        {title}
      </h2>
      <div
        className={`mt-4 h-0.5 w-16 rounded-full ${align === "center" ? "mx-auto" : ""}`}
        style={{
          background: "linear-gradient(90deg, #E99A35, #142B4A)",
        }}
      />
      {subtitle && (
        <p
          className={`mt-5 text-base md:text-lg leading-relaxed max-w-2xl ${
            light ? "text-white/70" : "text-[#252B32]/65"
          } ${align === "center" ? "mx-auto" : ""}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
