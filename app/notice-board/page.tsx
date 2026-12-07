"use client";

import { useState } from "react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { NOTICE_CATEGORIES } from "@/lib/data";
import { formatNoticeDate, useNotices, type PublicNotice } from "@/lib/useNotices";
import { Pin, Calendar, Download, Filter } from "lucide-react";

const formatDate = (d: string) => formatNoticeDate(d, "long");

const CATEGORY_COLORS: Record<string, { bg: string; text: string }> = {
  examination: { bg: "bg-red-100", text: "text-red-700" },
  admission: { bg: "bg-blue-100", text: "text-blue-700" },
  holiday: { bg: "bg-green-100", text: "text-green-700" },
  event: { bg: "bg-purple-100", text: "text-purple-700" },
  academic: { bg: "bg-orange-100", text: "text-orange-700" },
};

export default function NoticeBoardPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const notices = useNotices();
  const all = notices ?? [];

  const filtered =
    activeCategory === "all" ? all : all.filter((n) => n.category === activeCategory);

  const pinned = filtered.filter((n) => n.pinned);
  const regular = filtered.filter((n) => !n.pinned);

  return (
    <>
      <PageHero
        eyebrow="Notice Board"
        title="School Announcements & Notices"
        subtitle="Stay informed with the latest academic, event and administrative notices."
        crumbs={[{ label: "Notice Board" }]}
      />

      <section className="section-padding bg-[#FAF7F0]">
        <div className="container-custom">
          {/* Filter bar */}
          <div className="flex items-center gap-2 mb-10 flex-wrap">
            <Filter className="w-4 h-4 text-[#252B32]/50 mr-1" />
            {NOTICE_CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.value
                    ? "bg-[#142B4A] text-white"
                    : "bg-white border border-[#142B4A]/15 text-[#252B32]/70 hover:border-[#E99A35] hover:text-[#E99A35]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Pinned notices */}
          {pinned.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Pin className="w-4 h-4 text-[#E99A35]" />
                <span className="text-[#E99A35] font-semibold text-sm uppercase tracking-widest">
                  Important Notices
                </span>
              </div>
              <div className="space-y-3">
                {pinned.map((notice) => (
                  <NoticeCard key={notice.id} notice={notice} />
                ))}
              </div>
            </div>
          )}

          {/* Regular notices */}
          <div>
            {pinned.length > 0 && regular.length > 0 && (
              <div className="text-[#252B32]/50 text-sm font-semibold uppercase tracking-widest mb-4">
                All Notices
              </div>
            )}
            {regular.length > 0 ? (
              <div className="space-y-3">
                {regular.map((notice) => (
                  <NoticeCard key={notice.id} notice={notice} />
                ))}
              </div>
            ) : notices === null ? (
              <div className="space-y-3">
                {[0, 1, 2].map((i) => <div key={i} className="shimmer-load rounded-xl h-24" />)}
              </div>
            ) : pinned.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-4xl mb-4">📋</div>
                <p className="text-[#252B32]/50">No notices found for this category.</p>
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}

function NoticeCard({ notice }: { notice: PublicNotice }) {
  const colors =
    CATEGORY_COLORS[notice.category] || { bg: "bg-gray-100", text: "text-gray-700" };

  return (
    <div
      className={`bg-white rounded-xl p-4 sm:p-6 border border-[#142B4A]/8 card-hover ${
        notice.pinned ? "border-l-4 border-l-[#E99A35]" : ""
      }`}
    >
      <div className="flex flex-wrap sm:flex-nowrap items-start gap-3 sm:gap-4">
        <div className="shrink-0 mt-1">
          {notice.pinned ? (
            <Pin className="w-5 h-5 text-[#E99A35]" />
          ) : (
            <div className="w-2.5 h-2.5 rounded-full bg-[#E99A35]/60 mt-1.5" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            {notice.pinned && <span className="notice-pinned">Pinned</span>}
            <span
              className={`text-xs font-medium px-2.5 py-0.5 rounded-full capitalize ${colors.bg} ${colors.text}`}
            >
              {notice.category}
            </span>
          </div>
          <h3 className="font-semibold text-[#142B4A] text-base">{notice.title}</h3>
          <p className="text-[#252B32]/65 text-sm mt-2 leading-relaxed">{notice.description}</p>
        </div>
        <div className="w-full sm:w-auto shrink-0 sm:text-right flex sm:flex-col items-center sm:items-end justify-between gap-2 pl-8 sm:pl-0">
          <div className="flex items-center gap-1.5 text-[#252B32]/50 text-xs">
            <Calendar className="w-3.5 h-3.5" />
            {formatDate(notice.date)}
          </div>
          {notice.attachmentUrl && (
            <a
              href={notice.attachmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-[#FAF7F0] border border-[#E99A35]/30 text-[#E99A35] hover:bg-[#E99A35] hover:text-white px-3 py-1.5 rounded text-xs font-medium transition-colors"
            >
              <Download className="w-3 h-3" />
              Download
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
