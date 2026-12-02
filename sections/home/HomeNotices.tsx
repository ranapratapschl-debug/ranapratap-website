import Link from "next/link";
import { ArrowRight, Download, Pin, Calendar } from "lucide-react";
import { NOTICES } from "@/lib/data";
import SectionHeading from "@/components/SectionHeading";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const CATEGORY_COLOR: Record<string, string> = {
  examination: "bg-red-100 text-red-700",
  admission: "bg-blue-100 text-blue-700",
  holiday: "bg-green-100 text-green-700",
  event: "bg-purple-100 text-purple-700",
  academic: "bg-orange-100 text-orange-700",
};

export default function HomeNotices() {
  const latest = NOTICES.slice(0, 5);

  return (
    <section className="section-padding" style={{ background: "#F0EAD8" }}>
      <div className="container-custom">
        <div className="flex items-end justify-between mb-10">
          <SectionHeading
            eyebrow="Latest Notices"
            title="Announcements & Updates"
            align="left"
          />
          <Link
            href="/notice-board"
            className="hidden md:flex items-center gap-2 text-[#142B4A] font-semibold text-sm hover:text-[#E99A35] transition-colors shrink-0 mb-12"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="space-y-3">
          {latest.map((notice) => (
            <div
              key={notice.id}
              className="bg-white rounded-xl p-5 border border-[#142B4A]/8 flex items-start gap-4 card-hover"
            >
              <div className="mt-1 shrink-0">
                {notice.pinned ? (
                  <Pin className="w-4 h-4 text-[#E99A35]" />
                ) : (
                  <div className="w-2 h-2 rounded-full bg-[#E99A35] mt-1" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  {notice.pinned && (
                    <span className="notice-pinned">Pinned</span>
                  )}
                  <span
                    className={`text-xs font-medium px-2.5 py-0.5 rounded-full capitalize ${
                      CATEGORY_COLOR[notice.category] || "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {notice.category}
                  </span>
                </div>
                <h3 className="font-semibold text-[#142B4A] text-sm">{notice.title}</h3>
                <p className="text-[#252B32]/60 text-xs mt-1 leading-relaxed line-clamp-1">
                  {notice.description}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <div className="flex items-center gap-1 text-[#252B32]/50 text-xs">
                  <Calendar className="w-3 h-3" />
                  {formatDate(notice.date)}
                </div>
                {notice.hasAttachment && (
                  <a
                    href={notice.attachmentUrl || "#"}
                    className="mt-2 flex items-center gap-1 text-[#E99A35] text-xs font-medium hover:text-[#c47d1c]"
                  >
                    <Download className="w-3 h-3" /> PDF
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/notice-board" className="btn-outline">
            View All Notices <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
