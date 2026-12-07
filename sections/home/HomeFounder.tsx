/* eslint-disable @next/next/no-img-element -- single static portrait */
import Link from "next/link";
import { ArrowRight, Quote } from "lucide-react";
import { FOUNDER_MESSAGE } from "@/lib/data";

export default function HomeFounder() {
  return (
    <section className="bg-white section-pad">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">

          {/* Left: founder portrait */}
          <div className="lg:col-span-2 relative order-last lg:order-first max-w-sm mx-auto w-full">
            <div
              className="rounded-3xl overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #142B4A 0%, #1e3a5f 60%, #315C46 100%)",
                padding: "14px",
                boxShadow: "0 32px 80px rgba(20,43,74,0.22)",
              }}
            >
              <img
                src={FOUNDER_MESSAGE.image}
                alt={`${FOUNDER_MESSAGE.founder}, founder of Rana Pratap Higher Secondary School`}
                className="w-full rounded-2xl object-cover"
                style={{ aspectRatio: "448 / 384", objectPosition: "center top", background: "#1e3a5f" }}
                width={448}
                height={384}
                loading="lazy"
              />
            </div>
            <div
              className="absolute -bottom-5 -right-3 sm:-right-5 rounded-2xl px-5 py-3.5 shadow-xl"
              style={{ background: "#E99A35" }}
            >
              <div className="font-bold text-white" style={{ fontSize: "15px" }}>{FOUNDER_MESSAGE.founder}</div>
              <div className="text-white/85" style={{ fontSize: "11px" }}>Founder · Est. 1982</div>
            </div>
          </div>

          {/* Right: message */}
          <div className="lg:col-span-3">
            <span className="eyebrow">Founder&apos;s Message</span>
            <h2 className="section-title mb-5 leading-tight">
              A Legacy of Dedication Since 1982
            </h2>
            <span className="heading-line mb-7" />

            <Quote aria-hidden="true" className="w-9 h-9 text-[#E99A35]/30 mb-3" />
            {FOUNDER_MESSAGE.paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-gray-600 leading-relaxed mb-5"
                style={{ fontSize: "15.5px", textAlign: "justify" }}
              >
                {p}
              </p>
            ))}

            <Link href="/founder-message" className="btn-navy mt-3" style={{ fontSize: "14px", padding: "13px 28px" }}>
              Read Founder&apos;s Message <ArrowRight style={{ width: "15px", height: "15px" }} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
